import { describe, expect, test } from 'vitest'
import { selfSizeTables } from '../modalities/call-stack-profile/testing.ts'
import { normalizeProfileToMdOptions } from '../options.ts'
import { linesTables } from '../testing.ts'
import { dhatFormatSpec } from './dhat/index.ts'
import { makeDhatProfile } from './dhat/testing.ts'
import { convertJsonToMd } from './testing.ts'

const convertFrame = (frame: string): string =>
  convertJsonToMd(
    dhatFormatSpec,
    makeDhatProfile({
      bklt: false,
      pps: [{ tb: 8, tbk: 1, fs: [1] }],
      ftbl: [frame],
    }),
    normalizeProfileToMdOptions({ showEntry: () => true }),
  )

describe(`parseValgrindFrame`, () => {
  test.each([
    {
      scenario: `a source position`,
      frame: `0x109AB3: main (/src/main.c:34)`,
      name: `main`,
      location: `/src/main.c`,
    },
    {
      scenario: `a source position with a column`,
      frame: `0x1000229f0: app::main (src/main.rs:34:9)`,
      name: `app::main`,
      location: `src/main.rs`,
    },
    {
      scenario: `an object`,
      frame: `0x48850C8: malloc (in /usr/lib/libc.so.6)`,
      name: `malloc`,
      location: `/usr/lib/libc.so.6`,
    },
    {
      scenario: `an unnamed function in an object`,
      frame: `0x495E757: ??? (in /usr/lib/libstdc++.so.6)`,
      name: `(anonymous)`,
      location: `/usr/lib/libstdc++.so.6`,
    },
    {
      scenario: `a function in an unknown object`,
      frame: `0x1: work (in ???)`,
      name: `work`,
      location: `<unknown>`,
    },
    {
      scenario: `a function in an unknown file`,
      frame: `0x1: work (???:0:0)`,
      name: `work`,
      location: `<unknown>`,
    },
    {
      scenario: `an unknown function`,
      frame: `0x1: ???`,
      name: `(anonymous)`,
      location: `<unknown>`,
    },
    {
      scenario: `a name in parentheses`,
      frame: `0x1: (below main) (/csu/libc-start.c:308)`,
      name: `(below main)`,
      location: `/csu/libc-start.c`,
    },
    {
      scenario: `a name ending in its parameters, without a location`,
      frame: `0x1: ns::work(int, char (*)(int))`,
      name: `ns::work(int, char (*)(int))`,
      location: `<unknown>`,
    },
    {
      scenario: `a name ending in parentheses after a space, without a location`,
      frame: `0x1: work (inlined)`,
      name: `work (inlined)`,
      location: `<unknown>`,
    },
    {
      scenario: `a path containing parentheses`,
      frame: `0x1: work(int) (/src (copy)/main.c:3)`,
      name: `work(int)`,
      location: `/src (copy)/main.c`,
    },
    {
      scenario: `unbalanced parentheses`,
      frame: `0x1: work)`,
      name: `work)`,
      location: `<unknown>`,
    },
  ])(`reads $scenario`, ({ frame, name, location }) => {
    const md = convertFrame(frame)

    expect(selfSizeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Size: `8 B`,
          Blocks: `1`,
          Function: name,
          Location: location,
        },
      ],
    ])
  })

  test(`reads the position as the line the frame was executing`, () => {
    const md = convertFrame(`0x1: app::main (src/main.rs:34:9)`)

    expect(linesTables(md, `app::main`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Size: `8 B`,
          Blocks: `1`,
          Location: `src/main.rs:34`,
        },
      ],
    ])
  })

  test(`drops a line of 0, which states that the line is unknown`, () => {
    const md = convertFrame(`0x1: app::main (src/main.rs:0:0)`)

    expect(linesTables(md, `app::main`)).toStrictEqual([])
  })
})
