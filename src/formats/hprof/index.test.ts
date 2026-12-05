import { describe, expect, test } from 'vitest'
import { streamOf } from '../../helpers/testing.ts'
import {
  retainedSizeTables,
  selfSizeRetainerPathTables,
  selfSizeTables,
} from '../../modalities/heap-snapshot/testing.ts'
import { normalizeProfileToMdOptions } from '../../options.ts'
import { categoryTables, expectLogs } from '../../testing.ts'
import {
  convertBytesToMd,
  convertToMdAsync,
  noopRecordTally,
} from '../testing.ts'
import { hprofFormatSpec } from './index.ts'
import {
  HPROF_BYTE,
  HPROF_INT,
  HPROF_OBJECT,
  HPROF_ROOT_JAVA_FRAME,
  HPROF_ROOT_JNI_GLOBAL,
  HPROF_ROOT_STICKY_CLASS,
  makeHprof,
} from './testing.ts'
import type { HprofDump } from './testing.ts'

/**
 * Object identifiers a dump would hold as addresses. They start well past the
 * string identifiers so the two can't be confused.
 */
const STRING_CLASS = 0x1000
const HOLDER_CLASS = 0x1008
const ENTRY_CLASS = 0x1010
const OBJECT_ARRAY_CLASS = 0x1018
const HOLDER = 0x2000
const ENTRY = 0x2008
const STRING = 0x2010
const BYTES = 0x2018
const ELEMENTS = 0x2020

/**
 * A holder reachable from a Java frame, referencing an entry through an array
 * and a string through a field, with the string's characters in a byte array.
 */
const HOLDER_GRAPH: HprofDump = {
  classes: [
    {
      id: STRING_CLASS,
      name: `java/lang/String`,
      fields: [{ name: `value`, type: HPROF_OBJECT }],
    },
    {
      id: HOLDER_CLASS,
      name: `com/example/Holder`,
      fields: [
        { name: `elements`, type: HPROF_OBJECT },
        { name: `label`, type: HPROF_OBJECT },
        { name: `size`, type: HPROF_INT },
      ],
    },
    {
      id: ENTRY_CLASS,
      name: `com/example/Entry`,
      fields: [{ name: `key`, type: HPROF_INT }],
    },
    { id: OBJECT_ARRAY_CLASS, name: `[Lcom/example/Entry;` },
  ],
  instances: [
    {
      id: HOLDER,
      classId: HOLDER_CLASS,
      fields: { elements: ELEMENTS, label: STRING, size: 1 },
    },
    { id: ENTRY, classId: ENTRY_CLASS, fields: { key: 7 } },
    { id: STRING, classId: STRING_CLASS, fields: { value: BYTES } },
  ],
  objectArrays: [
    { id: ELEMENTS, classId: OBJECT_ARRAY_CLASS, elements: [0, ENTRY] },
  ],
  primitiveArrays: [{ id: BYTES, type: HPROF_BYTE, length: 64 }],
  roots: [{ id: HOLDER, tag: HPROF_ROOT_JAVA_FRAME }],
}

const holderGraph = makeHprof(HOLDER_GRAPH)

describe(`matches`, () => {
  test(`accepts a dump`, () => {
    expect(hprofFormatSpec.matches(makeHprof())).toBe(true)
  })

  test(`accepts a version whose parsing fails`, () => {
    expect(
      hprofFormatSpec.matches(makeHprof({ header: `JAVA PROFILE 9.9.9` })),
    ).toBe(true)
  })

  test(`rejects other bytes`, () => {
    expect(
      hprofFormatSpec.matches(new TextEncoder().encode(`{"nodes":[]}`)),
    ).toBe(false)
  })

  test(`rejects bytes shorter than the format name`, () => {
    expect(hprofFormatSpec.matches(new TextEncoder().encode(`JAVA`))).toBe(
      false,
    )
  })
})

describe(`parse`, () => {
  test(`rejects a name that isn't the format's`, () => {
    expect(() =>
      hprofFormatSpec.parse(
        makeHprof({ header: `JAVA PROFILE 9.9.9` }),
        noopRecordTally,
      ),
    ).toThrow(`unsupported format name, got: JAVA PROFILE 9.9.9`)
  })

  test(`rejects an identifier size the JVM never writes`, () => {
    const bytes = makeHprof()
    // The identifier size follows the null-terminated name.
    new DataView(bytes.buffer, bytes.byteOffset).setUint32(
      bytes.indexOf(0) + 1,
      2,
    )
    expect(() => hprofFormatSpec.parse(bytes, noopRecordTally)).toThrow(
      `unsupported identifier size, got: 2`,
    )
  })

  test(`rejects a dump cut before its first heap dump record`, () => {
    expect(() =>
      hprofFormatSpec.parse(holderGraph.subarray(0, 40), noopRecordTally),
    ).toThrow(`no heap dump records`)
  })

  test(`rejects a sub-record tag the format doesn't define`, () => {
    const bytes = makeHprof({
      primitiveArrays: [{ id: BYTES, type: HPROF_BYTE, length: 8 }],
    })
    // Android's dialect writes a heap dump info sub-record here.
    bytes[bytes.lastIndexOf(0x23)] = 0xfe
    expect(() => hprofFormatSpec.parse(bytes, noopRecordTally)).toThrow(
      `unsupported heap dump sub-record tag, got: 0xfe`,
    )
  })

  test(`rejects a dump with no heap`, () => {
    const bytes = makeHprof()
    expect(() =>
      hprofFormatSpec.parse(bytes.subarray(0, 31), noopRecordTally),
    ).toThrow(`no heap dump records`)
  })
})

/** The retainer path of each instance the ranking of {@link name} lists. */
const retainerPaths = (md: string, name: string): (string | undefined)[][] =>
  selfSizeRetainerPathTables(md, name).map(table => table.map(row => row.Path))

const convert = (bytes: Uint8Array): string =>
  convertBytesToMd(hprofFormatSpec, bytes, normalizeProfileToMdOptions())

describe(`convert`, () => {
  test(`ranks classes by the bytes their instances hold`, () => {
    const md = convert(holderGraph)

    expect(categoryTables(md)).toStrictEqual([
      [
        { Category: `Array`, '%': `71.4%`, Size: `80 B`, Nodes: `2` },
        { Category: `Object`, '%': `21.4%`, Size: `24 B`, Nodes: `2` },
        { Category: `String`, '%': `7.1%`, Size: `8 B`, Nodes: `1` },
        { Category: `Object shape`, '%': `0.0%`, Size: `0 B`, Nodes: `4` },
      ],
    ])
  })

  test(`names an instance by its class and an array by its element type`, () => {
    const md = convert(holderGraph)

    expect(selfSizeTables(md)).toStrictEqual([
      [
        { '%': `57.1%`, Size: `64 B`, Instances: `1`, Constructor: `byte[]` },
        {
          '%': `17.9%`,
          Size: `20 B`,
          Instances: `1`,
          Constructor: `com.example.Holder`,
        },
        {
          '%': `14.3%`,
          Size: `16 B`,
          Instances: `1`,
          Constructor: `com.example.Entry[]`,
        },
        {
          '%': `7.1%`,
          Size: `8 B`,
          Instances: `1`,
          Constructor: `java.lang.String`,
        },
        {
          '%': `3.6%`,
          Size: `4 B`,
          Instances: `1`,
          Constructor: `com.example.Entry`,
        },
        {
          '%': `0.0%`,
          Size: `0 B`,
          Instances: `4`,
          Constructor: `java.lang.Class`,
        },
      ],
    ])
  })

  test(`retains what a class's instances keep reachable`, () => {
    const md = convert(holderGraph)

    expect(retainedSizeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Size: `112 B`,
          Instances: `1`,
          Constructor: `com.example.Holder`,
        },
        {
          '%': `64.3%`,
          Size: `72 B`,
          Instances: `1`,
          Constructor: `java.lang.String`,
        },
        { '%': `57.1%`, Size: `64 B`, Instances: `1`, Constructor: `byte[]` },
        {
          '%': `17.9%`,
          Size: `20 B`,
          Instances: `1`,
          Constructor: `com.example.Entry[]`,
        },
        {
          '%': `3.6%`,
          Size: `4 B`,
          Instances: `1`,
          Constructor: `com.example.Entry`,
        },
        {
          '%': `0.0%`,
          Size: `0 B`,
          Instances: `4`,
          Constructor: `java.lang.Class`,
        },
      ],
    ])
  })

  test(`labels a field reference by its name and an element by its index`, () => {
    const md = convert(holderGraph)

    expect(
      retainerPaths(md, `com.example.Entry`),
      // The array's own instances match the heading too, since its name
      // contains the element class's.
    ).toStrictEqual([
      [`com.example.Entry[] ←.elements– com.example.Holder`],
      [
        `com.example.Entry ←[1]– com.example.Entry[] ←.elements– com.example.Holder`,
      ],
    ])
  })

  test(`reads an instance's inherited fields after its own`, () => {
    const md = convert(
      makeHprof({
        classes: [
          {
            id: HOLDER_CLASS,
            name: `com/example/Base`,
            fields: [{ name: `inherited`, type: HPROF_OBJECT }],
          },
          {
            id: ENTRY_CLASS,
            name: `com/example/Derived`,
            superId: HOLDER_CLASS,
            fields: [{ name: `own`, type: HPROF_OBJECT }],
          },
          { id: STRING_CLASS, name: `com/example/Held` },
        ],
        instances: [
          {
            id: ENTRY,
            classId: ENTRY_CLASS,
            fields: { own: HOLDER, inherited: STRING },
          },
          { id: HOLDER, classId: STRING_CLASS },
          { id: STRING, classId: STRING_CLASS },
        ],
        primitiveArrays: [{ id: BYTES, type: HPROF_BYTE, length: 8 }],
        roots: [
          { id: ENTRY, tag: HPROF_ROOT_JNI_GLOBAL },
          { id: BYTES, tag: HPROF_ROOT_STICKY_CLASS },
        ],
      }),
    )

    expect(retainerPaths(md, `com.example.Held`)).toStrictEqual([
      [
        `com.example.Held ←.own– com.example.Derived`,
        `com.example.Held ←.inherited– com.example.Derived`,
      ],
    ])
  })

  test(`a class retains what its static fields reference`, () => {
    const md = convert(
      makeHprof({
        classes: [
          {
            id: HOLDER_CLASS,
            name: `com/example/Registry`,
            staticFields: { INSTANCES: ELEMENTS },
          },
          { id: OBJECT_ARRAY_CLASS, name: `[Ljava/lang/Object;` },
          { id: ENTRY_CLASS, name: `com/example/Entry` },
        ],
        instances: [{ id: ENTRY, classId: ENTRY_CLASS }],
        objectArrays: [
          { id: ELEMENTS, classId: OBJECT_ARRAY_CLASS, elements: [ENTRY] },
        ],
        roots: [{ id: HOLDER_CLASS, tag: HPROF_ROOT_STICKY_CLASS }],
      }),
    )

    expect(retainerPaths(md, `com.example.Entry`)).toStrictEqual([
      [
        `com.example.Entry ←[0]– java.lang.Object[] ←.INSTANCES– class com.example.Registry`,
      ],
    ])
  })

  test(`labels a field or static field after a null one by its own name`, () => {
    const md = convert(
      makeHprof({
        classes: [
          {
            id: HOLDER_CLASS,
            name: `com/example/Registry`,
            staticFields: { EMPTY: 0, INSTANCES: ELEMENTS },
          },
          { id: OBJECT_ARRAY_CLASS, name: `[Ljava/lang/Object;` },
          {
            id: ENTRY_CLASS,
            name: `com/example/Entry`,
            fields: [
              { name: `empty`, type: HPROF_OBJECT },
              { name: `held`, type: HPROF_OBJECT },
            ],
          },
          { id: STRING_CLASS, name: `com/example/Held` },
        ],
        instances: [
          {
            id: ENTRY,
            classId: ENTRY_CLASS,
            fields: { empty: 0, held: STRING },
          },
          { id: STRING, classId: STRING_CLASS },
        ],
        objectArrays: [
          { id: ELEMENTS, classId: OBJECT_ARRAY_CLASS, elements: [ENTRY] },
        ],
        roots: [{ id: HOLDER_CLASS, tag: HPROF_ROOT_STICKY_CLASS }],
      }),
    )

    expect(retainerPaths(md, `com.example.Held`)).toStrictEqual([
      [
        `com.example.Held ←.held– com.example.Entry ←[0]– java.lang.Object[] ←.INSTANCES– class com.example.Registry`,
      ],
    ])
  })

  test(`reads a dump written with 32-bit identifiers`, () => {
    const md = convert(
      makeHprof({
        idSize: 4,
        classes: [{ id: ENTRY_CLASS, name: `com/example/Entry` }],
        instances: [{ id: ENTRY, classId: ENTRY_CLASS }],
        primitiveArrays: [{ id: BYTES, type: HPROF_INT, length: 4 }],
        roots: [{ id: ENTRY, tag: HPROF_ROOT_STICKY_CLASS }],
      }),
    )

    expect(selfSizeTables(md)).toStrictEqual([
      [
        { '%': `100.0%`, Size: `16 B`, Instances: `1`, Constructor: `int[]` },
        {
          '%': `0.0%`,
          Size: `0 B`,
          Instances: `1`,
          Constructor: `java.lang.Class`,
        },
        {
          '%': `0.0%`,
          Size: `0 B`,
          Instances: `1`,
          Constructor: `com.example.Entry`,
        },
      ],
    ])
  })

  test(`reads a heap written as one unsegmented record`, () => {
    const unsegmented = convert(
      makeHprof({ ...HOLDER_GRAPH, segmented: false }),
    )

    expect(unsegmented).toBe(convert(holderGraph))
  })

  test(`skips a reference to an object the dump has no record of`, () => {
    const md = convert(
      makeHprof({
        classes: [
          {
            id: HOLDER_CLASS,
            name: `com/example/Holder`,
            fields: [{ name: `gone`, type: HPROF_OBJECT }],
          },
        ],
        instances: [
          // A JNI weak reference the dump reports no object for.
          { id: HOLDER, classId: HOLDER_CLASS, fields: { gone: 0xdead } },
        ],
        roots: [{ id: HOLDER, tag: HPROF_ROOT_STICKY_CLASS }],
      }),
    )

    expect(retainerPaths(md, `com.example.Holder`)).toStrictEqual([
      [`com.example.Holder ← (GC root)`],
    ])
  })

  test(`reads an object the dump records twice as one node, with a warning`, () => {
    const md = convert(
      makeHprof({
        classes: [
          {
            id: HOLDER_CLASS,
            name: `com/example/Holder`,
            fields: [{ name: `entry`, type: HPROF_OBJECT }],
          },
          { id: ENTRY_CLASS, name: `com/example/Entry` },
        ],
        instances: [
          { id: HOLDER, classId: HOLDER_CLASS, fields: { entry: ENTRY } },
          { id: HOLDER, classId: HOLDER_CLASS, fields: { entry: ENTRY } },
          { id: ENTRY, classId: ENTRY_CLASS },
        ],
        roots: [{ id: HOLDER, tag: HPROF_ROOT_STICKY_CLASS }],
      }),
    )

    expect(selfSizeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Size: `8 B`,
          Instances: `1`,
          Constructor: `com.example.Holder`,
        },
        {
          '%': `0.0%`,
          Size: `0 B`,
          Instances: `2`,
          Constructor: `java.lang.Class`,
        },
        {
          '%': `0.0%`,
          Size: `0 B`,
          Instances: `1`,
          Constructor: `com.example.Entry`,
        },
      ],
    ])
    expectLogs([
      `debug: origin candidates, in priority order: jdk`,
      `info: fallback origin: jdk`,
      `debug: no entry marked another origin`,
      `warn: skipped 1 object record repeating an earlier object ID`,
    ])
  })

  test(`streaming a dump converts it the same way`, async () => {
    await expect(
      convertToMdAsync(
        hprofFormatSpec,
        streamOf(holderGraph),
        normalizeProfileToMdOptions(),
      ),
    ).resolves.toBe(convert(holderGraph))
  })
})

describe(`malformed dumps`, () => {
  const originLogs = [
    `debug: origin candidates, in priority order: jdk`,
    `info: fallback origin: jdk`,
    `debug: no entry marked another origin`,
  ]

  test(`reads a segmented dump cut before its HEAP DUMP END record, with a warning`, () => {
    const complete = convert(holderGraph)
    expectLogs(originLogs)

    // The HEAP DUMP END record is the last 9 bytes: a tag, a timestamp, and a
    // zero length.
    expect(convert(holderGraph.subarray(0, -9))).toBe(complete)
    expectLogs([
      ...originLogs,
      `warn: the input ends before the HEAP DUMP END record`,
    ])
  })

  /**
   * A primitive array sub-record stating 1,000 byte elements of which its heap
   * dump record holds 2: a tag, an object ID, a stack trace serial number, a
   * length, and an element type, then the elements.
   */
  const truncatedSubRecord = [
    0x23,
    0,
    0,
    0,
    0,
    0,
    0,
    0x30,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0x03,
    0xe8,
    HPROF_BYTE,
    0,
    0,
  ]

  test(`skips the rest of a heap dump record from a sub-record running past it, with a warning`, () => {
    const complete = convert(holderGraph)
    expectLogs(originLogs)

    const md = convert(
      makeHprof({ ...HOLDER_GRAPH, heapSuffix: truncatedSubRecord }),
    )

    expect(md).toBe(complete)
    expectLogs([
      ...originLogs,
      `warn: skipped 20 bytes from a heap dump sub-record running past its record to that record's end`,
    ])
  })

  test(`reads a dump cut inside a heap dump record, with a warning`, () => {
    const complete = convert(holderGraph)
    expectLogs(originLogs)

    const md = convert(
      makeHprof({ ...HOLDER_GRAPH, heapSuffix: truncatedSubRecord }).subarray(
        0,
        // The HEAP DUMP END record, and the last byte of the heap dump record.
        -10,
      ),
    )

    expect(md).toBe(complete)
    expectLogs([
      ...originLogs,
      `warn: skipped 19 bytes from a heap dump sub-record running past its record to that record's end`,
      `warn: the input ends before the end of its last record`,
    ])
  })

  test(`skips a sub-record whose header runs past the end of the input, with a warning`, () => {
    const unsegmented = { ...HOLDER_GRAPH, segmented: false }
    const complete = convert(makeHprof(unsegmented))
    expectLogs(originLogs)

    // An instance dump's tag and the first bytes of its object ID, cut off
    // before the field that sizes it.
    const md = convert(
      makeHprof({ ...unsegmented, heapSuffix: [0x21, 0, 0, 0] }),
    )

    expect(md).toBe(complete)
    expectLogs([
      ...originLogs,
      `warn: skipped 4 bytes from a heap dump sub-record running past its record to that record's end`,
    ])
  })

  test(`reads an instance without the field values its missing class dumps lay out, with a warning`, () => {
    const md = convert(
      makeHprof({
        classes: [
          {
            id: ENTRY_CLASS,
            name: `com/example/Derived`,
            // A superclass with no class dump.
            superId: HOLDER_CLASS,
            fields: [{ name: `own`, type: HPROF_OBJECT }],
          },
          { id: STRING_CLASS, name: `com/example/Held` },
        ],
        instances: [
          {
            id: ENTRY,
            classId: ENTRY_CLASS,
            fields: { own: HOLDER },
            unlaidOutBytes: 8,
          },
          { id: HOLDER, classId: STRING_CLASS },
          // An instance of a class with no class dump.
          { id: STRING, classId: OBJECT_ARRAY_CLASS, unlaidOutBytes: 12 },
        ],
        roots: [
          { id: ENTRY, tag: HPROF_ROOT_JNI_GLOBAL },
          { id: STRING, tag: HPROF_ROOT_JNI_GLOBAL },
        ],
      }),
    )

    expect(selfSizeTables(md)).toStrictEqual([
      [
        {
          '%': `57.1%`,
          Size: `16 B`,
          Instances: `1`,
          Constructor: `com.example.Derived`,
        },
        {
          '%': `42.9%`,
          Size: `12 B`,
          Instances: `1`,
          Constructor: `(unknown)`,
        },
        {
          '%': `0.0%`,
          Size: `0 B`,
          Instances: `2`,
          Constructor: `java.lang.Class`,
        },
        {
          '%': `0.0%`,
          Size: `0 B`,
          Instances: `1`,
          Constructor: `com.example.Held`,
        },
      ],
    ])
    expect(retainerPaths(md, `com.example.Held`)).toStrictEqual([
      [`com.example.Held ←.own– com.example.Derived`],
    ])
    expectLogs([
      ...originLogs,
      `warn: skipped 20 bytes of instance field values whose class or a superclass has no class dump`,
    ])
  })

  test.each([
    { scenario: `itself`, superId: ENTRY_CLASS },
    { scenario: `its own subclass`, superId: HOLDER_CLASS },
  ])(
    `reads an instance of a class whose superclass is $scenario, with a warning`,
    ({ superId }) => {
      const md = convert(
        makeHprof({
          classes: [
            {
              id: ENTRY_CLASS,
              name: `com/example/Derived`,
              superId,
              fields: [{ name: `own`, type: HPROF_OBJECT }],
            },
            {
              id: HOLDER_CLASS,
              name: `com/example/Base`,
              superId: ENTRY_CLASS,
            },
            { id: STRING_CLASS, name: `com/example/Held` },
          ],
          instances: [
            {
              id: ENTRY,
              classId: ENTRY_CLASS,
              fields: { own: HOLDER },
              unlaidOutBytes: 8,
            },
            { id: HOLDER, classId: STRING_CLASS },
          ],
          roots: [{ id: ENTRY, tag: HPROF_ROOT_JNI_GLOBAL }],
        }),
      )

      expect(retainerPaths(md, `com.example.Held`)).toStrictEqual([
        [`com.example.Held ←.own– com.example.Derived`],
      ])
      expectLogs([
        ...originLogs,
        `warn: skipped 8 bytes of instance field values whose class or a superclass has no class dump`,
      ])
    },
  )

  test(`reads no field value past the end of an instance's record, with a warning`, () => {
    // The instance tag and first three ID bytes of the record that defines this
    // object also read as its ID.
    const heldId = 0x21212121

    const md = convert(
      makeHprof({
        idSize: 4,
        classes: [
          {
            id: ENTRY_CLASS,
            name: `com/example/Short`,
            fields: [{ name: `missing`, type: HPROF_OBJECT }],
          },
          {
            id: HOLDER_CLASS,
            name: `com/example/Holder`,
            fields: [{ name: `held`, type: HPROF_OBJECT }],
          },
          { id: STRING_CLASS, name: `com/example/Held` },
        ],
        instances: [
          { id: ENTRY, classId: ENTRY_CLASS, omitsFieldValues: true },
          { id: heldId, classId: STRING_CLASS },
          { id: HOLDER, classId: HOLDER_CLASS, fields: { held: heldId } },
        ],
        roots: [
          { id: ENTRY, tag: HPROF_ROOT_JNI_GLOBAL },
          { id: HOLDER, tag: HPROF_ROOT_JNI_GLOBAL },
        ],
      }),
    )

    expect(retainerPaths(md, `com.example.Held`)).toStrictEqual([
      [`com.example.Held ←.held– com.example.Holder`],
    ])
    expectLogs([
      ...originLogs,
      `warn: skipped 1 instance field value missing from the end of its instance's record`,
    ])
  })

  test(`rejects a dump whose every heap dump sub-record runs past its record`, () => {
    expect(() =>
      hprofFormatSpec.parse(
        makeHprof({ heapSuffix: truncatedSubRecord }),
        noopRecordTally,
      ),
    ).toThrow(`no heap dump sub-record ends within its record`)
  })
})
