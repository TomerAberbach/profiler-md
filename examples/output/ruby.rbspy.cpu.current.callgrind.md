# Sampling profile

Collected 1,663 samples.

| Category         |     % | Samples |
| ---------------- | ----: | ------: |
| Native           | 57.4% |     955 |
| Third-party      | 36.7% |     611 |
| Unknown          |  5.1% |      85 |
| Standard library |  0.7% |      12 |

Paths starting with `./` or `../` are relative to `/src/app/`.

`—` stands for a recursive call's cost, which may be overcounted.

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|    % | Samples | Function                                                                 | Location                                                                                                       |
| ---: | ------: | ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| 4.9% |      81 | `Nokogiri::Gumbo.fragment [c function]`                                  | `<unknown>`                                                                                                    |
| 4.8% |      80 | `Kernel.require [c function]`                                            | `<unknown>`                                                                                                    |
| 4.0% |      67 | `Nokogiri::XML::Node#html_standard_serialize [c function]`               | `<unknown>`                                                                                                    |
| 3.8% |      64 | `Module#extend_object [c function]`                                      | `<unknown>`                                                                                                    |
| 2.9% |      48 | `Nokogiri::HTML4::Document.new [c function]`                             | `<unknown>`                                                                                                    |
| 2.6% |      44 | `Digest::Base#<< [c function]`                                           | `<unknown>`                                                                                                    |
| 2.2% |      37 | `block in decorate`                                                      | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`                        |
| 2.0% |      34 | `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` | `<unknown>`                                                                                                    |
| 1.9% |      31 | `Array#each`                                                             | `<unknown>`                                                                                                    |
| 1.6% |      27 | `String#split [c function]`                                              | `<unknown>`                                                                                                    |
| 1.6% |      26 | `Nokogiri::XML::Node#children [c function]`                              | `<unknown>`                                                                                                    |
| 1.6% |      26 | `String#gsub [c function]`                                               | `<unknown>`                                                                                                    |
| 1.5% |      25 | `Nokogiri::HTML5::Node#write_to`                                         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`                          |
| 1.4% |      24 | `Class#new [c function]`                                                 | `<unknown>`                                                                                                    |
| 1.3% |      21 | `Kernel#require_relative [c function]`                                   | `<unknown>`                                                                                                    |
| 1.2% |      20 | `Nokogiri::XML::NodeSet#each`                                            | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`                        |
| 1.1% |      19 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`          | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |
| 1.1% |      19 | `Loofah::Scrubber#traverse_conditionally_bottom_up`                      | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`                                                  |
| 1.1% |      18 | `String#encode [c function]`                                             | `<unknown>`                                                                                                    |
| 1.1% |      18 | `Loofah::ScrubBehavior::Node#scrub!`                                     | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|    % | Samples | Function                                                   | Location    |
| ---: | ------: | ---------------------------------------------------------- | ----------- |
| 4.9% |      81 | `Nokogiri::Gumbo.fragment [c function]`                    | `<unknown>` |
| 4.8% |      80 | `Kernel.require [c function]`                              | `<unknown>` |
| 4.0% |      67 | `Nokogiri::XML::Node#html_standard_serialize [c function]` | `<unknown>` |
| 3.8% |      64 | `Module#extend_object [c function]`                        | `<unknown>` |
| 2.9% |      48 | `Nokogiri::HTML4::Document.new [c function]`               | `<unknown>` |
| 2.6% |      44 | `Digest::Base#<< [c function]`                             | `<unknown>` |
| 1.6% |      27 | `String#split [c function]`                                | `<unknown>` |
| 1.6% |      26 | `Nokogiri::XML::Node#children [c function]`                | `<unknown>` |
| 1.6% |      26 | `String#gsub [c function]`                                 | `<unknown>` |
| 1.4% |      24 | `Class#new [c function]`                                   | `<unknown>` |
| 1.3% |      21 | `Kernel#require_relative [c function]`                     | `<unknown>` |
| 1.1% |      18 | `String#encode [c function]`                               | `<unknown>` |
| 1.0% |      16 | `Array#join [c function]`                                  | `<unknown>` |
| 1.0% |      16 | `Nokogiri::XML::Node#node_name [c function]`               | `<unknown>` |
| 1.0% |      16 | `Regexp#match? [c function]`                               | `<unknown>` |
| 0.9% |      15 | `Kernel#lambda [c function]`                               | `<unknown>` |
| 0.9% |      15 | `String.new [c function]`                                  | `<unknown>` |
| 0.8% |      14 | `IO#read [c function]`                                     | `<unknown>` |
| 0.8% |      14 | `Nokogiri::XML::Node#attribute_nodes [c function]`         | `<unknown>` |
| 0.8% |      14 | `String#gsub! [c function]`                                | `<unknown>` |

##### Third-party

|    % | Samples | Function                                                           | Location                                                                                                       |
| ---: | ------: | ------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| 2.2% |      37 | `block in decorate`                                                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`                        |
| 1.5% |      25 | `Nokogiri::HTML5::Node#write_to`                                   | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`                          |
| 1.2% |      20 | `Nokogiri::XML::NodeSet#each`                                      | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`                        |
| 1.1% |      19 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`    | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |
| 1.1% |      19 | `Loofah::Scrubber#traverse_conditionally_bottom_up`                | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`                                                  |
| 1.1% |      18 | `Loofah::ScrubBehavior::Node#scrub!`                               | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |
| 1.0% |      16 | `Nokogiri::HTML5::DocumentFragment#initialize`                     | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb`             |
| 0.9% |      15 | `block (2 levels) in translate`                                    | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`                                             |
| 0.8% |      14 | `block in each`                                                    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`                        |
| 0.8% |      13 | `Rails::HTML::PermitScrubber#skip_node?`                           | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`                                |
| 0.7% |      11 | `Rails::HTML::Sanitizer#properly_encode`                           | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`                                |
| 0.6% |      10 | `Nokogiri::XML::Node#cdata?`                                       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`                            |
| 0.5% |       9 | `Rails::HTML::Concern::Scrubber::SafeList#scrub`                   | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`                                |
| 0.5% |       8 | `ActionView::OutputBuffer#<<`                                      | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`                                           |
| 0.5% |       8 | `Nokogiri::XML::Document#decorators`                               | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`                        |
| 0.5% |       8 | `Loofah::ScrubBehavior.resolve_scrubber`                           | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |
| 0.5% |       8 | `block in scrub!`                                                  | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |
| 0.5% |       8 | `block in force_correct_attribute_escaping!`                       | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                                               |
| 0.4% |       7 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`              |
| 0.4% |       7 | `Loofah::HTML5::Scrub.prefixed_attribute_name`                     | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                                               |

##### Unknown

|    % | Samples | Function                                                                                | Location    |
| ---: | ------: | --------------------------------------------------------------------------------------- | ----------- |
| 2.0% |      34 | `block in _app_views_statuses_index_html_erb___4544376073180091116_3128`                | `<unknown>` |
| 1.9% |      31 | `Array#each`                                                                            | `<unknown>` |
| 0.2% |       3 | `block (2 levels) in _app_views_statuses_index_html_erb___4544376073180091116_3128`     | `<unknown>` |
| 0.1% |       2 | `Time#initialize`                                                                       | `<unknown>` |
| 0.1% |       2 | `IO#readline`                                                                           | `<unknown>` |
| 0.1% |       1 | `Integer#times`                                                                         | `<unknown>` |
| 0.1% |       1 | `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` | `<unknown>` |
| 0.1% |       1 | `ActionController::Base.logger`                                                         | `<unknown>` |
| 0.1% |       1 | `Kernel#tap`                                                                            | `<unknown>` |
| 0.1% |       1 | `ActionController::Base#allow_forgery_protection`                                       | `<unknown>` |
| 0.1% |       1 | `ActionController::Base#csrf_token_storage_strategy`                                    | `<unknown>` |
| 0.1% |       1 | `Array#map`                                                                             | `<unknown>` |
| 0.1% |       1 | `Kernel#Float`                                                                          | `<unknown>` |
| 0.1% |       1 | `ActiveSupport::TaggedLogging#pop_tags`                                                 | `<unknown>` |
| 0.1% |       1 | `ActiveSupport::NumberHelper::NumberConverter#validate_float?`                          | `<unknown>` |
| 0.1% |       1 | `String#unpack`                                                                         | `<unknown>` |
| 0.1% |       1 | `Dir.glob`                                                                              | `<unknown>` |
| 0.1% |       1 | `ActiveSupport::NumberHelper::NumberConverter.namespace`                                | `<unknown>` |

#### Lines

Lines with the largest contribution to each function's self samples.

##### `block in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`)

|      % | Samples | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------------- |
| 100.0% |      37 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:417` |

##### `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |      34 | 29       |

##### `Array#each` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |      31 | 231      |

##### `Nokogiri::HTML5::Node#write_to` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`)

|      % | Samples | Location                                                                                 |
| -----: | ------: | ---------------------------------------------------------------------------------------- |
| 100.0% |      25 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:68` |

##### `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`)

|      % | Samples | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------------- |
| 100.0% |      20 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:240` |

##### `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb`)

|      % | Samples | Location                                                                                                          |
| -----: | ------: | ----------------------------------------------------------------------------------------------------------------- |
| 100.0% |      19 | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb:37` |

##### `Loofah::Scrubber#traverse_conditionally_bottom_up` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`)

|      % | Samples | Location                                                          |
| -----: | ------: | ----------------------------------------------------------------- |
| 100.0% |      19 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb:138` |

##### `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

|      % | Samples | Location                                                         |
| -----: | ------: | ---------------------------------------------------------------- |
| 100.0% |      18 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:48` |

##### `Nokogiri::HTML5::DocumentFragment#initialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb`)

|      % | Samples | Location                                                                                               |
| -----: | ------: | ------------------------------------------------------------------------------------------------------ |
| 100.0% |      16 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:171` |

##### `block (2 levels) in translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`)

|      % | Samples | Location                                                              |
| -----: | ------: | --------------------------------------------------------------------- |
| 100.0% |      15 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:63` |

##### `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`)

|      % | Samples | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------------- |
| 100.0% |      14 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:238` |

##### `Rails::HTML::PermitScrubber#skip_node?` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`)

|      % | Samples | Location                                                                           |
| -----: | ------: | ---------------------------------------------------------------------------------- |
| 100.0% |      13 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:89` |

##### `Rails::HTML::Sanitizer#properly_encode` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`)

|      % | Samples | Location                                                                           |
| -----: | ------: | ---------------------------------------------------------------------------------- |
| 100.0% |      11 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:34` |

##### `Nokogiri::XML::Node#cdata?` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`)

|      % | Samples | Location                                                                                 |
| -----: | ------: | ---------------------------------------------------------------------------------------- |
| 100.0% |      10 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1269` |

##### `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`)

|      % | Samples | Location                                                                            |
| -----: | ------: | ----------------------------------------------------------------------------------- |
| 100.0% |       9 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:172` |

##### `ActionView::OutputBuffer#<<` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`)

|      % | Samples | Location                                                                |
| -----: | ------: | ----------------------------------------------------------------------- |
| 100.0% |       8 | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb:52` |

##### `Nokogiri::XML::Document#decorators` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`)

|      % | Samples | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------------- |
| 100.0% |       8 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:372` |

##### `Loofah::ScrubBehavior.resolve_scrubber` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

|      % | Samples | Location                                                         |
| -----: | ------: | ---------------------------------------------------------------- |
| 100.0% |       8 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:66` |

##### `block in scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

|      % | Samples | Location                                                         |
| -----: | ------: | ---------------------------------------------------------------- |
| 100.0% |       8 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:53` |

##### `block in force_correct_attribute_escaping!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`)

|      % | Samples | Location                                                             |
| -----: | ------: | -------------------------------------------------------------------- |
| 100.0% |       8 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:317` |

##### `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`)

|      % | Samples | Location                                                                                              |
| -----: | ------: | ----------------------------------------------------------------------------------------------------- |
| 100.0% |       7 | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb:167` |

##### `Loofah::HTML5::Scrub.prefixed_attribute_name` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`)

|      % | Samples | Location                                                             |
| -----: | ------: | -------------------------------------------------------------------- |
| 100.0% |       7 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:105` |

##### `block (2 levels) in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       3 | 19       |

##### `Time#initialize` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       2 | 453      |

##### `IO#readline` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       2 | 135      |

##### `Integer#times` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 261      |

##### `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 33       |

##### `ActionController::Base.logger` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 12       |

##### `Kernel#tap` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 93       |

##### `ActionController::Base#allow_forgery_protection` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 86       |

##### `ActionController::Base#csrf_token_storage_strategy` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 106      |

##### `Array#map` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 251      |

##### `Kernel#Float` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 199      |

##### `ActiveSupport::TaggedLogging#pop_tags` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 139      |

##### `ActiveSupport::NumberHelper::NumberConverter#validate_float?` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 17       |

##### `String#unpack` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 26       |

##### `Dir.glob` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 413      |

##### `ActiveSupport::NumberHelper::NumberConverter.namespace` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 14       |

### Total samples

Functions with the most samples collected within the function and its callees, excluding recursive calls.

|     % | Samples | Function                                 | Location                                                                                     |
| ----: | ------: | ---------------------------------------- | -------------------------------------------------------------------------------------------- |
| 99.9% |   1,662 | `<main>`                                 | `./profile.rb`                                                                               |
| 88.7% |   1,475 | `Rails::Engine#call`                     | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb`                                  |
| 88.6% |   1,473 | `ActionDispatch::AssumeSSL#call`         | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb`       |
| 88.6% |   1,473 | `ActionDispatch::SSL#call`               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb`              |
| 88.4% |   1,470 | `Rack::Sendfile#call`                    | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb`                                     |
| 88.3% |   1,469 | `ActionDispatch::Static#call`            | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb`           |
| 87.8% |   1,460 | `ActionDispatch::Executor#call`          | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb`         |
| 87.7% |   1,459 | `Rack::Runtime#call`                     | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb`                                      |
| 87.7% |   1,459 | `ActionDispatch::RequestId#call`         | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb`       |
| 87.7% |   1,459 | `Rack::MethodOverride#call`              | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb`                              |
| 87.5% |   1,455 | `ActionDispatch::RemoteIp#call`          | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb`        |
| 87.5% |   1,455 | `Rails::Rack::SilenceRequest#call`       | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb`                    |
| 87.5% |   1,455 | `Rails::Rack::Logger#call`               | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb`                             |
| 87.5% |   1,455 | `Rails::Rack::Logger#call_app`           | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb`                             |
| 87.4% |   1,454 | `ActiveSupport::Callbacks#run_callbacks` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`                 |
| 87.3% |   1,451 | `ActionDispatch::Callbacks#call`         | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb`        |
| 87.3% |   1,451 | `ActionDispatch::DebugExceptions#call`   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb` |
| 87.3% |   1,451 | `ActionDispatch::ShowExceptions#call`    | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb`  |
| 11.3% |     188 | `Array#each`                             | `<unknown>`                                                                                  |
| 10.8% |     180 | `Kernel#require_relative [c function]`   | `<unknown>`                                                                                  |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|     % | Samples | Function                                                   | Location    |
| ----: | ------: | ---------------------------------------------------------- | ----------- |
| 10.8% |     180 | `Kernel#require_relative [c function]`                     | `<unknown>` |
|  5.2% |      86 | `Kernel.require [c function]`                              | `<unknown>` |
|  4.9% |      81 | `Nokogiri::Gumbo.fragment [c function]`                    | `<unknown>` |
|  4.3% |      71 | `Kernel#extend [c function]`                               | `<unknown>` |
|  4.0% |      67 | `Nokogiri::XML::Node#html_standard_serialize [c function]` | `<unknown>` |
|  3.9% |      65 | `Nokogiri::HTML4::Document.new [c function]`               | `<unknown>` |
|  3.8% |      64 | `Module#extend_object [c function]`                        | `<unknown>` |
|  3.1% |      51 | `Class#new [c function]`                                   | `<unknown>` |
|  2.6% |      44 | `Digest::Base#<< [c function]`                             | `<unknown>` |
|  1.8% |      30 | `String#gsub [c function]`                                 | `<unknown>` |
|  1.6% |      27 | `String#split [c function]`                                | `<unknown>` |
|  1.6% |      26 | `Nokogiri::XML::Node#children [c function]`                | `<unknown>` |
|  1.2% |      20 | `Kernel#dup [c function]`                                  | `<unknown>` |
|  1.1% |      19 | `String.new [c function]`                                  | `<unknown>` |
|  1.1% |      18 | `String#encode [c function]`                               | `<unknown>` |
|  1.0% |      16 | `Array#join [c function]`                                  | `<unknown>` |
|  1.0% |      16 | `Nokogiri::XML::Node#node_name [c function]`               | `<unknown>` |
|  1.0% |      16 | `Regexp#match? [c function]`                               | `<unknown>` |
|  0.9% |      15 | `Hash#each_pair [c function]`                              | `<unknown>` |
|  0.9% |      15 | `Kernel#lambda [c function]`                               | `<unknown>` |

##### Third-party

|     % | Samples | Function                                           | Location                                                                                     |
| ----: | ------: | -------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| 88.7% |   1,475 | `Rails::Engine#call`                               | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb`                                  |
| 88.6% |   1,473 | `ActionDispatch::AssumeSSL#call`                   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb`       |
| 88.6% |   1,473 | `ActionDispatch::SSL#call`                         | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb`              |
| 88.4% |   1,470 | `Rack::Sendfile#call`                              | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb`                                     |
| 88.3% |   1,469 | `ActionDispatch::Static#call`                      | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb`           |
| 87.8% |   1,460 | `ActionDispatch::Executor#call`                    | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb`         |
| 87.7% |   1,459 | `Rack::Runtime#call`                               | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb`                                      |
| 87.7% |   1,459 | `ActionDispatch::RequestId#call`                   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb`       |
| 87.7% |   1,459 | `Rack::MethodOverride#call`                        | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb`                              |
| 87.5% |   1,455 | `ActionDispatch::RemoteIp#call`                    | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb`        |
| 87.5% |   1,455 | `Rails::Rack::SilenceRequest#call`                 | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb`                    |
| 87.5% |   1,455 | `Rails::Rack::Logger#call`                         | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb`                             |
| 87.5% |   1,455 | `Rails::Rack::Logger#call_app`                     | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb`                             |
| 87.4% |   1,454 | `ActiveSupport::Callbacks#run_callbacks`           | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`                 |
| 87.3% |   1,451 | `ActionDispatch::Callbacks#call`                   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb`        |
| 87.3% |   1,451 | `ActionDispatch::DebugExceptions#call`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb` |
| 87.3% |   1,451 | `ActionDispatch::ShowExceptions#call`              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb`  |
|  7.5% |     125 | `Nokogiri::HTML5::Node#write_to`                   | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`        |
|  4.3% |      72 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                |
|  4.3% |      72 | `block (2 levels) in decorate`                     | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`      |

##### Unknown

|     % | Samples | Function                                                                                     | Location    |
| ----: | ------: | -------------------------------------------------------------------------------------------- | ----------- |
| 11.3% |     188 | `Array#each`                                                                                 | `<unknown>` |
|  4.4% |      74 | `block in _app_views_statuses_index_html_erb___4544376073180091116_3128`                     | `<unknown>` |
|  0.5% |       8 | `I18n::Base#default_separator`                                                               | `<unknown>` |
|  0.4% |       7 | `#<Class:0xffff86726ec0>#_app_views_layouts_application_html_erb___2491431836859781413_3952` | `<unknown>` |
|  0.3% |       5 | `Array#map`                                                                                  | `<unknown>` |
|  0.3% |       5 | `block (2 levels) in _app_views_statuses_index_html_erb___4544376073180091116_3128`          | `<unknown>` |
|  0.2% |       4 | `Kernel#tap`                                                                                 | `<unknown>` |
|  0.2% |       3 | `ActiveSupport::BroadcastLogger#info`                                                        | `<unknown>` |
|  0.1% |       2 | `Time#initialize`                                                                            | `<unknown>` |
|  0.1% |       2 | `Integer#times`                                                                              | `<unknown>` |
|  0.1% |       2 | `ActionController::Base.logger`                                                              | `<unknown>` |
|  0.1% |       2 | `ActionController::Metal#content_type=`                                                      | `<unknown>` |
|  0.1% |       2 | `ActionController::Base#csrf_token_storage_strategy`                                         | `<unknown>` |
|  0.1% |       2 | `IO#readline`                                                                                | `<unknown>` |
|  0.1% |       1 | `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128`      | `<unknown>` |
|  0.1% |       1 | `ActionController::Base#allow_forgery_protection`                                            | `<unknown>` |
|  0.1% |       1 | `ActionController::Base::HelperMethods#protect_against_forgery?`                             | `<unknown>` |
|  0.1% |       1 | `Kernel#Float`                                                                               | `<unknown>` |
|  0.1% |       1 | `ActiveSupport::TaggedLogging#pop_tags`                                                      | `<unknown>` |
|  0.1% |       1 | `ActiveSupport::NumberHelper::NumberConverter#namespace`                                     | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise.

##### `Rails::Engine#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb`)

|      % | Samples | Caller   | Location       |
| -----: | ------: | -------- | -------------- |
| 100.0% |   1,475 | `<main>` | `./profile.rb` |

##### `ActionDispatch::AssumeSSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb`)

|      % | Samples | Caller               | Location                                                    |
| -----: | ------: | -------------------- | ----------------------------------------------------------- |
| 100.0% |   1,473 | `Rails::Engine#call` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb` |

##### `ActionDispatch::SSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb`)

|      % | Samples | Caller                           | Location                                                                               |
| -----: | ------: | -------------------------------- | -------------------------------------------------------------------------------------- |
| 100.0% |   1,473 | `ActionDispatch::AssumeSSL#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb` |

##### `Rack::Sendfile#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb`)

|      % | Samples | Caller                     | Location                                                                        |
| -----: | ------: | -------------------------- | ------------------------------------------------------------------------------- |
| 100.0% |   1,470 | `ActionDispatch::SSL#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb` |

##### `ActionDispatch::Static#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb`)

|      % | Samples | Caller                | Location                                                 |
| -----: | ------: | --------------------- | -------------------------------------------------------- |
| 100.0% |   1,469 | `Rack::Sendfile#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb` |

##### `ActionDispatch::Executor#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb`)

|      % | Samples | Caller                        | Location                                                                           |
| -----: | ------: | ----------------------------- | ---------------------------------------------------------------------------------- |
| 100.0% |   1,460 | `ActionDispatch::Static#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb` |

##### `Rack::Runtime#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb`)

|      % | Samples | Caller                          | Location                                                                             |
| -----: | ------: | ------------------------------- | ------------------------------------------------------------------------------------ |
| 100.0% |   1,459 | `ActionDispatch::Executor#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb` |

##### `ActionDispatch::RequestId#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb`)

|      % | Samples | Caller                      | Location                                                        |
| -----: | ------: | --------------------------- | --------------------------------------------------------------- |
| 100.0% |   1,459 | `Rack::MethodOverride#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb` |

##### `Rack::MethodOverride#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb`)

|      % | Samples | Caller               | Location                                                |
| -----: | ------: | -------------------- | ------------------------------------------------------- |
| 100.0% |   1,459 | `Rack::Runtime#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb` |

##### `ActionDispatch::RemoteIp#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb`)

|      % | Samples | Caller                           | Location                                                                               |
| -----: | ------: | -------------------------------- | -------------------------------------------------------------------------------------- |
| 100.0% |   1,455 | `ActionDispatch::RequestId#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb` |

##### `Rails::Rack::SilenceRequest#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb`)

|      % | Samples | Caller                          | Location                                                                              |
| -----: | ------: | ------------------------------- | ------------------------------------------------------------------------------------- |
| 100.0% |   1,455 | `ActionDispatch::RemoteIp#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb` |

##### `Rails::Rack::Logger#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb`)

|      % | Samples | Caller                             | Location                                                                  |
| -----: | ------: | ---------------------------------- | ------------------------------------------------------------------------- |
| 100.0% |   1,455 | `Rails::Rack::SilenceRequest#call` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb` |

##### `Rails::Rack::Logger#call_app` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb`)

|      % | Samples | Caller                     | Location                                                         |
| -----: | ------: | -------------------------- | ---------------------------------------------------------------- |
| 100.0% |   1,455 | `Rails::Rack::Logger#call` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb` |

##### `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`)

|     % | Samples | Caller                                         | Location                                                                              |
| ----: | ------: | ---------------------------------------------- | ------------------------------------------------------------------------------------- |
| 99.8% |   1,451 | `ActionDispatch::Callbacks#call`               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb` |
|  0.2% |       3 | `ActiveSupport::ExecutionWrapper#complete`     | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb`  |
|     — |       — | `AbstractController::Callbacks#process_action` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`        |
|     — |       — | `ActiveSupport::ExecutionWrapper#run`          | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb`  |

##### `ActionDispatch::Callbacks#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb`)

|      % | Samples | Caller                                 | Location                                                                                     |
| -----: | ------: | -------------------------------------- | -------------------------------------------------------------------------------------------- |
| 100.0% |   1,451 | `ActionDispatch::DebugExceptions#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb` |

##### `ActionDispatch::DebugExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb`)

|      % | Samples | Caller                                | Location                                                                                    |
| -----: | ------: | ------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |   1,451 | `ActionDispatch::ShowExceptions#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb` |

##### `ActionDispatch::ShowExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb`)

|      % | Samples | Caller                         | Location                                                         |
| -----: | ------: | ------------------------------ | ---------------------------------------------------------------- |
| 100.0% |   1,451 | `Rails::Rack::Logger#call_app` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb` |

##### `Array#each` (`<unknown>`)

|    % | Samples | Caller                                                                                  | Location                                                                                |
| ---: | ------: | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 2.7% |       5 | `ActionDispatch::FileHandler#each_precompressed_filepath`                               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb`      |
|    — |       — | `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` | `<unknown>`                                                                             |
|    — |       — | `Rails::HTML::PermitScrubber#scrub_attributes`                                          | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`         |
|    — |       — | `ActionDispatch::Journey::Router#recognize`                                             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`         |
|    — |       — | `block in decorate`                                                                     | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |

##### `Kernel#require_relative [c function]` (`<unknown>`)

|      % | Samples | Caller                                    | Location                                               |
| -----: | ------: | ----------------------------------------- | ------------------------------------------------------ |
| 100.0% |     180 | `<main>`                                  | `./profile.rb`                                         |
|      — |       — | `Kernel.require [c function]`             | `<unknown>`                                            |
|      — |       — | `Kernel#require [c function]`             | `<unknown>`                                            |
|      — |       — | `Bundler::Source::Rubygems#normalize_uri` | `/usr/local/lib/ruby/3.4.0/bundler/source/rubygems.rb` |

##### `Nokogiri::HTML5::Node#write_to` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`)

|  % | Samples | Caller                          | Location                                                                            |
| -: | ------: | ------------------------------- | ----------------------------------------------------------------------------------- |
|  — |       — | `Nokogiri::XML::Node#serialize` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb` |

##### `Kernel.require [c function]` (`<unknown>`)

|  % | Samples | Caller                                | Location                                    |
| -: | ------: | ------------------------------------- | ------------------------------------------- |
|  — |       — | `block (2 levels) in replace_require` | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb` |

##### `Nokogiri::Gumbo.fragment [c function]` (`<unknown>`)

|  % | Samples | Caller                                         | Location                                                                                           |
| -: | ------: | ---------------------------------------------- | -------------------------------------------------------------------------------------------------- |
|  — |       — | `Nokogiri::HTML5::DocumentFragment#initialize` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb` |

##### `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

|  % | Samples | Caller       | Location    |
| -: | ------: | ------------ | ----------- |
|  — |       — | `Array#each` | `<unknown>` |

##### `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

|  % | Samples | Caller                  | Location                                             |
| -: | ------: | ----------------------- | ---------------------------------------------------- |
|  — |       — | `Loofah.html5_fragment` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah.rb` |

##### `block (2 levels) in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`)

|      % | Samples | Caller       | Location    |
| -----: | ------: | ------------ | ----------- |
| 100.0% |      72 | `Array#each` | `<unknown>` |

##### `Kernel#extend [c function]` (`<unknown>`)

|      % | Samples | Caller                         | Location                                                                                |
| -----: | ------: | ------------------------------ | --------------------------------------------------------------------------------------- |
| 100.0% |      71 | `block (2 levels) in decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |

##### `Nokogiri::XML::Node#html_standard_serialize [c function]` (`<unknown>`)

|      % | Samples | Caller                           | Location                                                                              |
| -----: | ------: | -------------------------------- | ------------------------------------------------------------------------------------- |
| 100.0% |      67 | `Nokogiri::HTML5::Node#write_to` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb` |

##### `Nokogiri::HTML4::Document.new [c function]` (`<unknown>`)

|      % | Samples | Caller                                             | Location                                                      |
| -----: | ------: | -------------------------------------------------- | ------------------------------------------------------------- |
| 100.0% |      65 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |

##### `Module#extend_object [c function]` (`<unknown>`)

|      % | Samples | Caller                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |      64 | `Kernel#extend [c function]` | `<unknown>` |

##### `Class#new [c function]` (`<unknown>`)

|  % | Samples | Caller                                                 | Location                                                                                          |
| -: | ------: | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
|  — |       — | `ActiveSupport::NumberHelper::NumberConverter.convert` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |
|  — |       — | `OpenSSL::HMAC.digest`                                 | `/usr/local/lib/ruby/3.4.0/openssl/hmac.rb`                                                       |
|  — |       — | `ActionDispatch::Cookies::ChainedCookieJars#encrypted` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb`               |
|  — |       — | `Nokogiri::HTML5::Node#write_to`                       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`             |
|  — |       — | `ActionController::AllowBrowser#allow_browser`         | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/allow_browser.rb`            |

##### `Digest::Base#<< [c function]` (`<unknown>`)

|      % | Samples | Caller                 | Location                                             |
| -----: | ------: | ---------------------- | ---------------------------------------------------- |
| 100.0% |      44 | `block in digest_body` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb` |

##### `String#gsub [c function]` (`<unknown>`)

|     % | Samples | Caller                                                              | Location                                                                              |
| ----: | ------: | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| 46.7% |      14 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape_segment` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb` |
| 16.7% |       5 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape`         | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb` |
| 13.3% |       4 | `Loofah::HTML5::Scrub.decode_numeric_character_references`          | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                      |
| 13.3% |       4 | `block in force_correct_attribute_escaping!`                        | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                      |
|  6.7% |       2 | `Loofah::HTML5::Scrub.allowed_uri?`                                 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                      |

##### `String#split [c function]` (`<unknown>`)

|     % | Samples | Caller                                                          | Location                                                                                                       |
| ----: | ------: | --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 51.9% |      14 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |
| 48.1% |      13 | `Loofah::HTML5::Scrub.scrub_uri_attribute`                      | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                                               |

##### `Nokogiri::XML::Node#children [c function]` (`<unknown>`)

|  % | Samples | Caller                                              | Location                                                                                         |
| -: | ------: | --------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|  — |       — | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`                                    |
|  — |       — | `Loofah::ScrubBehavior::Node#scrub!`                | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                    |
|  — |       — | `Nokogiri::XML::DocumentFragment#to_html`           | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb` |

##### `Kernel#dup [c function]` (`<unknown>`)

|     % | Samples | Caller                                                                | Location                                                                                          |
| ----: | ------: | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 40.0% |       8 | `ActionDispatch::Journey::Format#evaluate`                            | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb`                 |
| 20.0% |       4 | `Rails::HTML::PermitScrubber#tags=`                                   | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`                   |
| 15.0% |       3 | `ActiveSupport::NumberHelper::NumberConverter#default_format_options` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |
| 10.0% |       2 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options`    | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |
| 10.0% |       2 | `Rails::HTML::PermitScrubber#attributes=`                             | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`                   |

##### `String.new [c function]` (`<unknown>`)

|     % | Samples | Caller                          | Location                                                                                         |
| ----: | ------: | ------------------------------- | ------------------------------------------------------------------------------------------------ |
| 78.9% |      15 | `String#html_safe`              | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/string/output_safety.rb` |
| 21.1% |       4 | `Nokogiri::XML::Node#serialize` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`              |

##### `String#encode [c function]` (`<unknown>`)

|     % | Samples | Caller                              | Location                                                                              |
| ----: | ------: | ----------------------------------- | ------------------------------------------------------------------------------------- |
| 77.8% |      14 | `Nokogiri::HTML5::Node#write_to`    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb` |
| 22.2% |       4 | `Loofah::HTML5::Scrub.allowed_uri?` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                      |

##### `Array#join [c function]` (`<unknown>`)

|     % | Samples | Caller                                                            | Location                                                                                                       |
| ----: | ------: | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 50.0% |       8 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`   | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |
| 31.3% |       5 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |
| 18.8% |       3 | `Nokogiri::XML::NodeSet#to_html`                                  | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`                        |

##### `Nokogiri::XML::Node#node_name [c function]` (`<unknown>`)

|     % | Samples | Caller                                         | Location                                                                            |
| ----: | ------: | ---------------------------------------------- | ----------------------------------------------------------------------------------- |
| 25.0% |       4 | `Rails::HTML::PermitScrubber#allowed_node?`    | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`     |
| 18.8% |       3 | `Loofah::HTML5::Scrub.prefixed_attribute_name` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                    |
| 18.8% |       3 | `Loofah::HTML5::Scrub.scrub_attribute_value`   | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                    |
| 12.5% |       2 | `block in force_correct_attribute_escaping!`   | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                    |
| 12.5% |       2 | `block in attributes`                          | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb` |

##### `Regexp#match? [c function]` (`<unknown>`)

|     % | Samples | Caller                                                       | Location                                                                                 |
| ----: | ------: | ------------------------------------------------------------ | ---------------------------------------------------------------------------------------- |
| 50.0% |       8 | `String#blank?`                                              | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/object/blank.rb` |
| 31.3% |       5 | `ActionView::Helpers::TagHelper#ensure_valid_html5_tag_name` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`          |
| 12.5% |       2 | `Loofah::HTML5::Scrub.scrub_uri_attribute`                   | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                         |
|  6.3% |       1 | `ActionDispatch::FileHandler#compressible?`                  | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb`       |

##### `Hash#each_pair [c function]` (`<unknown>`)

|      % | Samples | Caller                                                   | Location                                                                        |
| -----: | ------: | -------------------------------------------------------- | ------------------------------------------------------------------------------- |
| 100.0% |      15 | `ActionView::Helpers::TagHelper::TagBuilder#tag_options` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb` |

##### `Kernel#lambda [c function]` (`<unknown>`)

|      % | Samples | Caller                           | Location                                                                              |
| -----: | ------: | -------------------------------- | ------------------------------------------------------------------------------------- |
| 100.0% |      15 | `Nokogiri::HTML5::Node#write_to` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb` |

##### `I18n::Base#default_separator` (`<unknown>`)

|      % | Samples | Caller                      | Location                                         |
| -----: | ------: | --------------------------- | ------------------------------------------------ |
| 100.0% |       8 | `I18n::Base#normalize_keys` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb` |

##### `#<Class:0xffff86726ec0>#_app_views_layouts_application_html_erb___2491431836859781413_3952` (`<unknown>`)

|  % | Samples | Caller                            | Location    |
| -: | ------: | --------------------------------- | ----------- |
|  — |       — | `Kernel#public_send [c function]` | `<unknown>` |

##### `Array#map` (`<unknown>`)

|     % | Samples | Caller                                                    | Location                                                                              |
| ----: | ------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| 60.0% |       3 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb` |
| 40.0% |       2 | `ActiveSupport::BroadcastLogger#dispatch`                 | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/broadcast_logger.rb`   |

##### `block (2 levels) in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

|  % | Samples | Caller       | Location    |
| -: | ------: | ------------ | ----------- |
|  — |       — | `Array#each` | `<unknown>` |

##### `Kernel#tap` (`<unknown>`)

|     % | Samples | Caller                                                          | Location                                                                                 |
| ----: | ------: | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| 75.0% |       3 | `ActionDispatch::SSL#call`                                      | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb`          |
| 25.0% |       1 | `ActiveSupport::ExecutionWrapper.run!`                          | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb`     |
|     — |       — | `ActionController::DefaultHeaders::ClassMethods#make_response!` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/default_headers.rb` |

##### `ActiveSupport::BroadcastLogger#info` (`<unknown>`)

|      % | Samples | Caller                         | Location                                                         |
| -----: | ------: | ------------------------------ | ---------------------------------------------------------------- |
| 100.0% |       3 | `Rails::Rack::Logger#call_app` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb` |

##### `Time#initialize` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |       2 | `Class#new [c function]` | `<unknown>` |

##### `Integer#times` (`<unknown>`)

|  % | Samples | Caller                                                                                                     | Location                                                                                                       |
| -: | ------: | ---------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
|  — |       — | `Enumerator#each [c function]`                                                                             | `<unknown>`                                                                                                    |
|  — |       — | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#parameterize_args` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`                             |
|  — |       — | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`                                            | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |

##### `ActionController::Base.logger` (`<unknown>`)

|      % | Samples | Caller                                   | Location                                                                          |
| -----: | ------: | ---------------------------------------- | --------------------------------------------------------------------------------- |
| 100.0% |       2 | `ActionController::LogSubscriber#logger` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/log_subscriber.rb` |

##### `ActionController::Metal#content_type=` (`<unknown>`)

|      % | Samples | Caller                                                   | Location                                                                           |
| -----: | ------: | -------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 100.0% |       2 | `ActionController::Rendering#_set_rendered_content_type` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb` |

##### `ActionController::Base#csrf_token_storage_strategy` (`<unknown>`)

|      % | Samples | Caller                     | Location                                                                                            |
| -----: | ------: | -------------------------- | --------------------------------------------------------------------------------------------------- |
| 100.0% |       2 | `block in real_csrf_token` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb` |

##### `IO#readline` (`<unknown>`)

|     % | Samples | Caller                                      | Location                                                                         |
| ----: | ------: | ------------------------------------------- | -------------------------------------------------------------------------------- |
| 50.0% |       1 | `block in data`                             | `/usr/local/lib/ruby/3.4.0/rubygems/stub_specification.rb`                       |
| 50.0% |       1 | `TZInfo::DataSources::ZoneinfoReader#parse` | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb` |

##### `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

|  % | Samples | Caller                            | Location    |
| -: | ------: | --------------------------------- | ----------- |
|  — |       — | `Kernel#public_send [c function]` | `<unknown>` |

##### `ActionController::Base#allow_forgery_protection` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                                                                                            |
| -----: | ------: | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `ActionController::RequestForgeryProtection#protect_against_forgery?` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb` |

##### `ActionController::Base::HelperMethods#protect_against_forgery?` (`<unknown>`)

|      % | Samples | Caller                                           | Location                                                                         |
| -----: | ------: | ------------------------------------------------ | -------------------------------------------------------------------------------- |
| 100.0% |       1 | `ActionView::Helpers::CsrfHelper#csrf_meta_tags` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/csrf_helper.rb` |

##### `Kernel#Float` (`<unknown>`)

|      % | Samples | Caller                                          | Location                                                                           |
| -----: | ------: | ----------------------------------------------- | ---------------------------------------------------------------------------------- |
| 100.0% |       1 | `ActionView::Helpers::NumberHelper#parse_float` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb` |

##### `ActiveSupport::TaggedLogging#pop_tags` (`<unknown>`)

|      % | Samples | Caller                                          | Location                                                                            |
| -----: | ------: | ----------------------------------------------- | ----------------------------------------------------------------------------------- |
| 100.0% |       1 | `ActiveSupport::BroadcastLogger#method_missing` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/broadcast_logger.rb` |

##### `ActiveSupport::NumberHelper::NumberConverter#namespace` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                                                                                          |
| -----: | ------: | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `ActiveSupport::NumberHelper::NumberConverter#default_format_options` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise.

##### `<main>` (`./profile.rb`)

|     % | Samples | Callee                                 | Location                                                    |
| ----: | ------: | -------------------------------------- | ----------------------------------------------------------- |
| 88.7% |   1,475 | `Rails::Engine#call`                   | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb` |
| 10.8% |     180 | `Kernel#require_relative [c function]` | `<unknown>`                                                 |
|  0.4% |       7 | `Rack::BodyProxy#close`                | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb`  |

##### `Rails::Engine#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb`)

|     % | Samples | Callee                             | Location                                                                               |
| ----: | ------: | ---------------------------------- | -------------------------------------------------------------------------------------- |
| 99.9% |   1,473 | `ActionDispatch::AssumeSSL#call`   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb` |
|  0.1% |       2 | `Rails::Application#build_request` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/application.rb`                       |

##### `ActionDispatch::AssumeSSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb`)

|      % | Samples | Callee                     | Location                                                                        |
| -----: | ------: | -------------------------- | ------------------------------------------------------------------------------- |
| 100.0% |   1,473 | `ActionDispatch::SSL#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb` |

##### `ActionDispatch::SSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb`)

|     % | Samples | Callee                | Location                                                 |
| ----: | ------: | --------------------- | -------------------------------------------------------- |
| 99.8% |   1,470 | `Rack::Sendfile#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb` |
|  0.2% |       3 | `Kernel#tap`          | `<unknown>`                                              |

##### `Rack::Sendfile#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb`)

|     % | Samples | Callee                            | Location                                                                           |
| ----: | ------: | --------------------------------- | ---------------------------------------------------------------------------------- |
| 99.9% |   1,469 | `ActionDispatch::Static#call`     | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb` |
|  0.1% |       1 | `Kernel#respond_to? [c function]` | `<unknown>`                                                                        |

##### `ActionDispatch::Static#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb`)

|     % | Samples | Callee                                | Location                                                                             |
| ----: | ------: | ------------------------------------- | ------------------------------------------------------------------------------------ |
| 99.4% |   1,460 | `ActionDispatch::Executor#call`       | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb` |
|  0.6% |       9 | `ActionDispatch::FileHandler#attempt` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb`   |

##### `ActionDispatch::Executor#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb`)

|     % | Samples | Callee                                 | Location                                                                             |
| ----: | ------: | -------------------------------------- | ------------------------------------------------------------------------------------ |
| 99.9% |   1,459 | `Rack::Runtime#call`                   | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb`                              |
|  0.1% |       1 | `ActiveSupport::ExecutionWrapper.run!` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb` |

##### `Rack::Runtime#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb`)

|      % | Samples | Callee                      | Location                                                        |
| -----: | ------: | --------------------------- | --------------------------------------------------------------- |
| 100.0% |   1,459 | `Rack::MethodOverride#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb` |

##### `ActionDispatch::RequestId#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb`)

|     % | Samples | Callee                                      | Location                                                                               |
| ----: | ------: | ------------------------------------------- | -------------------------------------------------------------------------------------- |
| 99.7% |   1,455 | `ActionDispatch::RemoteIp#call`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb`  |
|  0.3% |       4 | `ActionDispatch::RequestId#make_request_id` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb` |

##### `Rack::MethodOverride#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb`)

|      % | Samples | Callee                           | Location                                                                               |
| -----: | ------: | -------------------------------- | -------------------------------------------------------------------------------------- |
| 100.0% |   1,459 | `ActionDispatch::RequestId#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb` |

##### `ActionDispatch::RemoteIp#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb`)

|      % | Samples | Callee                             | Location                                                                  |
| -----: | ------: | ---------------------------------- | ------------------------------------------------------------------------- |
| 100.0% |   1,455 | `Rails::Rack::SilenceRequest#call` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb` |

##### `Rails::Rack::SilenceRequest#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb`)

|      % | Samples | Callee                     | Location                                                         |
| -----: | ------: | -------------------------- | ---------------------------------------------------------------- |
| 100.0% |   1,455 | `Rails::Rack::Logger#call` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb` |

##### `Rails::Rack::Logger#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb`)

|      % | Samples | Callee                         | Location                                                         |
| -----: | ------: | ------------------------------ | ---------------------------------------------------------------- |
| 100.0% |   1,455 | `Rails::Rack::Logger#call_app` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb` |

##### `Rails::Rack::Logger#call_app` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb`)

|     % | Samples | Callee                                | Location                                                                                    |
| ----: | ------: | ------------------------------------- | ------------------------------------------------------------------------------------------- |
| 99.7% |   1,451 | `ActionDispatch::ShowExceptions#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb` |
|  0.2% |       3 | `ActiveSupport::BroadcastLogger#info` | `<unknown>`                                                                                 |

##### `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`)

|  % | Samples | Callee                                                     | Location                                                                              |
| -: | ------: | ---------------------------------------------------------- | ------------------------------------------------------------------------------------- |
|  — |       — | `block in process_action`                                  | `/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`        |
|  — |       — | `block in call`                                            | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb` |
|  — |       — | `ActiveSupport::Callbacks::CallbackSequence#invoke_before` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`          |

##### `ActionDispatch::Callbacks#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb`)

|      % | Samples | Callee                                   | Location                                                                     |
| -----: | ------: | ---------------------------------------- | ---------------------------------------------------------------------------- |
| 100.0% |   1,451 | `ActiveSupport::Callbacks#run_callbacks` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb` |

##### `ActionDispatch::DebugExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb`)

|      % | Samples | Callee                           | Location                                                                              |
| -----: | ------: | -------------------------------- | ------------------------------------------------------------------------------------- |
| 100.0% |   1,451 | `ActionDispatch::Callbacks#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb` |

##### `ActionDispatch::ShowExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb`)

|      % | Samples | Callee                                 | Location                                                                                     |
| -----: | ------: | -------------------------------------- | -------------------------------------------------------------------------------------------- |
| 100.0% |   1,451 | `ActionDispatch::DebugExceptions#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb` |

##### `Array#each` (`<unknown>`)

|     % | Samples | Callee                                       | Location                                                                                |
| ----: | ------: | -------------------------------------------- | --------------------------------------------------------------------------------------- |
| 38.3% |      72 | `block (2 levels) in decorate`               | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |
| 23.9% |      45 | `block in digest_body`                       | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb`                                    |
| 12.8% |      24 | `block in force_correct_attribute_escaping!` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                        |
|  3.2% |       6 | `block in attributes`                        | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`     |
|  2.7% |       5 | `block in each_precompressed_filepath`       | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb`      |

##### `Kernel#require_relative [c function]` (`<unknown>`)

|    % | Samples | Callee                                                | Location                                                                |
| ---: | ------: | ----------------------------------------------------- | ----------------------------------------------------------------------- |
| 1.1% |       2 | `OpenSSL::X509::Store#set_default_paths [c function]` | `<unknown>`                                                             |
|    — |       — | `block (2 levels) in replace_require`                 | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb`                             |
|    — |       — | `Kernel#require`                                      | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/core_ext/kernel.rb` |
|    — |       — | `Kernel#require`                                      | `<unknown>`                                                             |
|    — |       — | `Array#each [c function]`                             | `<unknown>`                                                             |

##### `Nokogiri::HTML5::Node#write_to` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`)

|     % | Samples | Callee                                                     | Location    |
| ----: | ------: | ---------------------------------------------------------- | ----------- |
| 53.6% |      67 | `Nokogiri::XML::Node#html_standard_serialize [c function]` | `<unknown>` |
| 12.0% |      15 | `Kernel#lambda [c function]`                               | `<unknown>` |
| 11.2% |      14 | `String#encode [c function]`                               | `<unknown>` |
|  2.4% |       3 | `IO::generic_writable#<< [c function]`                     | `<unknown>` |
|  0.8% |       1 | `Kernel#block_given? [c function]`                         | `<unknown>` |

##### `Kernel.require [c function]` (`<unknown>`)

|    % | Samples | Callee                                                     | Location                                                                                                |
| ---: | ------: | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 2.3% |       2 | `Zeitwerk::ConstAdded#const_added`                         | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/core_ext/module.rb`                                 |
| 1.2% |       1 | `Module#include [c function]`                              | `<unknown>`                                                                                             |
| 1.2% |       1 | `Module#mattr_accessor`                                    | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/module/attribute_accessors.rb`  |
| 1.2% |       1 | `ActiveSupport::Autoload#autoload`                         | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/dependencies/autoload.rb`                |
| 1.2% |       1 | `Concurrent::Synchronization::Object.safe_initialization!` | `/usr/local/bundle/gems/concurrent-ruby-1.3.8/lib/concurrent-ruby/concurrent/synchronization/object.rb` |

##### `Nokogiri::Gumbo.fragment [c function]` (`<unknown>`)

|  % | Samples | Callee                                             | Location    |
| -: | ------: | -------------------------------------------------- | ----------- |
|  — |       — | `Nokogiri::XML::Node#internal_subset [c function]` | `<unknown>` |

##### `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

|     % | Samples | Callee                                         | Location                                                                             |
| ----: | ------: | ---------------------------------------------- | ------------------------------------------------------------------------------------ |
| 37.8% |      28 | `ActionView::Helpers::UrlHelper#link_to`       | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb`      |
| 10.8% |       8 | `ActionView::OutputBuffer#<<`                  | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`                 |
|  4.1% |       3 | `ActionView::OutputBuffer#safe_concat`         | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`                 |
|  1.4% |       1 | `Hash#dig [c function]`                        | `<unknown>`                                                                          |
|     — |       — | `ActionView::Helpers::SanitizeHelper#sanitize` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb` |

##### `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

|     % | Samples | Callee                                                      | Location                                                                                         |
| ----: | ------: | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 90.3% |      65 | `Nokogiri::HTML4::Document.new [c function]`                | `<unknown>`                                                                                      |
|  4.2% |       3 | `Encoding#name [c function]`                                | `<unknown>`                                                                                      |
|  1.4% |       1 | `Nokogiri::XML::Document#encoding= [c function]`            | `<unknown>`                                                                                      |
|  1.4% |       1 | `Loofah::HtmlFragmentBehavior::ClassMethods#document_klass` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                    |
|     — |       — | `Nokogiri::XML::DocumentFragment.new`                       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb` |

##### `block (2 levels) in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`)

|     % | Samples | Callee                       | Location    |
| ----: | ------: | ---------------------------- | ----------- |
| 98.6% |      71 | `Kernel#extend [c function]` | `<unknown>` |

##### `Kernel#extend [c function]` (`<unknown>`)

|     % | Samples | Callee                              | Location    |
| ----: | ------: | ----------------------------------- | ----------- |
| 90.1% |      64 | `Module#extend_object [c function]` | `<unknown>` |
|  1.4% |       1 | `Module#extended [c function]`      | `<unknown>` |

##### `Nokogiri::HTML4::Document.new [c function]` (`<unknown>`)

|     % | Samples | Callee                                 | Location                                                      |
| ----: | ------: | -------------------------------------- | ------------------------------------------------------------- |
| 26.2% |      17 | `Loofah::DocumentDecorator#initialize` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |

##### `Class#new [c function]` (`<unknown>`)

|     % | Samples | Callee                                                    | Location                                                                                          |
| ----: | ------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 11.8% |       6 | `OpenSSL::HMAC#initialize [c function]`                   | `<unknown>`                                                                                       |
|  3.9% |       2 | `ActionDispatch::Response#initialize`                     | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/response.rb`                    |
|  3.9% |       2 | `ActiveSupport::NumberHelper::NumberConverter#initialize` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |
|  3.9% |       2 | `block (3 levels) in <class:Digest>`                      | `/usr/local/lib/ruby/3.4.0/openssl/digest.rb`                                                     |
|  3.9% |       2 | `Time#initialize`                                         | `<unknown>`                                                                                       |

##### `String#gsub [c function]` (`<unknown>`)

|     % | Samples | Callee            | Location                                                                              |
| ----: | ------: | ----------------- | ------------------------------------------------------------------------------------- |
| 13.3% |       4 | `block in escape` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb` |

##### `Nokogiri::XML::Node#children [c function]` (`<unknown>`)

|  % | Samples | Callee                             | Location                                                                                |
| -: | ------: | ---------------------------------- | --------------------------------------------------------------------------------------- |
|  — |       — | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |

##### `Kernel#dup [c function]` (`<unknown>`)

|     % | Samples | Callee                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 35.0% |       7 | `Kernel#initialize_dup [c function]` | `<unknown>` |

##### `String.new [c function]` (`<unknown>`)

|     % | Samples | Callee                                 | Location                                                                                         |
| ----: | ------: | -------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 21.1% |       4 | `ActiveSupport::SafeBuffer#initialize` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/string/output_safety.rb` |

##### `Hash#each_pair [c function]` (`<unknown>`)

|     % | Samples | Callee                 | Location                                                                        |
| ----: | ------: | ---------------------- | ------------------------------------------------------------------------------- |
| 80.0% |      12 | `block in tag_options` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb` |

##### `I18n::Base#default_separator` (`<unknown>`)

|     % | Samples | Callee                           | Location                                                |
| ----: | ------: | -------------------------------- | ------------------------------------------------------- |
| 75.0% |       6 | `I18n::Base#config`              | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`        |
| 25.0% |       2 | `I18n::Config#default_separator` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/config.rb` |

##### `#<Class:0xffff86726ec0>#_app_views_layouts_application_html_erb___2491431836859781413_3952` (`<unknown>`)

|     % | Samples | Callee                                                    | Location                                                                                |
| ----: | ------: | --------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 42.9% |       3 | `ActionView::OutputBuffer#<<`                             | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`                    |
| 42.9% |       3 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb`   |
| 14.3% |       1 | `block (2 levels) in render_with_layout`                  | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb` |
|     — |       — | `ActionView::Helpers::CsrfHelper#csrf_meta_tags`          | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/csrf_helper.rb`        |

##### `Array#map` (`<unknown>`)

|     % | Samples | Callee                         | Location                                                                              |
| ----: | ------: | ------------------------------ | ------------------------------------------------------------------------------------- |
| 60.0% |       3 | `block in stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb` |
| 20.0% |       1 | `block in dispatch`            | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/broadcast_logger.rb`   |

##### `block (2 levels) in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

|     % | Samples | Callee                                   | Location                                                                           |
| ----: | ------: | ---------------------------------------- | ---------------------------------------------------------------------------------- |
| 40.0% |       2 | `ActionView::Helpers::UrlHelper#link_to` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb`    |
|     — |       — | `block in define_url_helper`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb` |

##### `Kernel#tap` (`<unknown>`)

|     % | Samples | Callee          | Location                                                                             |
| ----: | ------: | --------------- | ------------------------------------------------------------------------------------ |
| 75.0% |       3 | `block in call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb`      |
|     — |       — | `block in run!` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb` |

##### `ActiveSupport::BroadcastLogger#info` (`<unknown>`)

|      % | Samples | Callee                                    | Location                                                                            |
| -----: | ------: | ----------------------------------------- | ----------------------------------------------------------------------------------- |
| 100.0% |       3 | `ActiveSupport::BroadcastLogger#dispatch` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/broadcast_logger.rb` |

##### `Integer#times` (`<unknown>`)

|     % | Samples | Callee                       | Location                                                                           |
| ----: | ------: | ---------------------------- | ---------------------------------------------------------------------------------- |
| 50.0% |       1 | `block in parameterize_args` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb` |
|     — |       — | `block in parse`             | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb`   |

##### `ActionController::Base.logger` (`<unknown>`)

|     % | Samples | Callee                                         | Location                                                                           |
| ----: | ------: | ---------------------------------------------- | ---------------------------------------------------------------------------------- |
| 50.0% |       1 | `ActiveSupport::OrderedOptions#method_missing` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/ordered_options.rb` |

##### `ActionController::Metal#content_type=` (`<unknown>`)

|      % | Samples | Callee                                   | Location                                                                       |
| -----: | ------: | ---------------------------------------- | ------------------------------------------------------------------------------ |
| 100.0% |       2 | `ActionDispatch::Response#content_type=` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/response.rb` |

##### `ActionController::Base#csrf_token_storage_strategy` (`<unknown>`)

|     % | Samples | Callee                                         | Location                                                                           |
| ----: | ------: | ---------------------------------------------- | ---------------------------------------------------------------------------------- |
| 50.0% |       1 | `ActiveSupport::OrderedOptions#method_missing` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/ordered_options.rb` |

##### `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

|  % | Samples | Callee                                      | Location                                                                         |
| -: | ------: | ------------------------------------------- | -------------------------------------------------------------------------------- |
|  — |       — | `Array#each`                                | `<unknown>`                                                                      |
|  — |       — | `ActionView::Helpers::TextHelper#pluralize` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/text_helper.rb` |

##### `ActionController::Base::HelperMethods#protect_against_forgery?` (`<unknown>`)

|      % | Samples | Callee                                                                | Location                                                                                            |
| -----: | ------: | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `ActionController::RequestForgeryProtection#protect_against_forgery?` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb` |

##### `ActiveSupport::NumberHelper::NumberConverter#namespace` (`<unknown>`)

|      % | Samples | Callee                                                   | Location    |
| -----: | ------: | -------------------------------------------------------- | ----------- |
| 100.0% |       1 | `ActiveSupport::NumberHelper::NumberConverter.namespace` | `<unknown>` |
