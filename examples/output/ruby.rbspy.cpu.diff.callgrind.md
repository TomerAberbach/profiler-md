# Sampling profile diff

Collected 1,583 → 1,663 samples (+80 samples, +5.1%).

| Category         |  Change | Delta |             % |   Samples |
| ---------------- | ------: | ----: | ------------: | --------: |
| Native           |   +1.7% |   +16 | 59.3% → 57.4% | 939 → 955 |
| Third-party      |   +8.3% |   +47 | 35.6% → 36.7% | 564 → 611 |
| Unknown          |  +25.0% |   +17 |   4.3% → 5.1% |   68 → 85 |
| Standard library |   +9.1% |    +1 |          0.7% |   11 → 12 |
| Ours             | removed |    -1 |   0.1% → 0.0% |     1 → 0 |

Paths starting with `./` or `../` are relative to `/src/app/`.

## Hottest functions

### Self samples

#### Regressions

Functions with the largest increase in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |           % | Samples | Function                                                                 | Location                                                                                                       |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| +128.6% |   +45 | 2.2% → 4.8% | 35 → 80 | `Kernel.require [c function]`                                            | `<unknown>`                                                                                                    |
|     new |   +19 | 0.0% → 1.1% |  0 → 19 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`          | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |
|  +28.6% |   +18 | 4.0% → 4.9% | 63 → 81 | `Nokogiri::Gumbo.fragment [c function]`                                  | `<unknown>`                                                                                                    |
|  +60.0% |   +18 | 1.9% → 2.9% | 30 → 48 | `Nokogiri::HTML4::Document.new [c function]`                             | `<unknown>`                                                                                                    |
|  +26.4% |   +14 | 3.3% → 4.0% | 53 → 67 | `Nokogiri::XML::Node#html_standard_serialize [c function]`               | `<unknown>`                                                                                                    |
|  +73.3% |   +11 | 0.9% → 1.6% | 15 → 26 | `String#gsub [c function]`                                               | `<unknown>`                                                                                                    |
| +157.1% |   +11 | 0.4% → 1.1% |  7 → 18 | `Loofah::ScrubBehavior::Node#scrub!`                                     | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |
|  +47.8% |   +11 | 1.5% → 2.0% | 23 → 34 | `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` | `<unknown>`                                                                                                    |
| +200.0% |   +10 | 0.3% → 0.9% |  5 → 15 | `Kernel#lambda [c function]`                                             | `<unknown>`                                                                                                    |
|  +62.5% |   +10 | 1.0% → 1.6% | 16 → 26 | `Nokogiri::XML::Node#children [c function]`                              | `<unknown>`                                                                                                    |
| +133.3% |    +8 | 0.4% → 0.8% |  6 → 14 | `IO#read [c function]`                                                   | `<unknown>`                                                                                                    |
| +266.7% |    +8 | 0.2% → 0.7% |  3 → 11 | `Random.urandom [c function]`                                            | `<unknown>`                                                                                                    |
|  +41.2% |    +7 | 1.1% → 1.4% | 17 → 24 | `Class#new [c function]`                                                 | `<unknown>`                                                                                                    |
| +350.0% |    +7 | 0.1% → 0.5% |   2 → 9 | `Nokogiri::XML::Node#internal_subset [c function]`                       | `<unknown>`                                                                                                    |
|  +35.0% |    +7 | 1.3% → 1.6% | 20 → 27 | `String#split [c function]`                                              | `<unknown>`                                                                                                    |
| +700.0% |    +7 | 0.1% → 0.5% |   1 → 8 | `Loofah::ScrubBehavior.resolve_scrubber`                                 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |
|  +38.9% |    +7 | 1.1% → 1.5% | 18 → 25 | `Nokogiri::HTML5::Node#write_to`                                         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`                          |
| +350.0% |    +7 | 0.1% → 0.5% |   2 → 9 | `Rails::HTML::Concern::Scrubber::SafeList#scrub`                         | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`                                |
| +116.7% |    +7 | 0.4% → 0.8% |  6 → 13 | `Rails::HTML::PermitScrubber#skip_node?`                                 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`                                |
|  +24.0% |    +6 | 1.6% → 1.9% | 25 → 31 | `Array#each`                                                             | `<unknown>`                                                                                                    |

##### Native

|  Change | Delta |           % | Samples | Function                                                   | Location    |
| ------: | ----: | ----------: | ------: | ---------------------------------------------------------- | ----------- |
| +128.6% |   +45 | 2.2% → 4.8% | 35 → 80 | `Kernel.require [c function]`                              | `<unknown>` |
|  +28.6% |   +18 | 4.0% → 4.9% | 63 → 81 | `Nokogiri::Gumbo.fragment [c function]`                    | `<unknown>` |
|  +60.0% |   +18 | 1.9% → 2.9% | 30 → 48 | `Nokogiri::HTML4::Document.new [c function]`               | `<unknown>` |
|  +26.4% |   +14 | 3.3% → 4.0% | 53 → 67 | `Nokogiri::XML::Node#html_standard_serialize [c function]` | `<unknown>` |
|  +73.3% |   +11 | 0.9% → 1.6% | 15 → 26 | `String#gsub [c function]`                                 | `<unknown>` |
| +200.0% |   +10 | 0.3% → 0.9% |  5 → 15 | `Kernel#lambda [c function]`                               | `<unknown>` |
|  +62.5% |   +10 | 1.0% → 1.6% | 16 → 26 | `Nokogiri::XML::Node#children [c function]`                | `<unknown>` |
| +133.3% |    +8 | 0.4% → 0.8% |  6 → 14 | `IO#read [c function]`                                     | `<unknown>` |
| +266.7% |    +8 | 0.2% → 0.7% |  3 → 11 | `Random.urandom [c function]`                              | `<unknown>` |
|  +41.2% |    +7 | 1.1% → 1.4% | 17 → 24 | `Class#new [c function]`                                   | `<unknown>` |
| +350.0% |    +7 | 0.1% → 0.5% |   2 → 9 | `Nokogiri::XML::Node#internal_subset [c function]`         | `<unknown>` |
|  +35.0% |    +7 | 1.3% → 1.6% | 20 → 27 | `String#split [c function]`                                | `<unknown>` |
| +100.0% |    +5 | 0.3% → 0.6% |  5 → 10 | `Array#flatten [c function]`                               | `<unknown>` |
| +133.3% |    +4 | 0.2% → 0.4% |   3 → 7 | `File.directory? [c function]`                             | `<unknown>` |
| +400.0% |    +4 | 0.1% → 0.3% |   1 → 5 | `Kernel#block_given? [c function]`                         | `<unknown>` |
|  +23.5% |    +4 | 1.1% → 1.3% | 17 → 21 | `Kernel#require_relative [c function]`                     | `<unknown>` |
|     new |    +4 | 0.0% → 0.2% |   0 → 4 | `Kernel#Array [c function]`                                | `<unknown>` |
| +150.0% |    +3 | 0.1% → 0.3% |   2 → 5 | `Array#initialize_copy [c function]`                       | `<unknown>` |
|  +23.1% |    +3 | 0.8% → 1.0% | 13 → 16 | `Array#join [c function]`                                  | `<unknown>` |
| +150.0% |    +3 | 0.1% → 0.3% |   2 → 5 | `Class#allocate [c function]`                              | `<unknown>` |

##### Third-party

|  Change | Delta |           % | Samples | Function                                                        | Location                                                                                                       |
| ------: | ----: | ----------: | ------: | --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
|     new |   +19 | 0.0% → 1.1% |  0 → 19 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |
| +157.1% |   +11 | 0.4% → 1.1% |  7 → 18 | `Loofah::ScrubBehavior::Node#scrub!`                            | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |
| +700.0% |    +7 | 0.1% → 0.5% |   1 → 8 | `Loofah::ScrubBehavior.resolve_scrubber`                        | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |
|  +38.9% |    +7 | 1.1% → 1.5% | 18 → 25 | `Nokogiri::HTML5::Node#write_to`                                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`                          |
| +350.0% |    +7 | 0.1% → 0.5% |   2 → 9 | `Rails::HTML::Concern::Scrubber::SafeList#scrub`                | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`                                |
| +116.7% |    +7 | 0.4% → 0.8% |  6 → 13 | `Rails::HTML::PermitScrubber#skip_node?`                        | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`                                |
| +300.0% |    +6 | 0.1% → 0.5% |   2 → 8 | `block in scrub!`                                               | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |
|  +60.0% |    +6 | 0.6% → 1.0% | 10 → 16 | `Nokogiri::HTML5::DocumentFragment#initialize`                  | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb`             |
|     new |    +6 | 0.0% → 0.4% |   0 → 6 | `Nokogiri::XML::Node#xml?`                                      | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`                            |
| +500.0% |    +5 | 0.1% → 0.4% |   1 → 6 | `I18n::Base#normalize_keys`                                     | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`                                                               |
| +250.0% |    +5 | 0.1% → 0.4% |   2 → 7 | `Loofah::HTML5::Scrub.prefixed_attribute_name`                  | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                                               |
|  +35.7% |    +5 | 0.9% → 1.1% | 14 → 19 | `Loofah::Scrubber#traverse_conditionally_bottom_up`             | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`                                                  |
| +500.0% |    +5 | 0.1% → 0.4% |   1 → 6 | `Nokogiri::XML::Node#to_format`                                 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`                            |
| +400.0% |    +4 | 0.1% → 0.3% |   1 → 5 | `Loofah::DocumentDecorator#initialize`                          | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |
| +200.0% |    +4 | 0.1% → 0.4% |   2 → 6 | `I18n::Base#normalize_key`                                      | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`                                                               |
|  +66.7% |    +4 | 0.4% → 0.6% |  6 → 10 | `Nokogiri::XML::Node#cdata?`                                    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`                            |
|     new |    +4 | 0.0% → 0.2% |   0 → 4 | `ActionDispatch::Http::MimeNegotiation#params_readable?`        | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/mime_negotiation.rb`                         |
|  +27.3% |    +3 | 0.7% → 0.8% | 11 → 14 | `block in each`                                                 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`                        |
|  +25.0% |    +3 | 0.8% → 0.9% | 12 → 15 | `block (2 levels) in translate`                                 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`                                             |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `Kernel#require`                                                | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/core_ext/kernel.rb`                                        |

##### Unknown

|  Change | Delta |           % | Samples | Function                                                                                | Location    |
| ------: | ----: | ----------: | ------: | --------------------------------------------------------------------------------------- | ----------- |
|  +47.8% |   +11 | 1.5% → 2.0% | 23 → 34 | `block in _app_views_statuses_index_html_erb___4544376073180091116_3128`                | `<unknown>` |
|  +24.0% |    +6 | 1.6% → 1.9% | 25 → 31 | `Array#each`                                                                            | `<unknown>` |
| +200.0% |    +2 | 0.1% → 0.2% |   1 → 3 | `block (2 levels) in _app_views_statuses_index_html_erb___4544376073180091116_3128`     | `<unknown>` |
| +100.0% |    +1 |        0.1% |   1 → 2 | `Time#initialize`                                                                       | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `ActionController::Base#allow_forgery_protection`                                       | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `Kernel#tap`                                                                            | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `ActiveSupport::NumberHelper::NumberConverter#validate_float?`                          | `<unknown>` |
| +100.0% |    +1 |        0.1% |   1 → 2 | `IO#readline`                                                                           | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `ActionController::Base.logger`                                                         | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `ActionController::Base#csrf_token_storage_strategy`                                    | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `ActiveSupport::TaggedLogging#pop_tags`                                                 | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `Dir.glob`                                                                              | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `ActiveSupport::NumberHelper::NumberConverter.namespace`                                | `<unknown>` |

#### Improvements

Functions with the largest decrease in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

| Change | Delta |           % |  Samples | Function                                                            | Location                                                                                          |
| -----: | ----: | ----------: | -------: | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -52.6% |   -71 | 8.5% → 3.8% | 135 → 64 | `Module#extend_object [c function]`                                 | `<unknown>`                                                                                       |
| -61.3% |   -19 | 2.0% → 0.7% |  31 → 12 | `Hash#merge [c function]`                                           | `<unknown>`                                                                                       |
| -90.0% |   -18 | 1.3% → 0.1% |   20 → 2 | `Hash#transform_keys [c function]`                                  | `<unknown>`                                                                                       |
| -51.7% |   -15 | 1.8% → 0.8% |  29 → 14 | `String#gsub! [c function]`                                         | `<unknown>`                                                                                       |
| -82.4% |   -14 | 1.1% → 0.2% |   17 → 3 | `Hash#except [c function]`                                          | `<unknown>`                                                                                       |
| -66.7% |   -14 | 1.3% → 0.4% |   21 → 7 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options`  | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |
| -50.0% |   -13 | 1.6% → 0.8% |  26 → 13 | `Kernel#dup [c function]`                                           | `<unknown>`                                                                                       |
| -60.0% |   -12 | 1.3% → 0.5% |   20 → 8 | `ActionView::OutputBuffer#<<`                                       | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`                              |
| -62.5% |   -10 | 1.0% → 0.4% |   16 → 6 | `Nokogiri::XML::DocumentFragment.new`                               | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`  |
| -66.7% |   -10 | 0.9% → 0.3% |   15 → 5 | `Nokogiri::XML::NodeSet#to_html`                                    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`           |
| -50.0% |    -8 | 1.0% → 0.5% |   16 → 8 | `Nokogiri::XML::Document#decorators`                                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`           |
| -12.0% |    -6 | 3.2% → 2.6% |  50 → 44 | `Digest::Base#<< [c function]`                                      | `<unknown>`                                                                                       |
| -85.7% |    -6 | 0.4% → 0.1% |    7 → 1 | `Hash#merge! [c function]`                                          | `<unknown>`                                                                                       |
| -85.7% |    -6 | 0.4% → 0.1% |    7 → 1 | `ActionView::Helpers::TagHelper::TagBuilder#content_tag_string`     | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`                   |
| -85.7% |    -6 | 0.4% → 0.1% |    7 → 1 | `ActionView::Helpers::UrlHelper#convert_options_to_data_attributes` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb`                   |
| -50.0% |    -6 | 0.8% → 0.4% |   12 → 6 | `I18n::Backend::Base#translate`                                     | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb`                                     |
| -71.4% |    -5 | 0.4% → 0.1% |    7 → 2 | `ERB::Util.html_escape [c function]`                                | `<unknown>`                                                                                       |
| -83.3% |    -5 | 0.4% → 0.1% |    6 → 1 | `Integer#upto [c function]`                                         | `<unknown>`                                                                                       |
| -83.3% |    -5 | 0.4% → 0.1% |    6 → 1 | `Loofah::HTML5::Scrub.scrub_uri_attribute`                          | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                                  |
| -83.3% |    -5 | 0.4% → 0.1% |    6 → 1 | `Nokogiri::XML::Node#attributes`                                    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`               |

##### Native

|  Change | Delta |           % |  Samples | Function                                    | Location    |
| ------: | ----: | ----------: | -------: | ------------------------------------------- | ----------- |
|  -52.6% |   -71 | 8.5% → 3.8% | 135 → 64 | `Module#extend_object [c function]`         | `<unknown>` |
|  -61.3% |   -19 | 2.0% → 0.7% |  31 → 12 | `Hash#merge [c function]`                   | `<unknown>` |
|  -90.0% |   -18 | 1.3% → 0.1% |   20 → 2 | `Hash#transform_keys [c function]`          | `<unknown>` |
|  -51.7% |   -15 | 1.8% → 0.8% |  29 → 14 | `String#gsub! [c function]`                 | `<unknown>` |
|  -82.4% |   -14 | 1.1% → 0.2% |   17 → 3 | `Hash#except [c function]`                  | `<unknown>` |
|  -50.0% |   -13 | 1.6% → 0.8% |  26 → 13 | `Kernel#dup [c function]`                   | `<unknown>` |
|  -12.0% |    -6 | 3.2% → 2.6% |  50 → 44 | `Digest::Base#<< [c function]`              | `<unknown>` |
|  -85.7% |    -6 | 0.4% → 0.1% |    7 → 1 | `Hash#merge! [c function]`                  | `<unknown>` |
|  -71.4% |    -5 | 0.4% → 0.1% |    7 → 2 | `ERB::Util.html_escape [c function]`        | `<unknown>` |
|  -83.3% |    -5 | 0.4% → 0.1% |    6 → 1 | `Integer#upto [c function]`                 | `<unknown>` |
|  -80.0% |    -4 | 0.3% → 0.1% |    5 → 1 | `Hash#initialize_copy [c function]`         | `<unknown>` |
|  -57.1% |    -4 | 0.4% → 0.2% |    7 → 3 | `Kernel#public_send [c function]`           | `<unknown>` |
|  -40.0% |    -4 | 0.6% → 0.4% |   10 → 6 | `Nokogiri::XML::Attr#value= [c function]`   | `<unknown>` |
| removed |    -4 | 0.3% → 0.0% |    4 → 0 | `OpenSSL::Random.random_bytes [c function]` | `<unknown>` |
|  -37.5% |    -3 | 0.5% → 0.3% |    8 → 5 | `File.file? [c function]`                   | `<unknown>` |
| removed |    -3 | 0.2% → 0.0% |    3 → 0 | `Regexp#match [c function]`                 | `<unknown>` |
|  -66.7% |    -2 | 0.2% → 0.1% |    3 → 1 | `Array#[] [c function]`                     | `<unknown>` |
|  -40.0% |    -2 | 0.3% → 0.2% |    5 → 3 | `Array#compact [c function]`                | `<unknown>` |
|  -50.0% |    -2 | 0.3% → 0.1% |    4 → 2 | `CGI::Escape#unescapeHTML [c function]`     | `<unknown>` |
|  -66.7% |    -2 | 0.2% → 0.1% |    3 → 1 | `Encoding.find [c function]`                | `<unknown>` |

##### Third-party

|  Change | Delta |           % | Samples | Function                                                                                                   | Location                                                                                          |
| ------: | ----: | ----------: | ------: | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
|  -66.7% |   -14 | 1.3% → 0.4% |  21 → 7 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options`                                         | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |
|  -60.0% |   -12 | 1.3% → 0.5% |  20 → 8 | `ActionView::OutputBuffer#<<`                                                                              | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`                              |
|  -62.5% |   -10 | 1.0% → 0.4% |  16 → 6 | `Nokogiri::XML::DocumentFragment.new`                                                                      | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`  |
|  -66.7% |   -10 | 0.9% → 0.3% |  15 → 5 | `Nokogiri::XML::NodeSet#to_html`                                                                           | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`           |
|  -50.0% |    -8 | 1.0% → 0.5% |  16 → 8 | `Nokogiri::XML::Document#decorators`                                                                       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`           |
|  -85.7% |    -6 | 0.4% → 0.1% |   7 → 1 | `ActionView::Helpers::TagHelper::TagBuilder#content_tag_string`                                            | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`                   |
|  -85.7% |    -6 | 0.4% → 0.1% |   7 → 1 | `ActionView::Helpers::UrlHelper#convert_options_to_data_attributes`                                        | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb`                   |
|  -50.0% |    -6 | 0.8% → 0.4% |  12 → 6 | `I18n::Backend::Base#translate`                                                                            | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb`                                     |
|  -83.3% |    -5 | 0.4% → 0.1% |   6 → 1 | `Loofah::HTML5::Scrub.scrub_uri_attribute`                                                                 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                                  |
|  -83.3% |    -5 | 0.4% → 0.1% |   6 → 1 | `Nokogiri::XML::Node#attributes`                                                                           | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`               |
|  -71.4% |    -5 | 0.4% → 0.1% |   7 → 2 | `Rails::HTML::PermitScrubber#scrub`                                                                        | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`                   |
|  -71.4% |    -5 | 0.4% → 0.1% |   7 → 2 | `Rails::HTML::Concern::Serializer::UTF8Encode#serialize`                                                   | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`                   |
| removed |    -4 | 0.3% → 0.0% |   4 → 0 | `Rails::HTML::PermitScrubber#initialize`                                                                   | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`                   |
|  -16.7% |    -4 | 1.5% → 1.2% | 24 → 20 | `Nokogiri::XML::NodeSet#each`                                                                              | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`           |
| removed |    -4 | 0.3% → 0.0% |   4 → 0 | `I18n::Utils.except`                                                                                       | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/utils.rb`                                            |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `block in parse`                                                                                           | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb`                  |
|  -60.0% |    -3 | 0.3% → 0.1% |   5 → 2 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#parameterize_args` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`                |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `block in define_url_helper`                                                                               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`                |
|  -75.0% |    -3 | 0.3% → 0.1% |   4 → 1 | `ActiveSupport::CoreExt::ERBUtil#html_escape`                                                              | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/erb/util.rb`              |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `ActionView::Helpers::TagHelper::TagBuilder#tag_option`                                                    | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`                   |

##### Unknown

|  Change | Delta |           % | Samples | Function                                                 | Location    |
| ------: | ----: | ----------: | ------: | -------------------------------------------------------- | ----------- |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `ActionView::Helpers::ControllerHelper#response`         | `<unknown>` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `ActiveSupport::NumberHelper::NumberConverter#namespace` | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<compiled>`                                             | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ActionController::Metal#session`                        | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ActionController::Base#default_url_options`             | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ActionView::LookupContext::Accessors#formats=`          | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `Array#select`                                           | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ActionDispatch::Callbacks#__callbacks`                  | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `Hash#initialize`                                        | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `AbstractController::Base.config`                        | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ActionController::Base._renderers`                      | `<unknown>` |

#### Lines

Lines with the largest change in contribution to each function's self samples.

##### `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb`)

| Change | Delta |             % | Samples | Location                                                                                                          |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------------------------------------------------------------------- |
|    new |   +19 | 0.0% → 100.0% |  0 → 19 | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb:37` |

##### `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

|  Change | Delta |      % | Samples | Location                                                         |
| ------: | ----: | -----: | ------: | ---------------------------------------------------------------- |
| +157.1% |   +11 | 100.0% |  7 → 18 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:48` |

##### `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

| Change | Delta |      % | Samples | Location |
| -----: | ----: | -----: | ------: | -------- |
| +47.8% |   +11 | 100.0% | 23 → 34 | 29       |

##### `Loofah::ScrubBehavior.resolve_scrubber` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

|  Change | Delta |      % | Samples | Location                                                         |
| ------: | ----: | -----: | ------: | ---------------------------------------------------------------- |
| +700.0% |    +7 | 100.0% |   1 → 8 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:66` |

##### `Nokogiri::HTML5::Node#write_to` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`)

| Change | Delta |      % | Samples | Location                                                                                 |
| -----: | ----: | -----: | ------: | ---------------------------------------------------------------------------------------- |
| +38.9% |    +7 | 100.0% | 18 → 25 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:68` |

##### `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`)

|  Change | Delta |      % | Samples | Location                                                                            |
| ------: | ----: | -----: | ------: | ----------------------------------------------------------------------------------- |
| +350.0% |    +7 | 100.0% |   2 → 9 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:172` |

##### `Rails::HTML::PermitScrubber#skip_node?` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`)

|  Change | Delta |      % | Samples | Location                                                                           |
| ------: | ----: | -----: | ------: | ---------------------------------------------------------------------------------- |
| +116.7% |    +7 | 100.0% |  6 → 13 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:89` |

##### `Array#each` (`<unknown>`)

| Change | Delta |      % | Samples | Location |
| -----: | ----: | -----: | ------: | -------- |
| +24.0% |    +6 | 100.0% | 25 → 31 | 231      |

##### `block in scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

|  Change | Delta |      % | Samples | Location                                                         |
| ------: | ----: | -----: | ------: | ---------------------------------------------------------------- |
| +300.0% |    +6 | 100.0% |   2 → 8 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:53` |

##### `Nokogiri::HTML5::DocumentFragment#initialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb`)

| Change | Delta |      % | Samples | Location                                                                                               |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------------------------------------ |
| +60.0% |    +6 | 100.0% | 10 → 16 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:171` |

##### `Nokogiri::XML::Node#xml?` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`)

| Change | Delta |             % | Samples | Location                                                                                 |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------------------------------------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1274` |

##### `I18n::Base#normalize_keys` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`)

|  Change | Delta |      % | Samples | Location                                             |
| ------: | ----: | -----: | ------: | ---------------------------------------------------- |
| +500.0% |    +5 | 100.0% |   1 → 6 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:401` |

##### `Loofah::HTML5::Scrub.prefixed_attribute_name` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`)

|  Change | Delta |      % | Samples | Location                                                             |
| ------: | ----: | -----: | ------: | -------------------------------------------------------------------- |
| +250.0% |    +5 | 100.0% |   2 → 7 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:105` |

##### `Loofah::Scrubber#traverse_conditionally_bottom_up` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`)

| Change | Delta |      % | Samples | Location                                                          |
| -----: | ----: | -----: | ------: | ----------------------------------------------------------------- |
| +35.7% |    +5 | 100.0% | 14 → 19 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb:138` |

##### `Nokogiri::XML::Node#to_format` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`)

|  Change | Delta |      % | Samples | Location                                                                                 |
| ------: | ----: | -----: | ------: | ---------------------------------------------------------------------------------------- |
| +500.0% |    +5 | 100.0% |   1 → 6 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1679` |

##### `Loofah::DocumentDecorator#initialize` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

|  Change | Delta |      % | Samples | Location                                                          |
| ------: | ----: | -----: | ------: | ----------------------------------------------------------------- |
| +400.0% |    +4 | 100.0% |   1 → 5 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:130` |

##### `I18n::Base#normalize_key` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`)

|  Change | Delta |      % | Samples | Location                                             |
| ------: | ----: | -----: | ------: | ---------------------------------------------------- |
| +200.0% |    +4 | 100.0% |   2 → 6 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:492` |

##### `Nokogiri::XML::Node#cdata?` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`)

| Change | Delta |      % | Samples | Location                                                                                 |
| -----: | ----: | -----: | ------: | ---------------------------------------------------------------------------------------- |
| +66.7% |    +4 | 100.0% |  6 → 10 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1269` |

##### `ActionDispatch::Http::MimeNegotiation#params_readable?` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/mime_negotiation.rb`)

| Change | Delta |             % | Samples | Location                                                                                   |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------ |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/mime_negotiation.rb:227` |

##### `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`)

| Change | Delta |      % | Samples | Location                                                                                    |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------------------------- |
| +27.3% |    +3 | 100.0% | 11 → 14 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:238` |

##### `block (2 levels) in translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`)

| Change | Delta |      % | Samples | Location                                                              |
| -----: | ----: | -----: | ------: | --------------------------------------------------------------------- |
| +25.0% |    +3 | 100.0% | 12 → 15 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:63` |

##### `Kernel#require` (`/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/core_ext/kernel.rb`)

| Change | Delta |             % | Samples | Location                                                                   |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/core_ext/kernel.rb:43` |

##### `block (2 levels) in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

|  Change | Delta |      % | Samples | Location |
| ------: | ----: | -----: | ------: | -------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | 19       |

##### `Time#initialize` (`<unknown>`)

|  Change | Delta |      % | Samples | Location |
| ------: | ----: | -----: | ------: | -------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | 453      |

##### `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

| Change | Delta |             % | Samples | Location |
| -----: | ----: | ------------: | ------: | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | 33       |

##### `ActionController::Base#allow_forgery_protection` (`<unknown>`)

| Change | Delta |             % | Samples | Location |
| -----: | ----: | ------------: | ------: | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | 86       |

##### `Kernel#tap` (`<unknown>`)

| Change | Delta |             % | Samples | Location |
| -----: | ----: | ------------: | ------: | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | 93       |

##### `ActiveSupport::NumberHelper::NumberConverter#validate_float?` (`<unknown>`)

| Change | Delta |             % | Samples | Location |
| -----: | ----: | ------------: | ------: | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | 17       |

##### `IO#readline` (`<unknown>`)

|  Change | Delta |      % | Samples | Location |
| ------: | ----: | -----: | ------: | -------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | 135      |

##### `ActionController::Base.logger` (`<unknown>`)

| Change | Delta |             % | Samples | Location |
| -----: | ----: | ------------: | ------: | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | 12       |

##### `ActionController::Base#csrf_token_storage_strategy` (`<unknown>`)

| Change | Delta |             % | Samples | Location |
| -----: | ----: | ------------: | ------: | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | 106      |

##### `ActiveSupport::TaggedLogging#pop_tags` (`<unknown>`)

| Change | Delta |             % | Samples | Location |
| -----: | ----: | ------------: | ------: | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | 139      |

##### `Dir.glob` (`<unknown>`)

| Change | Delta |             % | Samples | Location |
| -----: | ----: | ------------: | ------: | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | 413      |

##### `ActiveSupport::NumberHelper::NumberConverter.namespace` (`<unknown>`)

| Change | Delta |             % | Samples | Location |
| -----: | ----: | ------------: | ------: | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | 14       |

##### `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`)

| Change | Delta |      % | Samples | Location                                                                                                    |
| -----: | ----: | -----: | ------: | ----------------------------------------------------------------------------------------------------------- |
| -66.7% |   -14 | 100.0% |  21 → 7 | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb:164 → 167` |

##### `ActionView::OutputBuffer#<<` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`)

| Change | Delta |      % | Samples | Location                                                                |
| -----: | ----: | -----: | ------: | ----------------------------------------------------------------------- |
| -60.0% |   -12 | 100.0% |  20 → 8 | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb:52` |

##### `Nokogiri::XML::DocumentFragment.new` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`)

| Change | Delta |      % | Samples | Location                                                                                            |
| -----: | ----: | -----: | ------: | --------------------------------------------------------------------------------------------------- |
| -62.5% |   -10 | 100.0% |  16 → 6 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb:46` |

##### `Nokogiri::XML::NodeSet#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`)

| Change | Delta |      % | Samples | Location                                                                                    |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------------------------- |
| -66.7% |   -10 | 100.0% |  15 → 5 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:356` |

##### `Nokogiri::XML::Document#decorators` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`)

| Change | Delta |      % | Samples | Location                                                                                    |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------------------------- |
| -50.0% |    -8 | 100.0% |  16 → 8 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:372` |

##### `ActionView::Helpers::TagHelper::TagBuilder#content_tag_string` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`)

| Change | Delta |      % | Samples | Location                                                                            |
| -----: | ----: | -----: | ------: | ----------------------------------------------------------------------------------- |
| -85.7% |    -6 | 100.0% |   7 → 1 | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:233` |

##### `ActionView::Helpers::UrlHelper#convert_options_to_data_attributes` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb`)

| Change | Delta |      % | Samples | Location                                                                            |
| -----: | ----: | -----: | ------: | ----------------------------------------------------------------------------------- |
| -85.7% |    -6 | 100.0% |   7 → 1 | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb:720` |

##### `I18n::Backend::Base#translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb`)

| Change | Delta |      % | Samples | Location                                                         |
| -----: | ----: | -----: | ------: | ---------------------------------------------------------------- |
| -50.0% |    -6 | 100.0% |  12 → 6 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb:69` |

##### `Loofah::HTML5::Scrub.scrub_uri_attribute` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`)

| Change | Delta |      % | Samples | Location                                                             |
| -----: | ----: | -----: | ------: | -------------------------------------------------------------------- |
| -83.3% |    -5 | 100.0% |   6 → 1 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:292` |

##### `Nokogiri::XML::Node#attributes` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`)

| Change | Delta |      % | Samples | Location                                                                                |
| -----: | ----: | -----: | ------: | --------------------------------------------------------------------------------------- |
| -83.3% |    -5 | 100.0% |   6 → 1 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:741` |

##### `Rails::HTML::PermitScrubber#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`)

| Change | Delta |      % | Samples | Location                                                                           |
| -----: | ----: | -----: | ------: | ---------------------------------------------------------------------------------- |
| -71.4% |    -5 | 100.0% |   7 → 2 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:80` |

##### `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`)

| Change | Delta |      % | Samples | Location                                                                            |
| -----: | ----: | -----: | ------: | ----------------------------------------------------------------------------------- |
| -71.4% |    -5 | 100.0% |   7 → 2 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:193` |

##### `Rails::HTML::PermitScrubber#initialize` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`)

|  Change | Delta |             % | Samples | Location                                                                           |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------------------------------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:56` |

##### `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`)

| Change | Delta |      % | Samples | Location                                                                                    |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------------------------- |
| -16.7% |    -4 | 100.0% | 24 → 20 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:240` |

##### `I18n::Utils.except` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/utils.rb`)

|  Change | Delta |             % | Samples | Location                                                 |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/utils.rb:9` |

##### `block in parse` (`/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb`)

|  Change | Delta |            % | Samples | Location                                                                             |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------------------ |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb:473` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb:380` |

##### `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#parameterize_args` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`)

| Change | Delta |      % | Samples | Location                                                                               |
| -----: | ----: | -----: | ------: | -------------------------------------------------------------------------------------- |
| -60.0% |    -3 | 100.0% |   5 → 2 | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:256` |

##### `block in define_url_helper` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`)

|  Change | Delta |             % | Samples | Location                                                                               |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:344` |

##### `ActiveSupport::CoreExt::ERBUtil#html_escape` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/erb/util.rb`)

| Change | Delta |      % | Samples | Location                                                                                |
| -----: | ----: | -----: | ------: | --------------------------------------------------------------------------------------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/erb/util.rb:17` |

##### `ActionView::Helpers::TagHelper::TagBuilder#tag_option` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`)

|  Change | Delta |             % | Samples | Location                                                                            |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:310` |

##### `ActionView::Helpers::ControllerHelper#response` (`<unknown>`)

|  Change | Delta |             % | Samples | Location |
| ------: | ----: | ------------: | ------: | -------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | 18       |

##### `ActiveSupport::NumberHelper::NumberConverter#namespace` (`<unknown>`)

|  Change | Delta |             % | Samples | Location |
| ------: | ----: | ------------: | ------: | -------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | 14       |

##### `<compiled>` (`<unknown>`)

|  Change | Delta |             % | Samples | Location |
| ------: | ----: | ------------: | ------: | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | 4        |

##### `ActionController::Metal#session` (`<unknown>`)

|  Change | Delta |             % | Samples | Location |
| ------: | ----: | ------------: | ------: | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | 176      |

##### `ActionController::Base#default_url_options` (`<unknown>`)

|  Change | Delta |             % | Samples | Location |
| ------: | ----: | ------------: | ------: | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | 100      |

##### `ActionView::LookupContext::Accessors#formats=` (`<unknown>`)

|  Change | Delta |             % | Samples | Location |
| ------: | ----: | ------------: | ------: | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | 34       |

##### `Array#select` (`<unknown>`)

|  Change | Delta |             % | Samples | Location |
| ------: | ----: | ------------: | ------: | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | 276      |

##### `ActionDispatch::Callbacks#__callbacks` (`<unknown>`)

|  Change | Delta |             % | Samples | Location |
| ------: | ----: | ------------: | ------: | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | 70       |

##### `Hash#initialize` (`<unknown>`)

|  Change | Delta |             % | Samples | Location |
| ------: | ----: | ------------: | ------: | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | 39       |

##### `AbstractController::Base.config` (`<unknown>`)

|  Change | Delta |             % | Samples | Location |
| ------: | ----: | ------------: | ------: | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | 49       |

##### `ActionController::Base._renderers` (`<unknown>`)

|  Change | Delta |             % | Samples | Location |
| ------: | ----: | ------------: | ------: | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | 43       |

### Total samples

#### Regressions

Functions with the largest increase in samples collected within the function and its callees, excluding recursive calls. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |           % |       Samples | Function                                                                 | Location                                                                                                       |
| ------: | ----: | ----------: | ------------: | ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
|   +5.1% |   +80 |       99.9% | 1,582 → 1,662 | `<main>`                                                                 | `./profile.rb`                                                                                                 |
| +138.9% |   +50 | 2.3% → 5.2% |       36 → 86 | `Kernel.require [c function]`                                            | `<unknown>`                                                                                                    |
| +108.3% |   +26 | 1.5% → 3.0% |       24 → 50 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`          | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |
|  +26.3% |   +26 | 6.3% → 7.5% |      99 → 125 | `Nokogiri::HTML5::Node#write_to`                                         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`                          |
|  +48.0% |   +24 | 3.2% → 4.4% |       50 → 74 | `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` | `<unknown>`                                                                                                    |
| +275.0% |   +22 | 0.5% → 1.8% |        8 → 30 | `ActionView::Helpers::UrlHelper#link_to`                                 | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb`                                |
|  +28.6% |   +18 | 4.0% → 4.9% |       63 → 81 | `Nokogiri::Gumbo.fragment [c function]`                                  | `<unknown>`                                                                                                    |
| +360.0% |   +18 | 0.3% → 1.4% |        5 → 23 | `I18n::Base#normalize_keys`                                              | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`                                                               |
| +300.0% |   +18 | 0.4% → 1.4% |        6 → 24 | `I18n::Backend::Simple::Implementation#lookup`                           | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/simple.rb`                                                |
| +225.0% |   +18 | 0.5% → 1.6% |        8 → 26 | `Loofah::ScrubBehavior::Node#scrub!`                                     | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |
|  +30.9% |   +17 | 3.5% → 4.3% |       55 → 72 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse`                       | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |
|  +27.5% |   +14 | 3.2% → 3.9% |       51 → 65 | `Nokogiri::HTML4::Document.new [c function]`                             | `<unknown>`                                                                                                    |
|  +26.4% |   +14 | 3.3% → 4.0% |       53 → 67 | `Nokogiri::XML::Node#html_standard_serialize [c function]`               | `<unknown>`                                                                                                    |
|  +87.5% |   +14 | 1.0% → 1.8% |       16 → 30 | `String#gsub [c function]`                                               | `<unknown>`                                                                                                    |
|  +33.3% |   +12 | 2.3% → 2.9% |       36 → 48 | `Rails::HTML::PermitScrubber#scrub`                                      | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`                                |
| +137.5% |   +11 | 0.5% → 1.1% |        8 → 19 | `ActionDispatch::Journey::Router::Utils.escape_segment`                  | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb`                          |
| +137.5% |   +11 | 0.5% → 1.1% |        8 → 19 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape_segment`      | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb`                          |
| +137.5% |   +11 | 0.5% → 1.1% |        8 → 19 | `ActionDispatch::Journey::Format::Parameter#escape`                      | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb`                              |
| +137.5% |   +11 | 0.5% → 1.1% |        8 → 19 | `block in <class:Format>`                                                | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb`                              |
|  +84.6% |   +11 | 0.8% → 1.4% |       13 → 24 | `block in evaluate`                                                      | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb`                              |

##### Native

|  Change | Delta |           % | Samples | Function                                                   | Location    |
| ------: | ----: | ----------: | ------: | ---------------------------------------------------------- | ----------- |
| +138.9% |   +50 | 2.3% → 5.2% | 36 → 86 | `Kernel.require [c function]`                              | `<unknown>` |
|  +28.6% |   +18 | 4.0% → 4.9% | 63 → 81 | `Nokogiri::Gumbo.fragment [c function]`                    | `<unknown>` |
|  +27.5% |   +14 | 3.2% → 3.9% | 51 → 65 | `Nokogiri::HTML4::Document.new [c function]`               | `<unknown>` |
|  +26.4% |   +14 | 3.3% → 4.0% | 53 → 67 | `Nokogiri::XML::Node#html_standard_serialize [c function]` | `<unknown>` |
|  +87.5% |   +14 | 1.0% → 1.8% | 16 → 30 | `String#gsub [c function]`                                 | `<unknown>` |
| +200.0% |   +10 | 0.3% → 0.9% |  5 → 15 | `Kernel#lambda [c function]`                               | `<unknown>` |
|  +62.5% |   +10 | 1.0% → 1.6% | 16 → 26 | `Nokogiri::XML::Node#children [c function]`                | `<unknown>` |
| +133.3% |    +8 | 0.4% → 0.8% |  6 → 14 | `IO#read [c function]`                                     | `<unknown>` |
| +266.7% |    +8 | 0.2% → 0.7% |  3 → 11 | `Random.urandom [c function]`                              | `<unknown>` |
| +175.0% |    +7 | 0.3% → 0.7% |  4 → 11 | `Hash#fetch [c function]`                                  | `<unknown>` |
| +350.0% |    +7 | 0.1% → 0.5% |   2 → 9 | `Nokogiri::XML::Node#internal_subset [c function]`         | `<unknown>` |
|  +35.0% |    +7 | 1.3% → 1.6% | 20 → 27 | `String#split [c function]`                                | `<unknown>` |
| +233.3% |    +7 | 0.2% → 0.6% |  3 → 10 | `StringIO.new [c function]`                                | `<unknown>` |
| +100.0% |    +5 | 0.3% → 0.6% |  5 → 10 | `Array#flatten [c function]`                               | `<unknown>` |
| +133.3% |    +4 | 0.2% → 0.4% |   3 → 7 | `File.directory? [c function]`                             | `<unknown>` |
| +400.0% |    +4 | 0.1% → 0.3% |   1 → 5 | `Kernel#block_given? [c function]`                         | `<unknown>` |
| +200.0% |    +4 | 0.1% → 0.4% |   2 → 6 | `StringIO#initialize [c function]`                         | `<unknown>` |
|     new |    +4 | 0.0% → 0.2% |   0 → 4 | `Kernel#Array [c function]`                                | `<unknown>` |
| +150.0% |    +3 | 0.1% → 0.3% |   2 → 5 | `Array#initialize_copy [c function]`                       | `<unknown>` |
|  +23.1% |    +3 | 0.8% → 1.0% | 13 → 16 | `Array#join [c function]`                                  | `<unknown>` |

##### Third-party

|  Change | Delta |           % |  Samples | Function                                                            | Location                                                                                                       |
| ------: | ----: | ----------: | -------: | ------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| +108.3% |   +26 | 1.5% → 3.0% |  24 → 50 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`     | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |
|  +26.3% |   +26 | 6.3% → 7.5% | 99 → 125 | `Nokogiri::HTML5::Node#write_to`                                    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`                          |
| +275.0% |   +22 | 0.5% → 1.8% |   8 → 30 | `ActionView::Helpers::UrlHelper#link_to`                            | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb`                                |
| +360.0% |   +18 | 0.3% → 1.4% |   5 → 23 | `I18n::Base#normalize_keys`                                         | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`                                                               |
| +300.0% |   +18 | 0.4% → 1.4% |   6 → 24 | `I18n::Backend::Simple::Implementation#lookup`                      | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/simple.rb`                                                |
| +225.0% |   +18 | 0.5% → 1.6% |   8 → 26 | `Loofah::ScrubBehavior::Node#scrub!`                                | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |
|  +30.9% |   +17 | 3.5% → 4.3% |  55 → 72 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse`                  | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |
|  +33.3% |   +12 | 2.3% → 2.9% |  36 → 48 | `Rails::HTML::PermitScrubber#scrub`                                 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`                                |
| +137.5% |   +11 | 0.5% → 1.1% |   8 → 19 | `ActionDispatch::Journey::Router::Utils.escape_segment`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb`                          |
| +137.5% |   +11 | 0.5% → 1.1% |   8 → 19 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape_segment` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb`                          |
| +137.5% |   +11 | 0.5% → 1.1% |   8 → 19 | `ActionDispatch::Journey::Format::Parameter#escape`                 | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb`                              |
| +137.5% |   +11 | 0.5% → 1.1% |   8 → 19 | `block in <class:Format>`                                           | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb`                              |
|  +84.6% |   +11 | 0.8% → 1.4% |  13 → 24 | `block in evaluate`                                                 | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb`                              |
|  +83.3% |   +10 | 0.8% → 1.3% |  12 → 22 | `Nokogiri::HTML5::DocumentFragment#initialize`                      | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb`             |
|  +16.1% |    +9 | 3.5% → 3.9% |  56 → 65 | `Rails::HTML::PermitScrubber#scrub_attribute`                       | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`                                |
|  +61.5% |    +8 | 0.8% → 1.3% |  13 → 21 | `Loofah::HTML5::Scrub.cdata_needs_escaping?`                        | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                                               |
| +266.7% |    +8 | 0.2% → 0.7% |   3 → 11 | `SecureRandom.gen_random_urandom`                                   | `/usr/local/bundle/gems/securerandom-0.4.1/lib/securerandom.rb`                                                |
| +133.3% |    +8 | 0.4% → 0.8% |   6 → 14 | `TZInfo::DataSources::ZoneinfoReader#check_read`                    | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb`                               |
| +116.7% |    +7 | 0.4% → 0.8% |   6 → 13 | `I18n::Base#config`                                                 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`                                                               |
| +700.0% |    +7 | 0.1% → 0.5% |    1 → 8 | `Loofah::ScrubBehavior.resolve_scrubber`                            | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |

##### Unknown

|  Change | Delta |           % | Samples | Function                                                                                     | Location    |
| ------: | ----: | ----------: | ------: | -------------------------------------------------------------------------------------------- | ----------- |
|  +48.0% |   +24 | 3.2% → 4.4% | 50 → 74 | `block in _app_views_statuses_index_html_erb___4544376073180091116_3128`                     | `<unknown>` |
| +700.0% |    +7 | 0.1% → 0.5% |   1 → 8 | `I18n::Base#default_separator`                                                               | `<unknown>` |
| +400.0% |    +4 | 0.1% → 0.3% |   1 → 5 | `block (2 levels) in _app_views_statuses_index_html_erb___4544376073180091116_3128`          | `<unknown>` |
| +200.0% |    +2 | 0.1% → 0.2% |   1 → 3 | `ActiveSupport::BroadcastLogger#info`                                                        | `<unknown>` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `ActionController::Base.logger`                                                              | `<unknown>` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `ActionController::Base#csrf_token_storage_strategy`                                         | `<unknown>` |
| +100.0% |    +1 |        0.1% |   1 → 2 | `Time#initialize`                                                                            | `<unknown>` |
|  +16.7% |    +1 |        0.4% |   6 → 7 | `#<Class:0xffff86726ec0>#_app_views_layouts_application_html_erb___2491431836859781413_3952` | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128`      | `<unknown>` |
|  +33.3% |    +1 |        0.2% |   3 → 4 | `Kernel#tap`                                                                                 | `<unknown>` |
| +100.0% |    +1 |        0.1% |   1 → 2 | `IO#readline`                                                                                | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `ActiveSupport::TaggedLogging#pop_tags`                                                      | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `Dir.glob`                                                                                   | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `ActiveSupport::NumberHelper::NumberConverter.namespace`                                     | `<unknown>` |

#### Improvements

Functions with the largest decrease in samples collected within the function and its callees, excluding recursive calls. Categories account for at least 1.0% of self samples on the base or the current side.

| Change | Delta |             % |   Samples | Function                                                           | Location                                                                                          |
| -----: | ----: | ------------: | --------: | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| -29.6% |   -79 | 16.9% → 11.3% | 267 → 188 | `Array#each`                                                       | `<unknown>`                                                                                       |
| -52.6% |   -71 |   8.5% → 3.8% |  135 → 64 | `Module#extend_object [c function]`                                | `<unknown>`                                                                                       |
| -49.6% |   -70 |   8.9% → 4.3% |  141 → 71 | `Kernel#extend [c function]`                                       | `<unknown>`                                                                                       |
| -49.3% |   -70 |   9.0% → 4.3% |  142 → 72 | `block (2 levels) in decorate`                                     | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`           |
| -73.5% |   -25 |   2.1% → 0.5% |    34 → 9 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |
| -72.7% |   -24 |   2.1% → 0.5% |    33 → 9 | `I18n::Backend::Base#translate`                                    | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb`                                     |
| -67.7% |   -21 |   2.0% → 0.6% |   31 → 10 | `Nokogiri::XML::NodeSet#to_html`                                   | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`           |
| -61.3% |   -19 |   2.0% → 0.7% |   31 → 12 | `Hash#merge [c function]`                                          | `<unknown>`                                                                                       |
| -90.5% |   -19 |   1.3% → 0.1% |    21 → 2 | `Hash#symbolize_keys`                                              | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/hash/keys.rb`             |
| -90.0% |   -18 |   1.3% → 0.1% |    20 → 2 | `Hash#transform_keys [c function]`                                 | `<unknown>`                                                                                       |
| -81.8% |   -18 |   1.4% → 0.2% |    22 → 4 | `ActiveSupport::NumberHelper::NumberConverter#format_options`      | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |
| -85.7% |   -18 |   1.3% → 0.2% |    21 → 3 | `I18n::Utils.except`                                               | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/utils.rb`                                            |
| -60.7% |   -17 |   1.8% → 0.7% |   28 → 11 | `ActionView::OutputBuffer#<<`                                      | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`                              |
| -44.4% |   -16 |   2.3% → 1.2% |   36 → 20 | `Kernel#dup [c function]`                                          | `<unknown>`                                                                                       |
| -55.2% |   -16 |   1.8% → 0.8% |   29 → 13 | `I18n::Backend::Fallbacks#translate`                               | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`                                |
| -51.7% |   -15 |   1.8% → 0.8% |   29 → 14 | `String#gsub! [c function]`                                        | `<unknown>`                                                                                       |
| -82.4% |   -14 |   1.1% → 0.2% |    17 → 3 | `Hash#except [c function]`                                         | `<unknown>`                                                                                       |
| -87.5% |   -14 |   1.0% → 0.1% |    16 → 2 | `ActionView::Helpers::NumberHelper#delegate_number_helper_method`  | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`                |
| -33.3% |   -13 |   2.5% → 1.6% |   39 → 26 | `ActionView::Helpers::TagHelper#content_tag`                       | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`                   |
| -34.4% |   -11 |   2.0% → 1.3% |   32 → 21 | `ActionView::Helpers::TagHelper::TagBuilder#content_tag_string`    | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`                   |

##### Native

|  Change | Delta |           % |  Samples | Function                                    | Location    |
| ------: | ----: | ----------: | -------: | ------------------------------------------- | ----------- |
|  -52.6% |   -71 | 8.5% → 3.8% | 135 → 64 | `Module#extend_object [c function]`         | `<unknown>` |
|  -49.6% |   -70 | 8.9% → 4.3% | 141 → 71 | `Kernel#extend [c function]`                | `<unknown>` |
|  -61.3% |   -19 | 2.0% → 0.7% |  31 → 12 | `Hash#merge [c function]`                   | `<unknown>` |
|  -90.0% |   -18 | 1.3% → 0.1% |   20 → 2 | `Hash#transform_keys [c function]`          | `<unknown>` |
|  -44.4% |   -16 | 2.3% → 1.2% |  36 → 20 | `Kernel#dup [c function]`                   | `<unknown>` |
|  -51.7% |   -15 | 1.8% → 0.8% |  29 → 14 | `String#gsub! [c function]`                 | `<unknown>` |
|  -82.4% |   -14 | 1.1% → 0.2% |   17 → 3 | `Hash#except [c function]`                  | `<unknown>` |
| removed |    -8 | 0.5% → 0.0% |    8 → 0 | `Enumerator#each [c function]`              | `<unknown>` |
|  -36.4% |    -8 | 1.4% → 0.8% |  22 → 14 | `Hash#each [c function]`                    | `<unknown>` |
|  -12.0% |    -6 | 3.2% → 2.6% |  50 → 44 | `Digest::Base#<< [c function]`              | `<unknown>` |
|  -85.7% |    -6 | 0.4% → 0.1% |    7 → 1 | `Hash#merge! [c function]`                  | `<unknown>` |
|  -71.4% |    -5 | 0.4% → 0.1% |    7 → 2 | `ERB::Util.html_escape [c function]`        | `<unknown>` |
|  -83.3% |    -5 | 0.4% → 0.1% |    6 → 1 | `Integer#upto [c function]`                 | `<unknown>` |
|  -80.0% |    -4 | 0.3% → 0.1% |    5 → 1 | `Hash#initialize_copy [c function]`         | `<unknown>` |
|  -57.1% |    -4 | 0.4% → 0.2% |    7 → 3 | `Kernel#public_send [c function]`           | `<unknown>` |
|  -40.0% |    -4 | 0.6% → 0.4% |   10 → 6 | `Nokogiri::XML::Attr#value= [c function]`   | `<unknown>` |
| removed |    -4 | 0.3% → 0.0% |    4 → 0 | `OpenSSL::Random.random_bytes [c function]` | `<unknown>` |
|  -37.5% |    -3 | 0.5% → 0.3% |    8 → 5 | `File.file? [c function]`                   | `<unknown>` |
|  -16.7% |    -3 | 1.1% → 0.9% |  18 → 15 | `Hash#each_pair [c function]`               | `<unknown>` |
|  -30.0% |    -3 | 0.6% → 0.4% |   10 → 7 | `Kernel#initialize_dup [c function]`        | `<unknown>` |

##### Third-party

| Change | Delta |             % |       Samples | Function                                                                                                  | Location                                                                                          |
| -----: | ----: | ------------: | ------------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -49.3% |   -70 |   9.0% → 4.3% |      142 → 72 | `block (2 levels) in decorate`                                                                            | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`           |
| -73.5% |   -25 |   2.1% → 0.5% |        34 → 9 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options`                                        | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |
| -72.7% |   -24 |   2.1% → 0.5% |        33 → 9 | `I18n::Backend::Base#translate`                                                                           | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb`                                     |
| -67.7% |   -21 |   2.0% → 0.6% |       31 → 10 | `Nokogiri::XML::NodeSet#to_html`                                                                          | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`           |
| -90.5% |   -19 |   1.3% → 0.1% |        21 → 2 | `Hash#symbolize_keys`                                                                                     | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/hash/keys.rb`             |
| -81.8% |   -18 |   1.4% → 0.2% |        22 → 4 | `ActiveSupport::NumberHelper::NumberConverter#format_options`                                             | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |
| -85.7% |   -18 |   1.3% → 0.2% |        21 → 3 | `I18n::Utils.except`                                                                                      | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/utils.rb`                                            |
| -60.7% |   -17 |   1.8% → 0.7% |       28 → 11 | `ActionView::OutputBuffer#<<`                                                                             | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`                              |
| -55.2% |   -16 |   1.8% → 0.8% |       29 → 13 | `I18n::Backend::Fallbacks#translate`                                                                      | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`                                |
| -87.5% |   -14 |   1.0% → 0.1% |        16 → 2 | `ActionView::Helpers::NumberHelper#delegate_number_helper_method`                                         | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`                |
| -33.3% |   -13 |   2.5% → 1.6% |       39 → 26 | `ActionView::Helpers::TagHelper#content_tag`                                                              | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`                   |
| -34.4% |   -11 |   2.0% → 1.3% |       32 → 21 | `ActionView::Helpers::TagHelper::TagBuilder#content_tag_string`                                           | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`                   |
| -71.4% |   -10 |   0.9% → 0.2% |        14 → 4 | `ActiveSupport::NumberHelper::NumberConverter#default_format_options`                                     | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |
| -62.5% |   -10 |   1.0% → 0.4% |        16 → 6 | `Nokogiri::XML::DocumentFragment.new`                                                                     | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`  |
|  -0.6% |    -9 | 92.2% → 87.3% | 1,460 → 1,451 | `ActionDispatch::Callbacks#call`                                                                          | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb`             |
|  -0.6% |    -9 | 92.2% → 87.3% | 1,460 → 1,451 | `ActionDispatch::DebugExceptions#call`                                                                    | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb`      |
|  -0.6% |    -9 | 92.2% → 87.3% | 1,460 → 1,451 | `ActionDispatch::ShowExceptions#call`                                                                     | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb`       |
| -88.9% |    -8 |   0.6% → 0.1% |         9 → 1 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#optimized_helper` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`                |
| -72.7% |    -8 |   0.7% → 0.2% |        11 → 3 | `ActiveSupport::CoreExt::ERBUtil#html_escape`                                                             | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/erb/util.rb`              |
| -50.0% |    -8 |   1.0% → 0.5% |        16 → 8 | `Nokogiri::XML::Document#decorators`                                                                      | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`           |

##### Unknown

|  Change | Delta |             % |   Samples | Function                                                         | Location    |
| ------: | ----: | ------------: | --------: | ---------------------------------------------------------------- | ----------- |
|  -29.6% |   -79 | 16.9% → 11.3% | 267 → 188 | `Array#each`                                                     | `<unknown>` |
|  -83.3% |   -10 |   0.8% → 0.1% |    12 → 2 | `Integer#times`                                                  | `<unknown>` |
| removed |    -2 |   0.1% → 0.0% |     2 → 0 | `ActionView::ViewPaths#formats=`                                 | `<unknown>` |
| removed |    -2 |   0.1% → 0.0% |     2 → 0 | `ActionView::Helpers::ControllerHelper#response`                 | `<unknown>` |
|  -66.7% |    -2 |   0.2% → 0.1% |     3 → 1 | `ActionController::Base::HelperMethods#protect_against_forgery?` | `<unknown>` |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `<compiled>`                                                     | `<unknown>` |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `ActionController::Base#_renderers`                              | `<unknown>` |
|  -33.3% |    -1 |   0.2% → 0.1% |     3 → 2 | `ActionController::Metal#content_type=`                          | `<unknown>` |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `ActionController::Metal#media_type`                             | `<unknown>` |
|  -50.0% |    -1 |          0.1% |     2 → 1 | `ActionController::Base#allow_forgery_protection`                | `<unknown>` |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `ActionController::Metal#session`                                | `<unknown>` |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `ActionController::Base.default_static_extension`                | `<unknown>` |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `ActionController::Base#default_url_options`                     | `<unknown>` |
|  -16.7% |    -1 |   0.4% → 0.3% |     6 → 5 | `Array#map`                                                      | `<unknown>` |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `ActionView::LookupContext::Accessors#formats=`                  | `<unknown>` |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `Array#select`                                                   | `<unknown>` |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `ActionDispatch::Callbacks#__callbacks`                          | `<unknown>` |
|  -50.0% |    -1 |          0.1% |     2 → 1 | `ActiveSupport::NumberHelper::NumberConverter#namespace`         | `<unknown>` |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `Hash#initialize`                                                | `<unknown>` |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `AbstractController::Base.config`                                | `<unknown>` |

#### Callers

Callers with the largest change in contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can exceed 100% for recursive calls.

##### `Kernel.require [c function]` (`<unknown>`)

| Change | Delta |               % |   Samples | Caller                                | Location                                    |
| -----: | ----: | --------------: | --------: | ------------------------------------- | ------------------------------------------- |
| +87.7% |  +271 | 858.3% → 674.4% | 309 → 580 | `block (2 levels) in replace_require` | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb` |

##### `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb`)

| Change | Delta |                % |   Samples | Caller                                                            | Location                                                                                                       |
| -----: | ----: | ---------------: | --------: | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
|  -9.9% |   -24 | 1012.5% → 438.0% | 243 → 219 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |

##### `Nokogiri::HTML5::Node#write_to` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`)

| Change | Delta |               % |   Samples | Caller                          | Location                                                                            |
| -----: | ----: | --------------: | --------: | ------------------------------- | ----------------------------------------------------------------------------------- |
| +25.2% |   +26 | 104.0% → 103.2% | 103 → 129 | `Nokogiri::XML::Node#serialize` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb` |

##### `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

| Change | Delta |                 % |       Samples | Caller       | Location    |
| -----: | ----: | ----------------: | ------------: | ------------ | ----------- |
|  -1.3% |   -17 | 2580.0% → 1720.3% | 1,290 → 1,273 | `Array#each` | `<unknown>` |

##### `ActionView::Helpers::UrlHelper#link_to` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb`)

| Change | Delta |              % | Samples | Caller                                                                   | Location    |
| -----: | ----: | -------------: | ------: | ------------------------------------------------------------------------ | ----------- |
| -39.1% |   -18 | 575.0% → 93.3% | 46 → 28 | `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` | `<unknown>` |

##### `Nokogiri::Gumbo.fragment [c function]` (`<unknown>`)

| Change | Delta |               % |  Samples | Caller                                         | Location                                                                                           |
| -----: | ----: | --------------: | -------: | ---------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| +33.7% |   +28 | 131.7% → 137.0% | 83 → 111 | `Nokogiri::HTML5::DocumentFragment#initialize` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb` |

##### `I18n::Base#normalize_keys` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`)

|  Change | Delta |      % | Samples | Caller                                         | Location                                                        |
| ------: | ----: | -----: | ------: | ---------------------------------------------- | --------------------------------------------------------------- |
| +360.0% |   +18 | 100.0% |  5 → 23 | `I18n::Backend::Simple::Implementation#lookup` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/simple.rb` |

##### `I18n::Backend::Simple::Implementation#lookup` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/simple.rb`)

| Change | Delta |               % | Samples | Caller                          | Location                                                      |
| -----: | ----: | --------------: | ------: | ------------------------------- | ------------------------------------------------------------- |
| +46.2% |   +12 | 433.3% → 158.3% | 26 → 38 | `I18n::Backend::Base#translate` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb` |

##### `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

| Change | Delta |                 % |   Samples | Caller                                           | Location                                                                        |
| -----: | ----: | ----------------: | --------: | ------------------------------------------------ | ------------------------------------------------------------------------------- |
|  -7.7% |   -24 | 3900.0% → 1107.7% | 312 → 288 | `block in scrub!`                                | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                   |
|  -1.9% |    -7 | 4712.5% → 1423.1% | 377 → 370 | `Rails::HTML::Concern::Scrubber::SafeList#scrub` | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb` |

##### `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

| Change | Delta |               % |   Samples | Caller                  | Location                                             |
| -----: | ----: | --------------: | --------: | ----------------------- | ---------------------------------------------------- |
| +17.5% |   +35 | 363.6% → 326.4% | 200 → 235 | `Loofah.html5_fragment` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah.rb` |

##### `Nokogiri::HTML4::Document.new [c function]` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                             | Location                                                      |
| -----: | ----: | -----: | ------: | -------------------------------------------------- | ------------------------------------------------------------- |
| +27.5% |   +14 | 100.0% | 51 → 65 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |

##### `Nokogiri::XML::Node#html_standard_serialize [c function]` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                           | Location                                                                              |
| -----: | ----: | -----: | ------: | -------------------------------- | ------------------------------------------------------------------------------------- |
| +26.4% |   +14 | 100.0% | 53 → 67 | `Nokogiri::HTML5::Node#write_to` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb` |

##### `String#gsub [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                              | Location                                                                              |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| +180.0% |    +9 | 31.3% → 46.7% |  5 → 14 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape_segment` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb` |
|  +66.7% |    +2 | 18.8% → 16.7% |   3 → 5 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape`         | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb` |
| +100.0% |    +2 | 12.5% → 13.3% |   2 → 4 | `Loofah::HTML5::Scrub.decode_numeric_character_references`          | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                      |
|     new |    +2 |   0.0% → 6.7% |   0 → 2 | `Loofah::HTML5::Scrub.allowed_uri?`                                 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                      |
|  -20.0% |    -1 | 31.3% → 13.3% |   5 → 4 | `block in force_correct_attribute_escaping!`                        | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                      |

##### `Rails::HTML::PermitScrubber#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`)

| Change | Delta |               % |   Samples | Caller                                              | Location                                                      |
| -----: | ----: | --------------: | --------: | --------------------------------------------------- | ------------------------------------------------------------- |
|  -2.8% |    -6 | 600.0% → 437.5% | 216 → 210 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb` |

##### `ActionDispatch::Journey::Router::Utils.escape_segment` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb`)

|  Change | Delta |      % | Samples | Caller                    | Location                                                                          |
| ------: | ----: | -----: | ------: | ------------------------- | --------------------------------------------------------------------------------- |
| +137.5% |   +11 | 100.0% |  8 → 19 | `block in <class:Format>` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb` |

##### `ActionDispatch::Journey::Router::Utils::UriEncoder#escape_segment` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb`)

|  Change | Delta |      % | Samples | Caller                                                  | Location                                                                              |
| ------: | ----: | -----: | ------: | ------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| +137.5% |   +11 | 100.0% |  8 → 19 | `ActionDispatch::Journey::Router::Utils.escape_segment` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb` |

##### `ActionDispatch::Journey::Format::Parameter#escape` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb`)

|  Change | Delta |      % | Samples | Caller              | Location                                                                          |
| ------: | ----: | -----: | ------: | ------------------- | --------------------------------------------------------------------------------- |
| +137.5% |   +11 | 100.0% |  8 → 19 | `block in evaluate` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb` |

##### `block in <class:Format>` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb`)

|  Change | Delta |      % | Samples | Caller                                              | Location                                                                          |
| ------: | ----: | -----: | ------: | --------------------------------------------------- | --------------------------------------------------------------------------------- |
| +137.5% |   +11 | 100.0% |  8 → 19 | `ActionDispatch::Journey::Format::Parameter#escape` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb` |

##### `block in evaluate` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb`)

| Change | Delta |               % | Samples | Caller       | Location    |
| -----: | ----: | --------------: | ------: | ------------ | ----------- |
| +55.0% |   +11 | 153.8% → 129.2% | 20 → 31 | `Array#each` | `<unknown>` |

##### `Kernel#lambda [c function]` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                           | Location                                                                              |
| ------: | ----: | -----: | ------: | -------------------------------- | ------------------------------------------------------------------------------------- |
| +200.0% |   +10 | 100.0% |  5 → 15 | `Nokogiri::HTML5::Node#write_to` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb` |

##### `Nokogiri::XML::Node#children [c function]` (`<unknown>`)

| Change | Delta |               % | Samples | Caller                                              | Location                                                                                         |
| -----: | ----: | --------------: | ------: | --------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| -39.1% |   -25 | 400.0% → 150.0% | 64 → 39 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`                                    |
| -12.5% |    -4 | 200.0% → 107.7% | 32 → 28 | `Nokogiri::XML::DocumentFragment#to_html`           | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb` |
|  -8.8% |    -3 | 212.5% → 119.2% | 34 → 31 | `Loofah::ScrubBehavior::Node#scrub!`                | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                    |

##### `IO#read [c function]` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                           | Location                                                                         |
| ------: | ----: | -----: | ------: | ------------------------------------------------ | -------------------------------------------------------------------------------- |
| +133.3% |    +8 | 100.0% |  6 → 14 | `TZInfo::DataSources::ZoneinfoReader#check_read` | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb` |

##### `Random.urandom [c function]` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                            | Location                                                        |
| ------: | ----: | -----: | ------: | --------------------------------- | --------------------------------------------------------------- |
| +266.7% |    +8 | 100.0% |  3 → 11 | `SecureRandom.gen_random_urandom` | `/usr/local/bundle/gems/securerandom-0.4.1/lib/securerandom.rb` |

##### `Hash#fetch [c function]` (`<unknown>`)

|  Change | Delta |               % | Samples | Caller                                                       | Location                                                                                            |
| ------: | ----: | --------------: | ------: | ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| +100.0% |    +9 | 225.0% → 163.6% |  9 → 18 | `Rack::Request::Env#fetch_header`                            | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/request.rb`                                             |
|  +40.0% |    +4 | 250.0% → 127.3% | 10 → 14 | `ActionController::RequestForgeryProtection#real_csrf_token` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb` |
|  +42.9% |    +3 |  175.0% → 90.9% |  7 → 10 | `ActionDispatch::Request::Session::Options#id`               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/request/session.rb`                    |
| removed |    -1 |    25.0% → 0.0% |   1 → 0 | `Rack::Mime.mime_type`                                       | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/mime.rb`                                                |
| removed |    -1 |    25.0% → 0.0% |   1 → 0 | `I18n::Backend::Fallbacks#translate`                         | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`                                  |

##### `Nokogiri::XML::Node#internal_subset [c function]` (`<unknown>`)

| Change | Delta |                % | Samples | Caller                                  | Location    |
| -----: | ----: | ---------------: | ------: | --------------------------------------- | ----------- |
| +50.0% |   +10 | 1000.0% → 333.3% | 20 → 30 | `Nokogiri::Gumbo.fragment [c function]` | `<unknown>` |

##### `String#split [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                          | Location                                                                                                       |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
|  +62.5% |    +5 | 40.0% → 48.1% |  8 → 13 | `Loofah::HTML5::Scrub.scrub_uri_attribute`                      | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                                               |
|  +27.3% |    +3 | 55.0% → 51.9% | 11 → 14 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |
| removed |    -1 |   5.0% → 0.0% |   1 → 0 | `block (2 levels) in replace_require`                           | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb`                                                                    |

##### `StringIO.new [c function]` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                          | Location                                                                            |
| ------: | ----: | -----: | ------: | ------------------------------- | ----------------------------------------------------------------------------------- |
| +233.3% |    +7 | 100.0% |  3 → 10 | `Nokogiri::XML::Node#serialize` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb` |

##### `Array#flatten [c function]` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                                 | Location                                                           |
| ------: | ----: | -----: | ------: | ------------------------------------------------------ | ------------------------------------------------------------------ |
| +100.0% |    +5 | 100.0% |  5 → 10 | `I18n::Backend::Fallbacks#extract_non_symbol_default!` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb` |

##### `File.directory? [c function]` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                    | Location                                                                              |
| ------: | ----: | -------------: | ------: | ------------------------- | ------------------------------------------------------------------------------------- |
| +100.0% |    +3 | 100.0% → 85.7% |   3 → 6 | `block in enum_timezones` | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_data_source.rb` |
|     new |    +1 |   0.0% → 14.3% |   0 → 1 | `block in expanded`       | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/paths.rb`                            |

##### `Kernel#block_given? [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                           | Location                                                                                |
| ------: | ----: | ------------: | ------: | -------------------------------- | --------------------------------------------------------------------------------------- |
|     new |    +4 |  0.0% → 80.0% |   0 → 4 | `Nokogiri::XML::NodeSet#each`    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `TZInfo::Timestamp.for`          | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/timestamp.rb`                           |
|     new |    +1 |  0.0% → 20.0% |   0 → 1 | `Nokogiri::HTML5::Node#write_to` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`   |

##### `StringIO#initialize [c function]` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                      | Location    |
| ------: | ----: | -----: | ------: | --------------------------- | ----------- |
| +200.0% |    +4 | 100.0% |   2 → 6 | `StringIO.new [c function]` | `<unknown>` |

##### `Kernel#Array [c function]` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                         | Location                                                                                |
| -----: | ----: | -----------: | ------: | ---------------------------------------------- | --------------------------------------------------------------------------------------- |
|    new |    +3 | 0.0% → 75.0% |   0 → 3 | `ActionView::AbstractRenderer#prepend_formats` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/abstract_renderer.rb` |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `ActionDispatch::SSL#flag_cookies_as_secure!`  | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb`         |

##### `Array#initialize_copy [c function]` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                               | Location    |
| ------: | ----: | -----: | ------: | ------------------------------------ | ----------- |
| +150.0% |    +3 | 100.0% |   2 → 5 | `Kernel#initialize_dup [c function]` | `<unknown>` |

##### `Array#join [c function]` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                            | Location                                                                                                       |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
|    new |    +8 |  0.0% → 50.0% |   0 → 8 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`   | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |
| -66.7% |    -6 | 69.2% → 18.8% |   9 → 3 | `Nokogiri::XML::NodeSet#to_html`                                  | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`                        |
| +25.0% |    +1 | 30.8% → 31.3% |   4 → 5 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |

##### `Nokogiri::HTML5::DocumentFragment#initialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb`)

| Change | Delta |               % |  Samples | Caller                                | Location                                                                                         |
| -----: | ----: | --------------: | -------: | ------------------------------------- | ------------------------------------------------------------------------------------------------ |
| +42.1% |   +40 | 791.7% → 613.6% | 95 → 135 | `Nokogiri::XML::DocumentFragment.new` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb` |

##### `Rails::HTML::PermitScrubber#scrub_attribute` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`)

| Change | Delta |               % | Samples | Caller                      | Location                                                                        |
| -----: | ----: | --------------: | ------: | --------------------------- | ------------------------------------------------------------------------------- |
|  +2.2% |    +2 | 162.5% → 143.1% | 91 → 93 | `block in scrub_attributes` | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb` |

##### `Loofah::HTML5::Scrub.cdata_needs_escaping?` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`)

| Change | Delta |      % | Samples | Caller                              | Location                                                                        |
| -----: | ----: | -----: | ------: | ----------------------------------- | ------------------------------------------------------------------------------- |
| +61.5% |    +8 | 100.0% | 13 → 21 | `Rails::HTML::PermitScrubber#scrub` | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb` |

##### `SecureRandom.gen_random_urandom` (`/usr/local/bundle/gems/securerandom-0.4.1/lib/securerandom.rb`)

|  Change | Delta |      % | Samples | Caller                           | Location                                        |
| ------: | ----: | -----: | ------: | -------------------------------- | ----------------------------------------------- |
| +266.7% |    +8 | 100.0% |  3 → 11 | `Random::Formatter#random_bytes` | `/usr/local/lib/ruby/3.4.0/random/formatter.rb` |

##### `TZInfo::DataSources::ZoneinfoReader#check_read` (`/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb`)

| Change | Delta |              % | Samples | Caller                                      | Location                                                                         |
| -----: | ----: | -------------: | ------: | ------------------------------------------- | -------------------------------------------------------------------------------- |
|    new |    +5 |   0.0% → 35.7% |   0 → 5 | `TZInfo::DataSources::ZoneinfoReader#parse` | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb` |
| +50.0% |    +3 | 100.0% → 64.3% |   6 → 9 | `block in parse`                            | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb` |

##### `I18n::Base#config` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`)

|  Change | Delta |             % | Samples | Caller                         | Location                                         |
| ------: | ----: | ------------: | ------: | ------------------------------ | ------------------------------------------------ |
| +500.0% |    +5 | 16.7% → 46.2% |   1 → 6 | `I18n::Base#default_separator` | `<unknown>`                                      |
|  +50.0% |    +2 | 66.7% → 46.2% |   4 → 6 | `I18n::Base#translate`         | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb` |

##### `Loofah::ScrubBehavior.resolve_scrubber` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

|  Change | Delta |      % | Samples | Caller                               | Location                                                      |
| ------: | ----: | -----: | ------: | ------------------------------------ | ------------------------------------------------------------- |
| +700.0% |    +7 | 100.0% |   1 → 8 | `Loofah::ScrubBehavior::Node#scrub!` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |

##### `I18n::Base#default_separator` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                      | Location                                         |
| ------: | ----: | -----: | ------: | --------------------------- | ------------------------------------------------ |
| +700.0% |    +7 | 100.0% |   1 → 8 | `I18n::Base#normalize_keys` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb` |

##### `block (2 levels) in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

|  Change | Delta |               % | Samples | Caller       | Location    |
| ------: | ----: | --------------: | ------: | ------------ | ----------- |
| +112.5% |    +9 | 800.0% → 340.0% |  8 → 17 | `Array#each` | `<unknown>` |

##### `ActiveSupport::BroadcastLogger#info` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                         | Location                                                         |
| ------: | ----: | -----: | ------: | ------------------------------ | ---------------------------------------------------------------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `Rails::Rack::Logger#call_app` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb` |

##### `ActionController::Base.logger` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                   | Location                                                                          |
| -----: | ----: | ------------: | ------: | ---------------------------------------- | --------------------------------------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `ActionController::LogSubscriber#logger` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/log_subscriber.rb` |

##### `ActionController::Base#csrf_token_storage_strategy` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                     | Location                                                                                            |
| -----: | ----: | ------------: | ------: | -------------------------- | --------------------------------------------------------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `block in real_csrf_token` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb` |

##### `Time#initialize` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                   | Location    |
| ------: | ----: | -----: | ------: | ------------------------ | ----------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `Class#new [c function]` | `<unknown>` |

##### `#<Class:0xffff86726ec0>#_app_views_layouts_application_html_erb___2491431836859781413_3952` (`<unknown>`)

| Change | Delta |               % | Samples | Caller                            | Location    |
| -----: | ----: | --------------: | ------: | --------------------------------- | ----------- |
| -23.9% |   -11 | 766.7% → 500.0% | 46 → 35 | `Kernel#public_send [c function]` | `<unknown>` |

##### `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

| Change | Delta |                % |       Samples | Caller                            | Location    |
| -----: | ----: | ---------------: | ------------: | --------------------------------- | ----------- |
|  -1.1% |   -14 | 0.0% → 127900.0% | 1,293 → 1,279 | `Kernel#public_send [c function]` | `<unknown>` |

##### `Kernel#tap` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                          | Location                                                                                 |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `Nokogiri::VersionInfo#to_hash`                                 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/version/info.rb`  |
|  +50.0% |    +1 | 66.7% → 75.0% |   2 → 3 | `ActionDispatch::SSL#call`                                      | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb`          |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `block in to_hash`                                              | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/version/info.rb`  |
|     new |    +1 |  0.0% → 25.0% |   0 → 1 | `ActionController::DefaultHeaders::ClassMethods#make_response!` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/default_headers.rb` |
|     new |    +1 |  0.0% → 25.0% |   0 → 1 | `ActiveSupport::ExecutionWrapper.run!`                          | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb`     |

##### `IO#readline` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                      | Location                                                                         |
| -----: | ----: | -----------: | ------: | ------------------------------------------- | -------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `TZInfo::DataSources::ZoneinfoReader#parse` | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb` |

##### `ActiveSupport::TaggedLogging#pop_tags` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                          | Location                                                                            |
| -----: | ----: | ------------: | ------: | ----------------------------------------------- | ----------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ActiveSupport::BroadcastLogger#method_missing` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/broadcast_logger.rb` |

##### `Dir.glob` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                        | Location                                     |
| -----: | ----: | ------------: | ------: | ----------------------------- | -------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `Gem::Util.glob_files_in_dir` | `/usr/local/lib/ruby/3.4.0/rubygems/util.rb` |

##### `ActiveSupport::NumberHelper::NumberConverter.namespace` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                   | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ActiveSupport::NumberHelper::NumberConverter#namespace` | `<unknown>` |

##### `Array#each` (`<unknown>`)

|  Change | Delta |               % |       Samples | Caller                                                                                  | Location                                                                                |
| ------: | ----: | --------------: | ------------: | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
|  -47.2% |   -68 |   53.9% → 40.4% |      144 → 76 | `block in decorate`                                                                     | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |
|   -1.2% |   -15 | 483.5% → 678.7% | 1,291 → 1,276 | `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` | `<unknown>`                                                                             |
|  +59.1% |   +13 |    8.2% → 18.6% |       22 → 35 | `ActionDispatch::Journey::Format#evaluate`                                              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb`       |
| +220.0% |   +11 |     1.9% → 8.5% |        5 → 16 | `ActiveSupport::Callbacks::CallbackSequence#invoke_before`                              | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`            |
|  -14.1% |   -11 |   29.2% → 35.6% |       78 → 67 | `I18n::Backend::Fallbacks#translate`                                                    | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`                      |

##### `Module#extend_object [c function]` (`<unknown>`)

| Change | Delta |      % |  Samples | Caller                       | Location    |
| -----: | ----: | -----: | -------: | ---------------------------- | ----------- |
| -52.6% |   -71 | 100.0% | 135 → 64 | `Kernel#extend [c function]` | `<unknown>` |

##### `Kernel#extend [c function]` (`<unknown>`)

|  Change | Delta |              % |  Samples | Caller                         | Location                                                                                |
| ------: | ----: | -------------: | -------: | ------------------------------ | --------------------------------------------------------------------------------------- |
|  -49.3% |   -69 | 99.3% → 100.0% | 140 → 71 | `block (2 levels) in decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |
| removed |    -1 |    0.7% → 0.0% |    1 → 0 | `Kernel.require [c function]`  | `<unknown>`                                                                             |

##### `block (2 levels) in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`)

| Change | Delta |      % |  Samples | Caller       | Location    |
| -----: | ----: | -----: | -------: | ------------ | ----------- |
| -49.3% |   -70 | 100.0% | 142 → 72 | `Array#each` | `<unknown>` |

##### `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`)

| Change | Delta |                % |   Samples | Caller                                                        | Location                                                                                          |
| -----: | ----: | ---------------: | --------: | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -16.8% |   -32 | 561.8% → 1766.7% | 191 → 159 | `ActiveSupport::NumberHelper::NumberConverter#format_options` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |

##### `I18n::Backend::Base#translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb`)

| Change | Delta |               % | Samples | Caller                          | Location                                                           |
| -----: | ----: | --------------: | ------: | ------------------------------- | ------------------------------------------------------------------ |
| -21.0% |   -13 | 187.9% → 544.4% | 62 → 49 | `block (2 levels) in translate` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb` |

##### `Nokogiri::XML::NodeSet#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`)

| Change | Delta |                % |   Samples | Caller                                    | Location                                                                                         |
| -----: | ----: | ---------------: | --------: | ----------------------------------------- | ------------------------------------------------------------------------------------------------ |
|  +9.9% |   +18 | 587.1% → 2000.0% | 182 → 200 | `Nokogiri::XML::DocumentFragment#to_html` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb` |

##### `Hash#merge [c function]` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                                        | Location                                                                                          |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -66.7% |   -14 | 67.7% → 58.3% |  21 → 7 | `I18n::Backend::Fallbacks#translate`                                                          | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`                                |
| -66.7% |    -4 | 19.4% → 16.7% |   6 → 2 | `ActiveSupport::NumberHelper::NumberConverter#options`                                        | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |
| -25.0% |    -1 | 12.9% → 25.0% |   4 → 3 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`                |

##### `Hash#symbolize_keys` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/hash/keys.rb`)

| Change | Delta |             % | Samples | Caller                                                            | Location                                                                                          |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -92.3% |   -12 | 61.9% → 50.0% |  13 → 1 | `ActionView::Helpers::NumberHelper#delegate_number_helper_method` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`                |
| -87.5% |    -7 | 38.1% → 50.0% |   8 → 1 | `ActiveSupport::NumberHelper::NumberConverter#initialize`         | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |

##### `Hash#transform_keys [c function]` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                | Location                                                                              |
| -----: | ----: | -----: | ------: | --------------------- | ------------------------------------------------------------------------------------- |
| -90.0% |   -18 | 100.0% |  20 → 2 | `Hash#symbolize_keys` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/hash/keys.rb` |

##### `ActiveSupport::NumberHelper::NumberConverter#format_options` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`)

| Change | Delta |                % |   Samples | Caller                                                 | Location                                                                                          |
| -----: | ----: | ---------------: | --------: | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| -23.5% |   -50 | 968.2% → 4075.0% | 213 → 163 | `ActiveSupport::NumberHelper::NumberConverter#options` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |

##### `I18n::Utils.except` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/utils.rb`)

| Change | Delta |      % | Samples | Caller                          | Location                                                      |
| -----: | ----: | -----: | ------: | ------------------------------- | ------------------------------------------------------------- |
| -85.7% |   -18 | 100.0% |  21 → 3 | `I18n::Backend::Base#translate` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb` |

##### `ActionView::OutputBuffer#<<` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`)

| Change | Delta |             % | Samples | Caller                                                                                       | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------- | ----------- |
| -65.2% |   -15 | 82.1% → 72.7% |  23 → 8 | `block in _app_views_statuses_index_html_erb___4544376073180091116_3128`                     | `<unknown>` |
| -40.0% |    -2 | 17.9% → 27.3% |   5 → 3 | `#<Class:0xffff86726ec0>#_app_views_layouts_application_html_erb___2491431836859781413_3952` | `<unknown>` |

##### `Kernel#dup [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                                                                                          |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
|  -83.3% |   -10 | 33.3% → 10.0% |  12 → 2 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options`    | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |
|  -75.0% |    -9 | 33.3% → 15.0% |  12 → 3 | `ActiveSupport::NumberHelper::NumberConverter#default_format_options` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |
|  -83.3% |    -5 |  16.7% → 5.0% |   6 → 1 | `ActionController::UrlFor#url_options`                                | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/url_for.rb`                  |
| +100.0% |    +4 | 11.1% → 40.0% |   4 → 8 | `ActionDispatch::Journey::Format#evaluate`                            | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb`                 |
| +100.0% |    +2 |  5.6% → 20.0% |   2 → 4 | `Rails::HTML::PermitScrubber#tags=`                                   | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`                   |

##### `I18n::Backend::Fallbacks#translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`)

| Change | Delta |               % |   Samples | Caller                   | Location                                         |
| -----: | ----: | --------------: | --------: | ------------------------ | ------------------------------------------------ |
| -11.0% |   -15 | 469.0% → 930.8% | 136 → 121 | `block in translate_key` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb` |

##### `String#gsub! [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                          | Location                                                                                                         |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| removed |   -12 |  41.4% → 0.0% |  12 → 0 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_to_delimited_converter.rb` |
|  -21.4% |    -3 | 48.3% → 78.6% | 14 → 11 | `Loofah::HTML5::Scrub.allowed_uri?`                             | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                                                 |

##### `Hash#except [c function]` (`<unknown>`)

| Change | Delta |      % | Samples | Caller               | Location                                               |
| -----: | ----: | -----: | ------: | -------------------- | ------------------------------------------------------ |
| -82.4% |   -14 | 100.0% |  17 → 3 | `I18n::Utils.except` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/utils.rb` |

##### `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`)

| Change | Delta |                  % |   Samples | Caller                                                    | Location                                                                           |
| -----: | ----: | -----------------: | --------: | --------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| -13.6% |   -40 | 1843.8% → 12750.0% | 295 → 255 | `ActionView::Helpers::NumberHelper#number_with_delimiter` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb` |

##### `ActionView::Helpers::TagHelper#content_tag` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`)

| Change | Delta |               % | Samples | Caller                                   | Location                                                                        |
| -----: | ----: | --------------: | ------: | ---------------------------------------- | ------------------------------------------------------------------------------- |
| -35.0% |   -14 | 102.6% → 100.0% | 40 → 26 | `ActionView::Helpers::UrlHelper#link_to` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb` |

##### `ActionView::Helpers::TagHelper::TagBuilder#content_tag_string` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`)

| Change | Delta |      % | Samples | Caller                                       | Location                                                                        |
| -----: | ----: | -----: | ------: | -------------------------------------------- | ------------------------------------------------------------------------------- |
| -34.4% |   -11 | 100.0% | 32 → 21 | `ActionView::Helpers::TagHelper#content_tag` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb` |

##### `Enumerator#each [c function]` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                             | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| +50.0% |    +8 | 200.0% → 0.0% | 16 → 24 | `Enumerable#flat_map [c function]` | `<unknown>` |
| +37.5% |    +3 | 100.0% → 0.0% |  8 → 11 | `Enumerable#map [c function]`      | `<unknown>` |

##### `Hash#each [c function]` (`<unknown>`)

|  Change | Delta |               % |   Samples | Caller                                            | Location                                                                                  |
| ------: | ----: | --------------: | --------: | ------------------------------------------------- | ----------------------------------------------------------------------------------------- |
|  -34.5% |   -69 | 909.1% → 935.7% | 200 → 131 | `Nokogiri::XML::Document#decorate`                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`   |
| +200.0% |    +4 |    9.1% → 42.9% |     2 → 6 | `block in eager_load`                             | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/loader/eager_load.rb`                 |
| removed |    -3 |    13.6% → 0.0% |     3 → 0 | `ActionDispatch::Cookies::CookieJar#write`        | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb`     |
| removed |    -3 |    13.6% → 0.0% |     3 → 0 | `ActiveSupport::Notifications::Fanout#groups_for` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/fanout.rb` |
| removed |    -1 |     4.5% → 0.0% |     1 → 0 | `ActionDispatch::Response#initialize`             | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/response.rb`          |

##### `Digest::Base#<< [c function]` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                 | Location                                             |
| -----: | ----: | -----: | ------: | ---------------------- | ---------------------------------------------------- |
| -12.0% |    -6 | 100.0% | 50 → 44 | `block in digest_body` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb` |

##### `Hash#merge! [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                        | Location                                                                                            |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| removed |    -7 | 100.0% → 0.0% |   7 → 0 | `ActiveSupport::NumberHelper::NumberConverter#format_options` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `Rails::Engine#build_request`                                 | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb`                                         |

##### `ERB::Util.html_escape [c function]` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                        | Location                                                                             |
| -----: | ----: | -----: | ------: | --------------------------------------------- | ------------------------------------------------------------------------------------ |
| -71.4% |    -5 | 100.0% |   7 → 2 | `ActiveSupport::CoreExt::ERBUtil#html_escape` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/erb/util.rb` |

##### `Integer#upto [c function]` (`<unknown>`)

| Change | Delta |                  % |   Samples | Caller                         | Location                                                                                |
| -----: | ----: | -----------------: | --------: | ------------------------------ | --------------------------------------------------------------------------------------- |
|  +3.9% |   +20 | 8516.7% → 53100.0% | 511 → 531 | `Nokogiri::XML::NodeSet#each`  | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |
| +50.0% |    +8 |   266.7% → 2400.0% |   16 → 24 | `Enumerator#each [c function]` | `<unknown>`                                                                             |

##### `Hash#initialize_copy [c function]` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                               | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------ | ----------- |
| -80.0% |    -4 | 100.0% |   5 → 1 | `Kernel#initialize_dup [c function]` | `<unknown>` |

##### `Kernel#public_send [c function]` (`<unknown>`)

| Change | Delta |                   % |       Samples | Caller                                   | Location                                                                           |
| -----: | ----: | ------------------: | ------------: | ---------------------------------------- | ---------------------------------------------------------------------------------- |
|  -9.5% |   -26 |   3914.3% → 8266.7% |     274 → 248 | `block in delegate_number_helper_method` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb` |
|  -1.9% |   -25 | 19128.6% → 43800.0% | 1,339 → 1,314 | `ActionView::Base#_run`                  | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`                  |

##### `Nokogiri::XML::Attr#value= [c function]` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                       | Location                                                         |
| -----: | ----: | -----: | ------: | -------------------------------------------- | ---------------------------------------------------------------- |
| -40.0% |    -4 | 100.0% |  10 → 6 | `block in force_correct_attribute_escaping!` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb` |

##### `OpenSSL::Random.random_bytes [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                      | Location                                      |
| ------: | ----: | ------------: | ------: | --------------------------- | --------------------------------------------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `OpenSSL::Cipher#random_iv` | `/usr/local/lib/ruby/3.4.0/openssl/cipher.rb` |

##### `File.file? [c function]` (`<unknown>`)

| Change | Delta |              % | Samples | Caller                                       | Location                                                                              |
| -----: | ----: | -------------: | ------: | -------------------------------------------- | ------------------------------------------------------------------------------------- |
| -50.0% |    -4 | 100.0% → 80.0% |   8 → 4 | `ActionDispatch::FileHandler#file_readable?` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb`    |
|    new |    +1 |   0.0% → 20.0% |   0 → 1 | `block in enum_timezones`                    | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_data_source.rb` |

##### `Hash#each_pair [c function]` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                   | Location                                                                        |
| -----: | ----: | -----: | ------: | -------------------------------------------------------- | ------------------------------------------------------------------------------- |
| -16.7% |    -3 | 100.0% | 18 → 15 | `ActionView::Helpers::TagHelper::TagBuilder#tag_options` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb` |

##### `Kernel#initialize_dup [c function]` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                    | Location    |
| -----: | ----: | -----: | ------: | ------------------------- | ----------- |
| -30.0% |    -3 | 100.0% |  10 → 7 | `Kernel#dup [c function]` | `<unknown>` |

##### `ActiveSupport::NumberHelper::NumberConverter#default_format_options` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`)

| Change | Delta |      % | Samples | Caller                                                        | Location                                                                                          |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -71.4% |   -10 | 100.0% |  14 → 4 | `ActiveSupport::NumberHelper::NumberConverter#format_options` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |

##### `Nokogiri::XML::DocumentFragment.new` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`)

| Change | Delta |                % |   Samples | Caller                                             | Location                                                      |
| -----: | ----: | ---------------: | --------: | -------------------------------------------------- | ------------------------------------------------------------- |
| +12.4% |   +18 | 906.3% → 2716.7% | 145 → 163 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |

##### `ActionDispatch::Callbacks#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb`)

| Change | Delta |      % |       Samples | Caller                                 | Location                                                                                     |
| -----: | ----: | -----: | ------------: | -------------------------------------- | -------------------------------------------------------------------------------------------- |
|  -0.6% |    -9 | 100.0% | 1,460 → 1,451 | `ActionDispatch::DebugExceptions#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb` |

##### `ActionDispatch::DebugExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb`)

| Change | Delta |      % |       Samples | Caller                                | Location                                                                                    |
| -----: | ----: | -----: | ------------: | ------------------------------------- | ------------------------------------------------------------------------------------------- |
|  -0.6% |    -9 | 100.0% | 1,460 → 1,451 | `ActionDispatch::ShowExceptions#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb` |

##### `ActionDispatch::ShowExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb`)

| Change | Delta |      % |       Samples | Caller                         | Location                                                         |
| -----: | ----: | -----: | ------------: | ------------------------------ | ---------------------------------------------------------------- |
|  -0.6% |    -9 | 100.0% | 1,460 → 1,451 | `Rails::Rack::Logger#call_app` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb` |

##### `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#optimized_helper` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`)

| Change | Delta |                % | Samples | Caller                                                                                        | Location                                                                           |
| -----: | ----: | ---------------: | ------: | --------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| +41.4% |   +12 | 322.2% → 4100.0% | 29 → 41 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb` |

##### `ActiveSupport::CoreExt::ERBUtil#html_escape` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/erb/util.rb`)

|  Change | Delta |              % | Samples | Caller                                                          | Location                                                                          |
| ------: | ----: | -------------: | ------: | --------------------------------------------------------------- | --------------------------------------------------------------------------------- |
|  -62.5% |    -5 | 72.7% → 100.0% |   8 → 3 | `ActionView::OutputBuffer#<<`                                   | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`              |
| removed |    -2 |   18.2% → 0.0% |   2 → 0 | `ActionView::Helpers::TagHelper::TagBuilder#content_tag_string` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/tag_helper.rb` |
| removed |    -1 |    9.1% → 0.0% |   1 → 0 | `ActionView::Helpers::TagHelper::TagBuilder#tag_option`         | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/tag_helper.rb` |

##### `Nokogiri::XML::Document#decorators` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`)

| Change | Delta |      % | Samples | Caller                                 | Location                                                      |
| -----: | ----: | -----: | ------: | -------------------------------------- | ------------------------------------------------------------- |
| -50.0% |    -8 | 100.0% |  16 → 8 | `Loofah::DocumentDecorator#initialize` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |

##### `Integer#times` (`<unknown>`)

| Change | Delta |              % | Samples | Caller                                                                                                     | Location                                                                                                       |
| -----: | ----: | -------------: | ------: | ---------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| +37.5% |    +3 | 66.7% → 550.0% |  8 → 11 | `Enumerator#each [c function]`                                                                             | `<unknown>`                                                                                                    |
| -75.0% |    -3 |  33.3% → 50.0% |   4 → 1 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#parameterize_args` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`                             |
|    new |    +1 |   0.0% → 50.0% |   0 → 1 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`                                            | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |

##### `ActionView::ViewPaths#formats=` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                       | Location                                                                             |
| ------: | ----: | ------------: | ------: | -------------------------------------------- | ------------------------------------------------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `ActionController::Rendering#process_action` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb` |

##### `ActionView::Helpers::ControllerHelper#response` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                          | Location                                                                                |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `ActionView::Helpers::AssetTagHelper#send_preload_links_header` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/asset_tag_helper.rb` |

##### `ActionController::Base::HelperMethods#protect_against_forgery?` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                           | Location                                                                         |
| -----: | ----: | -----: | ------: | ------------------------------------------------ | -------------------------------------------------------------------------------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `ActionView::Helpers::CsrfHelper#csrf_meta_tags` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/csrf_helper.rb` |

##### `<compiled>` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                   | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | ----------- |
|  -33.3% |    -1 | 300.0% → 0.0% |   3 → 2 | `BasicObject#instance_eval [c function]` | `<unknown>` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Kernel#eval [c function]`               | `<unknown>` |

##### `ActionController::Base#_renderers` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                      | Location                                                                             |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActionController::Renderers#_render_to_body_with_renderer` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/renderers.rb` |

##### `ActionController::Metal#content_type=` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                   | Location                                                                           |
| -----: | ----: | -----: | ------: | -------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| -33.3% |    -1 | 100.0% |   3 → 2 | `ActionController::Rendering#_set_rendered_content_type` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb` |

##### `ActionController::Metal#media_type` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                    | Location                                                                                              |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActionController::RequestForgeryProtection#non_xhr_javascript_response?` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/request_forgery_protection.rb` |

##### `ActionController::Base#allow_forgery_protection` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                                | Location                                                                                            |
| -----: | ----: | -----: | ------: | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `ActionController::RequestForgeryProtection#protect_against_forgery?` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb` |

##### `ActionController::Metal#session` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                                                                                              |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActionController::RequestForgeryProtection#protect_against_forgery?` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/request_forgery_protection.rb` |

##### `ActionController::Base.default_static_extension` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                | Location                                                                             |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------- | ------------------------------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActionDispatch::FileHandler#each_candidate_filepath` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb` |

##### `ActionController::Base#default_url_options` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                        | Location                                                                           |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActionDispatch::Routing::UrlFor#optimize_routes_generation?` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/url_for.rb` |

##### `Array#map` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                    | Location                                                                              |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------- |
|  -40.0% |    -2 | 83.3% → 60.0% |   5 → 3 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb` |
| +100.0% |    +1 | 16.7% → 40.0% |   1 → 2 | `ActiveSupport::BroadcastLogger#dispatch`                 | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/broadcast_logger.rb`   |

##### `ActionView::LookupContext::Accessors#formats=` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                               | Location                                                                      |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ----------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActionView::LookupContext#formats=` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/lookup_context.rb` |

##### `Array#select` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                      | Location                                                                         |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------- | -------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActionView::FileSystemResolver#filter_and_sort_by_details` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template/resolver.rb` |

##### `ActionDispatch::Callbacks#__callbacks` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                   | Location                                                                       |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | ------------------------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActiveSupport::Callbacks#run_callbacks` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb` |

##### `ActiveSupport::NumberHelper::NumberConverter#namespace` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                                             | Location                                                                                            |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb` |

##### `Hash#initialize` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                         | Location                                                                             |
| ------: | ----: | ------------: | ------: | ---------------------------------------------- | ------------------------------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActiveSupport::InheritableOptions#initialize` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/ordered_options.rb` |

##### `AbstractController::Base.config` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                            | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActionController::Base.default_static_extension` | `<unknown>` |

#### Callees

Callees with the largest change in contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can exceed 100% for recursive calls.

##### `<main>` (`./profile.rb`)

| Change | Delta |             % |       Samples | Callee                                 | Location                                                    |
| -----: | ----: | ------------: | ------------: | -------------------------------------- | ----------------------------------------------------------- |
| +78.2% |   +79 |  6.4% → 10.8% |     101 → 180 | `Kernel#require_relative [c function]` | `<unknown>`                                                 |
| +75.0% |    +3 |   0.3% → 0.4% |         4 → 7 | `Rack::BodyProxy#close`                | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb`  |
|  -0.1% |    -1 | 93.3% → 88.7% | 1,476 → 1,475 | `Rails::Engine#call`                   | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb` |

##### `Kernel.require [c function]` (`<unknown>`)

|  Change | Delta |               % |   Samples | Callee                                 | Location                                                                |
| ------: | ----: | --------------: | --------: | -------------------------------------- | ----------------------------------------------------------------------- |
|  +70.0% |  +142 | 563.9% → 401.2% | 203 → 345 | `block (2 levels) in replace_require`  | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb`                             |
| +175.0% |   +49 |   77.8% → 89.5% |   28 → 77 | `Kernel#require`                       | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/core_ext/kernel.rb` |
|  +50.0% |   +18 |  100.0% → 62.8% |   36 → 54 | `Kernel#require_relative [c function]` | `<unknown>`                                                             |
|     new |    +7 |     0.0% → 8.1% |     0 → 7 | `ActionView.render_tracker=`           | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view.rb`            |
| +200.0% |    +2 |     2.8% → 3.5% |     1 → 3 | `Rails::Railtie.config`                | `<unknown>`                                                             |

##### `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb`)

|  Change | Delta |               % |   Samples | Callee                                                                      | Location                                                                                                       |
| ------: | ----: | --------------: | --------: | --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
|  -23.3% |   -51 | 912.5% → 336.0% | 219 → 168 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#delimiter_pattern` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |
| removed |   -12 |    50.0% → 0.0% |    12 → 0 | `String#gsub! [c function]`                                                 | `<unknown>`                                                                                                    |
|     new |    +8 |    0.0% → 16.0% |     0 → 8 | `Array#join [c function]`                                                   | `<unknown>`                                                                                                    |
| +300.0% |    +3 |     4.2% → 8.0% |     1 → 4 | `Integer#to_s [c function]`                                                 | `<unknown>`                                                                                                    |
|  +27.3% |    +3 |   45.8% → 28.0% |   11 → 14 | `String#split [c function]`                                                 | `<unknown>`                                                                                                    |

##### `Nokogiri::HTML5::Node#write_to` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`)

|  Change | Delta |             % | Samples | Callee                                                     | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------- | ----------- |
|  +26.4% |   +14 | 53.5% → 53.6% | 53 → 67 | `Nokogiri::XML::Node#html_standard_serialize [c function]` | `<unknown>` |
| +200.0% |   +10 |  5.1% → 12.0% |  5 → 15 | `Kernel#lambda [c function]`                               | `<unknown>` |
|  -26.3% |    -5 | 19.2% → 11.2% | 19 → 14 | `String#encode [c function]`                               | `<unknown>` |
| removed |    -1 |   1.0% → 0.0% |   1 → 0 | `String#* [c function]`                                    | `<unknown>` |
|     new |    +1 |   0.0% → 0.8% |   0 → 1 | `Kernel#block_given? [c function]`                         | `<unknown>` |

##### `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

|  Change | Delta |                 % |   Samples | Callee                                                    | Location                                                                             |
| ------: | ----: | ----------------: | --------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------ |
|  -14.1% |   -42 |   596.0% → 345.9% | 298 → 256 | `ActionView::Helpers::NumberHelper#number_with_delimiter` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`   |
|   +4.4% |   +37 | 1686.0% → 1189.2% | 843 → 880 | `ActionView::Helpers::SanitizeHelper#sanitize`            | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb` |
|  -39.1% |   -18 |     92.0% → 37.8% |   46 → 28 | `ActionView::Helpers::UrlHelper#link_to`                  | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb`      |
|  -65.2% |   -15 |     46.0% → 10.8% |    23 → 8 | `ActionView::OutputBuffer#<<`                             | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`                 |
| +112.5% |    +9 |     16.0% → 23.0% |    8 → 17 | `Array#each`                                              | `<unknown>`                                                                          |

##### `ActionView::Helpers::UrlHelper#link_to` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb`)

|  Change | Delta |              % | Samples | Callee                                                              | Location                                                                          |
| ------: | ----: | -------------: | ------: | ------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
|  -35.0% |   -14 | 500.0% → 86.7% | 40 → 26 | `ActionView::Helpers::TagHelper#content_tag`                        | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`   |
|  -85.7% |    -6 |   87.5% → 3.3% |   7 → 1 | `ActionView::Helpers::UrlHelper#convert_options_to_data_attributes` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb`   |
| removed |    -1 |   12.5% → 0.0% |   1 → 0 | `ActionView::Helpers::UrlHelper#url_target`                         | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/url_helper.rb` |

##### `Nokogiri::Gumbo.fragment [c function]` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                             | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------------- | ----------- |
| +50.0% |   +10 | 31.7% → 37.0% | 20 → 30 | `Nokogiri::XML::Node#internal_subset [c function]` | `<unknown>` |

##### `I18n::Base#normalize_keys` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`)

|  Change | Delta |             % | Samples | Callee                         | Location                                         |
| ------: | ----: | ------------: | ------: | ------------------------------ | ------------------------------------------------ |
| +700.0% |    +7 | 20.0% → 34.8% |   1 → 8 | `I18n::Base#default_separator` | `<unknown>`                                      |
| +200.0% |    +6 | 60.0% → 39.1% |   3 → 9 | `I18n::Base#normalize_key`     | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb` |

##### `I18n::Backend::Simple::Implementation#lookup` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/simple.rb`)

|  Change | Delta |              % | Samples | Callee                           | Location                                         |
| ------: | ----: | -------------: | ------: | -------------------------------- | ------------------------------------------------ |
| +360.0% |   +18 |  83.3% → 95.8% |  5 → 23 | `I18n::Base#normalize_keys`      | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb` |
|  -30.0% |    -6 | 333.3% → 58.3% | 20 → 14 | `Enumerable#inject [c function]` | `<unknown>`                                      |

##### `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

|  Change | Delta |                 % |   Samples | Callee                                      | Location                                                      |
| ------: | ----: | ----------------: | --------: | ------------------------------------------- | ------------------------------------------------------------- |
|   -6.8% |   -23 | 4212.5% → 1207.7% | 337 → 314 | `Loofah::ScrubBehavior::NodeSet#scrub!`     | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |
|   -7.4% |   -23 | 3875.0% → 1103.8% | 310 → 287 | `Loofah::Scrubber#traverse`                 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb` |
| +700.0% |    +7 |     12.5% → 30.8% |     1 → 8 | `Loofah::ScrubBehavior.resolve_scrubber`    | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |
|   -8.8% |    -3 |   425.0% → 119.2% |   34 → 31 | `Nokogiri::XML::Node#children [c function]` | `<unknown>`                                                   |

##### `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

| Change | Delta |               % |   Samples | Callee                                                      | Location                                                                                         |
| -----: | ----: | --------------: | --------: | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| +12.4% |   +18 | 263.6% → 226.4% | 145 → 163 | `Nokogiri::XML::DocumentFragment.new`                       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb` |
| +27.5% |   +14 |   92.7% → 90.3% |   51 → 65 | `Nokogiri::HTML4::Document.new [c function]`                | `<unknown>`                                                                                      |
| +50.0% |    +1 |     3.6% → 4.2% |     2 → 3 | `Encoding#name [c function]`                                | `<unknown>`                                                                                      |
|    new |    +1 |     0.0% → 1.4% |     0 → 1 | `Loofah::HtmlFragmentBehavior::ClassMethods#document_klass` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                    |

##### `Nokogiri::HTML4::Document.new [c function]` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                 | Location                                                      |
| -----: | ----: | ------------: | ------: | -------------------------------------- | ------------------------------------------------------------- |
| -19.0% |    -4 | 41.2% → 26.2% | 21 → 17 | `Loofah::DocumentDecorator#initialize` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |

##### `String#gsub [c function]` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee            | Location                                                                              |
| ------: | ----: | -----------: | ------: | ----------------- | ------------------------------------------------------------------------------------- |
| +300.0% |    +3 | 6.3% → 13.3% |   1 → 4 | `block in escape` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb` |

##### `Rails::HTML::PermitScrubber#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`)

| Change | Delta |               % |   Samples | Callee                                         | Location                                                                        |
| -----: | ----: | --------------: | --------: | ---------------------------------------------- | ------------------------------------------------------------------------------- |
| -10.0% |   -18 | 500.0% → 337.5% | 180 → 162 | `Rails::HTML::PermitScrubber#scrub_attributes` | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb` |
| +61.5% |    +8 |   36.1% → 43.8% |   13 → 21 | `Loofah::HTML5::Scrub.cdata_needs_escaping?`   | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                |
| +87.5% |    +7 |   22.2% → 31.3% |    8 → 15 | `Rails::HTML::PermitScrubber#skip_node?`       | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb` |
| +33.3% |    +2 |           16.7% |     6 → 8 | `Rails::HTML::PermitScrubber#keep_node?`       | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb` |

##### `ActionDispatch::Journey::Router::Utils.escape_segment` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb`)

|  Change | Delta |      % | Samples | Callee                                                              | Location                                                                              |
| ------: | ----: | -----: | ------: | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| +137.5% |   +11 | 100.0% |  8 → 19 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape_segment` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb` |

##### `ActionDispatch::Journey::Router::Utils::UriEncoder#escape_segment` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb`)

|  Change | Delta |             % | Samples | Callee                                                      | Location                                                                              |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| +180.0% |    +9 | 62.5% → 73.7% |  5 → 14 | `String#gsub [c function]`                                  | `<unknown>`                                                                           |
|  +66.7% |    +2 | 37.5% → 26.3% |   3 → 5 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb` |

##### `ActionDispatch::Journey::Format::Parameter#escape` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb`)

|  Change | Delta |      % | Samples | Callee                    | Location                                                                          |
| ------: | ----: | -----: | ------: | ------------------------- | --------------------------------------------------------------------------------- |
| +137.5% |   +11 | 100.0% |  8 → 19 | `block in <class:Format>` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb` |

##### `block in <class:Format>` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb`)

|  Change | Delta |      % | Samples | Callee                                                  | Location                                                                              |
| ------: | ----: | -----: | ------: | ------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| +137.5% |   +11 | 100.0% |  8 → 19 | `ActionDispatch::Journey::Router::Utils.escape_segment` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb` |

##### `block in evaluate` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb`)

|  Change | Delta |             % | Samples | Callee                                              | Location                                                                          |
| ------: | ----: | ------------: | ------: | --------------------------------------------------- | --------------------------------------------------------------------------------- |
| +137.5% |   +11 | 61.5% → 79.2% |  8 → 19 | `ActionDispatch::Journey::Format::Parameter#escape` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb` |

##### `Nokogiri::XML::Node#children [c function]` (`<unknown>`)

| Change | Delta |               % |  Samples | Callee                             | Location                                                                                |
| -----: | ----: | --------------: | -------: | ---------------------------------- | --------------------------------------------------------------------------------------- |
| -36.8% |   -42 | 712.5% → 276.9% | 114 → 72 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |

##### `Hash#fetch [c function]` (`<unknown>`)

|  Change | Delta |               % | Samples | Callee                          | Location                                                                                            |
| ------: | ----: | --------------: | ------: | ------------------------------- | --------------------------------------------------------------------------------------------------- |
|     new |    +5 |    0.0% → 45.5% |   0 → 5 | `block in formats`              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/mime_negotiation.rb`              |
|  +40.0% |    +4 | 250.0% → 127.3% | 10 → 14 | `block in real_csrf_token`      | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb` |
|  +28.6% |    +2 |  175.0% → 81.8% |   7 → 9 | `block in id`                   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/request/session.rb`                    |
| +100.0% |    +1 |   25.0% → 18.2% |   1 → 2 | `block in POST`                 | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/request.rb`                       |
|  +14.3% |    +1 |  175.0% → 72.7% |   7 → 8 | `block in unpacked_cookie_data` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/session/cookie_store.rb`    |

##### `Nokogiri::XML::Node#internal_subset [c function]` (`<unknown>`)

| Change | Delta |               % | Samples | Callee                             | Location                                                                                |
| -----: | ----: | --------------: | ------: | ---------------------------------- | --------------------------------------------------------------------------------------- |
| +16.7% |    +3 | 900.0% → 233.3% | 18 → 21 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |

##### `StringIO.new [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                             | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| +200.0% |    +4 | 66.7% → 60.0% |   2 → 6 | `StringIO#initialize [c function]` | `<unknown>` |

##### `StringIO#initialize [c function]` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 33.3% |   0 → 2 | `BasicObject#initialize [c function]` | `<unknown>` |

##### `Nokogiri::HTML5::DocumentFragment#initialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb`)

| Change | Delta |               % |  Samples | Callee                                                    | Location                                                                                           |
| -----: | ----: | --------------: | -------: | --------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| +33.7% |   +28 | 691.7% → 504.5% | 83 → 111 | `Nokogiri::Gumbo.fragment [c function]`                   | `<unknown>`                                                                                        |
|    new |    +2 |     0.0% → 9.1% |    0 → 2 | `Hash#key? [c function]`                                  | `<unknown>`                                                                                        |
|    new |    +2 |     0.0% → 9.1% |    0 → 2 | `Nokogiri::HTML5::DocumentFragment#noscript_parsing_mode` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb` |
| +50.0% |    +1 |   16.7% → 13.6% |    2 → 3 | `Nokogiri::HTML5.read_and_encode`                         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5.rb`                   |
|    new |    +1 |     0.0% → 4.5% |    0 → 1 | `Hash#delete [c function]`                                | `<unknown>`                                                                                        |

##### `Rails::HTML::PermitScrubber#scrub_attribute` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`)

|  Change | Delta |             % | Samples | Callee                                                   | Location                                                         |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------- | ---------------------------------------------------------------- |
|  -35.0% |    -7 | 35.7% → 20.0% | 20 → 13 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb` |
| +233.3% |    +7 |  5.4% → 15.4% |  3 → 10 | `Loofah::HTML5::Scrub.prefixed_attribute_name`           | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb` |
|   +7.8% |    +4 | 91.1% → 84.6% | 51 → 55 | `Loofah::HTML5::Scrub.scrub_attribute_value`             | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb` |

##### `Loofah::HTML5::Scrub.cdata_needs_escaping?` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`)

| Change | Delta |             % | Samples | Callee                       | Location                                                                                |
| -----: | ----: | ------------: | ------: | ---------------------------- | --------------------------------------------------------------------------------------- |
| +83.3% |    +5 | 46.2% → 52.4% |  6 → 11 | `Nokogiri::XML::Node#cdata?` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`     |
|    new |    +5 |  0.0% → 23.8% |   0 → 5 | `Nokogiri.jruby?`            | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/version/info.rb` |

##### `SecureRandom.gen_random_urandom` (`/usr/local/bundle/gems/securerandom-0.4.1/lib/securerandom.rb`)

|  Change | Delta |      % | Samples | Callee                        | Location    |
| ------: | ----: | -----: | ------: | ----------------------------- | ----------- |
| +266.7% |    +8 | 100.0% |  3 → 11 | `Random.urandom [c function]` | `<unknown>` |

##### `TZInfo::DataSources::ZoneinfoReader#check_read` (`/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb`)

|  Change | Delta |      % | Samples | Callee                 | Location    |
| ------: | ----: | -----: | ------: | ---------------------- | ----------- |
| +133.3% |    +8 | 100.0% |  6 → 14 | `IO#read [c function]` | `<unknown>` |

##### `I18n::Base#config` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`)

| Change | Delta |             % | Samples | Callee                       | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------- | ----------- |
| +75.0% |    +3 | 66.7% → 53.8% |   4 → 7 | `Fiber.[] [c function]`      | `<unknown>` |
|    new |    +2 |  0.0% → 15.4% |   0 → 2 | `Fiber.current [c function]` | `<unknown>` |

##### `I18n::Base#default_separator` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                           | Location                                                |
| ------: | ----: | -------------: | ------: | -------------------------------- | ------------------------------------------------------- |
| +500.0% |    +5 | 100.0% → 75.0% |   1 → 6 | `I18n::Base#config`              | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`        |
|     new |    +2 |   0.0% → 25.0% |   0 → 2 | `I18n::Config#default_separator` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/config.rb` |

##### `block (2 levels) in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

|  Change | Delta |               % | Samples | Callee                       | Location                                                                           |
| ------: | ----: | --------------: | ------: | ---------------------------- | ---------------------------------------------------------------------------------- |
| +140.0% |    +7 | 500.0% → 240.0% |  5 → 12 | `block in define_url_helper` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb` |

##### `ActiveSupport::BroadcastLogger#info` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                                    | Location                                                                            |
| ------: | ----: | -----: | ------: | ----------------------------------------- | ----------------------------------------------------------------------------------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `ActiveSupport::BroadcastLogger#dispatch` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/broadcast_logger.rb` |

##### `ActionController::Base.logger` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                         | Location                                                                           |
| -----: | ----: | -----------: | ------: | ---------------------------------------------- | ---------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `ActiveSupport::OrderedOptions#method_missing` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/ordered_options.rb` |

##### `ActionController::Base#csrf_token_storage_strategy` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                         | Location                                                                           |
| -----: | ----: | -----------: | ------: | ---------------------------------------------- | ---------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `ActiveSupport::OrderedOptions#method_missing` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/ordered_options.rb` |

##### `#<Class:0xffff86726ec0>#_app_views_layouts_application_html_erb___2491431836859781413_3952` (`<unknown>`)

|  Change | Delta |               % | Samples | Callee                                                    | Location                                                                                |
| ------: | ----: | --------------: | ------: | --------------------------------------------------------- | --------------------------------------------------------------------------------------- |
|  -70.0% |    -7 |  166.7% → 42.9% |  10 → 3 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb`   |
|  -40.0% |    -2 |   83.3% → 42.9% |   5 → 3 | `ActionView::OutputBuffer#<<`                             | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`                    |
|   -6.7% |    -2 | 500.0% → 400.0% | 30 → 28 | `ActionView::Helpers::CsrfHelper#csrf_meta_tags`          | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/csrf_helper.rb`        |
| removed |    -1 |    16.7% → 0.0% |   1 → 0 | `ActionView::Helpers::CaptureHelper#content_for`          | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/capture_helper.rb`   |
|     new |    +1 |    0.0% → 14.3% |   0 → 1 | `block (2 levels) in render_with_layout`                  | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb` |

##### `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

| Change | Delta |                % |       Samples | Callee       | Location    |
| -----: | ----: | ---------------: | ------------: | ------------ | ----------- |
|  -1.2% |   -15 | 0.0% → 127600.0% | 1,291 → 1,276 | `Array#each` | `<unknown>` |

##### `Kernel#tap` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                        | Location                                                                                |
| ------: | ----: | ------------: | ------: | ----------------------------- | --------------------------------------------------------------------------------------- |
|  +50.0% |    +1 | 66.7% → 75.0% |   2 → 3 | `block in call`               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb`         |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `block (2 levels) in to_hash` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/version/info.rb` |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `block in to_hash`            | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/version/info.rb` |
|     new |    +1 |  0.0% → 25.0% |   0 → 1 | `block in run!`               | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb`    |

##### `Array#each` (`<unknown>`)

|  Change | Delta |               % |       Samples | Callee                                                                   | Location                                                                                |
| ------: | ----: | --------------: | ------------: | ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
|  -49.3% |   -70 |   53.2% → 38.3% |      142 → 72 | `block (2 levels) in decorate`                                           | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |
|   -1.3% |   -17 | 483.1% → 677.1% | 1,290 → 1,273 | `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` | `<unknown>`                                                                             |
|  -15.4% |   -12 |   29.2% → 35.1% |       78 → 66 | `block in translate`                                                     | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`                      |
|  +55.0% |   +11 |    7.5% → 16.5% |       20 → 31 | `block in evaluate`                                                      | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb`       |
| +220.0% |   +11 |     1.9% → 8.5% |        5 → 16 | `block in invoke_before`                                                 | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`            |

##### `Kernel#extend [c function]` (`<unknown>`)

| Change | Delta |             % |  Samples | Callee                              | Location    |
| -----: | ----: | ------------: | -------: | ----------------------------------- | ----------- |
| -52.6% |   -71 | 95.7% → 90.1% | 135 → 64 | `Module#extend_object [c function]` | `<unknown>` |
|    new |    +1 |   0.0% → 1.4% |    0 → 1 | `Module#extended [c function]`      | `<unknown>` |

##### `block (2 levels) in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`)

| Change | Delta |     % |  Samples | Callee                       | Location    |
| -----: | ----: | ----: | -------: | ---------------------------- | ----------- |
| -49.3% |   -69 | 98.6% | 140 → 71 | `Kernel#extend [c function]` | `<unknown>` |

##### `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`)

|  Change | Delta |                % |   Samples | Callee                                                   | Location                                         |
| ------: | ----: | ---------------: | --------: | -------------------------------------------------------- | ------------------------------------------------ |
|  -83.3% |   -10 |    35.3% → 22.2% |    12 → 2 | `Kernel#dup [c function]`                                | `<unknown>`                                      |
|   -4.5% |    -7 | 461.8% → 1666.7% | 157 → 150 | `I18n::Base#translate`                                   | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb` |
| removed |    -1 |      2.9% → 0.0% |     1 → 0 | `ActiveSupport::NumberHelper::NumberConverter#namespace` | `<unknown>`                                      |

##### `I18n::Backend::Base#translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb`)

| Change | Delta |              % | Samples | Callee                                         | Location                                                           |
| -----: | ----: | -------------: | ------: | ---------------------------------------------- | ------------------------------------------------------------------ |
| -85.7% |   -18 |  63.6% → 33.3% |  21 → 3 | `I18n::Utils.except`                           | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/utils.rb`             |
| +46.2% |   +12 | 78.8% → 422.2% | 26 → 38 | `I18n::Backend::Simple::Implementation#lookup` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/simple.rb`    |
| -33.3% |    -1 |   9.1% → 22.2% |   3 → 2 | `I18n::Backend::Fallbacks#resolve_entry`       | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb` |

##### `Nokogiri::XML::NodeSet#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`)

|  Change | Delta |                % |   Samples | Callee                          | Location                                                                                |
| ------: | ----: | ---------------: | --------: | ------------------------------- | --------------------------------------------------------------------------------------- |
|  +25.8% |   +39 | 487.1% → 1900.0% | 151 → 190 | `Enumerable#map [c function]`   | `<unknown>`                                                                             |
|  -66.7% |    -6 |    29.0% → 30.0% |     9 → 3 | `Array#join [c function]`       | `<unknown>`                                                                             |
|  -66.7% |    -4 |    19.4% → 20.0% |     6 → 2 | `Nokogiri::XML::NodeSet#empty?` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |
| removed |    -1 |      3.2% → 0.0% |     1 → 0 | `Nokogiri.jruby?`               | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/version/info.rb` |

##### `Hash#symbolize_keys` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/hash/keys.rb`)

| Change | Delta |              % | Samples | Callee                             | Location    |
| -----: | ----: | -------------: | ------: | ---------------------------------- | ----------- |
| -90.0% |   -18 | 95.2% → 100.0% |  20 → 2 | `Hash#transform_keys [c function]` | `<unknown>` |

##### `ActiveSupport::NumberHelper::NumberConverter#format_options` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`)

|  Change | Delta |                % |   Samples | Callee                                                                | Location                                                                                          |
| ------: | ----: | ---------------: | --------: | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
|  -16.8% |   -32 | 868.2% → 3975.0% | 191 → 159 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options`    | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |
|  -71.4% |   -10 |   63.6% → 100.0% |    14 → 4 | `ActiveSupport::NumberHelper::NumberConverter#default_format_options` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |
| removed |    -7 |     31.8% → 0.0% |     7 → 0 | `Hash#merge! [c function]`                                            | `<unknown>`                                                                                       |

##### `I18n::Utils.except` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/utils.rb`)

| Change | Delta |              % | Samples | Callee                     | Location    |
| -----: | ----: | -------------: | ------: | -------------------------- | ----------- |
| -82.4% |   -14 | 81.0% → 100.0% |  17 → 3 | `Hash#except [c function]` | `<unknown>` |

##### `ActionView::OutputBuffer#<<` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`)

| Change | Delta |             % | Samples | Callee                                        | Location                                                                             |
| -----: | ----: | ------------: | ------: | --------------------------------------------- | ------------------------------------------------------------------------------------ |
| -62.5% |    -5 | 28.6% → 27.3% |   8 → 3 | `ActiveSupport::CoreExt::ERBUtil#html_escape` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/erb/util.rb` |

##### `Kernel#dup [c function]` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                               | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
| -30.0% |    -3 | 27.8% → 35.0% |  10 → 7 | `Kernel#initialize_dup [c function]` | `<unknown>` |

##### `I18n::Backend::Fallbacks#translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`)

|  Change | Delta |               % | Samples | Callee                                                 | Location                                                           |
| ------: | ----: | --------------: | ------: | ------------------------------------------------------ | ------------------------------------------------------------------ |
|  -66.7% |   -14 |   72.4% → 53.8% |  21 → 7 | `Hash#merge [c function]`                              | `<unknown>`                                                        |
|  +46.4% |   +13 |  96.6% → 315.4% | 28 → 41 | `I18n::Backend::Fallbacks#extract_non_symbol_default!` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb` |
|  -14.1% |   -11 | 269.0% → 515.4% | 78 → 67 | `Array#each`                                           | `<unknown>`                                                        |
|  -33.3% |    -2 |   20.7% → 30.8% |   6 → 4 | `I18n.fallbacks`                                       | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb` |
| removed |    -1 |     3.4% → 0.0% |   1 → 0 | `Hash#fetch [c function]`                              | `<unknown>`                                                        |

##### `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`)

| Change | Delta |                  % |   Samples | Callee                                                               | Location                                                                              |
| -----: | ----: | -----------------: | --------: | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
|  -9.3% |   -26 | 1743.8% → 12650.0% | 279 → 253 | `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`    |
| -92.3% |   -12 |      81.3% → 50.0% |    13 → 1 | `Hash#symbolize_keys`                                                | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/hash/keys.rb` |
| -66.7% |    -2 |      18.8% → 50.0% |     3 → 1 | `ActionView::Helpers::NumberHelper#escape_unsafe_options`            | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`    |

##### `ActionView::Helpers::TagHelper#content_tag` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`)

|  Change | Delta |             % | Samples | Callee                                                          | Location                                                                          |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------- | --------------------------------------------------------------------------------- |
|  -34.4% |   -11 | 82.1% → 80.8% | 32 → 21 | `ActionView::Helpers::TagHelper::TagBuilder#content_tag_string` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`   |
|  -16.7% |    -1 | 15.4% → 19.2% |   6 → 5 | `ActionView::Helpers::TagHelper#ensure_valid_html5_tag_name`    | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`   |
| removed |    -1 |   2.6% → 0.0% |   1 → 0 | `ActionView::Helpers::TagHelper#tag_builder`                    | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/tag_helper.rb` |

##### `ActionView::Helpers::TagHelper::TagBuilder#content_tag_string` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`)

|  Change | Delta |             % | Samples | Callee                                                   | Location                                                                                         |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|  -13.3% |    -2 | 46.9% → 61.9% | 15 → 13 | `ActionView::Helpers::TagHelper::TagBuilder#tag_options` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`                  |
| removed |    -2 |   6.3% → 0.0% |   2 → 0 | `ActiveSupport::CoreExt::ERBUtil#html_escape`            | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/core_ext/erb/util.rb`           |
|  -66.7% |    -2 |   9.4% → 4.8% |   3 → 1 | `String#present?`                                        | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/object/blank.rb`         |
|  +20.0% |    +1 | 15.6% → 28.6% |   5 → 6 | `String#html_safe`                                       | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/string/output_safety.rb` |

##### `Enumerator#each [c function]` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                      | Location    |
| -----: | ----: | ------------: | ------: | --------------------------- | ----------- |
| +50.0% |    +8 | 200.0% → 0.0% | 16 → 24 | `Integer#upto [c function]` | `<unknown>` |
| +37.5% |    +3 | 100.0% → 0.0% |  8 → 11 | `Integer#times`             | `<unknown>` |

##### `Hash#each [c function]` (`<unknown>`)

|  Change | Delta |               % |   Samples | Callee                           | Location                                                                                  |
| ------: | ----: | --------------: | --------: | -------------------------------- | ----------------------------------------------------------------------------------------- |
|  -36.6% |   -68 | 845.5% → 842.9% | 186 → 118 | `block in decorate`              | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`   |
| +200.0% |    +4 |    9.1% → 42.9% |     2 → 6 | `block (2 levels) in eager_load` | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/loader/eager_load.rb`                 |
| removed |    -3 |    13.6% → 0.0% |     3 → 0 | `block in write`                 | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb`     |
| removed |    -2 |     9.1% → 0.0% |     2 → 0 | `block in groups_for`            | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/fanout.rb` |
| removed |    -1 |     4.5% → 0.0% |     1 → 0 | `block in initialize`            | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/response.rb`          |

##### `Integer#upto [c function]` (`<unknown>`)

| Change | Delta |                  % |   Samples | Callee                                  | Location                                                                                |
| -----: | ----: | -----------------: | --------: | --------------------------------------- | --------------------------------------------------------------------------------------- |
|  +5.0% |   +25 | 8416.7% → 53000.0% | 505 → 530 | `block in each`                         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |
| +50.0% |    +8 |   266.7% → 2400.0% |   16 → 24 | `block in apply_rules_with_transitions` | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb`        |

##### `Kernel#public_send [c function]` (`<unknown>`)

| Change | Delta |                   % |       Samples | Callee                                                                                       | Location                                                                         |
| -----: | ----: | ------------------: | ------------: | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
|  -8.2% |   -22 |   3814.3% → 8166.7% |     267 → 245 | `ActiveSupport::NumberHelper#number_to_delimited`                                            | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper.rb` |
|  -1.1% |   -14 | 18471.4% → 42633.3% | 1,293 → 1,279 | `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128`      | `<unknown>`                                                                      |
| -23.9% |   -11 |    657.1% → 1166.7% |       46 → 35 | `#<Class:0xffff86726ec0>#_app_views_layouts_application_html_erb___2491431836859781413_3952` | `<unknown>`                                                                      |

##### `Hash#each_pair [c function]` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                 | Location                                                                        |
| -----: | ----: | ------------: | ------: | ---------------------- | ------------------------------------------------------------------------------- |
| -14.3% |    -2 | 77.8% → 80.0% | 14 → 12 | `block in tag_options` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb` |

##### `Kernel#initialize_dup [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                               | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
|  -80.0% |    -4 | 50.0% → 14.3% |   5 → 1 | `Hash#initialize_copy [c function]`  | `<unknown>` |
| +150.0% |    +3 | 20.0% → 71.4% |   2 → 5 | `Array#initialize_copy [c function]` | `<unknown>` |

##### `ActiveSupport::NumberHelper::NumberConverter#default_format_options` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`)

| Change | Delta |             % | Samples | Callee                    | Location    |
| -----: | ----: | ------------: | ------: | ------------------------- | ----------- |
| -75.0% |    -9 | 85.7% → 75.0% |  12 → 3 | `Kernel#dup [c function]` | `<unknown>` |

##### `Nokogiri::XML::DocumentFragment.new` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`)

| Change | Delta |                % |  Samples | Callee                                                    | Location                                                                                           |
| -----: | ----: | ---------------: | -------: | --------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| +42.1% |   +40 | 593.8% → 2250.0% | 95 → 135 | `Nokogiri::HTML5::DocumentFragment#initialize`            | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb` |
| -35.3% |   -12 |  212.5% → 366.7% |  34 → 22 | `Nokogiri::XML::DocumentFragment.native_new [c function]` | `<unknown>`                                                                                        |

##### `ActionDispatch::Callbacks#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb`)

| Change | Delta |      % |       Samples | Callee                                   | Location                                                                     |
| -----: | ----: | -----: | ------------: | ---------------------------------------- | ---------------------------------------------------------------------------- |
|  -0.6% |    -9 | 100.0% | 1,460 → 1,451 | `ActiveSupport::Callbacks#run_callbacks` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb` |

##### `ActionDispatch::DebugExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb`)

| Change | Delta |      % |       Samples | Callee                           | Location                                                                              |
| -----: | ----: | -----: | ------------: | -------------------------------- | ------------------------------------------------------------------------------------- |
|  -0.6% |    -9 | 100.0% | 1,460 → 1,451 | `ActionDispatch::Callbacks#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb` |

##### `ActionDispatch::ShowExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb`)

| Change | Delta |      % |       Samples | Callee                                 | Location                                                                                     |
| -----: | ----: | -----: | ------------: | -------------------------------------- | -------------------------------------------------------------------------------------------- |
|  -0.6% |    -9 | 100.0% | 1,460 → 1,451 | `ActionDispatch::DebugExceptions#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb` |

##### `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#optimized_helper` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`)

| Change | Delta |                % | Samples | Callee                                                                                                     | Location                                                                           |
| -----: | ----: | ---------------: | ------: | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| +85.0% |   +17 | 222.2% → 3700.0% | 20 → 37 | `ActionDispatch::Journey::Route#format`                                                                    | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/route.rb`     |
| -66.7% |    -6 |  100.0% → 300.0% |   9 → 3 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#parameterize_args` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb` |

##### `ActiveSupport::CoreExt::ERBUtil#html_escape` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/erb/util.rb`)

| Change | Delta |             % | Samples | Callee                               | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
| -71.4% |    -5 | 63.6% → 66.7% |   7 → 2 | `ERB::Util.html_escape [c function]` | `<unknown>` |

##### `Integer#times` (`<unknown>`)

| Change | Delta |              % | Samples | Callee                       | Location                                                                           |
| -----: | ----: | -------------: | ------: | ---------------------------- | ---------------------------------------------------------------------------------- |
| +37.5% |    +3 | 66.7% → 550.0% |  8 → 11 | `block in parse`             | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb`   |
| -66.7% |    -2 |  25.0% → 50.0% |   3 → 1 | `block in parameterize_args` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb` |

##### `ActionView::ViewPaths#formats=` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                               | Location                                                                      |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ----------------------------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `ActionView::LookupContext#formats=` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/lookup_context.rb` |

##### `ActionController::Base::HelperMethods#protect_against_forgery?` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                                                                | Location                                                                                            |
| -----: | ----: | -----: | ------: | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `ActionController::RequestForgeryProtection#protect_against_forgery?` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb` |

##### `<compiled>` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee             | Location                                   |
| ------: | ----: | ------------: | ------: | ------------------ | ------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Bundler::Dsl#gem` | `/usr/local/lib/ruby/3.4.0/bundler/dsl.rb` |

##### `ActionController::Base#_renderers` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                              | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActionController::Base._renderers` | `<unknown>` |

##### `ActionController::Metal#content_type=` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                                   | Location                                                                       |
| -----: | ----: | -----: | ------: | ---------------------------------------- | ------------------------------------------------------------------------------ |
| -33.3% |    -1 | 100.0% |   3 → 2 | `ActionDispatch::Response#content_type=` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/response.rb` |

##### `ActionController::Metal#media_type` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                | Location                                                                         |
| ------: | ----: | ------------: | ------: | ------------------------------------- | -------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActionDispatch::Response#media_type` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/response.rb` |

##### `ActionController::Base#allow_forgery_protection` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                         | Location                                                                             |
| ------: | ----: | ------------: | ------: | ---------------------------------------------- | ------------------------------------------------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `ActiveSupport::OrderedOptions#method_missing` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/ordered_options.rb` |

##### `ActionController::Base.default_static_extension` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `AbstractController::Base.config` | `<unknown>` |

##### `Array#map` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                         | Location                                                                              |
| -----: | ----: | ------------: | ------: | ------------------------------ | ------------------------------------------------------------------------------------- |
| -25.0% |    -1 | 66.7% → 60.0% |   4 → 3 | `block in stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb` |

##### `ActiveSupport::NumberHelper::NumberConverter#namespace` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                                   | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ActiveSupport::NumberHelper::NumberConverter.namespace` | `<unknown>` |
