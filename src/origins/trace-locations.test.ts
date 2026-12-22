import { expect, test } from 'vitest'
import { locateArgument } from './trace-locations.ts'

test.each([
  {
    scenario: `a path and a line`,
    value: `/src/CMakeLists.txt:12`,
    expected: {
      source: { type: `file`, urlOrPath: `/src/CMakeLists.txt` },
      position: { line: 12, column: undefined },
    },
  },
  {
    scenario: `a path, a line, and a column`,
    value: `C:\\src\\a.c:12:3`,
    expected: {
      source: { type: `file`, urlOrPath: `C:\\src\\a.c` },
      position: { line: 12, column: 3 },
    },
  },
])(`turns $scenario into a location`, ({ value, expected }) => {
  const event = locateArgument(
    {
      type: `span`,
      name: `set`,
      arguments: { location: value, functionArgs: `A 1` },
      attributes: [{ key: `kind`, value: `x` }],
    },
    `location`,
  )

  expect(event).toStrictEqual({
    type: `span`,
    name: `set`,
    arguments: { functionArgs: `A 1` },
    attributes: [
      { key: `kind`, value: `x` },
      { key: `location`, value: expected },
    ],
  })
})

test.each([
  [`a name`, { detail: `std::vector<int>::push_back` }],
  [`a source range`, { detail: `<a.c:12:3, col:9>` }],
  [`a number`, { detail: 12 }],
  [`no argument of the key`, { other: `a.c:12` }],
  [`no arguments`, undefined],
])(`returns the event itself for %s`, (_, args) => {
  const event = { type: `span` as const, name: `Parse`, arguments: args }

  expect(locateArgument(event, `detail`)).toBe(event)
})
