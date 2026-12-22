# CPU sample profile diff

Collected 5,802 → 5,931 samples (+129 samples, +2.2%).

| Category          | Change | Delta |             % |   CPU samples |
| ----------------- | -----: | ----: | ------------: | ------------: |
| Native            | +14.0% |  +273 | 33.5% → 37.4% | 1,944 → 2,217 |
| Third-party       |  +1.6% |   +33 | 36.1% → 35.8% | 2,092 → 2,125 |
| Garbage collector | -16.7% |  -239 | 24.7% → 20.1% | 1,434 → 1,195 |
| Standard library  | +29.9% |   +32 |   1.8% → 2.3% |     107 → 139 |
| Unknown           |  +3.8% |    +5 |          2.3% |     132 → 137 |
| Ours              | +26.9% |   +25 |   1.6% → 2.0% |      93 → 118 |

Paths starting with `./` or `../` are relative to `/src/app/`.

The cost of recursive calls may be overcounted.

## Hottest functions

### Self CPU samples

#### Regressions

Functions with the largest increase in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % | CPU samples | Function                                                                                    | Location                                                                                                               |
| ------: | ----: | ------------: | ----------: | ------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
|  +69.1% |   +85 |   2.1% → 3.5% |   123 → 208 | `Nokogiri::XML::Node#html_standard_serialize`                                               | `<unknown>`                                                                                                            |
|   +8.4% |   +64 | 13.1% → 13.9% |   761 → 825 | `(sweeping)`                                                                                | `<unknown>`                                                                                                            |
|  +40.4% |   +46 |   2.0% → 2.7% |   114 → 160 | `Digest::Base#<<`                                                                           | `<unknown>`                                                                                                            |
|  +34.6% |   +37 |   1.8% → 2.4% |   107 → 144 | `Nokogiri::XML::Document#decorate`                                                          | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410`                            |
|  +20.9% |   +31 |   2.6% → 3.0% |   148 → 179 | `Nokogiri::HTML4::Document.new`                                                             | `<unknown>`                                                                                                            |
| +966.7% |   +29 |   0.1% → 0.5% |      3 → 32 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`                             | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb:17 → 15` |
| +117.6% |   +20 |   0.3% → 0.6% |     17 → 37 | `Kernel#lambda`                                                                             | `<unknown>`                                                                                                            |
|   +9.2% |   +20 |   3.8% → 4.0% |   218 → 238 | `Nokogiri::Gumbo.fragment`                                                                  | `<unknown>`                                                                                                            |
|  +94.4% |   +17 |   0.3% → 0.6% |     18 → 35 | `Rails::HTML::PermitScrubber#scrub_attributes`                                              | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:112`                                    |
| +133.3% |   +16 |   0.2% → 0.5% |     12 → 28 | `ActionView::OutputBuffer#safe_concat`                                                      | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb:56`                                                |
|   +8.3% |   +16 |   3.3% → 3.5% |   192 → 208 | `Module#extend_object`                                                                      | `<unknown>`                                                                                                            |
|  +37.8% |   +14 |   0.6% → 0.9% |     37 → 51 | `#<Class:0x0000ffff8b715008>#_app_views_statuses_index_html_erb___219685939549201912_3136`  | `./app/views/statuses/index.html.erb`                                                                                  |
|  +26.5% |   +13 |   0.8% → 1.0% |     49 → 62 | `Array#each`                                                                                | `<internal:array>:219`                                                                                                 |
|  +44.4% |   +12 |   0.5% → 0.7% |     27 → 39 | `Array#join`                                                                                | `<unknown>`                                                                                                            |
| +100.0% |   +12 |   0.2% → 0.4% |     12 → 24 | `Enumerable#detect`                                                                         | `<unknown>`                                                                                                            |
|  +23.9% |   +11 |   0.8% → 1.0% |     46 → 57 | `#<Class:0x0000ffff722f5478>#_app_views_statuses_index_html_erb___3348284371424984921_3136` | `./app/views/statuses/index.html.erb`                                                                                  |
|  +71.4% |   +10 |   0.2% → 0.4% |     14 → 24 | `I18n::Backend::Base#translate`                                                             | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb:28`                                                       |
|  +90.9% |   +10 |   0.2% → 0.4% |     11 → 21 | `Nokogiri::XML::Node#to_html`                                                               | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1444`                               |
|     new |   +10 |   0.0% → 0.2% |      0 → 10 | `String#start_with?`                                                                        | `<unknown>`                                                                                                            |
|  +12.5% |    +9 |   1.2% → 1.4% |     72 → 81 | `Nokogiri::XML::NodeSet#each`                                                               | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233`                            |

##### Native

|  Change | Delta |           % | CPU samples | Function                                      | Location    |
| ------: | ----: | ----------: | ----------: | --------------------------------------------- | ----------- |
|  +69.1% |   +85 | 2.1% → 3.5% |   123 → 208 | `Nokogiri::XML::Node#html_standard_serialize` | `<unknown>` |
|  +40.4% |   +46 | 2.0% → 2.7% |   114 → 160 | `Digest::Base#<<`                             | `<unknown>` |
|  +20.9% |   +31 | 2.6% → 3.0% |   148 → 179 | `Nokogiri::HTML4::Document.new`               | `<unknown>` |
| +117.6% |   +20 | 0.3% → 0.6% |     17 → 37 | `Kernel#lambda`                               | `<unknown>` |
|   +9.2% |   +20 | 3.8% → 4.0% |   218 → 238 | `Nokogiri::Gumbo.fragment`                    | `<unknown>` |
|   +8.3% |   +16 | 3.3% → 3.5% |   192 → 208 | `Module#extend_object`                        | `<unknown>` |
|  +44.4% |   +12 | 0.5% → 0.7% |     27 → 39 | `Array#join`                                  | `<unknown>` |
| +100.0% |   +12 | 0.2% → 0.4% |     12 → 24 | `Enumerable#detect`                           | `<unknown>` |
|     new |   +10 | 0.0% → 0.2% |      0 → 10 | `String#start_with?`                          | `<unknown>` |
| +266.7% |    +8 | 0.1% → 0.2% |      3 → 11 | `File.file?`                                  | `<unknown>` |
|  +47.1% |    +8 | 0.3% → 0.4% |     17 → 25 | `Nokogiri::XML::Attr#value=`                  | `<unknown>` |
| +175.0% |    +7 | 0.1% → 0.2% |      4 → 11 | `Hash#fetch`                                  | `<unknown>` |
|  +42.9% |    +6 | 0.2% → 0.3% |     14 → 20 | `Enumerable#inject`                           | `<unknown>` |
|  +35.3% |    +6 | 0.3% → 0.4% |     17 → 23 | `Hash#merge!`                                 | `<unknown>` |
|  +45.5% |    +5 | 0.2% → 0.3% |     11 → 16 | `Array#flatten`                               | `<unknown>` |
| +100.0% |    +5 | 0.1% → 0.2% |      5 → 10 | `Hash#initialize_copy`                        | `<unknown>` |
|   +6.4% |    +5 | 1.3% → 1.4% |     78 → 83 | `Nokogiri::XML::Node#children`                | `<unknown>` |
| +125.0% |    +5 | 0.1% → 0.2% |       4 → 9 | `Nokogiri::XML::NodeSet#length`               | `<unknown>` |
| +133.3% |    +4 |        0.1% |       3 → 7 | `Array#compact`                               | `<unknown>` |
|  +50.0% |    +4 | 0.1% → 0.2% |      8 → 12 | `Encoding#name`                               | `<unknown>` |

##### Third-party

|  Change | Delta |            % | CPU samples | Function                                                          | Location                                                                                                               |
| ------: | ----: | -----------: | ----------: | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
|  +34.6% |   +37 |  1.8% → 2.4% |   107 → 144 | `Nokogiri::XML::Document#decorate`                                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410`                            |
| +966.7% |   +29 |  0.1% → 0.5% |      3 → 32 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`   | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb:17 → 15` |
|  +94.4% |   +17 |  0.3% → 0.6% |     18 → 35 | `Rails::HTML::PermitScrubber#scrub_attributes`                    | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:112`                                    |
| +133.3% |   +16 |  0.2% → 0.5% |     12 → 28 | `ActionView::OutputBuffer#safe_concat`                            | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb:56`                                                |
|  +71.4% |   +10 |  0.2% → 0.4% |     14 → 24 | `I18n::Backend::Base#translate`                                   | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb:28`                                                       |
|  +90.9% |   +10 |  0.2% → 0.4% |     11 → 21 | `Nokogiri::XML::Node#to_html`                                     | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1444`                               |
|  +12.5% |    +9 |  1.2% → 1.4% |     72 → 81 | `Nokogiri::XML::NodeSet#each`                                     | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233`                            |
|  +81.8% |    +9 |  0.2% → 0.3% |     11 → 20 | `Rails::HTML::Concern::Scrubber::SafeList#scrub`                  | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:160`                                    |
| +800.0% |    +8 | <0.1% → 0.2% |       1 → 9 | `I18n::Config#default_separator`                                  | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/config.rb:109`                                                            |
| +266.7% |    +8 |  0.1% → 0.2% |      3 → 11 | `Loofah::HTML5::Scrub.scrub_css_attribute`                        | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:131`                                                   |
| +175.0% |    +7 |  0.1% → 0.2% |      4 → 11 | `Loofah::HTML5::Scrub.scrub_attribute_value`                      | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:110`                                                   |
|  +26.9% |    +7 |  0.4% → 0.6% |     26 → 33 | `Loofah::Scrubber#traverse_conditionally_bottom_up`               | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb:131`                                                      |
|     new |    +6 |  0.0% → 0.1% |       0 → 6 | `ActionView::Helpers::NumberHelper#delegate_number_helper_method` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb:130`                                 |
| +200.0% |    +6 |  0.1% → 0.2% |       3 → 9 | `ActionView::Template#render`                                     | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb:271`                                              |
| +150.0% |    +6 |  0.1% → 0.2% |      4 → 10 | `Nokogiri::XML::Node#xml?`                                        | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1272`                               |
|     new |    +5 |  0.0% → 0.1% |       0 → 5 | `ActionController::Base.default_static_extension`                 | `/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/caching.rb:35`                                        |
|  +62.5% |    +5 |  0.1% → 0.2% |      8 → 13 | `Loofah::HTML5::Scrub.scrub_uri_attribute`                        | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:285`                                                   |
| +166.7% |    +5 |         0.1% |       3 → 8 | `Nokogiri.jruby?`                                                 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/version/info.rb:216`                            |
| +200.0% |    +4 | <0.1% → 0.1% |       2 → 6 | `ActiveSupport::NumberHelper::NumberConverter#valid_bigdecimal`   | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb:178 → 181`            |
| +200.0% |    +4 | <0.1% → 0.1% |       2 → 6 | `ERB::Util.xml_name_escape`                                       | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/erb/util.rb:142`                               |

##### Garbage collector

| Change | Delta |             % | CPU samples | Function     | Location    |
| -----: | ----: | ------------: | ----------: | ------------ | ----------- |
|  +8.4% |   +64 | 13.1% → 13.9% |   761 → 825 | `(sweeping)` | `<unknown>` |

##### Standard library

|  Change | Delta |            % | CPU samples | Function                                    | Location                                            |
| ------: | ----: | -----------: | ----------: | ------------------------------------------- | --------------------------------------------------- |
|  +26.5% |   +13 |  0.8% → 1.0% |     49 → 62 | `Array#each`                                | `<internal:array>:219`                              |
|     new |    +5 |  0.0% → 0.1% |       0 → 5 | `Integer#times`                             | `<internal:numeric>:250`                            |
|  +16.7% |    +3 |  0.3% → 0.4% |     18 → 21 | `Set#include?`                              | `/usr/local/lib/ruby/3.4.0/set.rb:396`              |
|     new |    +2 | 0.0% → <0.1% |       0 → 2 | `Gem::Version#canonical_segments`           | `/usr/local/lib/ruby/3.4.0/rubygems/version.rb:409` |
| +100.0% |    +2 | <0.1% → 0.1% |       2 → 4 | `Kernel#Float`                              | `<internal:kernel>:193`                             |
|     new |    +2 | 0.0% → <0.1% |       0 → 2 | `OpenSSL::Cipher#random_iv`                 | `/usr/local/lib/ruby/3.4.0/openssl/cipher.rb:55`    |
|     new |    +2 | 0.0% → <0.1% |       0 → 2 | `Random::Formatter#random_bytes`            | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:72`  |
|  +50.0% |    +2 |         0.1% |       4 → 6 | `Singleton::SingletonClassMethods#instance` | `/usr/local/lib/ruby/3.4.0/singleton.rb:126`        |
|     new |    +1 | 0.0% → <0.1% |       0 → 1 | `#<Class:0x0000ffff8d116880>#__getobj__`    | `/usr/local/lib/ruby/3.4.0/delegate.rb:402`         |
| +100.0% |    +1 |        <0.1% |       1 → 2 | `Array#map`                                 | `<internal:array>:237`                              |
|     new |    +1 | 0.0% → <0.1% |       0 → 1 | `Dir.glob`                                  | `<internal:dir>:410`                                |
| +100.0% |    +1 |        <0.1% |       1 → 2 | `Gem::BUNDLED_GEMS.warning?`                | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb:132`     |
|  +16.7% |    +1 |         0.1% |       6 → 7 | `Gem::Version#<=>`                          | `/usr/local/lib/ruby/3.4.0/rubygems/version.rb:360` |
|     new |    +1 | 0.0% → <0.1% |       0 → 1 | `Hash#initialize`                           | `<internal:hash>:37`                                |
|  +33.3% |    +1 |         0.1% |       3 → 4 | `Kernel#tap`                                | `<internal:kernel>:89`                              |
| +100.0% |    +1 |        <0.1% |       1 → 2 | `MonitorMixin#mon_initialize`               | `/usr/local/lib/ruby/3.4.0/monitor.rb:229`          |
|     new |    +1 | 0.0% → <0.1% |       0 → 1 | `OpenSSL::HMAC.digest`                      | `/usr/local/lib/ruby/3.4.0/openssl/hmac.rb:35`      |
|     new |    +1 | 0.0% → <0.1% |       0 → 1 | `Random::Formatter#hex`                     | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:93`  |
| +100.0% |    +1 |        <0.1% |       1 → 2 | `Random::Formatter#uuid`                    | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:170` |
|     new |    +1 | 0.0% → <0.1% |       0 → 1 | `String#unpack`                             | `<internal:pack>:23`                                |

##### Unknown

| Change | Delta |    % | CPU samples | Function          | Location    |
| -----: | ----: | ---: | ----------: | ----------------- | ----------- |
|  +3.8% |    +5 | 2.3% |   132 → 137 | `(no call stack)` | `<unknown>` |

##### Ours

|  Change | Delta |            % | CPU samples | Function                                                                                    | Location                                     |
| ------: | ----: | -----------: | ----------: | ------------------------------------------------------------------------------------------- | -------------------------------------------- |
|  +37.8% |   +14 |  0.6% → 0.9% |     37 → 51 | `#<Class:0x0000ffff8b715008>#_app_views_statuses_index_html_erb___219685939549201912_3136`  | `./app/views/statuses/index.html.erb`        |
|  +23.9% |   +11 |  0.8% → 1.0% |     46 → 57 | `#<Class:0x0000ffff722f5478>#_app_views_statuses_index_html_erb___3348284371424984921_3136` | `./app/views/statuses/index.html.erb`        |
|     new |    +1 | 0.0% → <0.1% |       0 → 1 | `<top (required)>`                                                                          | `./profile.rb`                               |
| +100.0% |    +1 |        <0.1% |       1 → 2 | `StatusesController#index`                                                                  | `./app/controllers/statuses_controller.rb:4` |

#### Improvements

Functions with the largest decrease in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |            % | CPU samples | Function                                                                                                   | Location                                                                                                    |
| ------: | ----: | -----------: | ----------: | ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
|  -44.9% |  -302 | 11.6% → 6.2% |   672 → 370 | `(marking)`                                                                                                | `<unknown>`                                                                                                 |
|  -32.2% |   -19 |  1.0% → 0.7% |     59 → 40 | `Regexp#match?`                                                                                            | `<unknown>`                                                                                                 |
|  -48.0% |   -12 |  0.4% → 0.2% |     25 → 13 | `Rails::HTML::Sanitizer#properly_encode`                                                                   | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:32`                          |
|  -17.9% |   -12 |  1.2% → 0.9% |     67 → 55 | `String#gsub!`                                                                                             | `<unknown>`                                                                                                 |
|  -60.0% |   -12 |  0.3% → 0.1% |      20 → 8 | `String#initialize`                                                                                        | `<unknown>`                                                                                                 |
|  -25.0% |   -11 |  0.8% → 0.6% |     44 → 33 | `Hash#each`                                                                                                | `<unknown>`                                                                                                 |
|  -50.0% |    -9 |  0.3% → 0.2% |      18 → 9 | `ActionView::Helpers::TagHelper::TagBuilder#tag_options`                                                   | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:235`                         |
|  -21.1% |    -8 |  0.7% → 0.5% |     38 → 30 | `I18n::Backend::Fallbacks#translate`                                                                       | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`                                       |
|  -25.8% |    -8 |  0.5% → 0.4% |     31 → 23 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!`                                                   | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:299`                                        |
|  -28.6% |    -8 |  0.5% → 0.3% |     28 → 20 | `Nokogiri::XML::Node#attributes`                                                                           | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:737`                     |
|  -47.1% |    -8 |  0.3% → 0.2% |      17 → 9 | `Nokogiri::XML::Node#to_format`                                                                            | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1676`                    |
| removed |    -8 |  0.1% → 0.0% |       8 → 0 | `block in <class:RouteSet>`                                                                                | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:349`                      |
|  -87.5% |    -7 | 0.1% → <0.1% |       8 → 1 | `ActionController::Base#default_url_options`                                                               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/url_for.rb:100`                        |
|  -38.9% |    -7 |  0.3% → 0.2% |     18 → 11 | `ActionView::Helpers::TagHelper::TagBuilder#content_tag_string`                                            | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:226`                         |
|  -41.2% |    -7 |  0.3% → 0.2% |     17 → 10 | `ActionView::Helpers::TagHelper::TagBuilder#tag_option`                                                    | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:295`                         |
|  -70.0% |    -7 |  0.2% → 0.1% |      10 → 3 | `I18n::Base#normalize_key`                                                                                 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:470`                                                        |
|  -85.7% |    -6 | 0.1% → <0.1% |       7 → 1 | `ActiveSupport::NumberHelper::NumberConverter#format_options`                                              | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb:145 → 148` |
|  -19.4% |    -6 |  0.5% → 0.4% |     31 → 25 | `Nokogiri::XML::Document#decorators`                                                                       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:369`                 |
| removed |    -5 |  0.1% → 0.0% |       5 → 0 | `ActionDispatch::Http::Parameters#parameters`                                                              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/parameters.rb:52`                         |
|  -50.0% |    -5 |  0.2% → 0.1% |      10 → 5 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#parameterize_args` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:247`                      |

##### Native

|  Change | Delta |            % | CPU samples | Function                      | Location    |
| ------: | ----: | -----------: | ----------: | ----------------------------- | ----------- |
|  -32.2% |   -19 |  1.0% → 0.7% |     59 → 40 | `Regexp#match?`               | `<unknown>` |
|  -17.9% |   -12 |  1.2% → 0.9% |     67 → 55 | `String#gsub!`                | `<unknown>` |
|  -60.0% |   -12 |  0.3% → 0.1% |      20 → 8 | `String#initialize`           | `<unknown>` |
|  -25.0% |   -11 |  0.8% → 0.6% |     44 → 33 | `Hash#each`                   | `<unknown>` |
|  -45.5% |    -5 |  0.2% → 0.1% |      11 → 6 | `Enumerable#each_with_object` | `<unknown>` |
|  -62.5% |    -5 |         0.1% |       8 → 3 | `Integer#to_s`                | `<unknown>` |
|  -80.0% |    -4 | 0.1% → <0.1% |       5 → 1 | `Hash#has_key?`               | `<unknown>` |
|  -40.0% |    -4 |  0.2% → 0.1% |      10 → 6 | `OpenSSL::Cipher#initialize`  | `<unknown>` |
|  -50.0% |    -4 |         0.1% |       8 → 4 | `String#match?`               | `<unknown>` |
|  -40.0% |    -4 |  0.2% → 0.1% |      10 → 6 | `StringIO.new`                | `<unknown>` |
|   -6.5% |    -3 |  0.8% → 0.7% |     46 → 43 | `Class#new`                   | `<unknown>` |
| removed |    -3 |  0.1% → 0.0% |       3 → 0 | `Digest::Instance#hexdigest`  | `<unknown>` |
|   -9.7% |    -3 |         0.5% |     31 → 28 | `Hash#merge`                  | `<unknown>` |
|   -9.7% |    -3 |         0.5% |     31 → 28 | `Kernel#dup`                  | `<unknown>` |
|  -18.8% |    -3 |  0.3% → 0.2% |     16 → 13 | `Kernel#initialize_dup`       | `<unknown>` |
|  -27.3% |    -3 |  0.2% → 0.1% |      11 → 8 | `StringIO#write`              | `<unknown>` |
|  -40.0% |    -2 |         0.1% |       5 → 3 | `Encoding.find`               | `<unknown>` |
|  -22.2% |    -2 |  0.2% → 0.1% |       9 → 7 | `Fiber.[]`                    | `<unknown>` |
|  -66.7% |    -2 | 0.1% → <0.1% |       3 → 1 | `Hash#[]`                     | `<unknown>` |
|  -50.0% |    -2 | 0.1% → <0.1% |       4 → 2 | `IO::generic_writable#<<`     | `<unknown>` |

##### Third-party

|  Change | Delta |            % | CPU samples | Function                                                                                                   | Location                                                                                                    |
| ------: | ----: | -----------: | ----------: | ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
|  -48.0% |   -12 |  0.4% → 0.2% |     25 → 13 | `Rails::HTML::Sanitizer#properly_encode`                                                                   | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:32`                          |
|  -50.0% |    -9 |  0.3% → 0.2% |      18 → 9 | `ActionView::Helpers::TagHelper::TagBuilder#tag_options`                                                   | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:235`                         |
|  -21.1% |    -8 |  0.7% → 0.5% |     38 → 30 | `I18n::Backend::Fallbacks#translate`                                                                       | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`                                       |
|  -25.8% |    -8 |  0.5% → 0.4% |     31 → 23 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!`                                                   | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:299`                                        |
|  -28.6% |    -8 |  0.5% → 0.3% |     28 → 20 | `Nokogiri::XML::Node#attributes`                                                                           | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:737`                     |
|  -47.1% |    -8 |  0.3% → 0.2% |      17 → 9 | `Nokogiri::XML::Node#to_format`                                                                            | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1676`                    |
| removed |    -8 |  0.1% → 0.0% |       8 → 0 | `block in <class:RouteSet>`                                                                                | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:349`                      |
|  -87.5% |    -7 | 0.1% → <0.1% |       8 → 1 | `ActionController::Base#default_url_options`                                                               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/url_for.rb:100`                        |
|  -38.9% |    -7 |  0.3% → 0.2% |     18 → 11 | `ActionView::Helpers::TagHelper::TagBuilder#content_tag_string`                                            | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:226`                         |
|  -41.2% |    -7 |  0.3% → 0.2% |     17 → 10 | `ActionView::Helpers::TagHelper::TagBuilder#tag_option`                                                    | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:295`                         |
|  -70.0% |    -7 |  0.2% → 0.1% |      10 → 3 | `I18n::Base#normalize_key`                                                                                 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:470`                                                        |
|  -85.7% |    -6 | 0.1% → <0.1% |       7 → 1 | `ActiveSupport::NumberHelper::NumberConverter#format_options`                                              | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb:145 → 148` |
|  -19.4% |    -6 |  0.5% → 0.4% |     31 → 25 | `Nokogiri::XML::Document#decorators`                                                                       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:369`                 |
| removed |    -5 |  0.1% → 0.0% |       5 → 0 | `ActionDispatch::Http::Parameters#parameters`                                                              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/parameters.rb:52`                         |
|  -50.0% |    -5 |  0.2% → 0.1% |      10 → 5 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#parameterize_args` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:247`                      |
|  -50.0% |    -5 |  0.2% → 0.1% |      10 → 5 | `ActiveSupport::CoreExt::ERBUtil#html_escape`                                                              | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/erb/util.rb:10`                     |
|  -62.5% |    -5 |         0.1% |       8 → 3 | `ActiveSupport::NumberHelper::NumberConverter#options`                                                     | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb:141 → 144` |
|  -83.3% |    -5 | 0.1% → <0.1% |       6 → 1 | `I18n::Utils.except`                                                                                       | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/utils.rb:7`                                                    |
|  -23.8% |    -5 |  0.4% → 0.3% |     21 → 16 | `Loofah::ScrubBehavior.resolve_scrubber`                                                                   | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:59`                                            |
| removed |    -5 |  0.1% → 0.0% |       5 → 0 | `Rails::HTML::Concern::Scrubber::SafeList#allowed_attributes`                                              | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:183`                         |

##### Garbage collector

|  Change | Delta |            % | CPU samples | Function              | Location    |
| ------: | ----: | -----------: | ----------: | --------------------- | ----------- |
|  -44.9% |  -302 | 11.6% → 6.2% |   672 → 370 | `(marking)`           | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |       1 → 0 | `(garbage collector)` | `<unknown>` |

##### Standard library

|  Change | Delta |            % | CPU samples | Function                                    | Location                                            |
| ------: | ----: | -----------: | ----------: | ------------------------------------------- | --------------------------------------------------- |
|  -50.0% |    -2 | 0.1% → <0.1% |       4 → 2 | `Array#select`                              | `<internal:array>:262`                              |
| removed |    -2 | <0.1% → 0.0% |       2 → 0 | `Delegator#!`                               | `/usr/local/lib/ruby/3.4.0/delegate.rb:180`         |
| removed |    -2 | <0.1% → 0.0% |       2 → 0 | `Random::Formatter#urlsafe_base64`          | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:146` |
|  -33.3% |    -1 | 0.1% → <0.1% |       3 → 2 | `Gem::Version.new`                          | `/usr/local/lib/ruby/3.4.0/rubygems/version.rb:203` |
| removed |    -1 | <0.1% → 0.0% |       1 → 0 | `Integer#to_i`                              | `<internal:numeric>:267`                            |
| removed |    -1 | <0.1% → 0.0% |       1 → 0 | `MonitorMixin#initialize`                   | `/usr/local/lib/ruby/3.4.0/monitor.rb:222`          |
| removed |    -1 | <0.1% → 0.0% |       1 → 0 | `MonitorMixin#mon_synchronize`              | `/usr/local/lib/ruby/3.4.0/monitor.rb:200`          |
| removed |    -1 | <0.1% → 0.0% |       1 → 0 | `MonitorMixin#new_cond`                     | `/usr/local/lib/ruby/3.4.0/monitor.rb:209`          |
|  -50.0% |    -1 |        <0.1% |       2 → 1 | `MonitorMixin::ConditionVariable#broadcast` | `/usr/local/lib/ruby/3.4.0/monitor.rb:139`          |
| removed |    -1 | <0.1% → 0.0% |       1 → 0 | `Symbol#to_sym`                             | `<internal:symbol>:37`                              |

##### Ours

| Change | Delta |    % | CPU samples | Function                                                                                         | Location                                   |
| -----: | ----: | ---: | ----------: | ------------------------------------------------------------------------------------------------ | ------------------------------------------ |
| -20.0% |    -1 | 0.1% |       5 → 4 | `#<Class:0x0000ffff722f5478>#_app_views_layouts_application_html_erb___2549950913700509291_3960` | `./app/views/layouts/application.html.erb` |
| -25.0% |    -1 | 0.1% |       4 → 3 | `#<Class:0x0000ffff8b715008>#_app_views_layouts_application_html_erb__613115042144648168_3960`   | `./app/views/layouts/application.html.erb` |

#### Lines

Lines with the largest change in contribution to each function's self samples.

##### `Nokogiri::XML::Document#decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410`)

|  Change | Delta |           % | CPU samples | Location                                                                                    |
| ------: | ----: | ----------: | ----------: | ------------------------------------------------------------------------------------------- |
| +250.0% |    +5 | 1.9% → 4.9% |       2 → 7 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:411` |
|  +20.0% |    +1 | 4.7% → 4.2% |       5 → 6 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:413` |
| removed |    -1 | 0.9% → 0.0% |       1 → 0 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:416` |

##### `Rails::HTML::PermitScrubber#scrub_attributes` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:112`)

|  Change | Delta |           % | CPU samples | Location                                                                            |
| ------: | ----: | ----------: | ----------: | ----------------------------------------------------------------------------------- |
| removed |    -1 | 5.6% → 0.0% |       1 → 0 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:114` |

##### `ActionView::OutputBuffer#safe_concat` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb:56`)

| Change | Delta |           % | CPU samples | Location                                                                |
| -----: | ----: | ----------: | ----------: | ----------------------------------------------------------------------- |
|    new |    +2 | 0.0% → 7.1% |       0 → 2 | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb:57` |

##### `Array#each` (`<internal:array>:219`)

|  Change | Delta |           % | CPU samples | Location               |
| ------: | ----: | ----------: | ----------: | ---------------------- |
| removed |    -2 | 4.1% → 0.0% |       2 → 0 | `<internal:array>:228` |

##### `I18n::Backend::Base#translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb:28`)

|  Change | Delta |           % | CPU samples | Location                                                         |
| ------: | ----: | ----------: | ----------: | ---------------------------------------------------------------- |
|     new |    +1 | 0.0% → 4.2% |       0 → 1 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb:33` |
| removed |    -1 | 7.1% → 0.0% |       1 → 0 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb:43` |

##### `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233`)

| Change | Delta |           % | CPU samples | Location                                                                                    |
| -----: | ----: | ----------: | ----------: | ------------------------------------------------------------------------------------------- |
| -40.0% |    -2 | 6.9% → 3.7% |       5 → 3 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:234` |

##### `Loofah::HTML5::Scrub.scrub_attribute_value` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:110`)

| Change | Delta |           % | CPU samples | Location                                                             |
| -----: | ----: | ----------: | ----------: | -------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 9.1% |       0 → 1 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:122` |

##### `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb:130`)

| Change | Delta |            % | CPU samples | Location                                                                               |
| -----: | ----: | -----------: | ----------: | -------------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 16.7% |       0 → 1 | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb:135` |

##### `Nokogiri::XML::Node#xml?` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1272`)

| Change | Delta |             % | CPU samples | Location                                                                                 |
| -----: | ----: | ------------: | ----------: | ---------------------------------------------------------------------------------------- |
| -50.0% |    -1 | 50.0% → 10.0% |       2 → 1 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1273` |

##### `ActionController::Base.default_static_extension` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/caching.rb:35`)

| Change | Delta |            % | CPU samples | Location                                                                        |
| -----: | ----: | -----------: | ----------: | ------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 20.0% |       0 → 1 | `/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/caching.rb:35` |

##### `Gem::Version#canonical_segments` (`/usr/local/lib/ruby/3.4.0/rubygems/version.rb:409`)

| Change | Delta |             % | CPU samples | Location                                            |
| -----: | ----: | ------------: | ----------: | --------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |       0 → 2 | `/usr/local/lib/ruby/3.4.0/rubygems/version.rb:410` |

##### `OpenSSL::Cipher#random_iv` (`/usr/local/lib/ruby/3.4.0/openssl/cipher.rb:55`)

| Change | Delta |            % | CPU samples | Location                                         |
| -----: | ----: | -----------: | ----------: | ------------------------------------------------ |
|    new |    +1 | 0.0% → 50.0% |       0 → 1 | `/usr/local/lib/ruby/3.4.0/openssl/cipher.rb:56` |

##### `Singleton::SingletonClassMethods#instance` (`/usr/local/lib/ruby/3.4.0/singleton.rb:126`)

| Change | Delta |            % | CPU samples | Location                                     |
| -----: | ----: | -----------: | ----------: | -------------------------------------------- |
|    new |    +1 | 0.0% → 16.7% |       0 → 1 | `/usr/local/lib/ruby/3.4.0/singleton.rb:127` |

##### `Dir.glob` (`<internal:dir>:410`)

| Change | Delta |             % | CPU samples | Location             |
| -----: | ----: | ------------: | ----------: | -------------------- |
|    new |    +1 | 0.0% → 100.0% |       0 → 1 | `<internal:dir>:412` |

##### `Kernel#tap` (`<internal:kernel>:89`)

|  Change | Delta |            % | CPU samples | Location               |
| ------: | ----: | -----------: | ----------: | ---------------------- |
| removed |    -1 | 33.3% → 0.0% |       1 → 0 | `<internal:kernel>:91` |

##### `Random::Formatter#uuid` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb:170`)

| Change | Delta |            % | CPU samples | Location                                            |
| -----: | ----: | -----------: | ----------: | --------------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |       0 → 1 | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:171` |

##### `<top (required)>` (`./profile.rb`)

| Change | Delta |             % | CPU samples | Location          |
| -----: | ----: | ------------: | ----------: | ----------------- |
|    new |    +1 | 0.0% → 100.0% |       0 → 1 | `./profile.rb:13` |

##### `StatusesController#index` (`./app/controllers/statuses_controller.rb:4`)

| Change | Delta |            % | CPU samples | Location                                     |
| -----: | ----: | -----------: | ----------: | -------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |       0 → 1 | `./app/controllers/statuses_controller.rb:5` |

##### `Rails::HTML::Sanitizer#properly_encode` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:32`)

|  Change | Delta |           % | CPU samples | Location                                                                           |
| ------: | ----: | ----------: | ----------: | ---------------------------------------------------------------------------------- |
| removed |    -1 | 4.0% → 0.0% |       1 → 0 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:33` |

##### `ActionView::Helpers::TagHelper::TagBuilder#tag_options` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:235`)

|  Change | Delta |           % | CPU samples | Location                                                                              |
| ------: | ----: | ----------: | ----------: | ------------------------------------------------------------------------------------- |
| removed |    -1 | 5.6% → 0.0% |       1 → 0 | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/tag_helper.rb:239` |

##### `I18n::Backend::Fallbacks#translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`)

|  Change | Delta |           % | CPU samples | Location                                                              |
| ------: | ----: | ----------: | ----------: | --------------------------------------------------------------------- |
| removed |    -2 | 5.3% → 0.0% |       2 → 0 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:57` |
| removed |    -1 | 2.6% → 0.0% |       1 → 0 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:54` |

##### `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:299`)

|  Change | Delta |           % | CPU samples | Location                                                             |
| ------: | ----: | ----------: | ----------: | -------------------------------------------------------------------- |
|     new |    +1 | 0.0% → 4.3% |       0 → 1 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:300` |
| removed |    -1 | 3.2% → 0.0% |       1 → 0 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:302` |
| removed |    -1 | 3.2% → 0.0% |       1 → 0 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:303` |

##### `Nokogiri::XML::Node#attributes` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:737`)

| Change | Delta |           % | CPU samples | Location                                                                                |
| -----: | ----: | ----------: | ----------: | --------------------------------------------------------------------------------------- |
| -50.0% |    -1 | 7.1% → 5.0% |       2 → 1 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:738` |
|    new |    +1 | 0.0% → 5.0% |       0 → 1 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:739` |

##### `block in <class:RouteSet>` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:349`)

|  Change | Delta |            % | CPU samples | Location                                                                                 |
| ------: | ----: | -----------: | ----------: | ---------------------------------------------------------------------------------------- |
| removed |    -5 | 62.5% → 0.0% |       5 → 0 | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb:349` |

##### `I18n::Base#normalize_key` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:470`)

| Change | Delta |            % | CPU samples | Location                                             |
| -----: | ----: | -----------: | ----------: | ---------------------------------------------------- |
|    new |    +1 | 0.0% → 33.3% |       0 → 1 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:471` |

##### `ActionDispatch::Http::Parameters#parameters` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/parameters.rb:52`)

|  Change | Delta |            % | CPU samples | Location                                                                              |
| ------: | ----: | -----------: | ----------: | ------------------------------------------------------------------------------------- |
| removed |    -1 | 20.0% → 0.0% |       1 → 0 | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/parameters.rb:53` |

##### `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#parameterize_args` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:247`)

|  Change | Delta |            % | CPU samples | Location                                                                                 |
| ------: | ----: | -----------: | ----------: | ---------------------------------------------------------------------------------------- |
| removed |    -1 | 10.0% → 0.0% |       1 → 0 | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb:249` |

##### `Array#select` (`<internal:array>:262`)

|  Change | Delta |            % | CPU samples | Location               |
| ------: | ----: | -----------: | ----------: | ---------------------- |
| removed |    -1 | 25.0% → 0.0% |       1 → 0 | `<internal:array>:271` |

##### `Random::Formatter#urlsafe_base64` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb:146`)

|  Change | Delta |            % | CPU samples | Location                                            |
| ------: | ----: | -----------: | ----------: | --------------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |       1 → 0 | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:148` |

##### `Integer#to_i` (`<internal:numeric>:267`)

|  Change | Delta |             % | CPU samples | Location                 |
| ------: | ----: | ------------: | ----------: | ------------------------ |
| removed |    -1 | 100.0% → 0.0% |       1 → 0 | `<internal:numeric>:268` |

##### `MonitorMixin#mon_synchronize` (`/usr/local/lib/ruby/3.4.0/monitor.rb:200`)

|  Change | Delta |             % | CPU samples | Location                                   |
| ------: | ----: | ------------: | ----------: | ------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |       1 → 0 | `/usr/local/lib/ruby/3.4.0/monitor.rb:201` |

##### `MonitorMixin::ConditionVariable#broadcast` (`/usr/local/lib/ruby/3.4.0/monitor.rb:139`)

|  Change | Delta |            % | CPU samples | Location                                   |
| ------: | ----: | -----------: | ----------: | ------------------------------------------ |
| removed |    -1 | 50.0% → 0.0% |       1 → 0 | `/usr/local/lib/ruby/3.4.0/monitor.rb:140` |
| removed |    -1 | 50.0% → 0.0% |       1 → 0 | `/usr/local/lib/ruby/3.4.0/monitor.rb:141` |

##### `Symbol#to_sym` (`<internal:symbol>:37`)

|  Change | Delta |             % | CPU samples | Location               |
| ------: | ----: | ------------: | ----------: | ---------------------- |
| removed |    -1 | 100.0% → 0.0% |       1 → 0 | `<internal:symbol>:38` |

##### `#<Class:0x0000ffff722f5478>#_app_views_layouts_application_html_erb___2549950913700509291_3960` (`./app/views/layouts/application.html.erb`)

|  Change | Delta |            % | CPU samples | Location                                     |
| ------: | ----: | -----------: | ----------: | -------------------------------------------- |
| removed |    -1 | 20.0% → 0.0% |       1 → 0 | `./app/views/layouts/application.html.erb:1` |

### Total CPU samples

#### Regressions

Functions with the largest increase in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

| Change | Delta |             % |   CPU samples | Function                                     | Location                                                                                        |
| -----: | ----: | ------------: | ------------: | -------------------------------------------- | ----------------------------------------------------------------------------------------------- |
|  +8.8% |  +382 | 74.8% → 79.6% | 4,341 → 4,723 | `<main>`                                     | `./stackprof.rb`                                                                                |
|  +8.8% |  +382 | 74.8% → 79.6% | 4,341 → 4,723 | `<top (required)>`                           | `./profile.rb`                                                                                  |
|  +8.8% |  +382 | 74.8% → 79.6% | 4,341 → 4,723 | `Kernel#load`                                | `<unknown>`                                                                                     |
|  +8.8% |  +382 | 74.8% → 79.6% | 4,341 → 4,723 | `StackProf.run`                              | `<unknown>`                                                                                     |
|  +8.8% |  +382 | 74.8% → 79.6% | 4,341 → 4,723 | `block in <main>`                            | `./stackprof.rb:17`                                                                             |
|  +8.7% |  +376 | 74.4% → 79.1% | 4,317 → 4,693 | `Rails::Engine#call`                         | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb:532`                                 |
|  +8.6% |  +371 | 74.2% → 78.9% | 4,307 → 4,678 | `ActionDispatch::SSL#call`                   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:88`              |
|  +8.6% |  +370 | 74.3% → 78.9% | 4,309 → 4,679 | `ActionDispatch::AssumeSSL#call`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb:18`       |
|  +8.6% |  +367 | 74.0% → 78.5% | 4,291 → 4,658 | `Rack::Sendfile#call`                        | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`                                    |
|  +8.5% |  +366 | 73.9% → 78.5% | 4,288 → 4,654 | `ActionDispatch::Static#call`                | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:26`           |
|  +8.5% |  +356 | 72.5% → 76.9% | 4,205 → 4,561 | `ActionDispatch::ShowExceptions#call`        | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb:31`  |
|  +8.5% |  +355 | 72.3% → 76.7% | 4,197 → 4,552 | `ActionDispatch::Cookies#call`               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:706`         |
|  +8.4% |  +354 | 72.5% → 76.9% | 4,204 → 4,558 | `ActionDispatch::DebugExceptions#call`       | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb:30` |
|  +8.3% |  +354 | 73.6% → 78.0% | 4,270 → 4,624 | `ActionDispatch::Executor#call`              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb:13`         |
|  +8.4% |  +353 | 72.4% → 76.8% | 4,202 → 4,555 | `ActionDispatch::Callbacks#call`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb:28`        |
|  +8.7% |  +350 | 69.4% → 73.8% | 4,025 → 4,375 | `Array#each`                                 | `<internal:array>:219`                                                                          |
|  +8.4% |  +350 | 71.8% → 76.2% | 4,168 → 4,518 | `Rack::Session::Abstract::Persisted#call`    | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267`                 |
| +10.0% |  +349 | 60.0% → 64.6% | 3,483 → 3,832 | `ActionView::Template#render`                | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb:271`                       |
|  +8.4% |  +349 | 71.8% → 76.1% | 4,167 → 4,516 | `Rack::Session::Abstract::Persisted#context` | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:271`                 |
|  +8.2% |  +348 | 73.0% → 77.2% | 4,233 → 4,581 | `Rails::Rack::Logger#call_app`               | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:33`                             |

##### Native

|  Change | Delta |             % |   CPU samples | Function                                      | Location    |
| ------: | ----: | ------------: | ------------: | --------------------------------------------- | ----------- |
|   +8.8% |  +382 | 74.8% → 79.6% | 4,341 → 4,723 | `Kernel#load`                                 | `<unknown>` |
|   +8.8% |  +382 | 74.8% → 79.6% | 4,341 → 4,723 | `StackProf.run`                               | `<unknown>` |
|  +10.0% |  +345 | 59.7% → 64.3% | 3,466 → 3,811 | `Kernel#public_send`                          | `<unknown>` |
|  +20.5% |  +219 | 18.4% → 21.7% | 1,066 → 1,285 | `Integer#upto`                                | `<unknown>` |
|  +69.1% |   +85 |   2.1% → 3.5% |     123 → 208 | `Nokogiri::XML::Node#html_standard_serialize` | `<unknown>` |
|  +40.4% |   +46 |   2.0% → 2.7% |     114 → 160 | `Digest::Base#<<`                             | `<unknown>` |
|   +9.0% |   +35 |   6.7% → 7.2% |     390 → 425 | `Hash#each`                                   | `<unknown>` |
|  +13.4% |   +34 |   4.4% → 4.8% |     253 → 287 | `Kernel#catch`                                | `<unknown>` |
|  +13.8% |   +27 |   3.4% → 3.8% |     196 → 223 | `Nokogiri::HTML4::Document.new`               | `<unknown>` |
|   +9.2% |   +25 |   4.7% → 5.0% |     273 → 298 | `Nokogiri::XML::Node#children`                | `<unknown>` |
|   +8.6% |   +23 |   4.6% → 4.9% |     269 → 292 | `Nokogiri::Gumbo.fragment`                    | `<unknown>` |
| +125.0% |   +20 |   0.3% → 0.6% |       16 → 36 | `Enumerable#detect`                           | `<unknown>` |
| +117.6% |   +20 |   0.3% → 0.6% |       17 → 37 | `Kernel#lambda`                               | `<unknown>` |
|   +8.3% |   +16 |   3.3% → 3.5% |     192 → 208 | `Module#extend_object`                        | `<unknown>` |
|  +19.0% |   +16 |   1.4% → 1.7% |      84 → 100 | `Nokogiri::XML::DocumentFragment.native_new`  | `<unknown>` |
|  +35.0% |   +14 |   0.7% → 0.9% |       40 → 54 | `BasicObject#instance_exec`                   | `<unknown>` |
|   +6.5% |   +14 |   3.7% → 3.8% |     214 → 228 | `Kernel#extend`                               | `<unknown>` |
|  +39.3% |   +11 |   0.5% → 0.7% |       28 → 39 | `Array#join`                                  | `<unknown>` |
|     new |   +10 |   0.0% → 0.2% |        0 → 10 | `String#start_with?`                          | `<unknown>` |
|  +30.8% |    +8 |   0.4% → 0.6% |       26 → 34 | `Enumerable#inject`                           | `<unknown>` |

##### Third-party

| Change | Delta |             % |   CPU samples | Function                                          | Location                                                                                        |
| -----: | ----: | ------------: | ------------: | ------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
|  +8.7% |  +376 | 74.4% → 79.1% | 4,317 → 4,693 | `Rails::Engine#call`                              | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb:532`                                 |
|  +8.6% |  +371 | 74.2% → 78.9% | 4,307 → 4,678 | `ActionDispatch::SSL#call`                        | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:88`              |
|  +8.6% |  +370 | 74.3% → 78.9% | 4,309 → 4,679 | `ActionDispatch::AssumeSSL#call`                  | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb:18`       |
|  +8.6% |  +367 | 74.0% → 78.5% | 4,291 → 4,658 | `Rack::Sendfile#call`                             | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`                                    |
|  +8.5% |  +366 | 73.9% → 78.5% | 4,288 → 4,654 | `ActionDispatch::Static#call`                     | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:26`           |
|  +8.5% |  +356 | 72.5% → 76.9% | 4,205 → 4,561 | `ActionDispatch::ShowExceptions#call`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb:31`  |
|  +8.5% |  +355 | 72.3% → 76.7% | 4,197 → 4,552 | `ActionDispatch::Cookies#call`                    | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:706`         |
|  +8.4% |  +354 | 72.5% → 76.9% | 4,204 → 4,558 | `ActionDispatch::DebugExceptions#call`            | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb:30` |
|  +8.3% |  +354 | 73.6% → 78.0% | 4,270 → 4,624 | `ActionDispatch::Executor#call`                   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb:13`         |
|  +8.4% |  +353 | 72.4% → 76.8% | 4,202 → 4,555 | `ActionDispatch::Callbacks#call`                  | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb:28`        |
|  +8.4% |  +350 | 71.8% → 76.2% | 4,168 → 4,518 | `Rack::Session::Abstract::Persisted#call`         | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267`                 |
| +10.0% |  +349 | 60.0% → 64.6% | 3,483 → 3,832 | `ActionView::Template#render`                     | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb:271`                       |
|  +8.4% |  +349 | 71.8% → 76.1% | 4,167 → 4,516 | `Rack::Session::Abstract::Persisted#context`      | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:271`                 |
|  +8.2% |  +348 | 73.0% → 77.2% | 4,233 → 4,581 | `Rails::Rack::Logger#call_app`                    | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:33`                             |
| +10.0% |  +347 | 59.7% → 64.3% | 3,466 → 3,813 | `ActionView::Base#_run`                           | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb:264`                           |
|  +8.1% |  +346 | 73.2% → 77.5% | 4,248 → 4,594 | `Rack::Runtime#call`                              | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`                                      |
|  +9.9% |  +345 | 60.0% → 64.5% | 3,483 → 3,828 | `ActionView::Template#instrument_render_template` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb:588 → 589`                 |
|  +8.1% |  +344 | 73.2% → 77.4% | 4,246 → 4,590 | `ActionDispatch::RequestId#call`                  | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:31`       |
|  +8.5% |  +344 | 69.8% → 74.1% | 4,051 → 4,395 | `Rack::ETag#call`                                 | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb:28`                                         |
|  +8.1% |  +344 | 73.2% → 77.4% | 4,247 → 4,591 | `Rack::MethodOverride#call`                       | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19`                              |

##### Garbage collector

| Change | Delta |             % | CPU samples | Function     | Location    |
| -----: | ----: | ------------: | ----------: | ------------ | ----------- |
|  +8.4% |   +64 | 13.1% → 13.9% |   761 → 825 | `(sweeping)` | `<unknown>` |

##### Standard library

|  Change | Delta |             % |   CPU samples | Function                                    | Location                                            |
| ------: | ----: | ------------: | ------------: | ------------------------------------------- | --------------------------------------------------- |
|   +8.7% |  +350 | 69.4% → 73.8% | 4,025 → 4,375 | `Array#each`                                | `<internal:array>:219`                              |
|  +29.2% |    +7 |   0.4% → 0.5% |       24 → 31 | `Kernel#tap`                                | `<internal:kernel>:89`                              |
|  +23.3% |    +7 |   0.5% → 0.6% |       30 → 37 | `block (2 levels) in replace_require`       | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb:73`      |
|  +83.3% |    +5 |   0.1% → 0.2% |        6 → 11 | `block (3 levels) in <class:Digest>`        | `/usr/local/lib/ruby/3.4.0/openssl/digest.rb:31`    |
|  +50.0% |    +3 |   0.1% → 0.2% |         6 → 9 | `Gem::Version#<=>`                          | `/usr/local/lib/ruby/3.4.0/rubygems/version.rb:360` |
| +150.0% |    +3 |  <0.1% → 0.1% |         2 → 5 | `OpenSSL::Cipher#random_iv`                 | `/usr/local/lib/ruby/3.4.0/openssl/cipher.rb:55`    |
| +150.0% |    +3 |  <0.1% → 0.1% |         2 → 5 | `Random::Formatter#uuid`                    | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:170` |
|  +16.7% |    +3 |   0.3% → 0.4% |       18 → 21 | `Set#include?`                              | `/usr/local/lib/ruby/3.4.0/set.rb:396`              |
| +100.0% |    +2 |  <0.1% → 0.1% |         2 → 4 | `Gem::BUNDLED_GEMS.warning?`                | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb:132`     |
|     new |    +2 |  0.0% → <0.1% |         0 → 2 | `Gem::Version#canonical_segments`           | `/usr/local/lib/ruby/3.4.0/rubygems/version.rb:409` |
| +100.0% |    +2 |  <0.1% → 0.1% |         2 → 4 | `Kernel#Float`                              | `<internal:kernel>:193`                             |
| +200.0% |    +2 |  <0.1% → 0.1% |         1 → 3 | `MonitorMixin#mon_initialize`               | `/usr/local/lib/ruby/3.4.0/monitor.rb:229`          |
| +100.0% |    +2 |  <0.1% → 0.1% |         2 → 4 | `OpenSSL::PKCS5.pbkdf2_hmac`                | `/usr/local/lib/ruby/3.4.0/openssl/pkcs5.rb:13`     |
|  +50.0% |    +2 |          0.1% |         4 → 6 | `Singleton::SingletonClassMethods#instance` | `/usr/local/lib/ruby/3.4.0/singleton.rb:126`        |
|     new |    +1 |  0.0% → <0.1% |         0 → 1 | `#<Class:0x0000ffff8d116880>#__getobj__`    | `/usr/local/lib/ruby/3.4.0/delegate.rb:402`         |
|     new |    +1 |  0.0% → <0.1% |         0 → 1 | `Dir.glob`                                  | `<internal:dir>:410`                                |
|     new |    +1 |  0.0% → <0.1% |         0 → 1 | `Hash#initialize`                           | `<internal:hash>:37`                                |
|  +12.5% |    +1 |   0.1% → 0.2% |         8 → 9 | `Integer#times`                             | `<internal:numeric>:250`                            |
|  +50.0% |    +1 |  <0.1% → 0.1% |         2 → 3 | `MonitorMixin#initialize`                   | `/usr/local/lib/ruby/3.4.0/monitor.rb:222`          |
| +100.0% |    +1 |         <0.1% |         1 → 2 | `Random::Formatter#hex`                     | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:93`  |

##### Unknown

| Change | Delta |    % | CPU samples | Function          | Location    |
| -----: | ----: | ---: | ----------: | ----------------- | ----------- |
|  +3.8% |    +5 | 2.3% |   132 → 137 | `(no call stack)` | `<unknown>` |

##### Ours

| Change | Delta |             % |   CPU samples | Function                                                                                         | Location                                     |
| -----: | ----: | ------------: | ------------: | ------------------------------------------------------------------------------------------------ | -------------------------------------------- |
|  +8.8% |  +382 | 74.8% → 79.6% | 4,341 → 4,723 | `<main>`                                                                                         | `./stackprof.rb`                             |
|  +8.8% |  +382 | 74.8% → 79.6% | 4,341 → 4,723 | `<top (required)>`                                                                               | `./profile.rb`                               |
|  +8.8% |  +382 | 74.8% → 79.6% | 4,341 → 4,723 | `block in <main>`                                                                                | `./stackprof.rb:17`                          |
| +10.5% |  +175 | 28.6% → 30.9% | 1,660 → 1,835 | `#<Class:0x0000ffff722f5478>#_app_views_statuses_index_html_erb___3348284371424984921_3136`      | `./app/views/statuses/index.html.erb`        |
|  +9.8% |  +158 | 27.8% → 29.9% | 1,613 → 1,771 | `#<Class:0x0000ffff8b715008>#_app_views_statuses_index_html_erb___219685939549201912_3136`       | `./app/views/statuses/index.html.erb`        |
|  +8.3% |    +8 |   1.7% → 1.8% |      96 → 104 | `#<Class:0x0000ffff8b715008>#_app_views_layouts_application_html_erb__613115042144648168_3960`   | `./app/views/layouts/application.html.erb`   |
|  +4.1% |    +4 |          1.7% |      97 → 101 | `#<Class:0x0000ffff722f5478>#_app_views_layouts_application_html_erb___2549950913700509291_3960` | `./app/views/layouts/application.html.erb`   |
| +50.0% |    +1 |  <0.1% → 0.1% |         2 → 3 | `StatusesController#index`                                                                       | `./app/controllers/statuses_controller.rb:4` |

#### Improvements

Functions with the largest decrease in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

| Change | Delta |             % |   CPU samples | Function                                                                                                  | Location                                                                                             |
| -----: | ----: | ------------: | ------------: | --------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| -44.9% |  -302 |  11.6% → 6.2% |     672 → 370 | `(marking)`                                                                                               | `<unknown>`                                                                                          |
| -16.6% |  -237 | 24.7% → 20.1% | 1,432 → 1,195 | `(garbage collector)`                                                                                     | `<unknown>`                                                                                          |
| -34.0% |   -50 |   2.5% → 1.6% |      147 → 97 | `ActionView::Helpers::UrlHelper#link_to`                                                                  | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb:198`                  |
| -36.6% |   -48 |   2.3% → 1.4% |      131 → 83 | `ActionView::Helpers::TagHelper#content_tag`                                                              | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:516`                  |
| -42.5% |   -48 |   1.9% → 1.1% |      113 → 65 | `ActionView::Helpers::TagHelper::TagBuilder#content_tag_string`                                           | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:226`                  |
| -41.1% |   -30 |   1.3% → 0.7% |       73 → 43 | `ActionView::Helpers::TagHelper::TagBuilder#tag_options`                                                  | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:235`                  |
| -41.7% |   -30 |   1.2% → 0.7% |       72 → 42 | `Hash#each_pair`                                                                                          | `<unknown>`                                                                                          |
| -32.2% |   -19 |   1.0% → 0.7% |       59 → 40 | `Regexp#match?`                                                                                           | `<unknown>`                                                                                          |
| -28.3% |   -17 |   1.0% → 0.7% |       60 → 43 | `String.new`                                                                                              | `<unknown>`                                                                                          |
| -34.9% |   -15 |   0.7% → 0.5% |       43 → 28 | `ActionView::Helpers::TagHelper::TagBuilder#tag_option`                                                   | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:295`                  |
| -57.7% |   -15 |   0.4% → 0.2% |       26 → 11 | `ActiveSupport::SafeBuffer#initialize`                                                                    | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/string/output_safety.rb:70`  |
| -30.6% |   -15 |   0.8% → 0.6% |       49 → 34 | `String#html_safe`                                                                                        | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/string/output_safety.rb:241` |
| -50.0% |   -13 |   0.4% → 0.2% |       26 → 13 | `String#blank?`                                                                                           | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/object/blank.rb:153`         |
| -19.1% |   -13 |   1.2% → 0.9% |       68 → 55 | `String#gsub!`                                                                                            | `<unknown>`                                                                                          |
| -21.8% |   -12 |   0.9% → 0.7% |       55 → 43 | `ActionDispatch::Http::FilterParameters#filtered_parameters`                                              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/filter_parameters.rb:35`           |
| -66.7% |   -12 |   0.3% → 0.1% |        18 → 6 | `ActiveSupport::Notifications::Instrumenter#build_handle`                                                 | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb:78`     |
| -60.0% |   -12 |   0.3% → 0.1% |        20 → 8 | `String#initialize`                                                                                       | `<unknown>`                                                                                          |
|  -5.3% |   -11 |   3.6% → 3.3% |     208 → 197 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#call`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:212`               |
| -10.1% |   -11 |   1.9% → 1.7% |      109 → 98 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#optimized_helper` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:235`               |
|  -5.2% |   -11 |   3.7% → 3.4% |     212 → 201 | `block in define_url_helper`                                                                              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:334`               |

##### Native

|  Change | Delta |            % | CPU samples | Function                      | Location    |
| ------: | ----: | -----------: | ----------: | ----------------------------- | ----------- |
|  -41.7% |   -30 |  1.2% → 0.7% |     72 → 42 | `Hash#each_pair`              | `<unknown>` |
|  -32.2% |   -19 |  1.0% → 0.7% |     59 → 40 | `Regexp#match?`               | `<unknown>` |
|  -28.3% |   -17 |  1.0% → 0.7% |     60 → 43 | `String.new`                  | `<unknown>` |
|  -19.1% |   -13 |  1.2% → 0.9% |     68 → 55 | `String#gsub!`                | `<unknown>` |
|  -60.0% |   -12 |  0.3% → 0.1% |      20 → 8 | `String#initialize`           | `<unknown>` |
|   -6.9% |    -8 |  2.0% → 1.8% |   116 → 108 | `Hash#fetch`                  | `<unknown>` |
|  -18.5% |    -5 |  0.5% → 0.4% |     27 → 22 | `Enumerable#each_with_object` | `<unknown>` |
|  -71.4% |    -5 | 0.1% → <0.1% |       7 → 2 | `Hash#[]`                     | `<unknown>` |
|  -33.3% |    -5 |  0.3% → 0.2% |     15 → 10 | `IO::generic_writable#<<`     | `<unknown>` |
|  -62.5% |    -5 |         0.1% |       8 → 3 | `Integer#to_s`                | `<unknown>` |
|  -25.0% |    -4 |  0.3% → 0.2% |     16 → 12 | `Array#any?`                  | `<unknown>` |
|  -66.7% |    -4 | 0.1% → <0.1% |       6 → 2 | `Comparable#<`                | `<unknown>` |
|  -80.0% |    -4 | 0.1% → <0.1% |       5 → 1 | `Hash#has_key?`               | `<unknown>` |
|  -40.0% |    -4 |  0.2% → 0.1% |      10 → 6 | `OpenSSL::Cipher#initialize`  | `<unknown>` |
|  -50.0% |    -4 |         0.1% |       8 → 4 | `String#match?`               | `<unknown>` |
| removed |    -3 |  0.1% → 0.0% |       3 → 0 | `Array#reject`                | `<unknown>` |
| removed |    -3 |  0.1% → 0.0% |       3 → 0 | `Digest::Instance#hexdigest`  | `<unknown>` |
|   -9.7% |    -3 |         0.5% |     31 → 28 | `Hash#merge`                  | `<unknown>` |
|  -27.3% |    -3 |  0.2% → 0.1% |      11 → 8 | `StringIO#write`              | `<unknown>` |
|  -15.0% |    -3 |         0.3% |     20 → 17 | `StringIO.new`                | `<unknown>` |

##### Third-party

| Change | Delta |           % | CPU samples | Function                                                                                                             | Location                                                                                             |
| -----: | ----: | ----------: | ----------: | -------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| -34.0% |   -50 | 2.5% → 1.6% |    147 → 97 | `ActionView::Helpers::UrlHelper#link_to`                                                                             | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb:198`                  |
| -36.6% |   -48 | 2.3% → 1.4% |    131 → 83 | `ActionView::Helpers::TagHelper#content_tag`                                                                         | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:516`                  |
| -42.5% |   -48 | 1.9% → 1.1% |    113 → 65 | `ActionView::Helpers::TagHelper::TagBuilder#content_tag_string`                                                      | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:226`                  |
| -41.1% |   -30 | 1.3% → 0.7% |     73 → 43 | `ActionView::Helpers::TagHelper::TagBuilder#tag_options`                                                             | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:235`                  |
| -34.9% |   -15 | 0.7% → 0.5% |     43 → 28 | `ActionView::Helpers::TagHelper::TagBuilder#tag_option`                                                              | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:295`                  |
| -57.7% |   -15 | 0.4% → 0.2% |     26 → 11 | `ActiveSupport::SafeBuffer#initialize`                                                                               | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/string/output_safety.rb:70`  |
| -30.6% |   -15 | 0.8% → 0.6% |     49 → 34 | `String#html_safe`                                                                                                   | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/string/output_safety.rb:241` |
| -50.0% |   -13 | 0.4% → 0.2% |     26 → 13 | `String#blank?`                                                                                                      | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/object/blank.rb:153`         |
| -21.8% |   -12 | 0.9% → 0.7% |     55 → 43 | `ActionDispatch::Http::FilterParameters#filtered_parameters`                                                         | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/filter_parameters.rb:35`           |
| -66.7% |   -12 | 0.3% → 0.1% |      18 → 6 | `ActiveSupport::Notifications::Instrumenter#build_handle`                                                            | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb:78`     |
|  -5.3% |   -11 | 3.6% → 3.3% |   208 → 197 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#call`                        | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:212`               |
| -10.1% |   -11 | 1.9% → 1.7% |    109 → 98 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#optimized_helper`            | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:235`               |
|  -5.2% |   -11 | 3.7% → 3.4% |   212 → 201 | `block in define_url_helper`                                                                                         | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:334`               |
| -22.7% |   -10 | 0.8% → 0.6% |     44 → 34 | `ActionDispatch::Http::Parameters#parameters`                                                                        | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/parameters.rb:52`                  |
| -58.8% |   -10 | 0.3% → 0.1% |      17 → 7 | `ActionDispatch::Http::Parameters#parse_formatted_parameters`                                                        | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/parameters.rb:89`                  |
| -40.0% |   -10 | 0.4% → 0.3% |     25 → 15 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#optimize_routes_generation?` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:243`               |
| -40.0% |   -10 | 0.4% → 0.3% |     25 → 15 | `ActionView::RoutingUrlFor#optimize_routes_generation?`                                                              | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/routing_url_for.rb:134`                     |
| -62.5% |   -10 | 0.3% → 0.1% |      16 → 6 | `ActiveSupport::Notifications::Fanout#build_handle`                                                                  | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/fanout.rb:286`          |
| -40.9% |    -9 | 0.4% → 0.2% |     22 → 13 | `ActionDispatch::Request#POST`                                                                                       | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/request.rb:413`                    |
| -21.4% |    -9 | 0.7% → 0.6% |     42 → 33 | `Nokogiri::XML::Node#attributes`                                                                                     | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:737`              |

##### Garbage collector

| Change | Delta |             % |   CPU samples | Function              | Location    |
| -----: | ----: | ------------: | ------------: | --------------------- | ----------- |
| -44.9% |  -302 |  11.6% → 6.2% |     672 → 370 | `(marking)`           | `<unknown>` |
| -16.6% |  -237 | 24.7% → 20.1% | 1,432 → 1,195 | `(garbage collector)` | `<unknown>` |

##### Standard library

|  Change | Delta |            % | CPU samples | Function                                    | Location                                            |
| ------: | ----: | -----------: | ----------: | ------------------------------------------- | --------------------------------------------------- |
|  -12.5% |    -2 |  0.3% → 0.2% |     16 → 14 | `MonitorMixin#mon_synchronize`              | `/usr/local/lib/ruby/3.4.0/monitor.rb:200`          |
|  -50.0% |    -2 | 0.1% → <0.1% |       4 → 2 | `Random::Formatter#urlsafe_base64`          | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:146` |
|  -20.0% |    -1 |         0.1% |       5 → 4 | `Array#select`                              | `<internal:array>:262`                              |
|  -50.0% |    -1 |        <0.1% |       2 → 1 | `Delegator#!`                               | `/usr/local/lib/ruby/3.4.0/delegate.rb:180`         |
|  -33.3% |    -1 | 0.1% → <0.1% |       3 → 2 | `Gem::Version.new`                          | `/usr/local/lib/ruby/3.4.0/rubygems/version.rb:203` |
| removed |    -1 | <0.1% → 0.0% |       1 → 0 | `Integer#to_i`                              | `<internal:numeric>:267`                            |
|  -50.0% |    -1 |        <0.1% |       2 → 1 | `MonitorMixin#new_cond`                     | `/usr/local/lib/ruby/3.4.0/monitor.rb:209`          |
|  -50.0% |    -1 |        <0.1% |       2 → 1 | `MonitorMixin::ConditionVariable#broadcast` | `/usr/local/lib/ruby/3.4.0/monitor.rb:139`          |
|   -5.9% |    -1 |         0.3% |     17 → 16 | `OpenSSL::HMAC.digest`                      | `/usr/local/lib/ruby/3.4.0/openssl/hmac.rb:35`      |
| removed |    -1 | <0.1% → 0.0% |       1 → 0 | `Set#each`                                  | `/usr/local/lib/ruby/3.4.0/set.rb:502`              |
| removed |    -1 | <0.1% → 0.0% |       1 → 0 | `Symbol#to_sym`                             | `<internal:symbol>:37`                              |

#### Callers

Callers with the largest change in contribution to each function's total samples. Inlining can make caller attribution imprecise.

##### `<top (required)>` (`./profile.rb`)

| Change | Delta |      % |   CPU samples | Caller        | Location    |
| -----: | ----: | -----: | ------------: | ------------- | ----------- |
|  +8.8% |  +382 | 100.0% | 4,341 → 4,723 | `Kernel#load` | `<unknown>` |

##### `Kernel#load` (`<unknown>`)

| Change | Delta |      % |   CPU samples | Caller            | Location            |
| -----: | ----: | -----: | ------------: | ----------------- | ------------------- |
|  +8.8% |  +382 | 100.0% | 4,341 → 4,723 | `block in <main>` | `./stackprof.rb:17` |

##### `StackProf.run` (`<unknown>`)

| Change | Delta |      % |   CPU samples | Caller   | Location         |
| -----: | ----: | -----: | ------------: | -------- | ---------------- |
|  +8.8% |  +382 | 100.0% | 4,341 → 4,723 | `<main>` | `./stackprof.rb` |

##### `block in <main>` (`./stackprof.rb:17`)

| Change | Delta |      % |   CPU samples | Caller          | Location    |
| -----: | ----: | -----: | ------------: | --------------- | ----------- |
|  +8.8% |  +382 | 100.0% | 4,341 → 4,723 | `StackProf.run` | `<unknown>` |

##### `Rails::Engine#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb:532`)

| Change | Delta |      % |   CPU samples | Caller             | Location       |
| -----: | ----: | -----: | ------------: | ------------------ | -------------- |
|  +8.7% |  +376 | 100.0% | 4,317 → 4,693 | `<top (required)>` | `./profile.rb` |

##### `ActionDispatch::SSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:88`)

| Change | Delta |           % |   CPU samples | Caller                           | Location                                                                                  |
| -----: | ----: | ----------: | ------------: | -------------------------------- | ----------------------------------------------------------------------------------------- |
|  +8.6% |  +371 |      100.0% | 4,307 → 4,678 | `ActionDispatch::AssumeSSL#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb:18` |
| +38.5% |    +5 | 0.3% → 0.4% |       13 → 18 | `Kernel#tap`                     | `<internal:kernel>:89`                                                                    |

##### `ActionDispatch::AssumeSSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb:18`)

| Change | Delta |      % |   CPU samples | Caller               | Location                                                        |
| -----: | ----: | -----: | ------------: | -------------------- | --------------------------------------------------------------- |
|  +8.6% |  +370 | 100.0% | 4,309 → 4,679 | `Rails::Engine#call` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb:532` |

##### `Rack::Sendfile#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`)

| Change | Delta |      % |   CPU samples | Caller                     | Location                                                                           |
| -----: | ----: | -----: | ------------: | -------------------------- | ---------------------------------------------------------------------------------- |
|  +8.6% |  +367 | 100.0% | 4,291 → 4,658 | `ActionDispatch::SSL#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:88` |

##### `ActionDispatch::Static#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:26`)

| Change | Delta |      % |   CPU samples | Caller                | Location                                                     |
| -----: | ----: | -----: | ------------: | --------------------- | ------------------------------------------------------------ |
|  +8.5% |  +366 | 100.0% | 4,288 → 4,654 | `Rack::Sendfile#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130` |

##### `ActionDispatch::ShowExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb:31`)

| Change | Delta |      % |   CPU samples | Caller                         | Location                                                            |
| -----: | ----: | -----: | ------------: | ------------------------------ | ------------------------------------------------------------------- |
|  +8.5% |  +356 | 100.0% | 4,205 → 4,561 | `Rails::Rack::Logger#call_app` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:33` |

##### `ActionDispatch::Cookies#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:706`)

| Change | Delta |      % |   CPU samples | Caller                           | Location                                                                                 |
| -----: | ----: | -----: | ------------: | -------------------------------- | ---------------------------------------------------------------------------------------- |
|  +8.5% |  +355 | 100.0% | 4,197 → 4,552 | `ActionDispatch::Callbacks#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb:28` |

##### `ActionDispatch::DebugExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb:30`)

| Change | Delta |      % |   CPU samples | Caller                                | Location                                                                                       |
| -----: | ----: | -----: | ------------: | ------------------------------------- | ---------------------------------------------------------------------------------------------- |
|  +8.4% |  +354 | 100.0% | 4,204 → 4,558 | `ActionDispatch::ShowExceptions#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb:31` |

##### `ActionDispatch::Executor#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb:13`)

| Change | Delta |     % |   CPU samples | Caller                        | Location                                                                              |
| -----: | ----: | ----: | ------------: | ----------------------------- | ------------------------------------------------------------------------------------- |
|  +8.3% |  +352 | 99.7% | 4,258 → 4,610 | `ActionDispatch::Static#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:26` |
| +16.7% |    +2 |  0.3% |       12 → 14 | `Rack::BodyProxy#close`       | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb:28`                         |

##### `ActionDispatch::Callbacks#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb:28`)

| Change | Delta |      % |   CPU samples | Caller                                 | Location                                                                                        |
| -----: | ----: | -----: | ------------: | -------------------------------------- | ----------------------------------------------------------------------------------------------- |
|  +8.4% |  +353 | 100.0% | 4,202 → 4,555 | `ActionDispatch::DebugExceptions#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb:30` |

##### `Array#each` (`<internal:array>:219`)

| Change | Delta |             % |   CPU samples | Caller                                                                                      | Location                                                                            |
| -----: | ----: | ------------: | ------------: | ------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
|  +7.6% |  +295 | 96.6% → 95.7% | 3,890 → 4,185 | `ActionDispatch::Journey::Router#recognize`                                                 | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb:43`  |
| +10.4% |  +173 | 41.5% → 42.1% | 1,670 → 1,843 | `#<Class:0x0000ffff722f5478>#_app_views_statuses_index_html_erb___3348284371424984921_3136` | `./app/views/statuses/index.html.erb`                                               |
| +10.1% |  +163 | 39.9% → 40.5% | 1,607 → 1,770 | `#<Class:0x0000ffff8b715008>#_app_views_statuses_index_html_erb___219685939549201912_3136`  | `./app/views/statuses/index.html.erb`                                               |
| +41.2% |   +47 |   2.8% → 3.7% |     114 → 161 | `Rack::ETag#digest_body`                                                                    | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb:61`                             |
| +16.0% |   +43 |   6.7% → 7.1% |     269 → 312 | `Rails::HTML::PermitScrubber#scrub_attributes`                                              | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:112` |

##### `Rack::Session::Abstract::Persisted#call` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267`)

| Change | Delta |      % |   CPU samples | Caller                         | Location                                                                                |
| -----: | ----: | -----: | ------------: | ------------------------------ | --------------------------------------------------------------------------------------- |
|  +8.4% |  +350 | 100.0% | 4,168 → 4,518 | `ActionDispatch::Cookies#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:706` |

##### `ActionView::Template#render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb:271`)

| Change | Delta |             % |   CPU samples | Caller                                            | Location                                                                                   |
| -----: | ----: | ------------: | ------------: | ------------------------------------------------- | ------------------------------------------------------------------------------------------ |
|  +9.9% |  +346 | 99.9% → 99.8% | 3,479 → 3,825 | `ActiveSupport::Notifications.instrument`         | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb:208`       |
| +10.2% |  +335 | 94.1% → 94.3% | 3,277 → 3,612 | `ActionView::TemplateRenderer#render_template`    | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb:58` |
|  +6.8% |   +14 |   5.9% → 5.7% |     206 → 220 | `ActionView::TemplateRenderer#render_with_layout` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb:71` |

##### `Rack::Session::Abstract::Persisted#context` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:271`)

| Change | Delta |      % |   CPU samples | Caller                                    | Location                                                                        |
| -----: | ----: | -----: | ------------: | ----------------------------------------- | ------------------------------------------------------------------------------- |
|  +8.4% |  +349 | 100.0% | 4,167 → 4,516 | `Rack::Session::Abstract::Persisted#call` | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267` |

##### `Rails::Rack::Logger#call_app` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:33`)

| Change | Delta |             % |   CPU samples | Caller                     | Location                                                            |
| -----: | ----: | ------------: | ------------: | -------------------------- | ------------------------------------------------------------------- |
|  +8.2% |  +345 | 99.8% → 99.7% | 4,224 → 4,569 | `Rails::Rack::Logger#call` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:20` |
| +33.3% |    +3 |   0.2% → 0.3% |        9 → 12 | `Rack::BodyProxy#close`    | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb:28`       |

##### `Kernel#public_send` (`<unknown>`)

| Change | Delta |             % |   CPU samples | Caller                                                            | Location                                                                               |
| -----: | ----: | ------------: | ------------: | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| +10.0% |  +345 |        100.0% | 3,466 → 3,811 | `ActionView::Base#_run`                                           | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb:264`                  |
|  +6.3% |   +35 | 16.0% → 15.4% |     553 → 588 | `ActionView::Helpers::NumberHelper#delegate_number_helper_method` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb:130` |

##### `Integer#upto` (`<unknown>`)

| Change | Delta |               % |   CPU samples | Caller                        | Location                                                                                    |
| -----: | ----: | --------------: | ------------: | ----------------------------- | ------------------------------------------------------------------------------------------- |
| +20.8% |  +243 | 109.7% → 109.9% | 1,169 → 1,412 | `Nokogiri::XML::NodeSet#each` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233` |

##### `Nokogiri::XML::Node#html_standard_serialize` (`<unknown>`)

| Change | Delta |      % | CPU samples | Caller                           | Location                                                                                 |
| -----: | ----: | -----: | ----------: | -------------------------------- | ---------------------------------------------------------------------------------------- |
| +69.1% |   +85 | 100.0% |   123 → 208 | `Nokogiri::HTML5::Node#write_to` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:39` |

##### `Digest::Base#<<` (`<unknown>`)

| Change | Delta |      % | CPU samples | Caller                   | Location                                                |
| -----: | ----: | -----: | ----------: | ------------------------ | ------------------------------------------------------- |
| +40.4% |   +46 | 100.0% |   114 → 160 | `Rack::ETag#digest_body` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb:61` |

##### `Hash#each` (`<unknown>`)

|  Change | Delta |             % | CPU samples | Caller                                            | Location                                                                                      |
| ------: | ----: | ------------: | ----------: | ------------------------------------------------- | --------------------------------------------------------------------------------------------- |
|   +9.7% |   +35 | 92.3% → 92.9% |   360 → 395 | `Nokogiri::XML::Document#decorate`                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410`   |
|  +26.3% |    +5 |   4.9% → 5.6% |     19 → 24 | `ActionDispatch::Cookies::CookieJar#write`        | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:429`       |
| removed |    -5 |   1.3% → 0.0% |       5 → 0 | `ActiveSupport::Notifications::Fanout#groups_for` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/fanout.rb:196` |
|  -25.0% |    -1 |   1.0% → 0.7% |       4 → 3 | `ActiveSupport::ParameterFilter#call`             | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/parameter_filter.rb:125`       |
|     new |    +1 |   0.0% → 0.2% |       0 → 1 | `Rack::Response#initialize`                       | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/response.rb:54`                                   |

##### `Kernel#catch` (`<unknown>`)

| Change | Delta |             % | CPU samples | Caller                                                            | Location                                                                         |
| -----: | ----: | ------------: | ----------: | ----------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| +12.8% |   +31 | 96.0% → 95.5% |   243 → 274 | `I18n::Base#translate_key`                                        | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:422`                             |
| +30.0% |    +3 |   4.0% → 4.5% |     10 → 13 | `ActiveSupport::Callbacks::CallbackChain::DefaultTerminator#call` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb:666` |
|  +2.1% |    +3 | 57.7% → 51.9% |   146 → 149 | `I18n::Backend::Fallbacks#translate`                              | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`            |
| +12.5% |    +1 |   3.2% → 3.1% |       8 → 9 | `I18n::Backend::Fallbacks#resolve_entry`                          | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:75`            |

##### `Nokogiri::HTML4::Document.new` (`<unknown>`)

| Change | Delta |      % | CPU samples | Caller                                             | Location                                                          |
| -----: | ----: | -----: | ----------: | -------------------------------------------------- | ----------------------------------------------------------------- |
| +13.8% |   +27 | 100.0% |   196 → 223 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:171` |

##### `Nokogiri::XML::Node#children` (`<unknown>`)

| Change | Delta |             % | CPU samples | Caller                                              | Location                                                                                             |
| -----: | ----: | ------------: | ----------: | --------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| +33.0% |   +38 | 42.1% → 51.3% |   115 → 153 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb:131`                                    |
|  +8.3% |    +4 | 17.6% → 17.4% |     48 → 52 | `Nokogiri::XML::DocumentFragment#to_html`           | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb:138` |

##### `Nokogiri::Gumbo.fragment` (`<unknown>`)

| Change | Delta |      % | CPU samples | Caller                                         | Location                                                                                               |
| -----: | ----: | -----: | ----------: | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
|  +8.6% |   +23 | 100.0% |   269 → 292 | `Nokogiri::HTML5::DocumentFragment#initialize` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:146` |

##### `Enumerable#detect` (`<unknown>`)

|  Change | Delta |             % | CPU samples | Caller                                                 | Location                                                              |
| ------: | ----: | ------------: | ----------: | ------------------------------------------------------ | --------------------------------------------------------------------- |
| +125.0% |   +20 |        100.0% |     16 → 36 | `I18n::Backend::Fallbacks#extract_non_symbol_default!` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:97` |
| +266.7% |    +8 | 18.8% → 30.6% |      3 → 11 | `Array#each`                                           | `<internal:array>:219`                                                |

##### `Kernel#lambda` (`<unknown>`)

|  Change | Delta |      % | CPU samples | Caller                           | Location                                                                                 |
| ------: | ----: | -----: | ----------: | -------------------------------- | ---------------------------------------------------------------------------------------- |
| +117.6% |   +20 | 100.0% |     17 → 37 | `Nokogiri::HTML5::Node#write_to` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:39` |

##### `Module#extend_object` (`<unknown>`)

| Change | Delta |      % | CPU samples | Caller          | Location    |
| -----: | ----: | -----: | ----------: | --------------- | ----------- |
|  +8.3% |   +16 | 100.0% |   192 → 208 | `Kernel#extend` | `<unknown>` |

##### `Nokogiri::XML::DocumentFragment.native_new` (`<unknown>`)

| Change | Delta |      % | CPU samples | Caller                                | Location                                                                                            |
| -----: | ----: | -----: | ----------: | ------------------------------------- | --------------------------------------------------------------------------------------------------- |
| +19.0% |   +16 | 100.0% |    84 → 100 | `Nokogiri::XML::DocumentFragment.new` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb:42` |

##### `BasicObject#instance_exec` (`<unknown>`)

| Change | Delta |      % | CPU samples | Caller                                                              | Location                                                                         |
| -----: | ----: | -----: | ----------: | ------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| +35.0% |   +14 | 100.0% |     40 → 54 | `ActiveSupport::Callbacks::CallTemplate::InstanceExec0#make_lambda` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb:405` |

##### `Kernel#extend` (`<unknown>`)

| Change | Delta |      % | CPU samples | Caller                             | Location                                                                                    |
| -----: | ----: | -----: | ----------: | ---------------------------------- | ------------------------------------------------------------------------------------------- |
|  +6.5% |   +14 | 100.0% |   214 → 228 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |

##### `Array#join` (`<unknown>`)

|  Change | Delta |             % | CPU samples | Caller                                                          | Location                                                                                                          |
| ------: | ----: | ------------: | ----------: | --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
|     new |   +10 |  0.0% → 25.6% |      0 → 10 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb:15` |
| +175.0% |    +7 | 14.3% → 28.2% |      4 → 11 | `Nokogiri::XML::NodeSet#to_html`                                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:343`                       |
|  -35.7% |    -5 | 50.0% → 23.1% |      14 → 9 | `ActionDispatch::Journey::Format#evaluate`                      | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb:39`                              |
| removed |    -2 |   7.1% → 0.0% |       2 → 0 | `ActiveSupport::CachingKeyGenerator#generate_key`               | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/key_generator.rb:62`                             |
|     new |    +1 |   0.0% → 2.6% |       0 → 1 | `ActiveSupport::MessageEncryptor#join_parts`                    | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/message_encryptor.rb:336`                          |

##### `String#start_with?` (`<unknown>`)

| Change | Delta |            % | CPU samples | Caller                                                          | Location                                                                                                          |
| -----: | ----: | -----------: | ----------: | --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
|    new |    +9 | 0.0% → 90.0% |       0 → 9 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb:15` |
|    new |    +1 | 0.0% → 10.0% |       0 → 1 | `ActionView::Helpers::AssetUrlHelper#asset_path`                | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_url_helper.rb:187`                         |

##### `Enumerable#inject` (`<unknown>`)

| Change | Delta |             % | CPU samples | Caller                                         | Location                                                           |
| -----: | ----: | ------------: | ----------: | ---------------------------------------------- | ------------------------------------------------------------------ |
| +30.8% |    +8 |        100.0% |     26 → 34 | `I18n::Backend::Simple::Implementation#lookup` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/simple.rb:93` |
| -16.7% |    -3 | 69.2% → 44.1% |     18 → 15 | `Array#each`                                   | `<internal:array>:219`                                             |

##### `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb:264`)

| Change | Delta |      % |   CPU samples | Caller                        | Location                                                                  |
| -----: | ----: | -----: | ------------: | ----------------------------- | ------------------------------------------------------------------------- |
| +10.0% |  +347 | 100.0% | 3,466 → 3,813 | `ActionView::Template#render` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb:271` |

##### `Rack::Runtime#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`)

| Change | Delta |      % |   CPU samples | Caller                          | Location                                                                                |
| -----: | ----: | -----: | ------------: | ------------------------------- | --------------------------------------------------------------------------------------- |
|  +8.1% |  +346 | 100.0% | 4,248 → 4,594 | `ActionDispatch::Executor#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb:13` |

##### `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb:589`)

| Change | Delta |      % |   CPU samples | Caller                        | Location                                                                  |
| -----: | ----: | -----: | ------------: | ----------------------------- | ------------------------------------------------------------------------- |
|  +9.9% |  +345 | 100.0% | 3,483 → 3,828 | `ActionView::Template#render` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb:271` |

##### `ActionDispatch::RequestId#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:31`)

|  Change | Delta |            % |   CPU samples | Caller                      | Location                                                           |
| ------: | ----: | -----------: | ------------: | --------------------------- | ------------------------------------------------------------------ |
|   +8.1% |  +344 |       100.0% | 4,246 → 4,590 | `Rack::MethodOverride#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19` |
| removed |    -1 | <0.1% → 0.0% |         1 → 0 | `Kernel#tap`                | `<internal:kernel>:89`                                             |

##### `Rack::ETag#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb:28`)

| Change | Delta |      % |   CPU samples | Caller                      | Location                                                           |
| -----: | ----: | -----: | ------------: | --------------------------- | ------------------------------------------------------------------ |
|  +8.5% |  +344 | 100.0% | 4,051 → 4,395 | `Rack::ConditionalGet#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/conditional_get.rb:28` |

##### `Rack::MethodOverride#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19`)

| Change | Delta |      % |   CPU samples | Caller               | Location                                                   |
| -----: | ----: | -----: | ------------: | -------------------- | ---------------------------------------------------------- |
|  +8.1% |  +344 | 100.0% | 4,247 → 4,591 | `Rack::Runtime#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22` |

##### `(sweeping)` (`<unknown>`)

|  Change | Delta |              % | CPU samples | Caller                                                        | Location                                                                                   |
| ------: | ----: | -------------: | ----------: | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
|   +8.7% |   +66 | 99.7% → 100.0% |   759 → 825 | `(garbage collector)`                                         | `<unknown>`                                                                                |
| removed |    -1 |    0.1% → 0.0% |       1 → 0 | `ActionDispatch::Routing::UrlFor#optimize_routes_generation?` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/url_for.rb:227`     |
| removed |    -1 |    0.1% → 0.0% |       1 → 0 | `Hash#symbolize_keys`                                         | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/core_ext/hash/keys.rb:27` |

##### `Kernel#tap` (`<internal:kernel>:89`)

|  Change | Delta |             % | CPU samples | Caller                                                          | Location                                                                                      |
| ------: | ----: | ------------: | ----------: | --------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
|  +35.7% |    +5 | 58.3% → 61.3% |     14 → 19 | `ActionDispatch::SSL#call`                                      | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:88`            |
| +100.0% |    +2 |  8.3% → 12.9% |       2 → 4 | `ActionDispatch::Cookies::AbstractCookieJar#cookie_metadata`    | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:548`       |
|  +40.0% |    +2 | 20.8% → 22.6% |       5 → 7 | `ActiveSupport::ExecutionWrapper.run!`                          | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb:66`       |
| removed |    -1 |   4.2% → 0.0% |       1 → 0 | `ActionController::DefaultHeaders::ClassMethods#make_response!` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/default_headers.rb:14` |
|  -50.0% |    -1 |   8.3% → 3.2% |       2 → 1 | `ActionDispatch::RequestId#call`                                | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:31`     |

##### `block (2 levels) in replace_require` (`/usr/local/lib/ruby/3.4.0/bundled_gems.rb:73`)

| Change | Delta |               % | CPU samples | Caller           | Location                                                                   |
| -----: | ----: | --------------: | ----------: | ---------------- | -------------------------------------------------------------------------- |
| +10.2% |    +9 | 293.3% → 262.2% |     88 → 97 | `Kernel#require` | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/core_ext/kernel.rb:23` |

##### `block (3 levels) in <class:Digest>` (`/usr/local/lib/ruby/3.4.0/openssl/digest.rb:31`)

| Change | Delta |      % | CPU samples | Caller      | Location    |
| -----: | ----: | -----: | ----------: | ----------- | ----------- |
| +83.3% |    +5 | 100.0% |      6 → 11 | `Class#new` | `<unknown>` |

##### `Gem::Version#<=>` (`/usr/local/lib/ruby/3.4.0/rubygems/version.rb:360`)

|  Change | Delta |             % | CPU samples | Caller         | Location    |
| ------: | ----: | ------------: | ----------: | -------------- | ----------- |
| removed |    -6 | 100.0% → 0.0% |       6 → 0 | `Comparable#<` | `<unknown>` |

##### `OpenSSL::Cipher#random_iv` (`/usr/local/lib/ruby/3.4.0/openssl/cipher.rb:55`)

|  Change | Delta |      % | CPU samples | Caller                                    | Location                                                                                 |
| ------: | ----: | -----: | ----------: | ----------------------------------------- | ---------------------------------------------------------------------------------------- |
| +150.0% |    +3 | 100.0% |       2 → 5 | `ActiveSupport::MessageEncryptor#encrypt` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/message_encryptor.rb:277` |

##### `Random::Formatter#uuid` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb:170`)

|  Change | Delta |      % | CPU samples | Caller                                          | Location                                                                                  |
| ------: | ----: | -----: | ----------: | ----------------------------------------------- | ----------------------------------------------------------------------------------------- |
| +150.0% |    +3 | 100.0% |       2 → 5 | `ActionDispatch::RequestId#internal_request_id` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:46` |

##### `Set#include?` (`/usr/local/lib/ruby/3.4.0/set.rb:396`)

|  Change | Delta |             % | CPU samples | Caller                                                   | Location                                                                           |
| ------: | ----: | ------------: | ----------: | -------------------------------------------------------- | ---------------------------------------------------------------------------------- |
|  +66.7% |    +2 | 16.7% → 23.8% |       3 → 5 | `Loofah::HTML5::Scrub.allowed_uri?`                      | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:230`               |
|  +40.0% |    +2 | 27.8% → 33.3% |       5 → 7 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:299`               |
| removed |    -1 |   5.6% → 0.0% |       1 → 0 | `ActiveSupport::Delegation.generate`                     | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/delegation.rb:21` |

##### `Gem::BUNDLED_GEMS.warning?` (`/usr/local/lib/ruby/3.4.0/bundled_gems.rb:132`)

|  Change | Delta |      % | CPU samples | Caller                                | Location                                       |
| ------: | ----: | -----: | ----------: | ------------------------------------- | ---------------------------------------------- |
| +100.0% |    +2 | 100.0% |       2 → 4 | `block (2 levels) in replace_require` | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb:73` |

##### `Gem::Version#canonical_segments` (`/usr/local/lib/ruby/3.4.0/rubygems/version.rb:409`)

| Change | Delta |             % | CPU samples | Caller             | Location                                            |
| -----: | ----: | ------------: | ----------: | ------------------ | --------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |       0 → 2 | `Gem::Version#<=>` | `/usr/local/lib/ruby/3.4.0/rubygems/version.rb:360` |

##### `Kernel#Float` (`<internal:kernel>:193`)

|  Change | Delta |      % | CPU samples | Caller                                          | Location                                                                               |
| ------: | ----: | -----: | ----------: | ----------------------------------------------- | -------------------------------------------------------------------------------------- |
| +100.0% |    +2 | 100.0% |       2 → 4 | `ActionView::Helpers::NumberHelper#parse_float` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb:172` |

##### `MonitorMixin#mon_initialize` (`/usr/local/lib/ruby/3.4.0/monitor.rb:229`)

|  Change | Delta |      % | CPU samples | Caller                    | Location                                   |
| ------: | ----: | -----: | ----------: | ------------------------- | ------------------------------------------ |
| +200.0% |    +2 | 100.0% |       1 → 3 | `MonitorMixin#initialize` | `/usr/local/lib/ruby/3.4.0/monitor.rb:222` |

##### `OpenSSL::PKCS5.pbkdf2_hmac` (`/usr/local/lib/ruby/3.4.0/openssl/pkcs5.rb:13`)

|  Change | Delta |      % | CPU samples | Caller                                     | Location                                                                            |
| ------: | ----: | -----: | ----------: | ------------------------------------------ | ----------------------------------------------------------------------------------- |
| +100.0% |    +2 | 100.0% |       2 → 4 | `ActiveSupport::KeyGenerator#generate_key` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/key_generator.rb:41` |

##### `Singleton::SingletonClassMethods#instance` (`/usr/local/lib/ruby/3.4.0/singleton.rb:126`)

| Change | Delta |      % | CPU samples | Caller            | Location                                                                                    |
| -----: | ----: | -----: | ----------: | ----------------- | ------------------------------------------------------------------------------------------- |
| +50.0% |    +2 | 100.0% |       4 → 6 | `Nokogiri.jruby?` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/version/info.rb:216` |

##### `#<Class:0x0000ffff8d116880>#__getobj__` (`/usr/local/lib/ruby/3.4.0/delegate.rb:402`)

| Change | Delta |             % | CPU samples | Caller        | Location                                    |
| -----: | ----: | ------------: | ----------: | ------------- | ------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |       0 → 1 | `Delegator#!` | `/usr/local/lib/ruby/3.4.0/delegate.rb:180` |

##### `Dir.glob` (`<internal:dir>:410`)

| Change | Delta |             % | CPU samples | Caller                                         | Location                                                                           |
| -----: | ----: | ------------: | ----------: | ---------------------------------------------- | ---------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |       0 → 1 | `ActionView::FileSystemResolver#template_glob` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template/resolver.rb:195` |

##### `Hash#initialize` (`<internal:hash>:37`)

| Change | Delta |             % | CPU samples | Caller                                                | Location                                                                                           |
| -----: | ----: | ------------: | ----------: | ----------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |       0 → 1 | `ActiveSupport::HashWithIndifferentAccess#initialize` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/hash_with_indifferent_access.rb:70` |

##### `Integer#times` (`<internal:numeric>:250`)

| Change | Delta |              % | CPU samples | Caller                                                                                                     | Location                                                                                                          |
| -----: | ----: | -------------: | ----------: | ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
|    new |    +2 |   0.0% → 22.2% |       0 → 2 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`                                            | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb:15` |
| -12.5% |    -1 | 100.0% → 77.8% |       8 → 7 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#parameterize_args` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:247`                            |

##### `MonitorMixin#initialize` (`/usr/local/lib/ruby/3.4.0/monitor.rb:222`)

| Change | Delta |      % | CPU samples | Caller                                | Location                                                                                 |
| -----: | ----: | -----: | ----------: | ------------------------------------- | ---------------------------------------------------------------------------------------- |
| +50.0% |    +1 | 100.0% |       2 → 3 | `ActionDispatch::Response#initialize` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/response.rb:197 → 198` |

##### `Random::Formatter#hex` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb:93`)

|  Change | Delta |      % | CPU samples | Caller                                                | Location                                                                                              |
| ------: | ----: | -----: | ----------: | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| +100.0% |    +1 | 100.0% |       1 → 2 | `ActionDispatch::Session::Compatibility#generate_sid` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/session/abstract_store.rb:28` |

##### `#<Class:0x0000ffff722f5478>#_app_views_statuses_index_html_erb___3348284371424984921_3136` (`./app/views/statuses/index.html.erb`)

| Change | Delta |               % |   CPU samples | Caller               | Location               |
| -----: | ----: | --------------: | ------------: | -------------------- | ---------------------- |
| +10.5% |  +175 |          100.0% | 1,660 → 1,835 | `Kernel#public_send` | `<unknown>`            |
| +10.4% |  +173 | 100.2% → 100.1% | 1,664 → 1,837 | `Array#each`         | `<internal:array>:219` |

##### `#<Class:0x0000ffff8b715008>#_app_views_statuses_index_html_erb___219685939549201912_3136` (`./app/views/statuses/index.html.erb`)

| Change | Delta |             % |   CPU samples | Caller               | Location               |
| -----: | ----: | ------------: | ------------: | -------------------- | ---------------------- |
| +10.2% |  +164 | 99.4% → 99.8% | 1,603 → 1,767 | `Array#each`         | `<internal:array>:219` |
|  +9.8% |  +158 |        100.0% | 1,613 → 1,771 | `Kernel#public_send` | `<unknown>`            |

##### `#<Class:0x0000ffff8b715008>#_app_views_layouts_application_html_erb__613115042144648168_3960` (`./app/views/layouts/application.html.erb`)

| Change | Delta |      % | CPU samples | Caller               | Location    |
| -----: | ----: | -----: | ----------: | -------------------- | ----------- |
|  +8.3% |    +8 | 100.0% |    96 → 104 | `Kernel#public_send` | `<unknown>` |

##### `#<Class:0x0000ffff722f5478>#_app_views_layouts_application_html_erb___2549950913700509291_3960` (`./app/views/layouts/application.html.erb`)

| Change | Delta |      % | CPU samples | Caller               | Location    |
| -----: | ----: | -----: | ----------: | -------------------- | ----------- |
|  +4.1% |    +4 | 100.0% |    97 → 101 | `Kernel#public_send` | `<unknown>` |

##### `StatusesController#index` (`./app/controllers/statuses_controller.rb:4`)

| Change | Delta |      % | CPU samples | Caller                                              | Location                                                                                         |
| -----: | ----: | -----: | ----------: | --------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| +50.0% |    +1 | 100.0% |       2 → 3 | `ActionController::BasicImplicitRender#send_action` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb:7` |

##### `(marking)` (`<unknown>`)

| Change | Delta |      % | CPU samples | Caller                | Location    |
| -----: | ----: | -----: | ----------: | --------------------- | ----------- |
| -44.9% |  -302 | 100.0% |   672 → 370 | `(garbage collector)` | `<unknown>` |

##### `(garbage collector)` (`<unknown>`)

|  Change | Delta |           % | CPU samples | Caller                                                  | Location                                                                           |
| ------: | ----: | ----------: | ----------: | ------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| removed |    -1 | 0.1% → 0.0% |       1 → 0 | `ActionView::RoutingUrlFor#optimize_routes_generation?` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/routing_url_for.rb:134` |

##### `ActionView::Helpers::UrlHelper#link_to` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb:198`)

| Change | Delta |             % | CPU samples | Caller                                                                                      | Location                              |
| -----: | ----: | ------------: | ----------: | ------------------------------------------------------------------------------------------- | ------------------------------------- |
| -35.6% |   -26 | 49.7% → 48.5% |     73 → 47 | `#<Class:0x0000ffff8b715008>#_app_views_statuses_index_html_erb___219685939549201912_3136`  | `./app/views/statuses/index.html.erb` |
| -32.4% |   -24 | 50.3% → 51.5% |     74 → 50 | `#<Class:0x0000ffff722f5478>#_app_views_statuses_index_html_erb___3348284371424984921_3136` | `./app/views/statuses/index.html.erb` |

##### `ActionView::Helpers::TagHelper#content_tag` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:516`)

| Change | Delta |      % | CPU samples | Caller                                   | Location                                                                            |
| -----: | ----: | -----: | ----------: | ---------------------------------------- | ----------------------------------------------------------------------------------- |
| -36.6% |   -48 | 100.0% |    131 → 83 | `ActionView::Helpers::UrlHelper#link_to` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb:198` |

##### `ActionView::Helpers::TagHelper::TagBuilder#content_tag_string` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:226`)

| Change | Delta |      % | CPU samples | Caller                                       | Location                                                                            |
| -----: | ----: | -----: | ----------: | -------------------------------------------- | ----------------------------------------------------------------------------------- |
| -42.5% |   -48 | 100.0% |    113 → 65 | `ActionView::Helpers::TagHelper#content_tag` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:516` |

##### `ActionView::Helpers::TagHelper::TagBuilder#tag_options` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:235`)

| Change | Delta |             % | CPU samples | Caller                                                          | Location                                                                            |
| -----: | ----: | ------------: | ----------: | --------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| -44.9% |   -31 | 94.5% → 88.4% |     69 → 38 | `Hash#each_pair`                                                | `<unknown>`                                                                         |
| -45.2% |   -28 | 84.9% → 79.1% |     62 → 34 | `ActionView::Helpers::TagHelper::TagBuilder#content_tag_string` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:226` |
| -18.2% |    -2 | 15.1% → 20.9% |      11 → 9 | `ActionView::Helpers::TagHelper#tag`                            | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:479` |

##### `Hash#each_pair` (`<unknown>`)

|  Change | Delta |             % | CPU samples | Caller                                                                 | Location                                                                                                  |
| ------: | ----: | ------------: | ----------: | ---------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
|  -43.7% |   -31 | 98.6% → 95.2% |     71 → 40 | `ActionView::Helpers::TagHelper::TagBuilder#tag_options`               | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:235`                       |
| +100.0% |    +1 |   1.4% → 4.8% |       1 → 2 | `ActiveSupport::HashWithIndifferentAccess#update_with_single_argument` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/hash_with_indifferent_access.rb:447 → 448` |

##### `Regexp#match?` (`<unknown>`)

|  Change | Delta |             % | CPU samples | Caller                                                       | Location                                                                                     |
| ------: | ----: | ------------: | ----------: | ------------------------------------------------------------ | -------------------------------------------------------------------------------------------- |
|  -48.0% |   -12 | 42.4% → 32.5% |     25 → 13 | `String#blank?`                                              | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/object/blank.rb:153` |
|  -11.1% |    -2 | 30.5% → 40.0% |     18 → 16 | `ActionView::Helpers::TagHelper#ensure_valid_html5_tag_name` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:575`          |
| removed |    -2 |   3.4% → 0.0% |       2 → 0 | `ActiveSupport::Inflector#underscore`                        | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/inflector/methods.rb:99`    |
|  -18.2% |    -2 | 18.6% → 22.5% |      11 → 9 | `Loofah::HTML5::Scrub.allowed_uri?`                          | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:230`                         |
| removed |    -1 |   1.7% → 0.0% |       1 → 0 | `ActionDispatch::FileHandler#compressible?`                  | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb:149`     |

##### `String.new` (`<unknown>`)

| Change | Delta |             % | CPU samples | Caller                          | Location                                                                                             |
| -----: | ----: | ------------: | ----------: | ------------------------------- | ---------------------------------------------------------------------------------------------------- |
| -31.3% |   -15 | 80.0% → 76.7% |     48 → 33 | `String#html_safe`              | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/string/output_safety.rb:241` |
| -18.2% |    -2 | 18.3% → 20.9% |      11 → 9 | `Nokogiri::XML::Node#serialize` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1417`             |

##### `ActionView::Helpers::TagHelper::TagBuilder#tag_option` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:295`)

| Change | Delta |      % | CPU samples | Caller                                                   | Location                                                                            |
| -----: | ----: | -----: | ----------: | -------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| -34.9% |   -15 | 100.0% |     43 → 28 | `ActionView::Helpers::TagHelper::TagBuilder#tag_options` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:235` |

##### `ActiveSupport::SafeBuffer#initialize` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/string/output_safety.rb:70`)

| Change | Delta |      % | CPU samples | Caller       | Location    |
| -----: | ----: | -----: | ----------: | ------------ | ----------- |
| -57.7% |   -15 | 100.0% |     26 → 11 | `String.new` | `<unknown>` |

##### `String#html_safe` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/string/output_safety.rb:241`)

|  Change | Delta |             % | CPU samples | Caller                                                               | Location                                                                               |
| ------: | ----: | ------------: | ----------: | -------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
|  -50.0% |   -10 | 40.8% → 29.4% |     20 → 10 | `ActionView::Helpers::TagHelper::TagBuilder#content_tag_string`      | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:226`    |
|  -26.7% |    -4 | 30.6% → 32.4% |     15 → 11 | `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb:155` |
| removed |    -1 |   2.0% → 0.0% |       1 → 0 | `ActionView::Context#_layout_for`                                    | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/context.rb:27`              |

##### `String#blank?` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/object/blank.rb:153`)

| Change | Delta |             % | CPU samples | Caller                                                   | Location                                                                                     |
| -----: | ----: | ------------: | ----------: | -------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| -55.6% |    -5 | 34.6% → 30.8% |       9 → 4 | `ActionView::Helpers::TagHelper::TagBuilder#tag_options` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:235`          |
| -57.1% |    -4 | 26.9% → 23.1% |       7 → 3 | `ERB::Util.xml_name_escape`                              | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/erb/util.rb:142`     |
| -40.0% |    -4 | 38.5% → 46.2% |      10 → 6 | `String#present?`                                        | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/object/blank.rb:165` |

##### `String#gsub!` (`<unknown>`)

|  Change | Delta |             % | CPU samples | Caller                                                          | Location                                                                                                            |
| ------: | ----: | ------------: | ----------: | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| removed |   -31 |  45.6% → 0.0% |      31 → 0 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_to_delimited_converter.rb:17` |
|  +36.4% |   +12 | 48.5% → 81.8% |     33 → 45 | `Loofah::HTML5::Scrub.allowed_uri?`                             | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:230`                                                |
| +100.0% |    +4 |  5.9% → 14.5% |       4 → 8 | `URI._encode_uri_component`                                     | `/usr/local/bundle/gems/uri-1.1.3/lib/uri/common.rb:447`                                                            |
|     new |    +2 |   0.0% → 3.6% |       0 → 2 | `ActiveSupport::JSON::Encoding::JSONGemCoderEncoder#encode`     | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/json/encoding.rb:195`                                |

##### `ActionDispatch::Http::FilterParameters#filtered_parameters` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/filter_parameters.rb:35`)

| Change | Delta |      % | CPU samples | Caller                                             | Location                                                                                    |
| -----: | ----: | -----: | ----------: | -------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| -21.8% |   -12 | 100.0% |     55 → 43 | `ActionController::Instrumentation#process_action` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb:59` |

##### `ActiveSupport::Notifications::Instrumenter#build_handle` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb:78`)

| Change | Delta |             % | CPU samples | Caller                                                  | Location                                                                                         |
| -----: | ----: | ------------: | ----------: | ------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| -61.5% |    -8 | 72.2% → 83.3% |      13 → 5 | `ActiveSupport::Notifications::Instrumenter#instrument` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb:54` |
| -80.0% |    -4 | 27.8% → 16.7% |       5 → 1 | `Rails::Rack::Logger#call_app`                          | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:33`                              |

##### `String#initialize` (`<unknown>`)

| Change | Delta |      % | CPU samples | Caller                                 | Location                                                                                            |
| -----: | ----: | -----: | ----------: | -------------------------------------- | --------------------------------------------------------------------------------------------------- |
| -60.0% |   -12 | 100.0% |      20 → 8 | `ActiveSupport::SafeBuffer#initialize` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/string/output_safety.rb:70` |

##### `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:212`)

| Change | Delta |      % | CPU samples | Caller                       | Location                                                                               |
| -----: | ----: | -----: | ----------: | ---------------------------- | -------------------------------------------------------------------------------------- |
|  -5.3% |   -11 | 100.0% |   208 → 197 | `block in define_url_helper` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:334` |

##### `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#optimized_helper` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:235`)

| Change | Delta |      % | CPU samples | Caller                                                                                        | Location                                                                               |
| -----: | ----: | -----: | ----------: | --------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| -10.1% |   -11 | 100.0% |    109 → 98 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:212` |

##### `block in define_url_helper` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:334`)

| Change | Delta |             % | CPU samples | Caller                                                                                      | Location                              |
| -----: | ----: | ------------: | ----------: | ------------------------------------------------------------------------------------------- | ------------------------------------- |
| -16.5% |   -21 | 59.9% → 52.7% |   127 → 106 | `#<Class:0x0000ffff722f5478>#_app_views_statuses_index_html_erb___3348284371424984921_3136` | `./app/views/statuses/index.html.erb` |
| +11.8% |   +10 | 40.1% → 47.3% |     85 → 95 | `#<Class:0x0000ffff8b715008>#_app_views_statuses_index_html_erb___219685939549201912_3136`  | `./app/views/statuses/index.html.erb` |

##### `Hash#fetch` (`<unknown>`)

|  Change | Delta |             % | CPU samples | Caller                                                                      | Location                                                                                                            |
| ------: | ----: | ------------: | ----------: | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
|   -6.8% |    -7 | 88.8% → 88.9% |    103 → 96 | `Rack::Request::Env#fetch_header`                                           | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/request.rb:111`                                                         |
|     new |    +6 |   0.0% → 5.6% |       0 → 6 | `I18n::Backend::Fallbacks#translate`                                        | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`                                               |
|   +4.9% |    +3 | 52.6% → 59.3% |     61 → 64 | `ActionDispatch::Request::Session::Options#id`                              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/request/session.rb:65`                                 |
| removed |    -3 |   2.6% → 0.0% |       3 → 0 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#delimiter_pattern` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_to_delimited_converter.rb:40` |
|     new |    +2 |   0.0% → 1.9% |       0 → 2 | `Nokogiri::HTML5::DocumentFragment#noscript_parsing_mode`                   | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:173`              |

##### `Enumerable#each_with_object` (`<unknown>`)

|  Change | Delta |              % | CPU samples | Caller                                       | Location                                                                                |
| ------: | ----: | -------------: | ----------: | -------------------------------------------- | --------------------------------------------------------------------------------------- |
|  -33.3% |    -7 |  77.8% → 63.6% |     21 → 14 | `Array#each`                                 | `<internal:array>:219`                                                                  |
|  -15.4% |    -4 | 96.3% → 100.0% |     26 → 22 | `Nokogiri::XML::Node#attributes`             | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:737` |
| removed |    -1 |    3.7% → 0.0% |       1 → 0 | `AbstractController::Rendering#view_assigns` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/rendering.rb:62`     |

##### `Hash#[]` (`<unknown>`)

|  Change | Delta |              % | CPU samples | Caller                                         | Location                                                                                              |
| ------: | ----: | -------------: | ----------: | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| removed |    -3 |   42.9% → 0.0% |       3 → 0 | `ActiveSupport::HashWithIndifferentAccess#[]`  | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/hash_with_indifferent_access.rb:184` |
|  -50.0% |    -2 | 57.1% → 100.0% |       4 → 2 | `ActiveSupport::InheritableOptions#initialize` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/ordered_options.rb:90`                 |
| +100.0% |    +2 | 28.6% → 200.0% |       2 → 4 | `ActiveSupport::OrderedOptions#[]`             | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/ordered_options.rb:41`                 |
| removed |    -2 |   28.6% → 0.0% |       2 → 0 | `I18n::Locale::Fallbacks#[]`                   | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/locale/fallbacks.rb:60`                                  |
|     new |    +1 |   0.0% → 50.0% |       0 → 1 | `I18n::Backend::Simple::Implementation#lookup` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/simple.rb:93`                                    |

##### `IO::generic_writable#<<` (`<unknown>`)

| Change | Delta |      % | CPU samples | Caller                           | Location                                                                                 |
| -----: | ----: | -----: | ----------: | -------------------------------- | ---------------------------------------------------------------------------------------- |
| -33.3% |    -5 | 100.0% |     15 → 10 | `Nokogiri::HTML5::Node#write_to` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:39` |

##### `Integer#to_s` (`<unknown>`)

|  Change | Delta |              % | CPU samples | Caller                                                          | Location                                                                                                               |
| ------: | ----: | -------------: | ----------: | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
|  -57.1% |    -4 | 87.5% → 100.0% |       7 → 3 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb:17 → 15` |
| removed |    -1 |   12.5% → 0.0% |       1 → 0 | `Array#join`                                                    | `<unknown>`                                                                                                            |

##### `Array#any?` (`<unknown>`)

|  Change | Delta |             % | CPU samples | Caller                                            | Location                                                                                    |
| ------: | ----: | ------------: | ----------: | ------------------------------------------------- | ------------------------------------------------------------------------------------------- |
|  -75.0% |    -3 |  25.0% → 8.3% |       4 → 1 | `ActiveSupport::BroadcastLogger#debug?`           | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/broadcast_logger.rb:141`     |
|  -21.4% |    -3 | 87.5% → 91.7% |     14 → 11 | `ActiveSupport::Notifications::Fanout#listening?` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/fanout.rb:332` |
| removed |    -2 |  12.5% → 0.0% |       2 → 0 | `ActiveSupport::BroadcastLogger#info?`            | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/broadcast_logger.rb:152`   |

##### `Comparable#<` (`<unknown>`)

| Change | Delta |               % | CPU samples | Caller                                        | Location                                                                            |
| -----: | ----: | --------------: | ----------: | --------------------------------------------- | ----------------------------------------------------------------------------------- |
| +50.0% |    +3 | 100.0% → 450.0% |       6 → 9 | `ActionDispatch::SSL#flag_cookies_as_secure!` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:129` |

##### `Hash#has_key?` (`<unknown>`)

| Change | Delta |      % | CPU samples | Caller                                         | Location                                                           |
| -----: | ----: | -----: | ----------: | ---------------------------------------------- | ------------------------------------------------------------------ |
| -80.0% |    -4 | 100.0% |       5 → 1 | `I18n::Backend::Simple::Implementation#lookup` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/simple.rb:93` |

##### `OpenSSL::Cipher#initialize` (`<unknown>`)

| Change | Delta |      % | CPU samples | Caller      | Location    |
| -----: | ----: | -----: | ----------: | ----------- | ----------- |
| -40.0% |    -4 | 100.0% |      10 → 6 | `Class#new` | `<unknown>` |

##### `String#match?` (`<unknown>`)

| Change | Delta |      % | CPU samples | Caller                      | Location                                                                                 |
| -----: | ----: | -----: | ----------: | --------------------------- | ---------------------------------------------------------------------------------------- |
| -50.0% |    -4 | 100.0% |       8 → 4 | `ERB::Util.xml_name_escape` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/erb/util.rb:142` |

##### `Array#reject` (`<unknown>`)

|  Change | Delta |             % | CPU samples | Caller                                            | Location                                                                                      |
| ------: | ----: | ------------: | ----------: | ------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |       3 → 0 | `ActiveSupport::Notifications::Fanout#groups_for` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/fanout.rb:196` |

##### `Digest::Instance#hexdigest` (`<unknown>`)

|  Change | Delta |             % | CPU samples | Caller                   | Location                                                |
| ------: | ----: | ------------: | ----------: | ------------------------ | ------------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |       3 → 0 | `Rack::ETag#digest_body` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb:61` |

##### `Hash#merge` (`<unknown>`)

| Change | Delta |             % | CPU samples | Caller                                                                                        | Location                                                                                                    |
| -----: | ----: | ------------: | ----------: | --------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| -22.7% |    -5 | 71.0% → 60.7% |     22 → 17 | `I18n::Backend::Fallbacks#translate`                                                          | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`                                       |
| +16.7% |    +1 | 19.4% → 25.0% |       6 → 7 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:212`                      |
| +33.3% |    +1 |  9.7% → 14.3% |       3 → 4 | `ActiveSupport::NumberHelper::NumberConverter#options`                                        | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb:141 → 144` |

##### `StringIO#write` (`<unknown>`)

| Change | Delta |      % | CPU samples | Caller                    | Location    |
| -----: | ----: | -----: | ----------: | ------------------------- | ----------- |
| -27.3% |    -3 | 100.0% |      11 → 8 | `IO::generic_writable#<<` | `<unknown>` |

##### `StringIO.new` (`<unknown>`)

| Change | Delta |      % | CPU samples | Caller                          | Location                                                                                 |
| -----: | ----: | -----: | ----------: | ------------------------------- | ---------------------------------------------------------------------------------------- |
| -15.0% |    -3 | 100.0% |     20 → 17 | `Nokogiri::XML::Node#serialize` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1417` |

##### `ActionDispatch::Http::Parameters#parameters` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/parameters.rb:52`)

|  Change | Delta |              % | CPU samples | Caller                                                       | Location                                                                                     |
| ------: | ----: | -------------: | ----------: | ------------------------------------------------------------ | -------------------------------------------------------------------------------------------- |
|  -19.0% |    -8 | 95.5% → 100.0% |     42 → 34 | `ActionDispatch::Http::FilterParameters#filtered_parameters` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/filter_parameters.rb:35`   |
| removed |    -2 |    4.5% → 0.0% |       2 → 0 | `ActionDispatch::Http::MimeNegotiation#params_readable?`     | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/mime_negotiation.rb:223` |

##### `ActionDispatch::Http::Parameters#parse_formatted_parameters` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/parameters.rb:89`)

| Change | Delta |      % | CPU samples | Caller                         | Location                                                                          |
| -----: | ----: | -----: | ----------: | ------------------------------ | --------------------------------------------------------------------------------- |
| -58.8% |   -10 | 100.0% |      17 → 7 | `ActionDispatch::Request#POST` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/request.rb:413` |

##### `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#optimize_routes_generation?` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:243`)

| Change | Delta |      % | CPU samples | Caller                                                                                        | Location                                                                               |
| -----: | ----: | -----: | ----------: | --------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| -40.0% |   -10 | 100.0% |     25 → 15 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:212` |

##### `ActionView::RoutingUrlFor#optimize_routes_generation?` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/routing_url_for.rb:134`)

| Change | Delta |      % | CPU samples | Caller                                                                                                               | Location                                                                               |
| -----: | ----: | -----: | ----------: | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| -40.0% |   -10 | 100.0% |     25 → 15 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#optimize_routes_generation?` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:243` |

##### `ActiveSupport::Notifications::Fanout#build_handle` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/fanout.rb:286`)

| Change | Delta |      % | CPU samples | Caller                                                    | Location                                                                                         |
| -----: | ----: | -----: | ----------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| -62.5% |   -10 | 100.0% |      16 → 6 | `ActiveSupport::Notifications::Instrumenter#build_handle` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb:78` |

##### `ActionDispatch::Request#POST` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/request.rb:413`)

| Change | Delta |             % | CPU samples | Caller                                                        | Location                                                                            |
| -----: | ----: | ------------: | ----------: | ------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| -47.6% |   -10 | 95.5% → 84.6% |     21 → 11 | `Hash#fetch`                                                  | `<unknown>`                                                                         |
| -40.9% |    -9 |        100.0% |     22 → 13 | `ActionDispatch::Http::Parameters#parameters`                 | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/parameters.rb:52` |
| -53.8% |    -7 | 59.1% → 46.2% |      13 → 6 | `ActionDispatch::Http::Parameters#parse_formatted_parameters` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/parameters.rb:89` |

##### `Nokogiri::XML::Node#attributes` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:737`)

| Change | Delta |             % | CPU samples | Caller                                     | Location                                                             |
| -----: | ----: | ------------: | ----------: | ------------------------------------------ | -------------------------------------------------------------------- |
| -21.4% |    -9 |        100.0% |     42 → 33 | `Loofah::HTML5::Scrub.scrub_css_attribute` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:131` |
| -13.3% |    -2 | 35.7% → 39.4% |     15 → 13 | `Enumerable#each_with_object`              | `<unknown>`                                                          |

##### `MonitorMixin#mon_synchronize` (`/usr/local/lib/ruby/3.4.0/monitor.rb:200`)

| Change | Delta |             % | CPU samples | Caller                                | Location                                                                                 |
| -----: | ----: | ------------: | ----------: | ------------------------------------- | ---------------------------------------------------------------------------------------- |
| -33.3% |    -4 | 75.0% → 57.1% |      12 → 8 | `ActionDispatch::Response#commit!`    | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/response.rb:233 → 234` |
|    new |    +4 |  0.0% → 28.6% |       0 → 4 | `ActionDispatch::Response#sending?`   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/response.rb:257`       |
| -75.0% |    -3 |  25.0% → 7.1% |       4 → 1 | `ActionDispatch::Response#body=`      | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/response.rb:384 → 385` |
|    new |    +2 |  0.0% → 14.3% |       0 → 2 | `ActionDispatch::Response#committed?` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/response.rb:258`       |

##### `Random::Formatter#urlsafe_base64` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb:146`)

| Change | Delta |      % | CPU samples | Caller                                                           | Location                                                                                                |
| -----: | ----: | -----: | ----------: | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| -50.0% |    -2 | 100.0% |       4 → 2 | `ActionController::RequestForgeryProtection#generate_csrf_token` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb:665` |

##### `Array#select` (`<internal:array>:262`)

| Change | Delta |             % | CPU samples | Caller                                                      | Location                                                                           |
| -----: | ----: | ------------: | ----------: | ----------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| -25.0% |    -1 | 80.0% → 75.0% |       4 → 3 | `ActionView::FileSystemResolver#filter_and_sort_by_details` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template/resolver.rb:180` |

##### `Delegator#!` (`/usr/local/lib/ruby/3.4.0/delegate.rb:180`)

| Change | Delta |      % | CPU samples | Caller                                              | Location                                                                        |
| -----: | ----: | -----: | ----------: | --------------------------------------------------- | ------------------------------------------------------------------------------- |
| -50.0% |    -1 | 100.0% |       2 → 1 | `Rack::Session::Abstract::Persisted#commit_session` | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:381` |

##### `Gem::Version.new` (`/usr/local/lib/ruby/3.4.0/rubygems/version.rb:203`)

| Change | Delta |      % | CPU samples | Caller                                        | Location                                                                            |
| -----: | ----: | -----: | ----------: | --------------------------------------------- | ----------------------------------------------------------------------------------- |
| -33.3% |    -1 | 100.0% |       3 → 2 | `ActionDispatch::SSL#flag_cookies_as_secure!` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:129` |

##### `Integer#to_i` (`<internal:numeric>:267`)

|  Change | Delta |             % | CPU samples | Caller                      | Location                                                    |
| ------: | ----: | ------------: | ----------: | --------------------------- | ----------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |       1 → 0 | `Rack::Response#initialize` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/response.rb:54` |

##### `MonitorMixin#new_cond` (`/usr/local/lib/ruby/3.4.0/monitor.rb:209`)

| Change | Delta |      % | CPU samples | Caller                                | Location                                                                                 |
| -----: | ----: | -----: | ----------: | ------------------------------------- | ---------------------------------------------------------------------------------------- |
| -50.0% |    -1 | 100.0% |       2 → 1 | `ActionDispatch::Response#initialize` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/response.rb:197 → 198` |

##### `MonitorMixin::ConditionVariable#broadcast` (`/usr/local/lib/ruby/3.4.0/monitor.rb:139`)

| Change | Delta |      % | CPU samples | Caller                             | Location                                                                                 |
| -----: | ----: | -----: | ----------: | ---------------------------------- | ---------------------------------------------------------------------------------------- |
| -50.0% |    -1 | 100.0% |       2 → 1 | `ActionDispatch::Response#commit!` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/response.rb:233 → 234` |

##### `OpenSSL::HMAC.digest` (`/usr/local/lib/ruby/3.4.0/openssl/hmac.rb:35`)

| Change | Delta |      % | CPU samples | Caller                                                       | Location                                                                                                |
| -----: | ----: | -----: | ----------: | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
|  -5.9% |    -1 | 100.0% |     17 → 16 | `ActionController::RequestForgeryProtection#csrf_token_hmac` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb:594` |

##### `Set#each` (`/usr/local/lib/ruby/3.4.0/set.rb:502`)

|  Change | Delta |             % | CPU samples | Caller                                                      | Location                                                                                 |
| ------: | ----: | ------------: | ----------: | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |       1 → 0 | `ActionController::Renderers#_render_to_body_with_renderer` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/renderers.rb:158` |

##### `Symbol#to_sym` (`<internal:symbol>:37`)

|  Change | Delta |             % | CPU samples | Caller                       | Location                                                             |
| ------: | ----: | ------------: | ----------: | ---------------------------- | -------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |       1 → 0 | `I18n::Locale::Fallbacks#[]` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/locale/fallbacks.rb:60` |

#### Callees

Callees with the largest change in contribution to each function's total samples. Inlining can make callee attribution imprecise.

##### `<main>` (`./stackprof.rb`)

| Change | Delta |      % |   CPU samples | Callee          | Location    |
| -----: | ----: | -----: | ------------: | --------------- | ----------- |
|  +8.8% |  +382 | 100.0% | 4,341 → 4,723 | `StackProf.run` | `<unknown>` |

##### `<top (required)>` (`./profile.rb`)

| Change | Delta |           % |   CPU samples | Callee                  | Location                                                        |
| -----: | ----: | ----------: | ------------: | ----------------------- | --------------------------------------------------------------- |
|  +8.7% |  +376 |       99.4% | 4,317 → 4,693 | `Rails::Engine#call`    | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb:532` |
| +22.7% |    +5 | 0.5% → 0.6% |       22 → 27 | `Rack::BodyProxy#close` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb:28`   |

##### `Kernel#load` (`<unknown>`)

| Change | Delta |      % |   CPU samples | Callee             | Location       |
| -----: | ----: | -----: | ------------: | ------------------ | -------------- |
|  +8.8% |  +382 | 100.0% | 4,341 → 4,723 | `<top (required)>` | `./profile.rb` |

##### `StackProf.run` (`<unknown>`)

| Change | Delta |      % |   CPU samples | Callee            | Location            |
| -----: | ----: | -----: | ------------: | ----------------- | ------------------- |
|  +8.8% |  +382 | 100.0% | 4,341 → 4,723 | `block in <main>` | `./stackprof.rb:17` |

##### `block in <main>` (`./stackprof.rb:17`)

| Change | Delta |      % |   CPU samples | Callee        | Location    |
| -----: | ----: | -----: | ------------: | ------------- | ----------- |
|  +8.8% |  +382 | 100.0% | 4,341 → 4,723 | `Kernel#load` | `<unknown>` |

##### `Rails::Engine#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb:532`)

| Change | Delta |             % |   CPU samples | Callee                             | Location                                                                                  |
| -----: | ----: | ------------: | ------------: | ---------------------------------- | ----------------------------------------------------------------------------------------- |
|  +8.6% |  +370 | 99.8% → 99.7% | 4,309 → 4,679 | `ActionDispatch::AssumeSSL#call`   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb:18` |
| +71.4% |    +5 |   0.2% → 0.3% |        7 → 12 | `Rails::Application#build_request` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/application.rb:639 → 635`                |

##### `ActionDispatch::SSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:88`)

| Change | Delta |            % |   CPU samples | Callee                                        | Location                                                                            |
| -----: | ----: | -----------: | ------------: | --------------------------------------------- | ----------------------------------------------------------------------------------- |
|  +8.6% |  +367 |        99.6% | 4,291 → 4,658 | `Rack::Sendfile#call`                         | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`                        |
| +35.7% |    +5 |  0.3% → 0.4% |       14 → 19 | `Kernel#tap`                                  | `<internal:kernel>:89`                                                              |
| +27.3% |    +3 |         0.3% |       11 → 14 | `ActionDispatch::SSL#flag_cookies_as_secure!` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:129` |
|    new |    +3 |  0.0% → 0.1% |         0 → 3 | `ActionDispatch::SSL#set_hsts_header!`        | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:103` |
|    new |    +1 | 0.0% → <0.1% |         0 → 1 | `ActionDispatch::SSL#initialize`              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:76`  |

##### `ActionDispatch::AssumeSSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb:18`)

| Change | Delta |      % |   CPU samples | Callee                     | Location                                                                           |
| -----: | ----: | -----: | ------------: | -------------------------- | ---------------------------------------------------------------------------------- |
|  +8.6% |  +371 | 100.0% | 4,307 → 4,678 | `ActionDispatch::SSL#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:88` |

##### `Rack::Sendfile#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`)

|  Change | Delta |     % |   CPU samples | Callee                        | Location                                                                              |
| ------: | ----: | ----: | ------------: | ----------------------------- | ------------------------------------------------------------------------------------- |
|   +8.5% |  +366 | 99.9% | 4,288 → 4,654 | `ActionDispatch::Static#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:26` |
| +100.0% |    +1 | <0.1% |         1 → 2 | `Kernel#respond_to?`          | `<unknown>`                                                                           |

##### `ActionDispatch::Static#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:26`)

| Change | Delta |             % |   CPU samples | Callee                                | Location                                                                                |
| -----: | ----: | ------------: | ------------: | ------------------------------------- | --------------------------------------------------------------------------------------- |
|  +8.3% |  +352 | 99.3% → 99.1% | 4,258 → 4,610 | `ActionDispatch::Executor#call`       | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb:13` |
| +43.3% |   +13 |   0.7% → 0.9% |       30 → 43 | `ActionDispatch::FileHandler#attempt` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:69`   |

##### `ActionDispatch::ShowExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb:31`)

| Change | Delta |              % |   CPU samples | Callee                                 | Location                                                                                        |
| -----: | ----: | -------------: | ------------: | -------------------------------------- | ----------------------------------------------------------------------------------------------- |
|  +8.4% |  +354 | 100.0% → 99.9% | 4,204 → 4,558 | `ActionDispatch::DebugExceptions#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb:30` |

##### `ActionDispatch::Cookies#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:706`)

|  Change | Delta |            % |   CPU samples | Callee                                            | Location                                                                                  |
| ------: | ----: | -----------: | ------------: | ------------------------------------------------- | ----------------------------------------------------------------------------------------- |
|   +8.4% |  +350 |        99.3% | 4,168 → 4,518 | `Rack::Session::Abstract::Persisted#call`         | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267`           |
|  +26.3% |    +5 |         0.5% |       19 → 24 | `ActionDispatch::Cookies::CookieJar#write`        | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:429`   |
|  -40.0% |    -2 |         0.1% |         5 → 3 | `Rack::Response.[]`                               | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/response.rb:24`                               |
| removed |    -1 | <0.1% → 0.0% |         1 → 0 | `ActionDispatch::Cookies::CookieJar#committed?`   | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb:332` |
|     new |    +1 | 0.0% → <0.1% |         0 → 1 | `ActionDispatch::RequestCookieMethods#cookie_jar` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:13`    |

##### `ActionDispatch::DebugExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb:30`)

|  Change | Delta |              % |   CPU samples | Callee                           | Location                                                                                 |
| ------: | ----: | -------------: | ------------: | -------------------------------- | ---------------------------------------------------------------------------------------- |
|   +8.4% |  +353 | 100.0% → 99.9% | 4,202 → 4,555 | `ActionDispatch::Callbacks#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb:28` |
| removed |    -1 |   <0.1% → 0.0% |         1 → 0 | `Rack::Headers#[]`               | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/headers.rb:110`                              |

##### `ActionDispatch::Executor#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb:13`)

| Change | Delta |             % |   CPU samples | Callee                                      | Location                                                                                 |
| -----: | ----: | ------------: | ------------: | ------------------------------------------- | ---------------------------------------------------------------------------------------- |
|  +8.1% |  +346 | 99.5% → 99.4% | 4,248 → 4,594 | `Rack::Runtime#call`                        | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`                               |
| +16.7% |    +2 |          0.3% |       12 → 14 | `ActiveSupport::ExecutionWrapper#complete!` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb:135` |
| +33.3% |    +2 |   0.1% → 0.2% |         6 → 8 | `ActiveSupport::ExecutionWrapper.run!`      | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb:66`  |
|    new |    +2 |  0.0% → <0.1% |         0 → 2 | `Class#new`                                 | `<unknown>`                                                                              |

##### `ActionDispatch::Callbacks#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb:28`)

| Change | Delta |      % |   CPU samples | Callee                                   | Location                                                                                |
| -----: | ----: | -----: | ------------: | ---------------------------------------- | --------------------------------------------------------------------------------------- |
|  +8.5% |  +355 |  99.9% | 4,197 → 4,552 | `ActionDispatch::Cookies#call`           | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:706` |
|  +8.4% |  +354 | 100.0% | 4,200 → 4,554 | `ActiveSupport::Callbacks#run_callbacks` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb:97`         |

##### `Array#each` (`<internal:array>:219`)

| Change | Delta |             % |   CPU samples | Callee                                                                                      | Location                                                                            |
| -----: | ----: | ------------: | ------------: | ------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
|  +7.6% |  +295 | 96.6% → 95.7% | 3,890 → 4,185 | `ActionDispatch::Journey::Router#recognize`                                                 | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb:43`  |
| +10.4% |  +173 | 41.3% → 42.0% | 1,664 → 1,837 | `#<Class:0x0000ffff722f5478>#_app_views_statuses_index_html_erb___3348284371424984921_3136` | `./app/views/statuses/index.html.erb`                                               |
| +10.2% |  +164 | 39.8% → 40.4% | 1,603 → 1,767 | `#<Class:0x0000ffff8b715008>#_app_views_statuses_index_html_erb___219685939549201912_3136`  | `./app/views/statuses/index.html.erb`                                               |
| +41.2% |   +47 |   2.8% → 3.7% |     114 → 161 | `Rack::ETag#digest_body`                                                                    | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb:61`                             |
| +16.0% |   +43 |   6.7% → 7.1% |     268 → 311 | `Rails::HTML::PermitScrubber#scrub_attributes`                                              | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:112` |

##### `Rack::Session::Abstract::Persisted#call` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267`)

| Change | Delta |      % |   CPU samples | Callee                                       | Location                                                                        |
| -----: | ----: | -----: | ------------: | -------------------------------------------- | ------------------------------------------------------------------------------- |
|  +8.4% |  +349 | 100.0% | 4,167 → 4,516 | `Rack::Session::Abstract::Persisted#context` | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:271` |

##### `ActionView::Template#render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb:271`)

|  Change | Delta |              % |   CPU samples | Callee                                            | Location                                                                        |
| ------: | ----: | -------------: | ------------: | ------------------------------------------------- | ------------------------------------------------------------------------------- |
|  +10.0% |  +347 |          99.5% | 3,466 → 3,813 | `ActionView::Base#_run`                           | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb:264`           |
|   +9.9% |  +345 | 100.0% → 99.9% | 3,483 → 3,828 | `ActionView::Template#instrument_render_template` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb:588 → 589` |
|  -25.0% |    -2 |           0.2% |         8 → 6 | `ActionView::Template#compile!`                   | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb:424`       |
| removed |    -1 |   <0.1% → 0.0% |         1 → 0 | `ActionView::OutputBuffer#to_s`                   | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/buffers.rb:29`       |

##### `Rack::Session::Abstract::Persisted#context` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:271`)

|  Change | Delta |            % |   CPU samples | Callee                                                   | Location                                                                                                |
| ------: | ----: | -----------: | ------------: | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
|   +8.3% |  +339 |        97.6% | 4,068 → 4,407 | `ActionDispatch::ContentSecurityPolicy::Middleware#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/content_security_policy.rb:37`        |
|  +11.8% |   +10 |  2.0% → 2.1% |       85 → 95 | `ActionDispatch::Session::SessionObject#commit_session`  | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/session/abstract_store.rb:72`   |
| removed |    -1 | <0.1% → 0.0% |         1 → 0 | `ActionDispatch::Session::Compatibility#make_request`    | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/session/abstract_store.rb:40` |
|  -14.3% |    -1 |  0.2% → 0.1% |         7 → 6 | `ActionDispatch::Session::SessionObject#prepare_session` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/session/abstract_store.rb:77`   |

##### `Rails::Rack::Logger#call_app` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:33`)

| Change | Delta |             % |   CPU samples | Callee                                                    | Location                                                                                         |
| -----: | ----: | ------------: | ------------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|  +8.5% |  +356 | 99.3% → 99.6% | 4,205 → 4,561 | `ActionDispatch::ShowExceptions#call`                     | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb:31`   |
| -62.5% |    -5 |   0.2% → 0.1% |         8 → 3 | `ActiveSupport::BroadcastLogger#info`                     | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/broadcast_logger.rb:128`          |
| -80.0% |    -4 |  0.1% → <0.1% |         5 → 1 | `ActiveSupport::Notifications::Instrumenter#build_handle` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb:78` |
| +33.3% |    +3 |   0.2% → 0.3% |        9 → 12 | `Rails::Rack::Logger#finish_request_instrumentation`      | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:81`                              |
|    new |    +1 |  0.0% → <0.1% |         0 → 1 | `ActiveSupport::Notifications.instrumenter`               | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb:269`             |

##### `Kernel#public_send` (`<unknown>`)

| Change | Delta |             % |   CPU samples | Callee                                                                                           | Location                                                                             |
| -----: | ----: | ------------: | ------------: | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| +10.5% |  +175 | 47.9% → 48.2% | 1,660 → 1,835 | `#<Class:0x0000ffff722f5478>#_app_views_statuses_index_html_erb___3348284371424984921_3136`      | `./app/views/statuses/index.html.erb`                                                |
|  +9.8% |  +158 |         46.5% | 1,613 → 1,771 | `#<Class:0x0000ffff8b715008>#_app_views_statuses_index_html_erb___219685939549201912_3136`       | `./app/views/statuses/index.html.erb`                                                |
|  +5.7% |   +31 | 15.7% → 15.1% |     545 → 576 | `ActiveSupport::NumberHelper#number_to_delimited`                                                | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper.rb:264` |
|  +8.3% |    +8 |   2.8% → 2.7% |      96 → 104 | `#<Class:0x0000ffff8b715008>#_app_views_layouts_application_html_erb__613115042144648168_3960`   | `./app/views/layouts/application.html.erb`                                           |
|  +4.1% |    +4 |   2.8% → 2.7% |      97 → 101 | `#<Class:0x0000ffff722f5478>#_app_views_layouts_application_html_erb___2549950913700509291_3960` | `./app/views/layouts/application.html.erb`                                           |

##### `Integer#upto` (`<unknown>`)

| Change | Delta |               % |   CPU samples | Callee                        | Location                                                                                    |
| -----: | ----: | --------------: | ------------: | ----------------------------- | ------------------------------------------------------------------------------------------- |
| +21.0% |  +244 | 109.1% → 109.5% | 1,163 → 1,407 | `Nokogiri::XML::NodeSet#each` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233` |

##### `Hash#each` (`<unknown>`)

|  Change | Delta |             % | CPU samples | Callee                                            | Location                                                                                      |
| ------: | ----: | ------------: | ----------: | ------------------------------------------------- | --------------------------------------------------------------------------------------------- |
|  +13.8% |   +44 | 81.5% → 85.2% |   318 → 362 | `Nokogiri::XML::Document#decorate`                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410`   |
|  +26.3% |    +5 |   4.9% → 5.6% |     19 → 24 | `ActionDispatch::Cookies::CookieJar#write`        | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:429`       |
| removed |    -3 |   0.8% → 0.0% |       3 → 0 | `ActiveSupport::Notifications::Fanout#groups_for` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/fanout.rb:196` |
|  -25.0% |    -1 |   1.0% → 0.7% |       4 → 3 | `ActiveSupport::ParameterFilter#call`             | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/parameter_filter.rb:125`       |
|     new |    +1 |   0.0% → 0.2% |       0 → 1 | `Rack::Response#initialize`                       | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/response.rb:54`                                   |

##### `Kernel#catch` (`<unknown>`)

| Change | Delta |             % | CPU samples | Callee                                                            | Location                                                                         |
| -----: | ----: | ------------: | ----------: | ----------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| +11.4% |   +27 | 93.3% → 91.6% |   236 → 263 | `I18n::Base#translate_key`                                        | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:422`                             |
|  +4.3% |    +6 | 55.3% → 50.9% |   140 → 146 | `I18n::Backend::Fallbacks#translate`                              | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`            |
| +30.0% |    +3 |   4.0% → 4.5% |     10 → 13 | `ActiveSupport::Callbacks::CallbackChain::DefaultTerminator#call` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb:666` |
| +14.3% |    +1 |          2.8% |       7 → 8 | `I18n::Backend::Fallbacks#resolve_entry`                          | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:75`            |

##### `Nokogiri::HTML4::Document.new` (`<unknown>`)

| Change | Delta |             % | CPU samples | Callee                                 | Location                                                          |
| -----: | ----: | ------------: | ----------: | -------------------------------------- | ----------------------------------------------------------------- |
|  -8.3% |    -4 | 24.5% → 19.7% |     48 → 44 | `Loofah::DocumentDecorator#initialize` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:126` |

##### `Nokogiri::XML::Node#children` (`<unknown>`)

| Change | Delta |             % | CPU samples | Callee                             | Location                                                                                    |
| -----: | ----: | ------------: | ----------: | ---------------------------------- | ------------------------------------------------------------------------------------------- |
| +10.3% |   +20 | 71.4% → 72.1% |   195 → 215 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |

##### `Nokogiri::Gumbo.fragment` (`<unknown>`)

| Change | Delta |             % | CPU samples | Callee                                | Location    |
| -----: | ----: | ------------: | ----------: | ------------------------------------- | ----------- |
|  +5.9% |    +3 | 19.0% → 18.5% |     51 → 54 | `Nokogiri::XML::Node#internal_subset` | `<unknown>` |

##### `Enumerable#detect` (`<unknown>`)

|  Change | Delta |             % | CPU samples | Callee                                                 | Location                                                              |
| ------: | ----: | ------------: | ----------: | ------------------------------------------------------ | --------------------------------------------------------------------- |
| +250.0% |   +15 | 37.5% → 58.3% |      6 → 21 | `Array#each`                                           | `<internal:array>:219`                                                |
| +100.0% |    +1 |   6.3% → 5.6% |       1 → 2 | `I18n::Backend::Fallbacks#extract_non_symbol_default!` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:97` |

##### `Nokogiri::XML::DocumentFragment.native_new` (`<unknown>`)

| Change | Delta |             % | CPU samples | Callee                             | Location                                                                                    |
| -----: | ----: | ------------: | ----------: | ---------------------------------- | ------------------------------------------------------------------------------------------- |
| +19.4% |   +14 | 85.7% → 86.0% |     72 → 86 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |

##### `BasicObject#instance_exec` (`<unknown>`)

|  Change | Delta |             % | CPU samples | Callee                                                       | Location                                                                                  |
| ------: | ----: | ------------: | ----------: | ------------------------------------------------------------ | ----------------------------------------------------------------------------------------- |
|  +38.7% |   +12 | 77.5% → 79.6% |     31 → 43 | `ActionController::AllowBrowser::ClassMethods#allow_browser` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/allow_browser.rb:57` |
| +200.0% |    +2 |   2.5% → 5.6% |       1 → 3 | `block (2 levels) in <class:Railtie>`                        | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/railtie.rb:56`             |

##### `Kernel#extend` (`<unknown>`)

| Change | Delta |             % | CPU samples | Callee                 | Location    |
| -----: | ----: | ------------: | ----------: | ---------------------- | ----------- |
|  +8.3% |   +16 | 89.7% → 91.2% |   192 → 208 | `Module#extend_object` | `<unknown>` |
| -33.3% |    -1 |   1.4% → 0.9% |       3 → 2 | `Module#extended`      | `<unknown>` |

##### `Array#join` (`<unknown>`)

|  Change | Delta |           % | CPU samples | Callee         | Location    |
| ------: | ----: | ----------: | ----------: | -------------- | ----------- |
| removed |    -1 | 3.6% → 0.0% |       1 → 0 | `Integer#to_s` | `<unknown>` |

##### `Enumerable#inject` (`<unknown>`)

| Change | Delta |             % | CPU samples | Callee                                         | Location                                                           |
| -----: | ----: | ------------: | ----------: | ---------------------------------------------- | ------------------------------------------------------------------ |
| -11.1% |    -1 | 34.6% → 23.5% |       9 → 8 | `I18n::Backend::Simple::Implementation#lookup` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/simple.rb:93` |

##### `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb:264`)

| Change | Delta |              % |   CPU samples | Callee               | Location    |
| -----: | ----: | -------------: | ------------: | -------------------- | ----------- |
| +10.0% |  +345 | 100.0% → 99.9% | 3,466 → 3,811 | `Kernel#public_send` | `<unknown>` |

##### `Rack::Runtime#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`)

|  Change | Delta |              % |   CPU samples | Callee                      | Location                                                           |
| ------: | ----: | -------------: | ------------: | --------------------------- | ------------------------------------------------------------------ |
|   +8.1% |  +344 | 100.0% → 99.9% | 4,247 → 4,591 | `Rack::MethodOverride#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19` |
| removed |    -1 |   <0.1% → 0.0% |         1 → 0 | `String#%`                  | `<unknown>`                                                        |

##### `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb:589`)

| Change | Delta |              % |   CPU samples | Callee                                    | Location                                                                             |
| -----: | ----: | -------------: | ------------: | ----------------------------------------- | ------------------------------------------------------------------------------------ |
|  +9.9% |  +344 | 100.0% → 99.9% | 3,482 → 3,826 | `ActiveSupport::Notifications.instrument` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb:208` |
|    new |    +1 |   0.0% → <0.1% |         0 → 1 | `ActionView::Template#instrument_payload` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb:593`            |

##### `ActionDispatch::RequestId#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:31`)

| Change | Delta |     % |   CPU samples | Callee                                      | Location                                                                                  |
| -----: | ----: | ----: | ------------: | ------------------------------------------- | ----------------------------------------------------------------------------------------- |
|  +8.1% |  +343 | 99.7% | 4,235 → 4,578 | `ActionDispatch::RemoteIp#call`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb:95`  |
| +50.0% |    +2 |  0.1% |         4 → 6 | `ActionDispatch::RequestId#make_request_id` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:38` |
| -50.0% |    -1 | <0.1% |         2 → 1 | `Kernel#tap`                                | `<internal:kernel>:89`                                                                    |

##### `Rack::ETag#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb:28`)

|  Change | Delta |             % |   CPU samples | Callee                           | Location                                                           |
| ------: | ----: | ------------: | ------------: | -------------------------------- | ------------------------------------------------------------------ |
|   +7.6% |  +299 | 96.7% → 95.9% | 3,917 → 4,216 | `Rack::TempfileReaper#call`      | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb:16` |
|  +35.0% |   +42 |   3.0% → 3.7% |     120 → 162 | `Rack::ETag#digest_body`         | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb:61`            |
| +300.0% |    +3 |  <0.1% → 0.1% |         1 → 4 | `Kernel#respond_to?`             | `<unknown>`                                                        |
|  +16.7% |    +1 |   0.1% → 0.2% |         6 → 7 | `Rack::BodyProxy#method_missing` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb:45`      |
| removed |    -1 |  <0.1% → 0.0% |         1 → 0 | `Rack::ETag#skip_caching?`       | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb:57`            |

##### `Rack::MethodOverride#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19`)

| Change | Delta |      % |   CPU samples | Callee                           | Location                                                                                  |
| -----: | ----: | -----: | ------------: | -------------------------------- | ----------------------------------------------------------------------------------------- |
|  +8.1% |  +344 | 100.0% | 4,246 → 4,590 | `ActionDispatch::RequestId#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:31` |

##### `Kernel#tap` (`<internal:kernel>:89`)

|  Change | Delta |             % | CPU samples | Callee                                 | Location                                                                                    |
| ------: | ----: | ------------: | ----------: | -------------------------------------- | ------------------------------------------------------------------------------------------- |
|  +38.5% |    +5 | 54.2% → 58.1% |     13 → 18 | `ActionDispatch::SSL#call`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:88`          |
|  +40.0% |    +2 | 20.8% → 22.6% |       5 → 7 | `ActiveSupport::ExecutionWrapper.run!` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb:66`     |
| removed |    -1 |   4.2% → 0.0% |       1 → 0 | `ActionDispatch::RequestId#call`       | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb:31` |

##### `block (2 levels) in replace_require` (`/usr/local/lib/ruby/3.4.0/bundled_gems.rb:73`)

|  Change | Delta |               % | CPU samples | Callee                       | Location                                        |
| ------: | ----: | --------------: | ----------: | ---------------------------- | ----------------------------------------------- |
|   +7.1% |    +6 | 283.3% → 245.9% |     85 → 91 | `Kernel.require`             | `<unknown>`                                     |
| +100.0% |    +2 |    6.7% → 10.8% |       2 → 4 | `Gem::BUNDLED_GEMS.warning?` | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb:132` |

##### `block (3 levels) in <class:Digest>` (`/usr/local/lib/ruby/3.4.0/openssl/digest.rb:31`)

| Change | Delta |             % | CPU samples | Callee                       | Location    |
| -----: | ----: | ------------: | ----------: | ---------------------------- | ----------- |
| +80.0% |    +4 | 83.3% → 81.8% |       5 → 9 | `OpenSSL::Digest#initialize` | `<unknown>` |

##### `Gem::Version#<=>` (`/usr/local/lib/ruby/3.4.0/rubygems/version.rb:360`)

| Change | Delta |            % | CPU samples | Callee                            | Location                                            |
| -----: | ----: | -----------: | ----------: | --------------------------------- | --------------------------------------------------- |
|    new |    +2 | 0.0% → 22.2% |       0 → 2 | `Gem::Version#canonical_segments` | `/usr/local/lib/ruby/3.4.0/rubygems/version.rb:409` |

##### `OpenSSL::Cipher#random_iv` (`/usr/local/lib/ruby/3.4.0/openssl/cipher.rb:55`)

| Change | Delta |              % | CPU samples | Callee                         | Location    |
| -----: | ----: | -------------: | ----------: | ------------------------------ | ----------- |
| +50.0% |    +1 | 100.0% → 60.0% |       2 → 3 | `OpenSSL::Random.random_bytes` | `<unknown>` |

##### `Random::Formatter#uuid` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb:170`)

|  Change | Delta |             % | CPU samples | Callee                           | Location                                           |
| ------: | ----: | ------------: | ----------: | -------------------------------- | -------------------------------------------------- |
| +100.0% |    +1 | 50.0% → 40.0% |       1 → 2 | `Random::Formatter#random_bytes` | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:72` |
|     new |    +1 |  0.0% → 20.0% |       0 → 1 | `String#unpack`                  | `<internal:pack>:23`                               |

##### `Gem::BUNDLED_GEMS.warning?` (`/usr/local/lib/ruby/3.4.0/bundled_gems.rb:132`)

|  Change | Delta |            % | CPU samples | Callee       | Location    |
| ------: | ----: | -----------: | ----------: | ------------ | ----------- |
|     new |    +2 | 0.0% → 50.0% |       0 → 2 | `String#sub` | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |       1 → 0 | `File.path`  | `<unknown>` |

##### `MonitorMixin#mon_initialize` (`/usr/local/lib/ruby/3.4.0/monitor.rb:229`)

| Change | Delta |            % | CPU samples | Callee      | Location    |
| -----: | ----: | -----------: | ----------: | ----------- | ----------- |
|    new |    +1 | 0.0% → 33.3% |       0 → 1 | `Class#new` | `<unknown>` |

##### `OpenSSL::PKCS5.pbkdf2_hmac` (`/usr/local/lib/ruby/3.4.0/openssl/pkcs5.rb:13`)

|  Change | Delta |      % | CPU samples | Callee                     | Location    |
| ------: | ----: | -----: | ----------: | -------------------------- | ----------- |
| +100.0% |    +2 | 100.0% |       2 → 4 | `OpenSSL::KDF.pbkdf2_hmac` | `<unknown>` |

##### `Integer#times` (`<internal:numeric>:250`)

| Change | Delta |              % | CPU samples | Callee                                                                                                     | Location                                                                               |
| -----: | ----: | -------------: | ----------: | ---------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| -50.0% |    -4 | 100.0% → 44.4% |       8 → 4 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#parameterize_args` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:247` |

##### `MonitorMixin#initialize` (`/usr/local/lib/ruby/3.4.0/monitor.rb:222`)

|  Change | Delta |              % | CPU samples | Callee                        | Location                                   |
| ------: | ----: | -------------: | ----------: | ----------------------------- | ------------------------------------------ |
| +200.0% |    +2 | 50.0% → 100.0% |       1 → 3 | `MonitorMixin#mon_initialize` | `/usr/local/lib/ruby/3.4.0/monitor.rb:229` |

##### `#<Class:0x0000ffff722f5478>#_app_views_statuses_index_html_erb___3348284371424984921_3136` (`./app/views/statuses/index.html.erb`)

|  Change | Delta |               % |   CPU samples | Callee                                         | Location                                                                                 |
| ------: | ----: | --------------: | ------------: | ---------------------------------------------- | ---------------------------------------------------------------------------------------- |
|  +18.5% |  +195 |   63.6% → 68.2% | 1,056 → 1,251 | `ActionView::Helpers::SanitizeHelper#sanitize` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb:117` |
|  +10.4% |  +173 | 100.6% → 100.4% | 1,670 → 1,843 | `Array#each`                                   | `<internal:array>:219`                                                                   |
|  -32.4% |   -24 |     4.5% → 2.7% |       74 → 50 | `ActionView::Helpers::UrlHelper#link_to`       | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb:198`      |
|  -16.5% |   -21 |     7.7% → 5.8% |     127 → 106 | `block in define_url_helper`                   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:334`   |
| +200.0% |    +8 |     0.2% → 0.7% |        4 → 12 | `ActionView::OutputBuffer#safe_concat`         | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb:56`                  |

##### `#<Class:0x0000ffff8b715008>#_app_views_statuses_index_html_erb___219685939549201912_3136` (`./app/views/statuses/index.html.erb`)

| Change | Delta |             % |   CPU samples | Callee                                                    | Location                                                                                 |
| -----: | ----: | ------------: | ------------: | --------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| +10.1% |  +163 | 99.6% → 99.9% | 1,607 → 1,770 | `Array#each`                                              | `<internal:array>:219`                                                                   |
| +12.7% |  +134 | 65.6% → 67.3% | 1,058 → 1,192 | `ActionView::Helpers::SanitizeHelper#sanitize`            | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb:117` |
| +11.3% |   +33 | 18.2% → 18.4% |     293 → 326 | `ActionView::Helpers::NumberHelper#number_with_delimiter` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb:83`    |
| -35.6% |   -26 |   4.5% → 2.7% |       73 → 47 | `ActionView::Helpers::UrlHelper#link_to`                  | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb:198`      |
| -37.5% |   -15 |   2.5% → 1.4% |       40 → 25 | `ActionView::OutputBuffer#<<`                             | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb:42`                  |

##### `#<Class:0x0000ffff8b715008>#_app_views_layouts_application_html_erb__613115042144648168_3960` (`./app/views/layouts/application.html.erb`)

|  Change | Delta |             % | CPU samples | Callee                                                    | Location                                                                                   |
| ------: | ----: | ------------: | ----------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
|  +13.6% |    +9 | 68.8% → 72.1% |     66 → 75 | `ActionView::Helpers::CsrfHelper#csrf_meta_tags`          | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/csrf_helper.rb:22`        |
|  +31.3% |    +5 | 16.7% → 20.2% |     16 → 21 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb:207`  |
|  -50.0% |    -3 |   6.3% → 2.9% |       6 → 3 | `ActionView::OutputBuffer#<<`                             | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb:42`                    |
|  -66.7% |    -2 |   3.1% → 1.0% |       3 → 1 | `ActionView::TemplateRenderer#render_with_layout`         | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb:71` |
| removed |    -1 |   1.0% → 0.0% |       1 → 0 | `ActionView::Helpers::CaptureHelper#content_for`          | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/capture_helper.rb:172`  |

##### `#<Class:0x0000ffff722f5478>#_app_views_layouts_application_html_erb___2549950913700509291_3960` (`./app/views/layouts/application.html.erb`)

| Change | Delta |             % | CPU samples | Callee                                                    | Location                                                                                  |
| -----: | ----: | ------------: | ----------: | --------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
|    new |    +8 |   0.0% → 7.9% |       0 → 8 | `ActionView::OutputBuffer#<<`                             | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb:42`                   |
|  -8.7% |    -6 | 71.1% → 62.4% |     69 → 63 | `ActionView::Helpers::CsrfHelper#csrf_meta_tags`          | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/csrf_helper.rb:22`       |
| +22.2% |    +4 | 18.6% → 21.8% |     18 → 22 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb:207` |
|    new |    +1 |   0.0% → 1.0% |       0 → 1 | `ActionView::Helpers::CaptureHelper#content_for`          | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/capture_helper.rb:172`   |
| -50.0% |    -1 |   2.1% → 1.0% |       2 → 1 | `ActionView::OutputBuffer#safe_concat`                    | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb:56`                   |

##### `(garbage collector)` (`<unknown>`)

| Change | Delta |             % | CPU samples | Callee       | Location    |
| -----: | ----: | ------------: | ----------: | ------------ | ----------- |
| -44.9% |  -302 | 46.9% → 31.0% |   672 → 370 | `(marking)`  | `<unknown>` |
|  +8.7% |   +66 | 53.0% → 69.0% |   759 → 825 | `(sweeping)` | `<unknown>` |

##### `ActionView::Helpers::UrlHelper#link_to` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb:198`)

| Change | Delta |             % | CPU samples | Callee                                                              | Location                                                                            |
| -----: | ----: | ------------: | ----------: | ------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| -36.6% |   -48 | 89.1% → 85.6% |    131 → 83 | `ActionView::Helpers::TagHelper#content_tag`                        | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:516` |
| -40.0% |    -2 |   3.4% → 3.1% |       5 → 3 | `ActionView::Helpers::UrlHelper#convert_options_to_data_attributes` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb:707` |
| +66.7% |    +2 |   2.0% → 5.2% |       3 → 5 | `ActionView::Helpers::UrlHelper#url_target`                         | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb:722` |

##### `ActionView::Helpers::TagHelper#content_tag` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:516`)

| Change | Delta |             % | CPU samples | Callee                                                          | Location                                                                            |
| -----: | ----: | ------------: | ----------: | --------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| -42.5% |   -48 | 86.3% → 78.3% |    113 → 65 | `ActionView::Helpers::TagHelper::TagBuilder#content_tag_string` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:226` |
| -11.8% |    -2 | 13.0% → 18.1% |     17 → 15 | `ActionView::Helpers::TagHelper#ensure_valid_html5_tag_name`    | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:575` |
|    new |    +2 |   0.0% → 2.4% |       0 → 2 | `ActionView::Helpers::TagHelper#tag_builder`                    | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:600` |

##### `ActionView::Helpers::TagHelper::TagBuilder#content_tag_string` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:226`)

|  Change | Delta |             % | CPU samples | Callee                                                   | Location                                                                                             |
| ------: | ----: | ------------: | ----------: | -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
|  -45.2% |   -28 | 54.9% → 52.3% |     62 → 34 | `ActionView::Helpers::TagHelper::TagBuilder#tag_options` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:235`                  |
|  -50.0% |   -10 | 17.7% → 15.4% |     20 → 10 | `String#html_safe`                                       | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/string/output_safety.rb:241` |
|  -50.0% |    -6 |  10.6% → 9.2% |      12 → 6 | `String#present?`                                        | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/object/blank.rb:165`         |
|     new |    +4 |   0.0% → 6.2% |       0 → 4 | `ActiveSupport::CoreExt::ERBUtil#html_escape`            | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/erb/util.rb:10`              |
| removed |    -1 |   0.9% → 0.0% |       1 → 0 | `block in <module:TagHelper>`                            | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/tag_helper.rb:42`                 |

##### `ActionView::Helpers::TagHelper::TagBuilder#tag_options` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:235`)

|  Change | Delta |             % | CPU samples | Callee                                                  | Location                                                                                     |
| ------: | ----: | ------------: | ----------: | ------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
|  -43.7% |   -31 | 97.3% → 93.0% |     71 → 40 | `Hash#each_pair`                                        | `<unknown>`                                                                                  |
|  -34.9% |   -15 | 58.9% → 65.1% |     43 → 28 | `ActionView::Helpers::TagHelper::TagBuilder#tag_option` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:295`          |
|  -55.6% |    -5 |  12.3% → 9.3% |       9 → 4 | `String#blank?`                                         | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/object/blank.rb:153` |
| removed |    -1 |   1.4% → 0.0% |       1 → 0 | `Symbol#empty?`                                         | `<unknown>`                                                                                  |

##### `Hash#each_pair` (`<unknown>`)

| Change | Delta |             % | CPU samples | Callee                                                   | Location                                                                            |
| -----: | ----: | ------------: | ----------: | -------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| -44.9% |   -31 | 95.8% → 90.5% |     69 → 38 | `ActionView::Helpers::TagHelper::TagBuilder#tag_options` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:235` |

##### `String.new` (`<unknown>`)

| Change | Delta |             % | CPU samples | Callee                                 | Location                                                                                            |
| -----: | ----: | ------------: | ----------: | -------------------------------------- | --------------------------------------------------------------------------------------------------- |
| -57.7% |   -15 | 43.3% → 25.6% |     26 → 11 | `ActiveSupport::SafeBuffer#initialize` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/string/output_safety.rb:70` |

##### `ActionView::Helpers::TagHelper::TagBuilder#tag_option` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:295`)

| Change | Delta |             % | CPU samples | Callee                                        | Location                                                                                 |
| -----: | ----: | ------------: | ----------: | --------------------------------------------- | ---------------------------------------------------------------------------------------- |
| -23.5% |    -4 | 39.5% → 46.4% |     17 → 13 | `ERB::Util.xml_name_escape`                   | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/erb/util.rb:142` |
| -50.0% |    -2 |   9.3% → 7.1% |       4 → 2 | `ActiveSupport::CoreExt::ERBUtil#html_escape` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/erb/util.rb:10`  |
| -40.0% |    -2 | 11.6% → 10.7% |       5 → 3 | `String#include?`                             | `<unknown>`                                                                              |

##### `ActiveSupport::SafeBuffer#initialize` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/string/output_safety.rb:70`)

| Change | Delta |             % | CPU samples | Callee              | Location    |
| -----: | ----: | ------------: | ----------: | ------------------- | ----------- |
| -60.0% |   -12 | 76.9% → 72.7% |      20 → 8 | `String#initialize` | `<unknown>` |

##### `String#html_safe` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/string/output_safety.rb:241`)

| Change | Delta |             % | CPU samples | Callee       | Location    |
| -----: | ----: | ------------: | ----------: | ------------ | ----------- |
| -31.3% |   -15 | 98.0% → 97.1% |     48 → 33 | `String.new` | `<unknown>` |

##### `String#blank?` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/object/blank.rb:153`)

| Change | Delta |              % | CPU samples | Callee          | Location    |
| -----: | ----: | -------------: | ----------: | --------------- | ----------- |
| -48.0% |   -12 | 96.2% → 100.0% |     25 → 13 | `Regexp#match?` | `<unknown>` |

##### `String#gsub!` (`<unknown>`)

|  Change | Delta |           % | CPU samples | Callee                                                          | Location                                                                                                            |
| ------: | ----: | ----------: | ----------: | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| removed |    -1 | 1.5% → 0.0% |       1 → 0 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_to_delimited_converter.rb:17` |

##### `ActionDispatch::Http::FilterParameters#filtered_parameters` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/filter_parameters.rb:35`)

| Change | Delta |             % | CPU samples | Callee                                                    | Location                                                                                   |
| -----: | ----: | ------------: | ----------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| -19.0% |    -8 | 76.4% → 79.1% |     42 → 34 | `ActionDispatch::Http::Parameters#parameters`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/parameters.rb:52`        |
| -37.5% |    -3 | 14.5% → 11.6% |       8 → 5 | `ActionDispatch::Http::FilterParameters#parameter_filter` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/filter_parameters.rb:53` |
| -40.0% |    -2 |   9.1% → 7.0% |       5 → 3 | `ActiveSupport::ParameterFilter#filter`                   | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/parameter_filter.rb:83`     |

##### `ActiveSupport::Notifications::Instrumenter#build_handle` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb:78`)

| Change | Delta |              % | CPU samples | Callee                                              | Location                                                                                    |
| -----: | ----: | -------------: | ----------: | --------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| -62.5% |   -10 | 88.9% → 100.0% |      16 → 6 | `ActiveSupport::Notifications::Fanout#build_handle` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/fanout.rb:286` |

##### `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:212`)

| Change | Delta |             % | CPU samples | Callee                                                                                                               | Location                                                                               |
| -----: | ----: | ------------: | ----------: | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| -10.1% |   -11 | 52.4% → 49.7% |    109 → 98 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#optimized_helper`            | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:235` |
| -40.0% |   -10 |  12.0% → 7.6% |     25 → 15 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#optimize_routes_generation?` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:243` |
| +21.9% |    +7 | 15.4% → 19.8% |     32 → 39 | `ActionView::RoutingUrlFor#url_options`                                                                              | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/routing_url_for.rb:124`       |
|    new |    +2 |   0.0% → 1.0% |       0 → 2 | `ActionDispatch::Routing::RouteSet#find_script_name`                                                                 | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:846` |
|    new |    +2 |   0.0% → 1.0% |       0 → 2 | `Hash#delete`                                                                                                        | `<unknown>`                                                                            |

##### `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#optimized_helper` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:235`)

| Change | Delta |             % | CPU samples | Callee                                                                                                     | Location                                                                               |
| -----: | ----: | ------------: | ----------: | ---------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
|  -7.3% |    -7 | 88.1% → 90.8% |     96 → 89 | `ActionDispatch::Journey::Route#format`                                                                    | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/route.rb:143`     |
| -20.0% |    -2 |   9.2% → 8.2% |      10 → 8 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#parameterize_args` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:247` |

##### `block in define_url_helper` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:334`)

| Change | Delta |             % | CPU samples | Callee                                                                                        | Location                                                                               |
| -----: | ----: | ------------: | ----------: | --------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
|  -5.3% |   -11 | 98.1% → 98.0% |   208 → 197 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:212` |

##### `Hash#fetch` (`<unknown>`)

| Change | Delta |             % | CPU samples | Callee                                                       | Location                                                                                                |
| -----: | ----: | ------------: | ----------: | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| -47.6% |   -10 | 18.1% → 10.2% |     21 → 11 | `ActionDispatch::Request#POST`                               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/request.rb:413`                       |
|  +4.9% |    +3 | 52.6% → 59.3% |     61 → 64 | `ActionDispatch::Request::Session::Options#id`               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/request/session.rb:65`                     |
|  +5.1% |    +3 | 50.9% → 57.4% |     59 → 62 | `ActionDispatch::Session::CookieStore#unpacked_cookie_data`  | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/session/cookie_store.rb:93`     |
| -28.6% |    -2 |   6.0% → 4.6% |       7 → 5 | `ActionDispatch::Http::MimeNegotiation#formats`              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/mime_negotiation.rb:72`               |
|  -1.4% |    -1 | 60.3% → 63.9% |     70 → 69 | `ActionController::RequestForgeryProtection#real_csrf_token` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb:575` |

##### `Enumerable#each_with_object` (`<unknown>`)

|  Change | Delta |             % | CPU samples | Callee                                       | Location                                                                                |
| ------: | ----: | ------------: | ----------: | -------------------------------------------- | --------------------------------------------------------------------------------------- |
|  -19.0% |    -4 | 77.8% → 77.3% |     21 → 17 | `Array#each`                                 | `<internal:array>:219`                                                                  |
|  -13.3% |    -2 | 55.6% → 59.1% |     15 → 13 | `Nokogiri::XML::Node#attributes`             | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:737` |
| removed |    -1 |   3.7% → 0.0% |       1 → 0 | `AbstractController::Rendering#view_assigns` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/rendering.rb:62`     |

##### `Hash#[]` (`<unknown>`)

|  Change | Delta |            % | CPU samples | Callee                                             | Location                                                                                              |
| ------: | ----: | -----------: | ----------: | -------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| removed |    -2 | 28.6% → 0.0% |       2 → 0 | `ActiveSupport::HashWithIndifferentAccess#default` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/hash_with_indifferent_access.rb:239` |

##### `IO::generic_writable#<<` (`<unknown>`)

| Change | Delta |             % | CPU samples | Callee           | Location    |
| -----: | ----: | ------------: | ----------: | ---------------- | ----------- |
| -27.3% |    -3 | 73.3% → 80.0% |      11 → 8 | `StringIO#write` | `<unknown>` |

##### `Array#any?` (`<unknown>`)

|  Change | Delta |             % | CPU samples | Callee                                            | Location                                                                                    |
| ------: | ----: | ------------: | ----------: | ------------------------------------------------- | ------------------------------------------------------------------------------------------- |
|  -75.0% |    -3 |  25.0% → 8.3% |       4 → 1 | `ActiveSupport::BroadcastLogger#debug?`           | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/broadcast_logger.rb:141`     |
|  -21.4% |    -3 | 87.5% → 91.7% |     14 → 11 | `ActiveSupport::Notifications::Fanout#listening?` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/fanout.rb:332` |
| removed |    -2 |  12.5% → 0.0% |       2 → 0 | `ActiveSupport::BroadcastLogger#info?`            | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/broadcast_logger.rb:152`   |

##### `Comparable#<` (`<unknown>`)

|  Change | Delta |             % | CPU samples | Callee                       | Location                                                                                          |
| ------: | ----: | ------------: | ----------: | ---------------------------- | ------------------------------------------------------------------------------------------------- |
| removed |    -6 | 100.0% → 0.0% |       6 → 0 | `Gem::Version#<=>`           | `/usr/local/lib/ruby/3.4.0/rubygems/version.rb:360`                                               |
|     new |    +1 |  0.0% → 50.0% |       0 → 1 | `Time#compare_with_coercion` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/time/calculations.rb:326` |

##### `Array#reject` (`<unknown>`)

|  Change | Delta |             % | CPU samples | Callee                                            | Location                                                                                      |
| ------: | ----: | ------------: | ----------: | ------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |       3 → 0 | `ActiveSupport::Notifications::Fanout#groups_for` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/fanout.rb:196` |

##### `StringIO.new` (`<unknown>`)

| Change | Delta |             % | CPU samples | Callee                | Location    |
| -----: | ----: | ------------: | ----------: | --------------------- | ----------- |
| +10.0% |    +1 | 50.0% → 64.7% |     10 → 11 | `StringIO#initialize` | `<unknown>` |

##### `ActionDispatch::Http::Parameters#parameters` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/parameters.rb:52`)

|  Change | Delta |             % | CPU samples | Callee                                            | Location                                                                                            |
| ------: | ----: | ------------: | ----------: | ------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
|  -40.9% |    -9 | 50.0% → 38.2% |     22 → 13 | `ActionDispatch::Request#POST`                    | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/request.rb:413`                   |
|  +33.3% |    +2 | 13.6% → 23.5% |       6 → 8 | `ActiveSupport::HashWithIndifferentAccess#merge`  | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/hash_with_indifferent_access.rb:287` |
|     new |    +2 |   0.0% → 5.9% |       0 → 2 | `Rack::Request::Env#set_header`                   | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/request.rb:121`                                         |
|  -10.0% |    -1 | 22.7% → 26.5% |      10 → 9 | `ActionDispatch::Request#GET`                     | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/request.rb:400`                   |
| +100.0% |    +1 |   2.3% → 5.9% |       1 → 2 | `ActiveSupport::HashWithIndifferentAccess#update` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/hash_with_indifferent_access.rb:148` |

##### `ActionDispatch::Http::Parameters#parse_formatted_parameters` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/parameters.rb:89`)

| Change | Delta |             % | CPU samples | Callee                         | Location                                                                          |
| -----: | ----: | ------------: | ----------: | ------------------------------ | --------------------------------------------------------------------------------- |
| -53.8% |    -7 | 76.5% → 85.7% |      13 → 6 | `ActionDispatch::Request#POST` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/request.rb:413` |

##### `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#optimize_routes_generation?` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:243`)

| Change | Delta |      % | CPU samples | Callee                                                  | Location                                                                         |
| -----: | ----: | -----: | ----------: | ------------------------------------------------------- | -------------------------------------------------------------------------------- |
| -40.0% |   -10 | 100.0% |     25 → 15 | `ActionView::RoutingUrlFor#optimize_routes_generation?` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/routing_url_for.rb:134` |

##### `ActionView::RoutingUrlFor#optimize_routes_generation?` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/routing_url_for.rb:134`)

|  Change | Delta |             % | CPU samples | Callee                                                        | Location                                                                             |
| ------: | ----: | ------------: | ----------: | ------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
|  -29.4% |    -5 | 68.0% → 80.0% |     17 → 12 | `ActionDispatch::Routing::UrlFor#optimize_routes_generation?` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/url_for.rb:227` |
| removed |    -1 |   4.0% → 0.0% |       1 → 0 | `(garbage collector)`                                         | `<unknown>`                                                                          |

##### `ActiveSupport::Notifications::Fanout#build_handle` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/fanout.rb:286`)

| Change | Delta |             % | CPU samples | Callee                                            | Location                                                                                    |
| -----: | ----: | ------------: | ----------: | ------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| -77.8% |    -7 | 56.3% → 33.3% |       9 → 2 | `ActiveSupport::Notifications::Fanout#groups_for` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/fanout.rb:196` |
| -66.7% |    -2 | 18.8% → 16.7% |       3 → 1 | `Class#new`                                       | `<unknown>`                                                                                 |

##### `ActionDispatch::Request#POST` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/request.rb:413`)

| Change | Delta |              % | CPU samples | Callee                                                        | Location                                                                               |
| -----: | ----: | -------------: | ----------: | ------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| -58.8% |   -10 |  77.3% → 53.8% |      17 → 7 | `ActionDispatch::Http::Parameters#parse_formatted_parameters` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/parameters.rb:89`    |
| -45.5% |   -10 | 100.0% → 92.3% |     22 → 12 | `Rack::Request::Env#fetch_header`                             | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/request.rb:111`                            |
| -55.6% |    -5 |  40.9% → 30.8% |       9 → 4 | `ActionDispatch::Request#request_parameters_list`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/request.rb:442`      |
|    new |    +1 |    0.0% → 7.7% |       0 → 1 | `ActionDispatch::Http::Parameters#params_parsers`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/parameters.rb:114`   |
| -50.0% |    -1 |    9.1% → 7.7% |       2 → 1 | `ActionDispatch::ParamBuilder.from_pairs`                     | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/param_builder.rb:23` |

##### `Nokogiri::XML::Node#attributes` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:737`)

| Change | Delta |             % | CPU samples | Callee                          | Location    |
| -----: | ----: | ------------: | ----------: | ------------------------------- | ----------- |
| -15.4% |    -4 | 61.9% → 66.7% |     26 → 22 | `Enumerable#each_with_object`   | `<unknown>` |
|    new |    +1 |   0.0% → 3.0% |       0 → 1 | `Nokogiri::XML::Node#node_name` | `<unknown>` |

##### `Array#select` (`<internal:array>:262`)

|  Change | Delta |             % | CPU samples | Callee                                                      | Location                                                                           |
| ------: | ----: | ------------: | ----------: | ----------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| +100.0% |    +1 | 20.0% → 50.0% |       1 → 2 | `ActionView::FileSystemResolver#filter_and_sort_by_details` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template/resolver.rb:180` |

##### `Delegator#!` (`/usr/local/lib/ruby/3.4.0/delegate.rb:180`)

| Change | Delta |             % | CPU samples | Callee                                   | Location                                    |
| -----: | ----: | ------------: | ----------: | ---------------------------------------- | ------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |       0 → 1 | `#<Class:0x0000ffff8d116880>#__getobj__` | `/usr/local/lib/ruby/3.4.0/delegate.rb:402` |

##### `OpenSSL::HMAC.digest` (`/usr/local/lib/ruby/3.4.0/openssl/hmac.rb:35`)

| Change | Delta |            % | CPU samples | Callee                 | Location    |
| -----: | ----: | -----------: | ----------: | ---------------------- | ----------- |
| -66.7% |    -2 | 17.6% → 6.3% |       3 → 1 | `OpenSSL::HMAC#digest` | `<unknown>` |

##### `Set#each` (`/usr/local/lib/ruby/3.4.0/set.rb:502`)

|  Change | Delta |             % | CPU samples | Callee          | Location    |
| ------: | ----: | ------------: | ----------: | --------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |       1 → 0 | `Hash#each_key` | `<unknown>` |
