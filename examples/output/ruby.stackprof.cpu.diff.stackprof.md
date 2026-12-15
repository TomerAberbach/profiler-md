# CPU sample profile diff

Collected 2,903 → 3,005 samples (+102 samples, +3.5%).

| Category          |  Change | Delta |             % |   CPU samples |
| ----------------- | ------: | ----: | ------------: | ------------: |
| Native            |  +20.4% |  +206 | 34.7% → 40.4% | 1,008 → 1,214 |
| Third-party       |   +7.7% |   +74 | 33.3% → 34.6% |   967 → 1,041 |
| Garbage collector |  -20.2% |  -160 | 27.3% → 21.1% |     793 → 633 |
| Ours              |   -7.7% |    -5 |   2.2% → 2.0% |       65 → 60 |
| Standard library  |   -9.5% |    -6 |   2.2% → 1.9% |       63 → 57 |
| Unknown           | removed |    -7 |   0.2% → 0.0% |         7 → 0 |

Paths starting with `./` or `../` are relative to `/src/app/`.

The cost of recursive calls may be overcounted.

## Hottest functions

### Self CPU samples

#### Regressions

Functions with the largest increase in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|   Change | Delta |            % | CPU samples | Function                                                        | Location                                                                                                               |
| -------: | ----: | -----------: | ----------: | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
|   +60.6% |   +40 |  2.3% → 3.5% |    66 → 106 | `Nokogiri::XML::Node#html_standard_serialize`                   | `<unknown>`                                                                                                            |
|   +49.1% |   +28 |  2.0% → 2.8% |     57 → 85 | `Nokogiri::HTML4::Document.new`                                 | `<unknown>`                                                                                                            |
| +1500.0% |   +15 | <0.1% → 0.5% |      1 → 16 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb:17 → 15` |
|   +82.4% |   +14 |  0.6% → 1.0% |     17 → 31 | `Class#new`                                                     | `<unknown>`                                                                                                            |
|   +70.6% |   +12 |  0.6% → 1.0% |     17 → 29 | `String#split`                                                  | `<unknown>`                                                                                                            |
|  +111.1% |   +10 |  0.3% → 0.6% |      9 → 19 | `String.new`                                                    | `<unknown>`                                                                                                            |
|   +90.9% |   +10 |  0.4% → 0.7% |     11 → 21 | `Hash#merge`                                                    | `<unknown>`                                                                                                            |
|  +225.0% |    +9 |  0.1% → 0.4% |      4 → 13 | `Rails::HTML::Sanitizer#properly_encode`                        | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:32`                                     |
|   +11.4% |    +9 |  2.7% → 2.9% |     79 → 88 | `Digest::Base#<<`                                               | `<unknown>`                                                                                                            |
|  +300.0% |    +9 |  0.1% → 0.4% |      3 → 12 | `Loofah::ScrubBehavior.resolve_scrubber`                        | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:59`                                                       |
|    +6.3% |    +8 |  4.3% → 4.5% |   126 → 134 | `Nokogiri::Gumbo.fragment`                                      | `<unknown>`                                                                                                            |
|  +175.0% |    +7 |  0.1% → 0.4% |      4 → 11 | `I18n::Base#normalize_key`                                      | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:470`                                                                   |
|  +116.7% |    +7 |  0.2% → 0.4% |      6 → 13 | `Nokogiri::XML::DocumentFragment#to_html`                       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb:138`                   |
|   +87.5% |    +7 |  0.3% → 0.5% |      8 → 15 | `Kernel#extend`                                                 | `<unknown>`                                                                                                            |
|   +87.5% |    +7 |  0.3% → 0.5% |      8 → 15 | `Array#join`                                                    | `<unknown>`                                                                                                            |
|  +140.0% |    +7 |  0.2% → 0.4% |      5 → 12 | `Set#include?`                                                  | `/usr/local/lib/ruby/3.4.0/set.rb:396`                                                                                 |
|  +100.0% |    +6 |  0.2% → 0.4% |      6 → 12 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!`        | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:299`                                                   |
|   +33.3% |    +6 |  0.6% → 0.8% |     18 → 24 | `Nokogiri::HTML5::Node#write_to`                                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:39`                               |
|  +300.0% |    +6 |  0.1% → 0.3% |       2 → 8 | `Hash#fetch`                                                    | `<unknown>`                                                                                                            |
|  +150.0% |    +6 |  0.1% → 0.3% |      4 → 10 | `Kernel#is_a?`                                                  | `<unknown>`                                                                                                            |

##### Native

|  Change | Delta |           % | CPU samples | Function                                      | Location    |
| ------: | ----: | ----------: | ----------: | --------------------------------------------- | ----------- |
|  +60.6% |   +40 | 2.3% → 3.5% |    66 → 106 | `Nokogiri::XML::Node#html_standard_serialize` | `<unknown>` |
|  +49.1% |   +28 | 2.0% → 2.8% |     57 → 85 | `Nokogiri::HTML4::Document.new`               | `<unknown>` |
|  +82.4% |   +14 | 0.6% → 1.0% |     17 → 31 | `Class#new`                                   | `<unknown>` |
|  +70.6% |   +12 | 0.6% → 1.0% |     17 → 29 | `String#split`                                | `<unknown>` |
| +111.1% |   +10 | 0.3% → 0.6% |      9 → 19 | `String.new`                                  | `<unknown>` |
|  +90.9% |   +10 | 0.4% → 0.7% |     11 → 21 | `Hash#merge`                                  | `<unknown>` |
|  +11.4% |    +9 | 2.7% → 2.9% |     79 → 88 | `Digest::Base#<<`                             | `<unknown>` |
|   +6.3% |    +8 | 4.3% → 4.5% |   126 → 134 | `Nokogiri::Gumbo.fragment`                    | `<unknown>` |
|  +87.5% |    +7 | 0.3% → 0.5% |      8 → 15 | `Kernel#extend`                               | `<unknown>` |
|  +87.5% |    +7 | 0.3% → 0.5% |      8 → 15 | `Array#join`                                  | `<unknown>` |
| +300.0% |    +6 | 0.1% → 0.3% |       2 → 8 | `Hash#fetch`                                  | `<unknown>` |
| +150.0% |    +6 | 0.1% → 0.3% |      4 → 10 | `Kernel#is_a?`                                | `<unknown>` |
|  +85.7% |    +6 | 0.2% → 0.4% |      7 → 13 | `ERB::Util.html_escape`                       | `<unknown>` |
| +200.0% |    +6 | 0.1% → 0.3% |       3 → 9 | `Nokogiri::XML::Node#content`                 | `<unknown>` |
|   +4.1% |    +5 | 4.2% → 4.3% |   123 → 128 | `Module#extend_object`                        | `<unknown>` |
| +250.0% |    +5 | 0.1% → 0.2% |       2 → 7 | `Hash#[]`                                     | `<unknown>` |
|  +62.5% |    +5 | 0.3% → 0.4% |      8 → 13 | `Kernel#lambda`                               | `<unknown>` |
|  +25.0% |    +5 | 0.7% → 0.8% |     20 → 25 | `Regexp#match?`                               | `<unknown>` |
|     new |    +5 | 0.0% → 0.2% |       0 → 5 | `String#downcase!`                            | `<unknown>` |
|     new |    +5 | 0.0% → 0.2% |       0 → 5 | `String#sub!`                                 | `<unknown>` |

##### Third-party

|   Change | Delta |            % | CPU samples | Function                                                        | Location                                                                                                               |
| -------: | ----: | -----------: | ----------: | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| +1500.0% |   +15 | <0.1% → 0.5% |      1 → 16 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb:17 → 15` |
|  +225.0% |    +9 |  0.1% → 0.4% |      4 → 13 | `Rails::HTML::Sanitizer#properly_encode`                        | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:32`                                     |
|  +300.0% |    +9 |  0.1% → 0.4% |      3 → 12 | `Loofah::ScrubBehavior.resolve_scrubber`                        | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:59`                                                       |
|  +175.0% |    +7 |  0.1% → 0.4% |      4 → 11 | `I18n::Base#normalize_key`                                      | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:470`                                                                   |
|  +116.7% |    +7 |  0.2% → 0.4% |      6 → 13 | `Nokogiri::XML::DocumentFragment#to_html`                       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb:138`                   |
|  +100.0% |    +6 |  0.2% → 0.4% |      6 → 12 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!`        | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:299`                                                   |
|   +33.3% |    +6 |  0.6% → 0.8% |     18 → 24 | `Nokogiri::HTML5::Node#write_to`                                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:39`                               |
|      new |    +5 |  0.0% → 0.2% |       0 → 5 | `ActionView::RoutingUrlFor#url_options`                         | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/routing_url_for.rb:124`                                       |
|    +7.6% |    +5 |  2.3% → 2.4% |     66 → 71 | `Nokogiri::XML::Document#decorate`                              | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410`                            |
|  +133.3% |    +4 |  0.1% → 0.2% |       3 → 7 | `I18n::Base#normalize_keys`                                     | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:393`                                                                   |
|   +57.1% |    +4 |  0.2% → 0.4% |      7 → 11 | `Rails::HTML::PermitScrubber#scrub_attributes`                  | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:112`                                    |
|   +30.8% |    +4 |  0.4% → 0.6% |     13 → 17 | `Nokogiri::XML::NodeSet#to_html`                                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:343`                            |
|   +50.0% |    +4 |  0.3% → 0.4% |      8 → 12 | `Loofah::HTML5::Scrub.prefixed_attribute_name`                  | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:99`                                                    |
|   +36.4% |    +4 |  0.4% → 0.5% |     11 → 15 | `I18n::Config#default_locale`                                   | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/config.rb:64`                                                             |
|      new |    +4 |  0.0% → 0.1% |       0 → 4 | `I18n::Utils.except`                                            | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/utils.rb:7`                                                               |
|  +200.0% |    +4 |  0.1% → 0.2% |       2 → 6 | `Rails::HTML::PermitScrubber#allowed_node?`                     | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:83`                                     |
|      new |    +3 |  0.0% → 0.1% |       0 → 3 | `ActionDispatch::Cookies#call`                                  | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:706`                                |
|      new |    +3 |  0.0% → 0.1% |       0 → 3 | `Rack::Runtime#call`                                            | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`                                                             |
|   +60.0% |    +3 |  0.2% → 0.3% |       5 → 8 | `I18n::Backend::Base#translate`                                 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb:28`                                                       |
|   +33.3% |    +3 |  0.3% → 0.4% |      9 → 12 | `I18n::Backend::Fallbacks#translate`                            | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`                                                  |

##### Ours

|  Change | Delta |            % | CPU samples | Function                                                                                         | Location                                     |
| ------: | ----: | -----------: | ----------: | ------------------------------------------------------------------------------------------------ | -------------------------------------------- |
| +200.0% |    +2 | <0.1% → 0.1% |       1 → 3 | `#<Class:0x0000ffff782e5478>#_app_views_layouts_application_html_erb___1514709414407744634_3960` | `./app/views/layouts/application.html.erb`   |
|     new |    +2 |  0.0% → 0.1% |       0 → 2 | `StatusesController#index`                                                                       | `./app/controllers/statuses_controller.rb:4` |

##### Standard library

|  Change | Delta |            % | CPU samples | Function                                    | Location                                            |
| ------: | ----: | -----------: | ----------: | ------------------------------------------- | --------------------------------------------------- |
| +140.0% |    +7 |  0.2% → 0.4% |      5 → 12 | `Set#include?`                              | `/usr/local/lib/ruby/3.4.0/set.rb:396`              |
| +400.0% |    +4 | <0.1% → 0.2% |       1 → 5 | `Integer#times`                             | `<internal:numeric>:250`                            |
| +300.0% |    +3 | <0.1% → 0.1% |       1 → 4 | `Gem::Version#<=>`                          | `/usr/local/lib/ruby/3.4.0/rubygems/version.rb:360` |
|     new |    +2 |  0.0% → 0.1% |       0 → 2 | `Random::Formatter#urlsafe_base64`          | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:146` |
|     new |    +1 | 0.0% → <0.1% |       0 → 1 | `Random::Formatter#hex`                     | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:93`  |
|     new |    +1 | 0.0% → <0.1% |       0 → 1 | `Gem::BUNDLED_GEMS.warning?`                | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb:132`     |
|     new |    +1 | 0.0% → <0.1% |       0 → 1 | `MonitorMixin::ConditionVariable#broadcast` | `/usr/local/lib/ruby/3.4.0/monitor.rb:139`          |

#### Improvements

Functions with the largest decrease in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % | CPU samples | Function                                                                                   | Location                                                                                               |
| ------: | ----: | ------------: | ----------: | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
|  -42.5% |  -134 |  10.9% → 6.0% |   315 → 181 | `(marking)`                                                                                | `<unknown>`                                                                                            |
|   -5.2% |   -25 | 16.4% → 15.0% |   477 → 452 | `(sweeping)`                                                                               | `<unknown>`                                                                                            |
|  -46.2% |   -18 |   1.3% → 0.7% |     39 → 21 | `String#gsub!`                                                                             | `<unknown>`                                                                                            |
|  -50.0% |   -13 |   0.9% → 0.4% |     26 → 13 | `String#encode`                                                                            | `<unknown>`                                                                                            |
|  -29.3% |   -12 |   1.4% → 1.0% |     41 → 29 | `Nokogiri::XML::NodeSet#each`                                                              | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233`            |
|  -57.1% |   -12 |   0.7% → 0.3% |      21 → 9 | `Nokogiri::XML::Document#decorators`                                                       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:369`            |
|  -35.7% |   -10 |   1.0% → 0.6% |     28 → 18 | `Nokogiri::HTML5::DocumentFragment#initialize`                                             | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:146` |
|  -28.1% |    -9 |   1.1% → 0.8% |     32 → 23 | `Array#each`                                                                               | `<internal:array>:219`                                                                                 |
|  -14.3% |    -9 |   2.2% → 1.8% |     63 → 54 | `#<Class:0x0000ffff782e5478>#_app_views_statuses_index_html_erb__2665392679201754737_3136` | `./app/views/statuses/index.html.erb`                                                                  |
|  -64.3% |    -9 |   0.5% → 0.2% |      14 → 5 | `Rails::HTML::PermitScrubber#scrub`                                                        | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:66`                     |
|  -50.0% |    -7 |   0.5% → 0.2% |      14 → 7 | `ActionDispatch::Journey::Format#evaluate`                                                 | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb:39`                   |
|  -50.0% |    -7 |   0.5% → 0.2% |      14 → 7 | `Nokogiri::XML::DocumentFragment.new`                                                      | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb:42`    |
| removed |    -7 |   0.2% → 0.0% |       7 → 0 | `(no call stack)`                                                                          | `<unknown>`                                                                                            |
|  -46.2% |    -6 |   0.4% → 0.2% |      13 → 7 | `Enumerable#detect`                                                                        | `<unknown>`                                                                                            |
|  -83.3% |    -5 |  0.2% → <0.1% |       6 → 1 | `ActionView::Helpers::UrlHelper#link_to`                                                   | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb:198`                    |
|  -80.0% |    -4 |  0.2% → <0.1% |       5 → 1 | `Nokogiri::XML::Node::SaveOptions#initialize`                                              | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node/save_options.rb:47`    |
|  -44.4% |    -4 |   0.3% → 0.2% |       9 → 5 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag`                                  | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb:207`              |
|  -80.0% |    -4 |  0.2% → <0.1% |       5 → 1 | `Singleton::SingletonClassMethods#instance`                                                | `/usr/local/lib/ruby/3.4.0/singleton.rb:126`                                                           |
| removed |    -4 |   0.1% → 0.0% |       4 → 0 | `I18n::Backend::Simple::Implementation#initialized?`                                       | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/simple.rb:28`                                     |
|  -57.1% |    -4 |   0.2% → 0.1% |       7 → 3 | `String#initialize`                                                                        | `<unknown>`                                                                                            |

##### Native

|  Change | Delta |            % | CPU samples | Function                                     | Location    |
| ------: | ----: | -----------: | ----------: | -------------------------------------------- | ----------- |
|  -46.2% |   -18 |  1.3% → 0.7% |     39 → 21 | `String#gsub!`                               | `<unknown>` |
|  -50.0% |   -13 |  0.9% → 0.4% |     26 → 13 | `String#encode`                              | `<unknown>` |
|  -46.2% |    -6 |  0.4% → 0.2% |      13 → 7 | `Enumerable#detect`                          | `<unknown>` |
|  -57.1% |    -4 |  0.2% → 0.1% |       7 → 3 | `String#initialize`                          | `<unknown>` |
| removed |    -3 |  0.1% → 0.0% |       3 → 0 | `Nokogiri::XML::Node#internal_subset`        | `<unknown>` |
|  -37.5% |    -3 |  0.3% → 0.2% |       8 → 5 | `Nokogiri::XML::Node#attribute_nodes`        | `<unknown>` |
|  -75.0% |    -3 | 0.1% → <0.1% |       4 → 1 | `Symbol#end_with?`                           | `<unknown>` |
| removed |    -3 |  0.1% → 0.0% |       3 → 0 | `String#to_sym`                              | `<unknown>` |
|  -75.0% |    -3 | 0.1% → <0.1% |       4 → 1 | `Encoding.find`                              | `<unknown>` |
|  -37.5% |    -3 |  0.3% → 0.2% |       8 → 5 | `Nokogiri::XML::Document#encoding=`          | `<unknown>` |
|  -30.0% |    -3 |  0.3% → 0.2% |      10 → 7 | `Hash#except`                                | `<unknown>` |
| removed |    -3 |  0.1% → 0.0% |       3 → 0 | `IO::generic_writable#<<`                    | `<unknown>` |
|  -60.0% |    -3 |  0.2% → 0.1% |       5 → 2 | `OpenSSL::HMAC#initialize`                   | `<unknown>` |
| removed |    -2 |  0.1% → 0.0% |       2 → 0 | `#<Class:0x0000ffffa325a820>.lambda`         | `<unknown>` |
| removed |    -2 |  0.1% → 0.0% |       2 → 0 | `Regexp#match`                               | `<unknown>` |
|  -40.0% |    -2 |  0.2% → 0.1% |       5 → 3 | `Nokogiri::XML::DocumentFragment.native_new` | `<unknown>` |
|  -50.0% |    -2 |         0.1% |       4 → 2 | `Nokogiri::XML::Node#node_type`              | `<unknown>` |
|  -50.0% |    -1 | 0.1% → <0.1% |       2 → 1 | `Integer#upto`                               | `<unknown>` |
|   -5.0% |    -1 |  0.7% → 0.6% |     20 → 19 | `Hash#each`                                  | `<unknown>` |
|   -6.7% |    -1 |         0.5% |     15 → 14 | `Nokogiri::XML::Node#node_name`              | `<unknown>` |

##### Third-party

|  Change | Delta |            % | CPU samples | Function                                                  | Location                                                                                                    |
| ------: | ----: | -----------: | ----------: | --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
|  -29.3% |   -12 |  1.4% → 1.0% |     41 → 29 | `Nokogiri::XML::NodeSet#each`                             | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233`                 |
|  -57.1% |   -12 |  0.7% → 0.3% |      21 → 9 | `Nokogiri::XML::Document#decorators`                      | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:369`                 |
|  -35.7% |   -10 |  1.0% → 0.6% |     28 → 18 | `Nokogiri::HTML5::DocumentFragment#initialize`            | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:146`      |
|  -64.3% |    -9 |  0.5% → 0.2% |      14 → 5 | `Rails::HTML::PermitScrubber#scrub`                       | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:66`                          |
|  -50.0% |    -7 |  0.5% → 0.2% |      14 → 7 | `ActionDispatch::Journey::Format#evaluate`                | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb:39`                        |
|  -50.0% |    -7 |  0.5% → 0.2% |      14 → 7 | `Nokogiri::XML::DocumentFragment.new`                     | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb:42`         |
|  -83.3% |    -5 | 0.2% → <0.1% |       6 → 1 | `ActionView::Helpers::UrlHelper#link_to`                  | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb:198`                         |
|  -80.0% |    -4 | 0.2% → <0.1% |       5 → 1 | `Nokogiri::XML::Node::SaveOptions#initialize`             | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node/save_options.rb:47`         |
|  -44.4% |    -4 |  0.3% → 0.2% |       9 → 5 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb:207`                   |
| removed |    -4 |  0.1% → 0.0% |       4 → 0 | `I18n::Backend::Simple::Implementation#initialized?`      | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/simple.rb:28`                                          |
|  -75.0% |    -3 | 0.1% → <0.1% |       4 → 1 | `ActionDispatch::Journey::Router#serve`                   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb:30`                          |
|  -60.0% |    -3 |  0.2% → 0.1% |       5 → 2 | `I18n::Base#locale_available?`                            | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:405`                                                        |
|  -60.0% |    -3 |  0.2% → 0.1% |       5 → 2 | `ActiveSupport::NumberHelper::NumberConverter#initialize` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb:124 → 127` |
| removed |    -3 |  0.1% → 0.0% |       3 → 0 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse`        | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:171`                                           |
| removed |    -3 |  0.1% → 0.0% |       3 → 0 | `Rails::HTML::PermitScrubber#initialize`                  | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:52`                          |
|  -42.9% |    -3 |  0.2% → 0.1% |       7 → 4 | `Nokogiri::XML::Node#to_format`                           | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1676`                    |
|  -75.0% |    -3 | 0.1% → <0.1% |       4 → 1 | `Rails::HTML::Concern::Serializer::UTF8Encode#serialize`  | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:191`                         |
|  -30.0% |    -3 |  0.3% → 0.2% |      10 → 7 | `Nokogiri::XML::Node#serialize`                           | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1417`                    |
|  -50.0% |    -3 |  0.2% → 0.1% |       6 → 3 | `Nokogiri::HTML5::Document#initialize`                    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document.rb:167`               |
|  -37.5% |    -3 |  0.3% → 0.2% |       8 → 5 | `I18n.fallbacks`                                          | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:17`                                       |

##### Garbage collector

|  Change | Delta |             % | CPU samples | Function              | Location    |
| ------: | ----: | ------------: | ----------: | --------------------- | ----------- |
|  -42.5% |  -134 |  10.9% → 6.0% |   315 → 181 | `(marking)`           | `<unknown>` |
|   -5.2% |   -25 | 16.4% → 15.0% |   477 → 452 | `(sweeping)`          | `<unknown>` |
| removed |    -1 |  <0.1% → 0.0% |       1 → 0 | `(garbage collector)` | `<unknown>` |

##### Ours

| Change | Delta |           % | CPU samples | Function                                                                                   | Location                              |
| -----: | ----: | ----------: | ----------: | ------------------------------------------------------------------------------------------ | ------------------------------------- |
| -14.3% |    -9 | 2.2% → 1.8% |     63 → 54 | `#<Class:0x0000ffff782e5478>#_app_views_statuses_index_html_erb__2665392679201754737_3136` | `./app/views/statuses/index.html.erb` |

##### Standard library

|  Change | Delta |            % | CPU samples | Function                                    | Location                                            |
| ------: | ----: | -----------: | ----------: | ------------------------------------------- | --------------------------------------------------- |
|  -28.1% |    -9 |  1.1% → 0.8% |     32 → 23 | `Array#each`                                | `<internal:array>:219`                              |
|  -80.0% |    -4 | 0.2% → <0.1% |       5 → 1 | `Singleton::SingletonClassMethods#instance` | `/usr/local/lib/ruby/3.4.0/singleton.rb:126`        |
|  -50.0% |    -2 |         0.1% |       4 → 2 | `Kernel#tap`                                | `<internal:kernel>:89`                              |
| removed |    -2 |  0.1% → 0.0% |       2 → 0 | `Array#select`                              | `<internal:array>:262`                              |
| removed |    -2 |  0.1% → 0.0% |       2 → 0 | `Time.now`                                  | `<internal:timev>:264`                              |
| removed |    -1 | <0.1% → 0.0% |       1 → 0 | `OpenSSL::Cipher#random_iv`                 | `/usr/local/lib/ruby/3.4.0/openssl/cipher.rb:55`    |
|  -50.0% |    -1 | 0.1% → <0.1% |       2 → 1 | `block (3 levels) in <class:Digest>`        | `/usr/local/lib/ruby/3.4.0/openssl/digest.rb:31`    |
| removed |    -1 | <0.1% → 0.0% |       1 → 0 | `Symbol#to_sym`                             | `<internal:symbol>:37`                              |
|  -50.0% |    -1 | 0.1% → <0.1% |       2 → 1 | `Gem::Version.new`                          | `/usr/local/lib/ruby/3.4.0/rubygems/version.rb:203` |
| removed |    -1 | <0.1% → 0.0% |       1 → 0 | `String#unpack`                             | `<internal:pack>:23`                                |
|  -50.0% |    -1 | 0.1% → <0.1% |       2 → 1 | `String#unpack1`                            | `<internal:pack>:33`                                |

#### Lines

Lines with the largest change in contribution to each function's self samples.

##### `Nokogiri::XML::DocumentFragment#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb:138`)

|  Change | Delta |             % | CPU samples | Location                                                                                             |
| ------: | ----: | ------------: | ----------: | ---------------------------------------------------------------------------------------------------- |
| +100.0% |    +1 | 16.7% → 15.4% |       1 → 2 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb:139` |

##### `Nokogiri::HTML5::Node#write_to` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:39`)

|  Change | Delta |           % | CPU samples | Location                                                                                 |
| ------: | ----: | ----------: | ----------: | ---------------------------------------------------------------------------------------- |
| removed |    -1 | 5.6% → 0.0% |       1 → 0 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:40` |

##### `ActionView::RoutingUrlFor#url_options` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/routing_url_for.rb:124`)

| Change | Delta |            % | CPU samples | Location                                                                         |
| -----: | ----: | -----------: | ----------: | -------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 20.0% |       0 → 1 | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/routing_url_for.rb:125` |

##### `Nokogiri::XML::Document#decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410`)

| Change | Delta |           % | CPU samples | Location                                                                                    |
| -----: | ----: | ----------: | ----------: | ------------------------------------------------------------------------------------------- |
|    new |    +4 | 0.0% → 5.6% |       0 → 4 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:411` |
| -50.0% |    -3 | 9.1% → 4.2% |       6 → 3 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:413` |

##### `Rails::HTML::PermitScrubber#scrub_attributes` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:112`)

|  Change | Delta |            % | CPU samples | Location                                                                            |
| ------: | ----: | -----------: | ----------: | ----------------------------------------------------------------------------------- |
| removed |    -1 | 14.3% → 0.0% |       1 → 0 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:115` |

##### `I18n::Backend::Base#translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb:28`)

| Change | Delta |            % | CPU samples | Location                                                         |
| -----: | ----: | -----------: | ----------: | ---------------------------------------------------------------- |
|    new |    +1 | 0.0% → 12.5% |       0 → 1 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb:33` |

##### `I18n::Backend::Fallbacks#translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`)

| Change | Delta |           % | CPU samples | Location                                                              |
| -----: | ----: | ----------: | ----------: | --------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 8.3% |       0 → 1 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:57` |

##### `Integer#times` (`<internal:numeric>:250`)

| Change | Delta |            % | CPU samples | Location                 |
| -----: | ----: | -----------: | ----------: | ------------------------ |
|    new |    +1 | 0.0% → 20.0% |       0 → 1 | `<internal:numeric>:252` |

##### `MonitorMixin::ConditionVariable#broadcast` (`/usr/local/lib/ruby/3.4.0/monitor.rb:139`)

| Change | Delta |             % | CPU samples | Location                                   |
| -----: | ----: | ------------: | ----------: | ------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |       0 → 1 | `/usr/local/lib/ruby/3.4.0/monitor.rb:140` |

##### `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233`)

| Change | Delta |           % | CPU samples | Location                                                                                    |
| -----: | ----: | ----------: | ----------: | ------------------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 3.4% |       0 → 1 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:237` |

##### `Array#each` (`<internal:array>:219`)

| Change | Delta |           % | CPU samples | Location               |
| -----: | ----: | ----------: | ----------: | ---------------------- |
| -66.7% |    -2 | 9.4% → 4.3% |       3 → 1 | `<internal:array>:222` |

##### `#<Class:0x0000ffff782e5478>#_app_views_statuses_index_html_erb__2665392679201754737_3136` (`./app/views/statuses/index.html.erb`)

| Change | Delta |           % | CPU samples | Location                                |
| -----: | ----: | ----------: | ----------: | --------------------------------------- |
|    new |    +1 | 0.0% → 1.9% |       0 → 1 | `./app/views/statuses/index.html.erb:4` |

##### `Rails::HTML::PermitScrubber#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:66`)

| Change | Delta |            % | CPU samples | Location                                                                           |
| -----: | ----: | -----------: | ----------: | ---------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 20.0% |       0 → 1 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:67` |

##### `Nokogiri::XML::Node::SaveOptions#initialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node/save_options.rb:47`)

| Change | Delta |              % | CPU samples | Location                                                                                            |
| -----: | ----: | -------------: | ----------: | --------------------------------------------------------------------------------------------------- |
| -75.0% |    -3 | 80.0% → 100.0% |       4 → 1 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node/save_options.rb:47` |

##### `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb:207`)

|  Change | Delta |            % | CPU samples | Location                                                                                    |
| ------: | ----: | -----------: | ----------: | ------------------------------------------------------------------------------------------- |
| removed |    -1 | 11.1% → 0.0% |       1 → 0 | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/asset_tag_helper.rb:217` |
| removed |    -1 | 11.1% → 0.0% |       1 → 0 | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/asset_tag_helper.rb:227` |
|     new |    +1 | 0.0% → 20.0% |       0 → 1 | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb:208`   |
|     new |    +1 | 0.0% → 20.0% |       0 → 1 | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb:212`   |

##### `I18n::Base#locale_available?` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:405`)

|  Change | Delta |            % | CPU samples | Location                                             |
| ------: | ----: | -----------: | ----------: | ---------------------------------------------------- |
| removed |    -2 | 40.0% → 0.0% |       2 → 0 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:406` |

##### `Kernel#tap` (`<internal:kernel>:89`)

|  Change | Delta |            % | CPU samples | Location               |
| ------: | ----: | -----------: | ----------: | ---------------------- |
| removed |    -1 | 25.0% → 0.0% |       1 → 0 | `<internal:kernel>:91` |

##### `Array#select` (`<internal:array>:262`)

|  Change | Delta |            % | CPU samples | Location               |
| ------: | ----: | -----------: | ----------: | ---------------------- |
| removed |    -1 | 50.0% → 0.0% |       1 → 0 | `<internal:array>:273` |

##### `Time.now` (`<internal:timev>:264`)

|  Change | Delta |            % | CPU samples | Location               |
| ------: | ----: | -----------: | ----------: | ---------------------- |
| removed |    -1 | 50.0% → 0.0% |       1 → 0 | `<internal:timev>:265` |

##### `block (3 levels) in <class:Digest>` (`/usr/local/lib/ruby/3.4.0/openssl/digest.rb:31`)

|  Change | Delta |            % | CPU samples | Location                                         |
| ------: | ----: | -----------: | ----------: | ------------------------------------------------ |
| removed |    -1 | 50.0% → 0.0% |       1 → 0 | `/usr/local/lib/ruby/3.4.0/openssl/digest.rb:31` |

##### `Symbol#to_sym` (`<internal:symbol>:37`)

|  Change | Delta |             % | CPU samples | Location               |
| ------: | ----: | ------------: | ----------: | ---------------------- |
| removed |    -1 | 100.0% → 0.0% |       1 → 0 | `<internal:symbol>:38` |

##### `String#unpack1` (`<internal:pack>:33`)

| Change | Delta |             % | CPU samples | Location             |
| -----: | ----: | ------------: | ----------: | -------------------- |
|    new |    +1 | 0.0% → 100.0% |       0 → 1 | `<internal:pack>:34` |

### Total CPU samples

#### Regressions

Functions with the largest increase in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

| Change | Delta |             % |   CPU samples | Function                                     | Location                                                                                        |
| -----: | ----: | ------------: | ------------: | -------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| +13.9% |  +283 | 70.4% → 77.4% | 2,043 → 2,326 | `Rack::Runtime#call`                         | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`                                      |
| +13.7% |  +280 | 70.3% → 77.3% | 2,042 → 2,322 | `Rack::MethodOverride#call`                  | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19`                              |
| +13.6% |  +280 | 71.2% → 78.1% | 2,066 → 2,346 | `ActionDispatch::Static#call`                | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:26`           |
| +13.5% |  +280 | 71.5% → 78.4% | 2,077 → 2,357 | `ActionDispatch::AssumeSSL#call`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb:18`       |
| +13.6% |  +279 | 70.9% → 77.8% | 2,058 → 2,337 | `ActionDispatch::Executor#call`              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb:13`         |
| +13.4% |  +279 | 71.5% → 78.4% | 2,077 → 2,356 | `ActionDispatch::SSL#call`                   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:88`              |
| +13.7% |  +278 | 70.1% → 77.0% | 2,036 → 2,314 | `Rails::Rack::SilenceRequest#call`           | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb:27`                    |
| +13.6% |  +278 | 70.2% → 77.0% | 2,037 → 2,315 | `ActionDispatch::RemoteIp#call`              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb:95`        |
| +13.6% |  +278 | 70.3% → 77.2% | 2,042 → 2,320 | `ActionDispatch::RequestId#call`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:31`       |
| +13.4% |  +278 | 71.2% → 78.1% | 2,068 → 2,346 | `Rack::Sendfile#call`                        | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`                                    |
| +13.4% |  +278 | 71.7% → 78.5% | 2,082 → 2,360 | `Rails::Engine#call`                         | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb:532`                                 |
| +13.6% |  +276 | 69.8% → 76.6% | 2,027 → 2,303 | `ActionDispatch::Cookies#call`               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:706`         |
| +13.6% |  +276 | 70.1% → 76.9% | 2,036 → 2,312 | `Rails::Rack::Logger#call`                   | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:20`                             |
| +13.5% |  +275 | 70.2% → 77.0% | 2,038 → 2,313 | `Rails::Rack::Logger#call_app`               | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:33`                             |
| +13.5% |  +274 | 69.9% → 76.6% | 2,029 → 2,303 | `ActionDispatch::Callbacks#call`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb:28`        |
| +13.4% |  +272 | 70.0% → 76.6% | 2,031 → 2,303 | `ActionDispatch::DebugExceptions#call`       | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb:30` |
| +13.4% |  +272 | 70.0% → 76.6% | 2,031 → 2,303 | `ActionDispatch::ShowExceptions#call`        | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb:31`  |
| +13.5% |  +271 | 69.3% → 76.0% | 2,013 → 2,284 | `Rack::Session::Abstract::Persisted#context` | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:271`                 |
| +13.5% |  +271 | 69.3% → 76.0% | 2,013 → 2,284 | `Rack::Session::Abstract::Persisted#call`    | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267`                 |
| +12.9% |  +271 | 72.4% → 79.0% | 2,102 → 2,373 | `<top (required)>`                           | `./profile.rb`                                                                                  |

##### Native

|  Change | Delta |             % |   CPU samples | Function                                      | Location    |
| ------: | ----: | ------------: | ------------: | --------------------------------------------- | ----------- |
|  +12.9% |  +271 | 72.4% → 79.0% | 2,102 → 2,373 | `Kernel#load`                                 | `<unknown>` |
|  +12.9% |  +271 | 72.4% → 79.0% | 2,102 → 2,373 | `StackProf.run`                               | `<unknown>` |
|  +12.2% |  +210 | 59.1% → 64.1% | 1,716 → 1,926 | `Kernel#public_send`                          | `<unknown>` |
|  +16.4% |   +89 | 18.7% → 21.0% |     543 → 632 | `Integer#upto`                                | `<unknown>` |
|  +24.4% |   +47 |   6.6% → 8.0% |     193 → 240 | `Enumerable#map`                              | `<unknown>` |
|  +60.6% |   +40 |   2.3% → 3.5% |      66 → 106 | `Nokogiri::XML::Node#html_standard_serialize` | `<unknown>` |
|  +15.7% |   +20 |   4.4% → 4.9% |     127 → 147 | `Kernel#catch`                                | `<unknown>` |
|  +48.6% |   +18 |   1.3% → 1.8% |       37 → 55 | `Hash#fetch`                                  | `<unknown>` |
|  +23.0% |   +17 |   2.5% → 3.0% |       74 → 91 | `Class#new`                                   | `<unknown>` |
|   +9.9% |   +16 |   5.5% → 5.9% |     161 → 177 | `Nokogiri::XML::Node#children`                | `<unknown>` |
|   +5.9% |   +14 |   8.2% → 8.4% |     239 → 253 | `Hash#each`                                   | `<unknown>` |
|  +13.3% |   +12 |   3.1% → 3.4% |      90 → 102 | `Nokogiri::HTML4::Document.new`               | `<unknown>` |
|   +9.1% |   +12 |   4.5% → 4.8% |     132 → 144 | `Kernel#extend`                               | `<unknown>` |
|  +70.6% |   +12 |   0.6% → 1.0% |       17 → 29 | `String#split`                                | `<unknown>` |
|  +29.3% |   +12 |   1.4% → 1.8% |       41 → 53 | `Nokogiri::XML::DocumentFragment.native_new`  | `<unknown>` |
|  +90.9% |   +10 |   0.4% → 0.7% |       11 → 21 | `Hash#merge`                                  | `<unknown>` |
|  +11.4% |    +9 |   2.7% → 2.9% |       79 → 88 | `Digest::Base#<<`                             | `<unknown>` |
|  +42.1% |    +8 |   0.7% → 0.9% |       19 → 27 | `String.new`                                  | `<unknown>` |
|  +87.5% |    +7 |   0.3% → 0.5% |        8 → 15 | `Array#join`                                  | `<unknown>` |
| +150.0% |    +6 |   0.1% → 0.3% |        4 → 10 | `Kernel#is_a?`                                | `<unknown>` |

##### Third-party

| Change | Delta |             % |   CPU samples | Function                                                 | Location                                                                                         |
| -----: | ----: | ------------: | ------------: | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| +13.9% |  +283 | 70.4% → 77.4% | 2,043 → 2,326 | `Rack::Runtime#call`                                     | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`                                       |
| +13.7% |  +280 | 70.3% → 77.3% | 2,042 → 2,322 | `Rack::MethodOverride#call`                              | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19`                               |
| +13.6% |  +280 | 71.2% → 78.1% | 2,066 → 2,346 | `ActionDispatch::Static#call`                            | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:26`            |
| +13.5% |  +280 | 71.5% → 78.4% | 2,077 → 2,357 | `ActionDispatch::AssumeSSL#call`                         | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb:18`        |
| +13.6% |  +279 | 70.9% → 77.8% | 2,058 → 2,337 | `ActionDispatch::Executor#call`                          | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb:13`          |
| +13.4% |  +279 | 71.5% → 78.4% | 2,077 → 2,356 | `ActionDispatch::SSL#call`                               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:88`               |
| +13.7% |  +278 | 70.1% → 77.0% | 2,036 → 2,314 | `Rails::Rack::SilenceRequest#call`                       | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb:27`                     |
| +13.6% |  +278 | 70.2% → 77.0% | 2,037 → 2,315 | `ActionDispatch::RemoteIp#call`                          | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb:95`         |
| +13.6% |  +278 | 70.3% → 77.2% | 2,042 → 2,320 | `ActionDispatch::RequestId#call`                         | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:31`        |
| +13.4% |  +278 | 71.2% → 78.1% | 2,068 → 2,346 | `Rack::Sendfile#call`                                    | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`                                     |
| +13.4% |  +278 | 71.7% → 78.5% | 2,082 → 2,360 | `Rails::Engine#call`                                     | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb:532`                                  |
| +13.6% |  +276 | 69.8% → 76.6% | 2,027 → 2,303 | `ActionDispatch::Cookies#call`                           | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:706`          |
| +13.6% |  +276 | 70.1% → 76.9% | 2,036 → 2,312 | `Rails::Rack::Logger#call`                               | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:20`                              |
| +13.5% |  +275 | 70.2% → 77.0% | 2,038 → 2,313 | `Rails::Rack::Logger#call_app`                           | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:33`                              |
| +13.5% |  +274 | 69.9% → 76.6% | 2,029 → 2,303 | `ActionDispatch::Callbacks#call`                         | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb:28`         |
| +13.4% |  +272 | 70.0% → 76.6% | 2,031 → 2,303 | `ActionDispatch::DebugExceptions#call`                   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb:30`  |
| +13.4% |  +272 | 70.0% → 76.6% | 2,031 → 2,303 | `ActionDispatch::ShowExceptions#call`                    | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb:31`   |
| +13.5% |  +271 | 69.3% → 76.0% | 2,013 → 2,284 | `Rack::Session::Abstract::Persisted#context`             | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:271`                  |
| +13.5% |  +271 | 69.3% → 76.0% | 2,013 → 2,284 | `Rack::Session::Abstract::Persisted#call`                | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267`                  |
| +13.4% |  +264 | 67.7% → 74.2% | 1,965 → 2,229 | `ActionDispatch::ContentSecurityPolicy::Middleware#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/content_security_policy.rb:37` |

##### Ours

| Change | Delta |             % |   CPU samples | Function                                                                                         | Location                                     |
| -----: | ----: | ------------: | ------------: | ------------------------------------------------------------------------------------------------ | -------------------------------------------- |
| +12.9% |  +271 | 72.4% → 79.0% | 2,102 → 2,373 | `<top (required)>`                                                                               | `./profile.rb`                               |
| +12.9% |  +271 | 72.4% → 79.0% | 2,102 → 2,373 | `block in <main>`                                                                                | `./stackprof.rb:17`                          |
| +12.9% |  +271 | 72.4% → 79.0% | 2,102 → 2,373 | `<main>`                                                                                         | `./stackprof.rb`                             |
| +12.3% |  +201 | 56.1% → 60.9% | 1,628 → 1,829 | `#<Class:0x0000ffff782e5478>#_app_views_statuses_index_html_erb__2665392679201754737_3136`       | `./app/views/statuses/index.html.erb`        |
| +11.6% |   +10 |   3.0% → 3.2% |       86 → 96 | `#<Class:0x0000ffff782e5478>#_app_views_layouts_application_html_erb___1514709414407744634_3960` | `./app/views/layouts/application.html.erb`   |
|    new |    +2 |   0.0% → 0.1% |         0 → 2 | `StatusesController#index`                                                                       | `./app/controllers/statuses_controller.rb:4` |

##### Standard library

|  Change | Delta |             % |   CPU samples | Function                                    | Location                                            |
| ------: | ----: | ------------: | ------------: | ------------------------------------------- | --------------------------------------------------- |
|  +12.7% |  +249 | 67.6% → 73.5% | 1,961 → 2,210 | `Array#each`                                | `<internal:array>:219`                              |
| +140.0% |    +7 |   0.2% → 0.4% |        5 → 12 | `Set#include?`                              | `/usr/local/lib/ruby/3.4.0/set.rb:396`              |
| +600.0% |    +6 |  <0.1% → 0.2% |         1 → 7 | `Integer#times`                             | `<internal:numeric>:250`                            |
|     new |    +4 |   0.0% → 0.1% |         0 → 4 | `Random::Formatter#urlsafe_base64`          | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:146` |
| +300.0% |    +3 |  <0.1% → 0.1% |         1 → 4 | `Gem::Version#<=>`                          | `/usr/local/lib/ruby/3.4.0/rubygems/version.rb:360` |
|  +22.2% |    +2 |   0.3% → 0.4% |        9 → 11 | `block (2 levels) in replace_require`       | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb:73`      |
|   +8.7% |    +2 |          0.8% |       23 → 25 | `Array#map`                                 | `<internal:array>:237`                              |
|     new |    +2 |   0.0% → 0.1% |         0 → 2 | `Gem::BUNDLED_GEMS.warning?`                | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb:132`     |
|     new |    +1 |  0.0% → <0.1% |         0 → 1 | `Set#each`                                  | `/usr/local/lib/ruby/3.4.0/set.rb:502`              |
|     new |    +1 |  0.0% → <0.1% |         0 → 1 | `MonitorMixin::ConditionVariable#broadcast` | `/usr/local/lib/ruby/3.4.0/monitor.rb:139`          |

#### Improvements

Functions with the largest decrease in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % | CPU samples | Function                                                        | Location                                                                                                    |
| ------: | ----: | ------------: | ----------: | --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
|  -20.2% |  -160 | 27.3% → 21.1% |   793 → 633 | `(garbage collector)`                                           | `<unknown>`                                                                                                 |
|  -42.5% |  -134 |  10.9% → 6.0% |   315 → 181 | `(marking)`                                                     | `<unknown>`                                                                                                 |
|   -5.2% |   -25 | 16.4% → 15.0% |   477 → 452 | `(sweeping)`                                                    | `<unknown>`                                                                                                 |
|  -46.2% |   -18 |   1.3% → 0.7% |     39 → 21 | `String#gsub!`                                                  | `<unknown>`                                                                                                 |
|  -48.5% |   -16 |   1.1% → 0.6% |     33 → 17 | `Loofah::DocumentDecorator#initialize`                          | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:126`                                           |
|  -50.0% |   -13 |   0.9% → 0.4% |     26 → 13 | `String#encode`                                                 | `<unknown>`                                                                                                 |
|  -57.1% |   -12 |   0.7% → 0.3% |      21 → 9 | `Nokogiri::XML::Document#decorators`                            | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:369`                 |
|  -27.0% |   -10 |   1.3% → 0.9% |     37 → 27 | `Hash#each_pair`                                                | `<unknown>`                                                                                                 |
|  -15.7% |    -8 |   1.8% → 1.4% |     51 → 43 | `Nokogiri::XML::Node#attribute_nodes`                           | `<unknown>`                                                                                                 |
|  -18.9% |    -7 |   1.3% → 1.0% |     37 → 30 | `ActionView::Helpers::TagHelper::TagBuilder#tag_options`        | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:235`                         |
|  -25.9% |    -7 |   0.9% → 0.7% |     27 → 20 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag`       | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb:207`                   |
| removed |    -7 |   0.2% → 0.0% |       7 → 0 | `(no call stack)`                                               | `<unknown>`                                                                                                 |
|  -13.0% |    -6 |   1.6% → 1.3% |     46 → 40 | `ActionView::Helpers::TagHelper::TagBuilder#content_tag_string` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:226`                         |
|   -3.1% |    -6 |   6.6% → 6.2% |   191 → 185 | `Nokogiri::HTML5::DocumentFragment#initialize`                  | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:146`      |
|  -35.3% |    -6 |   0.6% → 0.4% |     17 → 11 | `Rack::BodyProxy#close`                                         | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb:28`                                               |
|  -71.4% |    -5 |   0.2% → 0.1% |       7 → 2 | `ActiveSupport::NumberHelper::NumberConverter#initialize`       | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb:124 → 127` |
|  -62.5% |    -5 |   0.3% → 0.1% |       8 → 3 | `I18n::Base#default_separator`                                  | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:100`                                                        |
|   -8.2% |    -5 |   2.1% → 1.9% |     61 → 56 | `ActionView::Helpers::UrlHelper#link_to`                        | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb:198`                         |
|  -31.3% |    -5 |   0.6% → 0.4% |     16 → 11 | `String#blank?`                                                 | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/object/blank.rb:153`                |
|  -80.0% |    -4 |  0.2% → <0.1% |       5 → 1 | `Nokogiri::XML::Node::SaveOptions#initialize`                   | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node/save_options.rb:47`         |

##### Native

|  Change | Delta |            % | CPU samples | Function                              | Location    |
| ------: | ----: | -----------: | ----------: | ------------------------------------- | ----------- |
|  -46.2% |   -18 |  1.3% → 0.7% |     39 → 21 | `String#gsub!`                        | `<unknown>` |
|  -50.0% |   -13 |  0.9% → 0.4% |     26 → 13 | `String#encode`                       | `<unknown>` |
|  -27.0% |   -10 |  1.3% → 0.9% |     37 → 27 | `Hash#each_pair`                      | `<unknown>` |
|  -15.7% |    -8 |  1.8% → 1.4% |     51 → 43 | `Nokogiri::XML::Node#attribute_nodes` | `<unknown>` |
|  -12.1% |    -4 |  1.1% → 1.0% |     33 → 29 | `Nokogiri::XML::Node#internal_subset` | `<unknown>` |
|  -25.0% |    -4 |  0.6% → 0.4% |     16 → 12 | `Enumerable#detect`                   | `<unknown>` |
|  -57.1% |    -4 |  0.2% → 0.1% |       7 → 3 | `String#initialize`                   | `<unknown>` |
|  -75.0% |    -3 | 0.1% → <0.1% |       4 → 1 | `Symbol#end_with?`                    | `<unknown>` |
|  -25.0% |    -3 |  0.4% → 0.3% |      12 → 9 | `Enumerable#each_with_object`         | `<unknown>` |
| removed |    -3 |  0.1% → 0.0% |       3 → 0 | `String#to_sym`                       | `<unknown>` |
|  -75.0% |    -3 | 0.1% → <0.1% |       4 → 1 | `Encoding.find`                       | `<unknown>` |
|  -37.5% |    -3 |  0.3% → 0.2% |       8 → 5 | `Nokogiri::XML::Document#encoding=`   | `<unknown>` |
|  -30.0% |    -3 |  0.3% → 0.2% |      10 → 7 | `Hash#except`                         | `<unknown>` |
|  -60.0% |    -3 |  0.2% → 0.1% |       5 → 2 | `OpenSSL::HMAC#initialize`            | `<unknown>` |
| removed |    -2 |  0.1% → 0.0% |       2 → 0 | `#<Class:0x0000ffffa325a820>.lambda`  | `<unknown>` |
| removed |    -2 |  0.1% → 0.0% |       2 → 0 | `Regexp#match`                        | `<unknown>` |
| removed |    -2 |  0.1% → 0.0% |       2 → 0 | `Array#map!`                          | `<unknown>` |
|  -50.0% |    -2 |         0.1% |       4 → 2 | `Nokogiri::XML::Node#node_type`       | `<unknown>` |
|   -6.7% |    -1 |         0.5% |     15 → 14 | `Nokogiri::XML::Node#node_name`       | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |       1 → 0 | `Module#define_method`                | `<unknown>` |

##### Third-party

| Change | Delta |            % | CPU samples | Function                                                        | Location                                                                                                    |
| -----: | ----: | -----------: | ----------: | --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| -48.5% |   -16 |  1.1% → 0.6% |     33 → 17 | `Loofah::DocumentDecorator#initialize`                          | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:126`                                           |
| -57.1% |   -12 |  0.7% → 0.3% |      21 → 9 | `Nokogiri::XML::Document#decorators`                            | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:369`                 |
| -18.9% |    -7 |  1.3% → 1.0% |     37 → 30 | `ActionView::Helpers::TagHelper::TagBuilder#tag_options`        | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:235`                         |
| -25.9% |    -7 |  0.9% → 0.7% |     27 → 20 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag`       | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb:207`                   |
| -13.0% |    -6 |  1.6% → 1.3% |     46 → 40 | `ActionView::Helpers::TagHelper::TagBuilder#content_tag_string` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:226`                         |
|  -3.1% |    -6 |  6.6% → 6.2% |   191 → 185 | `Nokogiri::HTML5::DocumentFragment#initialize`                  | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:146`      |
| -35.3% |    -6 |  0.6% → 0.4% |     17 → 11 | `Rack::BodyProxy#close`                                         | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb:28`                                               |
| -71.4% |    -5 |  0.2% → 0.1% |       7 → 2 | `ActiveSupport::NumberHelper::NumberConverter#initialize`       | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb:124 → 127` |
| -62.5% |    -5 |  0.3% → 0.1% |       8 → 3 | `I18n::Base#default_separator`                                  | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:100`                                                        |
|  -8.2% |    -5 |  2.1% → 1.9% |     61 → 56 | `ActionView::Helpers::UrlHelper#link_to`                        | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb:198`                         |
| -31.3% |    -5 |  0.6% → 0.4% |     16 → 11 | `String#blank?`                                                 | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/object/blank.rb:153`                |
| -80.0% |    -4 | 0.2% → <0.1% |       5 → 1 | `Nokogiri::XML::Node::SaveOptions#initialize`                   | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node/save_options.rb:47`         |
| -36.4% |    -4 |  0.4% → 0.2% |      11 → 7 | `Nokogiri::HTML5::Document#initialize`                          | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document.rb:167`               |
| -13.3% |    -4 |  1.0% → 0.9% |     30 → 26 | `ActionDispatch::Session::CookieStore#set_cookie`               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/session/cookie_store.rb:116`        |
| -40.0% |    -4 |  0.3% → 0.2% |      10 → 6 | `ActiveSupport::ExecutionWrapper#complete!`                     | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb:135`                    |
| -80.0% |    -4 | 0.2% → <0.1% |       5 → 1 | `ActiveSupport::LogSubscriber#silenced?`                        | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/log_subscriber.rb:142`                       |
| -57.1% |    -4 |  0.2% → 0.1% |       7 → 3 | `ActiveSupport::OrderedOptions#method_missing`                  | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/ordered_options.rb:49`                       |
| -23.5% |    -4 |  0.6% → 0.4% |     17 → 13 | `ActionDispatch::FileHandler#find_file`                         | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:104`                      |
| -23.5% |    -4 |  0.6% → 0.4% |     17 → 13 | `ActionDispatch::FileHandler#each_candidate_filepath`           | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:162`                      |
| -66.7% |    -4 |  0.2% → 0.1% |       6 → 2 | `Nokogiri.jruby?`                                               | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/version/info.rb:216`                 |

##### Garbage collector

| Change | Delta |             % | CPU samples | Function              | Location    |
| -----: | ----: | ------------: | ----------: | --------------------- | ----------- |
| -20.2% |  -160 | 27.3% → 21.1% |   793 → 633 | `(garbage collector)` | `<unknown>` |
| -42.5% |  -134 |  10.9% → 6.0% |   315 → 181 | `(marking)`           | `<unknown>` |
|  -5.2% |   -25 | 16.4% → 15.0% |   477 → 452 | `(sweeping)`          | `<unknown>` |

##### Standard library

|  Change | Delta |            % | CPU samples | Function                                    | Location                                            |
| ------: | ----: | -----------: | ----------: | ------------------------------------------- | --------------------------------------------------- |
|  -80.0% |    -4 | 0.2% → <0.1% |       5 → 1 | `Singleton::SingletonClassMethods#instance` | `/usr/local/lib/ruby/3.4.0/singleton.rb:126`        |
| removed |    -2 |  0.1% → 0.0% |       2 → 0 | `Time.now`                                  | `<internal:timev>:264`                              |
|  -40.0% |    -2 |  0.2% → 0.1% |       5 → 3 | `OpenSSL::HMAC.digest`                      | `/usr/local/lib/ruby/3.4.0/openssl/hmac.rb:35`      |
|   -6.3% |    -1 |  0.6% → 0.5% |     16 → 15 | `Kernel#tap`                                | `<internal:kernel>:89`                              |
|  -33.3% |    -1 |         0.1% |       3 → 2 | `Array#select`                              | `<internal:array>:262`                              |
|  -25.0% |    -1 |         0.1% |       4 → 3 | `OpenSSL::Cipher#random_iv`                 | `/usr/local/lib/ruby/3.4.0/openssl/cipher.rb:55`    |
|  -25.0% |    -1 |         0.1% |       4 → 3 | `block (3 levels) in <class:Digest>`        | `/usr/local/lib/ruby/3.4.0/openssl/digest.rb:31`    |
| removed |    -1 | <0.1% → 0.0% |       1 → 0 | `Symbol#to_sym`                             | `<internal:symbol>:37`                              |
|  -50.0% |    -1 | 0.1% → <0.1% |       2 → 1 | `Gem::Version.new`                          | `/usr/local/lib/ruby/3.4.0/rubygems/version.rb:203` |
| removed |    -1 | <0.1% → 0.0% |       1 → 0 | `String#unpack`                             | `<internal:pack>:23`                                |
|  -50.0% |    -1 | 0.1% → <0.1% |       2 → 1 | `Random::Formatter#uuid`                    | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:170` |
|  -50.0% |    -1 | 0.1% → <0.1% |       2 → 1 | `String#unpack1`                            | `<internal:pack>:33`                                |
| removed |    -1 | <0.1% → 0.0% |       1 → 0 | `MonitorMixin#new_cond`                     | `/usr/local/lib/ruby/3.4.0/monitor.rb:209`          |
|  -50.0% |    -1 | 0.1% → <0.1% |       2 → 1 | `Random::Formatter#random_bytes`            | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:72`  |

#### Callers

Callers with the largest change in contribution to each function's total samples. Inlining can make caller attribution imprecise.

##### `Rack::Runtime#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`)

| Change | Delta |      % |   CPU samples | Caller                          | Location                                                                                |
| -----: | ----: | -----: | ------------: | ------------------------------- | --------------------------------------------------------------------------------------- |
| +13.9% |  +283 | 100.0% | 2,043 → 2,326 | `ActionDispatch::Executor#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb:13` |

##### `Rack::MethodOverride#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19`)

| Change | Delta |      % |   CPU samples | Caller               | Location                                                   |
| -----: | ----: | -----: | ------------: | -------------------- | ---------------------------------------------------------- |
| +13.7% |  +280 | 100.0% | 2,042 → 2,322 | `Rack::Runtime#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22` |

##### `ActionDispatch::Static#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:26`)

| Change | Delta |      % |   CPU samples | Caller                | Location                                                     |
| -----: | ----: | -----: | ------------: | --------------------- | ------------------------------------------------------------ |
| +13.6% |  +280 | 100.0% | 2,066 → 2,346 | `Rack::Sendfile#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130` |

##### `ActionDispatch::AssumeSSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb:18`)

| Change | Delta |      % |   CPU samples | Caller               | Location                                                        |
| -----: | ----: | -----: | ------------: | -------------------- | --------------------------------------------------------------- |
| +13.5% |  +280 | 100.0% | 2,077 → 2,357 | `Rails::Engine#call` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb:532` |

##### `ActionDispatch::Executor#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb:13`)

| Change | Delta |             % |   CPU samples | Caller                        | Location                                                                              |
| -----: | ----: | ------------: | ------------: | ----------------------------- | ------------------------------------------------------------------------------------- |
| +13.8% |  +283 | 99.5% → 99.7% | 2,048 → 2,331 | `ActionDispatch::Static#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:26` |
| -40.0% |    -4 |   0.5% → 0.3% |        10 → 6 | `Rack::BodyProxy#close`       | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb:28`                         |

##### `ActionDispatch::SSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:88`)

| Change | Delta |           % |   CPU samples | Caller                           | Location                                                                                  |
| -----: | ----: | ----------: | ------------: | -------------------------------- | ----------------------------------------------------------------------------------------- |
| +13.4% |  +279 |      100.0% | 2,077 → 2,356 | `ActionDispatch::AssumeSSL#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb:18` |
| +28.6% |    +2 | 0.3% → 0.4% |         7 → 9 | `Kernel#tap`                     | `<internal:kernel>:89`                                                                    |

##### `Rails::Rack::SilenceRequest#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb:27`)

| Change | Delta |      % |   CPU samples | Caller                          | Location                                                                                 |
| -----: | ----: | -----: | ------------: | ------------------------------- | ---------------------------------------------------------------------------------------- |
| +13.7% |  +278 | 100.0% | 2,036 → 2,314 | `ActionDispatch::RemoteIp#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb:95` |

##### `ActionDispatch::RemoteIp#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb:95`)

| Change | Delta |      % |   CPU samples | Caller                           | Location                                                                                  |
| -----: | ----: | -----: | ------------: | -------------------------------- | ----------------------------------------------------------------------------------------- |
| +13.6% |  +278 | 100.0% | 2,037 → 2,315 | `ActionDispatch::RequestId#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:31` |

##### `ActionDispatch::RequestId#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:31`)

| Change | Delta |      % |   CPU samples | Caller                      | Location                                                           |
| -----: | ----: | -----: | ------------: | --------------------------- | ------------------------------------------------------------------ |
| +13.6% |  +278 | 100.0% | 2,042 → 2,320 | `Rack::MethodOverride#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19` |

##### `Rack::Sendfile#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`)

| Change | Delta |      % |   CPU samples | Caller                     | Location                                                                           |
| -----: | ----: | -----: | ------------: | -------------------------- | ---------------------------------------------------------------------------------- |
| +13.4% |  +278 | 100.0% | 2,068 → 2,346 | `ActionDispatch::SSL#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:88` |

##### `Rails::Engine#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb:532`)

| Change | Delta |      % |   CPU samples | Caller             | Location       |
| -----: | ----: | -----: | ------------: | ------------------ | -------------- |
| +13.4% |  +278 | 100.0% | 2,082 → 2,360 | `<top (required)>` | `./profile.rb` |

##### `ActionDispatch::Cookies#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:706`)

| Change | Delta |      % |   CPU samples | Caller                           | Location                                                                                 |
| -----: | ----: | -----: | ------------: | -------------------------------- | ---------------------------------------------------------------------------------------- |
| +13.6% |  +276 | 100.0% | 2,027 → 2,303 | `ActionDispatch::Callbacks#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb:28` |

##### `Rails::Rack::Logger#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:20`)

| Change | Delta |      % |   CPU samples | Caller                             | Location                                                                     |
| -----: | ----: | -----: | ------------: | ---------------------------------- | ---------------------------------------------------------------------------- |
| +13.6% |  +276 | 100.0% | 2,036 → 2,312 | `Rails::Rack::SilenceRequest#call` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb:27` |

##### `Rails::Rack::Logger#call_app` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:33`)

| Change | Delta |             % |   CPU samples | Caller                     | Location                                                            |
| -----: | ----: | ------------: | ------------: | -------------------------- | ------------------------------------------------------------------- |
| +13.6% |  +276 | 99.7% → 99.8% | 2,032 → 2,308 | `Rails::Rack::Logger#call` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:20` |
| -16.7% |    -1 |   0.3% → 0.2% |         6 → 5 | `Rack::BodyProxy#close`    | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb:28`       |

##### `ActionDispatch::Callbacks#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb:28`)

| Change | Delta |              % |   CPU samples | Caller                                   | Location                                                                                        |
| -----: | ----: | -------------: | ------------: | ---------------------------------------- | ----------------------------------------------------------------------------------------------- |
| +13.6% |  +276 | 99.9% → 100.0% | 2,027 → 2,303 | `ActiveSupport::Callbacks#run_callbacks` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb:97`                 |
| +13.5% |  +274 |         100.0% | 2,029 → 2,303 | `ActionDispatch::DebugExceptions#call`   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb:30` |

##### `ActionDispatch::DebugExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb:30`)

| Change | Delta |      % |   CPU samples | Caller                                | Location                                                                                       |
| -----: | ----: | -----: | ------------: | ------------------------------------- | ---------------------------------------------------------------------------------------------- |
| +13.4% |  +272 | 100.0% | 2,031 → 2,303 | `ActionDispatch::ShowExceptions#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb:31` |

##### `ActionDispatch::ShowExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb:31`)

| Change | Delta |      % |   CPU samples | Caller                         | Location                                                            |
| -----: | ----: | -----: | ------------: | ------------------------------ | ------------------------------------------------------------------- |
| +13.4% |  +272 | 100.0% | 2,031 → 2,303 | `Rails::Rack::Logger#call_app` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:33` |

##### `Rack::Session::Abstract::Persisted#context` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:271`)

| Change | Delta |      % |   CPU samples | Caller                                    | Location                                                                        |
| -----: | ----: | -----: | ------------: | ----------------------------------------- | ------------------------------------------------------------------------------- |
| +13.5% |  +271 | 100.0% | 2,013 → 2,284 | `Rack::Session::Abstract::Persisted#call` | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267` |

##### `Rack::Session::Abstract::Persisted#call` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267`)

| Change | Delta |      % |   CPU samples | Caller                         | Location                                                                                |
| -----: | ----: | -----: | ------------: | ------------------------------ | --------------------------------------------------------------------------------------- |
| +13.5% |  +271 | 100.0% | 2,013 → 2,284 | `ActionDispatch::Cookies#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:706` |

##### `<top (required)>` (`./profile.rb`)

| Change | Delta |      % |   CPU samples | Caller        | Location    |
| -----: | ----: | -----: | ------------: | ------------- | ----------- |
| +12.9% |  +271 | 100.0% | 2,102 → 2,373 | `Kernel#load` | `<unknown>` |

##### `Kernel#load` (`<unknown>`)

| Change | Delta |      % |   CPU samples | Caller            | Location            |
| -----: | ----: | -----: | ------------: | ----------------- | ------------------- |
| +12.9% |  +271 | 100.0% | 2,102 → 2,373 | `block in <main>` | `./stackprof.rb:17` |

##### `StackProf.run` (`<unknown>`)

| Change | Delta |      % |   CPU samples | Caller   | Location         |
| -----: | ----: | -----: | ------------: | -------- | ---------------- |
| +12.9% |  +271 | 100.0% | 2,102 → 2,373 | `<main>` | `./stackprof.rb` |

##### `Kernel#public_send` (`<unknown>`)

| Change | Delta |             % |   CPU samples | Caller                                                            | Location                                                                               |
| -----: | ----: | ------------: | ------------: | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| +12.2% |  +210 |        100.0% | 1,716 → 1,926 | `ActionView::Base#_run`                                           | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb:264`                  |
| +22.7% |   +58 | 14.9% → 16.3% |     256 → 314 | `ActionView::Helpers::NumberHelper#delegate_number_helper_method` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb:130` |

##### `Integer#upto` (`<unknown>`)

| Change | Delta |               % | CPU samples | Caller                        | Location                                                                                    |
| -----: | ----: | --------------: | ----------: | ----------------------------- | ------------------------------------------------------------------------------------------- |
| +13.2% |   +80 | 111.2% → 108.2% |   604 → 684 | `Nokogiri::XML::NodeSet#each` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233` |

##### `Enumerable#map` (`<unknown>`)

| Change | Delta |             % | CPU samples | Caller                           | Location                                                                                    |
| -----: | ----: | ------------: | ----------: | -------------------------------- | ------------------------------------------------------------------------------------------- |
| +29.2% |   +49 | 87.0% → 90.4% |   168 → 217 | `Nokogiri::XML::NodeSet#each`    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233` |
| +24.4% |   +47 |        100.0% |   193 → 240 | `Nokogiri::XML::NodeSet#to_html` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:343` |

##### `Nokogiri::XML::Node#html_standard_serialize` (`<unknown>`)

| Change | Delta |      % | CPU samples | Caller                           | Location                                                                                 |
| -----: | ----: | -----: | ----------: | -------------------------------- | ---------------------------------------------------------------------------------------- |
| +60.6% |   +40 | 100.0% |    66 → 106 | `Nokogiri::HTML5::Node#write_to` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:39` |

##### `Kernel#catch` (`<unknown>`)

| Change | Delta |             % | CPU samples | Caller                                                            | Location                                                                         |
| -----: | ----: | ------------: | ----------: | ----------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| +16.5% |   +20 | 95.3% → 95.9% |   121 → 141 | `I18n::Base#translate_key`                                        | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:422`                             |
|  +8.8% |    +6 | 53.5% → 50.3% |     68 → 74 | `I18n::Backend::Fallbacks#translate`                              | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`            |
| -50.0% |    -2 |   3.1% → 1.4% |       4 → 2 | `I18n::Backend::Fallbacks#resolve_entry`                          | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:75`            |
| +20.0% |    +1 |   3.9% → 4.1% |       5 → 6 | `ActiveSupport::Callbacks::CallbackChain::DefaultTerminator#call` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb:666` |

##### `Hash#fetch` (`<unknown>`)

|  Change | Delta |             % | CPU samples | Caller                                                                      | Location                                                                                                            |
| ------: | ----: | ------------: | ----------: | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
|  +70.0% |   +14 | 54.1% → 61.8% |     20 → 34 | `ActionController::RequestForgeryProtection#real_csrf_token`                | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb:575`             |
|  +42.1% |    +8 | 51.4% → 49.1% |     19 → 27 | `ActionDispatch::Request::Session::Options#id`                              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/request/session.rb:65`                                 |
|  +19.4% |    +7 | 97.3% → 78.2% |     36 → 43 | `Rack::Request::Env#fetch_header`                                           | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/request.rb:111`                                                         |
| +400.0% |    +4 |   2.7% → 9.1% |       1 → 5 | `I18n::Backend::Fallbacks#translate`                                        | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`                                               |
| removed |    -1 |   2.7% → 0.0% |       1 → 0 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#delimiter_pattern` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_to_delimited_converter.rb:40` |

##### `Class#new` (`<unknown>`)

|  Change | Delta |             % | CPU samples | Caller                                                 | Location                                                                                                    |
| ------: | ----: | ------------: | ----------: | ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
|  +75.0% |    +9 | 16.2% → 23.1% |     12 → 21 | `ActionDispatch::Cookies::ChainedCookieJars#encrypted` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:274`                     |
|  -50.0% |    -4 |  10.8% → 4.4% |       8 → 4 | `ActiveSupport::NumberHelper::NumberConverter.convert` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb:120 → 123` |
|  -57.1% |    -4 |   9.5% → 3.3% |       7 → 3 | `Nokogiri::HTML5::Node#write_to`                       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:39`                    |
| +133.3% |    +4 |   4.1% → 7.7% |       3 → 7 | `ActionView::Rendering#view_context`                   | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb:109`                                  |
| +400.0% |    +4 |   1.4% → 5.5% |       1 → 5 | `Rack::Response.[]`                                    | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/response.rb:24`                                                 |

##### `Nokogiri::XML::Node#children` (`<unknown>`)

| Change | Delta |             % | CPU samples | Caller                                              | Location                                                                                             |
| -----: | ----: | ------------: | ----------: | --------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| +23.6% |   +13 | 34.2% → 38.4% |     55 → 68 | `Loofah::ScrubBehavior::Node#scrub!`                | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:32`                                     |
|  +5.4% |    +4 | 46.0% → 44.1% |     74 → 78 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb:131`                                    |
|  -3.1% |    -1 | 19.9% → 17.5% |     32 → 31 | `Nokogiri::XML::DocumentFragment#to_html`           | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb:138` |

##### `Hash#each` (`<unknown>`)

|  Change | Delta |           % | CPU samples | Caller                                            | Location                                                                                      |
| ------: | ----: | ----------: | ----------: | ------------------------------------------------- | --------------------------------------------------------------------------------------------- |
|   +5.8% |   +13 |       93.7% |   224 → 237 | `Nokogiri::XML::Document#decorate`                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410`   |
| removed |    -2 | 0.8% → 0.0% |       2 → 0 | `ActiveSupport::Notifications::Fanout#groups_for` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/fanout.rb:196` |
|     new |    +2 | 0.0% → 0.8% |       0 → 2 | `Rack::Response#initialize`                       | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/response.rb:54`                                   |
| +100.0% |    +1 | 0.4% → 0.8% |       1 → 2 | `ActiveSupport::ParameterFilter#call`             | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/parameter_filter.rb:125`       |
|   -8.3% |    -1 | 5.0% → 4.3% |     12 → 11 | `ActionDispatch::Cookies::CookieJar#write`        | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:429`       |

##### `Nokogiri::HTML4::Document.new` (`<unknown>`)

| Change | Delta |      % | CPU samples | Caller                                             | Location                                                          |
| -----: | ----: | -----: | ----------: | -------------------------------------------------- | ----------------------------------------------------------------- |
| +13.3% |   +12 | 100.0% |    90 → 102 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:171` |

##### `Kernel#extend` (`<unknown>`)

| Change | Delta |      % | CPU samples | Caller                             | Location                                                                                    |
| -----: | ----: | -----: | ----------: | ---------------------------------- | ------------------------------------------------------------------------------------------- |
|  +9.1% |   +12 | 100.0% |   132 → 144 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |

##### `String#split` (`<unknown>`)

|  Change | Delta |             % | CPU samples | Caller                                                          | Location                                                                                                               |
| ------: | ----: | ------------: | ----------: | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| +180.0% |    +9 | 29.4% → 48.3% |      5 → 14 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb:17 → 15` |
|  +25.0% |    +3 | 70.6% → 51.7% |     12 → 15 | `Loofah::HTML5::Scrub.allowed_uri?`                             | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:230`                                                   |

##### `Nokogiri::XML::DocumentFragment.native_new` (`<unknown>`)

| Change | Delta |      % | CPU samples | Caller                                | Location                                                                                            |
| -----: | ----: | -----: | ----------: | ------------------------------------- | --------------------------------------------------------------------------------------------------- |
| +29.3% |   +12 | 100.0% |     41 → 53 | `Nokogiri::XML::DocumentFragment.new` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb:42` |

##### `Hash#merge` (`<unknown>`)

|  Change | Delta |             % | CPU samples | Caller                                                                                        | Location                                                                                                    |
| ------: | ----: | ------------: | ----------: | --------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| +166.7% |   +10 | 54.5% → 76.2% |      6 → 16 | `I18n::Backend::Fallbacks#translate`                                                          | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`                                       |
|  -50.0% |    -1 |  18.2% → 4.8% |       2 → 1 | `ActiveSupport::NumberHelper::NumberConverter#options`                                        | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb:141 → 144` |
|  +33.3% |    +1 | 27.3% → 19.0% |       3 → 4 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:212`                      |

##### `Digest::Base#<<` (`<unknown>`)

| Change | Delta |      % | CPU samples | Caller                   | Location                                                |
| -----: | ----: | -----: | ----------: | ------------------------ | ------------------------------------------------------- |
| +11.4% |    +9 | 100.0% |     79 → 88 | `Rack::ETag#digest_body` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb:61` |

##### `String.new` (`<unknown>`)

|  Change | Delta |             % | CPU samples | Caller                                | Location                                                                                             |
| ------: | ----: | ------------: | ----------: | ------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| +800.0% |    +8 |  5.3% → 33.3% |       1 → 9 | `Nokogiri::XML::Node#serialize`       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1417`             |
|  +12.5% |    +2 | 84.2% → 66.7% |     16 → 18 | `String#html_safe`                    | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/string/output_safety.rb:241` |
| removed |    -1 |   5.3% → 0.0% |       1 → 0 | `ActionView::OutputFlow#initialize`   | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/flows.rb:9`                               |
| removed |    -1 |   5.3% → 0.0% |       1 → 0 | `ActionView::OutputBuffer#initialize` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/buffers.rb:22`                            |

##### `Array#join` (`<unknown>`)

|  Change | Delta |             % | CPU samples | Caller                                                            | Location                                                                                                               |
| ------: | ----: | ------------: | ----------: | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
|     new |    +4 |  0.0% → 26.7% |       0 → 4 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`   | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb:15`      |
|  -50.0% |    -2 | 50.0% → 13.3% |       4 → 2 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb:12 → 10` |
|  +66.7% |    +2 | 37.5% → 33.3% |       3 → 5 | `Nokogiri::XML::NodeSet#to_html`                                  | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:343`                            |
| +100.0% |    +1 | 12.5% → 13.3% |       1 → 2 | `ActionDispatch::Journey::Format#evaluate`                        | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb:39`                                   |
|     new |    +1 |   0.0% → 6.7% |       0 → 1 | `ActiveSupport::CachingKeyGenerator#generate_key`                 | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/key_generator.rb:62`                                    |

##### `Kernel#is_a?` (`<unknown>`)

|  Change | Delta |              % | CPU samples | Caller                                  | Location                                                                                    |
| ------: | ----: | -------------: | ----------: | --------------------------------------- | ------------------------------------------------------------------------------------------- |
| +125.0% |    +5 | 100.0% → 90.0% |       4 → 9 | `Nokogiri::XML::Document#decorate`      | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |
|     new |    +1 |   0.0% → 10.0% |       0 → 1 | `Rails::HTML::PermitScrubber#validate!` | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:137`         |

##### `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/content_security_policy.rb:37`)

| Change | Delta |      % |   CPU samples | Caller                                       | Location                                                                        |
| -----: | ----: | -----: | ------------: | -------------------------------------------- | ------------------------------------------------------------------------------- |
| +13.4% |  +264 | 100.0% | 1,965 → 2,229 | `Rack::Session::Abstract::Persisted#context` | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:271` |

##### `block in <main>` (`./stackprof.rb:17`)

| Change | Delta |      % |   CPU samples | Caller          | Location    |
| -----: | ----: | -----: | ------------: | --------------- | ----------- |
| +12.9% |  +271 | 100.0% | 2,102 → 2,373 | `StackProf.run` | `<unknown>` |

##### `#<Class:0x0000ffff782e5478>#_app_views_statuses_index_html_erb__2665392679201754737_3136` (`./app/views/statuses/index.html.erb`)

| Change | Delta |               % |   CPU samples | Caller               | Location               |
| -----: | ----: | --------------: | ------------: | -------------------- | ---------------------- |
| +12.9% |  +211 | 100.2% → 100.7% | 1,631 → 1,842 | `Array#each`         | `<internal:array>:219` |
| +12.3% |  +201 |          100.0% | 1,628 → 1,829 | `Kernel#public_send` | `<unknown>`            |

##### `#<Class:0x0000ffff782e5478>#_app_views_layouts_application_html_erb___1514709414407744634_3960` (`./app/views/layouts/application.html.erb`)

| Change | Delta |      % | CPU samples | Caller               | Location    |
| -----: | ----: | -----: | ----------: | -------------------- | ----------- |
| +11.6% |   +10 | 100.0% |     86 → 96 | `Kernel#public_send` | `<unknown>` |

##### `StatusesController#index` (`./app/controllers/statuses_controller.rb:4`)

| Change | Delta |             % | CPU samples | Caller                                              | Location                                                                                         |
| -----: | ----: | ------------: | ----------: | --------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |       0 → 2 | `ActionController::BasicImplicitRender#send_action` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb:7` |

##### `Array#each` (`<internal:array>:219`)

|  Change | Delta |             % |   CPU samples | Caller                                                                                     | Location                                                                            |
| ------: | ----: | ------------: | ------------: | ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------- |
|  +13.2% |  +245 | 95.0% → 95.4% | 1,863 → 2,108 | `ActionDispatch::Journey::Router#recognize`                                                | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb:43`  |
|  +12.9% |  +211 | 83.2% → 83.4% | 1,632 → 1,843 | `#<Class:0x0000ffff782e5478>#_app_views_statuses_index_html_erb__2665392679201754737_3136` | `./app/views/statuses/index.html.erb`                                               |
|  +29.4% |   +37 |   6.4% → 7.4% |     126 → 163 | `Rails::HTML::PermitScrubber#scrub_attributes`                                             | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:112` |
|  +35.3% |   +12 |   1.7% → 2.1% |       34 → 46 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!`                                   | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:299`                |
| +100.0% |   +10 |   0.5% → 0.9% |       10 → 20 | `ActionView::PathSet#search_combinations`                                                  | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/path_set.rb:58`            |

##### `Set#include?` (`/usr/local/lib/ruby/3.4.0/set.rb:396`)

|  Change | Delta |             % | CPU samples | Caller                                                   | Location                                                             |
| ------: | ----: | ------------: | ----------: | -------------------------------------------------------- | -------------------------------------------------------------------- |
| +600.0% |    +6 | 20.0% → 58.3% |       1 → 7 | `Loofah::HTML5::Scrub.scrub_attribute_value`             | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:110` |
|  -25.0% |    -1 | 80.0% → 25.0% |       4 → 3 | `Loofah::HTML5::Scrub.allowed_uri?`                      | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:230` |
|     new |    +1 |   0.0% → 8.3% |       0 → 1 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:299` |
|     new |    +1 |   0.0% → 8.3% |       0 → 1 | `I18n::Base#locale_available?`                           | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:405`                 |

##### `Integer#times` (`<internal:numeric>:250`)

|  Change | Delta |              % | CPU samples | Caller                                                                                                     | Location                                                                                                          |
| ------: | ----: | -------------: | ----------: | ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
|     new |    +4 |   0.0% → 57.1% |       0 → 4 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`                                            | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb:15` |
| +200.0% |    +2 | 100.0% → 42.9% |       1 → 3 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#parameterize_args` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:247`                            |

##### `Random::Formatter#urlsafe_base64` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb:146`)

| Change | Delta |             % | CPU samples | Caller                                                           | Location                                                                                                |
| -----: | ----: | ------------: | ----------: | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
|    new |    +4 | 0.0% → 100.0% |       0 → 4 | `ActionController::RequestForgeryProtection#generate_csrf_token` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb:665` |

##### `Gem::Version#<=>` (`/usr/local/lib/ruby/3.4.0/rubygems/version.rb:360`)

|  Change | Delta |      % | CPU samples | Caller         | Location    |
| ------: | ----: | -----: | ----------: | -------------- | ----------- |
| +300.0% |    +3 | 100.0% |       1 → 4 | `Comparable#<` | `<unknown>` |

##### `block (2 levels) in replace_require` (`/usr/local/lib/ruby/3.4.0/bundled_gems.rb:73`)

| Change | Delta |               % | CPU samples | Caller           | Location                                                                   |
| -----: | ----: | --------------: | ----------: | ---------------- | -------------------------------------------------------------------------- |
| -14.3% |    -4 | 311.1% → 218.2% |     28 → 24 | `Kernel#require` | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/core_ext/kernel.rb:23` |

##### `Array#map` (`<internal:array>:237`)

|  Change | Delta |             % | CPU samples | Caller                                                    | Location                                                                                  |
| ------: | ----: | ------------: | ----------: | --------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
|  -17.6% |    -3 | 73.9% → 56.0% |     17 → 14 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb:207` |
| +200.0% |    +2 |  4.3% → 12.0% |       1 → 3 | `ActionView::FileSystemResolver#_find_all`                | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template/resolver.rb:131`        |
|  +50.0% |    +2 | 17.4% → 24.0% |       4 → 6 | `Rack::Utils.set_cookie_header`                           | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/utils.rb:376`                                 |
|     new |    +1 |   0.0% → 4.0% |       0 → 1 | `ActiveSupport::BroadcastLogger#dispatch`                 | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/broadcast_logger.rb:202`   |

##### `Gem::BUNDLED_GEMS.warning?` (`/usr/local/lib/ruby/3.4.0/bundled_gems.rb:132`)

| Change | Delta |             % | CPU samples | Caller                                | Location                                       |
| -----: | ----: | ------------: | ----------: | ------------------------------------- | ---------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |       0 → 2 | `block (2 levels) in replace_require` | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb:73` |

##### `Set#each` (`/usr/local/lib/ruby/3.4.0/set.rb:502`)

| Change | Delta |             % | CPU samples | Caller                                                      | Location                                                                               |
| -----: | ----: | ------------: | ----------: | ----------------------------------------------------------- | -------------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |       0 → 1 | `ActionController::Renderers#_render_to_body_with_renderer` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb:158` |

##### `MonitorMixin::ConditionVariable#broadcast` (`/usr/local/lib/ruby/3.4.0/monitor.rb:139`)

| Change | Delta |             % | CPU samples | Caller                             | Location                                                                           |
| -----: | ----: | ------------: | ----------: | ---------------------------------- | ---------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |       0 → 1 | `ActionDispatch::Response#commit!` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/response.rb:234` |

##### `(garbage collector)` (`<unknown>`)

|  Change | Delta |           % | CPU samples | Caller      | Location    |
| ------: | ----: | ----------: | ----------: | ----------- | ----------- |
| removed |    -1 | 0.1% → 0.0% |       1 → 0 | `Class#new` | `<unknown>` |
|     new |    +1 | 0.0% → 0.2% |       0 → 1 | `Hash#each` | `<unknown>` |

##### `(marking)` (`<unknown>`)

| Change | Delta |      % | CPU samples | Caller                | Location    |
| -----: | ----: | -----: | ----------: | --------------------- | ----------- |
| -42.5% |  -134 | 100.0% |   315 → 181 | `(garbage collector)` | `<unknown>` |

##### `(sweeping)` (`<unknown>`)

| Change | Delta |      % | CPU samples | Caller                | Location    |
| -----: | ----: | -----: | ----------: | --------------------- | ----------- |
|  -5.2% |   -25 | 100.0% |   477 → 452 | `(garbage collector)` | `<unknown>` |

##### `String#gsub!` (`<unknown>`)

|  Change | Delta |             % | CPU samples | Caller                                                          | Location                                                                                                            |
| ------: | ----: | ------------: | ----------: | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| removed |   -17 |  43.6% → 0.0% |      17 → 0 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_to_delimited_converter.rb:17` |
|  -10.0% |    -2 | 51.3% → 85.7% |     20 → 18 | `Loofah::HTML5::Scrub.allowed_uri?`                             | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:230`                                                |
|  +50.0% |    +1 |  5.1% → 14.3% |       2 → 3 | `URI._encode_uri_component`                                     | `/usr/local/bundle/gems/uri-1.1.3/lib/uri/common.rb:447`                                                            |

##### `Loofah::DocumentDecorator#initialize` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:126`)

| Change | Delta |      % | CPU samples | Caller                          | Location    |
| -----: | ----: | -----: | ----------: | ------------------------------- | ----------- |
| -48.5% |   -16 | 100.0% |     33 → 17 | `Nokogiri::HTML4::Document.new` | `<unknown>` |

##### `String#encode` (`<unknown>`)

| Change | Delta |             % | CPU samples | Caller                              | Location                                                                                 |
| -----: | ----: | ------------: | ----------: | ----------------------------------- | ---------------------------------------------------------------------------------------- |
| -45.0% |    -9 | 76.9% → 84.6% |     20 → 11 | `Nokogiri::HTML5::Node#write_to`    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:39` |
| -66.7% |    -4 | 23.1% → 15.4% |       6 → 2 | `Loofah::HTML5::Scrub.allowed_uri?` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:230`                     |

##### `Nokogiri::XML::Document#decorators` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:369`)

| Change | Delta |      % | CPU samples | Caller                                 | Location                                                          |
| -----: | ----: | -----: | ----------: | -------------------------------------- | ----------------------------------------------------------------- |
| -57.1% |   -12 | 100.0% |      21 → 9 | `Loofah::DocumentDecorator#initialize` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:126` |

##### `Hash#each_pair` (`<unknown>`)

| Change | Delta |      % | CPU samples | Caller                                                   | Location                                                                            |
| -----: | ----: | -----: | ----------: | -------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| -27.0% |   -10 | 100.0% |     37 → 27 | `ActionView::Helpers::TagHelper::TagBuilder#tag_options` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:235` |

##### `Nokogiri::XML::Node#attribute_nodes` (`<unknown>`)

|  Change | Delta |             % | CPU samples | Caller                                                   | Location                                                                                |
| ------: | ----: | ------------: | ----------: | -------------------------------------------------------- | --------------------------------------------------------------------------------------- |
|  -16.3% |    -8 | 96.1% → 95.3% |     49 → 41 | `Rails::HTML::PermitScrubber#scrub_attributes`           | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:112`     |
| +100.0% |    +1 |   2.0% → 4.7% |       1 → 2 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:299`                    |
| removed |    -1 |   2.0% → 0.0% |       1 → 0 | `Nokogiri::XML::Node#attributes`                         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:737` |

##### `ActionView::Helpers::TagHelper::TagBuilder#tag_options` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:235`)

| Change | Delta |             % | CPU samples | Caller                                                          | Location                                                                            |
| -----: | ----: | ------------: | ----------: | --------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| -34.4% |   -11 | 86.5% → 70.0% |     32 → 21 | `Hash#each_pair`                                                | `<unknown>`                                                                         |
| -23.3% |    -7 | 81.1% → 76.7% |     30 → 23 | `ActionView::Helpers::TagHelper::TagBuilder#content_tag_string` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:226` |

##### `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb:207`)

| Change | Delta |             % | CPU samples | Caller                                                                                           | Location                                   |
| -----: | ----: | ------------: | ----------: | ------------------------------------------------------------------------------------------------ | ------------------------------------------ |
| -25.9% |    -7 |        100.0% |     27 → 20 | `#<Class:0x0000ffff782e5478>#_app_views_layouts_application_html_erb___1514709414407744634_3960` | `./app/views/layouts/application.html.erb` |
| -17.6% |    -3 | 63.0% → 70.0% |     17 → 14 | `Array#map`                                                                                      | `<internal:array>:237`                     |

##### `ActionView::Helpers::TagHelper::TagBuilder#content_tag_string` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:226`)

| Change | Delta |      % | CPU samples | Caller                                       | Location                                                                            |
| -----: | ----: | -----: | ----------: | -------------------------------------------- | ----------------------------------------------------------------------------------- |
| -13.0% |    -6 | 100.0% |     46 → 40 | `ActionView::Helpers::TagHelper#content_tag` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:516` |

##### `Nokogiri::HTML5::DocumentFragment#initialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:146`)

| Change | Delta |      % | CPU samples | Caller                                | Location                                                                                            |
| -----: | ----: | -----: | ----------: | ------------------------------------- | --------------------------------------------------------------------------------------------------- |
|  -3.1% |    -6 | 100.0% |   191 → 185 | `Nokogiri::XML::DocumentFragment.new` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb:42` |

##### `Rack::BodyProxy#close` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb:28`)

|  Change | Delta |              % | CPU samples | Caller                           | Location                                                      |
| ------: | ----: | -------------: | ----------: | -------------------------------- | ------------------------------------------------------------- |
|  -31.3% |    -5 | 94.1% → 100.0% |     16 → 11 | `<top (required)>`               | `./profile.rb`                                                |
|  -16.7% |    -1 |  35.3% → 45.5% |       6 → 5 | `Rack::BodyProxy#close`          | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb:28` |
| removed |    -1 |    5.9% → 0.0% |       1 → 0 | `Rack::BodyProxy#method_missing` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb:45` |

##### `ActiveSupport::NumberHelper::NumberConverter#initialize` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb:127`)

| Change | Delta |              % | CPU samples | Caller      | Location    |
| -----: | ----: | -------------: | ----------: | ----------- | ----------- |
| -66.7% |    -4 | 85.7% → 100.0% |       6 → 2 | `Class#new` | `<unknown>` |

##### `I18n::Base#default_separator` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:100`)

| Change | Delta |      % | CPU samples | Caller                      | Location                                             |
| -----: | ----: | -----: | ----------: | --------------------------- | ---------------------------------------------------- |
| -62.5% |    -5 | 100.0% |       8 → 3 | `I18n::Base#normalize_keys` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:393` |

##### `ActionView::Helpers::UrlHelper#link_to` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb:198`)

| Change | Delta |      % | CPU samples | Caller                                                                                     | Location                              |
| -----: | ----: | -----: | ----------: | ------------------------------------------------------------------------------------------ | ------------------------------------- |
|  -8.2% |    -5 | 100.0% |     61 → 56 | `#<Class:0x0000ffff782e5478>#_app_views_statuses_index_html_erb__2665392679201754737_3136` | `./app/views/statuses/index.html.erb` |

##### `String#blank?` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/object/blank.rb:153`)

| Change | Delta |             % | CPU samples | Caller                                                   | Location                                                                                     |
| -----: | ----: | ------------: | ----------: | -------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| -66.7% |    -4 | 37.5% → 18.2% |       6 → 2 | `ActionView::Helpers::TagHelper::TagBuilder#tag_options` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:235`          |
| -16.7% |    -1 | 37.5% → 45.5% |       6 → 5 | `String#present?`                                        | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/object/blank.rb:165` |

##### `Nokogiri::XML::Node::SaveOptions#initialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node/save_options.rb:47`)

| Change | Delta |      % | CPU samples | Caller      | Location    |
| -----: | ----: | -----: | ----------: | ----------- | ----------- |
| -80.0% |    -4 | 100.0% |       5 → 1 | `Class#new` | `<unknown>` |

##### `Nokogiri::XML::Node#internal_subset` (`<unknown>`)

| Change | Delta |      % | CPU samples | Caller                     | Location    |
| -----: | ----: | -----: | ----------: | -------------------------- | ----------- |
| -12.1% |    -4 | 100.0% |     33 → 29 | `Nokogiri::Gumbo.fragment` | `<unknown>` |

##### `Enumerable#detect` (`<unknown>`)

| Change | Delta |             % | CPU samples | Caller                                                 | Location                                                              |
| -----: | ----: | ------------: | ----------: | ------------------------------------------------------ | --------------------------------------------------------------------- |
| -25.0% |    -4 |        100.0% |     16 → 12 | `I18n::Backend::Fallbacks#extract_non_symbol_default!` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:97` |
| +40.0% |    +2 | 31.3% → 58.3% |       5 → 7 | `Array#each`                                           | `<internal:array>:219`                                                |

##### `String#initialize` (`<unknown>`)

|  Change | Delta |              % | CPU samples | Caller                                 | Location                                                                                            |
| ------: | ----: | -------------: | ----------: | -------------------------------------- | --------------------------------------------------------------------------------------------------- |
|  -50.0% |    -3 | 85.7% → 100.0% |       6 → 3 | `ActiveSupport::SafeBuffer#initialize` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/string/output_safety.rb:70` |
| removed |    -1 |   14.3% → 0.0% |       1 → 0 | `String.new`                           | `<unknown>`                                                                                         |

##### `Symbol#end_with?` (`<unknown>`)

| Change | Delta |      % | CPU samples | Caller                                         | Location                                                                              |
| -----: | ----: | -----: | ----------: | ---------------------------------------------- | ------------------------------------------------------------------------------------- |
| -75.0% |    -3 | 100.0% |       4 → 1 | `ActiveSupport::OrderedOptions#method_missing` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/ordered_options.rb:49` |

##### `Enumerable#each_with_object` (`<unknown>`)

| Change | Delta |      % | CPU samples | Caller                           | Location                                                                                |
| -----: | ----: | -----: | ----------: | -------------------------------- | --------------------------------------------------------------------------------------- |
| -25.0% |    -3 | 100.0% |      12 → 9 | `Nokogiri::XML::Node#attributes` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:737` |

##### `String#to_sym` (`<unknown>`)

|  Change | Delta |             % | CPU samples | Caller                             | Location                                                                                |
| ------: | ----: | ------------: | ----------: | ---------------------------------- | --------------------------------------------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |       3 → 0 | `ActiveSupport::OrderedOptions#[]` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/ordered_options.rb:41` |

##### `Encoding.find` (`<unknown>`)

| Change | Delta |      % | CPU samples | Caller                          | Location                                                                                 |
| -----: | ----: | -----: | ----------: | ------------------------------- | ---------------------------------------------------------------------------------------- |
| -75.0% |    -3 | 100.0% |       4 → 1 | `Nokogiri::XML::Node#serialize` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1417` |

##### `Nokogiri::XML::Document#encoding=` (`<unknown>`)

| Change | Delta |      % | CPU samples | Caller                                             | Location                                                          |
| -----: | ----: | -----: | ----------: | -------------------------------------------------- | ----------------------------------------------------------------- |
| -37.5% |    -3 | 100.0% |       8 → 5 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:171` |

##### `Hash#except` (`<unknown>`)

| Change | Delta |      % | CPU samples | Caller               | Location                                                 |
| -----: | ----: | -----: | ----------: | -------------------- | -------------------------------------------------------- |
| -30.0% |    -3 | 100.0% |      10 → 7 | `I18n::Utils.except` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/utils.rb:7` |

##### `OpenSSL::HMAC#initialize` (`<unknown>`)

| Change | Delta |      % | CPU samples | Caller      | Location    |
| -----: | ----: | -----: | ----------: | ----------- | ----------- |
| -60.0% |    -3 | 100.0% |       5 → 2 | `Class#new` | `<unknown>` |

##### `#<Class:0x0000ffffa325a820>.lambda` (`<unknown>`)

|  Change | Delta |             % | CPU samples | Caller                                           | Location                                                                           |
| ------: | ----: | ------------: | ----------: | ------------------------------------------------ | ---------------------------------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |       2 → 0 | `ActiveSupport::Callbacks::Filters::Before#call` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb:173` |

##### `Regexp#match` (`<unknown>`)

|  Change | Delta |             % | CPU samples | Caller                                        | Location                                                                             |
| ------: | ----: | ------------: | ----------: | --------------------------------------------- | ------------------------------------------------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |       2 → 0 | `ActionDispatch::Response#parse_content_type` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/response.rb:493` |

##### `Array#map!` (`<unknown>`)

|  Change | Delta |             % | CPU samples | Caller                                       | Location                                                                                   |
| ------: | ----: | ------------: | ----------: | -------------------------------------------- | ------------------------------------------------------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |       2 → 0 | `ActiveSupport::MessageEncryptor#join_parts` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/message_encryptor.rb:336` |

##### `Nokogiri::XML::Node#node_type` (`<unknown>`)

|  Change | Delta |              % | CPU samples | Caller                         | Location                                                                                 |
| ------: | ----: | -------------: | ----------: | ------------------------------ | ---------------------------------------------------------------------------------------- |
| removed |    -2 |   50.0% → 0.0% |       2 → 0 | `Nokogiri::XML::Node#xml?`     | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1272` |
| +100.0% |    +1 | 25.0% → 100.0% |       1 → 2 | `Nokogiri::XML::Node#cdata?`   | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1267` |
| removed |    -1 |   25.0% → 0.0% |       1 → 0 | `Nokogiri::XML::Node#element?` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1318` |

##### `Nokogiri::XML::Node#node_name` (`<unknown>`)

|  Change | Delta |            % | CPU samples | Caller                                         | Location                                                                                |
| ------: | ----: | -----------: | ----------: | ---------------------------------------------- | --------------------------------------------------------------------------------------- |
| +400.0% |    +4 | 6.7% → 35.7% |       1 → 5 | `Rails::HTML::PermitScrubber#allowed_node?`    | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:83`      |
| removed |    -2 | 13.3% → 0.0% |       2 → 0 | `Loofah::HTML5::Scrub.scrub_attribute_value`   | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:110`                    |
| removed |    -2 | 13.3% → 0.0% |       2 → 0 | `Nokogiri::XML::Node#attributes`               | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:737` |
|  -50.0% |    -1 | 13.3% → 7.1% |       2 → 1 | `Loofah::HTML5::Scrub.prefixed_attribute_name` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:99`                     |

##### `Module#define_method` (`<unknown>`)

|  Change | Delta |             % | CPU samples | Caller                                          | Location                                                                                |
| ------: | ----: | ------------: | ----------: | ----------------------------------------------- | --------------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |       1 → 0 | `ActiveSupport::ClassAttribute.redefine_method` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/class_attribute.rb:26` |

##### `Nokogiri::HTML5::Document#initialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document.rb:167`)

| Change | Delta |      % | CPU samples | Caller                                 | Location                                                          |
| -----: | ----: | -----: | ----------: | -------------------------------------- | ----------------------------------------------------------------- |
| -36.4% |    -4 | 100.0% |      11 → 7 | `Loofah::DocumentDecorator#initialize` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:126` |

##### `ActionDispatch::Session::CookieStore#set_cookie` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/session/cookie_store.rb:116`)

| Change | Delta |      % | CPU samples | Caller                                              | Location                                                                        |
| -----: | ----: | -----: | ----------: | --------------------------------------------------- | ------------------------------------------------------------------------------- |
| -13.3% |    -4 | 100.0% |     30 → 26 | `Rack::Session::Abstract::Persisted#commit_session` | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:381` |

##### `ActiveSupport::ExecutionWrapper#complete!` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb:135`)

| Change | Delta |      % | CPU samples | Caller                          | Location                                                                                |
| -----: | ----: | -----: | ----------: | ------------------------------- | --------------------------------------------------------------------------------------- |
| -40.0% |    -4 | 100.0% |      10 → 6 | `ActionDispatch::Executor#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb:13` |

##### `ActiveSupport::LogSubscriber#silenced?` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/log_subscriber.rb:142`)

|  Change | Delta |              % | CPU samples | Caller                                                                 | Location                                                                                      |
| ------: | ----: | -------------: | ----------: | ---------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
|  -75.0% |    -3 | 80.0% → 100.0% |       4 → 1 | `ActiveSupport::Notifications::Fanout::Subscribers::Evented#silenced?` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/fanout.rb:426`   |
| removed |    -1 |   20.0% → 0.0% |       1 → 0 | `ActiveSupport::Notifications::Fanout#groups_for`                      | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/fanout.rb:196` |

##### `ActiveSupport::OrderedOptions#method_missing` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/ordered_options.rb:49`)

|  Change | Delta |             % | CPU samples | Caller                                                    | Location                                                                                                  |
| ------: | ----: | ------------: | ----------: | --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| removed |    -3 |  42.9% → 0.0% |       3 → 0 | `ActionController::Base.default_static_extension`         | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/caching.rb:35`                         |
|  -50.0% |    -1 | 28.6% → 33.3% |       2 → 1 | `ActionView::Helpers::AssetUrlHelper#compute_asset_host`  | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_url_helper.rb:277`                 |
| removed |    -1 |  14.3% → 0.0% |       1 → 0 | `ActionController::Base#per_form_csrf_tokens`             | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/request_forgery_protection.rb:101` |
| removed |    -1 |  14.3% → 0.0% |       1 → 0 | `ActionController::Base#request_forgery_protection_token` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/request_forgery_protection.rb:75`  |
|     new |    +1 |  0.0% → 33.3% |       0 → 1 | `ActionController::Base#csrf_token_storage_strategy`      | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb:106`   |

##### `ActionDispatch::FileHandler#find_file` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:104`)

| Change | Delta |             % | CPU samples | Caller                                                | Location                                                                               |
| -----: | ----: | ------------: | ----------: | ----------------------------------------------------- | -------------------------------------------------------------------------------------- |
| -23.5% |    -4 |        100.0% |     17 → 13 | `ActionDispatch::FileHandler#attempt`                 | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:69`  |
| -22.2% |    -2 | 52.9% → 53.8% |       9 → 7 | `ActionDispatch::FileHandler#each_candidate_filepath` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:162` |

##### `ActionDispatch::FileHandler#each_candidate_filepath` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:162`)

| Change | Delta |      % | CPU samples | Caller                                  | Location                                                                               |
| -----: | ----: | -----: | ----------: | --------------------------------------- | -------------------------------------------------------------------------------------- |
| -23.5% |    -4 | 100.0% |     17 → 13 | `ActionDispatch::FileHandler#find_file` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:104` |

##### `Nokogiri.jruby?` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/version/info.rb:216`)

|  Change | Delta |             % | CPU samples | Caller                                       | Location                                                                                             |
| ------: | ----: | ------------: | ----------: | -------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
|  -66.7% |    -2 |         50.0% |       3 → 1 | `Nokogiri::XML::NodeSet#to_html`             | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:343`          |
| removed |    -1 |  16.7% → 0.0% |       1 → 0 | `Nokogiri::XML::DocumentFragment#to_html`    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb:138` |
|  -50.0% |    -1 | 33.3% → 50.0% |       2 → 1 | `Loofah::HTML5::Scrub.cdata_needs_escaping?` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:320`                                 |

##### `Singleton::SingletonClassMethods#instance` (`/usr/local/lib/ruby/3.4.0/singleton.rb:126`)

| Change | Delta |      % | CPU samples | Caller            | Location                                                                                    |
| -----: | ----: | -----: | ----------: | ----------------- | ------------------------------------------------------------------------------------------- |
| -80.0% |    -4 | 100.0% |       5 → 1 | `Nokogiri.jruby?` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/version/info.rb:216` |

##### `Time.now` (`<internal:timev>:264`)

|  Change | Delta |             % | CPU samples | Caller             | Location       |
| ------: | ----: | ------------: | ----------: | ------------------ | -------------- |
| removed |    -2 | 100.0% → 0.0% |       2 → 0 | `<top (required)>` | `./profile.rb` |

##### `OpenSSL::HMAC.digest` (`/usr/local/lib/ruby/3.4.0/openssl/hmac.rb:35`)

| Change | Delta |      % | CPU samples | Caller                                                       | Location                                                                                                |
| -----: | ----: | -----: | ----------: | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| -40.0% |    -2 | 100.0% |       5 → 3 | `ActionController::RequestForgeryProtection#csrf_token_hmac` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb:594` |

##### `Kernel#tap` (`<internal:kernel>:89`)

|  Change | Delta |             % | CPU samples | Caller                                                       | Location                                                                                  |
| ------: | ----: | ------------: | ----------: | ------------------------------------------------------------ | ----------------------------------------------------------------------------------------- |
| removed |    -3 |  18.8% → 0.0% |       3 → 0 | `ActionDispatch::Cookies::AbstractCookieJar#cookie_metadata` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb:548` |
| +100.0% |    +1 |  6.3% → 13.3% |       1 → 2 | `ActionDispatch::RequestId#call`                             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:31` |
|  +11.1% |    +1 | 56.3% → 66.7% |      9 → 10 | `ActionDispatch::SSL#call`                                   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:88`        |

##### `Array#select` (`<internal:array>:262`)

|  Change | Delta |            % | CPU samples | Caller                                          | Location                                                                                  |
| ------: | ----: | -----------: | ----------: | ----------------------------------------------- | ----------------------------------------------------------------------------------------- |
| removed |    -1 | 33.3% → 0.0% |       1 → 0 | `ActiveSupport::BroadcastLogger#method_missing` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/broadcast_logger.rb:222` |

##### `OpenSSL::Cipher#random_iv` (`/usr/local/lib/ruby/3.4.0/openssl/cipher.rb:55`)

| Change | Delta |      % | CPU samples | Caller                                    | Location                                                                                 |
| -----: | ----: | -----: | ----------: | ----------------------------------------- | ---------------------------------------------------------------------------------------- |
| -25.0% |    -1 | 100.0% |       4 → 3 | `ActiveSupport::MessageEncryptor#encrypt` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/message_encryptor.rb:277` |

##### `block (3 levels) in <class:Digest>` (`/usr/local/lib/ruby/3.4.0/openssl/digest.rb:31`)

| Change | Delta |      % | CPU samples | Caller      | Location    |
| -----: | ----: | -----: | ----------: | ----------- | ----------- |
| -25.0% |    -1 | 100.0% |       4 → 3 | `Class#new` | `<unknown>` |

##### `Symbol#to_sym` (`<internal:symbol>:37`)

|  Change | Delta |             % | CPU samples | Caller                                | Location                                                                                  |
| ------: | ----: | ------------: | ----------: | ------------------------------------- | ----------------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |       1 → 0 | `ActiveSupport::ExecutionContext.[]=` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/execution_context.rb:76` |

##### `Gem::Version.new` (`/usr/local/lib/ruby/3.4.0/rubygems/version.rb:203`)

| Change | Delta |      % | CPU samples | Caller                                        | Location                                                                            |
| -----: | ----: | -----: | ----------: | --------------------------------------------- | ----------------------------------------------------------------------------------- |
| -50.0% |    -1 | 100.0% |       2 → 1 | `ActionDispatch::SSL#flag_cookies_as_secure!` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:129` |

##### `String#unpack` (`<internal:pack>:23`)

|  Change | Delta |             % | CPU samples | Caller                   | Location                                            |
| ------: | ----: | ------------: | ----------: | ------------------------ | --------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |       1 → 0 | `Random::Formatter#uuid` | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:170` |

##### `Random::Formatter#uuid` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb:170`)

| Change | Delta |      % | CPU samples | Caller                                          | Location                                                                                  |
| -----: | ----: | -----: | ----------: | ----------------------------------------------- | ----------------------------------------------------------------------------------------- |
| -50.0% |    -1 | 100.0% |       2 → 1 | `ActionDispatch::RequestId#internal_request_id` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:46` |

##### `String#unpack1` (`<internal:pack>:33`)

| Change | Delta |      % | CPU samples | Caller                   | Location                                                |
| -----: | ----: | -----: | ----------: | ------------------------ | ------------------------------------------------------- |
| -50.0% |    -1 | 100.0% |       2 → 1 | `Base64.strict_decode64` | `/usr/local/bundle/gems/base64-0.3.0/lib/base64.rb:309` |

##### `MonitorMixin#new_cond` (`/usr/local/lib/ruby/3.4.0/monitor.rb:209`)

|  Change | Delta |             % | CPU samples | Caller                                | Location                                                                             |
| ------: | ----: | ------------: | ----------: | ------------------------------------- | ------------------------------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |       1 → 0 | `ActionDispatch::Response#initialize` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/response.rb:197` |

##### `Random::Formatter#random_bytes` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb:72`)

|  Change | Delta |            % | CPU samples | Caller                  | Location                                           |
| ------: | ----: | -----------: | ----------: | ----------------------- | -------------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |       1 → 0 | `Random::Formatter#hex` | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:93` |

#### Callees

Callees with the largest change in contribution to each function's total samples. Inlining can make callee attribution imprecise.

##### `Rack::Runtime#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`)

| Change | Delta |              % |   CPU samples | Callee                      | Location                                                           |
| -----: | ----: | -------------: | ------------: | --------------------------- | ------------------------------------------------------------------ |
| +13.7% |  +280 | 100.0% → 99.8% | 2,042 → 2,322 | `Rack::MethodOverride#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19` |

##### `Rack::MethodOverride#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19`)

| Change | Delta |              % |   CPU samples | Callee                           | Location                                                                                  |
| -----: | ----: | -------------: | ------------: | -------------------------------- | ----------------------------------------------------------------------------------------- |
| +13.6% |  +278 | 100.0% → 99.9% | 2,042 → 2,320 | `ActionDispatch::RequestId#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:31` |

##### `ActionDispatch::Static#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:26`)

| Change | Delta |             % |   CPU samples | Callee                                | Location                                                                                |
| -----: | ----: | ------------: | ------------: | ------------------------------------- | --------------------------------------------------------------------------------------- |
| +13.8% |  +283 | 99.1% → 99.4% | 2,048 → 2,331 | `ActionDispatch::Executor#call`       | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb:13` |
| -16.7% |    -3 |   0.9% → 0.6% |       18 → 15 | `ActionDispatch::FileHandler#attempt` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:69`   |

##### `ActionDispatch::AssumeSSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb:18`)

| Change | Delta |      % |   CPU samples | Callee                     | Location                                                                           |
| -----: | ----: | -----: | ------------: | -------------------------- | ---------------------------------------------------------------------------------- |
| +13.4% |  +279 | 100.0% | 2,077 → 2,356 | `ActionDispatch::SSL#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:88` |

##### `ActionDispatch::Executor#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb:13`)

|  Change | Delta |             % |   CPU samples | Callee                                      | Location                                                                                 |
| ------: | ----: | ------------: | ------------: | ------------------------------------------- | ---------------------------------------------------------------------------------------- |
|  +13.9% |  +283 | 99.3% → 99.5% | 2,043 → 2,326 | `Rack::Runtime#call`                        | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`                               |
|  -40.0% |    -4 |   0.5% → 0.3% |        10 → 6 | `ActiveSupport::ExecutionWrapper#complete!` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb:135` |
|  +33.3% |    +1 |   0.1% → 0.2% |         3 → 4 | `ActiveSupport::ExecutionWrapper.run!`      | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb:66`  |
| removed |    -1 |  <0.1% → 0.0% |         1 → 0 | `Class#new`                                 | `<unknown>`                                                                              |

##### `ActionDispatch::SSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:88`)

| Change | Delta |           % |   CPU samples | Callee                                 | Location                                                                            |
| -----: | ----: | ----------: | ------------: | -------------------------------------- | ----------------------------------------------------------------------------------- |
| +13.4% |  +278 |       99.6% | 2,068 → 2,346 | `Rack::Sendfile#call`                  | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`                        |
|    new |    +2 | 0.0% → 0.1% |         0 → 2 | `ActionDispatch::SSL#set_hsts_header!` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:103` |
| +11.1% |    +1 |        0.4% |        9 → 10 | `Kernel#tap`                           | `<internal:kernel>:89`                                                              |

##### `Rails::Rack::SilenceRequest#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb:27`)

| Change | Delta |              % |   CPU samples | Callee                     | Location                                                            |
| -----: | ----: | -------------: | ------------: | -------------------------- | ------------------------------------------------------------------- |
| +13.6% |  +276 | 100.0% → 99.9% | 2,036 → 2,312 | `Rails::Rack::Logger#call` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:20` |

##### `ActionDispatch::RemoteIp#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb:95`)

| Change | Delta |            % |   CPU samples | Callee                             | Location                                                                     |
| -----: | ----: | -----------: | ------------: | ---------------------------------- | ---------------------------------------------------------------------------- |
| +13.7% |  +278 |       100.0% | 2,036 → 2,314 | `Rails::Rack::SilenceRequest#call` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb:27` |
|    new |    +1 | 0.0% → <0.1% |         0 → 1 | `Class#new`                        | `<unknown>`                                                                  |

##### `ActionDispatch::RequestId#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:31`)

|  Change | Delta |            % |   CPU samples | Callee                                      | Location                                                                                  |
| ------: | ----: | -----------: | ------------: | ------------------------------------------- | ----------------------------------------------------------------------------------------- |
|  +13.6% |  +278 |        99.8% | 2,037 → 2,315 | `ActionDispatch::RemoteIp#call`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb:95`  |
| removed |    -1 | <0.1% → 0.0% |         1 → 0 | `ActionDispatch::Request#request_id`        | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/request.rb:336`       |
| +100.0% |    +1 | <0.1% → 0.1% |         1 → 2 | `Kernel#tap`                                | `<internal:kernel>:89`                                                                    |
|  -50.0% |    -1 | 0.1% → <0.1% |         2 → 1 | `ActionDispatch::RequestId#make_request_id` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:38` |
|     new |    +1 | 0.0% → <0.1% |         0 → 1 | `Class#new`                                 | `<unknown>`                                                                               |

##### `Rack::Sendfile#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`)

| Change | Delta |              % |   CPU samples | Callee                        | Location                                                                              |
| -----: | ----: | -------------: | ------------: | ----------------------------- | ------------------------------------------------------------------------------------- |
| +13.6% |  +280 | 99.9% → 100.0% | 2,066 → 2,346 | `ActionDispatch::Static#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:26` |

##### `Rails::Engine#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb:532`)

| Change | Delta |             % |   CPU samples | Callee                             | Location                                                                                  |
| -----: | ----: | ------------: | ------------: | ---------------------------------- | ----------------------------------------------------------------------------------------- |
| +13.5% |  +280 | 99.8% → 99.9% | 2,077 → 2,357 | `ActionDispatch::AssumeSSL#call`   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb:18` |
| -60.0% |    -3 |   0.2% → 0.1% |         5 → 2 | `Rails::Application#build_request` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/application.rb:639 → 635`                |

##### `ActionDispatch::Cookies#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:706`)

|  Change | Delta |             % |   CPU samples | Callee                                     | Location                                                                                |
| ------: | ----: | ------------: | ------------: | ------------------------------------------ | --------------------------------------------------------------------------------------- |
|  +13.5% |  +271 | 99.3% → 99.2% | 2,013 → 2,284 | `Rack::Session::Abstract::Persisted#call`  | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267`         |
| +400.0% |    +4 |  <0.1% → 0.2% |         1 → 5 | `Rack::Response.[]`                        | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/response.rb:24`                             |
|   -8.3% |    -1 |   0.6% → 0.5% |       12 → 11 | `ActionDispatch::Cookies::CookieJar#write` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:429` |
| removed |    -1 |  <0.1% → 0.0% |         1 → 0 | `Rack::Response#finish`                    | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/response.rb:107`                            |

##### `Rails::Rack::Logger#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:20`)

| Change | Delta |     % |   CPU samples | Callee                         | Location                                                            |
| -----: | ----: | ----: | ------------: | ------------------------------ | ------------------------------------------------------------------- |
| +13.6% |  +276 | 99.8% | 2,032 → 2,308 | `Rails::Rack::Logger#call_app` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:33` |

##### `Rails::Rack::Logger#call_app` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:33`)

|  Change | Delta |             % |   CPU samples | Callee                                                    | Location                                                                                         |
| ------: | ----: | ------------: | ------------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|  +13.4% |  +272 | 99.7% → 99.6% | 2,031 → 2,303 | `ActionDispatch::ShowExceptions#call`                     | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb:31`   |
| +200.0% |    +2 |  <0.1% → 0.1% |         1 → 3 | `ActiveSupport::BroadcastLogger#info`                     | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/broadcast_logger.rb:128`          |
|     new |    +1 |  0.0% → <0.1% |         0 → 1 | `Class#new`                                               | `<unknown>`                                                                                      |
|     new |    +1 |  0.0% → <0.1% |         0 → 1 | `ActiveSupport::Notifications::Instrumenter#build_handle` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb:78` |

##### `ActionDispatch::Callbacks#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb:28`)

| Change | Delta |              % |   CPU samples | Callee                                   | Location                                                                                |
| -----: | ----: | -------------: | ------------: | ---------------------------------------- | --------------------------------------------------------------------------------------- |
| +13.6% |  +276 | 99.9% → 100.0% | 2,027 → 2,303 | `ActionDispatch::Cookies#call`           | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:706` |
| +13.5% |  +274 |         100.0% | 2,029 → 2,303 | `ActiveSupport::Callbacks#run_callbacks` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb:97`         |

##### `ActionDispatch::DebugExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb:30`)

| Change | Delta |              % |   CPU samples | Callee                           | Location                                                                                 |
| -----: | ----: | -------------: | ------------: | -------------------------------- | ---------------------------------------------------------------------------------------- |
| +13.5% |  +274 | 99.9% → 100.0% | 2,029 → 2,303 | `ActionDispatch::Callbacks#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb:28` |

##### `ActionDispatch::ShowExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb:31`)

| Change | Delta |      % |   CPU samples | Callee                                 | Location                                                                                        |
| -----: | ----: | -----: | ------------: | -------------------------------------- | ----------------------------------------------------------------------------------------------- |
| +13.4% |  +272 | 100.0% | 2,031 → 2,303 | `ActionDispatch::DebugExceptions#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb:30` |

##### `Rack::Session::Abstract::Persisted#context` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:271`)

| Change | Delta |     % |   CPU samples | Callee                                                   | Location                                                                                              |
| -----: | ----: | ----: | ------------: | -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| +13.4% |  +264 | 97.6% | 1,965 → 2,229 | `ActionDispatch::ContentSecurityPolicy::Middleware#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/content_security_policy.rb:37`      |
| +11.6% |    +5 |  2.1% |       43 → 48 | `ActionDispatch::Session::SessionObject#commit_session`  | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/session/abstract_store.rb:72` |
| +50.0% |    +1 |  0.1% |         2 → 3 | `ActionDispatch::Session::SessionObject#prepare_session` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/session/abstract_store.rb:77` |

##### `Rack::Session::Abstract::Persisted#call` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267`)

| Change | Delta |      % |   CPU samples | Callee                                       | Location                                                                        |
| -----: | ----: | -----: | ------------: | -------------------------------------------- | ------------------------------------------------------------------------------- |
| +13.5% |  +271 | 100.0% | 2,013 → 2,284 | `Rack::Session::Abstract::Persisted#context` | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:271` |

##### `<top (required)>` (`./profile.rb`)

|  Change | Delta |             % |   CPU samples | Callee                  | Location                                                        |
| ------: | ----: | ------------: | ------------: | ----------------------- | --------------------------------------------------------------- |
|  +13.4% |  +278 | 99.0% → 99.5% | 2,082 → 2,360 | `Rails::Engine#call`    | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb:532` |
|  -31.3% |    -5 |   0.8% → 0.5% |       16 → 11 | `Rack::BodyProxy#close` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb:28`   |
| removed |    -2 |   0.1% → 0.0% |         2 → 0 | `Time.now`              | `<internal:timev>:264`                                          |

##### `Kernel#load` (`<unknown>`)

| Change | Delta |      % |   CPU samples | Callee             | Location       |
| -----: | ----: | -----: | ------------: | ------------------ | -------------- |
| +12.9% |  +271 | 100.0% | 2,102 → 2,373 | `<top (required)>` | `./profile.rb` |

##### `StackProf.run` (`<unknown>`)

| Change | Delta |      % |   CPU samples | Callee            | Location            |
| -----: | ----: | -----: | ------------: | ----------------- | ------------------- |
| +12.9% |  +271 | 100.0% | 2,102 → 2,373 | `block in <main>` | `./stackprof.rb:17` |

##### `Kernel#public_send` (`<unknown>`)

| Change | Delta |             % |   CPU samples | Callee                                                                                           | Location                                                                             |
| -----: | ----: | ------------: | ------------: | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| +12.3% |  +201 | 94.9% → 95.0% | 1,628 → 1,829 | `#<Class:0x0000ffff782e5478>#_app_views_statuses_index_html_erb__2665392679201754737_3136`       | `./app/views/statuses/index.html.erb`                                                |
| +21.7% |   +55 | 14.8% → 16.0% |     254 → 309 | `ActiveSupport::NumberHelper#number_to_delimited`                                                | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper.rb:264` |
| +11.6% |   +10 |          5.0% |       86 → 96 | `#<Class:0x0000ffff782e5478>#_app_views_layouts_application_html_erb___1514709414407744634_3960` | `./app/views/layouts/application.html.erb`                                           |

##### `Integer#upto` (`<unknown>`)

| Change | Delta |               % | CPU samples | Callee                        | Location                                                                                    |
| -----: | ----: | --------------: | ----------: | ----------------------------- | ------------------------------------------------------------------------------------------- |
| +13.5% |   +81 | 110.9% → 108.1% |   602 → 683 | `Nokogiri::XML::NodeSet#each` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233` |

##### `Enumerable#map` (`<unknown>`)

| Change | Delta |             % | CPU samples | Callee                           | Location                                                                                    |
| -----: | ----: | ------------: | ----------: | -------------------------------- | ------------------------------------------------------------------------------------------- |
| +29.1% |   +48 | 85.5% → 88.8% |   165 → 213 | `Nokogiri::XML::NodeSet#to_html` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:343` |
| +25.0% |   +46 | 95.3% → 95.8% |   184 → 230 | `Nokogiri::XML::NodeSet#each`    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233` |

##### `Kernel#catch` (`<unknown>`)

| Change | Delta |             % | CPU samples | Callee                                   | Location                                                              |
| -----: | ----: | ------------: | ----------: | ---------------------------------------- | --------------------------------------------------------------------- |
| +13.4% |   +16 | 93.7% → 91.8% |   119 → 135 | `I18n::Base#translate_key`               | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:422`                  |
| +10.8% |    +7 | 51.2% → 49.0% |     65 → 72 | `I18n::Backend::Fallbacks#translate`     | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49` |
| -50.0% |    -1 |   1.6% → 0.7% |       2 → 1 | `I18n::Backend::Fallbacks#resolve_entry` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:75` |

##### `Hash#fetch` (`<unknown>`)

| Change | Delta |             % | CPU samples | Callee                                                       | Location                                                                                                |
| -----: | ----: | ------------: | ----------: | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| +70.0% |   +14 | 54.1% → 61.8% |     20 → 34 | `ActionController::RequestForgeryProtection#real_csrf_token` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb:575` |
| +42.1% |    +8 | 51.4% → 49.1% |     19 → 27 | `ActionDispatch::Request::Session::Options#id`               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/request/session.rb:65`                     |
| +36.8% |    +7 | 51.4% → 47.3% |     19 → 26 | `ActionDispatch::Session::CookieStore#unpacked_cookie_data`  | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/session/cookie_store.rb:93`     |
| -50.0% |    -3 |  16.2% → 5.5% |       6 → 3 | `ActionDispatch::Request#GET`                                | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/request.rb:400`                       |
| +60.0% |    +3 | 13.5% → 14.5% |       5 → 8 | `ActionDispatch::Request#POST`                               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/request.rb:413`                       |

##### `Class#new` (`<unknown>`)

|  Change | Delta |             % | CPU samples | Callee                                                              | Location                                                                                                    |
| ------: | ----: | ------------: | ----------: | ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
|  +75.0% |    +9 | 16.2% → 23.1% |     12 → 21 | `ActionDispatch::Cookies::EncryptedKeyRotatingCookieJar#initialize` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:653`                     |
|     new |    +5 |   0.0% → 5.5% |       0 → 5 | `Rack::Response#initialize`                                         | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/response.rb:54`                                                 |
|  -66.7% |    -4 |   8.1% → 2.2% |       6 → 2 | `ActiveSupport::NumberHelper::NumberConverter#initialize`           | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb:124 → 127` |
|  -80.0% |    -4 |   6.8% → 1.1% |       5 → 1 | `Nokogiri::XML::Node::SaveOptions#initialize`                       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node/save_options.rb:47`         |
| +133.3% |    +4 |   4.1% → 7.7% |       3 → 7 | `ActionDispatch::Routing::UrlFor#initialize`                        | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/url_for.rb:111`                        |

##### `Nokogiri::XML::Node#children` (`<unknown>`)

| Change | Delta |             % | CPU samples | Callee                             | Location                                                                                    |
| -----: | ----: | ------------: | ----------: | ---------------------------------- | ------------------------------------------------------------------------------------------- |
| +10.8% |   +13 | 74.5% → 75.1% |   120 → 133 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |

##### `Hash#each` (`<unknown>`)

|  Change | Delta |             % | CPU samples | Callee                                            | Location                                                                                      |
| ------: | ----: | ------------: | ----------: | ------------------------------------------------- | --------------------------------------------------------------------------------------------- |
|   +5.3% |   +11 | 86.2% → 85.8% |   206 → 217 | `Nokogiri::XML::Document#decorate`                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410`   |
|     new |    +2 |   0.0% → 0.8% |       0 → 2 | `Rack::Response#initialize`                       | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/response.rb:54`                                   |
| removed |    -1 |   0.4% → 0.0% |       1 → 0 | `ActiveSupport::Notifications::Fanout#groups_for` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/fanout.rb:196` |
| +100.0% |    +1 |   0.4% → 0.8% |       1 → 2 | `ActiveSupport::ParameterFilter#call`             | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/parameter_filter.rb:125`       |
|     new |    +1 |   0.0% → 0.4% |       0 → 1 | `(garbage collector)`                             | `<unknown>`                                                                                   |

##### `Nokogiri::HTML4::Document.new` (`<unknown>`)

| Change | Delta |             % | CPU samples | Callee                                 | Location                                                          |
| -----: | ----: | ------------: | ----------: | -------------------------------------- | ----------------------------------------------------------------- |
| -48.5% |   -16 | 36.7% → 16.7% |     33 → 17 | `Loofah::DocumentDecorator#initialize` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:126` |

##### `Kernel#extend` (`<unknown>`)

| Change | Delta |             % | CPU samples | Callee                 | Location    |
| -----: | ----: | ------------: | ----------: | ---------------------- | ----------- |
|  +4.1% |    +5 | 93.2% → 88.9% |   123 → 128 | `Module#extend_object` | `<unknown>` |

##### `Nokogiri::XML::DocumentFragment.native_new` (`<unknown>`)

| Change | Delta |             % | CPU samples | Callee                             | Location                                                                                    |
| -----: | ----: | ------------: | ----------: | ---------------------------------- | ------------------------------------------------------------------------------------------- |
| +38.9% |   +14 | 87.8% → 94.3% |     36 → 50 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |

##### `String.new` (`<unknown>`)

|  Change | Delta |             % | CPU samples | Callee                                 | Location                                                                                            |
| ------: | ----: | ------------: | ----------: | -------------------------------------- | --------------------------------------------------------------------------------------------------- |
|  -11.1% |    -1 | 47.4% → 29.6% |       9 → 8 | `ActiveSupport::SafeBuffer#initialize` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/string/output_safety.rb:70` |
| removed |    -1 |   5.3% → 0.0% |       1 → 0 | `String#initialize`                    | `<unknown>`                                                                                         |

##### `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/content_security_policy.rb:37`)

|  Change | Delta |           % |   CPU samples | Callee                                                              | Location                                                                                           |
| ------: | ----: | ----------: | ------------: | ------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
|  +13.4% |  +263 |       99.7% | 1,960 → 2,223 | `Rack::Head#call`                                                   | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/head.rb:14`                                            |
| +300.0% |    +3 | 0.1% → 0.2% |         1 → 4 | `Class#new`                                                         | `<unknown>`                                                                                        |
| removed |    -1 | 0.1% → 0.0% |         1 → 0 | `ActionDispatch::ContentSecurityPolicy::Middleware#policy_present?` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/content_security_policy.rb:67` |

##### `block in <main>` (`./stackprof.rb:17`)

| Change | Delta |      % |   CPU samples | Callee        | Location    |
| -----: | ----: | -----: | ------------: | ------------- | ----------- |
| +12.9% |  +271 | 100.0% | 2,102 → 2,373 | `Kernel#load` | `<unknown>` |

##### `<main>` (`./stackprof.rb`)

| Change | Delta |      % |   CPU samples | Callee          | Location    |
| -----: | ----: | -----: | ------------: | --------------- | ----------- |
| +12.9% |  +271 | 100.0% | 2,102 → 2,373 | `StackProf.run` | `<unknown>` |

##### `#<Class:0x0000ffff782e5478>#_app_views_statuses_index_html_erb__2665392679201754737_3136` (`./app/views/statuses/index.html.erb`)

| Change | Delta |               % |   CPU samples | Callee                                                    | Location                                                                                 |
| -----: | ----: | --------------: | ------------: | --------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| +12.9% |  +211 | 100.2% → 100.8% | 1,632 → 1,843 | `Array#each`                                              | `<internal:array>:219`                                                                   |
| +11.6% |  +128 |   67.9% → 67.4% | 1,105 → 1,233 | `ActionView::Helpers::SanitizeHelper#sanitize`            | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb:117` |
| +23.0% |   +63 |   16.8% → 18.4% |     274 → 337 | `ActionView::Helpers::NumberHelper#number_with_delimiter` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb:83`    |
| +11.0% |    +9 |            5.0% |       82 → 91 | `block in define_url_helper`                              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:334`   |
| +28.6% |    +8 |     1.7% → 2.0% |       28 → 36 | `ActionView::OutputBuffer#<<`                             | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb:42`                  |

##### `#<Class:0x0000ffff782e5478>#_app_views_layouts_application_html_erb___1514709414407744634_3960` (`./app/views/layouts/application.html.erb`)

|  Change | Delta |             % | CPU samples | Callee                                                    | Location                                                                                   |
| ------: | ----: | ------------: | ----------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
|  +21.6% |   +11 | 59.3% → 64.6% |     51 → 62 | `ActionView::Helpers::CsrfHelper#csrf_meta_tags`          | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/csrf_helper.rb:22`        |
|  -25.9% |    -7 | 31.4% → 20.8% |     27 → 20 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb:207`  |
|  +66.7% |    +2 |   3.5% → 5.2% |       3 → 5 | `ActionView::OutputBuffer#<<`                             | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb:42`                    |
| +100.0% |    +1 |   1.2% → 2.1% |       1 → 2 | `ActionView::Helpers::CaptureHelper#content_for`          | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/capture_helper.rb:172`    |
|  +50.0% |    +1 |   2.3% → 3.1% |       2 → 3 | `ActionView::TemplateRenderer#render_with_layout`         | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb:71` |

##### `Array#each` (`<internal:array>:219`)

|  Change | Delta |             % |   CPU samples | Callee                                                                                     | Location                                                                            |
| ------: | ----: | ------------: | ------------: | ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------- |
|  +13.1% |  +244 | 95.0% → 95.3% | 1,863 → 2,107 | `ActionDispatch::Journey::Router#recognize`                                                | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb:43`  |
|  +12.9% |  +211 | 83.2% → 83.3% | 1,631 → 1,842 | `#<Class:0x0000ffff782e5478>#_app_views_statuses_index_html_erb__2665392679201754737_3136` | `./app/views/statuses/index.html.erb`                                               |
|  +28.8% |   +36 |   6.4% → 7.3% |     125 → 161 | `Rails::HTML::PermitScrubber#scrub_attributes`                                             | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:112` |
|  +32.4% |   +11 |   1.7% → 2.0% |       34 → 45 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!`                                   | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:299`                |
| +100.0% |   +10 |   0.5% → 0.9% |       10 → 20 | `ActionView::PathSet#search_combinations`                                                  | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/path_set.rb:58`            |

##### `Integer#times` (`<internal:numeric>:250`)

| Change | Delta |            % | CPU samples | Callee                                                                                                     | Location                                                                               |
| -----: | ----: | -----------: | ----------: | ---------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
|    new |    +2 | 0.0% → 28.6% |       0 → 2 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#parameterize_args` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:247` |

##### `Random::Formatter#urlsafe_base64` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb:146`)

| Change | Delta |            % | CPU samples | Callee       | Location    |
| -----: | ----: | -----------: | ----------: | ------------ | ----------- |
|    new |    +2 | 0.0% → 50.0% |       0 → 2 | `String#tr!` | `<unknown>` |

##### `block (2 levels) in replace_require` (`/usr/local/lib/ruby/3.4.0/bundled_gems.rb:73`)

| Change | Delta |               % | CPU samples | Callee                       | Location                                        |
| -----: | ----: | --------------: | ----------: | ---------------------------- | ----------------------------------------------- |
| -21.4% |    -6 | 311.1% → 200.0% |     28 → 22 | `Kernel.require`             | `<unknown>`                                     |
|    new |    +2 |    0.0% → 18.2% |       0 → 2 | `Gem::BUNDLED_GEMS.warning?` | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb:132` |

##### `Array#map` (`<internal:array>:237`)

| Change | Delta |             % | CPU samples | Callee                                                    | Location                                                                                  |
| -----: | ----: | ------------: | ----------: | --------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| -17.6% |    -3 | 73.9% → 56.0% |     17 → 14 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb:207` |
|    new |    +3 |  0.0% → 12.0% |       0 → 3 | `ActionView::FileSystemResolver#_find_all`                | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template/resolver.rb:131`        |
| +25.0% |    +1 | 17.4% → 20.0% |       4 → 5 | `Rack::Utils.set_cookie_header`                           | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/utils.rb:376`                                 |
|    new |    +1 |   0.0% → 4.0% |       0 → 1 | `ActiveSupport::BroadcastLogger#dispatch`                 | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/broadcast_logger.rb:202`   |

##### `Gem::BUNDLED_GEMS.warning?` (`/usr/local/lib/ruby/3.4.0/bundled_gems.rb:132`)

| Change | Delta |            % | CPU samples | Callee       | Location    |
| -----: | ----: | -----------: | ----------: | ------------ | ----------- |
|    new |    +1 | 0.0% → 50.0% |       0 → 1 | `String#sub` | `<unknown>` |

##### `Set#each` (`/usr/local/lib/ruby/3.4.0/set.rb:502`)

| Change | Delta |             % | CPU samples | Callee          | Location    |
| -----: | ----: | ------------: | ----------: | --------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |       0 → 1 | `Hash#each_key` | `<unknown>` |

##### `(garbage collector)` (`<unknown>`)

| Change | Delta |             % | CPU samples | Callee       | Location    |
| -----: | ----: | ------------: | ----------: | ------------ | ----------- |
| -42.5% |  -134 | 39.7% → 28.6% |   315 → 181 | `(marking)`  | `<unknown>` |
|  -5.2% |   -25 | 60.2% → 71.4% |   477 → 452 | `(sweeping)` | `<unknown>` |

##### `Loofah::DocumentDecorator#initialize` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:126`)

| Change | Delta |             % | CPU samples | Callee                                 | Location                                                                                      |
| -----: | ----: | ------------: | ----------: | -------------------------------------- | --------------------------------------------------------------------------------------------- |
| -57.1% |   -12 | 63.6% → 52.9% |      21 → 9 | `Nokogiri::XML::Document#decorators`   | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:369`   |
| -36.4% |    -4 | 33.3% → 41.2% |      11 → 7 | `Nokogiri::HTML5::Document#initialize` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document.rb:167` |

##### `Hash#each_pair` (`<unknown>`)

| Change | Delta |             % | CPU samples | Callee                                                   | Location                                                                            |
| -----: | ----: | ------------: | ----------: | -------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| -34.4% |   -11 | 86.5% → 77.8% |     32 → 21 | `ActionView::Helpers::TagHelper::TagBuilder#tag_options` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:235` |

##### `Nokogiri::XML::Node#attribute_nodes` (`<unknown>`)

| Change | Delta |             % | CPU samples | Callee                             | Location                                                                                    |
| -----: | ----: | ------------: | ----------: | ---------------------------------- | ------------------------------------------------------------------------------------------- |
| -11.6% |    -5 | 84.3% → 88.4% |     43 → 38 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |

##### `ActionView::Helpers::TagHelper::TagBuilder#tag_options` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:235`)

| Change | Delta |              % | CPU samples | Callee                                                  | Location                                                                                     |
| -----: | ----: | -------------: | ----------: | ------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| -27.0% |   -10 | 100.0% → 90.0% |     37 → 27 | `Hash#each_pair`                                        | `<unknown>`                                                                                  |
| -66.7% |    -4 |   16.2% → 6.7% |       6 → 2 | `String#blank?`                                         | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/object/blank.rb:153` |
| -11.8% |    -2 |  45.9% → 50.0% |     17 → 15 | `ActionView::Helpers::TagHelper::TagBuilder#tag_option` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:295`          |

##### `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb:207`)

|  Change | Delta |             % | CPU samples | Callee                                                               | Location                                                                                    |
| ------: | ----: | ------------: | ----------: | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
|  -17.6% |    -3 | 63.0% → 70.0% |     17 → 14 | `Array#map`                                                          | `<internal:array>:237`                                                                      |
|  -40.0% |    -2 | 18.5% → 15.0% |       5 → 3 | `ActionView::Helpers::AssetTagHelper#send_preload_links_header`      | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb:673`   |
|  -11.1% |    -1 | 33.3% → 40.0% |       9 → 8 | `ActionView::Helpers::AssetUrlHelper#stylesheet_path`                | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_url_helper.rb:348`   |
| removed |    -1 |   3.7% → 0.0% |       1 → 0 | `Hash#extract!`                                                      | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/core_ext/hash/slice.rb:24` |
|     new |    +1 |   0.0% → 5.0% |       0 → 1 | `ActionView::Helpers::AssetTagHelper#apply_stylesheet_media_default` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb:28`    |

##### `ActionView::Helpers::TagHelper::TagBuilder#content_tag_string` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:226`)

|  Change | Delta |             % | CPU samples | Callee                                                   | Location                                                                                             |
| ------: | ----: | ------------: | ----------: | -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
|  -23.3% |    -7 | 65.2% → 57.5% |     30 → 23 | `ActionView::Helpers::TagHelper::TagBuilder#tag_options` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:235`                  |
| +150.0% |    +3 |  4.3% → 12.5% |       2 → 5 | `String#html_safe`                                       | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/string/output_safety.rb:241` |
|  -28.6% |    -2 | 15.2% → 12.5% |       7 → 5 | `String#present?`                                        | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/object/blank.rb:165`         |

##### `Nokogiri::HTML5::DocumentFragment#initialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:146`)

|  Change | Delta |             % | CPU samples | Callee                                                    | Location                                                                                               |
| ------: | ----: | ------------: | ----------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
|   +2.5% |    +4 | 83.2% → 88.1% |   159 → 163 | `Nokogiri::Gumbo.fragment`                                | `<unknown>`                                                                                            |
| removed |    -1 |   0.5% → 0.0% |       1 → 0 | `Hash#delete`                                             | `<unknown>`                                                                                            |
|  +50.0% |    +1 |   1.0% → 1.6% |       2 → 3 | `Nokogiri::HTML5::DocumentFragment#noscript_parsing_mode` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:173` |

##### `Rack::BodyProxy#close` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb:28`)

|  Change | Delta |             % | CPU samples | Callee                                     | Location                                                                                |
| ------: | ----: | ------------: | ----------: | ------------------------------------------ | --------------------------------------------------------------------------------------- |
|  -40.0% |    -4 | 58.8% → 54.5% |      10 → 6 | `ActionDispatch::Executor#call`            | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb:13` |
|  -16.7% |    -1 | 35.3% → 45.5% |       6 → 5 | `Rails::Rack::Logger#call_app`             | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:33`                     |
|  -16.7% |    -1 | 35.3% → 45.5% |       6 → 5 | `Rack::BodyProxy#close`                    | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb:28`                           |
| removed |    -1 |   5.9% → 0.0% |       1 → 0 | `ActionDispatch::Response::RackBody#close` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/response.rb:550`    |

##### `ActiveSupport::NumberHelper::NumberConverter#initialize` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb:127`)

|  Change | Delta |            % | CPU samples | Callee                | Location                                                                                   |
| ------: | ----: | -----------: | ----------: | --------------------- | ------------------------------------------------------------------------------------------ |
| removed |    -2 | 28.6% → 0.0% |       2 → 0 | `Hash#symbolize_keys` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/core_ext/hash/keys.rb:27` |

##### `I18n::Base#default_separator` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:100`)

|  Change | Delta |             % | CPU samples | Callee                           | Location                                                    |
| ------: | ----: | ------------: | ----------: | -------------------------------- | ----------------------------------------------------------- |
|  -60.0% |    -3 | 62.5% → 66.7% |       5 → 2 | `I18n::Config#default_separator` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/config.rb:109` |
| removed |    -1 |  12.5% → 0.0% |       1 → 0 | `I18n::Base#config`              | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:57`         |

##### `ActionView::Helpers::UrlHelper#link_to` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb:198`)

| Change | Delta |             % | CPU samples | Callee                                                              | Location                                                                            |
| -----: | ----: | ------------: | ----------: | ------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
|  +1.9% |    +1 | 86.9% → 96.4% |     53 → 54 | `ActionView::Helpers::TagHelper#content_tag`                        | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:516` |
| -50.0% |    -1 |   3.3% → 1.8% |       2 → 1 | `ActionView::Helpers::UrlHelper#convert_options_to_data_attributes` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb:707` |

##### `String#blank?` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/object/blank.rb:153`)

| Change | Delta |             % | CPU samples | Callee          | Location    |
| -----: | ----: | ------------: | ----------: | --------------- | ----------- |
| -33.3% |    -5 | 93.8% → 90.9% |     15 → 10 | `Regexp#match?` | `<unknown>` |

##### `Nokogiri::XML::Node#internal_subset` (`<unknown>`)

| Change | Delta |              % | CPU samples | Callee                             | Location                                                                                    |
| -----: | ----: | -------------: | ----------: | ---------------------------------- | ------------------------------------------------------------------------------------------- |
|  -3.3% |    -1 | 90.9% → 100.0% |     30 → 29 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |

##### `Enumerable#detect` (`<unknown>`)

| Change | Delta |             % | CPU samples | Callee                                                 | Location                                                              |
| -----: | ----: | ------------: | ----------: | ------------------------------------------------------ | --------------------------------------------------------------------- |
| +25.0% |    +2 | 50.0% → 83.3% |      8 → 10 | `Array#each`                                           | `<internal:array>:219`                                                |
|    new |    +2 |  0.0% → 16.7% |       0 → 2 | `I18n::Backend::Fallbacks#extract_non_symbol_default!` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:97` |

##### `Enumerable#each_with_object` (`<unknown>`)

| Change | Delta |             % | CPU samples | Callee                           | Location                                                                                |
| -----: | ----: | ------------: | ----------: | -------------------------------- | --------------------------------------------------------------------------------------- |
| -60.0% |    -3 | 41.7% → 22.2% |       5 → 2 | `Nokogiri::XML::Node#attributes` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:737` |
| -12.5% |    -1 | 66.7% → 77.8% |       8 → 7 | `Array#each`                     | `<internal:array>:219`                                                                  |

##### `Array#map!` (`<unknown>`)

|  Change | Delta |             % | CPU samples | Callee                                       | Location                                                                                   |
| ------: | ----: | ------------: | ----------: | -------------------------------------------- | ------------------------------------------------------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |       2 → 0 | `ActiveSupport::MessageEncryptor#join_parts` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/message_encryptor.rb:336` |

##### `Nokogiri::HTML5::Document#initialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document.rb:167`)

| Change | Delta |             % | CPU samples | Callee                               | Location                                                                                    |
| -----: | ----: | ------------: | ----------: | ------------------------------------ | ------------------------------------------------------------------------------------------- |
| -20.0% |    -1 | 45.5% → 57.1% |       5 → 4 | `Nokogiri::XML::Document#initialize` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:191` |

##### `ActionDispatch::Session::CookieStore#set_cookie` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/session/cookie_store.rb:116`)

| Change | Delta |             % | CPU samples | Callee                                            | Location                                                                                             |
| -----: | ----: | ------------: | ----------: | ------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| -10.7% |    -3 | 93.3% → 96.2% |     28 → 25 | `ActionDispatch::Cookies::AbstractCookieJar#[]=`  | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:525`              |
| -50.0% |    -1 |   6.7% → 3.8% |       2 → 1 | `ActionDispatch::Session::CookieStore#cookie_jar` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/session/cookie_store.rb:124` |

##### `ActiveSupport::ExecutionWrapper#complete!` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb:135`)

|  Change | Delta |              % | CPU samples | Callee                                         | Location                                                                                         |
| ------: | ----: | -------------: | ----------: | ---------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|  -33.3% |    -3 | 90.0% → 100.0% |       9 → 6 | `ActiveSupport::ExecutionWrapper#complete`     | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb:141`         |
| removed |    -1 |   10.0% → 0.0% |       1 → 0 | `ActiveSupport::IsolatedExecutionState.delete` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/isolated_execution_state.rb:46` |

##### `ActiveSupport::LogSubscriber#silenced?` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/log_subscriber.rb:142`)

| Change | Delta |              % | CPU samples | Callee                           | Location                                                                             |
| -----: | ----: | -------------: | ----------: | -------------------------------- | ------------------------------------------------------------------------------------ |
| -75.0% |    -3 | 80.0% → 100.0% |       4 → 1 | `block in <class:LogSubscriber>` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/log_subscriber.rb:88` |

##### `ActiveSupport::OrderedOptions#method_missing` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/ordered_options.rb:49`)

| Change | Delta |             % | CPU samples | Callee                             | Location                                                                              |
| -----: | ----: | ------------: | ----------: | ---------------------------------- | ------------------------------------------------------------------------------------- |
| -75.0% |    -3 | 57.1% → 33.3% |       4 → 1 | `Symbol#end_with?`                 | `<unknown>`                                                                           |
| -33.3% |    -1 | 42.9% → 66.7% |       3 → 2 | `ActiveSupport::OrderedOptions#[]` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/ordered_options.rb:41` |

##### `ActionDispatch::FileHandler#find_file` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:104`)

| Change | Delta |             % | CPU samples | Callee                                                | Location                                                                               |
| -----: | ----: | ------------: | ----------: | ----------------------------------------------------- | -------------------------------------------------------------------------------------- |
| -23.5% |    -4 |        100.0% |     17 → 13 | `ActionDispatch::FileHandler#each_candidate_filepath` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:162` |
| -33.3% |    -3 | 52.9% → 46.2% |       9 → 6 | `ActionDispatch::FileHandler#try_files`               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:112` |

##### `ActionDispatch::FileHandler#each_candidate_filepath` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:162`)

| Change | Delta |             % | CPU samples | Callee                                            | Location                                                                               |
| -----: | ----: | ------------: | ----------: | ------------------------------------------------- | -------------------------------------------------------------------------------------- |
| -75.0% |    -3 |  23.5% → 7.7% |       4 → 1 | `ActionController::Base.default_static_extension` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/caching.rb:35`        |
| -22.2% |    -2 | 52.9% → 53.8% |       9 → 7 | `ActionDispatch::FileHandler#find_file`           | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:104` |
| -50.0% |    -1 |  11.8% → 7.7% |       2 → 1 | `ActionDispatch::FileHandler#clean_path`          | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:185` |
|    new |    +1 |   0.0% → 7.7% |       0 → 1 | `Rack::Mime.mime_type`                            | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/mime.rb:18`                                |

##### `Nokogiri.jruby?` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/version/info.rb:216`)

| Change | Delta |             % | CPU samples | Callee                                      | Location                                     |
| -----: | ----: | ------------: | ----------: | ------------------------------------------- | -------------------------------------------- |
| -80.0% |    -4 | 83.3% → 50.0% |       5 → 1 | `Singleton::SingletonClassMethods#instance` | `/usr/local/lib/ruby/3.4.0/singleton.rb:126` |

##### `OpenSSL::HMAC.digest` (`/usr/local/lib/ruby/3.4.0/openssl/hmac.rb:35`)

| Change | Delta |      % | CPU samples | Callee      | Location    |
| -----: | ----: | -----: | ----------: | ----------- | ----------- |
| -40.0% |    -2 | 100.0% |       5 → 3 | `Class#new` | `<unknown>` |

##### `Kernel#tap` (`<internal:kernel>:89`)

|  Change | Delta |             % | CPU samples | Callee                                                       | Location                                                                                  |
| ------: | ----: | ------------: | ----------: | ------------------------------------------------------------ | ----------------------------------------------------------------------------------------- |
|  +28.6% |    +2 | 43.8% → 60.0% |       7 → 9 | `ActionDispatch::SSL#call`                                   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:88`        |
| removed |    -1 |   6.3% → 0.0% |       1 → 0 | `ActionDispatch::Cookies::AbstractCookieJar#cookie_metadata` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb:548` |

##### `Array#select` (`<internal:array>:262`)

|  Change | Delta |              % | CPU samples | Callee                                                      | Location                                                                           |
| ------: | ----: | -------------: | ----------: | ----------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| +100.0% |    +1 | 33.3% → 100.0% |       1 → 2 | `ActionView::FileSystemResolver#filter_and_sort_by_details` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template/resolver.rb:180` |

##### `OpenSSL::Cipher#random_iv` (`/usr/local/lib/ruby/3.4.0/openssl/cipher.rb:55`)

|  Change | Delta |              % | CPU samples | Callee                         | Location    |
| ------: | ----: | -------------: | ----------: | ------------------------------ | ----------- |
|  +50.0% |    +1 | 50.0% → 100.0% |       2 → 3 | `OpenSSL::Random.random_bytes` | `<unknown>` |
| removed |    -1 |   25.0% → 0.0% |       1 → 0 | `OpenSSL::Cipher#iv=`          | `<unknown>` |

##### `Random::Formatter#uuid` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb:170`)

|  Change | Delta |            % | CPU samples | Callee          | Location             |
| ------: | ----: | -----------: | ----------: | --------------- | -------------------- |
| removed |    -1 | 50.0% → 0.0% |       1 → 0 | `String#unpack` | `<internal:pack>:23` |

##### `MonitorMixin#new_cond` (`/usr/local/lib/ruby/3.4.0/monitor.rb:209`)

|  Change | Delta |             % | CPU samples | Callee      | Location    |
| ------: | ----: | ------------: | ----------: | ----------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |       1 → 0 | `Class#new` | `<unknown>` |

##### `Random::Formatter#random_bytes` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb:72`)

| Change | Delta |      % | CPU samples | Callee                            | Location                                                           |
| -----: | ----: | -----: | ----------: | --------------------------------- | ------------------------------------------------------------------ |
| -50.0% |    -1 | 100.0% |       2 → 1 | `SecureRandom.gen_random_urandom` | `/usr/local/bundle/gems/securerandom-0.4.1/lib/securerandom.rb:70` |
