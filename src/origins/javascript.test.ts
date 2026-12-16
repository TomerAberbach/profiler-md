import { describe, expect, test } from 'vitest'
import {
  javaScriptCategory,
  javaScriptConstructorCategory,
  nodeJavaScriptCategory,
  v8JavaScriptCategory,
  v8StringValueType,
} from './javascript.ts'
import { absoluteEntry, relativeEntry } from './testing.ts'

describe(`v8JavaScriptCategory`, () => {
  test(`a frame V8 names after a regular expression is regexp`, () => {
    expect(v8JavaScriptCategory(relativeEntry(`RegExp: /a/`))).toBe(`regexp`)
  })

  test(`any other frame takes its JavaScript category`, () => {
    expect(v8JavaScriptCategory(relativeEntry(`(idle)`))).toBe(`idle`)
  })
})

describe(`nodeJavaScriptCategory`, () => {
  test.each([`node:fs`, `node:internal/streams/readable`])(
    `the %s builtin is stdlib`,
    url => {
      expect(nodeJavaScriptCategory(absoluteEntry(`f`, url))).toBe(`stdlib`)
    },
  )

  test(`bun: specifiers are not treated as Node stdlib`, () => {
    // Reachable: a Bun profile with `node:` entries but no location-less JSC
    // builtin frames resolves to node, whose categorization then sees `bun:`.
    expect(nodeJavaScriptCategory(absoluteEntry(`f`, `bun:sqlite`))).toBe(
      `ours`,
    )
  })

  test(`V8 regexp frames are regexp`, () => {
    expect(nodeJavaScriptCategory(relativeEntry(`RegExp: /a/`))).toBe(`regexp`)
  })
})

describe(`javaScriptCategory`, () => {
  test(`a synthetic frame is categorized by its label`, () => {
    expect(javaScriptCategory(relativeEntry(`(garbage collector)`))).toBe(
      `garbage-collector`,
    )
  })

  // An anonymous function is a real frame, so its label names no category.
  test(`an anonymous function without a location is native`, () => {
    expect(javaScriptCategory(relativeEntry(`(anonymous function)`))).toBe(
      `native`,
    )
  })

  test.each([`Promise`, `get`, `next`, `[Symbol.split]`])(
    `the language's %s, which has no location, is stdlib`,
    name => {
      expect(javaScriptCategory(relativeEntry(name))).toBe(`stdlib`)
    },
  )

  test(`a located function named like the language's is left to the origin`, () => {
    expect(
      javaScriptCategory(absoluteEntry(`get`, `file:///app/src/cache.js`)),
    ).toBeUndefined()
  })

  test(`a host function without a location is native`, () => {
    expect(javaScriptCategory(relativeEntry(`createElement`))).toBe(`native`)
  })

  test.each([
    relativeEntry(`f`, `node_modules/lodash/lodash.js`),
    relativeEntry(`f`, `../node_modules/lodash/lodash.js`),
  ])(`a source at $location.path is third-party`, entry => {
    expect(javaScriptCategory(entry)).toBe(`third-party`)
  })

  test(`a source in a directory ending in node_modules is left to the origin`, () => {
    expect(
      javaScriptCategory(relativeEntry(`f`, `my_node_modules/index.js`)),
    ).toBeUndefined()
  })
})

describe(`javaScriptConstructorCategory`, () => {
  test.each([
    [`Array`, `array`],
    [`Uint8Array`, `array`],
    [`Array Iterator`, `array`],
    [`Function`, `function`],
    [`AsyncGeneratorFunction`, `function`],
    [`RegExp`, `regexp`],
  ])(`categorizes the language's %s class as %s`, (name, category) => {
    expect(javaScriptConstructorCategory(name)).toBe(category)
  })

  // A wrapper is an object holding a primitive, and a format types the
  // primitives themselves directly.
  test.each([`Number`, `String`, `Boolean`, `Symbol`, `BigInt`])(
    `leaves the %s wrapper class to the format`,
    name => {
      expect(javaScriptConstructorCategory(name)).toBeUndefined()
    },
  )

  // Only the format states that the host allocated a node. A program may
  // define a class named `Cache` or `Range` as readily as the web platform.
  test.each([`Window`, `HTMLDivElement`, `AbortController`, `Cache`, `Range`])(
    `leaves the web platform's %s to the format`,
    name => {
      expect(javaScriptConstructorCategory(name)).toBeUndefined()
    },
  )

  test.each([
    [`a global the language defines`, `Promise`],
    [`a class whose instances every format types as objects`, `Map Iterator`],
    [`a namespace object`, `Math`],
    [`a user-defined class`, `MyClass`],
    [`a JavaScriptCore class`, `FunctionExecutable`],
    [`a V8 class`, `system / Context`],
  ])(`leaves %s to the format`, (_description, name) => {
    expect(javaScriptConstructorCategory(name)).toBeUndefined()
  })
})

describe(`v8StringValueType`, () => {
  test.each([
    {
      scenario: `a concatenated string`,
      value: `ab`,
      category: `concatenated-string`,
      expected: `unknown`,
    },
    {
      scenario: `a sliced string`,
      value: `ab`,
      category: `sliced-string`,
      expected: `unknown`,
    },
    {
      scenario: `a string as long as V8's limit`,
      value: `x`.repeat(1024),
      category: `string`,
      expected: `prefix`,
    },
    {
      scenario: `a shorter string`,
      value: `x`.repeat(1023),
      category: `string`,
      expected: `whole`,
    },
  ] as const)(
    `the value of $scenario is $expected`,
    ({ value, category, expected }) => {
      expect(v8StringValueType(value, category)).toBe(expected)
    },
  )
})
