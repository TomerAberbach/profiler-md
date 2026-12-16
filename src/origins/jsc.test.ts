import { describe, expect, test } from 'vitest'
import { jscConstructorCategory, jscRegExpCategory } from './jsc.ts'
import { relativeEntry } from './testing.ts'

describe(`jscRegExpCategory`, () => {
  test.each([String.raw`/a\/b+/gu`, `/a/`])(
    `the regular expression literal %s is regexp`,
    name => {
      expect(jscRegExpCategory(relativeEntry(name))).toBe(`regexp`)
    },
  )

  test.each([
    [`a function's name`, relativeEntry(`parse`)],
    [`a located literal`, relativeEntry(`/a/`, `src/index.js`)],
  ])(`%s is left to the origin`, (_description, entry) => {
    expect(jscRegExpCategory(entry)).toBeUndefined()
  })
})

describe(`jscConstructorCategory`, () => {
  test.each([
    [`FunctionExecutable`, `code`],
    [`UnlinkedFunctionCodeBlock`, `code`],
    [`JSLexicalEnvironment`, `internal`],
    [`<root>`, `internal`],
    [`SparseArrayValueMap`, `array`],
    [`TextEncoderStreamEncoder`, `native`],
    [`symbol`, `symbol`],
  ])(`categorizes the engine's %s class as %s`, (name, category) => {
    expect(jscConstructorCategory(name)).toBe(category)
  })

  test.each([
    [`a class the language defines`, `Promise`],
    [`an engine class the snapshot's flags categorize`, `InternalPromise`],
    [`a user-defined class`, `MyClass`],
  ])(`leaves %s uncategorized`, (_description, name) => {
    expect(jscConstructorCategory(name)).toBeUndefined()
  })
})
