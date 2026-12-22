import { describe, expect, test } from 'vitest'
import { determineOrigin, relativeEntry } from '../testing.ts'
import { ghcOriginSpec } from './ghc.ts'

describe(`detection`, () => {
  test.each([`ghc-eventlog`, `ghc-json-profile`] as const)(
    `the runtime's own %s format resolves to GHC`,
    format => {
      expect(determineOrigin({ format, entries: [] })).toBe(`ghc`)
    },
  )

  test(`a cost-centre source span in another format is not GHC`, () => {
    // GHC emits only its own formats, so a converter wrote a speedscope profile
    // with a source span. GHC's conventions are registered for GHC rather than
    // for a converter.
    expect(
      determineOrigin({
        format: `speedscope`,
        entries: [
          relativeEntry(`fromList`, `src/Data/Aeson/KeyMap.hs:247:1-30`),
        ],
      }),
    ).toBe(`unknown`)
  })
})

describe(`categorizeFunction`, () => {
  const { categorizeFunction } = ghcOriginSpec

  test(`a cost centre with a source is ours`, () => {
    expect(categorizeFunction(relativeEntry(`summarize`, `Profile.hs`))).toBe(
      `ours`,
    )
  })

  test.each([
    [`Main.CAF`, `ours`],
    [`Data.Aeson.Types.CAF`, `ours`],
    [`Main.CAF:main1`, `ours`],
    [`GHC.Internal.IO.Handle.FD.CAF`, `stdlib`],
  ])(`a module's CAF %s is %s`, (name, expected) => {
    expect(categorizeFunction(relativeEntry(name))).toBe(expected)
  })

  test(`a cost centre with a placeholder source is native`, () => {
    expect(categorizeFunction(relativeEntry(`MAIN.MAIN`))).toBe(`native`)
  })

  test(`the runtime's collector is its own category`, () => {
    expect(categorizeFunction(relativeEntry(`GC.GC`))).toBe(`garbage-collector`)
  })

  test(`the runtime's idle centre is its own category`, () => {
    expect(categorizeFunction(relativeEntry(`IDLE.IDLE`))).toBe(`idle`)
  })

  test(`a boot library GHC ships is stdlib`, () => {
    expect(
      categorizeFunction(
        relativeEntry(`Data.Text.pack`, `libraries/text/src/Data/Text.hs`),
      ),
    ).toBe(`stdlib`)
  })

  test(`a package the program depends on is ours`, () => {
    // Cabal compiles a dependency from paths relative to its own root, so
    // nothing separates aeson's modules from the program's.
    expect(
      categorizeFunction(
        relativeEntry(`Data.Aeson.KeyMap.fromList`, `src/Data/Aeson/KeyMap.hs`),
      ),
    ).toBe(`ours`)
  })

  test(`a binding of the program's named GC is not the collector`, () => {
    expect(categorizeFunction(relativeEntry(`GC`, `src/Gc.hs`))).toBe(`ours`)
  })
})
