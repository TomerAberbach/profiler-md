import { describe, expect, test } from 'vitest'
import { determineOrigin, logicalEntry } from '../testing.ts'
import { asyncProfilerOriginSpec } from './async-profiler.ts'

describe(`detection`, () => {
  // Detection matches raw slash-form names against the same package roots
  // categorization matches dot-form classes against, including `com/sun`.
  test.each([
    `java/util/HashMap.put`,
    `com/sun/crypto/provider/AESCrypt.encrypt`,
  ])(`detects async-profiler by the %s collapsed class frame`, name => {
    expect(
      determineOrigin({
        format: `collapsed`,
        entries: [logicalEntry(name)],
      }),
    ).toBe(`async-profiler`)
  })

  test.each([`vtable stub`, `I2C/C2I adapters(0xba)`])(
    `detects async-profiler by the %s HotSpot stub frame`,
    name => {
      expect(
        determineOrigin({
          format: `jfr`,
          entries: [logicalEntry(name)],
        }),
      ).toBe(`async-profiler`)
    },
  )

  test(`detects async-profiler by a native-library frame in a JFR stack`, () => {
    expect(
      determineOrigin({
        format: `jfr`,
        entries: [
          logicalEntry(`put(Object, Object)`, `java.util.HashMap`),
          logicalEntry(`__psynch_cvwait`, `libsystem_kernel.dylib`),
        ],
      }),
    ).toBe(`async-profiler`)
  })

  test(`a Java frame with a signature is not a native-library marker`, () => {
    expect(
      determineOrigin({
        format: `jfr`,
        entries: [logicalEntry(`load()`, `com.acme.so.Helper.dylib`)],
      }),
    ).toBe(`jdk`)
  })

  test(`a Java method named like a HotSpot compiler function is not a marker`, () => {
    expect(
      determineOrigin({
        format: `jfr`,
        entries: [logicalEntry(`getNode`, `com.acme.Tree`)],
      }),
    ).toBe(`jdk`)
  })
})

describe(`normalizeStackFrame`, () => {
  const { normalizeStackFrame } = asyncProfilerOriginSpec

  test(`turns the slashed class into a dotted location`, () => {
    expect(
      normalizeStackFrame({ name: `java/util/HashMap.put` }),
    ).toStrictEqual({
      name: `put`,
      definition: { type: `logical`, name: `java.util.HashMap` },
    })
  })

  test(`handles a nested class and an <init> method`, () => {
    expect(
      normalizeStackFrame({ name: `java/lang/System$Logger$Level.valueOf` }),
    ).toStrictEqual({
      name: `valueOf`,
      definition: { type: `logical`, name: `java.lang.System$Logger$Level` },
    })
  })

  test(`leaves a native (no-slash) frame location-less`, () => {
    expect(normalizeStackFrame({ name: `Parker::park` })).toStrictEqual({
      name: `Parker::park`,
    })
  })

  test.each([`[ForkJoinPool-1-worker-1 tid=35079]`, `[tid=16387]`])(
    `drops the %s thread frame the threads option roots each stack at`,
    name => {
      expect(normalizeStackFrame({ name })).toBeNull()
    },
  )

  test.each([
    `java.lang.String_[i]`,
    `byte[]_[i]`,
    `java.lang.Object[]_[i]`,
    `java.lang.String_[k]`,
    `byte[]_[k]`,
  ])(
    `drops the %s class frame an allocation event ends its stack with`,
    name => {
      expect(normalizeStackFrame({ name })).toBeNull()
    },
  )

  describe(`with the dot option`, () => {
    test.each([
      `java.lang.String`,
      `java.lang.PublicMethods$Key`,
      `byte[]`,
      `java.lang.Object[][]`,
      `groovy.lang.MetaClassImpl$$Lambda.0x0000007801080990`,
    ])(`drops the %s class frame`, name => {
      expect(normalizeStackFrame({ name })).toBeNull()
    })

    test.each([
      {
        name: `java.util.HashMap.put`,
        expected: { method: `put`, className: `java.util.HashMap` },
      },
      {
        name: `org.jetbrains.kotlin.ir.builders.BuildersKt.IrCallImplWithShape`,
        expected: {
          method: `IrCallImplWithShape`,
          className: `org.jetbrains.kotlin.ir.builders.BuildersKt`,
        },
      },
      {
        name: `org.jetbrains.kotlin.fir.MutableOrEmptyList.box-impl`,
        expected: {
          method: `box-impl`,
          className: `org.jetbrains.kotlin.fir.MutableOrEmptyList`,
        },
      },
      {
        name: `java.lang.invoke.LambdaForm$DMH.0x0000000301008400.invokeStatic`,
        expected: {
          method: `invokeStatic`,
          className: `java.lang.invoke.LambdaForm$DMH.0x0000000301008400`,
        },
      },
      {
        name: `java.util.HashMap.put_[i]`,
        expected: { method: `put`, className: `java.util.HashMap` },
      },
    ])(`locates the $name method frame`, ({ name, expected }) => {
      expect(normalizeStackFrame({ name })).toStrictEqual({
        name: expected.method,
        definition: { type: `logical`, name: expected.className },
      })
    })

    test.each([`tiny_malloc_from_free_list.cold.4`, `Main.main`])(
      `leaves the %s frame location-less because it lacks a package`,
      name => {
        expect(normalizeStackFrame({ name })).toStrictEqual({ name })
      },
    )
  })

  test.each([`_[j]`, `_[i]`, `_[0]`, `_[1]`])(
    `strips the %s compilation annotation`,
    suffix => {
      expect(
        normalizeStackFrame({ name: `java/util/HashMap.put${suffix}` }),
      ).toStrictEqual({
        name: `put`,
        definition: { type: `logical`, name: `java.util.HashMap` },
      })
    },
  )

  test(`formats a signature, restoring the ; the collapsed format escapes as |`, () => {
    expect(
      normalizeStackFrame({
        name: `java/lang/reflect/Method.invoke(Ljava/lang/Object|[Ljava/lang/Object|)Ljava/lang/Object|_[0]`,
      }),
    ).toStrictEqual({
      name: `invoke(Object, Object[])`,
      distinguisher: `: Object`,
      definition: { type: `logical`, name: `java.lang.reflect.Method` },
    })
  })

  test.each([`libasyncProfiler.dylib`, `libasyncProfiler.so`])(
    `drops an allocation hook in %s`,
    library => {
      expect(
        normalizeStackFrame({
          name: `malloc_hook`,
          definition: { type: `logical`, name: library },
        }),
      ).toBeNull()
    },
  )

  test.each([
    { name: `malloc_hook`, library: `libapp.so` },
    { name: `Profiler::timerLoop`, library: `libasyncProfiler.so` },
  ])(`keeps the $name frame in $library`, ({ name, library }) => {
    const frame = {
      name,
      definition: { type: `logical`, name: library },
    } as const

    expect(normalizeStackFrame(frame)).toBe(frame)
  })

  test(`strips the annotation from a native frame without locating it`, () => {
    expect(
      normalizeStackFrame({ name: `Parker::park(bool, long)_[j]` }),
    ).toStrictEqual({ name: `Parker::park(bool, long)` })
  })
})

describe(`categorizeFunction`, () => {
  test(`a HotSpot stub is jit`, () => {
    expect(
      asyncProfilerOriginSpec.categorizeFunction(logicalEntry(`vtable stub`)),
    ).toBe(`jit`)
  })
})

describe(`matchEntry`, () => {
  test(`strips the runtime address of a hidden class`, () => {
    expect(
      asyncProfilerOriginSpec.matchEntry(
        logicalEntry(`apply(Object)`, `JavaKMeans$$Lambda.0x000000b801205218`),
      ),
    ).toStrictEqual({ location: `JavaKMeans$$Lambda` })
  })
})
