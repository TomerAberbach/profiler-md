import { describe, expect, test } from 'vitest'
import { spiderMonkeyConstructorCategory } from './spidermonkey.ts'

describe(`spiderMonkeyConstructorCategory`, () => {
  test.each([
    { scenario: `a function call's scope`, name: `Call`, category: `internal` },
    { scenario: `a script's source`, name: `ScriptSource`, category: `code` },
    {
      scenario: `the window's named elements`,
      name: `WindowProperties`,
      category: `native`,
    },
    {
      scenario: `an object's layout`,
      name: `js::Shape`,
      category: `object-shape`,
    },
    { scenario: `a language class`, name: `Array`, category: undefined },
    { scenario: `an object`, name: `Object`, category: undefined },
  ])(`categorizes $scenario as $category`, ({ name, category }) => {
    expect(spiderMonkeyConstructorCategory(name)).toBe(category)
  })
})
