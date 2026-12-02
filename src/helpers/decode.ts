/**
 * Whether a value decoded from an input has a type.
 *
 * Narrows the value itself instead of copying it.
 */
export type Decoder<Value> = (value: unknown) => value is Value

/** The type a {@link Decoder} narrows a value to. */
export type Decoded<Type> = Type extends Decoder<infer Value> ? Value : never

export const isString: Decoder<string> = value => typeof value === `string`

/** A finite number, because JSON such as `1e999` decodes to infinity. */
export const isNumber: Decoder<number> = (value): value is number =>
  Number.isFinite(value)

/** An array whose elements each still need decoding. */
export const isArray: Decoder<readonly unknown[]> = value =>
  Array.isArray(value)

/**
 * An array of numbers, for a flat array of fixed-size records, whose records
 * cannot be decoded one at a time.
 */
export const isNumberArray: Decoder<readonly number[]> = (
  value,
): value is readonly number[] => {
  if (!isArray(value)) {
    return false
  }
  // A flat array can have tens of millions of elements, and `for...of` takes
  // several times as long.
  // eslint-disable-next-line @typescript-eslint/prefer-for-of
  for (let index = 0; index < value.length; index++) {
    if (!isNumber(value[index])) {
      return false
    }
  }
  return true
}

/** Any value, such as that of a field the parser does not read. */
export const isUnknown: Decoder<unknown> = (_value): _value is unknown => true

export const literal =
  <const Value extends string>(...values: Value[]): Decoder<Value> =>
  (value): value is Value =>
    values.some(literal => literal === value)

export const either =
  <Left, Right>(
    left: Decoder<Left>,
    right: Decoder<Right>,
  ): Decoder<Left | Right> =>
  value =>
    left(value) || right(value)

/** An object of any fields, each of which still needs decoding. */
export const isRecord: Decoder<Readonly<Record<string, unknown>>> = (
  value,
): value is Readonly<Record<string, unknown>> =>
  typeof value === `object` && value !== null

/** A value that can be missing, which some profilers write as `null`. */
export const optional =
  <Value>(decoder: Decoder<Value>): Decoder<Value | null | undefined> =>
  value =>
    value === undefined || value === null || decoder(value)

type Shape = Record<string, Decoder<unknown>>

type OptionalKey<S extends Shape> = {
  [Key in keyof S]: undefined extends Decoded<S[Key]> ? Key : never
}[keyof S]

type ShapeValue<S extends Shape> = {
  readonly [Key in keyof S as Exclude<Key, OptionalKey<S>>]: Decoded<S[Key]>
} & {
  readonly [Key in keyof S as Key & OptionalKey<S>]?: Decoded<S[Key]>
}

/** An object whose fields decode. It can have other fields too. */
export const object = <S extends Shape>(shape: S): Decoder<ShapeValue<S>> => {
  const fields = Object.entries(shape).filter(
    ([, decoder]) => decoder !== isUnknown,
  )
  const keys = fields.map(([key]) => key)
  const decoders = fields.map(([, decoder]) => decoder)
  return (value): value is ShapeValue<S> => {
    if (!isRecord(value)) {
      return false
    }
    for (let index = 0; index < keys.length; index++) {
      if (!decoders[index]!(value[keys[index]!])) {
        return false
      }
    }
    return true
  }
}
