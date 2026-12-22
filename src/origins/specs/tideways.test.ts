import { describe, expect, test } from 'vitest'
import { determineOrigin, logicalEntry, relativeEntry } from '../testing.ts'
import { tidewaysOriginSpec } from './tideways.ts'

describe(`detection`, () => {
  test(`detects tideways by the call that ends the profile`, () => {
    expect(
      determineOrigin({
        format: `xhprof`,
        entries: [relativeEntry(`tideways_xhprof_disable`)],
      }),
    ).toBe(`tideways`)
  })

  test(`detects tideways by the parser's origin hint`, () => {
    expect(
      determineOrigin({
        format: `xhprof`,
        hint: `tideways`,
        entries: [relativeEntry(`main()`)],
      }),
    ).toBe(`tideways`)
  })
})

describe(`categorizeFunction`, () => {
  test.each([
    { name: `tideways_xhprof_disable`, category: `native` },
    { name: `main()`, category: `ours` },
    { name: `strlen`, category: `stdlib` },
    { name: `{closure:pad_rows():5}`, category: `ours` },
    { name: `render_report`, category: `unknown` },
  ])(`$name is $category`, ({ name, category }) => {
    expect(tidewaysOriginSpec.categorizeFunction(relativeEntry(name))).toBe(
      category,
    )
  })

  test(`a program's method named like the extension's function is ours`, () => {
    const entry = logicalEntry(
      `tideways_xhprof_disable`,
      String.raw`App\Profiler`,
    )

    expect(tidewaysOriginSpec.categorizeFunction(entry)).toBe(`ours`)
  })
})
