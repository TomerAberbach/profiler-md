import { describe, expect, test } from 'vitest'
import { absoluteEntry, determineOrigin, relativeEntry } from '../testing.ts'
import { vernierOriginSpec } from './vernier.ts'

describe(`detection`, () => {
  test(`detects Vernier by the product it writes`, () => {
    expect(
      determineOrigin({
        format: `firefox-processed-profile`,
        entries: [relativeEntry(`Array#each`)],
        hint: `Ruby/Vernier`,
      }),
    ).toBe(`vernier`)
  })
})

describe(`normalizeStackFrame`, () => {
  test(`drops the placeholder path of a C function`, () => {
    expect(
      vernierOriginSpec.normalizeStackFrame({
        name: `Hash#merge`,
        definition: { type: `file`, urlOrPath: `<cfunc>` },
      }),
    ).toStrictEqual({ name: `Hash#merge` })
  })
})

describe(`categorizeFunction`, () => {
  const { categorizeFunction } = vernierOriginSpec

  test.each([
    {
      scenario: `a gem is third-party`,
      entry: absoluteEntry(`call`, `gem:rack-3.2.9:lib/rack/etag.rb`),
      expected: `third-party`,
    },
    {
      scenario: `the standard library is stdlib`,
      entry: absoluteEntry(`parse`, `rubylib:3.4.11:json/common.rb`),
      expected: `stdlib`,
    },
    {
      scenario: `a method written in Ruby inside the interpreter is stdlib`,
      entry: relativeEntry(`Array#each`, `<internal:array>`),
      expected: `stdlib`,
    },
    {
      scenario: `an updated RubyGems is stdlib`,
      entry: absoluteEntry(
        `Gem::Version#<=>`,
        `file:///usr/local/lib/ruby/site_ruby/3.4.0/rubygems/version.rb`,
      ),
      expected: `stdlib`,
    },
    {
      scenario: `a C function is native`,
      entry: relativeEntry(`Hash#merge`),
      expected: `native`,
    },
    {
      scenario: `the application is ours`,
      entry: relativeEntry(`index`, `app/controllers/statuses_controller.rb`),
      expected: `ours`,
    },
    {
      scenario: `the application's own gems directory is ours`,
      entry: relativeEntry(`show`, `app/views/gems/show.rb`),
      expected: `ours`,
    },
  ])(`$scenario`, ({ entry, expected }) => {
    expect(categorizeFunction(entry)).toBe(expected)
  })
})

describe(`matchEntry`, () => {
  const { matchEntry } = vernierOriginSpec

  test.each([
    {
      scenario: `a gem's version`,
      url: `gem:rack-3.2.9:lib/rack/etag.rb`,
      expected: `gem:rack:lib/rack/etag.rb`,
    },
    {
      scenario: `a platform gem's version and platform`,
      url: `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri.rb`,
      expected: `gem:nokogiri:lib/nokogiri.rb`,
    },
    {
      scenario: `the version of Ruby`,
      url: `rubylib:3.4.11:json/common.rb`,
      expected: `rubylib:json/common.rb`,
    },
  ])(`strips $scenario`, ({ url, expected }) => {
    expect(matchEntry(absoluteEntry(`f`, url))).toStrictEqual({
      location: expected,
    })
  })

  test(`strips an anonymous class's address`, () => {
    expect(
      matchEntry(relativeEntry(`#<Class:0x0000ffff919ee6c0>#call`)),
    ).toStrictEqual({ name: `#<Class>#call` })
  })
})
