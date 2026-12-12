import { expect, expectTypeOf, test } from 'vitest'
import {
  either,
  isArray,
  isNumber,
  isNumberArray,
  isRecord,
  isString,
  literal,
  object,
  optional,
} from './decode.ts'

test.each([
  { value: ``, accepted: true },
  { value: `a`, accepted: true },
  { value: undefined, accepted: false },
  { value: null, accepted: false },
  { value: 1, accepted: false },
  { value: [`a`], accepted: false },
])(`isString decodes $value: $accepted`, ({ value, accepted }) => {
  expect(isString(value)).toBe(accepted)
})

test.each([
  { value: 0, accepted: true },
  { value: -1.5, accepted: true },
  { value: undefined, accepted: false },
  { value: null, accepted: false },
  { value: true, accepted: false },
  { value: `1`, accepted: false },
  { value: NaN, accepted: false },
  // `JSON.parse` returns this for a number such as 1e999.
  { value: Infinity, accepted: false },
])(`isNumber decodes $value: $accepted`, ({ value, accepted }) => {
  expect(isNumber(value)).toBe(accepted)
})

test.each([
  { value: [], accepted: true },
  { value: [1, `a`], accepted: true },
  { value: undefined, accepted: false },
  { value: null, accepted: false },
  { value: `text`, accepted: false },
  { value: { length: 1 }, accepted: false },
])(`isArray decodes $value: $accepted`, ({ value, accepted }) => {
  expect(isArray(value)).toBe(accepted)
})

test.each([
  { value: undefined, accepted: true },
  { value: 1, accepted: true },
  { value: null, accepted: true },
  { value: `1`, accepted: false },
])(`optional(isNumber) decodes $value: $accepted`, ({ value, accepted }) => {
  expect(optional(isNumber)(value)).toBe(accepted)
})

test.each([
  { value: [], accepted: true },
  { value: [1, -2.5], accepted: true },
  { value: [1, `2`], accepted: false },
  { value: [1, null], accepted: false },
  { value: [Infinity], accepted: false },
  { value: { length: 1 }, accepted: false },
])(`isNumberArray decodes $value: $accepted`, ({ value, accepted }) => {
  expect(isNumberArray(value)).toBe(accepted)
})

test.each([
  { value: `a`, accepted: true },
  { value: `b`, accepted: true },
  { value: `c`, accepted: false },
  { value: undefined, accepted: false },
])(`literal('a', 'b') decodes $value: $accepted`, ({ value, accepted }) => {
  expect(literal(`a`, `b`)(value)).toBe(accepted)
})

test.each([
  { value: 1, accepted: true },
  { value: `1`, accepted: true },
  { value: null, accepted: false },
])(
  `either(isNumber, isString) decodes $value: $accepted`,
  ({ value, accepted }) => {
    expect(either(isNumber, isString)(value)).toBe(accepted)
  },
)

test.each([
  { value: {}, accepted: true },
  { value: { key: 1 }, accepted: true },
  { value: null, accepted: false },
  { value: `text`, accepted: false },
])(`isRecord decodes $value: $accepted`, ({ value, accepted }) => {
  expect(isRecord(value)).toBe(accepted)
})

const isPoint = object({ x: isNumber, label: optional(isString) })

test.each([
  { scenario: `every field`, value: { x: 1, label: `a` }, accepted: true },
  { scenario: `no optional field`, value: { x: 1 }, accepted: true },
  {
    scenario: `a null optional field`,
    value: { x: 1, label: null },
    accepted: true,
  },
  { scenario: `another field`, value: { x: 1, y: [] }, accepted: true },
  { scenario: `a missing field`, value: { label: `a` }, accepted: false },
  { scenario: `a field of another type`, value: { x: `1` }, accepted: false },
  {
    scenario: `an optional field of another type`,
    value: { x: 1, label: 2 },
    accepted: false,
  },
])(
  `object decodes a value with $scenario: $accepted`,
  ({ value, accepted }) => {
    expect(isPoint(value)).toBe(accepted)
  },
)

test.each([undefined, null, 1, `text`])(`object rejects %s`, value => {
  expect(object({})(value)).toBe(false)
})

test(`object decodes nested objects`, () => {
  const isLine = object({ start: isPoint })

  expect(isLine({ start: { x: 1 } })).toBe(true)
  expect(isLine({ start: { x: null } })).toBe(false)
  expect(isLine({ start: null })).toBe(false)
})

test(`a decoded value has the type of its decoder`, () => {
  const value: unknown = { x: 1 }

  if (isPoint(value)) {
    expectTypeOf(value.x).toEqualTypeOf<number>()
    expectTypeOf(value.label).toEqualTypeOf<string | null | undefined>()
  }
})
