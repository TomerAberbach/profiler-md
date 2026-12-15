import { describe, expect, test } from 'vitest'
import { determineOrigin, relativeEntry } from '../testing.ts'
import { dotnetGcdumpOriginSpec } from './dotnet-gcdump.ts'

describe(`detection`, () => {
  test(`markerless: a dump resolves to it as the format's fallback`, () => {
    expect(
      determineOrigin({
        format: `gcdump`,
        entries: [relativeEntry(`Store.Order`)],
      }),
    ).toBe(`dotnet-gcdump`)
  })
})

describe(`categorizeHeapSnapshotConstructor`, () => {
  const { categorizeHeapSnapshotConstructor } = dotnetGcdumpOriginSpec

  test.each([
    { name: `System.String`, category: `string` },
    { name: `System.Double`, category: `number` },
    { name: `System.RuntimeType`, category: `object-shape` },
    { name: `System.String[]`, category: undefined },
    { name: `Store.String`, category: undefined },
  ])(`categorizes $name as $category`, ({ name, category }) => {
    expect(categorizeHeapSnapshotConstructor(name)).toBe(category)
  })
})

describe(`matchEntry`, () => {
  const { matchEntry } = dotnetGcdumpOriginSpec

  test(`strips the address of a COM callable wrapper`, () => {
    expect(
      matchEntry(relativeEntry(`[CCW 0x7ff6ab30 for type Store.Order]`)),
    ).toStrictEqual({ name: `[CCW for type Store.Order]` })
  })
})
