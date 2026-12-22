import { expect, test } from 'vitest'
import { determineOrigin, relativeEntry } from '../testing.ts'
import { stackprofOriginSpec } from './stackprof.ts'

test(`StackProf's own format resolves to StackProf`, () => {
  expect(determineOrigin({ format: `stackprof`, entries: [] })).toBe(
    `stackprof`,
  )
})

test(`drops the placeholder path of a method compiled from C`, () => {
  expect(
    stackprofOriginSpec.normalizeStackFrame({
      name: `String#split`,
      definition: { type: `file`, urlOrPath: `<cfunc>` },
    }),
  ).toStrictEqual({ name: `String#split` })
})

test.each([
  [`(garbage collector)`, undefined, `garbage-collector`],
  [`(marking)`, undefined, `garbage-collector`],
  [`(sweeping)`, undefined, `garbage-collector`],
  [`String#split`, undefined, `native`],
  [`Array#each`, `<internal:array>`, `stdlib`],
  [
    `Rack::Sendfile#call`,
    `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb`,
    `third-party`,
  ],
  [`App#work`, `/src/app/lib/work.rb`, `ours`],
])(`%s at %s is %s`, (name, path, category) => {
  expect(
    stackprofOriginSpec.categorizeFunction(relativeEntry(name, path)),
  ).toBe(category)
})
