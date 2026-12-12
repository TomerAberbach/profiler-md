import { expectTypeOf, test } from 'vitest'
import type { DeepReadonly } from './types.ts'

test(`DeepReadonly leaves a primitive unchanged`, () => {
  expectTypeOf<DeepReadonly<number>>().toEqualTypeOf<number>()
  expectTypeOf<DeepReadonly<string>>().toEqualTypeOf<string>()
  expectTypeOf<DeepReadonly<boolean>>().toEqualTypeOf<boolean>()
  expectTypeOf<DeepReadonly<null>>().toEqualTypeOf<null>()
  expectTypeOf<DeepReadonly<undefined>>().toEqualTypeOf<undefined>()
})

test(`DeepReadonly makes an object's properties readonly at every depth`, () => {
  expectTypeOf<DeepReadonly<{ a: number; b: { c: string } }>>().toEqualTypeOf<{
    readonly a: number
    readonly b: { readonly c: string }
  }>()
})

test(`DeepReadonly makes an array and its elements readonly`, () => {
  expectTypeOf<DeepReadonly<number[]>>().toEqualTypeOf<readonly number[]>()
  expectTypeOf<DeepReadonly<{ x: number }[]>>().toEqualTypeOf<
    readonly { readonly x: number }[]
  >()
})

test(`DeepReadonly makes a map and its values readonly`, () => {
  expectTypeOf<DeepReadonly<Map<string, number>>>().toEqualTypeOf<
    ReadonlyMap<string, number>
  >()
  expectTypeOf<DeepReadonly<Map<string, { x: number }>>>().toEqualTypeOf<
    ReadonlyMap<string, { readonly x: number }>
  >()
})

test(`DeepReadonly makes a set and its members readonly`, () => {
  expectTypeOf<DeepReadonly<Set<string>>>().toEqualTypeOf<ReadonlySet<string>>()
  expectTypeOf<DeepReadonly<Set<{ x: number }>>>().toEqualTypeOf<
    ReadonlySet<{ readonly x: number }>
  >()
})

test(`DeepReadonly makes a typed array readonly`, () => {
  expectTypeOf<DeepReadonly<Float64Array>>().toEqualTypeOf<
    Readonly<Float64Array>
  >()
  expectTypeOf<DeepReadonly<Int32Array>>().toEqualTypeOf<Readonly<Int32Array>>()
  expectTypeOf<DeepReadonly<Uint8Array>>().toEqualTypeOf<Readonly<Uint8Array>>()
})
