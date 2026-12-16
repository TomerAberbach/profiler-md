import { describe, expect, test } from 'vitest'
import { matchRubyEntry, rubyLibraryCategory } from './ruby.ts'
import { relativeEntry } from './testing.ts'

describe(`rubyLibraryCategory`, () => {
  test(`installed gems are third-party`, () => {
    expect(
      rubyLibraryCategory(
        relativeEntry(
          `parse`,
          `/var/lib/gems/3.1.0/gems/rubocop-1.65.1/lib/rubocop/cli.rb`,
        ),
      ),
    ).toBe(`third-party`)
  })

  test.each([
    [`accept`, `/usr/lib/ruby/3.1.0/psych/visitors/visitor.rb`],
    [`activate`, `/usr/lib/ruby/vendor_ruby/rubygems.rb`],
    [`tap`, `<internal:kernel>`],
    [`activate`, `/usr/local/lib/ruby/site_ruby/3.4.0/rubygems.rb`],
    [`<=>`, `/usr/local/lib/ruby/site_ruby/3.4.0/rubygems/version.rb`],
    [`setup`, `/usr/local/lib/ruby/site_ruby/3.4.0/bundler/runtime.rb`],
  ])(`the standard-library %s method at %s is stdlib`, (name, path) => {
    expect(rubyLibraryCategory(relativeEntry(name, path))).toBe(`stdlib`)
  })

  test.each([
    `/usr/local/bin/rubocop`,
    `/usr/local/lib/ruby/site_ruby/3.4.0/deploy.rb`,
  ])(`leaves application code at %s to the origin's other rules`, path => {
    expect(rubyLibraryCategory(relativeEntry(`<main>`, path))).toBeUndefined()
  })
})

describe(`matchRubyEntry`, () => {
  test.each([
    [`an anonymous class`, `#<Class:0xffff758f5f00>#call`, `#<Class>#call`],
    [`an anonymous module`, `#<Module:0xffff758f67c0>#call`, `#<Module>#call`],
    [
      `a singleton method's receiver`,
      `#<Object:0xffff777ffd38>.call`,
      `#<Object>.call`,
    ],
  ])(`strips the heap address of %s`, (_description, name, expected) => {
    expect(
      matchRubyEntry(relativeEntry(name, `/app/lib/foo.rb`)),
    ).toStrictEqual({
      name: expected,
    })
  })

  test.each([
    [
      `a positive hash`,
      `#<Class:0xffff7d4c56f8>#_app_views_statuses_index_html_erb__1413656015224407105_3112`,
      `#<Class>#_app_views_statuses_index_html_erb`,
    ],
    [
      `a negative hash`,
      `#<Class:0xffff7d4c56f8>#_app_views_layouts_application_html_erb___77754931906950248_3144`,
      `#<Class>#_app_views_layouts_application_html_erb`,
    ],
    [
      `an owner-less label`,
      `_app_views_statuses_index_html_erb__1413656015224407105_3112`,
      `_app_views_statuses_index_html_erb`,
    ],
    [
      `a block`,
      `block in _app_views_statuses_index_html_erb___2193380913002583348_3112`,
      `block in _app_views_statuses_index_html_erb`,
    ],
  ])(
    `strips the hash and object id of a compiled template with %s`,
    (_description, name, expected) => {
      expect(matchRubyEntry(relativeEntry(name))).toStrictEqual({
        name: expected,
      })
    },
  )

  test.each([
    [
      `a gem`,
      `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch.rb`,
      `/usr/local/bundle/gems/actionpack/lib/action_dispatch.rb`,
    ],
    [
      `a gem whose name has a dash`,
      `/usr/local/bundle/gems/rails-html-sanitizer-1.6.2/lib/rails-html-sanitizer.rb`,
      `/usr/local/bundle/gems/rails-html-sanitizer/lib/rails-html-sanitizer.rb`,
    ],
    [
      `a platform gem`,
      `/usr/local/bundle/gems/nokogiri-1.18.9-aarch64-linux-gnu/lib/nokogiri.rb`,
      `/usr/local/bundle/gems/nokogiri/lib/nokogiri.rb`,
    ],
    [
      `a gem under a Ruby version directory`,
      `/usr/local/lib/ruby/gems/3.4.0/gems/rack-3.1.8/lib/rack.rb`,
      `/usr/local/lib/ruby/gems/3.4.0/gems/rack/lib/rack.rb`,
    ],
  ])(`strips the version of %s`, (_description, path, expected) => {
    expect(matchRubyEntry(relativeEntry(`call`, path))).toStrictEqual({
      location: expected,
    })
  })

  test.each([
    [`a constant-named owner`, `Gem::Specification.each_spec`],
    [`a method name ending in digits`, `Digest::SHA2#update_1_2`],
  ])(`%s matches by its own name`, (_description, name) => {
    expect(
      matchRubyEntry(relativeEntry(name, `/app/lib/foo.rb`)),
    ).toBeUndefined()
  })
})
