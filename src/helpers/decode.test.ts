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
  { decoder: isString, name: `isString`, accepted: [``, `a`] },
  { decoder: isNumber, name: `isNumber`, accepted: [0, -1.5] },
  { decoder: isArray, name: `isArray`, accepted: [[], [1, `a`]] },
])(`$name accepts only its own values`, ({ decoder, accepted }) => {
  const others = [
    undefined,
    null,
    true,
    {},
    { length: 1 },
    NaN,
    Infinity,
    JSON.parse(`1e999`) as unknown,
  ]
  const samples = [`text`, 1, [1]].filter(
    sample => typeof sample !== typeof accepted[0],
  )

  expect(accepted.map(value => decoder(value))).toStrictEqual(
    accepted.map(() => true),
  )
  expect([...others, ...samples].filter(value => decoder(value))).toStrictEqual(
    [],
  )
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
