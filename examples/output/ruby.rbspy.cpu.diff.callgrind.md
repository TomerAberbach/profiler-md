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

`—` stands for a recursive call's cost, which may be overcounted.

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
| +157.1% |   +11 | 0.4% → 1.1% |  7 → 18 | `Loofah::ScrubBehavior::Node#scrub!`                                     | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |
|  +73.3% |   +11 | 0.9% → 1.6% | 15 → 26 | `String#gsub [c function]`                                               | `<unknown>`                                                                                                    |
|  +47.8% |   +11 | 1.5% → 2.0% | 23 → 34 | `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` | `<unknown>`                                                                                                    |
| +200.0% |   +10 | 0.3% → 0.9% |  5 → 15 | `Kernel#lambda [c function]`                                             | `<unknown>`                                                                                                    |
|  +62.5% |   +10 | 1.0% → 1.6% | 16 → 26 | `Nokogiri::XML::Node#children [c function]`                              | `<unknown>`                                                                                                    |
| +133.3% |    +8 | 0.4% → 0.8% |  6 → 14 | `IO#read [c function]`                                                   | `<unknown>`                                                                                                    |
| +266.7% |    +8 | 0.2% → 0.7% |  3 → 11 | `Random.urandom [c function]`                                            | `<unknown>`                                                                                                    |
|  +41.2% |    +7 | 1.1% → 1.4% | 17 → 24 | `Class#new [c function]`                                                 | `<unknown>`                                                                                                    |
| +700.0% |    +7 | 0.1% → 0.5% |   1 → 8 | `Loofah::ScrubBehavior.resolve_scrubber`                                 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |
|  +38.9% |    +7 | 1.1% → 1.5% | 18 → 25 | `Nokogiri::HTML5::Node#write_to`                                         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`                          |
| +350.0% |    +7 | 0.1% → 0.5% |   2 → 9 | `Nokogiri::XML::Node#internal_subset [c function]`                       | `<unknown>`                                                                                                    |
| +350.0% |    +7 | 0.1% → 0.5% |   2 → 9 | `Rails::HTML::Concern::Scrubber::SafeList#scrub`                         | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`                                |
| +116.7% |    +7 | 0.4% → 0.8% |  6 → 13 | `Rails::HTML::PermitScrubber#skip_node?`                                 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`                                |
|  +35.0% |    +7 | 1.3% → 1.6% | 20 → 27 | `String#split [c function]`                                              | `<unknown>`                                                                                                    |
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
|     new |    +4 | 0.0% → 0.2% |   0 → 4 | `Kernel#Array [c function]`                                | `<unknown>` |
| +400.0% |    +4 | 0.1% → 0.3% |   1 → 5 | `Kernel#block_given? [c function]`                         | `<unknown>` |
|  +23.5% |    +4 | 1.1% → 1.3% | 17 → 21 | `Kernel#require_relative [c function]`                     | `<unknown>` |
| +150.0% |    +3 | 0.1% → 0.3% |   2 → 5 | `Array#initialize_copy [c function]`                       | `<unknown>` |
|  +23.1% |    +3 | 0.8% → 1.0% | 13 → 16 | `Array#join [c function]`                                  | `<unknown>` |
| +150.0% |    +3 | 0.1% → 0.3% |   2 → 5 | `Class#allocate [c function]`                              | `<unknown>` |

##### Third-party

|  Change | Delta |           % | Samples | Function                                                                                      | Location                                                                                                       |
| ------: | ----: | ----------: | ------: | --------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
|     new |   +19 | 0.0% → 1.1% |  0 → 19 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`                               | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |
| +157.1% |   +11 | 0.4% → 1.1% |  7 → 18 | `Loofah::ScrubBehavior::Node#scrub!`                                                          | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |
| +700.0% |    +7 | 0.1% → 0.5% |   1 → 8 | `Loofah::ScrubBehavior.resolve_scrubber`                                                      | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |
|  +38.9% |    +7 | 1.1% → 1.5% | 18 → 25 | `Nokogiri::HTML5::Node#write_to`                                                              | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`                          |
| +350.0% |    +7 | 0.1% → 0.5% |   2 → 9 | `Rails::HTML::Concern::Scrubber::SafeList#scrub`                                              | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`                                |
| +116.7% |    +7 | 0.4% → 0.8% |  6 → 13 | `Rails::HTML::PermitScrubber#skip_node?`                                                      | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`                                |
|  +60.0% |    +6 | 0.6% → 1.0% | 10 → 16 | `Nokogiri::HTML5::DocumentFragment#initialize`                                                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb`             |
|     new |    +6 | 0.0% → 0.4% |   0 → 6 | `Nokogiri::XML::Node#xml?`                                                                    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`                            |
| +300.0% |    +6 | 0.1% → 0.5% |   2 → 8 | `block in scrub!`                                                                             | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |
| +500.0% |    +5 | 0.1% → 0.4% |   1 → 6 | `I18n::Base#normalize_keys`                                                                   | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`                                                               |
| +250.0% |    +5 | 0.1% → 0.4% |   2 → 7 | `Loofah::HTML5::Scrub.prefixed_attribute_name`                                                | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                                               |
|  +35.7% |    +5 | 0.9% → 1.1% | 14 → 19 | `Loofah::Scrubber#traverse_conditionally_bottom_up`                                           | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`                                                  |
| +500.0% |    +5 | 0.1% → 0.4% |   1 → 6 | `Nokogiri::XML::Node#to_format`                                                               | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`                            |
|     new |    +4 | 0.0% → 0.2% |   0 → 4 | `ActionDispatch::Http::MimeNegotiation#params_readable?`                                      | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/mime_negotiation.rb`                         |
| +200.0% |    +4 | 0.1% → 0.4% |   2 → 6 | `I18n::Base#normalize_key`                                                                    | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`                                                               |
| +400.0% |    +4 | 0.1% → 0.3% |   1 → 5 | `Loofah::DocumentDecorator#initialize`                                                        | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |
|  +66.7% |    +4 | 0.4% → 0.6% |  6 → 10 | `Nokogiri::XML::Node#cdata?`                                                                  | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`                            |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`                             |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `ActionView::Helpers::UrlHelper#link_to`                                                      | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb`                                |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `ActionView::OutputBuffer#safe_concat`                                                        | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`                                           |

##### Unknown

|  Change | Delta |           % | Samples | Function                                                                                | Location    |
| ------: | ----: | ----------: | ------: | --------------------------------------------------------------------------------------- | ----------- |
|  +47.8% |   +11 | 1.5% → 2.0% | 23 → 34 | `block in _app_views_statuses_index_html_erb___4544376073180091116_3128`                | `<unknown>` |
|  +24.0% |    +6 | 1.6% → 1.9% | 25 → 31 | `Array#each`                                                                            | `<unknown>` |
| +200.0% |    +2 | 0.1% → 0.2% |   1 → 3 | `block (2 levels) in _app_views_statuses_index_html_erb___4544376073180091116_3128`     | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `ActionController::Base#allow_forgery_protection`                                       | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `ActionController::Base#csrf_token_storage_strategy`                                    | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `ActionController::Base.logger`                                                         | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `ActiveSupport::NumberHelper::NumberConverter#validate_float?`                          | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `ActiveSupport::NumberHelper::NumberConverter.namespace`                                | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `ActiveSupport::TaggedLogging#pop_tags`                                                 | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `Dir.glob`                                                                              | `<unknown>` |
| +100.0% |    +1 |        0.1% |   1 → 2 | `IO#readline`                                                                           | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `Kernel#tap`                                                                            | `<unknown>` |
| +100.0% |    +1 |        0.1% |   1 → 2 | `Time#initialize`                                                                       | `<unknown>` |

#### Improvements

Functions with the largest decrease in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

| Change | Delta |           % |  Samples | Function                                                            | Location                                                                                          |
| -----: | ----: | ----------: | -------: | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -52.6% |   -71 | 8.5% → 3.8% | 135 → 64 | `Module#extend_object [c function]`                                 | `<unknown>`                                                                                       |
| -61.3% |   -19 | 2.0% → 0.7% |  31 → 12 | `Hash#merge [c function]`                                           | `<unknown>`                                                                                       |
| -90.0% |   -18 | 1.3% → 0.1% |   20 → 2 | `Hash#transform_keys [c function]`                                  | `<unknown>`                                                                                       |
| -51.7% |   -15 | 1.8% → 0.8% |  29 → 14 | `String#gsub! [c function]`                                         | `<unknown>`                                                                                       |
| -66.7% |   -14 | 1.3% → 0.4% |   21 → 7 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options`  | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |
| -82.4% |   -14 | 1.1% → 0.2% |   17 → 3 | `Hash#except [c function]`                                          | `<unknown>`                                                                                       |
| -50.0% |   -13 | 1.6% → 0.8% |  26 → 13 | `Kernel#dup [c function]`                                           | `<unknown>`                                                                                       |
| -60.0% |   -12 | 1.3% → 0.5% |   20 → 8 | `ActionView::OutputBuffer#<<`                                       | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`                              |
| -62.5% |   -10 | 1.0% → 0.4% |   16 → 6 | `Nokogiri::XML::DocumentFragment.new`                               | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`  |
| -66.7% |   -10 | 0.9% → 0.3% |   15 → 5 | `Nokogiri::XML::NodeSet#to_html`                                    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`           |
| -50.0% |    -8 | 1.0% → 0.5% |   16 → 8 | `Nokogiri::XML::Document#decorators`                                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`           |
| -85.7% |    -6 | 0.4% → 0.1% |    7 → 1 | `ActionView::Helpers::TagHelper::TagBuilder#content_tag_string`     | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`                   |
| -85.7% |    -6 | 0.4% → 0.1% |    7 → 1 | `ActionView::Helpers::UrlHelper#convert_options_to_data_attributes` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb`                   |
| -12.0% |    -6 | 3.2% → 2.6% |  50 → 44 | `Digest::Base#<< [c function]`                                      | `<unknown>`                                                                                       |
| -85.7% |    -6 | 0.4% → 0.1% |    7 → 1 | `Hash#merge! [c function]`                                          | `<unknown>`                                                                                       |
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
|  -71.4% |    -5 | 0.4% → 0.1% |   7 → 2 | `Rails::HTML::Concern::Serializer::UTF8Encode#serialize`                                                   | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`                   |
|  -71.4% |    -5 | 0.4% → 0.1% |   7 → 2 | `Rails::HTML::PermitScrubber#scrub`                                                                        | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`                   |
| removed |    -4 | 0.3% → 0.0% |   4 → 0 | `I18n::Utils.except`                                                                                       | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/utils.rb`                                            |
|  -16.7% |    -4 | 1.5% → 1.2% | 24 → 20 | `Nokogiri::XML::NodeSet#each`                                                                              | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`           |
| removed |    -4 | 0.3% → 0.0% |   4 → 0 | `Rails::HTML::PermitScrubber#initialize`                                                                   | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`                   |
|  -60.0% |    -3 | 0.3% → 0.1% |   5 → 2 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#parameterize_args` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`                |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `ActionView::Helpers::TagHelper::TagBuilder#tag_option`                                                    | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`                   |
|  -75.0% |    -3 | 0.3% → 0.1% |   4 → 1 | `ActiveSupport::CoreExt::ERBUtil#html_escape`                                                              | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/erb/util.rb`              |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `Loofah.html5_fragment`                                                                                    | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah.rb`                                              |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `block in define_url_helper`                                                                               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`                |

##### Unknown

|  Change | Delta |           % | Samples | Function                                                 | Location    |
| ------: | ----: | ----------: | ------: | -------------------------------------------------------- | ----------- |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `ActionView::Helpers::ControllerHelper#response`         | `<unknown>` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `ActiveSupport::NumberHelper::NumberConverter#namespace` | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<compiled>`                                             | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `AbstractController::Base.config`                        | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ActionController::Base#default_url_options`             | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ActionController::Base._renderers`                      | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ActionController::Metal#session`                        | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ActionDispatch::Callbacks#__callbacks`                  | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ActionView::LookupContext::Accessors#formats=`          | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `Array#select`                                           | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `Hash#initialize`                                        | `<unknown>` |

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

##### `Nokogiri::HTML5::DocumentFragment#initialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb`)

| Change | Delta |      % | Samples | Location                                                                                               |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------------------------------------ |
| +60.0% |    +6 | 100.0% | 10 → 16 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:171` |

##### `Nokogiri::XML::Node#xml?` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`)

| Change | Delta |             % | Samples | Location                                                                                 |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------------------------------------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1274` |

##### `block in scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

|  Change | Delta |      % | Samples | Location                                                         |
| ------: | ----: | -----: | ------: | ---------------------------------------------------------------- |
| +300.0% |    +6 | 100.0% |   2 → 8 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:53` |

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

##### `ActionDispatch::Http::MimeNegotiation#params_readable?` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/mime_negotiation.rb`)

| Change | Delta |             % | Samples | Location                                                                                   |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------ |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/mime_negotiation.rb:227` |

##### `I18n::Base#normalize_key` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`)

|  Change | Delta |      % | Samples | Location                                             |
| ------: | ----: | -----: | ------: | ---------------------------------------------------- |
| +200.0% |    +4 | 100.0% |   2 → 6 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:492` |

##### `Loofah::DocumentDecorator#initialize` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

|  Change | Delta |      % | Samples | Location                                                          |
| ------: | ----: | -----: | ------: | ----------------------------------------------------------------- |
| +400.0% |    +4 | 100.0% |   1 → 5 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:130` |

##### `Nokogiri::XML::Node#cdata?` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`)

| Change | Delta |      % | Samples | Location                                                                                 |
| -----: | ----: | -----: | ------: | ---------------------------------------------------------------------------------------- |
| +66.7% |    +4 | 100.0% |  6 → 10 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1269` |

##### `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`)

| Change | Delta |             % | Samples | Location                                                                               |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:232` |

##### `ActionView::Helpers::UrlHelper#link_to` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb`)

| Change | Delta |             % | Samples | Location                                                                            |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------------------------------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb:208` |

##### `ActionView::OutputBuffer#safe_concat` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`)

| Change | Delta |             % | Samples | Location                                                                |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------------------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb:59` |

##### `block (2 levels) in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

|  Change | Delta |      % | Samples | Location |
| ------: | ----: | -----: | ------: | -------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | 19       |

##### `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

| Change | Delta |             % | Samples | Location |
| -----: | ----: | ------------: | ------: | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | 33       |

##### `ActionController::Base#allow_forgery_protection` (`<unknown>`)

| Change | Delta |             % | Samples | Location |
| -----: | ----: | ------------: | ------: | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | 86       |

##### `ActionController::Base#csrf_token_storage_strategy` (`<unknown>`)

| Change | Delta |             % | Samples | Location |
| -----: | ----: | ------------: | ------: | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | 106      |

##### `ActionController::Base.logger` (`<unknown>`)

| Change | Delta |             % | Samples | Location |
| -----: | ----: | ------------: | ------: | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | 12       |

##### `ActiveSupport::NumberHelper::NumberConverter#validate_float?` (`<unknown>`)

| Change | Delta |             % | Samples | Location |
| -----: | ----: | ------------: | ------: | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | 17       |

##### `ActiveSupport::NumberHelper::NumberConverter.namespace` (`<unknown>`)

| Change | Delta |             % | Samples | Location |
| -----: | ----: | ------------: | ------: | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | 14       |

##### `ActiveSupport::TaggedLogging#pop_tags` (`<unknown>`)

| Change | Delta |             % | Samples | Location |
| -----: | ----: | ------------: | ------: | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | 139      |

##### `Dir.glob` (`<unknown>`)

| Change | Delta |             % | Samples | Location |
| -----: | ----: | ------------: | ------: | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | 413      |

##### `IO#readline` (`<unknown>`)

|  Change | Delta |      % | Samples | Location |
| ------: | ----: | -----: | ------: | -------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | 135      |

##### `Kernel#tap` (`<unknown>`)

| Change | Delta |             % | Samples | Location |
| -----: | ----: | ------------: | ------: | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | 93       |

##### `Time#initialize` (`<unknown>`)

|  Change | Delta |      % | Samples | Location |
| ------: | ----: | -----: | ------: | -------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | 453      |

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

##### `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`)

| Change | Delta |      % | Samples | Location                                                                            |
| -----: | ----: | -----: | ------: | ----------------------------------------------------------------------------------- |
| -71.4% |    -5 | 100.0% |   7 → 2 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:193` |

##### `Rails::HTML::PermitScrubber#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`)

| Change | Delta |      % | Samples | Location                                                                           |
| -----: | ----: | -----: | ------: | ---------------------------------------------------------------------------------- |
| -71.4% |    -5 | 100.0% |   7 → 2 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:80` |

##### `I18n::Utils.except` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/utils.rb`)

|  Change | Delta |             % | Samples | Location                                                 |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/utils.rb:9` |

##### `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`)

| Change | Delta |      % | Samples | Location                                                                                    |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------------------------- |
| -16.7% |    -4 | 100.0% | 24 → 20 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:240` |

##### `Rails::HTML::PermitScrubber#initialize` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`)

|  Change | Delta |             % | Samples | Location                                                                           |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------------------------------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:56` |

##### `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#parameterize_args` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`)

| Change | Delta |      % | Samples | Location                                                                               |
| -----: | ----: | -----: | ------: | -------------------------------------------------------------------------------------- |
| -60.0% |    -3 | 100.0% |   5 → 2 | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:256` |

##### `ActionView::Helpers::TagHelper::TagBuilder#tag_option` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`)

|  Change | Delta |             % | Samples | Location                                                                            |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:310` |

##### `ActiveSupport::CoreExt::ERBUtil#html_escape` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/erb/util.rb`)

| Change | Delta |      % | Samples | Location                                                                                |
| -----: | ----: | -----: | ------: | --------------------------------------------------------------------------------------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/erb/util.rb:17` |

##### `Loofah.html5_fragment` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah.rb`)

|  Change | Delta |             % | Samples | Location                                                 |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah.rb:104` |

##### `block in define_url_helper` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`)

|  Change | Delta |             % | Samples | Location                                                                               |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:344` |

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

##### `AbstractController::Base.config` (`<unknown>`)

|  Change | Delta |             % | Samples | Location |
| ------: | ----: | ------------: | ------: | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | 49       |

##### `ActionController::Base#default_url_options` (`<unknown>`)

|  Change | Delta |             % | Samples | Location |
| ------: | ----: | ------------: | ------: | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | 100      |

##### `ActionController::Base._renderers` (`<unknown>`)

|  Change | Delta |             % | Samples | Location |
| ------: | ----: | ------------: | ------: | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | 43       |

##### `ActionController::Metal#session` (`<unknown>`)

|  Change | Delta |             % | Samples | Location |
| ------: | ----: | ------------: | ------: | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | 176      |

##### `ActionDispatch::Callbacks#__callbacks` (`<unknown>`)

|  Change | Delta |             % | Samples | Location |
| ------: | ----: | ------------: | ------: | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | 70       |

##### `ActionView::LookupContext::Accessors#formats=` (`<unknown>`)

|  Change | Delta |             % | Samples | Location |
| ------: | ----: | ------------: | ------: | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | 34       |

##### `Array#select` (`<unknown>`)

|  Change | Delta |             % | Samples | Location |
| ------: | ----: | ------------: | ------: | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | 276      |

##### `Hash#initialize` (`<unknown>`)

|  Change | Delta |             % | Samples | Location |
| ------: | ----: | ------------: | ------: | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | 39       |

### Total samples

#### Regressions

Functions with the largest increase in samples collected within the function and its callees, excluding recursive calls. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |            % |       Samples | Function                                                                 | Location                                                                                                       |
| ------: | ----: | -----------: | ------------: | ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
|   +5.1% |   +80 |        99.9% | 1,582 → 1,662 | `<main>`                                                                 | `./profile.rb`                                                                                                 |
|  +78.2% |   +79 | 6.4% → 10.8% |     101 → 180 | `Kernel#require_relative [c function]`                                   | `<unknown>`                                                                                                    |
| +138.9% |   +50 |  2.3% → 5.2% |       36 → 86 | `Kernel.require [c function]`                                            | `<unknown>`                                                                                                    |
| +108.3% |   +26 |  1.5% → 3.0% |       24 → 50 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`          | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |
|  +26.3% |   +26 |  6.3% → 7.5% |      99 → 125 | `Nokogiri::HTML5::Node#write_to`                                         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`                          |
|  +48.0% |   +24 |  3.2% → 4.4% |       50 → 74 | `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` | `<unknown>`                                                                                                    |
| +275.0% |   +22 |  0.5% → 1.8% |        8 → 30 | `ActionView::Helpers::UrlHelper#link_to`                                 | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb`                                |
| +300.0% |   +18 |  0.4% → 1.4% |        6 → 24 | `I18n::Backend::Simple::Implementation#lookup`                           | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/simple.rb`                                                |
| +360.0% |   +18 |  0.3% → 1.4% |        5 → 23 | `I18n::Base#normalize_keys`                                              | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`                                                               |
| +225.0% |   +18 |  0.5% → 1.6% |        8 → 26 | `Loofah::ScrubBehavior::Node#scrub!`                                     | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |
|  +28.6% |   +18 |  4.0% → 4.9% |       63 → 81 | `Nokogiri::Gumbo.fragment [c function]`                                  | `<unknown>`                                                                                                    |
|  +30.9% |   +17 |  3.5% → 4.3% |       55 → 72 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse`                       | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |
|  +27.5% |   +14 |  3.2% → 3.9% |       51 → 65 | `Nokogiri::HTML4::Document.new [c function]`                             | `<unknown>`                                                                                                    |
|  +26.4% |   +14 |  3.3% → 4.0% |       53 → 67 | `Nokogiri::XML::Node#html_standard_serialize [c function]`               | `<unknown>`                                                                                                    |
|  +87.5% |   +14 |  1.0% → 1.8% |       16 → 30 | `String#gsub [c function]`                                               | `<unknown>`                                                                                                    |
|  +33.3% |   +12 |  2.3% → 2.9% |       36 → 48 | `Rails::HTML::PermitScrubber#scrub`                                      | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`                                |
| +137.5% |   +11 |  0.5% → 1.1% |        8 → 19 | `ActionDispatch::Journey::Format::Parameter#escape`                      | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb`                              |
| +137.5% |   +11 |  0.5% → 1.1% |        8 → 19 | `ActionDispatch::Journey::Router::Utils.escape_segment`                  | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb`                          |
| +137.5% |   +11 |  0.5% → 1.1% |        8 → 19 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape_segment`      | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb`                          |
| +137.5% |   +11 |  0.5% → 1.1% |        8 → 19 | `block in <class:Format>`                                                | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb`                              |

##### Native

|  Change | Delta |            % |   Samples | Function                                                   | Location    |
| ------: | ----: | -----------: | --------: | ---------------------------------------------------------- | ----------- |
|  +78.2% |   +79 | 6.4% → 10.8% | 101 → 180 | `Kernel#require_relative [c function]`                     | `<unknown>` |
| +138.9% |   +50 |  2.3% → 5.2% |   36 → 86 | `Kernel.require [c function]`                              | `<unknown>` |
|  +28.6% |   +18 |  4.0% → 4.9% |   63 → 81 | `Nokogiri::Gumbo.fragment [c function]`                    | `<unknown>` |
|  +27.5% |   +14 |  3.2% → 3.9% |   51 → 65 | `Nokogiri::HTML4::Document.new [c function]`               | `<unknown>` |
|  +26.4% |   +14 |  3.3% → 4.0% |   53 → 67 | `Nokogiri::XML::Node#html_standard_serialize [c function]` | `<unknown>` |
|  +87.5% |   +14 |  1.0% → 1.8% |   16 → 30 | `String#gsub [c function]`                                 | `<unknown>` |
| +200.0% |   +10 |  0.3% → 0.9% |    5 → 15 | `Kernel#lambda [c function]`                               | `<unknown>` |
|  +62.5% |   +10 |  1.0% → 1.6% |   16 → 26 | `Nokogiri::XML::Node#children [c function]`                | `<unknown>` |
| +133.3% |    +8 |  0.4% → 0.8% |    6 → 14 | `IO#read [c function]`                                     | `<unknown>` |
| +266.7% |    +8 |  0.2% → 0.7% |    3 → 11 | `Random.urandom [c function]`                              | `<unknown>` |
| +175.0% |    +7 |  0.3% → 0.7% |    4 → 11 | `Hash#fetch [c function]`                                  | `<unknown>` |
| +350.0% |    +7 |  0.1% → 0.5% |     2 → 9 | `Nokogiri::XML::Node#internal_subset [c function]`         | `<unknown>` |
|  +35.0% |    +7 |  1.3% → 1.6% |   20 → 27 | `String#split [c function]`                                | `<unknown>` |
| +233.3% |    +7 |  0.2% → 0.6% |    3 → 10 | `StringIO.new [c function]`                                | `<unknown>` |
| +100.0% |    +5 |  0.3% → 0.6% |    5 → 10 | `Array#flatten [c function]`                               | `<unknown>` |
| +133.3% |    +4 |  0.2% → 0.4% |     3 → 7 | `File.directory? [c function]`                             | `<unknown>` |
|     new |    +4 |  0.0% → 0.2% |     0 → 4 | `Kernel#Array [c function]`                                | `<unknown>` |
| +400.0% |    +4 |  0.1% → 0.3% |     1 → 5 | `Kernel#block_given? [c function]`                         | `<unknown>` |
| +200.0% |    +4 |  0.1% → 0.4% |     2 → 6 | `StringIO#initialize [c function]`                         | `<unknown>` |
| +150.0% |    +3 |  0.1% → 0.3% |     2 → 5 | `Array#initialize_copy [c function]`                       | `<unknown>` |

##### Third-party

|  Change | Delta |           % |  Samples | Function                                                            | Location                                                                                                       |
| ------: | ----: | ----------: | -------: | ------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| +108.3% |   +26 | 1.5% → 3.0% |  24 → 50 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`     | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |
|  +26.3% |   +26 | 6.3% → 7.5% | 99 → 125 | `Nokogiri::HTML5::Node#write_to`                                    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`                          |
| +275.0% |   +22 | 0.5% → 1.8% |   8 → 30 | `ActionView::Helpers::UrlHelper#link_to`                            | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb`                                |
| +300.0% |   +18 | 0.4% → 1.4% |   6 → 24 | `I18n::Backend::Simple::Implementation#lookup`                      | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/simple.rb`                                                |
| +360.0% |   +18 | 0.3% → 1.4% |   5 → 23 | `I18n::Base#normalize_keys`                                         | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`                                                               |
| +225.0% |   +18 | 0.5% → 1.6% |   8 → 26 | `Loofah::ScrubBehavior::Node#scrub!`                                | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |
|  +30.9% |   +17 | 3.5% → 4.3% |  55 → 72 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse`                  | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |
|  +33.3% |   +12 | 2.3% → 2.9% |  36 → 48 | `Rails::HTML::PermitScrubber#scrub`                                 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`                                |
| +137.5% |   +11 | 0.5% → 1.1% |   8 → 19 | `ActionDispatch::Journey::Format::Parameter#escape`                 | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb`                              |
| +137.5% |   +11 | 0.5% → 1.1% |   8 → 19 | `ActionDispatch::Journey::Router::Utils.escape_segment`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb`                          |
| +137.5% |   +11 | 0.5% → 1.1% |   8 → 19 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape_segment` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb`                          |
| +137.5% |   +11 | 0.5% → 1.1% |   8 → 19 | `block in <class:Format>`                                           | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb`                              |
|  +84.6% |   +11 | 0.8% → 1.4% |  13 → 24 | `block in evaluate`                                                 | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb`                              |
|  +83.3% |   +10 | 0.8% → 1.3% |  12 → 22 | `Nokogiri::HTML5::DocumentFragment#initialize`                      | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb`             |
|  +16.1% |    +9 | 3.5% → 3.9% |  56 → 65 | `Rails::HTML::PermitScrubber#scrub_attribute`                       | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`                                |
|  +61.5% |    +8 | 0.8% → 1.3% |  13 → 21 | `Loofah::HTML5::Scrub.cdata_needs_escaping?`                        | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                                               |
| +266.7% |    +8 | 0.2% → 0.7% |   3 → 11 | `SecureRandom.gen_random_urandom`                                   | `/usr/local/bundle/gems/securerandom-0.4.1/lib/securerandom.rb`                                                |
| +133.3% |    +8 | 0.4% → 0.8% |   6 → 14 | `TZInfo::DataSources::ZoneinfoReader#check_read`                    | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb`                               |
| +116.7% |    +7 | 0.4% → 0.8% |   6 → 13 | `I18n::Base#config`                                                 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`                                                               |
| +233.3% |    +7 | 0.2% → 0.6% |   3 → 10 | `Loofah::HTML5::Scrub.prefixed_attribute_name`                      | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                                               |

##### Unknown

|  Change | Delta |           % | Samples | Function                                                                                     | Location    |
| ------: | ----: | ----------: | ------: | -------------------------------------------------------------------------------------------- | ----------- |
|  +48.0% |   +24 | 3.2% → 4.4% | 50 → 74 | `block in _app_views_statuses_index_html_erb___4544376073180091116_3128`                     | `<unknown>` |
| +700.0% |    +7 | 0.1% → 0.5% |   1 → 8 | `I18n::Base#default_separator`                                                               | `<unknown>` |
| +400.0% |    +4 | 0.1% → 0.3% |   1 → 5 | `block (2 levels) in _app_views_statuses_index_html_erb___4544376073180091116_3128`          | `<unknown>` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `ActionController::Base#csrf_token_storage_strategy`                                         | `<unknown>` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `ActionController::Base.logger`                                                              | `<unknown>` |
| +200.0% |    +2 | 0.1% → 0.2% |   1 → 3 | `ActiveSupport::BroadcastLogger#info`                                                        | `<unknown>` |
|  +16.7% |    +1 |        0.4% |   6 → 7 | `#<Class:0xffff86726ec0>#_app_views_layouts_application_html_erb___2491431836859781413_3952` | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128`      | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `ActiveSupport::NumberHelper::NumberConverter.namespace`                                     | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `ActiveSupport::TaggedLogging#pop_tags`                                                      | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `Dir.glob`                                                                                   | `<unknown>` |
| +100.0% |    +1 |        0.1% |   1 → 2 | `IO#readline`                                                                                | `<unknown>` |
|  +33.3% |    +1 |        0.2% |   3 → 4 | `Kernel#tap`                                                                                 | `<unknown>` |
| +100.0% |    +1 |        0.1% |   1 → 2 | `Time#initialize`                                                                            | `<unknown>` |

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
| -81.8% |   -18 |   1.4% → 0.2% |    22 → 4 | `ActiveSupport::NumberHelper::NumberConverter#format_options`      | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |
| -90.0% |   -18 |   1.3% → 0.1% |    20 → 2 | `Hash#transform_keys [c function]`                                 | `<unknown>`                                                                                       |
| -85.7% |   -18 |   1.3% → 0.2% |    21 → 3 | `I18n::Utils.except`                                               | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/utils.rb`                                            |
| -60.7% |   -17 |   1.8% → 0.7% |   28 → 11 | `ActionView::OutputBuffer#<<`                                      | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`                              |
| -55.2% |   -16 |   1.8% → 0.8% |   29 → 13 | `I18n::Backend::Fallbacks#translate`                               | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`                                |
| -44.4% |   -16 |   2.3% → 1.2% |   36 → 20 | `Kernel#dup [c function]`                                          | `<unknown>`                                                                                       |
| -51.7% |   -15 |   1.8% → 0.8% |   29 → 14 | `String#gsub! [c function]`                                        | `<unknown>`                                                                                       |
| -87.5% |   -14 |   1.0% → 0.1% |    16 → 2 | `ActionView::Helpers::NumberHelper#delegate_number_helper_method`  | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`                |
| -82.4% |   -14 |   1.1% → 0.2% |    17 → 3 | `Hash#except [c function]`                                         | `<unknown>`                                                                                       |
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
|  -66.7% |    -2 |   0.2% → 0.1% |     3 → 1 | `ActionController::Base::HelperMethods#protect_against_forgery?` | `<unknown>` |
| removed |    -2 |   0.1% → 0.0% |     2 → 0 | `ActionView::Helpers::ControllerHelper#response`                 | `<unknown>` |
| removed |    -2 |   0.1% → 0.0% |     2 → 0 | `ActionView::ViewPaths#formats=`                                 | `<unknown>` |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `<compiled>`                                                     | `<unknown>` |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `AbstractController::Base.config`                                | `<unknown>` |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `ActionController::Base#_renderers`                              | `<unknown>` |
|  -50.0% |    -1 |          0.1% |     2 → 1 | `ActionController::Base#allow_forgery_protection`                | `<unknown>` |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `ActionController::Base#default_url_options`                     | `<unknown>` |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `ActionController::Base._renderers`                              | `<unknown>` |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `ActionController::Base.default_static_extension`                | `<unknown>` |
|  -33.3% |    -1 |   0.2% → 0.1% |     3 → 2 | `ActionController::Metal#content_type=`                          | `<unknown>` |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `ActionController::Metal#media_type`                             | `<unknown>` |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `ActionController::Metal#session`                                | `<unknown>` |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `ActionDispatch::Callbacks#__callbacks`                          | `<unknown>` |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `ActionView::LookupContext::Accessors#formats=`                  | `<unknown>` |
|  -50.0% |    -1 |          0.1% |     2 → 1 | `ActiveSupport::NumberHelper::NumberConverter#namespace`         | `<unknown>` |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `ActiveSupport::NumberHelper::NumberConverter#validate_float`    | `<unknown>` |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `ActiveSupport::NumberHelper::NumberConverter.validate_float`    | `<unknown>` |

#### Callers

Callers with the largest change in contribution to each function's total samples. Inlining can make caller attribution imprecise.

##### `Kernel#require_relative [c function]` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller                        | Location       |
| -----: | ----: | -----: | --------: | ----------------------------- | -------------- |
| +78.2% |   +79 | 100.0% | 101 → 180 | `<main>`                      | `./profile.rb` |
|      — |     — |      — |         — | `Kernel.require [c function]` | `<unknown>`    |

##### `Kernel.require [c function]` (`<unknown>`)

| Change | Delta |  % | Samples | Caller                                | Location                                    |
| -----: | ----: | -: | ------: | ------------------------------------- | ------------------------------------------- |
|      — |     — |  — |       — | `block (2 levels) in replace_require` | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb` |

##### `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb`)

| Change | Delta |  % | Samples | Caller                                                            | Location                                                                                                       |
| -----: | ----: | -: | ------: | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
|      — |     — |  — |       — | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |

##### `Nokogiri::HTML5::Node#write_to` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`)

| Change | Delta |  % | Samples | Caller                          | Location                                                                            |
| -----: | ----: | -: | ------: | ------------------------------- | ----------------------------------------------------------------------------------- |
|      — |     — |  — |       — | `Nokogiri::XML::Node#serialize` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb` |

##### `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

| Change | Delta |  % | Samples | Caller       | Location    |
| -----: | ----: | -: | ------: | ------------ | ----------- |
|      — |     — |  — |       — | `Array#each` | `<unknown>` |

##### `ActionView::Helpers::UrlHelper#link_to` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb`)

| Change | Delta |         % | Samples | Caller                                                                   | Location    |
| -----: | ----: | --------: | ------: | ------------------------------------------------------------------------ | ----------- |
|      — |     — | — → 93.3% |  — → 28 | `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` | `<unknown>` |

##### `I18n::Backend::Simple::Implementation#lookup` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/simple.rb`)

| Change | Delta |  % | Samples | Caller                          | Location                                                      |
| -----: | ----: | -: | ------: | ------------------------------- | ------------------------------------------------------------- |
|      — |     — |  — |       — | `I18n::Backend::Base#translate` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb` |

##### `I18n::Base#normalize_keys` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`)

|  Change | Delta |      % | Samples | Caller                                         | Location                                                        |
| ------: | ----: | -----: | ------: | ---------------------------------------------- | --------------------------------------------------------------- |
| +360.0% |   +18 | 100.0% |  5 → 23 | `I18n::Backend::Simple::Implementation#lookup` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/simple.rb` |

##### `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

| Change | Delta |  % | Samples | Caller                                           | Location                                                                        |
| -----: | ----: | -: | ------: | ------------------------------------------------ | ------------------------------------------------------------------------------- |
|      — |     — |  — |       — | `block in scrub!`                                | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                   |
|      — |     — |  — |       — | `Rails::HTML::Concern::Scrubber::SafeList#scrub` | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb` |

##### `Nokogiri::Gumbo.fragment [c function]` (`<unknown>`)

| Change | Delta |  % | Samples | Caller                                         | Location                                                                                           |
| -----: | ----: | -: | ------: | ---------------------------------------------- | -------------------------------------------------------------------------------------------------- |
|      — |     — |  — |       — | `Nokogiri::HTML5::DocumentFragment#initialize` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb` |

##### `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

| Change | Delta |  % | Samples | Caller                  | Location                                             |
| -----: | ----: | -: | ------: | ----------------------- | ---------------------------------------------------- |
|      — |     — |  — |       — | `Loofah.html5_fragment` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah.rb` |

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
|     new |    +2 |   0.0% → 6.7% |   0 → 2 | `Loofah::HTML5::Scrub.allowed_uri?`                                 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                      |
| +100.0% |    +2 | 12.5% → 13.3% |   2 → 4 | `Loofah::HTML5::Scrub.decode_numeric_character_references`          | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                      |
|  -20.0% |    -1 | 31.3% → 13.3% |   5 → 4 | `block in force_correct_attribute_escaping!`                        | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                      |

##### `Rails::HTML::PermitScrubber#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`)

| Change | Delta |  % | Samples | Caller                                              | Location                                                      |
| -----: | ----: | -: | ------: | --------------------------------------------------- | ------------------------------------------------------------- |
|      — |     — |  — |       — | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb` |

##### `ActionDispatch::Journey::Format::Parameter#escape` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb`)

|  Change | Delta |      % | Samples | Caller              | Location                                                                          |
| ------: | ----: | -----: | ------: | ------------------- | --------------------------------------------------------------------------------- |
| +137.5% |   +11 | 100.0% |  8 → 19 | `block in evaluate` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb` |

##### `ActionDispatch::Journey::Router::Utils.escape_segment` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb`)

|  Change | Delta |      % | Samples | Caller                    | Location                                                                          |
| ------: | ----: | -----: | ------: | ------------------------- | --------------------------------------------------------------------------------- |
| +137.5% |   +11 | 100.0% |  8 → 19 | `block in <class:Format>` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb` |

##### `ActionDispatch::Journey::Router::Utils::UriEncoder#escape_segment` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb`)

|  Change | Delta |      % | Samples | Caller                                                  | Location                                                                              |
| ------: | ----: | -----: | ------: | ------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| +137.5% |   +11 | 100.0% |  8 → 19 | `ActionDispatch::Journey::Router::Utils.escape_segment` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb` |

##### `block in <class:Format>` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb`)

|  Change | Delta |      % | Samples | Caller                                              | Location                                                                          |
| ------: | ----: | -----: | ------: | --------------------------------------------------- | --------------------------------------------------------------------------------- |
| +137.5% |   +11 | 100.0% |  8 → 19 | `ActionDispatch::Journey::Format::Parameter#escape` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb` |

##### `Kernel#lambda [c function]` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                           | Location                                                                              |
| ------: | ----: | -----: | ------: | -------------------------------- | ------------------------------------------------------------------------------------- |
| +200.0% |   +10 | 100.0% |  5 → 15 | `Nokogiri::HTML5::Node#write_to` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb` |

##### `Nokogiri::XML::Node#children [c function]` (`<unknown>`)

| Change | Delta |  % | Samples | Caller                                              | Location                                                                                         |
| -----: | ----: | -: | ------: | --------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|      — |     — |  — |       — | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`                                    |
|      — |     — |  — |       — | `Nokogiri::XML::DocumentFragment#to_html`           | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb` |
|      — |     — |  — |       — | `Loofah::ScrubBehavior::Node#scrub!`                | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                    |

##### `IO#read [c function]` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                           | Location                                                                         |
| ------: | ----: | -----: | ------: | ------------------------------------------------ | -------------------------------------------------------------------------------- |
| +133.3% |    +8 | 100.0% |  6 → 14 | `TZInfo::DataSources::ZoneinfoReader#check_read` | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb` |

##### `Random.urandom [c function]` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                            | Location                                                        |
| ------: | ----: | -----: | ------: | --------------------------------- | --------------------------------------------------------------- |
| +266.7% |    +8 | 100.0% |  3 → 11 | `SecureRandom.gen_random_urandom` | `/usr/local/bundle/gems/securerandom-0.4.1/lib/securerandom.rb` |

##### `Hash#fetch [c function]` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                                       | Location                                                                                            |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `Rack::Mime.mime_type`                                       | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/mime.rb`                                                |
|       — |     — |            — |       — | `Rack::Request::Env#fetch_header`                            | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/request.rb`                                             |
|       — |     — |            — |       — | `ActionController::RequestForgeryProtection#real_csrf_token` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb` |
|       — |     — |            — |       — | `ActionDispatch::Request::Session::Options#id`               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/request/session.rb`                    |
| removed |     — |            — |       — | `I18n::Backend::Fallbacks#translate`                         | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`                                  |

##### `Nokogiri::XML::Node#internal_subset [c function]` (`<unknown>`)

| Change | Delta |  % | Samples | Caller                                  | Location    |
| -----: | ----: | -: | ------: | --------------------------------------- | ----------- |
|      — |     — |  — |       — | `Nokogiri::Gumbo.fragment [c function]` | `<unknown>` |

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

##### `Kernel#Array [c function]` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                         | Location                                                                                |
| -----: | ----: | -----------: | ------: | ---------------------------------------------- | --------------------------------------------------------------------------------------- |
|    new |    +3 | 0.0% → 75.0% |   0 → 3 | `ActionView::AbstractRenderer#prepend_formats` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/abstract_renderer.rb` |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `ActionDispatch::SSL#flag_cookies_as_secure!`  | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb`         |

##### `Kernel#block_given? [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                           | Location                                                                                |
| ------: | ----: | ------------: | ------: | -------------------------------- | --------------------------------------------------------------------------------------- |
|     new |    +4 |  0.0% → 80.0% |   0 → 4 | `Nokogiri::XML::NodeSet#each`    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |
|     new |    +1 |  0.0% → 20.0% |   0 → 1 | `Nokogiri::HTML5::Node#write_to` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`   |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `TZInfo::Timestamp.for`          | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/timestamp.rb`                           |

##### `StringIO#initialize [c function]` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                      | Location    |
| ------: | ----: | -----: | ------: | --------------------------- | ----------- |
| +200.0% |    +4 | 100.0% |   2 → 6 | `StringIO.new [c function]` | `<unknown>` |

##### `Array#initialize_copy [c function]` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                               | Location    |
| ------: | ----: | -----: | ------: | ------------------------------------ | ----------- |
| +150.0% |    +3 | 100.0% |   2 → 5 | `Kernel#initialize_dup [c function]` | `<unknown>` |

##### `block in evaluate` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb`)

| Change | Delta |  % | Samples | Caller       | Location    |
| -----: | ----: | -: | ------: | ------------ | ----------- |
|      — |     — |  — |       — | `Array#each` | `<unknown>` |

##### `Nokogiri::HTML5::DocumentFragment#initialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb`)

| Change | Delta |  % | Samples | Caller                                | Location                                                                                         |
| -----: | ----: | -: | ------: | ------------------------------------- | ------------------------------------------------------------------------------------------------ |
|      — |     — |  — |       — | `Nokogiri::XML::DocumentFragment.new` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb` |

##### `Rails::HTML::PermitScrubber#scrub_attribute` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`)

| Change | Delta |  % | Samples | Caller                      | Location                                                                        |
| -----: | ----: | -: | ------: | --------------------------- | ------------------------------------------------------------------------------- |
|      — |     — |  — |       — | `block in scrub_attributes` | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb` |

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

##### `Loofah::HTML5::Scrub.prefixed_attribute_name` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`)

|  Change | Delta |      % | Samples | Caller                                        | Location                                                                        |
| ------: | ----: | -----: | ------: | --------------------------------------------- | ------------------------------------------------------------------------------- |
| +233.3% |    +7 | 100.0% |  3 → 10 | `Rails::HTML::PermitScrubber#scrub_attribute` | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb` |

##### `I18n::Base#default_separator` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                      | Location                                         |
| ------: | ----: | -----: | ------: | --------------------------- | ------------------------------------------------ |
| +700.0% |    +7 | 100.0% |   1 → 8 | `I18n::Base#normalize_keys` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb` |

##### `block (2 levels) in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

| Change | Delta |  % | Samples | Caller       | Location    |
| -----: | ----: | -: | ------: | ------------ | ----------- |
|      — |     — |  — |       — | `Array#each` | `<unknown>` |

##### `ActionController::Base#csrf_token_storage_strategy` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                     | Location                                                                                            |
| -----: | ----: | ------------: | ------: | -------------------------- | --------------------------------------------------------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `block in real_csrf_token` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb` |

##### `ActionController::Base.logger` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                   | Location                                                                          |
| -----: | ----: | ------------: | ------: | ---------------------------------------- | --------------------------------------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `ActionController::LogSubscriber#logger` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/log_subscriber.rb` |

##### `ActiveSupport::BroadcastLogger#info` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                         | Location                                                         |
| ------: | ----: | -----: | ------: | ------------------------------ | ---------------------------------------------------------------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `Rails::Rack::Logger#call_app` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb` |

##### `#<Class:0xffff86726ec0>#_app_views_layouts_application_html_erb___2491431836859781413_3952` (`<unknown>`)

| Change | Delta |  % | Samples | Caller                            | Location    |
| -----: | ----: | -: | ------: | --------------------------------- | ----------- |
|      — |     — |  — |       — | `Kernel#public_send [c function]` | `<unknown>` |

##### `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

| Change | Delta |  % | Samples | Caller                            | Location    |
| -----: | ----: | -: | ------: | --------------------------------- | ----------- |
|      — |     — |  — |       — | `Kernel#public_send [c function]` | `<unknown>` |

##### `ActiveSupport::NumberHelper::NumberConverter.namespace` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                   | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ActiveSupport::NumberHelper::NumberConverter#namespace` | `<unknown>` |

##### `ActiveSupport::TaggedLogging#pop_tags` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                          | Location                                                                            |
| -----: | ----: | ------------: | ------: | ----------------------------------------------- | ----------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ActiveSupport::BroadcastLogger#method_missing` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/broadcast_logger.rb` |

##### `Dir.glob` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                        | Location                                     |
| -----: | ----: | ------------: | ------: | ----------------------------- | -------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `Gem::Util.glob_files_in_dir` | `/usr/local/lib/ruby/3.4.0/rubygems/util.rb` |

##### `IO#readline` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                      | Location                                                                         |
| -----: | ----: | -----------: | ------: | ------------------------------------------- | -------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `TZInfo::DataSources::ZoneinfoReader#parse` | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb` |

##### `Kernel#tap` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                          | Location                                                                                 |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
|  +50.0% |    +1 | 66.7% → 75.0% |   2 → 3 | `ActionDispatch::SSL#call`                                      | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb`          |
|     new |    +1 |  0.0% → 25.0% |   0 → 1 | `ActiveSupport::ExecutionWrapper.run!`                          | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb`     |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `Nokogiri::VersionInfo#to_hash`                                 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/version/info.rb`  |
|     new |     — |             — |       — | `ActionController::DefaultHeaders::ClassMethods#make_response!` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/default_headers.rb` |
| removed |     — |             — |       — | `block in to_hash`                                              | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/version/info.rb`  |

##### `Time#initialize` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                   | Location    |
| ------: | ----: | -----: | ------: | ------------------------ | ----------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `Class#new [c function]` | `<unknown>` |

##### `Array#each` (`<unknown>`)

| Change | Delta |           % | Samples | Caller                                                                                  | Location                                                                                |
| -----: | ----: | ----------: | ------: | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| -44.4% |    -4 | 3.4% → 2.7% |   9 → 5 | `ActionDispatch::FileHandler#each_precompressed_filepath`                               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb`      |
|      — |     — |           — |       — | `block in decorate`                                                                     | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |
|      — |     — |           — |       — | `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` | `<unknown>`                                                                             |
|      — |     — |           — |       — | `ActionDispatch::Journey::Format#evaluate`                                              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb`       |
|      — |     — |           — |       — | `I18n::Backend::Fallbacks#translate`                                                    | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`                      |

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

| Change | Delta |  % | Samples | Caller                                                        | Location                                                                                          |
| -----: | ----: | -: | ------: | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
|      — |     — |  — |       — | `ActiveSupport::NumberHelper::NumberConverter#format_options` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |

##### `I18n::Backend::Base#translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb`)

| Change | Delta |  % | Samples | Caller                          | Location                                                           |
| -----: | ----: | -: | ------: | ------------------------------- | ------------------------------------------------------------------ |
|      — |     — |  — |       — | `block (2 levels) in translate` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb` |

##### `Nokogiri::XML::NodeSet#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`)

| Change | Delta |  % | Samples | Caller                                    | Location                                                                                         |
| -----: | ----: | -: | ------: | ----------------------------------------- | ------------------------------------------------------------------------------------------------ |
|      — |     — |  — |       — | `Nokogiri::XML::DocumentFragment#to_html` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb` |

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

##### `ActiveSupport::NumberHelper::NumberConverter#format_options` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`)

| Change | Delta |  % | Samples | Caller                                                 | Location                                                                                          |
| -----: | ----: | -: | ------: | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
|      — |     — |  — |       — | `ActiveSupport::NumberHelper::NumberConverter#options` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |

##### `Hash#transform_keys [c function]` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                | Location                                                                              |
| -----: | ----: | -----: | ------: | --------------------- | ------------------------------------------------------------------------------------- |
| -90.0% |   -18 | 100.0% |  20 → 2 | `Hash#symbolize_keys` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/hash/keys.rb` |

##### `I18n::Utils.except` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/utils.rb`)

| Change | Delta |      % | Samples | Caller                          | Location                                                      |
| -----: | ----: | -----: | ------: | ------------------------------- | ------------------------------------------------------------- |
| -85.7% |   -18 | 100.0% |  21 → 3 | `I18n::Backend::Base#translate` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb` |

##### `ActionView::OutputBuffer#<<` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`)

| Change | Delta |             % | Samples | Caller                                                                                       | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------- | ----------- |
| -65.2% |   -15 | 82.1% → 72.7% |  23 → 8 | `block in _app_views_statuses_index_html_erb___4544376073180091116_3128`                     | `<unknown>` |
| -40.0% |    -2 | 17.9% → 27.3% |   5 → 3 | `#<Class:0xffff86726ec0>#_app_views_layouts_application_html_erb___2491431836859781413_3952` | `<unknown>` |

##### `I18n::Backend::Fallbacks#translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`)

| Change | Delta |  % | Samples | Caller                   | Location                                         |
| -----: | ----: | -: | ------: | ------------------------ | ------------------------------------------------ |
|      — |     — |  — |       — | `block in translate_key` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb` |

##### `Kernel#dup [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                                                                                          |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
|  -83.3% |   -10 | 33.3% → 10.0% |  12 → 2 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options`    | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |
|  -75.0% |    -9 | 33.3% → 15.0% |  12 → 3 | `ActiveSupport::NumberHelper::NumberConverter#default_format_options` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |
|  -83.3% |    -5 |  16.7% → 5.0% |   6 → 1 | `ActionController::UrlFor#url_options`                                | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/url_for.rb`                  |
| +100.0% |    +4 | 11.1% → 40.0% |   4 → 8 | `ActionDispatch::Journey::Format#evaluate`                            | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb`                 |
|     new |    +2 |  0.0% → 10.0% |   0 → 2 | `Rails::HTML::PermitScrubber#attributes=`                             | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`                   |

##### `String#gsub! [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                          | Location                                                                                                         |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| removed |   -12 |  41.4% → 0.0% |  12 → 0 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_to_delimited_converter.rb` |
|  -21.4% |    -3 | 48.3% → 78.6% | 14 → 11 | `Loofah::HTML5::Scrub.allowed_uri?`                             | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                                                 |

##### `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`)

| Change | Delta |  % | Samples | Caller                                                    | Location                                                                           |
| -----: | ----: | -: | ------: | --------------------------------------------------------- | ---------------------------------------------------------------------------------- |
|      — |     — |  — |       — | `ActionView::Helpers::NumberHelper#number_with_delimiter` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb` |

##### `Hash#except [c function]` (`<unknown>`)

| Change | Delta |      % | Samples | Caller               | Location                                               |
| -----: | ----: | -----: | ------: | -------------------- | ------------------------------------------------------ |
| -82.4% |   -14 | 100.0% |  17 → 3 | `I18n::Utils.except` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/utils.rb` |

##### `ActionView::Helpers::TagHelper#content_tag` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`)

| Change | Delta |          % | Samples | Caller                                   | Location                                                                        |
| -----: | ----: | ---------: | ------: | ---------------------------------------- | ------------------------------------------------------------------------------- |
|      — |     — | — → 100.0% |  — → 26 | `ActionView::Helpers::UrlHelper#link_to` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb` |

##### `ActionView::Helpers::TagHelper::TagBuilder#content_tag_string` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`)

| Change | Delta |      % | Samples | Caller                                       | Location                                                                        |
| -----: | ----: | -----: | ------: | -------------------------------------------- | ------------------------------------------------------------------------------- |
| -34.4% |   -11 | 100.0% | 32 → 21 | `ActionView::Helpers::TagHelper#content_tag` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb` |

##### `Enumerator#each [c function]` (`<unknown>`)

| Change | Delta |  % | Samples | Caller                             | Location    |
| -----: | ----: | -: | ------: | ---------------------------------- | ----------- |
|      — |     — |  — |       — | `Enumerable#map [c function]`      | `<unknown>` |
|      — |     — |  — |       — | `Enumerable#flat_map [c function]` | `<unknown>` |

##### `Hash#each [c function]` (`<unknown>`)

|  Change | Delta |  % | Samples | Caller                                            | Location                                                                                  |
| ------: | ----: | -: | ------: | ------------------------------------------------- | ----------------------------------------------------------------------------------------- |
|       — |     — |  — |       — | `Nokogiri::XML::Document#decorate`                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`   |
| removed |     — |  — |       — | `ActionDispatch::Cookies::CookieJar#write`        | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb`     |
| removed |     — |  — |       — | `ActiveSupport::Notifications::Fanout#groups_for` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/fanout.rb` |
| removed |     — |  — |       — | `ActionDispatch::Response#initialize`             | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/response.rb`          |
|     new |     — |  — |       — | `I18n::Railtie.initialize_i18n`                   | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/i18n_railtie.rb`           |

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

| Change | Delta |  % | Samples | Caller                         | Location                                                                                |
| -----: | ----: | -: | ------: | ------------------------------ | --------------------------------------------------------------------------------------- |
|      — |     — |  — |       — | `Nokogiri::XML::NodeSet#each`  | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |
|      — |     — |  — |       — | `Enumerator#each [c function]` | `<unknown>`                                                                             |

##### `Hash#initialize_copy [c function]` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                               | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------ | ----------- |
| -80.0% |    -4 | 100.0% |   5 → 1 | `Kernel#initialize_dup [c function]` | `<unknown>` |

##### `Kernel#public_send [c function]` (`<unknown>`)

| Change | Delta |  % | Samples | Caller                                   | Location                                                                           |
| -----: | ----: | -: | ------: | ---------------------------------------- | ---------------------------------------------------------------------------------- |
|      — |     — |  — |       — | `ActionView::Base#_run`                  | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`                  |
|      — |     — |  — |       — | `block in delegate_number_helper_method` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb` |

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

| Change | Delta |  % | Samples | Caller                                             | Location                                                      |
| -----: | ----: | -: | ------: | -------------------------------------------------- | ------------------------------------------------------------- |
|      — |     — |  — |       — | `Loofah::HtmlFragmentBehavior::ClassMethods#parse` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |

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

| Change | Delta |  % | Samples | Caller                                                                                        | Location                                                                           |
| -----: | ----: | -: | ------: | --------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
|      — |     — |  — |       — | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb` |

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

| Change | Delta |         % | Samples | Caller                                                                                                     | Location                                                                                                       |
| -----: | ----: | --------: | ------: | ---------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
|      — |     — | 33.3% → — |   4 → — | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#parameterize_args` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`                             |
|      — |     — | 66.7% → — |   8 → — | `Enumerator#each [c function]`                                                                             | `<unknown>`                                                                                                    |
|    new |     — |         — |       — | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`                                            | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |

##### `ActionController::Base::HelperMethods#protect_against_forgery?` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                           | Location                                                                         |
| -----: | ----: | -----: | ------: | ------------------------------------------------ | -------------------------------------------------------------------------------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `ActionView::Helpers::CsrfHelper#csrf_meta_tags` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/csrf_helper.rb` |

##### `ActionView::Helpers::ControllerHelper#response` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                          | Location                                                                                |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `ActionView::Helpers::AssetTagHelper#send_preload_links_header` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/asset_tag_helper.rb` |

##### `ActionView::ViewPaths#formats=` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                       | Location                                                                             |
| ------: | ----: | ------------: | ------: | -------------------------------------------- | ------------------------------------------------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `ActionController::Rendering#process_action` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb` |

##### `<compiled>` (`<unknown>`)

|  Change | Delta |  % | Samples | Caller                     | Location    |
| ------: | ----: | -: | ------: | -------------------------- | ----------- |
| removed |     — |  — |       — | `Kernel#eval [c function]` | `<unknown>` |

##### `AbstractController::Base.config` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                            | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActionController::Base.default_static_extension` | `<unknown>` |

##### `ActionController::Base#_renderers` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                      | Location                                                                             |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActionController::Renderers#_render_to_body_with_renderer` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/renderers.rb` |

##### `ActionController::Base#allow_forgery_protection` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                                | Location                                                                                            |
| -----: | ----: | -----: | ------: | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `ActionController::RequestForgeryProtection#protect_against_forgery?` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb` |

##### `ActionController::Base#default_url_options` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                        | Location                                                                           |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActionDispatch::Routing::UrlFor#optimize_routes_generation?` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/url_for.rb` |

##### `ActionController::Base._renderers` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                              | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActionController::Base#_renderers` | `<unknown>` |

##### `ActionController::Base.default_static_extension` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                | Location                                                                             |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------- | ------------------------------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActionDispatch::FileHandler#each_candidate_filepath` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb` |

##### `ActionController::Metal#content_type=` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                   | Location                                                                           |
| -----: | ----: | -----: | ------: | -------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| -33.3% |    -1 | 100.0% |   3 → 2 | `ActionController::Rendering#_set_rendered_content_type` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb` |

##### `ActionController::Metal#media_type` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                    | Location                                                                                              |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActionController::RequestForgeryProtection#non_xhr_javascript_response?` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/request_forgery_protection.rb` |

##### `ActionController::Metal#session` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                                                                                              |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActionController::RequestForgeryProtection#protect_against_forgery?` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/request_forgery_protection.rb` |

##### `ActionDispatch::Callbacks#__callbacks` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                   | Location                                                                       |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | ------------------------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActiveSupport::Callbacks#run_callbacks` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb` |

##### `ActionView::LookupContext::Accessors#formats=` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                               | Location                                                                      |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ----------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActionView::LookupContext#formats=` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/lookup_context.rb` |

##### `ActiveSupport::NumberHelper::NumberConverter#namespace` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                                             | Location                                                                                            |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb` |

##### `ActiveSupport::NumberHelper::NumberConverter#validate_float` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                         | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActiveSupport::NumberHelper::NumberConverter#validate_float?` | `<unknown>` |

##### `ActiveSupport::NumberHelper::NumberConverter.validate_float` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                        | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActiveSupport::NumberHelper::NumberConverter#validate_float` | `<unknown>` |

#### Callees

Callees with the largest change in contribution to each function's total samples. Inlining can make callee attribution imprecise.

##### `<main>` (`./profile.rb`)

| Change | Delta |             % |       Samples | Callee                                 | Location                                                    |
| -----: | ----: | ------------: | ------------: | -------------------------------------- | ----------------------------------------------------------- |
| +78.2% |   +79 |  6.4% → 10.8% |     101 → 180 | `Kernel#require_relative [c function]` | `<unknown>`                                                 |
| +75.0% |    +3 |   0.3% → 0.4% |         4 → 7 | `Rack::BodyProxy#close`                | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb`  |
|  -0.1% |    -1 | 93.3% → 88.7% | 1,476 → 1,475 | `Rails::Engine#call`                   | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb` |

##### `Kernel#require_relative [c function]` (`<unknown>`)

|  Change | Delta |           % | Samples | Callee                                | Location                                                                                |
| ------: | ----: | ----------: | ------: | ------------------------------------- | --------------------------------------------------------------------------------------- |
| removed |    -1 | 1.0% → 0.0% |   1 → 0 | `Nokogiri::VersionInfo#to_hash`       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/version/info.rb` |
|     new |     — |           — |       — | `Kernel#require`                      | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/core_ext/kernel.rb`                 |
|       — |     — |           — |       — | `block (2 levels) in replace_require` | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb`                                             |
|       — |     — |           — |       — | `Kernel#require`                      | `<unknown>`                                                                             |

##### `Kernel.require [c function]` (`<unknown>`)

|  Change | Delta |           % | Samples | Callee                                                     | Location                                                                                                |
| ------: | ----: | ----------: | ------: | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
|     new |    +1 | 0.0% → 1.2% |   0 → 1 | `ActiveSupport::Autoload#autoload`                         | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/dependencies/autoload.rb`                |
|     new |    +1 | 0.0% → 1.2% |   0 → 1 | `Concurrent::Synchronization::Object.safe_initialization!` | `/usr/local/bundle/gems/concurrent-ruby-1.3.8/lib/concurrent-ruby/concurrent/synchronization/object.rb` |
| removed |    -1 | 2.8% → 0.0% |   1 → 0 | `Kernel#extend [c function]`                               | `<unknown>`                                                                                             |
|     new |    +1 | 0.0% → 1.2% |   0 → 1 | `Module#include [c function]`                              | `<unknown>`                                                                                             |
|     new |    +1 | 0.0% → 1.2% |   0 → 1 | `Module#mattr_accessor`                                    | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/module/attribute_accessors.rb`  |

##### `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb`)

|  Change | Delta |             % | Samples | Callee                       | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------- | ----------- |
| removed |   -12 |  50.0% → 0.0% |  12 → 0 | `String#gsub! [c function]`  | `<unknown>` |
|     new |    +8 |  0.0% → 16.0% |   0 → 8 | `Array#join [c function]`    | `<unknown>` |
|     new |    +3 |   0.0% → 6.0% |   0 → 3 | `Array#compact [c function]` | `<unknown>` |
| +300.0% |    +3 |   4.2% → 8.0% |   1 → 4 | `Integer#to_s [c function]`  | `<unknown>` |
|  +27.3% |    +3 | 45.8% → 28.0% | 11 → 14 | `String#split [c function]`  | `<unknown>` |

##### `Nokogiri::HTML5::Node#write_to` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`)

|  Change | Delta |             % | Samples | Callee                                                     | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------- | ----------- |
|  +26.4% |   +14 | 53.5% → 53.6% | 53 → 67 | `Nokogiri::XML::Node#html_standard_serialize [c function]` | `<unknown>` |
| +200.0% |   +10 |  5.1% → 12.0% |  5 → 15 | `Kernel#lambda [c function]`                               | `<unknown>` |
|  -26.3% |    -5 | 19.2% → 11.2% | 19 → 14 | `String#encode [c function]`                               | `<unknown>` |
|     new |    +1 |   0.0% → 0.8% |   0 → 1 | `Kernel#block_given? [c function]`                         | `<unknown>` |
| removed |    -1 |   1.0% → 0.0% |   1 → 0 | `String#* [c function]`                                    | `<unknown>` |

##### `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                    | Location                                                                                   |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
|  -65.2% |   -15 | 46.0% → 10.8% |  23 → 8 | `ActionView::OutputBuffer#<<`                             | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`                       |
|     new |    +3 |   0.0% → 4.1% |   0 → 3 | `ActionView::OutputBuffer#safe_concat`                    | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`                       |
|  -66.7% |    -2 |   6.0% → 1.4% |   3 → 1 | `Hash#dig [c function]`                                   | `<unknown>`                                                                                |
| removed |    -1 |   2.0% → 0.0% |   1 → 0 | `Array#present?`                                          | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/core_ext/object/blank.rb` |
|       — |     — |             — |       — | `ActionView::Helpers::NumberHelper#number_with_delimiter` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`         |

##### `ActionView::Helpers::UrlHelper#link_to` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb`)

|  Change | Delta |            % | Samples | Callee                                                              | Location                                                                          |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
|  -85.7% |    -6 | 87.5% → 3.3% |   7 → 1 | `ActionView::Helpers::UrlHelper#convert_options_to_data_attributes` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb`   |
| removed |    -1 | 12.5% → 0.0% |   1 → 0 | `ActionView::Helpers::UrlHelper#url_target`                         | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/url_helper.rb` |
|       — |     — |    — → 86.7% |  — → 26 | `ActionView::Helpers::TagHelper#content_tag`                        | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`   |

##### `I18n::Backend::Simple::Implementation#lookup` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/simple.rb`)

|  Change | Delta |             % | Samples | Callee                           | Location                                         |
| ------: | ----: | ------------: | ------: | -------------------------------- | ------------------------------------------------ |
| +360.0% |   +18 | 83.3% → 95.8% |  5 → 23 | `I18n::Base#normalize_keys`      | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb` |
|       — |     — |             — |       — | `Enumerable#inject [c function]` | `<unknown>`                                      |

##### `I18n::Base#normalize_keys` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`)

|  Change | Delta |             % | Samples | Callee                         | Location                                         |
| ------: | ----: | ------------: | ------: | ------------------------------ | ------------------------------------------------ |
| +700.0% |    +7 | 20.0% → 34.8% |   1 → 8 | `I18n::Base#default_separator` | `<unknown>`                                      |
| +200.0% |    +6 | 60.0% → 39.1% |   3 → 9 | `I18n::Base#normalize_key`     | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb` |

##### `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

|  Change | Delta |             % | Samples | Callee                                      | Location                                                      |
| ------: | ----: | ------------: | ------: | ------------------------------------------- | ------------------------------------------------------------- |
| +700.0% |    +7 | 12.5% → 30.8% |   1 → 8 | `Loofah::ScrubBehavior.resolve_scrubber`    | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |
|       — |     — |             — |       — | `Loofah::Scrubber#traverse`                 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb` |
|       — |     — |             — |       — | `Loofah::ScrubBehavior::NodeSet#scrub!`     | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |
|       — |     — |             — |       — | `Nokogiri::XML::Node#children [c function]` | `<unknown>`                                                   |

##### `Nokogiri::Gumbo.fragment [c function]` (`<unknown>`)

| Change | Delta |  % | Samples | Callee                                             | Location    |
| -----: | ----: | -: | ------: | -------------------------------------------------- | ----------- |
|      — |     — |  — |       — | `Nokogiri::XML::Node#internal_subset [c function]` | `<unknown>` |

##### `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

| Change | Delta |             % | Samples | Callee                                                      | Location                                                                                         |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| +27.5% |   +14 | 92.7% → 90.3% | 51 → 65 | `Nokogiri::HTML4::Document.new [c function]`                | `<unknown>`                                                                                      |
| +50.0% |    +1 |   3.6% → 4.2% |   2 → 3 | `Encoding#name [c function]`                                | `<unknown>`                                                                                      |
|    new |    +1 |   0.0% → 1.4% |   0 → 1 | `Loofah::HtmlFragmentBehavior::ClassMethods#document_klass` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                    |
|      — |     — |             — |       — | `Nokogiri::XML::DocumentFragment.new`                       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb` |

##### `Nokogiri::HTML4::Document.new [c function]` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                 | Location                                                      |
| -----: | ----: | ------------: | ------: | -------------------------------------- | ------------------------------------------------------------- |
| -19.0% |    -4 | 41.2% → 26.2% | 21 → 17 | `Loofah::DocumentDecorator#initialize` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |

##### `String#gsub [c function]` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee            | Location                                                                              |
| ------: | ----: | -----------: | ------: | ----------------- | ------------------------------------------------------------------------------------- |
| +300.0% |    +3 | 6.3% → 13.3% |   1 → 4 | `block in escape` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb` |

##### `Rails::HTML::PermitScrubber#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`)

| Change | Delta |             % | Samples | Callee                                         | Location                                                                        |
| -----: | ----: | ------------: | ------: | ---------------------------------------------- | ------------------------------------------------------------------------------- |
| +61.5% |    +8 | 36.1% → 43.8% | 13 → 21 | `Loofah::HTML5::Scrub.cdata_needs_escaping?`   | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                |
| +87.5% |    +7 | 22.2% → 31.3% |  8 → 15 | `Rails::HTML::PermitScrubber#skip_node?`       | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb` |
| +33.3% |    +2 |         16.7% |   6 → 8 | `Rails::HTML::PermitScrubber#keep_node?`       | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb` |
|      — |     — |             — |       — | `Rails::HTML::PermitScrubber#scrub_attributes` | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb` |

##### `ActionDispatch::Journey::Format::Parameter#escape` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb`)

|  Change | Delta |      % | Samples | Callee                    | Location                                                                          |
| ------: | ----: | -----: | ------: | ------------------------- | --------------------------------------------------------------------------------- |
| +137.5% |   +11 | 100.0% |  8 → 19 | `block in <class:Format>` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb` |

##### `ActionDispatch::Journey::Router::Utils.escape_segment` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb`)

|  Change | Delta |      % | Samples | Callee                                                              | Location                                                                              |
| ------: | ----: | -----: | ------: | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| +137.5% |   +11 | 100.0% |  8 → 19 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape_segment` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb` |

##### `ActionDispatch::Journey::Router::Utils::UriEncoder#escape_segment` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb`)

|  Change | Delta |             % | Samples | Callee                                                      | Location                                                                              |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| +180.0% |    +9 | 62.5% → 73.7% |  5 → 14 | `String#gsub [c function]`                                  | `<unknown>`                                                                           |
|  +66.7% |    +2 | 37.5% → 26.3% |   3 → 5 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb` |

##### `block in <class:Format>` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb`)

|  Change | Delta |      % | Samples | Callee                                                  | Location                                                                              |
| ------: | ----: | -----: | ------: | ------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| +137.5% |   +11 | 100.0% |  8 → 19 | `ActionDispatch::Journey::Router::Utils.escape_segment` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb` |

##### `Nokogiri::XML::Node#children [c function]` (`<unknown>`)

| Change | Delta |  % | Samples | Callee                             | Location                                                                                |
| -----: | ----: | -: | ------: | ---------------------------------- | --------------------------------------------------------------------------------------- |
|      — |     — |  — |       — | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |

##### `Hash#fetch [c function]` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                     | Location                                                                                            |
| -----: | ----: | -----------: | ------: | -------------------------- | --------------------------------------------------------------------------------------------------- |
|    new |    +5 | 0.0% → 45.5% |   0 → 5 | `block in formats`         | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/mime_negotiation.rb`              |
|    new |    +1 |  0.0% → 9.1% |   0 → 1 | `block in GET`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/request.rb`                       |
|      — |     — |            — |       — | `block in real_csrf_token` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb` |
|      — |     — |    25.0% → — |   1 → — | `block in POST`            | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/request.rb`                       |
|      — |     — |            — |       — | `block in id`              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/request/session.rb`                    |

##### `Nokogiri::XML::Node#internal_subset [c function]` (`<unknown>`)

| Change | Delta |  % | Samples | Callee                             | Location                                                                                |
| -----: | ----: | -: | ------: | ---------------------------------- | --------------------------------------------------------------------------------------- |
|      — |     — |  — |       — | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |

##### `StringIO.new [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                             | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| +200.0% |    +4 | 66.7% → 60.0% |   2 → 6 | `StringIO#initialize [c function]` | `<unknown>` |

##### `StringIO#initialize [c function]` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 33.3% |   0 → 2 | `BasicObject#initialize [c function]` | `<unknown>` |

##### `block in evaluate` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb`)

|  Change | Delta |             % | Samples | Callee                                              | Location                                                                          |
| ------: | ----: | ------------: | ------: | --------------------------------------------------- | --------------------------------------------------------------------------------- |
| +137.5% |   +11 | 61.5% → 79.2% |  8 → 19 | `ActionDispatch::Journey::Format::Parameter#escape` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb` |

##### `Nokogiri::HTML5::DocumentFragment#initialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb`)

| Change | Delta |             % | Samples | Callee                                                    | Location                                                                                           |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
|    new |    +2 |   0.0% → 9.1% |   0 → 2 | `Hash#key? [c function]`                                  | `<unknown>`                                                                                        |
|    new |    +1 |   0.0% → 4.5% |   0 → 1 | `Hash#delete [c function]`                                | `<unknown>`                                                                                        |
| +50.0% |    +1 | 16.7% → 13.6% |   2 → 3 | `Nokogiri::HTML5.read_and_encode`                         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5.rb`                   |
|      — |     — |             — |       — | `Nokogiri::Gumbo.fragment [c function]`                   | `<unknown>`                                                                                        |
|    new |     — |             — |       — | `Nokogiri::HTML5::DocumentFragment#noscript_parsing_mode` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb` |

##### `Rails::HTML::PermitScrubber#scrub_attribute` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`)

|  Change | Delta |             % | Samples | Callee                                                   | Location                                                         |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------- | ---------------------------------------------------------------- |
| +233.3% |    +7 |  5.4% → 15.4% |  3 → 10 | `Loofah::HTML5::Scrub.prefixed_attribute_name`           | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb` |
|   +7.8% |    +4 | 91.1% → 84.6% | 51 → 55 | `Loofah::HTML5::Scrub.scrub_attribute_value`             | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb` |
|       — |     — |             — |       — | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb` |

##### `Loofah::HTML5::Scrub.cdata_needs_escaping?` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`)

| Change | Delta |             % | Samples | Callee                       | Location                                                                                |
| -----: | ----: | ------------: | ------: | ---------------------------- | --------------------------------------------------------------------------------------- |
|    new |    +5 |  0.0% → 23.8% |   0 → 5 | `Nokogiri.jruby?`            | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/version/info.rb` |
| +83.3% |    +5 | 46.2% → 52.4% |  6 → 11 | `Nokogiri::XML::Node#cdata?` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`     |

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

##### `Loofah::HTML5::Scrub.prefixed_attribute_name` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`)

|  Change | Delta |             % | Samples | Callee                                       | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------- | ----------- |
| +200.0% |    +2 | 33.3% → 30.0% |   1 → 3 | `Nokogiri::XML::Node#node_name [c function]` | `<unknown>` |

##### `I18n::Base#default_separator` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                           | Location                                                |
| ------: | ----: | -------------: | ------: | -------------------------------- | ------------------------------------------------------- |
| +500.0% |    +5 | 100.0% → 75.0% |   1 → 6 | `I18n::Base#config`              | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`        |
|     new |    +2 |   0.0% → 25.0% |   0 → 2 | `I18n::Config#default_separator` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/config.rb` |

##### `block (2 levels) in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

| Change | Delta |  % | Samples | Callee                       | Location                                                                           |
| -----: | ----: | -: | ------: | ---------------------------- | ---------------------------------------------------------------------------------- |
|      — |     — |  — |       — | `block in define_url_helper` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb` |

##### `ActionController::Base#csrf_token_storage_strategy` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                         | Location                                                                           |
| -----: | ----: | -----------: | ------: | ---------------------------------------------- | ---------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `ActiveSupport::OrderedOptions#method_missing` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/ordered_options.rb` |

##### `ActionController::Base.logger` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                         | Location                                                                           |
| -----: | ----: | -----------: | ------: | ---------------------------------------------- | ---------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `ActiveSupport::OrderedOptions#method_missing` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/ordered_options.rb` |

##### `ActiveSupport::BroadcastLogger#info` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                                    | Location                                                                            |
| ------: | ----: | -----: | ------: | ----------------------------------------- | ----------------------------------------------------------------------------------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `ActiveSupport::BroadcastLogger#dispatch` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/broadcast_logger.rb` |

##### `#<Class:0xffff86726ec0>#_app_views_layouts_application_html_erb___2491431836859781413_3952` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                    | Location                                                                                |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------- | --------------------------------------------------------------------------------------- |
|  -40.0% |    -2 | 83.3% → 42.9% |   5 → 3 | `ActionView::OutputBuffer#<<`                             | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`                    |
| removed |    -1 |  16.7% → 0.0% |   1 → 0 | `ActionView::Helpers::CaptureHelper#content_for`          | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/capture_helper.rb`   |
|     new |    +1 |  0.0% → 14.3% |   0 → 1 | `block (2 levels) in render_with_layout`                  | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb` |
|       — |     — |     — → 42.9% |   — → 3 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb`   |
|       — |     — |             — |       — | `ActionView::Helpers::CsrfHelper#csrf_meta_tags`          | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/csrf_helper.rb`        |

##### `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

| Change | Delta |  % | Samples | Callee       | Location    |
| -----: | ----: | -: | ------: | ------------ | ----------- |
|      — |     — |  — |       — | `Array#each` | `<unknown>` |

##### `Kernel#tap` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                        | Location                                                                                |
| ------: | ----: | ------------: | ------: | ----------------------------- | --------------------------------------------------------------------------------------- |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `block (2 levels) in to_hash` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/version/info.rb` |
|  +50.0% |    +1 | 66.7% → 75.0% |   2 → 3 | `block in call`               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb`         |
|     new |     — |             — |       — | `block in run!`               | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb`    |
| removed |     — |             — |       — | `block in to_hash`            | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/version/info.rb` |

##### `Array#each` (`<unknown>`)

|  Change | Delta |             % |  Samples | Callee                                       | Location                                                                                |
| ------: | ----: | ------------: | -------: | -------------------------------------------- | --------------------------------------------------------------------------------------- |
|  -49.3% |   -70 | 53.2% → 38.3% | 142 → 72 | `block (2 levels) in decorate`               | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |
|  -20.0% |    -6 | 11.2% → 12.8% |  30 → 24 | `block in force_correct_attribute_escaping!` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                        |
|  -10.0% |    -5 | 18.7% → 23.9% |  50 → 45 | `block in digest_body`                       | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb`                                    |
|  -44.4% |    -4 |   3.4% → 2.7% |    9 → 5 | `block in each_precompressed_filepath`       | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb`      |
| +100.0% |    +3 |   1.1% → 3.2% |    3 → 6 | `block in attributes`                        | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`     |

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

|  Change | Delta |             % | Samples | Callee                                                   | Location                                         |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------- | ------------------------------------------------ |
|  -83.3% |   -10 | 35.3% → 22.2% |  12 → 2 | `Kernel#dup [c function]`                                | `<unknown>`                                      |
| removed |    -1 |   2.9% → 0.0% |   1 → 0 | `ActiveSupport::NumberHelper::NumberConverter#namespace` | `<unknown>`                                      |
|       — |     — |             — |       — | `I18n::Base#translate`                                   | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb` |

##### `I18n::Backend::Base#translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb`)

| Change | Delta |             % | Samples | Callee                                         | Location                                                           |
| -----: | ----: | ------------: | ------: | ---------------------------------------------- | ------------------------------------------------------------------ |
| -85.7% |   -18 | 63.6% → 33.3% |  21 → 3 | `I18n::Utils.except`                           | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/utils.rb`             |
|      — |     — |             — |       — | `I18n::Backend::Simple::Implementation#lookup` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/simple.rb`    |
|      — |     — |             — |       — | `I18n::Backend::Fallbacks#resolve_entry`       | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb` |

##### `Nokogiri::XML::NodeSet#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`)

|  Change | Delta |             % | Samples | Callee                          | Location                                                                                |
| ------: | ----: | ------------: | ------: | ------------------------------- | --------------------------------------------------------------------------------------- |
|  -66.7% |    -6 | 29.0% → 30.0% |   9 → 3 | `Array#join [c function]`       | `<unknown>`                                                                             |
|  -66.7% |    -4 | 19.4% → 20.0% |   6 → 2 | `Nokogiri::XML::NodeSet#empty?` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |
| removed |    -1 |   3.2% → 0.0% |   1 → 0 | `Nokogiri.jruby?`               | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/version/info.rb` |
|       — |     — |             — |       — | `Enumerable#map [c function]`   | `<unknown>`                                                                             |

##### `Hash#symbolize_keys` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/hash/keys.rb`)

| Change | Delta |              % | Samples | Callee                             | Location    |
| -----: | ----: | -------------: | ------: | ---------------------------------- | ----------- |
| -90.0% |   -18 | 95.2% → 100.0% |  20 → 2 | `Hash#transform_keys [c function]` | `<unknown>` |

##### `ActiveSupport::NumberHelper::NumberConverter#format_options` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`)

|  Change | Delta |              % | Samples | Callee                                                                | Location                                                                                          |
| ------: | ----: | -------------: | ------: | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
|  -71.4% |   -10 | 63.6% → 100.0% |  14 → 4 | `ActiveSupport::NumberHelper::NumberConverter#default_format_options` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |
| removed |    -7 |   31.8% → 0.0% |   7 → 0 | `Hash#merge! [c function]`                                            | `<unknown>`                                                                                       |
|       — |     — |              — |       — | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options`    | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |

##### `I18n::Utils.except` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/utils.rb`)

| Change | Delta |              % | Samples | Callee                     | Location    |
| -----: | ----: | -------------: | ------: | -------------------------- | ----------- |
| -82.4% |   -14 | 81.0% → 100.0% |  17 → 3 | `Hash#except [c function]` | `<unknown>` |

##### `ActionView::OutputBuffer#<<` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`)

| Change | Delta |             % | Samples | Callee                                        | Location                                                                             |
| -----: | ----: | ------------: | ------: | --------------------------------------------- | ------------------------------------------------------------------------------------ |
| -62.5% |    -5 | 28.6% → 27.3% |   8 → 3 | `ActiveSupport::CoreExt::ERBUtil#html_escape` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/erb/util.rb` |

##### `I18n::Backend::Fallbacks#translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`)

|  Change | Delta |             % | Samples | Callee                                                 | Location                                                           |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------ | ------------------------------------------------------------------ |
|  -66.7% |   -14 | 72.4% → 53.8% |  21 → 7 | `Hash#merge [c function]`                              | `<unknown>`                                                        |
|  -33.3% |    -2 | 20.7% → 30.8% |   6 → 4 | `I18n.fallbacks`                                       | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb` |
|       — |     — |             — |       — | `Array#each`                                           | `<unknown>`                                                        |
|       — |     — |             — |       — | `I18n::Backend::Fallbacks#extract_non_symbol_default!` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb` |
| removed |     — |             — |       — | `Hash#fetch [c function]`                              | `<unknown>`                                                        |

##### `Kernel#dup [c function]` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                               | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
| -30.0% |    -3 | 27.8% → 35.0% |  10 → 7 | `Kernel#initialize_dup [c function]` | `<unknown>` |

##### `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`)

| Change | Delta |             % | Samples | Callee                                                               | Location                                                                              |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| -92.3% |   -12 | 81.3% → 50.0% |  13 → 1 | `Hash#symbolize_keys`                                                | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/hash/keys.rb` |
| -66.7% |    -2 | 18.8% → 50.0% |   3 → 1 | `ActionView::Helpers::NumberHelper#escape_unsafe_options`            | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`    |
|      — |     — |             — |       — | `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`    |

##### `ActionView::Helpers::TagHelper#content_tag` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`)

|  Change | Delta |             % | Samples | Callee                                                          | Location                                                                          |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------- | --------------------------------------------------------------------------------- |
|  -34.4% |   -11 | 82.1% → 80.8% | 32 → 21 | `ActionView::Helpers::TagHelper::TagBuilder#content_tag_string` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`   |
|  -16.7% |    -1 | 15.4% → 19.2% |   6 → 5 | `ActionView::Helpers::TagHelper#ensure_valid_html5_tag_name`    | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`   |
| removed |     — |             — |       — | `ActionView::Helpers::TagHelper#tag_builder`                    | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/tag_helper.rb` |

##### `ActionView::Helpers::TagHelper::TagBuilder#content_tag_string` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`)

|  Change | Delta |             % | Samples | Callee                                                   | Location                                                                                         |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|  -13.3% |    -2 | 46.9% → 61.9% | 15 → 13 | `ActionView::Helpers::TagHelper::TagBuilder#tag_options` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`                  |
| removed |    -2 |   6.3% → 0.0% |   2 → 0 | `ActiveSupport::CoreExt::ERBUtil#html_escape`            | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/core_ext/erb/util.rb`           |
|  -66.7% |    -2 |   9.4% → 4.8% |   3 → 1 | `String#present?`                                        | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/object/blank.rb`         |
|  +20.0% |    +1 | 15.6% → 28.6% |   5 → 6 | `String#html_safe`                                       | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/string/output_safety.rb` |

##### `Enumerator#each [c function]` (`<unknown>`)

| Change | Delta |          % | Samples | Callee                      | Location    |
| -----: | ----: | ---------: | ------: | --------------------------- | ----------- |
|      — |     — | 100.0% → — |   8 → — | `Integer#times`             | `<unknown>` |
|      — |     — |          — |       — | `Integer#upto [c function]` | `<unknown>` |

##### `Hash#each [c function]` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                     | Location                                                                                  |
| ------: | ----: | -----------: | ------: | -------------------------- | ----------------------------------------------------------------------------------------- |
| removed |    -3 | 13.6% → 0.0% |   3 → 0 | `block in write`           | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb`     |
| removed |    -2 |  9.1% → 0.0% |   2 → 0 | `block in groups_for`      | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/fanout.rb` |
| removed |    -1 |  4.5% → 0.0% |   1 → 0 | `block in initialize`      | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/response.rb`          |
|       — |     — |            — |       — | `block in decorate`        | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`   |
|     new |     — |            — |       — | `block in initialize_i18n` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/i18n_railtie.rb`           |

##### `Integer#upto [c function]` (`<unknown>`)

| Change | Delta |  % | Samples | Callee                                  | Location                                                                                |
| -----: | ----: | -: | ------: | --------------------------------------- | --------------------------------------------------------------------------------------- |
|      — |     — |  — |       — | `block in each`                         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |
|      — |     — |  — |       — | `block in apply_rules_with_transitions` | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb`        |

##### `Kernel#public_send [c function]` (`<unknown>`)

| Change | Delta |  % | Samples | Callee                                                                                       | Location                                                                         |
| -----: | ----: | -: | ------: | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
|      — |     — |  — |       — | `ActiveSupport::NumberHelper#number_to_delimited`                                            | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper.rb` |
|      — |     — |  — |       — | `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128`      | `<unknown>`                                                                      |
|      — |     — |  — |       — | `#<Class:0xffff86726ec0>#_app_views_layouts_application_html_erb___2491431836859781413_3952` | `<unknown>`                                                                      |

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

| Change | Delta |  % | Samples | Callee                                                    | Location                                                                                           |
| -----: | ----: | -: | ------: | --------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
|      — |     — |  — |       — | `Nokogiri::HTML5::DocumentFragment#initialize`            | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb` |
|      — |     — |  — |       — | `Nokogiri::XML::DocumentFragment.native_new [c function]` | `<unknown>`                                                                                        |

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

| Change | Delta |          % | Samples | Callee                                                                                                     | Location                                                                           |
| -----: | ----: | ---------: | ------: | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
|      — |     — |          — |       — | `ActionDispatch::Journey::Route#format`                                                                    | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/route.rb`     |
|      — |     — | 100.0% → — |   9 → — | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#parameterize_args` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb` |

##### `ActiveSupport::CoreExt::ERBUtil#html_escape` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/erb/util.rb`)

| Change | Delta |             % | Samples | Callee                               | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
| -71.4% |    -5 | 63.6% → 66.7% |   7 → 2 | `ERB::Util.html_escape [c function]` | `<unknown>` |

##### `Integer#times` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                       | Location                                                                           |
| -----: | ----: | ------------: | ------: | ---------------------------- | ---------------------------------------------------------------------------------- |
| -66.7% |    -2 | 25.0% → 50.0% |   3 → 1 | `block in parameterize_args` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb` |
|      — |     — |     66.7% → — |   8 → — | `block in parse`             | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb`   |

##### `ActionController::Base::HelperMethods#protect_against_forgery?` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                                                                | Location                                                                                            |
| -----: | ----: | -----: | ------: | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `ActionController::RequestForgeryProtection#protect_against_forgery?` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb` |

##### `ActionView::ViewPaths#formats=` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                               | Location                                                                      |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ----------------------------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `ActionView::LookupContext#formats=` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/lookup_context.rb` |

##### `<compiled>` (`<unknown>`)

|  Change | Delta |  % | Samples | Callee             | Location                                   |
| ------: | ----: | -: | ------: | ------------------ | ------------------------------------------ |
| removed |     — |  — |       — | `Bundler::Dsl#gem` | `/usr/local/lib/ruby/3.4.0/bundler/dsl.rb` |

##### `ActionController::Base#_renderers` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                              | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActionController::Base._renderers` | `<unknown>` |

##### `ActionController::Base#allow_forgery_protection` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                         | Location                                                                             |
| ------: | ----: | ------------: | ------: | ---------------------------------------------- | ------------------------------------------------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `ActiveSupport::OrderedOptions#method_missing` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/ordered_options.rb` |

##### `ActionController::Base.default_static_extension` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `AbstractController::Base.config` | `<unknown>` |

##### `ActionController::Metal#content_type=` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                                   | Location                                                                       |
| -----: | ----: | -----: | ------: | ---------------------------------------- | ------------------------------------------------------------------------------ |
| -33.3% |    -1 | 100.0% |   3 → 2 | `ActionDispatch::Response#content_type=` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/response.rb` |

##### `ActionController::Metal#media_type` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                | Location                                                                         |
| ------: | ----: | ------------: | ------: | ------------------------------------- | -------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActionDispatch::Response#media_type` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/response.rb` |

##### `ActiveSupport::NumberHelper::NumberConverter#namespace` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                                   | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ActiveSupport::NumberHelper::NumberConverter.namespace` | `<unknown>` |

##### `ActiveSupport::NumberHelper::NumberConverter#validate_float` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                        | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActiveSupport::NumberHelper::NumberConverter.validate_float` | `<unknown>` |

##### `ActiveSupport::NumberHelper::NumberConverter.validate_float` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee              | Location                                                                             |
| ------: | ----: | ------------: | ------: | ------------------- | ------------------------------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `block in redefine` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/class_attribute.rb` |
