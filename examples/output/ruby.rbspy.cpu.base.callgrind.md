# Sampling profile

Collected 1,583 samples.

| Category         |     % | Samples |
| ---------------- | ----: | ------: |
| Native           | 59.3% |     939 |
| Third-party      | 35.6% |     564 |
| Unknown          |  4.3% |      68 |
| Standard library |  0.7% |      11 |
| Ours             |  0.1% |       1 |

Paths starting with `./` or `../` are relative to `/src/app/`.

`—` stands for a recursive call's cost, which may be overcounted.

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|    % | Samples | Function                                                             | Location                                                                                            |
| ---: | ------: | -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 8.5% |     135 | `Module#extend_object [c function]`                                  | `<unknown>`                                                                                         |
| 4.0% |      63 | `Nokogiri::Gumbo.fragment [c function]`                              | `<unknown>`                                                                                         |
| 3.3% |      53 | `Nokogiri::XML::Node#html_standard_serialize [c function]`           | `<unknown>`                                                                                         |
| 3.2% |      50 | `Digest::Base#<< [c function]`                                       | `<unknown>`                                                                                         |
| 2.3% |      37 | `block in decorate`                                                  | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`             |
| 2.2% |      35 | `Kernel.require [c function]`                                        | `<unknown>`                                                                                         |
| 2.0% |      31 | `Hash#merge [c function]`                                            | `<unknown>`                                                                                         |
| 1.9% |      30 | `Nokogiri::HTML4::Document.new [c function]`                         | `<unknown>`                                                                                         |
| 1.8% |      29 | `String#gsub! [c function]`                                          | `<unknown>`                                                                                         |
| 1.6% |      26 | `Kernel#dup [c function]`                                            | `<unknown>`                                                                                         |
| 1.6% |      25 | `Array#each`                                                         | `<unknown>`                                                                                         |
| 1.5% |      24 | `Nokogiri::XML::NodeSet#each`                                        | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`             |
| 1.5% |      23 | `block in _app_views_statuses_index_html_erb__1809193347984176_3112` | `<unknown>`                                                                                         |
| 1.3% |      21 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options`   | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb` |
| 1.3% |      20 | `Hash#transform_keys [c function]`                                   | `<unknown>`                                                                                         |
| 1.3% |      20 | `String#encode [c function]`                                         | `<unknown>`                                                                                         |
| 1.3% |      20 | `String#split [c function]`                                          | `<unknown>`                                                                                         |
| 1.3% |      20 | `ActionView::OutputBuffer#<<`                                        | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/buffers.rb`                              |
| 1.1% |      18 | `Nokogiri::HTML5::Node#write_to`                                     | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`               |
| 1.1% |      17 | `Class#new [c function]`                                             | `<unknown>`                                                                                         |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|    % | Samples | Function                                                   | Location    |
| ---: | ------: | ---------------------------------------------------------- | ----------- |
| 8.5% |     135 | `Module#extend_object [c function]`                        | `<unknown>` |
| 4.0% |      63 | `Nokogiri::Gumbo.fragment [c function]`                    | `<unknown>` |
| 3.3% |      53 | `Nokogiri::XML::Node#html_standard_serialize [c function]` | `<unknown>` |
| 3.2% |      50 | `Digest::Base#<< [c function]`                             | `<unknown>` |
| 2.2% |      35 | `Kernel.require [c function]`                              | `<unknown>` |
| 2.0% |      31 | `Hash#merge [c function]`                                  | `<unknown>` |
| 1.9% |      30 | `Nokogiri::HTML4::Document.new [c function]`               | `<unknown>` |
| 1.8% |      29 | `String#gsub! [c function]`                                | `<unknown>` |
| 1.6% |      26 | `Kernel#dup [c function]`                                  | `<unknown>` |
| 1.3% |      20 | `Hash#transform_keys [c function]`                         | `<unknown>` |
| 1.3% |      20 | `String#encode [c function]`                               | `<unknown>` |
| 1.3% |      20 | `String#split [c function]`                                | `<unknown>` |
| 1.1% |      17 | `Class#new [c function]`                                   | `<unknown>` |
| 1.1% |      17 | `Hash#except [c function]`                                 | `<unknown>` |
| 1.1% |      17 | `Kernel#require_relative [c function]`                     | `<unknown>` |
| 1.1% |      17 | `Regexp#match? [c function]`                               | `<unknown>` |
| 1.0% |      16 | `Nokogiri::XML::Node#children [c function]`                | `<unknown>` |
| 0.9% |      15 | `Hash#each [c function]`                                   | `<unknown>` |
| 0.9% |      15 | `Nokogiri::XML::Node#attribute_nodes [c function]`         | `<unknown>` |
| 0.9% |      15 | `String#gsub [c function]`                                 | `<unknown>` |

##### Third-party

|    % | Samples | Function                                                            | Location                                                                                            |
| ---: | ------: | ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 2.3% |      37 | `block in decorate`                                                 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`             |
| 1.5% |      24 | `Nokogiri::XML::NodeSet#each`                                       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`             |
| 1.3% |      21 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options`  | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb` |
| 1.3% |      20 | `ActionView::OutputBuffer#<<`                                       | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/buffers.rb`                              |
| 1.1% |      18 | `Nokogiri::HTML5::Node#write_to`                                    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`               |
| 1.0% |      16 | `Nokogiri::XML::Document#decorators`                                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`             |
| 1.0% |      16 | `Nokogiri::XML::DocumentFragment.new`                               | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`    |
| 0.9% |      15 | `Nokogiri::XML::NodeSet#to_html`                                    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`             |
| 0.9% |      14 | `Loofah::Scrubber#traverse_conditionally_bottom_up`                 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`                                       |
| 0.8% |      12 | `block (2 levels) in translate`                                     | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`                                  |
| 0.8% |      12 | `I18n::Backend::Base#translate`                                     | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb`                                       |
| 0.7% |      11 | `block in each`                                                     | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`             |
| 0.7% |      11 | `Rails::HTML::Sanitizer#properly_encode`                            | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`                     |
| 0.6% |      10 | `Nokogiri::HTML5::DocumentFragment#initialize`                      | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb`  |
| 0.5% |       8 | `Nokogiri::XML::Node#serialize`                                     | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`                 |
| 0.4% |       7 | `ActionView::Helpers::TagHelper::TagBuilder#content_tag_string`     | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/tag_helper.rb`                   |
| 0.4% |       7 | `ActionView::Helpers::UrlHelper#convert_options_to_data_attributes` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/url_helper.rb`                   |
| 0.4% |       7 | `Loofah::ScrubBehavior::Node#scrub!`                                | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                       |
| 0.4% |       7 | `Loofah::HTML5::Scrub.cdata_needs_escaping?`                        | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                                    |
| 0.4% |       7 | `Rails::HTML::PermitScrubber#scrub`                                 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`                     |

##### Unknown

|    % | Samples | Function                                                                        | Location    |
| ---: | ------: | ------------------------------------------------------------------------------- | ----------- |
| 1.6% |      25 | `Array#each`                                                                    | `<unknown>` |
| 1.5% |      23 | `block in _app_views_statuses_index_html_erb__1809193347984176_3112`            | `<unknown>` |
| 0.1% |       2 | `ActionView::Helpers::ControllerHelper#response`                                | `<unknown>` |
| 0.1% |       2 | `ActiveSupport::NumberHelper::NumberConverter#namespace`                        | `<unknown>` |
| 0.1% |       1 | `<compiled>`                                                                    | `<unknown>` |
| 0.1% |       1 | `Time#initialize`                                                               | `<unknown>` |
| 0.1% |       1 | `Integer#times`                                                                 | `<unknown>` |
| 0.1% |       1 | `ActionController::Metal#session`                                               | `<unknown>` |
| 0.1% |       1 | `ActionController::Base#default_url_options`                                    | `<unknown>` |
| 0.1% |       1 | `Array#map`                                                                     | `<unknown>` |
| 0.1% |       1 | `Kernel#Float`                                                                  | `<unknown>` |
| 0.1% |       1 | `ActionView::LookupContext::Accessors#formats=`                                 | `<unknown>` |
| 0.1% |       1 | `Array#select`                                                                  | `<unknown>` |
| 0.1% |       1 | `ActionDispatch::Callbacks#__callbacks`                                         | `<unknown>` |
| 0.1% |       1 | `Hash#initialize`                                                               | `<unknown>` |
| 0.1% |       1 | `String#unpack`                                                                 | `<unknown>` |
| 0.1% |       1 | `IO#readline`                                                                   | `<unknown>` |
| 0.1% |       1 | `AbstractController::Base.config`                                               | `<unknown>` |
| 0.1% |       1 | `ActionController::Base._renderers`                                             | `<unknown>` |
| 0.1% |       1 | `block (2 levels) in _app_views_statuses_index_html_erb__1809193347984176_3112` | `<unknown>` |

#### Lines

Lines with the largest contribution to each function's self samples.

##### `block in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`)

|      % | Samples | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------------- |
| 100.0% |      37 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:417` |

##### `Array#each` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |      25 | 231      |

##### `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`)

|      % | Samples | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------------- |
| 100.0% |      24 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:240` |

##### `block in _app_views_statuses_index_html_erb__1809193347984176_3112` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |      23 | 29       |

##### `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb`)

|      % | Samples | Location                                                                                                |
| -----: | ------: | ------------------------------------------------------------------------------------------------------- |
| 100.0% |      21 | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb:164` |

##### `ActionView::OutputBuffer#<<` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/buffers.rb`)

|      % | Samples | Location                                                                  |
| -----: | ------: | ------------------------------------------------------------------------- |
| 100.0% |      20 | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/buffers.rb:52` |

##### `Nokogiri::HTML5::Node#write_to` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`)

|      % | Samples | Location                                                                                 |
| -----: | ------: | ---------------------------------------------------------------------------------------- |
| 100.0% |      18 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:68` |

##### `Nokogiri::XML::Document#decorators` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`)

|      % | Samples | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------------- |
| 100.0% |      16 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:372` |

##### `Nokogiri::XML::DocumentFragment.new` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`)

|      % | Samples | Location                                                                                            |
| -----: | ------: | --------------------------------------------------------------------------------------------------- |
| 100.0% |      16 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb:46` |

##### `Nokogiri::XML::NodeSet#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`)

|      % | Samples | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------------- |
| 100.0% |      15 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:356` |

##### `Loofah::Scrubber#traverse_conditionally_bottom_up` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`)

|      % | Samples | Location                                                          |
| -----: | ------: | ----------------------------------------------------------------- |
| 100.0% |      14 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb:138` |

##### `block (2 levels) in translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`)

|      % | Samples | Location                                                              |
| -----: | ------: | --------------------------------------------------------------------- |
| 100.0% |      12 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:63` |

##### `I18n::Backend::Base#translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb`)

|      % | Samples | Location                                                         |
| -----: | ------: | ---------------------------------------------------------------- |
| 100.0% |      12 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb:69` |

##### `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`)

|      % | Samples | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------------- |
| 100.0% |      11 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:238` |

##### `Rails::HTML::Sanitizer#properly_encode` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`)

|      % | Samples | Location                                                                           |
| -----: | ------: | ---------------------------------------------------------------------------------- |
| 100.0% |      11 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:34` |

##### `Nokogiri::HTML5::DocumentFragment#initialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb`)

|      % | Samples | Location                                                                                               |
| -----: | ------: | ------------------------------------------------------------------------------------------------------ |
| 100.0% |      10 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:171` |

##### `Nokogiri::XML::Node#serialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`)

|      % | Samples | Location                                                                                 |
| -----: | ------: | ---------------------------------------------------------------------------------------- |
| 100.0% |       8 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1435` |

##### `ActionView::Helpers::TagHelper::TagBuilder#content_tag_string` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/tag_helper.rb`)

|      % | Samples | Location                                                                              |
| -----: | ------: | ------------------------------------------------------------------------------------- |
| 100.0% |       7 | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/tag_helper.rb:233` |

##### `ActionView::Helpers::UrlHelper#convert_options_to_data_attributes` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/url_helper.rb`)

|      % | Samples | Location                                                                              |
| -----: | ------: | ------------------------------------------------------------------------------------- |
| 100.0% |       7 | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/url_helper.rb:720` |

##### `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

|      % | Samples | Location                                                         |
| -----: | ------: | ---------------------------------------------------------------- |
| 100.0% |       7 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:48` |

##### `Loofah::HTML5::Scrub.cdata_needs_escaping?` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`)

|      % | Samples | Location                                                             |
| -----: | ------: | -------------------------------------------------------------------- |
| 100.0% |       7 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:323` |

##### `Rails::HTML::PermitScrubber#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`)

|      % | Samples | Location                                                                           |
| -----: | ------: | ---------------------------------------------------------------------------------- |
| 100.0% |       7 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:80` |

##### `ActionView::Helpers::ControllerHelper#response` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       2 | 18       |

##### `ActiveSupport::NumberHelper::NumberConverter#namespace` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       2 | 14       |

##### `<compiled>` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 4        |

##### `Time#initialize` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 453      |

##### `Integer#times` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 261      |

##### `ActionController::Metal#session` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 176      |

##### `ActionController::Base#default_url_options` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 100      |

##### `Array#map` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 251      |

##### `Kernel#Float` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 199      |

##### `ActionView::LookupContext::Accessors#formats=` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 34       |

##### `Array#select` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 276      |

##### `ActionDispatch::Callbacks#__callbacks` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 70       |

##### `Hash#initialize` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 39       |

##### `String#unpack` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 26       |

##### `IO#readline` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 135      |

##### `AbstractController::Base.config` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 49       |

##### `ActionController::Base._renderers` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 43       |

##### `block (2 levels) in _app_views_statuses_index_html_erb__1809193347984176_3112` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 19       |

### Total samples

Functions with the most samples collected within the function and its callees, excluding recursive calls.

|     % | Samples | Function                                 | Location                                                                                       |
| ----: | ------: | ---------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 99.9% |   1,582 | `<main>`                                 | `./profile.rb`                                                                                 |
| 93.2% |   1,476 | `Rails::Engine#call`                     | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/engine.rb`                                  |
| 93.2% |   1,476 | `ActionDispatch::AssumeSSL#call`         | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/assume_ssl.rb`       |
| 93.2% |   1,476 | `ActionDispatch::SSL#call`               | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb`              |
| 93.1% |   1,474 | `Rack::Sendfile#call`                    | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb`                                       |
| 93.1% |   1,474 | `ActionDispatch::Static#call`            | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb`           |
| 92.4% |   1,462 | `ActionDispatch::Executor#call`          | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/executor.rb`         |
| 92.4% |   1,462 | `Rack::Runtime#call`                     | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb`                                        |
| 92.4% |   1,462 | `ActionDispatch::RemoteIp#call`          | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/remote_ip.rb`        |
| 92.4% |   1,462 | `Rails::Rack::SilenceRequest#call`       | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/silence_request.rb`                    |
| 92.4% |   1,462 | `ActionDispatch::RequestId#call`         | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb`       |
| 92.4% |   1,462 | `Rack::MethodOverride#call`              | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb`                                |
| 92.4% |   1,462 | `Rails::Rack::Logger#call`               | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb`                             |
| 92.3% |   1,461 | `Rails::Rack::Logger#call_app`           | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb`                             |
| 92.2% |   1,460 | `ActiveSupport::Callbacks#run_callbacks` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb`                 |
| 92.2% |   1,460 | `ActionDispatch::Callbacks#call`         | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/callbacks.rb`        |
| 92.2% |   1,460 | `ActionDispatch::DebugExceptions#call`   | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/debug_exceptions.rb` |
| 92.2% |   1,460 | `ActionDispatch::ShowExceptions#call`    | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/show_exceptions.rb`  |
| 16.9% |     267 | `Array#each`                             | `<unknown>`                                                                                    |
|  9.0% |     142 | `block (2 levels) in decorate`           | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`        |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|    % | Samples | Function                                                   | Location    |
| ---: | ------: | ---------------------------------------------------------- | ----------- |
| 8.9% |     141 | `Kernel#extend [c function]`                               | `<unknown>` |
| 8.5% |     135 | `Module#extend_object [c function]`                        | `<unknown>` |
| 6.4% |     101 | `Kernel#require_relative [c function]`                     | `<unknown>` |
| 4.0% |      63 | `Nokogiri::Gumbo.fragment [c function]`                    | `<unknown>` |
| 3.3% |      53 | `Class#new [c function]`                                   | `<unknown>` |
| 3.3% |      53 | `Nokogiri::XML::Node#html_standard_serialize [c function]` | `<unknown>` |
| 3.2% |      51 | `Nokogiri::HTML4::Document.new [c function]`               | `<unknown>` |
| 3.2% |      50 | `Digest::Base#<< [c function]`                             | `<unknown>` |
| 2.3% |      36 | `Kernel#dup [c function]`                                  | `<unknown>` |
| 2.3% |      36 | `Kernel.require [c function]`                              | `<unknown>` |
| 2.0% |      31 | `Hash#merge [c function]`                                  | `<unknown>` |
| 1.8% |      29 | `String#gsub! [c function]`                                | `<unknown>` |
| 1.4% |      22 | `Hash#each [c function]`                                   | `<unknown>` |
| 1.3% |      20 | `Hash#transform_keys [c function]`                         | `<unknown>` |
| 1.3% |      20 | `String#encode [c function]`                               | `<unknown>` |
| 1.3% |      20 | `String#split [c function]`                                | `<unknown>` |
| 1.1% |      18 | `Hash#each_pair [c function]`                              | `<unknown>` |
| 1.1% |      18 | `String.new [c function]`                                  | `<unknown>` |
| 1.1% |      17 | `Hash#except [c function]`                                 | `<unknown>` |
| 1.1% |      17 | `Regexp#match? [c function]`                               | `<unknown>` |

##### Third-party

|     % | Samples | Function                                      | Location                                                                                       |
| ----: | ------: | --------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 93.2% |   1,476 | `Rails::Engine#call`                          | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/engine.rb`                                  |
| 93.2% |   1,476 | `ActionDispatch::AssumeSSL#call`              | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/assume_ssl.rb`       |
| 93.2% |   1,476 | `ActionDispatch::SSL#call`                    | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb`              |
| 93.1% |   1,474 | `Rack::Sendfile#call`                         | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb`                                       |
| 93.1% |   1,474 | `ActionDispatch::Static#call`                 | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb`           |
| 92.4% |   1,462 | `ActionDispatch::Executor#call`               | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/executor.rb`         |
| 92.4% |   1,462 | `Rack::Runtime#call`                          | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb`                                        |
| 92.4% |   1,462 | `ActionDispatch::RemoteIp#call`               | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/remote_ip.rb`        |
| 92.4% |   1,462 | `Rails::Rack::SilenceRequest#call`            | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/silence_request.rb`                    |
| 92.4% |   1,462 | `ActionDispatch::RequestId#call`              | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb`       |
| 92.4% |   1,462 | `Rack::MethodOverride#call`                   | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb`                                |
| 92.4% |   1,462 | `Rails::Rack::Logger#call`                    | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb`                             |
| 92.3% |   1,461 | `Rails::Rack::Logger#call_app`                | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb`                             |
| 92.2% |   1,460 | `ActiveSupport::Callbacks#run_callbacks`      | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb`                 |
| 92.2% |   1,460 | `ActionDispatch::Callbacks#call`              | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/callbacks.rb`        |
| 92.2% |   1,460 | `ActionDispatch::DebugExceptions#call`        | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/debug_exceptions.rb` |
| 92.2% |   1,460 | `ActionDispatch::ShowExceptions#call`         | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/show_exceptions.rb`  |
|  9.0% |     142 | `block (2 levels) in decorate`                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`        |
|  6.3% |      99 | `Nokogiri::HTML5::Node#write_to`              | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`          |
|  3.5% |      56 | `Rails::HTML::PermitScrubber#scrub_attribute` | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`                |

##### Unknown

|     % | Samples | Function                                                                                     | Location    |
| ----: | ------: | -------------------------------------------------------------------------------------------- | ----------- |
| 16.9% |     267 | `Array#each`                                                                                 | `<unknown>` |
|  3.2% |      50 | `block in _app_views_statuses_index_html_erb__1809193347984176_3112`                         | `<unknown>` |
|  0.8% |      12 | `Integer#times`                                                                              | `<unknown>` |
|  0.4% |       6 | `#<Class:0xffff7824ebb8>#_app_views_layouts_application_html_erb___4602334727319372973_3936` | `<unknown>` |
|  0.4% |       6 | `Array#map`                                                                                  | `<unknown>` |
|  0.2% |       3 | `ActionController::Metal#content_type=`                                                      | `<unknown>` |
|  0.2% |       3 | `Kernel#tap`                                                                                 | `<unknown>` |
|  0.2% |       3 | `ActionController::Base::HelperMethods#protect_against_forgery?`                             | `<unknown>` |
|  0.1% |       2 | `ActionView::ViewPaths#formats=`                                                             | `<unknown>` |
|  0.1% |       2 | `ActionController::Base#allow_forgery_protection`                                            | `<unknown>` |
|  0.1% |       2 | `ActionView::Helpers::ControllerHelper#response`                                             | `<unknown>` |
|  0.1% |       2 | `ActiveSupport::NumberHelper::NumberConverter#namespace`                                     | `<unknown>` |
|  0.1% |       1 | `<compiled>`                                                                                 | `<unknown>` |
|  0.1% |       1 | `Time#initialize`                                                                            | `<unknown>` |
|  0.1% |       1 | `ActionController::Base#_renderers`                                                          | `<unknown>` |
|  0.1% |       1 | `ActionController::Metal#media_type`                                                         | `<unknown>` |
|  0.1% |       1 | `ActionController::Metal#session`                                                            | `<unknown>` |
|  0.1% |       1 | `ActionController::Base.default_static_extension`                                            | `<unknown>` |
|  0.1% |       1 | `ActionController::Base#default_url_options`                                                 | `<unknown>` |
|  0.1% |       1 | `Kernel#Float`                                                                               | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise.

##### `Rails::Engine#call` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/engine.rb`)

|      % | Samples | Caller   | Location       |
| -----: | ------: | -------- | -------------- |
| 100.0% |   1,476 | `<main>` | `./profile.rb` |

##### `ActionDispatch::AssumeSSL#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/assume_ssl.rb`)

|      % | Samples | Caller               | Location                                                      |
| -----: | ------: | -------------------- | ------------------------------------------------------------- |
| 100.0% |   1,476 | `Rails::Engine#call` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/engine.rb` |

##### `ActionDispatch::SSL#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb`)

|      % | Samples | Caller                           | Location                                                                                 |
| -----: | ------: | -------------------------------- | ---------------------------------------------------------------------------------------- |
| 100.0% |   1,476 | `ActionDispatch::AssumeSSL#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/assume_ssl.rb` |

##### `Rack::Sendfile#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb`)

|      % | Samples | Caller                     | Location                                                                          |
| -----: | ------: | -------------------------- | --------------------------------------------------------------------------------- |
| 100.0% |   1,474 | `ActionDispatch::SSL#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb` |

##### `ActionDispatch::Static#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb`)

|      % | Samples | Caller                | Location                                                 |
| -----: | ------: | --------------------- | -------------------------------------------------------- |
| 100.0% |   1,474 | `Rack::Sendfile#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb` |

##### `ActionDispatch::Executor#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/executor.rb`)

|      % | Samples | Caller                        | Location                                                                             |
| -----: | ------: | ----------------------------- | ------------------------------------------------------------------------------------ |
| 100.0% |   1,462 | `ActionDispatch::Static#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb` |

##### `Rack::Runtime#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb`)

|      % | Samples | Caller                          | Location                                                                               |
| -----: | ------: | ------------------------------- | -------------------------------------------------------------------------------------- |
| 100.0% |   1,462 | `ActionDispatch::Executor#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/executor.rb` |

##### `ActionDispatch::RemoteIp#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/remote_ip.rb`)

|      % | Samples | Caller                           | Location                                                                                 |
| -----: | ------: | -------------------------------- | ---------------------------------------------------------------------------------------- |
| 100.0% |   1,462 | `ActionDispatch::RequestId#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb` |

##### `Rails::Rack::SilenceRequest#call` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/silence_request.rb`)

|      % | Samples | Caller                          | Location                                                                                |
| -----: | ------: | ------------------------------- | --------------------------------------------------------------------------------------- |
| 100.0% |   1,462 | `ActionDispatch::RemoteIp#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/remote_ip.rb` |

##### `ActionDispatch::RequestId#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb`)

|      % | Samples | Caller                      | Location                                                        |
| -----: | ------: | --------------------------- | --------------------------------------------------------------- |
| 100.0% |   1,462 | `Rack::MethodOverride#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb` |

##### `Rack::MethodOverride#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb`)

|      % | Samples | Caller               | Location                                                |
| -----: | ------: | -------------------- | ------------------------------------------------------- |
| 100.0% |   1,462 | `Rack::Runtime#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb` |

##### `Rails::Rack::Logger#call` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb`)

|      % | Samples | Caller                             | Location                                                                    |
| -----: | ------: | ---------------------------------- | --------------------------------------------------------------------------- |
| 100.0% |   1,462 | `Rails::Rack::SilenceRequest#call` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/silence_request.rb` |

##### `Rails::Rack::Logger#call_app` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb`)

|      % | Samples | Caller                     | Location                                                           |
| -----: | ------: | -------------------------- | ------------------------------------------------------------------ |
| 100.0% |   1,461 | `Rails::Rack::Logger#call` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb` |

##### `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb`)

|      % | Samples | Caller                                         | Location                                                                                |
| -----: | ------: | ---------------------------------------------- | --------------------------------------------------------------------------------------- |
| 100.0% |   1,460 | `ActionDispatch::Callbacks#call`               | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/callbacks.rb` |
|      — |       — | `AbstractController::Callbacks#process_action` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`        |
|      — |       — | `ActiveSupport::ExecutionWrapper#complete`     | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/execution_wrapper.rb`  |

##### `ActionDispatch::Callbacks#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/callbacks.rb`)

|      % | Samples | Caller                                 | Location                                                                                       |
| -----: | ------: | -------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 100.0% |   1,460 | `ActionDispatch::DebugExceptions#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/debug_exceptions.rb` |

##### `ActionDispatch::DebugExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/debug_exceptions.rb`)

|      % | Samples | Caller                                | Location                                                                                      |
| -----: | ------: | ------------------------------------- | --------------------------------------------------------------------------------------------- |
| 100.0% |   1,460 | `ActionDispatch::ShowExceptions#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/show_exceptions.rb` |

##### `ActionDispatch::ShowExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/show_exceptions.rb`)

|      % | Samples | Caller                         | Location                                                           |
| -----: | ------: | ------------------------------ | ------------------------------------------------------------------ |
| 100.0% |   1,460 | `Rails::Rack::Logger#call_app` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb` |

##### `Array#each` (`<unknown>`)

|    % | Samples | Caller                                                                              | Location                                                                                |
| ---: | ------: | ----------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 3.4% |       9 | `ActionDispatch::FileHandler#each_precompressed_filepath`                           | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb`    |
|    — |       — | `#<Class:0xffff7824ebb8>#_app_views_statuses_index_html_erb__1809193347984176_3112` | `<unknown>`                                                                             |
|    — |       — | `block in decorate`                                                                 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |
|    — |       — | `Rails::HTML::PermitScrubber#scrub_attributes`                                      | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`         |
|    — |       — | `ActionDispatch::Journey::Router#recognize`                                         | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`       |

##### `block (2 levels) in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`)

|      % | Samples | Caller       | Location    |
| -----: | ------: | ------------ | ----------- |
| 100.0% |     142 | `Array#each` | `<unknown>` |

##### `Kernel#extend [c function]` (`<unknown>`)

|     % | Samples | Caller                         | Location                                                                                |
| ----: | ------: | ------------------------------ | --------------------------------------------------------------------------------------- |
| 99.3% |     140 | `block (2 levels) in decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |
|  0.7% |       1 | `Kernel.require [c function]`  | `<unknown>`                                                                             |

##### `Module#extend_object [c function]` (`<unknown>`)

|      % | Samples | Caller                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |     135 | `Kernel#extend [c function]` | `<unknown>` |

##### `Kernel#require_relative [c function]` (`<unknown>`)

|      % | Samples | Caller                                    | Location                                               |
| -----: | ------: | ----------------------------------------- | ------------------------------------------------------ |
| 100.0% |     101 | `<main>`                                  | `./profile.rb`                                         |
|      — |       — | `Kernel.require [c function]`             | `<unknown>`                                            |
|      — |       — | `Kernel#require [c function]`             | `<unknown>`                                            |
|      — |       — | `Bundler::Source::Rubygems#normalize_uri` | `/usr/local/lib/ruby/3.4.0/bundler/source/rubygems.rb` |

##### `Nokogiri::HTML5::Node#write_to` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`)

|  % | Samples | Caller                          | Location                                                                            |
| -: | ------: | ------------------------------- | ----------------------------------------------------------------------------------- |
|  — |       — | `Nokogiri::XML::Node#serialize` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb` |

##### `Nokogiri::Gumbo.fragment [c function]` (`<unknown>`)

|  % | Samples | Caller                                         | Location                                                                                           |
| -: | ------: | ---------------------------------------------- | -------------------------------------------------------------------------------------------------- |
|  — |       — | `Nokogiri::HTML5::DocumentFragment#initialize` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb` |

##### `Rails::HTML::PermitScrubber#scrub_attribute` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`)

|  % | Samples | Caller                      | Location                                                                        |
| -: | ------: | --------------------------- | ------------------------------------------------------------------------------- |
|  — |       — | `block in scrub_attributes` | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb` |

##### `Class#new [c function]` (`<unknown>`)

|  % | Samples | Caller                                                 | Location                                                                                            |
| -: | ------: | ------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
|  — |       — | `Rails::HTML::Concern::Scrubber::SafeList#scrub`       | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`                     |
|  — |       — | `ActiveSupport::NumberHelper::NumberConverter.convert` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb` |
|  — |       — | `ActionDispatch::Cookies::ChainedCookieJars#encrypted` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb`               |
|  — |       — | `OpenSSL::HMAC.digest`                                 | `/usr/local/lib/ruby/3.4.0/openssl/hmac.rb`                                                         |
|  — |       — | `ActionView::Rendering#view_context`                   | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`                            |

##### `Nokogiri::XML::Node#html_standard_serialize [c function]` (`<unknown>`)

|      % | Samples | Caller                           | Location                                                                              |
| -----: | ------: | -------------------------------- | ------------------------------------------------------------------------------------- |
| 100.0% |      53 | `Nokogiri::HTML5::Node#write_to` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb` |

##### `Nokogiri::HTML4::Document.new [c function]` (`<unknown>`)

|      % | Samples | Caller                                             | Location                                                      |
| -----: | ------: | -------------------------------------------------- | ------------------------------------------------------------- |
| 100.0% |      51 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |

##### `Digest::Base#<< [c function]` (`<unknown>`)

|      % | Samples | Caller                 | Location                                             |
| -----: | ------: | ---------------------- | ---------------------------------------------------- |
| 100.0% |      50 | `block in digest_body` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb` |

##### `block in _app_views_statuses_index_html_erb__1809193347984176_3112` (`<unknown>`)

|  % | Samples | Caller       | Location    |
| -: | ------: | ------------ | ----------- |
|  — |       — | `Array#each` | `<unknown>` |

##### `Kernel#dup [c function]` (`<unknown>`)

|     % | Samples | Caller                                                                | Location                                                                                            |
| ----: | ------: | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 33.3% |      12 | `ActiveSupport::NumberHelper::NumberConverter#default_format_options` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb` |
| 33.3% |      12 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options`    | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb` |
| 16.7% |       6 | `ActionController::UrlFor#url_options`                                | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/url_for.rb`                  |
| 11.1% |       4 | `ActionDispatch::Journey::Format#evaluate`                            | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/visitors.rb`                 |
|  5.6% |       2 | `Rails::HTML::PermitScrubber#tags=`                                   | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`                     |

##### `Kernel.require [c function]` (`<unknown>`)

|  % | Samples | Caller                                | Location                                    |
| -: | ------: | ------------------------------------- | ------------------------------------------- |
|  — |       — | `block (2 levels) in replace_require` | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb` |

##### `Hash#merge [c function]` (`<unknown>`)

|     % | Samples | Caller                                                                                        | Location                                                                                            |
| ----: | ------: | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 67.7% |      21 | `I18n::Backend::Fallbacks#translate`                                                          | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`                                  |
| 19.4% |       6 | `ActiveSupport::NumberHelper::NumberConverter#options`                                        | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb` |
| 12.9% |       4 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`                |

##### `String#gsub! [c function]` (`<unknown>`)

|     % | Samples | Caller                                                          | Location                                                                                                         |
| ----: | ------: | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| 48.3% |      14 | `Loofah::HTML5::Scrub.allowed_uri?`                             | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                                                 |
| 41.4% |      12 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_to_delimited_converter.rb` |
| 10.3% |       3 | `Loofah::HTML5::Scrub.scrub_uri_attribute`                      | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                                                 |

##### `Hash#each [c function]` (`<unknown>`)

|  % | Samples | Caller                                            | Location                                                                                  |
| -: | ------: | ------------------------------------------------- | ----------------------------------------------------------------------------------------- |
|  — |       — | `Nokogiri::XML::Document#decorate`                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`   |
|  — |       — | `ActionDispatch::Cookies::CookieJar#write`        | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb`     |
|  — |       — | `ActiveSupport::Notifications::Fanout#groups_for` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/fanout.rb` |
|  — |       — | `ActionDispatch::Response#initialize`             | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/response.rb`          |
|  — |       — | `Enumerable#map [c function]`                     | `<unknown>`                                                                               |

##### `Hash#transform_keys [c function]` (`<unknown>`)

|      % | Samples | Caller                | Location                                                                                |
| -----: | ------: | --------------------- | --------------------------------------------------------------------------------------- |
| 100.0% |      20 | `Hash#symbolize_keys` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/core_ext/hash/keys.rb` |

##### `String#encode [c function]` (`<unknown>`)

|     % | Samples | Caller                              | Location                                                                              |
| ----: | ------: | ----------------------------------- | ------------------------------------------------------------------------------------- |
| 95.0% |      19 | `Nokogiri::HTML5::Node#write_to`    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb` |
|  5.0% |       1 | `Loofah::HTML5::Scrub.allowed_uri?` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                      |

##### `String#split [c function]` (`<unknown>`)

|     % | Samples | Caller                                                          | Location                                                                                                         |
| ----: | ------: | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| 55.0% |      11 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_to_delimited_converter.rb` |
| 40.0% |       8 | `Loofah::HTML5::Scrub.scrub_uri_attribute`                      | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                                                 |
|  5.0% |       1 | `block (2 levels) in replace_require`                           | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb`                                                                      |

##### `Hash#each_pair [c function]` (`<unknown>`)

|      % | Samples | Caller                                                   | Location                                                                          |
| -----: | ------: | -------------------------------------------------------- | --------------------------------------------------------------------------------- |
| 100.0% |      18 | `ActionView::Helpers::TagHelper::TagBuilder#tag_options` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/tag_helper.rb` |

##### `String.new [c function]` (`<unknown>`)

|     % | Samples | Caller                          | Location                                                                                           |
| ----: | ------: | ------------------------------- | -------------------------------------------------------------------------------------------------- |
| 55.6% |      10 | `String#html_safe`              | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/core_ext/string/output_safety.rb` |
| 44.4% |       8 | `Nokogiri::XML::Node#serialize` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`                |

##### `Hash#except [c function]` (`<unknown>`)

|      % | Samples | Caller               | Location                                               |
| -----: | ------: | -------------------- | ------------------------------------------------------ |
| 100.0% |      17 | `I18n::Utils.except` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/utils.rb` |

##### `Regexp#match? [c function]` (`<unknown>`)

|     % | Samples | Caller                                                       | Location                                                                                   |
| ----: | ------: | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| 52.9% |       9 | `String#blank?`                                              | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/core_ext/object/blank.rb` |
| 35.3% |       6 | `ActionView::Helpers::TagHelper#ensure_valid_html5_tag_name` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/tag_helper.rb`          |
| 11.8% |       2 | `Loofah::HTML5::Scrub.scrub_uri_attribute`                   | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                           |

##### `Integer#times` (`<unknown>`)

|     % | Samples | Caller                                                                                                     | Location                                                                             |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| 66.7% |       8 | `Enumerator#each [c function]`                                                                             | `<unknown>`                                                                          |
| 33.3% |       4 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#parameterize_args` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb` |

##### `#<Class:0xffff7824ebb8>#_app_views_layouts_application_html_erb___4602334727319372973_3936` (`<unknown>`)

|  % | Samples | Caller                            | Location    |
| -: | ------: | --------------------------------- | ----------- |
|  — |       — | `Kernel#public_send [c function]` | `<unknown>` |

##### `Array#map` (`<unknown>`)

|     % | Samples | Caller                                                    | Location                                                                                |
| ----: | ------: | --------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 83.3% |       5 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/asset_tag_helper.rb` |
| 16.7% |       1 | `ActiveSupport::BroadcastLogger#dispatch`                 | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/broadcast_logger.rb`   |

##### `ActionController::Metal#content_type=` (`<unknown>`)

|      % | Samples | Caller                                                   | Location                                                                             |
| -----: | ------: | -------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| 100.0% |       3 | `ActionController::Rendering#_set_rendered_content_type` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb` |

##### `Kernel#tap` (`<unknown>`)

|     % | Samples | Caller                          | Location                                                                                |
| ----: | ------: | ------------------------------- | --------------------------------------------------------------------------------------- |
| 66.7% |       2 | `ActionDispatch::SSL#call`      | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb`       |
| 33.3% |       1 | `Nokogiri::VersionInfo#to_hash` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/version/info.rb` |
|     — |       — | `block in to_hash`              | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/version/info.rb` |

##### `ActionController::Base::HelperMethods#protect_against_forgery?` (`<unknown>`)

|      % | Samples | Caller                                           | Location                                                                           |
| -----: | ------: | ------------------------------------------------ | ---------------------------------------------------------------------------------- |
| 100.0% |       3 | `ActionView::Helpers::CsrfHelper#csrf_meta_tags` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/csrf_helper.rb` |

##### `ActionView::ViewPaths#formats=` (`<unknown>`)

|      % | Samples | Caller                                       | Location                                                                             |
| -----: | ------: | -------------------------------------------- | ------------------------------------------------------------------------------------ |
| 100.0% |       2 | `ActionController::Rendering#process_action` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb` |

##### `ActionController::Base#allow_forgery_protection` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                                                                                              |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 100.0% |       2 | `ActionController::RequestForgeryProtection#protect_against_forgery?` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/request_forgery_protection.rb` |

##### `ActionView::Helpers::ControllerHelper#response` (`<unknown>`)

|      % | Samples | Caller                                                          | Location                                                                                |
| -----: | ------: | --------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 100.0% |       2 | `ActionView::Helpers::AssetTagHelper#send_preload_links_header` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/asset_tag_helper.rb` |

##### `ActiveSupport::NumberHelper::NumberConverter#namespace` (`<unknown>`)

|     % | Samples | Caller                                                                | Location                                                                                            |
| ----: | ------: | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 50.0% |       1 | `ActiveSupport::NumberHelper::NumberConverter#default_format_options` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb` |
| 50.0% |       1 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options`    | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb` |

##### `<compiled>` (`<unknown>`)

|  % | Samples | Caller                                   | Location    |
| -: | ------: | ---------------------------------------- | ----------- |
|  — |       — | `BasicObject#instance_eval [c function]` | `<unknown>` |
|  — |       — | `Kernel#eval [c function]`               | `<unknown>` |

##### `Time#initialize` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |       1 | `Class#new [c function]` | `<unknown>` |

##### `ActionController::Base#_renderers` (`<unknown>`)

|      % | Samples | Caller                                                      | Location                                                                             |
| -----: | ------: | ----------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| 100.0% |       1 | `ActionController::Renderers#_render_to_body_with_renderer` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/renderers.rb` |

##### `ActionController::Metal#media_type` (`<unknown>`)

|      % | Samples | Caller                                                                    | Location                                                                                              |
| -----: | ------: | ------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `ActionController::RequestForgeryProtection#non_xhr_javascript_response?` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/request_forgery_protection.rb` |

##### `ActionController::Metal#session` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                                                                                              |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `ActionController::RequestForgeryProtection#protect_against_forgery?` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/request_forgery_protection.rb` |

##### `ActionController::Base.default_static_extension` (`<unknown>`)

|      % | Samples | Caller                                                | Location                                                                             |
| -----: | ------: | ----------------------------------------------------- | ------------------------------------------------------------------------------------ |
| 100.0% |       1 | `ActionDispatch::FileHandler#each_candidate_filepath` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb` |

##### `ActionController::Base#default_url_options` (`<unknown>`)

|      % | Samples | Caller                                                        | Location                                                                           |
| -----: | ------: | ------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 100.0% |       1 | `ActionDispatch::Routing::UrlFor#optimize_routes_generation?` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/url_for.rb` |

##### `Kernel#Float` (`<unknown>`)

|      % | Samples | Caller                                          | Location                                                                             |
| -----: | ------: | ----------------------------------------------- | ------------------------------------------------------------------------------------ |
| 100.0% |       1 | `ActionView::Helpers::NumberHelper#parse_float` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/number_helper.rb` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise.

##### `<main>` (`./profile.rb`)

|     % | Samples | Callee                                 | Location                                                      |
| ----: | ------: | -------------------------------------- | ------------------------------------------------------------- |
| 93.3% |   1,476 | `Rails::Engine#call`                   | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/engine.rb` |
|  6.4% |     101 | `Kernel#require_relative [c function]` | `<unknown>`                                                   |
|  0.3% |       4 | `Rack::BodyProxy#close`                | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb`    |

##### `Rails::Engine#call` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/engine.rb`)

|      % | Samples | Callee                           | Location                                                                                 |
| -----: | ------: | -------------------------------- | ---------------------------------------------------------------------------------------- |
| 100.0% |   1,476 | `ActionDispatch::AssumeSSL#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/assume_ssl.rb` |

##### `ActionDispatch::AssumeSSL#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/assume_ssl.rb`)

|      % | Samples | Callee                     | Location                                                                          |
| -----: | ------: | -------------------------- | --------------------------------------------------------------------------------- |
| 100.0% |   1,476 | `ActionDispatch::SSL#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb` |

##### `ActionDispatch::SSL#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb`)

|     % | Samples | Callee                | Location                                                 |
| ----: | ------: | --------------------- | -------------------------------------------------------- |
| 99.9% |   1,474 | `Rack::Sendfile#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb` |
|  0.1% |       2 | `Kernel#tap`          | `<unknown>`                                              |

##### `Rack::Sendfile#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb`)

|      % | Samples | Callee                        | Location                                                                             |
| -----: | ------: | ----------------------------- | ------------------------------------------------------------------------------------ |
| 100.0% |   1,474 | `ActionDispatch::Static#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb` |

##### `ActionDispatch::Static#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb`)

|     % | Samples | Callee                                | Location                                                                               |
| ----: | ------: | ------------------------------------- | -------------------------------------------------------------------------------------- |
| 99.2% |   1,462 | `ActionDispatch::Executor#call`       | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/executor.rb` |
|  0.8% |      12 | `ActionDispatch::FileHandler#attempt` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb`   |

##### `ActionDispatch::Executor#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/executor.rb`)

|      % | Samples | Callee               | Location                                                |
| -----: | ------: | -------------------- | ------------------------------------------------------- |
| 100.0% |   1,462 | `Rack::Runtime#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb` |

##### `Rack::Runtime#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb`)

|      % | Samples | Callee                      | Location                                                        |
| -----: | ------: | --------------------------- | --------------------------------------------------------------- |
| 100.0% |   1,462 | `Rack::MethodOverride#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb` |

##### `ActionDispatch::RemoteIp#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/remote_ip.rb`)

|      % | Samples | Callee                             | Location                                                                    |
| -----: | ------: | ---------------------------------- | --------------------------------------------------------------------------- |
| 100.0% |   1,462 | `Rails::Rack::SilenceRequest#call` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/silence_request.rb` |

##### `Rails::Rack::SilenceRequest#call` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/silence_request.rb`)

|      % | Samples | Callee                     | Location                                                           |
| -----: | ------: | -------------------------- | ------------------------------------------------------------------ |
| 100.0% |   1,462 | `Rails::Rack::Logger#call` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb` |

##### `ActionDispatch::RequestId#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb`)

|      % | Samples | Callee                          | Location                                                                                |
| -----: | ------: | ------------------------------- | --------------------------------------------------------------------------------------- |
| 100.0% |   1,462 | `ActionDispatch::RemoteIp#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/remote_ip.rb` |

##### `Rack::MethodOverride#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb`)

|      % | Samples | Callee                           | Location                                                                                 |
| -----: | ------: | -------------------------------- | ---------------------------------------------------------------------------------------- |
| 100.0% |   1,462 | `ActionDispatch::RequestId#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb` |

##### `Rails::Rack::Logger#call` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb`)

|     % | Samples | Callee                         | Location                                                           |
| ----: | ------: | ------------------------------ | ------------------------------------------------------------------ |
| 99.9% |   1,461 | `Rails::Rack::Logger#call_app` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb` |

##### `Rails::Rack::Logger#call_app` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb`)

|     % | Samples | Callee                                | Location                                                                                      |
| ----: | ------: | ------------------------------------- | --------------------------------------------------------------------------------------------- |
| 99.9% |   1,460 | `ActionDispatch::ShowExceptions#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/show_exceptions.rb` |
|  0.1% |       1 | `ActiveSupport::BroadcastLogger#info` | `<unknown>`                                                                                   |

##### `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb`)

|    % | Samples | Callee                                                     | Location                                                                                |
| ---: | ------: | ---------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 0.1% |       1 | `ActionDispatch::Callbacks#__callbacks`                    | `<unknown>`                                                                             |
|    — |       — | `block in process_action`                                  | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`        |
|    — |       — | `block in call`                                            | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/callbacks.rb` |
|    — |       — | `ActiveSupport::Callbacks::CallbackSequence#invoke_before` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb`          |
|    — |       — | `ActiveSupport::Callbacks::CallbackSequence#invoke_after`  | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb`          |

##### `ActionDispatch::Callbacks#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/callbacks.rb`)

|      % | Samples | Callee                                   | Location                                                                       |
| -----: | ------: | ---------------------------------------- | ------------------------------------------------------------------------------ |
| 100.0% |   1,460 | `ActiveSupport::Callbacks#run_callbacks` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb` |

##### `ActionDispatch::DebugExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/debug_exceptions.rb`)

|      % | Samples | Callee                           | Location                                                                                |
| -----: | ------: | -------------------------------- | --------------------------------------------------------------------------------------- |
| 100.0% |   1,460 | `ActionDispatch::Callbacks#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/callbacks.rb` |

##### `ActionDispatch::ShowExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/show_exceptions.rb`)

|      % | Samples | Callee                                 | Location                                                                                       |
| -----: | ------: | -------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 100.0% |   1,460 | `ActionDispatch::DebugExceptions#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/debug_exceptions.rb` |

##### `Array#each` (`<unknown>`)

|     % | Samples | Callee                                       | Location                                                                                |
| ----: | ------: | -------------------------------------------- | --------------------------------------------------------------------------------------- |
| 53.2% |     142 | `block (2 levels) in decorate`               | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |
| 18.7% |      50 | `block in digest_body`                       | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb`                                    |
| 11.2% |      30 | `block in force_correct_attribute_escaping!` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                        |
|  3.4% |       9 | `block in each_precompressed_filepath`       | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb`    |
|  1.5% |       4 | `block in lookup`                            | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/simple.rb`                         |

##### `block (2 levels) in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`)

|     % | Samples | Callee                       | Location    |
| ----: | ------: | ---------------------------- | ----------- |
| 98.6% |     140 | `Kernel#extend [c function]` | `<unknown>` |

##### `Kernel#extend [c function]` (`<unknown>`)

|     % | Samples | Callee                              | Location    |
| ----: | ------: | ----------------------------------- | ----------- |
| 95.7% |     135 | `Module#extend_object [c function]` | `<unknown>` |

##### `Kernel#require_relative [c function]` (`<unknown>`)

|    % | Samples | Callee                                                | Location                                                                                |
| ---: | ------: | ----------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 2.0% |       2 | `OpenSSL::X509::Store#set_default_paths [c function]` | `<unknown>`                                                                             |
| 1.0% |       1 | `Nokogiri::VersionInfo#to_hash`                       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/version/info.rb` |
|    — |       — | `block (2 levels) in replace_require`                 | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb`                                             |
|    — |       — | `Kernel#require`                                      | `<unknown>`                                                                             |
|    — |       — | `Array#each [c function]`                             | `<unknown>`                                                                             |

##### `Nokogiri::HTML5::Node#write_to` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`)

|     % | Samples | Callee                                                     | Location    |
| ----: | ------: | ---------------------------------------------------------- | ----------- |
| 53.5% |      53 | `Nokogiri::XML::Node#html_standard_serialize [c function]` | `<unknown>` |
| 19.2% |      19 | `String#encode [c function]`                               | `<unknown>` |
|  5.1% |       5 | `Kernel#lambda [c function]`                               | `<unknown>` |
|  3.0% |       3 | `IO::generic_writable#<< [c function]`                     | `<unknown>` |
|  1.0% |       1 | `String#* [c function]`                                    | `<unknown>` |

##### `Nokogiri::Gumbo.fragment [c function]` (`<unknown>`)

|  % | Samples | Callee                                             | Location    |
| -: | ------: | -------------------------------------------------- | ----------- |
|  — |       — | `Nokogiri::XML::Node#internal_subset [c function]` | `<unknown>` |

##### `Rails::HTML::PermitScrubber#scrub_attribute` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`)

|     % | Samples | Callee                                                   | Location                                                         |
| ----: | ------: | -------------------------------------------------------- | ---------------------------------------------------------------- |
| 91.1% |      51 | `Loofah::HTML5::Scrub.scrub_attribute_value`             | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb` |
|  5.4% |       3 | `Loofah::HTML5::Scrub.prefixed_attribute_name`           | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb` |
|     — |       — | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb` |
|     — |       — | `Array#each`                                             | `<unknown>`                                                      |

##### `Class#new [c function]` (`<unknown>`)

|     % | Samples | Callee                                                    | Location                                                                                            |
| ----: | ------: | --------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 15.1% |       8 | `ActiveSupport::NumberHelper::NumberConverter#initialize` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb` |
|  9.4% |       5 | `OpenSSL::HMAC#initialize [c function]`                   | `<unknown>`                                                                                         |
|  7.5% |       4 | `Rails::HTML::PermitScrubber#initialize`                  | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`                     |
|  7.5% |       4 | `TZInfo::DataSources::ZoneinfoDataSource#initialize`      | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_data_source.rb`               |
|  3.8% |       2 | `Nokogiri::XML::Node::SaveOptions#initialize`             | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node/save_options.rb`    |

##### `Nokogiri::HTML4::Document.new [c function]` (`<unknown>`)

|     % | Samples | Callee                                 | Location                                                      |
| ----: | ------: | -------------------------------------- | ------------------------------------------------------------- |
| 41.2% |      21 | `Loofah::DocumentDecorator#initialize` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |

##### `block in _app_views_statuses_index_html_erb__1809193347984176_3112` (`<unknown>`)

|     % | Samples | Callee                                                    | Location                                                                                   |
| ----: | ------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 46.0% |      23 | `ActionView::OutputBuffer#<<`                             | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/buffers.rb`                     |
|  6.0% |       3 | `Hash#dig [c function]`                                   | `<unknown>`                                                                                |
|  2.0% |       1 | `Array#present?`                                          | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/core_ext/object/blank.rb` |
|     — |       — | `ActionView::Helpers::SanitizeHelper#sanitize`            | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/sanitize_helper.rb`     |
|     — |       — | `ActionView::Helpers::NumberHelper#number_with_delimiter` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/number_helper.rb`       |

##### `Kernel#dup [c function]` (`<unknown>`)

|     % | Samples | Callee                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 27.8% |      10 | `Kernel#initialize_dup [c function]` | `<unknown>` |

##### `Kernel.require [c function]` (`<unknown>`)

|    % | Samples | Callee                                 | Location                                                                |
| ---: | ------: | -------------------------------------- | ----------------------------------------------------------------------- |
| 2.8% |       1 | `Kernel#extend [c function]`           | `<unknown>`                                                             |
|    — |       — | `block (2 levels) in replace_require`  | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb`                             |
|    — |       — | `Kernel#require`                       | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/core_ext/kernel.rb` |
|    — |       — | `Kernel#require_relative [c function]` | `<unknown>`                                                             |
|    — |       — | `Array#each [c function]`              | `<unknown>`                                                             |

##### `Hash#each [c function]` (`<unknown>`)

|     % | Samples | Callee                    | Location                                                                                  |
| ----: | ------: | ------------------------- | ----------------------------------------------------------------------------------------- |
| 13.6% |       3 | `block in write`          | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb`     |
|  9.1% |       2 | `block in groups_for`     | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/fanout.rb` |
|  4.5% |       1 | `block in initialize`     | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/response.rb`          |
|  4.5% |       1 | `block in <module:Utils>` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/utils.rb`                                     |
|     — |       — | `block in decorate`       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`   |

##### `Hash#each_pair [c function]` (`<unknown>`)

|     % | Samples | Callee                 | Location                                                                          |
| ----: | ------: | ---------------------- | --------------------------------------------------------------------------------- |
| 77.8% |      14 | `block in tag_options` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/tag_helper.rb` |

##### `String.new [c function]` (`<unknown>`)

|     % | Samples | Callee                                 | Location                                                                                           |
| ----: | ------: | -------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 27.8% |       5 | `ActiveSupport::SafeBuffer#initialize` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/core_ext/string/output_safety.rb` |

##### `Integer#times` (`<unknown>`)

|     % | Samples | Callee                       | Location                                                                             |
| ----: | ------: | ---------------------------- | ------------------------------------------------------------------------------------ |
| 66.7% |       8 | `block in parse`             | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb`     |
| 25.0% |       3 | `block in parameterize_args` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb` |

##### `#<Class:0xffff7824ebb8>#_app_views_layouts_application_html_erb___4602334727319372973_3936` (`<unknown>`)

|     % | Samples | Callee                                                    | Location                                                                                |
| ----: | ------: | --------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 83.3% |       5 | `ActionView::OutputBuffer#<<`                             | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/buffers.rb`                  |
| 16.7% |       1 | `ActionView::Helpers::CaptureHelper#content_for`          | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/capture_helper.rb`   |
|     — |       — | `ActionView::Helpers::CsrfHelper#csrf_meta_tags`          | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/csrf_helper.rb`      |
|     — |       — | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/asset_tag_helper.rb` |

##### `Array#map` (`<unknown>`)

|     % | Samples | Callee                         | Location                                                                                |
| ----: | ------: | ------------------------------ | --------------------------------------------------------------------------------------- |
| 66.7% |       4 | `block in stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/asset_tag_helper.rb` |
| 16.7% |       1 | `block in dispatch`            | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/broadcast_logger.rb`   |

##### `ActionController::Metal#content_type=` (`<unknown>`)

|      % | Samples | Callee                                   | Location                                                                         |
| -----: | ------: | ---------------------------------------- | -------------------------------------------------------------------------------- |
| 100.0% |       3 | `ActionDispatch::Response#content_type=` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/response.rb` |

##### `Kernel#tap` (`<unknown>`)

|     % | Samples | Callee                        | Location                                                                                |
| ----: | ------: | ----------------------------- | --------------------------------------------------------------------------------------- |
| 66.7% |       2 | `block in call`               | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb`       |
| 33.3% |       1 | `block (2 levels) in to_hash` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/version/info.rb` |
|     — |       — | `block in to_hash`            | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/version/info.rb` |

##### `ActionController::Base::HelperMethods#protect_against_forgery?` (`<unknown>`)

|      % | Samples | Callee                                                                | Location                                                                                              |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 100.0% |       3 | `ActionController::RequestForgeryProtection#protect_against_forgery?` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/request_forgery_protection.rb` |

##### `ActionView::ViewPaths#formats=` (`<unknown>`)

|      % | Samples | Callee                               | Location                                                                      |
| -----: | ------: | ------------------------------------ | ----------------------------------------------------------------------------- |
| 100.0% |       2 | `ActionView::LookupContext#formats=` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/lookup_context.rb` |

##### `ActionController::Base#allow_forgery_protection` (`<unknown>`)

|      % | Samples | Callee                                         | Location                                                                             |
| -----: | ------: | ---------------------------------------------- | ------------------------------------------------------------------------------------ |
| 100.0% |       2 | `ActiveSupport::OrderedOptions#method_missing` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/ordered_options.rb` |

##### `<compiled>` (`<unknown>`)

|  % | Samples | Callee                | Location                                   |
| -: | ------: | --------------------- | ------------------------------------------ |
|  — |       — | `Bundler::Dsl#gem`    | `/usr/local/lib/ruby/3.4.0/bundler/dsl.rb` |
|  — |       — | `Bundler::Dsl#source` | `/usr/local/lib/ruby/3.4.0/bundler/dsl.rb` |

##### `ActionController::Base#_renderers` (`<unknown>`)

|      % | Samples | Callee                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |       1 | `ActionController::Base._renderers` | `<unknown>` |

##### `ActionController::Metal#media_type` (`<unknown>`)

|      % | Samples | Callee                                | Location                                                                         |
| -----: | ------: | ------------------------------------- | -------------------------------------------------------------------------------- |
| 100.0% |       1 | `ActionDispatch::Response#media_type` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/response.rb` |

##### `ActionController::Base.default_static_extension` (`<unknown>`)

|      % | Samples | Callee                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |       1 | `AbstractController::Base.config` | `<unknown>` |
