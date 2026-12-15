import { describe, expect, test } from 'vitest'
import { relativeEntry } from '../testing.ts'
import { wasmtimeOriginSpec } from './wasmtime.ts'

const HASH = `h91e9fba482bc056e`

describe(`categorizeEntry`, () => {
  const { categorizeEntry } = wasmtimeOriginSpec

  test.each([
    {
      scenario: `a standard library function is stdlib`,
      name: `std::io::Write::write_all::${HASH}`,
      expected: `stdlib`,
    },
    {
      scenario: `a crate's implementation of a standard trait is native`,
      name: `<walkdir::IntoIter as core::iter::Iterator>::next::${HASH}`,
      expected: `native`,
    },
    {
      scenario: `a C++ standard namespace is native`,
      name: `std::vector<int>::push_back`,
      expected: `native`,
    },
  ])(`$scenario`, ({ name, expected }) => {
    expect(categorizeEntry(relativeEntry(name))).toBe(expected)
  })
})

test(`categorizes a function of a named module as ours`, () => {
  expect(
    wasmtimeOriginSpec.categorizeEntry(relativeEntry(`work`, `main.wasm`)),
  ).toBe(`ours`)
})

describe(`matchEntry`, () => {
  const { matchEntry } = wasmtimeOriginSpec

  test.each([
    {
      scenario: `a symbol's hash`,
      name: `rg::main::${HASH}`,
      expected: `rg::main`,
    },
    {
      scenario: `a crate's hash`,
      name: `__rustc[de2ca18b4c54d5b8]::__rust_dealloc`,
      expected: `__rustc::__rust_dealloc`,
    },
  ])(`strips $scenario`, ({ name, expected }) => {
    expect(matchEntry(relativeEntry(name))).toStrictEqual({ name: expected })
  })
})
