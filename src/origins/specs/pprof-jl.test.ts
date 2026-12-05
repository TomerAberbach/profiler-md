import { describe, expect, test } from 'vitest'
import type { FunctionCategory } from '../../modalities/category-sets.ts'
import type { StackFrame } from '../../modalities/stack-frame.ts'
import type { ProfileEntry } from '../../options.ts'
import { absoluteEntry, determineOrigin, relativeEntry } from '../testing.ts'
import { pprofJlOriginSpec } from './pprof-jl.ts'

describe(`detection`, () => {
  test(`detects pprof-jl by Base frames in the Julia install layout`, () => {
    expect(
      determineOrigin({
        format: `pprof`,
        entries: [
          relativeEntry(
            `+`,
            `/nix/store/x-julia-bin-1.12.6/share/julia/base/int.jl`,
          ),
        ],
      }),
    ).toBe(`pprof-jl`)
  })
})

describe(`normalizeStackFrame`, () => {
  const { normalizeStackFrame } = pprofJlOriginSpec

  test(`drops the allocation profiler's Alloc: pseudo-frame`, () => {
    // `{UInt8}` is a Julia type parameter.
    // eslint-disable-next-line unicorn/no-incorrect-template-string-interpolation
    expect(normalizeStackFrame({ name: `Alloc: Vector{UInt8}` })).toBeNull()
    expect(
      normalizeStackFrame({ name: `maybe_record_alloc_to_profile` }),
    ).toBeNull()
  })

  test(`drops the nothing placeholder path`, () => {
    expect(
      normalizeStackFrame({
        name: `#defaultminimum##0`,
        definition: {
          type: `file`,
          urlOrPath: `nothing`,
          position: { line: 18 },
        },
      }),
    ).toStrictEqual({ name: `#defaultminimum##0` })
  })

  test(`leaves a regular frame unchanged`, () => {
    const input: StackFrame = {
      name: `+`,
      definition: { type: `file`, urlOrPath: `int.jl` },
    }

    expect(normalizeStackFrame(input)).toBe(input)
  })
})

describe(`categorizeEntry`, () => {
  const { categorizeEntry } = pprofJlOriginSpec

  test.each<{
    description: string
    entry: ProfileEntry
    expected: FunctionCategory
  }>([
    {
      description: `Julia install tree sources are stdlib`,
      entry: absoluteEntry(
        `f`,
        `file:///nix/store/x-julia-bin-1.12.6/share/julia/base/int.jl`,
      ),
      expected: `stdlib`,
    },
    {
      description: `depot packages are third-party`,
      entry: absoluteEntry(
        `f`,
        `file:///depot/packages/JSON3/abc12/src/write.jl`,
      ),
      expected: `third-party`,
    },
    {
      description: `runtime C sources are native`,
      entry: absoluteEntry(`f`, `file:///build/julia/src/interpreter.c`),
      expected: `native`,
    },
    {
      description: `runtime shared libraries are native`,
      entry: relativeEntry(`f`, `sys.dylib`),
      expected: `native`,
    },
    {
      description: `a method with no source file is unknown`,
      entry: relativeEntry(`#defaultminimum##0`),
      expected: `unknown`,
    },
    {
      description: `a function the profiler could not resolve is unknown`,
      entry: relativeEntry(`[unknown function]`),
      expected: `unknown`,
    },
    {
      description: `project sources are ours`,
      entry: absoluteEntry(`f`, `file:///work/scripts/profile.jl`),
      expected: `ours`,
    },
  ])(`$description`, ({ entry, expected }) => {
    expect(categorizeEntry(entry)).toBe(expected)
  })
})

describe(`matchEntry`, () => {
  const { matchEntry } = pprofJlOriginSpec

  test(`strips the slug from a depot package's path`, () => {
    expect(
      matchEntry(
        absoluteEntry(
          `read`,
          `file:///home/alice/.julia/packages/JSON3/jSAdy/src/read.jl`,
        ),
      ),
    ).toStrictEqual({
      location: `file:///home/alice/.julia/packages/JSON3/src/read.jl`,
    })
  })

  test(`leaves a path outside the depot's packages alone`, () => {
    expect(
      matchEntry(
        absoluteEntry(
          `f`,
          `file:///nix/store/x-julia-bin-1.12.6/share/julia/base/int.jl`,
        ),
      ),
    ).toBeUndefined()
  })
})
