# Sampling profile

Collected 1,663 samples.

| Category         |     % | Samples |
| ---------------- | ----: | ------: |
| Native           | 58.3% |     969 |
| Third-party      | 36.7% |     610 |
| Unknown          |  4.3% |      72 |
| Standard library |  0.7% |      12 |

Paths starting with `./` or `../` are relative to `/src/app/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
└── 1,662 samples (99.9%) <main> at ./profile.rb
    ├── … 1,469 samples (88.3%) ActionDispatch::Static#call at /usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb
    │   ├── … 1,455 samples (87.5%) Rails::Rack::Logger#call_app at /usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb
    │   │   └── … 1,451 samples (87.3%) ActiveSupport::Callbacks#run_callbacks at /usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb
    │   │       ├── … 1,337 samples (80.4%) ActionView::Rendering#_render_template at /usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb
    │   │       │   └── … 1,326 samples (79.7%) ActionView::TemplateRenderer#render_with_layout at /usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb
    │   │       │       └── … 1,315 samples (79.1%) ActionView::Base#_run at /usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb
    │   │       │           └── 1,314 samples (79.0%) Kernel#public_send [c function]
    │   │       │               ├── 1,031 samples (62.0%) #<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128
    │   │       │               │   └── 1,028 samples (61.8%, self 0.5%, self 1.1% globally) Array#each
    │   │       │               │       ├── 800 samples (48.1%, self 2.0%) block in _app_views_statuses_index_html_erb___4544376073180091116_3128
    │   │       │               │       │   ├── 693 samples (41.7%) ActionView::Helpers::SanitizeHelper#sanitize at /usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb
    │   │       │               │       │   │   └── 687 samples (41.3%) Rails::HTML::Concern::ComposedSanitize#sanitize at /usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb
    │   │       │               │       │   │       ├── 237 samples (14.3%) Rails::HTML::Concern::Serializer::UTF8Encode#serialize
    │   │       │               │       │   │       │   └── 235 samples (14.1%, self 0.7%) Rails::HTML::Sanitizer#properly_encode
    │   │       │               │       │   │       │       └── 218 samples (13.1%) Nokogiri::XML::DocumentFragment#to_html at /usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb
    │   │       │               │       │   │       │           ├── 200 samples (12.0%) Nokogiri::XML::NodeSet#to_html at /usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb
    │   │       │               │       │   │       │           │   └── 190 samples (11.4%, self 0.6%) Enumerable#map [c function]
    │   │       │               │       │   │       │           │       └── 180 samples (10.8%, self 1.2% globally) Nokogiri::XML::NodeSet#each at /usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb
    │   │       │               │       │   │       │           │           └── … 167 samples (10.0%, self 4.2% globally) (unknown) [c function]
    │   │       │               │       │   │       │           │               └── 166 samples (10.0%) block in to_html at /usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb …
    │   │       │               │       │   │       │           └── 14 samples (0.8%, self 1.6% globally) Nokogiri::XML::Node#children [c function]
    │   │       │               │       │   │       ├── 234 samples (14.1%) Rails::HTML::Concern::Scrubber::SafeList#scrub …
    │   │       │               │       │   │       └── … 216 samples (13.0%) Loofah::HtmlFragmentBehavior::ClassMethods#parse at /usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb
    │   │       │               │       │   │           ├── 144 samples (8.7%) Nokogiri::XML::DocumentFragment.new at /usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb
    │   │       │               │       │   │           │   ├── 122 samples (7.3%, self 1.0%) Nokogiri::HTML5::DocumentFragment#initialize at /usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb
    │   │       │               │       │   │           │   │   └── 98 samples (5.9%, self 4.9%) Nokogiri::Gumbo.fragment [c function]
    │   │       │               │       │   │           │   │       └── 17 samples (1.0%, self 0.5%) Nokogiri::XML::Node#internal_subset [c function]
    │   │       │               │       │   │           │   └── 16 samples (1.0%) Nokogiri::XML::DocumentFragment.native_new [c function] …
    │   │       │               │       │   │           └── 65 samples (3.9%, self 2.9%) Nokogiri::HTML4::Document.new [c function]
    │   │       │               │       │   │               └── 17 samples (1.0%) Loofah::DocumentDecorator#initialize at /usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb …
    │   │       │               │       │   └── 73 samples (4.4%) 6 more callees, led by (1.7%) ActionView::Helpers::UrlHelper#link_to at /usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb
    │   │       │               │       ├── … 64 samples (3.8%) Module#extend_object [c function]
    │   │       │               │       ├── … 19 samples (1.1%) ActionDispatch::Journey::Router::Utils::UriEncoder#escape_segment at /usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb
    │   │       │               │       │   └── 14 samples (0.8%, self 0.6%, self 1.6% globally) String#gsub [c function]
    │   │       │               │       └── 120 samples (7.2%) 4 more callees, led by (4.8%) block in scrub_attributes at /usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb
    │   │       │               └── 280 samples (16.8%) 2 more callees, led by (14.7%) ActiveSupport::NumberHelper#number_to_delimited at /usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper.rb
    │   │       └── 105 samples (6.3%) 2 more callees, led by (5.5%) block in call at /usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb
    │   └── 9 samples (0.5%) ActionDispatch::FileHandler#attempt …
    └── 187 samples (11.2%) 2 more callees, led by (10.8%) Kernel#require_relative [c function]
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|    % | Samples | Function                                                                 | Location                                                                                                       |
| ---: | ------: | ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| 4.9% |      81 | `Nokogiri::Gumbo.fragment [c function]`                                  | `<unknown>`                                                                                                    |
| 4.2% |      70 | `(unknown) [c function]`                                                 | `<unknown>`                                                                                                    |
| 4.0% |      67 | `Nokogiri::XML::Node#html_standard_serialize [c function]`               | `<unknown>`                                                                                                    |
| 3.8% |      64 | `Module#extend_object [c function]`                                      | `<unknown>`                                                                                                    |
| 2.9% |      48 | `Nokogiri::HTML4::Document.new [c function]`                             | `<unknown>`                                                                                                    |
| 2.6% |      44 | `Digest::Base#<< [c function]`                                           | `<unknown>`                                                                                                    |
| 2.6% |      43 | `Kernel.require [c function]`                                            | `<unknown>`                                                                                                    |
| 2.2% |      37 | `block in decorate`                                                      | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`                        |
| 2.0% |      34 | `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` | `<unknown>`                                                                                                    |
| 1.6% |      27 | `String#split [c function]`                                              | `<unknown>`                                                                                                    |
| 1.6% |      26 | `Nokogiri::XML::Node#children [c function]`                              | `<unknown>`                                                                                                    |
| 1.6% |      26 | `String#gsub [c function]`                                               | `<unknown>`                                                                                                    |
| 1.5% |      25 | `Nokogiri::HTML5::Node#write_to`                                         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`                          |
| 1.4% |      24 | `Class#new [c function]`                                                 | `<unknown>`                                                                                                    |
| 1.2% |      20 | `Nokogiri::XML::NodeSet#each`                                            | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`                        |
| 1.1% |      19 | `Loofah::Scrubber#traverse_conditionally_bottom_up`                      | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`                                                  |
| 1.1% |      19 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`          | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |
| 1.1% |      18 | `Array#each`                                                             | `<unknown>`                                                                                                    |
| 1.1% |      18 | `Loofah::ScrubBehavior::Node#scrub!`                                     | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |
| 1.1% |      18 | `String#encode [c function]`                                             | `<unknown>`                                                                                                    |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|    % | Samples | Function                                                   | Location    |
| ---: | ------: | ---------------------------------------------------------- | ----------- |
| 4.9% |      81 | `Nokogiri::Gumbo.fragment [c function]`                    | `<unknown>` |
| 4.2% |      70 | `(unknown) [c function]`                                   | `<unknown>` |
| 4.0% |      67 | `Nokogiri::XML::Node#html_standard_serialize [c function]` | `<unknown>` |
| 3.8% |      64 | `Module#extend_object [c function]`                        | `<unknown>` |
| 2.9% |      48 | `Nokogiri::HTML4::Document.new [c function]`               | `<unknown>` |
| 2.6% |      44 | `Digest::Base#<< [c function]`                             | `<unknown>` |
| 2.6% |      43 | `Kernel.require [c function]`                              | `<unknown>` |
| 1.6% |      27 | `String#split [c function]`                                | `<unknown>` |
| 1.6% |      26 | `Nokogiri::XML::Node#children [c function]`                | `<unknown>` |
| 1.6% |      26 | `String#gsub [c function]`                                 | `<unknown>` |
| 1.4% |      24 | `Class#new [c function]`                                   | `<unknown>` |
| 1.1% |      18 | `String#encode [c function]`                               | `<unknown>` |
| 1.0% |      16 | `Array#join [c function]`                                  | `<unknown>` |
| 1.0% |      16 | `Regexp#match? [c function]`                               | `<unknown>` |
| 1.0% |      16 | `Nokogiri::XML::Node#node_name [c function]`               | `<unknown>` |
| 0.9% |      15 | `String.new [c function]`                                  | `<unknown>` |
| 0.9% |      15 | `Kernel#lambda [c function]`                               | `<unknown>` |
| 0.8% |      14 | `Nokogiri::XML::Node#attribute_nodes [c function]`         | `<unknown>` |
| 0.8% |      14 | `IO#read [c function]`                                     | `<unknown>` |
| 0.8% |      14 | `String#gsub! [c function]`                                | `<unknown>` |

##### Third-party

|    % | Samples | Function                                                           | Location                                                                                                       |
| ---: | ------: | ------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| 2.2% |      37 | `block in decorate`                                                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`                        |
| 1.5% |      25 | `Nokogiri::HTML5::Node#write_to`                                   | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`                          |
| 1.2% |      20 | `Nokogiri::XML::NodeSet#each`                                      | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`                        |
| 1.1% |      19 | `Loofah::Scrubber#traverse_conditionally_bottom_up`                | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`                                                  |
| 1.1% |      19 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`    | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |
| 1.1% |      18 | `Loofah::ScrubBehavior::Node#scrub!`                               | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |
| 1.0% |      16 | `Nokogiri::HTML5::DocumentFragment#initialize`                     | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb`             |
| 0.9% |      15 | `block (2 levels) in translate`                                    | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`                                             |
| 0.8% |      13 | `block in each`                                                    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`                        |
| 0.8% |      13 | `Rails::HTML::PermitScrubber#skip_node?`                           | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`                                |
| 0.7% |      11 | `Rails::HTML::Sanitizer#properly_encode`                           | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`                                |
| 0.6% |      10 | `Nokogiri::XML::Node#cdata?`                                       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`                            |
| 0.5% |       9 | `Rails::HTML::Concern::Scrubber::SafeList#scrub`                   | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`                                |
| 0.5% |       8 | `block in scrub!`                                                  | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |
| 0.5% |       8 | `block in force_correct_attribute_escaping!`                       | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                                               |
| 0.5% |       8 | `ActionView::OutputBuffer#<<`                                      | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`                                           |
| 0.5% |       8 | `Nokogiri::XML::Document#decorators`                               | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`                        |
| 0.5% |       8 | `Loofah::ScrubBehavior.resolve_scrubber`                           | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |
| 0.4% |       7 | `Nokogiri::XML::Node#serialize`                                    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`                            |
| 0.4% |       7 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`              |

##### Unknown

|    % | Samples | Function                                                                                | Location    |
| ---: | ------: | --------------------------------------------------------------------------------------- | ----------- |
| 2.0% |      34 | `block in _app_views_statuses_index_html_erb___4544376073180091116_3128`                | `<unknown>` |
| 1.1% |      18 | `Array#each`                                                                            | `<unknown>` |
| 0.2% |       3 | `block (2 levels) in _app_views_statuses_index_html_erb___4544376073180091116_3128`     | `<unknown>` |
| 0.1% |       2 | `IO#readline`                                                                           | `<unknown>` |
| 0.1% |       2 | `Time#initialize`                                                                       | `<unknown>` |
| 0.1% |       1 | `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` | `<unknown>` |
| 0.1% |       1 | `Dir.glob`                                                                              | `<unknown>` |
| 0.1% |       1 | `ActionController::Base#csrf_token_storage_strategy`                                    | `<unknown>` |
| 0.1% |       1 | `Array#map`                                                                             | `<unknown>` |
| 0.1% |       1 | `ActiveSupport::TaggedLogging#pop_tags`                                                 | `<unknown>` |
| 0.1% |       1 | `ActiveSupport::NumberHelper::NumberConverter.namespace`                                | `<unknown>` |
| 0.1% |       1 | `Integer#times`                                                                         | `<unknown>` |
| 0.1% |       1 | `Kernel#tap`                                                                            | `<unknown>` |
| 0.1% |       1 | `ActionController::Base.logger`                                                         | `<unknown>` |
| 0.1% |       1 | `String#unpack`                                                                         | `<unknown>` |
| 0.1% |       1 | `ActiveSupport::NumberHelper::NumberConverter#validate_float?`                          | `<unknown>` |
| 0.1% |       1 | `ActionController::Base#allow_forgery_protection`                                       | `<unknown>` |
| 0.1% |       1 | `Kernel#Float`                                                                          | `<unknown>` |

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

##### `Nokogiri::HTML5::Node#write_to` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`)

|      % | Samples | Location                                                                                 |
| -----: | ------: | ---------------------------------------------------------------------------------------- |
| 100.0% |      25 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:68` |

##### `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`)

|      % | Samples | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------------- |
| 100.0% |      20 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:240` |

##### `Loofah::Scrubber#traverse_conditionally_bottom_up` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`)

|      % | Samples | Location                                                          |
| -----: | ------: | ----------------------------------------------------------------- |
| 100.0% |      19 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb:138` |

##### `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb`)

|      % | Samples | Location                                                                                                          |
| -----: | ------: | ----------------------------------------------------------------------------------------------------------------- |
| 100.0% |      19 | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb:37` |

##### `Array#each` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |      18 | 231      |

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
| 100.0% |      13 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:238` |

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

##### `block in scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

|      % | Samples | Location                                                         |
| -----: | ------: | ---------------------------------------------------------------- |
| 100.0% |       8 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:53` |

##### `block in force_correct_attribute_escaping!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`)

|      % | Samples | Location                                                             |
| -----: | ------: | -------------------------------------------------------------------- |
| 100.0% |       8 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:317` |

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

##### `Nokogiri::XML::Node#serialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`)

|      % | Samples | Location                                                                                 |
| -----: | ------: | ---------------------------------------------------------------------------------------- |
| 100.0% |       7 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1435` |

##### `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`)

|      % | Samples | Location                                                                                              |
| -----: | ------: | ----------------------------------------------------------------------------------------------------- |
| 100.0% |       7 | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb:167` |

##### `block (2 levels) in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       3 | 19       |

##### `IO#readline` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       2 | 135      |

##### `Time#initialize` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       2 | 453      |

##### `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 33       |

##### `Dir.glob` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 413      |

##### `ActionController::Base#csrf_token_storage_strategy` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 106      |

##### `Array#map` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 251      |

##### `ActiveSupport::TaggedLogging#pop_tags` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 139      |

##### `ActiveSupport::NumberHelper::NumberConverter.namespace` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 14       |

##### `Integer#times` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 261      |

##### `Kernel#tap` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 93       |

##### `ActionController::Base.logger` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 12       |

##### `String#unpack` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 26       |

##### `ActiveSupport::NumberHelper::NumberConverter#validate_float?` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 17       |

##### `ActionController::Base#allow_forgery_protection` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 86       |

##### `Kernel#Float` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 199      |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `Nokogiri::Gumbo.fragment [c function]` (`<unknown>`)

|      % | Samples | Caller                                         | Location                                                                                           |
| -----: | ------: | ---------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% |      81 | `Nokogiri::HTML5::DocumentFragment#initialize` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb` |

##### `(unknown) [c function]` (`<unknown>`)

|     % | Samples | Caller                                 | Location                                                                                |
| ----: | ------: | -------------------------------------- | --------------------------------------------------------------------------------------- |
| 52.9% |      37 | `Kernel.require [c function]`          | `<unknown>`                                                                             |
| 21.4% |      15 | `Kernel#require_relative [c function]` | `<unknown>`                                                                             |
| 18.6% |      13 | `Array#each`                           | `<unknown>`                                                                             |
|  5.7% |       4 | `Kernel#require [c function]`          | `<unknown>`                                                                             |
|  1.4% |       1 | `block in each`                        | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |

##### `Nokogiri::XML::Node#html_standard_serialize [c function]` (`<unknown>`)

|      % | Samples | Caller                           | Location                                                                              |
| -----: | ------: | -------------------------------- | ------------------------------------------------------------------------------------- |
| 100.0% |      67 | `Nokogiri::HTML5::Node#write_to` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb` |

##### `Module#extend_object [c function]` (`<unknown>`)

|      % | Samples | Caller                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |      64 | `Kernel#extend [c function]` | `<unknown>` |

##### `Nokogiri::HTML4::Document.new [c function]` (`<unknown>`)

|      % | Samples | Caller                                             | Location                                                      |
| -----: | ------: | -------------------------------------------------- | ------------------------------------------------------------- |
| 100.0% |      48 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |

##### `Digest::Base#<< [c function]` (`<unknown>`)

|      % | Samples | Caller                 | Location                                             |
| -----: | ------: | ---------------------- | ---------------------------------------------------- |
| 100.0% |      44 | `block in digest_body` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb` |

##### `Kernel.require [c function]` (`<unknown>`)

|      % | Samples | Caller                                | Location                                    |
| -----: | ------: | ------------------------------------- | ------------------------------------------- |
| 100.0% |      43 | `block (2 levels) in replace_require` | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb` |

##### `block in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |      37 | `Hash#each [c function]` | `<unknown>` |

##### `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

|      % | Samples | Caller       | Location    |
| -----: | ------: | ------------ | ----------- |
| 100.0% |      34 | `Array#each` | `<unknown>` |

##### `String#split [c function]` (`<unknown>`)

|     % | Samples | Caller                                                          | Location                                                                                                       |
| ----: | ------: | --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 51.9% |      14 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |
| 48.1% |      13 | `Loofah::HTML5::Scrub.scrub_uri_attribute`                      | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                                               |

##### `Nokogiri::XML::Node#children [c function]` (`<unknown>`)

|     % | Samples | Caller                                              | Location                                                                                         |
| ----: | ------: | --------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 38.5% |      10 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`                                    |
| 34.6% |       9 | `Loofah::ScrubBehavior::Node#scrub!`                | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                    |
| 26.9% |       7 | `Nokogiri::XML::DocumentFragment#to_html`           | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb` |

##### `String#gsub [c function]` (`<unknown>`)

|     % | Samples | Caller                                                              | Location                                                                              |
| ----: | ------: | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| 38.5% |      10 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape_segment` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb` |
| 19.2% |       5 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape`         | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb` |
| 15.4% |       4 | `Loofah::HTML5::Scrub.decode_numeric_character_references`          | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                      |
| 15.4% |       4 | `block in force_correct_attribute_escaping!`                        | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                      |
|  7.7% |       2 | `Loofah::HTML5::Scrub.allowed_uri?`                                 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                      |

##### `Nokogiri::HTML5::Node#write_to` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`)

|      % | Samples | Caller                          | Location                                                                            |
| -----: | ------: | ------------------------------- | ----------------------------------------------------------------------------------- |
| 100.0% |      25 | `Nokogiri::XML::Node#serialize` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb` |

##### `Class#new [c function]` (`<unknown>`)

|     % | Samples | Caller                                                 | Location                                                                                          |
| ----: | ------: | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| 41.7% |      10 | `ActiveSupport::NumberHelper::NumberConverter.convert` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |
| 16.7% |       4 | `TZInfo::DayOfMonthTransitionRule#get_day`             | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/transition_rule.rb`                               |
| 12.5% |       3 | `Nokogiri::HTML5::Node#write_to`                       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`             |
|  8.3% |       2 | `Rails::HTML::Concern::Scrubber::SafeList#scrub`       | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`                   |
|  8.3% |       2 | `ActionController::AllowBrowser#allow_browser`         | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/allow_browser.rb`            |

##### `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`)

|     % | Samples | Caller                                              | Location                                                      |
| ----: | ------: | --------------------------------------------------- | ------------------------------------------------------------- |
| 55.0% |      11 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb` |
| 25.0% |       5 | `Enumerable#map [c function]`                       | `<unknown>`                                                   |
| 20.0% |       4 | `Loofah::ScrubBehavior::NodeSet#scrub!`             | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |

##### `Loofah::Scrubber#traverse_conditionally_bottom_up` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`)

|     % | Samples | Caller                                      | Location                                                      |
| ----: | ------: | ------------------------------------------- | ------------------------------------------------------------- |
| 63.2% |      12 | `Loofah::Scrubber#traverse`                 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb` |
| 36.8% |       7 | `block in traverse_conditionally_bottom_up` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb` |

##### `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb`)

|      % | Samples | Caller                                                            | Location                                                                                                       |
| -----: | ------: | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 100.0% |      19 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |

##### `Array#each` (`<unknown>`)

|     % | Samples | Caller                                                                                  | Location                                                                                |
| ----: | ------: | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 22.2% |       4 | `Enumerable#detect [c function]`                                                        | `<unknown>`                                                                             |
| 16.7% |       3 | `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` | `<unknown>`                                                                             |
| 16.7% |       3 | `block in decorate`                                                                     | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |
| 11.1% |       2 | `ActionDispatch::Journey::Format#evaluate`                                              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb`       |
| 11.1% |       2 | `Enumerable#inject [c function]`                                                        | `<unknown>`                                                                             |

##### `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

|     % | Samples | Caller                                           | Location                                                                        |
| ----: | ------: | ------------------------------------------------ | ------------------------------------------------------------------------------- |
| 94.4% |      17 | `Rails::HTML::Concern::Scrubber::SafeList#scrub` | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb` |
|  5.6% |       1 | `block in scrub!`                                | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                   |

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

##### `Regexp#match? [c function]` (`<unknown>`)

|     % | Samples | Caller                                                       | Location                                                                                 |
| ----: | ------: | ------------------------------------------------------------ | ---------------------------------------------------------------------------------------- |
| 50.0% |       8 | `String#blank?`                                              | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/object/blank.rb` |
| 31.3% |       5 | `ActionView::Helpers::TagHelper#ensure_valid_html5_tag_name` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`          |
| 12.5% |       2 | `Loofah::HTML5::Scrub.scrub_uri_attribute`                   | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                         |
|  6.3% |       1 | `ActionDispatch::FileHandler#compressible?`                  | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb`       |

##### `Nokogiri::XML::Node#node_name [c function]` (`<unknown>`)

|     % | Samples | Caller                                         | Location                                                                            |
| ----: | ------: | ---------------------------------------------- | ----------------------------------------------------------------------------------- |
| 25.0% |       4 | `Rails::HTML::PermitScrubber#allowed_node?`    | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`     |
| 18.8% |       3 | `Loofah::HTML5::Scrub.scrub_attribute_value`   | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                    |
| 18.8% |       3 | `Loofah::HTML5::Scrub.prefixed_attribute_name` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                    |
| 12.5% |       2 | `block in scrub_attributes`                    | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`     |
| 12.5% |       2 | `block in attributes`                          | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb` |

##### `Nokogiri::HTML5::DocumentFragment#initialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb`)

|      % | Samples | Caller                                | Location                                                                                         |
| -----: | ------: | ------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |      16 | `Nokogiri::XML::DocumentFragment.new` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb` |

##### `String.new [c function]` (`<unknown>`)

|     % | Samples | Caller                          | Location                                                                                         |
| ----: | ------: | ------------------------------- | ------------------------------------------------------------------------------------------------ |
| 73.3% |      11 | `String#html_safe`              | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/string/output_safety.rb` |
| 26.7% |       4 | `Nokogiri::XML::Node#serialize` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`              |

##### `Kernel#lambda [c function]` (`<unknown>`)

|      % | Samples | Caller                           | Location                                                                              |
| -----: | ------: | -------------------------------- | ------------------------------------------------------------------------------------- |
| 100.0% |      15 | `Nokogiri::HTML5::Node#write_to` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb` |

##### `block (2 levels) in translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`)

|      % | Samples | Caller                      | Location    |
| -----: | ------: | --------------------------- | ----------- |
| 100.0% |      15 | `Kernel#catch [c function]` | `<unknown>` |

##### `Nokogiri::XML::Node#attribute_nodes [c function]` (`<unknown>`)

|     % | Samples | Caller                                                   | Location                                                                            |
| ----: | ------: | -------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| 64.3% |       9 | `Rails::HTML::PermitScrubber#scrub_attributes`           | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`     |
| 21.4% |       3 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                    |
| 14.3% |       2 | `Nokogiri::XML::Node#attributes`                         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb` |

##### `IO#read [c function]` (`<unknown>`)

|      % | Samples | Caller                                           | Location                                                                         |
| -----: | ------: | ------------------------------------------------ | -------------------------------------------------------------------------------- |
| 100.0% |      14 | `TZInfo::DataSources::ZoneinfoReader#check_read` | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb` |

##### `String#gsub! [c function]` (`<unknown>`)

|     % | Samples | Caller                                     | Location                                                         |
| ----: | ------: | ------------------------------------------ | ---------------------------------------------------------------- |
| 78.6% |      11 | `Loofah::HTML5::Scrub.allowed_uri?`        | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb` |
| 21.4% |       3 | `Loofah::HTML5::Scrub.scrub_uri_attribute` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb` |

##### `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`)

|      % | Samples | Caller                      | Location    |
| -----: | ------: | --------------------------- | ----------- |
| 100.0% |      13 | `Integer#upto [c function]` | `<unknown>` |

##### `Rails::HTML::PermitScrubber#skip_node?` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`)

|      % | Samples | Caller                              | Location                                                                        |
| -----: | ------: | ----------------------------------- | ------------------------------------------------------------------------------- |
| 100.0% |      13 | `Rails::HTML::PermitScrubber#scrub` | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb` |

##### `Rails::HTML::Sanitizer#properly_encode` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`)

|      % | Samples | Caller                                                   | Location                                                                        |
| -----: | ------: | -------------------------------------------------------- | ------------------------------------------------------------------------------- |
| 100.0% |      11 | `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb` |

##### `Nokogiri::XML::Node#cdata?` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`)

|      % | Samples | Caller                                       | Location                                                         |
| -----: | ------: | -------------------------------------------- | ---------------------------------------------------------------- |
| 100.0% |      10 | `Loofah::HTML5::Scrub.cdata_needs_escaping?` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb` |

##### `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`)

|      % | Samples | Caller                                            | Location                                                                        |
| -----: | ------: | ------------------------------------------------- | ------------------------------------------------------------------------------- |
| 100.0% |       9 | `Rails::HTML::Concern::ComposedSanitize#sanitize` | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb` |

##### `block in scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

|      % | Samples | Caller          | Location                                                                                |
| -----: | ------: | --------------- | --------------------------------------------------------------------------------------- |
| 100.0% |       8 | `block in each` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |

##### `block in force_correct_attribute_escaping!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`)

|      % | Samples | Caller       | Location    |
| -----: | ------: | ------------ | ----------- |
| 100.0% |       8 | `Array#each` | `<unknown>` |

##### `ActionView::OutputBuffer#<<` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`)

|     % | Samples | Caller                                                                                       | Location    |
| ----: | ------: | -------------------------------------------------------------------------------------------- | ----------- |
| 62.5% |       5 | `block in _app_views_statuses_index_html_erb___4544376073180091116_3128`                     | `<unknown>` |
| 37.5% |       3 | `#<Class:0xffff86726ec0>#_app_views_layouts_application_html_erb___2491431836859781413_3952` | `<unknown>` |

##### `Nokogiri::XML::Document#decorators` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`)

|      % | Samples | Caller                                 | Location                                                      |
| -----: | ------: | -------------------------------------- | ------------------------------------------------------------- |
| 100.0% |       8 | `Loofah::DocumentDecorator#initialize` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |

##### `Loofah::ScrubBehavior.resolve_scrubber` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

|      % | Samples | Caller                               | Location                                                      |
| -----: | ------: | ------------------------------------ | ------------------------------------------------------------- |
| 100.0% |       8 | `Loofah::ScrubBehavior::Node#scrub!` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |

##### `Nokogiri::XML::Node#serialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`)

|      % | Samples | Caller                          | Location                                                                            |
| -----: | ------: | ------------------------------- | ----------------------------------------------------------------------------------- |
| 100.0% |       7 | `Nokogiri::XML::Node#to_format` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb` |

##### `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`)

|      % | Samples | Caller                                                        | Location                                                                                          |
| -----: | ------: | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 100.0% |       7 | `ActiveSupport::NumberHelper::NumberConverter#format_options` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |

##### `block (2 levels) in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

|      % | Samples | Caller       | Location    |
| -----: | ------: | ------------ | ----------- |
| 100.0% |       3 | `Array#each` | `<unknown>` |

##### `IO#readline` (`<unknown>`)

|     % | Samples | Caller                                      | Location                                                                         |
| ----: | ------: | ------------------------------------------- | -------------------------------------------------------------------------------- |
| 50.0% |       1 | `block in data`                             | `/usr/local/lib/ruby/3.4.0/rubygems/stub_specification.rb`                       |
| 50.0% |       1 | `TZInfo::DataSources::ZoneinfoReader#parse` | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb` |

##### `Time#initialize` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |       2 | `Class#new [c function]` | `<unknown>` |

##### `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |       1 | `Kernel#public_send [c function]` | `<unknown>` |

##### `Dir.glob` (`<unknown>`)

|      % | Samples | Caller                        | Location                                     |
| -----: | ------: | ----------------------------- | -------------------------------------------- |
| 100.0% |       1 | `Gem::Util.glob_files_in_dir` | `/usr/local/lib/ruby/3.4.0/rubygems/util.rb` |

##### `ActionController::Base#csrf_token_storage_strategy` (`<unknown>`)

|      % | Samples | Caller                     | Location                                                                                            |
| -----: | ------: | -------------------------- | --------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `block in real_csrf_token` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb` |

##### `Array#map` (`<unknown>`)

|      % | Samples | Caller                                    | Location                                                                            |
| -----: | ------: | ----------------------------------------- | ----------------------------------------------------------------------------------- |
| 100.0% |       1 | `ActiveSupport::BroadcastLogger#dispatch` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/broadcast_logger.rb` |

##### `ActiveSupport::TaggedLogging#pop_tags` (`<unknown>`)

|      % | Samples | Caller                                          | Location                                                                            |
| -----: | ------: | ----------------------------------------------- | ----------------------------------------------------------------------------------- |
| 100.0% |       1 | `ActiveSupport::BroadcastLogger#method_missing` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/broadcast_logger.rb` |

##### `ActiveSupport::NumberHelper::NumberConverter.namespace` (`<unknown>`)

|      % | Samples | Caller                                                   | Location    |
| -----: | ------: | -------------------------------------------------------- | ----------- |
| 100.0% |       1 | `ActiveSupport::NumberHelper::NumberConverter#namespace` | `<unknown>` |

##### `Integer#times` (`<unknown>`)

|      % | Samples | Caller                                                          | Location                                                                                                       |
| -----: | ------: | --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |

##### `Kernel#tap` (`<unknown>`)

|      % | Samples | Caller                                                          | Location                                                                                 |
| -----: | ------: | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| 100.0% |       1 | `ActionController::DefaultHeaders::ClassMethods#make_response!` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/default_headers.rb` |

##### `ActionController::Base.logger` (`<unknown>`)

|      % | Samples | Caller                                   | Location                                                                          |
| -----: | ------: | ---------------------------------------- | --------------------------------------------------------------------------------- |
| 100.0% |       1 | `ActionController::LogSubscriber#logger` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/log_subscriber.rb` |

##### `String#unpack` (`<unknown>`)

|      % | Samples | Caller           | Location                                                                         |
| -----: | ------: | ---------------- | -------------------------------------------------------------------------------- |
| 100.0% |       1 | `block in parse` | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb` |

##### `ActiveSupport::NumberHelper::NumberConverter#validate_float?` (`<unknown>`)

|      % | Samples | Caller                                                 | Location                                                                                          |
| -----: | ------: | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `ActiveSupport::NumberHelper::NumberConverter#execute` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |

##### `ActionController::Base#allow_forgery_protection` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                                                                                            |
| -----: | ------: | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `ActionController::RequestForgeryProtection#protect_against_forgery?` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb` |

##### `Kernel#Float` (`<unknown>`)

|      % | Samples | Caller                                          | Location                                                                           |
| -----: | ------: | ----------------------------------------------- | ---------------------------------------------------------------------------------- |
| 100.0% |       1 | `ActionView::Helpers::NumberHelper#parse_float` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb` |

### Total samples

Functions with the most samples collected within the function and its callees.

|     % | Samples | Function                                 | Location                                                                                     |
| ----: | ------: | ---------------------------------------- | -------------------------------------------------------------------------------------------- |
| 99.9% |   1,662 | `<main>`                                 | `./profile.rb`                                                                               |
| 88.7% |   1,475 | `Rails::Engine#call`                     | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb`                                  |
| 88.6% |   1,473 | `ActionDispatch::SSL#call`               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb`              |
| 88.6% |   1,473 | `ActionDispatch::AssumeSSL#call`         | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb`       |
| 88.4% |   1,470 | `Rack::Sendfile#call`                    | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb`                                     |
| 88.3% |   1,469 | `ActionDispatch::Static#call`            | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb`           |
| 87.8% |   1,460 | `ActionDispatch::Executor#call`          | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb`         |
| 87.7% |   1,459 | `ActionDispatch::RequestId#call`         | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb`       |
| 87.7% |   1,459 | `Rack::MethodOverride#call`              | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb`                              |
| 87.7% |   1,459 | `Rack::Runtime#call`                     | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb`                                      |
| 87.5% |   1,455 | `ActiveSupport::Callbacks#run_callbacks` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`                 |
| 87.5% |   1,455 | `Rails::Rack::Logger#call_app`           | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb`                             |
| 87.5% |   1,455 | `Rails::Rack::Logger#call`               | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb`                             |
| 87.5% |   1,455 | `Rails::Rack::SilenceRequest#call`       | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb`                    |
| 87.5% |   1,455 | `ActionDispatch::RemoteIp#call`          | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb`        |
| 87.3% |   1,451 | `ActionDispatch::Cookies#call`           | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb`          |
| 87.3% |   1,451 | `block in call`                          | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb`        |
| 87.3% |   1,451 | `ActionDispatch::Callbacks#call`         | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb`        |
| 87.3% |   1,451 | `ActionDispatch::DebugExceptions#call`   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb` |
| 87.3% |   1,451 | `ActionDispatch::ShowExceptions#call`    | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb`  |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|     % | Samples | Function                                                   | Location    |
| ----: | ------: | ---------------------------------------------------------- | ----------- |
| 79.0% |   1,314 | `Kernel#public_send [c function]`                          | `<unknown>` |
| 29.9% |     498 | `Integer#upto [c function]`                                | `<unknown>` |
| 17.3% |     287 | `(unknown) [c function]`                                   | `<unknown>` |
| 12.1% |     202 | `Enumerable#map [c function]`                              | `<unknown>` |
| 10.8% |     180 | `Kernel#require_relative [c function]`                     | `<unknown>` |
|  8.4% |     139 | `Hash#each [c function]`                                   | `<unknown>` |
|  7.6% |     127 | `Kernel#catch [c function]`                                | `<unknown>` |
|  6.7% |     111 | `Kernel.require [c function]`                              | `<unknown>` |
|  6.7% |     111 | `Nokogiri::Gumbo.fragment [c function]`                    | `<unknown>` |
|  6.1% |     102 | `BasicObject#instance_exec [c function]`                   | `<unknown>` |
|  5.9% |      98 | `Nokogiri::XML::Node#children [c function]`                | `<unknown>` |
|  5.7% |      94 | `Array#each [c function]`                                  | `<unknown>` |
|  5.3% |      88 | `Method#call [c function]`                                 | `<unknown>` |
|  4.6% |      77 | `Class#new [c function]`                                   | `<unknown>` |
|  4.3% |      71 | `Kernel#extend [c function]`                               | `<unknown>` |
|  4.0% |      67 | `Nokogiri::XML::Node#html_standard_serialize [c function]` | `<unknown>` |
|  3.9% |      65 | `Nokogiri::HTML4::Document.new [c function]`               | `<unknown>` |
|  3.8% |      64 | `Module#extend_object [c function]`                        | `<unknown>` |
|  3.1% |      52 | `IO.open [c function]`                                     | `<unknown>` |
|  2.6% |      44 | `Digest::Base#<< [c function]`                             | `<unknown>` |

##### Third-party

|     % | Samples | Function                                     | Location                                                                                     |
| ----: | ------: | -------------------------------------------- | -------------------------------------------------------------------------------------------- |
| 88.7% |   1,475 | `Rails::Engine#call`                         | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb`                                  |
| 88.6% |   1,473 | `ActionDispatch::SSL#call`                   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb`              |
| 88.6% |   1,473 | `ActionDispatch::AssumeSSL#call`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb`       |
| 88.4% |   1,470 | `Rack::Sendfile#call`                        | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb`                                     |
| 88.3% |   1,469 | `ActionDispatch::Static#call`                | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb`           |
| 87.8% |   1,460 | `ActionDispatch::Executor#call`              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb`         |
| 87.7% |   1,459 | `ActionDispatch::RequestId#call`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb`       |
| 87.7% |   1,459 | `Rack::MethodOverride#call`                  | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb`                              |
| 87.7% |   1,459 | `Rack::Runtime#call`                         | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb`                                      |
| 87.5% |   1,455 | `ActiveSupport::Callbacks#run_callbacks`     | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`                 |
| 87.5% |   1,455 | `Rails::Rack::Logger#call_app`               | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb`                             |
| 87.5% |   1,455 | `Rails::Rack::Logger#call`                   | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb`                             |
| 87.5% |   1,455 | `Rails::Rack::SilenceRequest#call`           | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb`                    |
| 87.5% |   1,455 | `ActionDispatch::RemoteIp#call`              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb`        |
| 87.3% |   1,451 | `ActionDispatch::Cookies#call`               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb`          |
| 87.3% |   1,451 | `block in call`                              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb`        |
| 87.3% |   1,451 | `ActionDispatch::Callbacks#call`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb`        |
| 87.3% |   1,451 | `ActionDispatch::DebugExceptions#call`       | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb` |
| 87.3% |   1,451 | `ActionDispatch::ShowExceptions#call`        | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb`  |
| 87.1% |   1,449 | `Rack::Session::Abstract::Persisted#context` | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb`                  |

##### Unknown

|     % | Samples | Function                                                                                     | Location    |
| ----: | ------: | -------------------------------------------------------------------------------------------- | ----------- |
| 86.5% |   1,439 | `Array#each`                                                                                 | `<unknown>` |
| 76.9% |   1,279 | `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128`      | `<unknown>` |
| 76.5% |   1,273 | `block in _app_views_statuses_index_html_erb___4544376073180091116_3128`                     | `<unknown>` |
|  2.1% |      35 | `#<Class:0xffff86726ec0>#_app_views_layouts_application_html_erb___2491431836859781413_3952` | `<unknown>` |
|  1.4% |      24 | `ActionController::Base::HelperMethods#form_authenticity_token`                              | `<unknown>` |
|  1.0% |      17 | `block (2 levels) in _app_views_statuses_index_html_erb___4544376073180091116_3128`          | `<unknown>` |
|  0.8% |      13 | `Kernel#require`                                                                             | `<unknown>` |
|  0.8% |      13 | `Integer#times`                                                                              | `<unknown>` |
|  0.5% |       8 | `I18n::Base#default_separator`                                                               | `<unknown>` |
|  0.3% |       5 | `Array#map`                                                                                  | `<unknown>` |
|  0.3% |       5 | `Kernel#tap`                                                                                 | `<unknown>` |
|  0.3% |       5 | `Rails::Railtie.config`                                                                      | `<unknown>` |
|  0.2% |       3 | `ActiveSupport::BroadcastLogger#info`                                                        | `<unknown>` |
|  0.1% |       2 | `ActionController::Base#csrf_token_storage_strategy`                                         | `<unknown>` |
|  0.1% |       2 | `<compiled>`                                                                                 | `<unknown>` |
|  0.1% |       2 | `Kernel#loop`                                                                                | `<unknown>` |
|  0.1% |       2 | `IO#readline`                                                                                | `<unknown>` |
|  0.1% |       2 | `ActionController::Base.logger`                                                              | `<unknown>` |
|  0.1% |       2 | `ActionController::Metal#content_type=`                                                      | `<unknown>` |
|  0.1% |       2 | `Time#initialize`                                                                            | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `Rails::Engine#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb`)

|      % | Samples | Caller   | Location       |
| -----: | ------: | -------- | -------------- |
| 100.0% |   1,475 | `<main>` | `./profile.rb` |

##### `ActionDispatch::SSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb`)

|      % | Samples | Caller                           | Location                                                                               |
| -----: | ------: | -------------------------------- | -------------------------------------------------------------------------------------- |
| 100.0% |   1,473 | `ActionDispatch::AssumeSSL#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb` |

##### `ActionDispatch::AssumeSSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb`)

|      % | Samples | Caller               | Location                                                    |
| -----: | ------: | -------------------- | ----------------------------------------------------------- |
| 100.0% |   1,473 | `Rails::Engine#call` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb` |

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

##### `ActionDispatch::RequestId#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb`)

|      % | Samples | Caller                      | Location                                                        |
| -----: | ------: | --------------------------- | --------------------------------------------------------------- |
| 100.0% |   1,459 | `Rack::MethodOverride#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb` |

##### `Rack::MethodOverride#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb`)

|      % | Samples | Caller               | Location                                                |
| -----: | ------: | -------------------- | ------------------------------------------------------- |
| 100.0% |   1,459 | `Rack::Runtime#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb` |

##### `Rack::Runtime#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb`)

|      % | Samples | Caller                          | Location                                                                             |
| -----: | ------: | ------------------------------- | ------------------------------------------------------------------------------------ |
| 100.0% |   1,459 | `ActionDispatch::Executor#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb` |

##### `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`)

|     % | Samples | Caller                                         | Location                                                                              |
| ----: | ------: | ---------------------------------------------- | ------------------------------------------------------------------------------------- |
| 99.7% |   1,451 | `ActionDispatch::Callbacks#call`               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb` |
| 93.4% |   1,359 | `AbstractController::Callbacks#process_action` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`        |
|  0.2% |       3 | `ActiveSupport::ExecutionWrapper#complete`     | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb`  |
|  0.1% |       1 | `ActiveSupport::ExecutionWrapper#run`          | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb`  |

##### `Rails::Rack::Logger#call_app` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb`)

|      % | Samples | Caller                     | Location                                                         |
| -----: | ------: | -------------------------- | ---------------------------------------------------------------- |
| 100.0% |   1,455 | `Rails::Rack::Logger#call` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb` |

##### `Rails::Rack::Logger#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb`)

|      % | Samples | Caller                             | Location                                                                  |
| -----: | ------: | ---------------------------------- | ------------------------------------------------------------------------- |
| 100.0% |   1,455 | `Rails::Rack::SilenceRequest#call` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb` |

##### `Rails::Rack::SilenceRequest#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb`)

|      % | Samples | Caller                          | Location                                                                              |
| -----: | ------: | ------------------------------- | ------------------------------------------------------------------------------------- |
| 100.0% |   1,455 | `ActionDispatch::RemoteIp#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb` |

##### `ActionDispatch::RemoteIp#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb`)

|      % | Samples | Caller                           | Location                                                                               |
| -----: | ------: | -------------------------------- | -------------------------------------------------------------------------------------- |
| 100.0% |   1,455 | `ActionDispatch::RequestId#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb` |

##### `ActionDispatch::Cookies#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb`)

|      % | Samples | Caller          | Location                                                                              |
| -----: | ------: | --------------- | ------------------------------------------------------------------------------------- |
| 100.0% |   1,451 | `block in call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb` |

##### `block in call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb`)

|      % | Samples | Caller                                   | Location                                                                     |
| -----: | ------: | ---------------------------------------- | ---------------------------------------------------------------------------- |
| 100.0% |   1,451 | `ActiveSupport::Callbacks#run_callbacks` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb` |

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

##### `Rack::Session::Abstract::Persisted#context` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb`)

|      % | Samples | Caller                                    | Location                                                                    |
| -----: | ------: | ----------------------------------------- | --------------------------------------------------------------------------- |
| 100.0% |   1,449 | `Rack::Session::Abstract::Persisted#call` | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb` |

##### `Array#each` (`<unknown>`)

|     % | Samples | Caller                                                                                  | Location                                                                                |
| ----: | ------: | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 96.3% |   1,386 | `ActionDispatch::Journey::Router#recognize`                                             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`         |
| 88.7% |   1,276 | `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` | `<unknown>`                                                                             |
|  7.2% |     104 | `Rails::HTML::PermitScrubber#scrub_attributes`                                          | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`         |
|  5.3% |      76 | `block in decorate`                                                                     | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |
|  4.7% |      67 | `I18n::Backend::Fallbacks#translate`                                                    | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`                      |

##### `Kernel#public_send [c function]` (`<unknown>`)

|      % | Samples | Caller                                   | Location                                                                           |
| -----: | ------: | ---------------------------------------- | ---------------------------------------------------------------------------------- |
| 100.0% |   1,314 | `ActionView::Base#_run`                  | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`                  |
|  18.9% |     248 | `block in delegate_number_helper_method` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb` |

##### `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |   1,279 | `Kernel#public_send [c function]` | `<unknown>` |

##### `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

|      % | Samples | Caller       | Location    |
| -----: | ------: | ------------ | ----------- |
| 100.0% |   1,273 | `Array#each` | `<unknown>` |

##### `Integer#upto [c function]` (`<unknown>`)

|     % | Samples | Caller                         | Location                                                                                |
| ----: | ------: | ------------------------------ | --------------------------------------------------------------------------------------- |
| 95.2% |     474 | `Nokogiri::XML::NodeSet#each`  | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |
|  4.8% |      24 | `Enumerator#each [c function]` | `<unknown>`                                                                             |

##### `(unknown) [c function]` (`<unknown>`)

|     % | Samples | Caller                                 | Location                                                                                |
| ----: | ------: | -------------------------------------- | --------------------------------------------------------------------------------------- |
| 58.2% |     167 | `block in each`                        | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |
| 13.2% |      38 | `Kernel.require [c function]`          | `<unknown>`                                                                             |
|  8.4% |      24 | `Integer#upto [c function]`            | `<unknown>`                                                                             |
|  7.7% |      22 | `Array#each`                           | `<unknown>`                                                                             |
|  5.2% |      15 | `Kernel#require_relative [c function]` | `<unknown>`                                                                             |

##### `Enumerable#map [c function]` (`<unknown>`)

|     % | Samples | Caller                                      | Location                                                                                |
| ----: | ------: | ------------------------------------------- | --------------------------------------------------------------------------------------- |
| 94.1% |     190 | `Nokogiri::XML::NodeSet#to_html`            | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |
|  5.4% |      11 | `TZInfo::DataSources::ZoneinfoReader#parse` | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb`        |
|  0.5% |       1 | `Kernel#require_relative [c function]`      | `<unknown>`                                                                             |

##### `Kernel#require_relative [c function]` (`<unknown>`)

|      % | Samples | Caller                                    | Location                                               |
| -----: | ------: | ----------------------------------------- | ------------------------------------------------------ |
| 100.0% |     180 | `<main>`                                  | `./profile.rb`                                         |
|  50.6% |      91 | `Kernel#require_relative [c function]`    | `<unknown>`                                            |
|  22.8% |      41 | `Kernel.require [c function]`             | `<unknown>`                                            |
|   3.3% |       6 | `Kernel#require [c function]`             | `<unknown>`                                            |
|   1.1% |       2 | `Bundler::Source::Rubygems#normalize_uri` | `/usr/local/lib/ruby/3.4.0/bundler/source/rubygems.rb` |

##### `Hash#each [c function]` (`<unknown>`)

|     % | Samples | Caller                             | Location                                                                                |
| ----: | ------: | ---------------------------------- | --------------------------------------------------------------------------------------- |
| 94.2% |     131 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |
|  4.3% |       6 | `block in eager_load`              | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/loader/eager_load.rb`               |
|  0.7% |       1 | `I18n::Railtie.initialize_i18n`    | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/i18n_railtie.rb`         |
|  0.7% |       1 | `Enumerable#map [c function]`      | `<unknown>`                                                                             |

##### `Kernel#catch [c function]` (`<unknown>`)

|     % | Samples | Caller                                                            | Location                                                                     |
| ----: | ------: | ----------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| 97.6% |     124 | `I18n::Base#translate_key`                                        | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`                             |
| 51.2% |      65 | `block in translate`                                              | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`           |
|  2.4% |       3 | `ActiveSupport::Callbacks::CallbackChain::DefaultTerminator#call` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb` |
|  1.6% |       2 | `I18n::Backend::Fallbacks#resolve_entry`                          | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`           |

##### `Kernel.require [c function]` (`<unknown>`)

|      % | Samples | Caller                                | Location                                    |
| -----: | ------: | ------------------------------------- | ------------------------------------------- |
| 100.0% |     111 | `block (2 levels) in replace_require` | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb` |

##### `Nokogiri::Gumbo.fragment [c function]` (`<unknown>`)

|      % | Samples | Caller                                         | Location                                                                                           |
| -----: | ------: | ---------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% |     111 | `Nokogiri::HTML5::DocumentFragment#initialize` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb` |

##### `BasicObject#instance_exec [c function]` (`<unknown>`)

|     % | Samples | Caller                                  | Location                                                                     |
| ----: | ------: | --------------------------------------- | ---------------------------------------------------------------------------- |
| 86.3% |      88 | `Rails::Initializable::Initializer#run` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/initializable.rb`           |
| 13.7% |      14 | `block in make_lambda`                  | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb` |

##### `Nokogiri::XML::Node#children [c function]` (`<unknown>`)

|     % | Samples | Caller                                              | Location                                                                                         |
| ----: | ------: | --------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 39.8% |      39 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`                                    |
| 31.6% |      31 | `Loofah::ScrubBehavior::Node#scrub!`                | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                    |
| 28.6% |      28 | `Nokogiri::XML::DocumentFragment#to_html`           | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb` |

##### `Array#each [c function]` (`<unknown>`)

|     % | Samples | Caller                                  | Location                                                                   |
| ----: | ------: | --------------------------------------- | -------------------------------------------------------------------------- |
| 93.6% |      88 | `Rails::Initializable::Collection#each` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/initializable.rb`         |
| 59.6% |      56 | `block in <module:Finisher>`            | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/application/finisher.rb`  |
| 53.2% |      50 | `TZInfo::DataSource#eager_load!`        | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_source.rb`            |
|  6.4% |       6 | `Zeitwerk::Loader::FileSystem#ls`       | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/loader/file_system.rb` |
|  6.4% |       6 | `Zeitwerk::Registry::Loaders#each`      | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/registry/loaders.rb`   |

##### `Method#call [c function]` (`<unknown>`)

|      % | Samples | Caller                                         | Location                                          |
| -----: | ------: | ---------------------------------------------- | ------------------------------------------------- |
| 100.0% |      88 | `TSort.each_strongly_connected_component`      | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb` |
|   1.1% |       1 | `TSort.each_strongly_connected_component_from` | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb` |

##### `Class#new [c function]` (`<unknown>`)

|     % | Samples | Caller                                                   | Location                                                                                          |
| ----: | ------: | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 15.6% |      12 | `ActiveSupport::NumberHelper::NumberConverter.convert`   | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |
| 13.0% |      10 | `TZInfo::DataSource.create_default_data_source`          | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_source.rb`                                   |
|  7.8% |       6 | `Rails::Application::DefaultMiddlewareStack#build_stack` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/application/default_middleware_stack.rb`         |
|  7.8% |       6 | `ActionDispatch::Cookies::ChainedCookieJars#encrypted`   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb`               |
|  7.8% |       6 | `OpenSSL::HMAC.digest`                                   | `/usr/local/lib/ruby/3.4.0/openssl/hmac.rb`                                                       |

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

##### `IO.open [c function]` (`<unknown>`)

|     % | Samples | Caller                                     | Location                                                                         |
| ----: | ------: | ------------------------------------------ | -------------------------------------------------------------------------------- |
| 96.2% |      50 | `TZInfo::DataSources::ZoneinfoReader#read` | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb` |
|  1.9% |       1 | `Gem.open_file`                            | `/usr/local/lib/ruby/3.4.0/rubygems.rb`                                          |
|  1.9% |       1 | `Psych.unsafe_load_file`                   | `/usr/local/lib/ruby/3.4.0/psych.rb`                                             |

##### `Digest::Base#<< [c function]` (`<unknown>`)

|      % | Samples | Caller                 | Location                                             |
| -----: | ------: | ---------------------- | ---------------------------------------------------- |
| 100.0% |      44 | `block in digest_body` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb` |

##### `#<Class:0xffff86726ec0>#_app_views_layouts_application_html_erb___2491431836859781413_3952` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |      35 | `Kernel#public_send [c function]` | `<unknown>` |

##### `ActionController::Base::HelperMethods#form_authenticity_token` (`<unknown>`)

|      % | Samples | Caller                                           | Location                                                                         |
| -----: | ------: | ------------------------------------------------ | -------------------------------------------------------------------------------- |
| 100.0% |      24 | `ActionView::Helpers::CsrfHelper#csrf_meta_tags` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/csrf_helper.rb` |

##### `block (2 levels) in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

|      % | Samples | Caller       | Location    |
| -----: | ------: | ------------ | ----------- |
| 100.0% |      17 | `Array#each` | `<unknown>` |

##### `Kernel#require` (`<unknown>`)

|     % | Samples | Caller                                         | Location                                                  |
| ----: | ------: | ---------------------------------------------- | --------------------------------------------------------- |
| 92.3% |      12 | `Kernel#require_relative [c function]`         | `<unknown>`                                               |
|  7.7% |       1 | `Bundler::LazySpecification#choose_compatible` | `/usr/local/lib/ruby/3.4.0/bundler/lazy_specification.rb` |
|  7.7% |       1 | `Bundler.definition`                           | `/usr/local/lib/ruby/3.4.0/bundler.rb`                    |
|  7.7% |       1 | `Kernel#require [c function]`                  | `<unknown>`                                               |
|  7.7% |       1 | `Bundler::SelfManager#lockfile_version`        | `/usr/local/lib/ruby/3.4.0/bundler/self_manager.rb`       |

##### `Integer#times` (`<unknown>`)

|     % | Samples | Caller                                                                                                     | Location                                                                                                       |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 84.6% |      11 | `Enumerator#each [c function]`                                                                             | `<unknown>`                                                                                                    |
|  7.7% |       1 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`                                            | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |
|  7.7% |       1 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#parameterize_args` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`                             |

##### `I18n::Base#default_separator` (`<unknown>`)

|      % | Samples | Caller                      | Location                                         |
| -----: | ------: | --------------------------- | ------------------------------------------------ |
| 100.0% |       8 | `I18n::Base#normalize_keys` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb` |

##### `Array#map` (`<unknown>`)

|     % | Samples | Caller                                                    | Location                                                                              |
| ----: | ------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| 60.0% |       3 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb` |
| 40.0% |       2 | `ActiveSupport::BroadcastLogger#dispatch`                 | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/broadcast_logger.rb`   |

##### `Kernel#tap` (`<unknown>`)

|     % | Samples | Caller                                                          | Location                                                                                 |
| ----: | ------: | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| 60.0% |       3 | `ActionDispatch::SSL#call`                                      | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb`          |
| 20.0% |       1 | `ActionController::DefaultHeaders::ClassMethods#make_response!` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/default_headers.rb` |
| 20.0% |       1 | `ActiveSupport::ExecutionWrapper.run!`                          | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb`     |

##### `Rails::Railtie.config` (`<unknown>`)

|     % | Samples | Caller                                 | Location    |
| ----: | ------: | -------------------------------------- | ----------- |
| 60.0% |       3 | `Kernel.require [c function]`          | `<unknown>` |
| 40.0% |       2 | `Kernel#require_relative [c function]` | `<unknown>` |

##### `ActiveSupport::BroadcastLogger#info` (`<unknown>`)

|      % | Samples | Caller                         | Location                                                         |
| -----: | ------: | ------------------------------ | ---------------------------------------------------------------- |
| 100.0% |       3 | `Rails::Rack::Logger#call_app` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb` |

##### `ActionController::Base#csrf_token_storage_strategy` (`<unknown>`)

|      % | Samples | Caller                     | Location                                                                                            |
| -----: | ------: | -------------------------- | --------------------------------------------------------------------------------------------------- |
| 100.0% |       2 | `block in real_csrf_token` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb` |

##### `<compiled>` (`<unknown>`)

|      % | Samples | Caller                                   | Location    |
| -----: | ------: | ---------------------------------------- | ----------- |
| 100.0% |       2 | `BasicObject#instance_eval [c function]` | `<unknown>` |

##### `Kernel#loop` (`<unknown>`)

|      % | Samples | Caller                                      | Location                                        |
| -----: | ------: | ------------------------------------------- | ----------------------------------------------- |
| 100.0% |       2 | `Bundler::SpecSet#materialize_dependencies` | `/usr/local/lib/ruby/3.4.0/bundler/spec_set.rb` |

##### `IO#readline` (`<unknown>`)

|     % | Samples | Caller                                      | Location                                                                         |
| ----: | ------: | ------------------------------------------- | -------------------------------------------------------------------------------- |
| 50.0% |       1 | `block in data`                             | `/usr/local/lib/ruby/3.4.0/rubygems/stub_specification.rb`                       |
| 50.0% |       1 | `TZInfo::DataSources::ZoneinfoReader#parse` | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb` |

##### `ActionController::Base.logger` (`<unknown>`)

|      % | Samples | Caller                                   | Location                                                                          |
| -----: | ------: | ---------------------------------------- | --------------------------------------------------------------------------------- |
| 100.0% |       2 | `ActionController::LogSubscriber#logger` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/log_subscriber.rb` |

##### `ActionController::Metal#content_type=` (`<unknown>`)

|      % | Samples | Caller                                                   | Location                                                                           |
| -----: | ------: | -------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 100.0% |       2 | `ActionController::Rendering#_set_rendered_content_type` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb` |

##### `Time#initialize` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |       2 | `Class#new [c function]` | `<unknown>` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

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

##### `ActionDispatch::SSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb`)

|     % | Samples | Callee                | Location                                                 |
| ----: | ------: | --------------------- | -------------------------------------------------------- |
| 99.8% |   1,470 | `Rack::Sendfile#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb` |
|  0.2% |       3 | `Kernel#tap`          | `<unknown>`                                              |

##### `ActionDispatch::AssumeSSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb`)

|      % | Samples | Callee                     | Location                                                                        |
| -----: | ------: | -------------------------- | ------------------------------------------------------------------------------- |
| 100.0% |   1,473 | `ActionDispatch::SSL#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb` |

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

##### `ActionDispatch::RequestId#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb`)

|     % | Samples | Callee                                      | Location                                                                               |
| ----: | ------: | ------------------------------------------- | -------------------------------------------------------------------------------------- |
| 99.7% |   1,455 | `ActionDispatch::RemoteIp#call`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb`  |
|  0.3% |       4 | `ActionDispatch::RequestId#make_request_id` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb` |

##### `Rack::MethodOverride#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb`)

|      % | Samples | Callee                           | Location                                                                               |
| -----: | ------: | -------------------------------- | -------------------------------------------------------------------------------------- |
| 100.0% |   1,459 | `ActionDispatch::RequestId#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb` |

##### `Rack::Runtime#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb`)

|      % | Samples | Callee                      | Location                                                        |
| -----: | ------: | --------------------------- | --------------------------------------------------------------- |
| 100.0% |   1,459 | `Rack::MethodOverride#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb` |

##### `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`)

|     % | Samples | Callee                                                     | Location                                                                              |
| ----: | ------: | ---------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| 99.7% |   1,451 | `block in call`                                            | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb` |
| 92.4% |   1,345 | `block in process_action`                                  | `/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`        |
|  1.1% |      16 | `ActiveSupport::Callbacks::CallbackSequence#invoke_before` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`          |

##### `Rails::Rack::Logger#call_app` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb`)

|     % | Samples | Callee                                | Location                                                                                    |
| ----: | ------: | ------------------------------------- | ------------------------------------------------------------------------------------------- |
| 99.7% |   1,451 | `ActionDispatch::ShowExceptions#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb` |
|  0.2% |       3 | `ActiveSupport::BroadcastLogger#info` | `<unknown>`                                                                                 |

##### `Rails::Rack::Logger#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb`)

|      % | Samples | Callee                         | Location                                                         |
| -----: | ------: | ------------------------------ | ---------------------------------------------------------------- |
| 100.0% |   1,455 | `Rails::Rack::Logger#call_app` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb` |

##### `Rails::Rack::SilenceRequest#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb`)

|      % | Samples | Callee                     | Location                                                         |
| -----: | ------: | -------------------------- | ---------------------------------------------------------------- |
| 100.0% |   1,455 | `Rails::Rack::Logger#call` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb` |

##### `ActionDispatch::RemoteIp#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb`)

|      % | Samples | Callee                             | Location                                                                  |
| -----: | ------: | ---------------------------------- | ------------------------------------------------------------------------- |
| 100.0% |   1,455 | `Rails::Rack::SilenceRequest#call` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb` |

##### `ActionDispatch::Cookies#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb`)

|     % | Samples | Callee                                    | Location                                                                    |
| ----: | ------: | ----------------------------------------- | --------------------------------------------------------------------------- |
| 99.9% |   1,449 | `Rack::Session::Abstract::Persisted#call` | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb` |
|  0.1% |       1 | `Rack::Response.[]`                       | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/response.rb`                    |
|  0.1% |       1 | `Rack::Response#finish`                   | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/response.rb`                    |

##### `block in call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb`)

|      % | Samples | Callee                         | Location                                                                            |
| -----: | ------: | ------------------------------ | ----------------------------------------------------------------------------------- |
| 100.0% |   1,451 | `ActionDispatch::Cookies#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb` |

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

##### `Rack::Session::Abstract::Persisted#context` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb`)

|     % | Samples | Callee                                                   | Location                                                                                           |
| ----: | ------: | -------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 99.1% |   1,436 | `ActionDispatch::ContentSecurityPolicy::Middleware#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/content_security_policy.rb`      |
|  0.8% |      12 | `ActionDispatch::Session::SessionObject#commit_session`  | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/session/abstract_store.rb` |
|  0.1% |       1 | `ActionDispatch::Session::SessionObject#prepare_session` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/session/abstract_store.rb` |

##### `Array#each` (`<unknown>`)

|     % | Samples | Callee                                                                   | Location                                                                                |
| ----: | ------: | ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| 96.3% |   1,386 | `block in recognize`                                                     | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`         |
| 88.5% |   1,273 | `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` | `<unknown>`                                                                             |
|  7.2% |     104 | `block in scrub_attributes`                                              | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`         |
|  5.0% |      72 | `block (2 levels) in decorate`                                           | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |
|  4.6% |      66 | `block in translate`                                                     | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`                      |

##### `Kernel#public_send [c function]` (`<unknown>`)

|     % | Samples | Callee                                                                                       | Location                                                                         |
| ----: | ------: | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| 97.3% |   1,279 | `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128`      | `<unknown>`                                                                      |
| 18.6% |     245 | `ActiveSupport::NumberHelper#number_to_delimited`                                            | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper.rb` |
|  2.7% |      35 | `#<Class:0xffff86726ec0>#_app_views_layouts_application_html_erb___2491431836859781413_3952` | `<unknown>`                                                                      |

##### `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

|     % | Samples | Callee                                      | Location                                                                         |
| ----: | ------: | ------------------------------------------- | -------------------------------------------------------------------------------- |
| 99.8% |   1,276 | `Array#each`                                | `<unknown>`                                                                      |
|  0.2% |       2 | `ActionView::Helpers::TextHelper#pluralize` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/text_helper.rb` |

##### `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

|     % | Samples | Callee                                                    | Location                                                                             |
| ----: | ------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| 69.1% |     880 | `ActionView::Helpers::SanitizeHelper#sanitize`            | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb` |
| 20.1% |     256 | `ActionView::Helpers::NumberHelper#number_with_delimiter` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`   |
|  3.6% |      46 | `block in define_url_helper`                              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`   |
|  2.2% |      28 | `ActionView::Helpers::UrlHelper#link_to`                  | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb`      |
|  1.3% |      17 | `Array#each`                                              | `<unknown>`                                                                          |

##### `Integer#upto [c function]` (`<unknown>`)

|     % | Samples | Callee                   | Location                                                                                |
| ----: | ------: | ------------------------ | --------------------------------------------------------------------------------------- |
| 95.2% |     474 | `block in each`          | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |
|  4.8% |      24 | `(unknown) [c function]` | `<unknown>`                                                                             |

##### `(unknown) [c function]` (`<unknown>`)

|     % | Samples | Callee                                  | Location                                                                                |
| ----: | ------: | --------------------------------------- | --------------------------------------------------------------------------------------- |
| 57.8% |     166 | `block in to_html`                      | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |
|  8.4% |      24 | `block in apply_rules_with_transitions` | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb`        |
|  3.8% |      11 | `block in parse`                        | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb`        |
|  2.1% |       6 | `block in attributes`                   | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`     |
|  0.7% |       2 | `block in lookup`                       | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/simple.rb`                         |

##### `Enumerable#map [c function]` (`<unknown>`)

|     % | Samples | Callee                         | Location                                                                                |
| ----: | ------: | ------------------------------ | --------------------------------------------------------------------------------------- |
| 89.1% |     180 | `Nokogiri::XML::NodeSet#each`  | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |
|  5.4% |      11 | `Enumerator#each [c function]` | `<unknown>`                                                                             |
|  0.5% |       1 | `Hash#each [c function]`       | `<unknown>`                                                                             |

##### `Kernel#require_relative [c function]` (`<unknown>`)

|     % | Samples | Callee                                            | Location                                                                       |
| ----: | ------: | ------------------------------------------------- | ------------------------------------------------------------------------------ |
| 50.6% |      91 | `Kernel#require_relative [c function]`            | `<unknown>`                                                                    |
| 49.4% |      89 | `Rails::Application#initialize!`                  | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/application.rb`               |
| 34.4% |      62 | `block (2 levels) in replace_require`             | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb`                                    |
|  8.3% |      15 | `(unknown) [c function]`                          | `<unknown>`                                                                    |
|  8.3% |      15 | `Rails::Application::Configuration#load_defaults` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/application/configuration.rb` |

##### `Hash#each [c function]` (`<unknown>`)

|     % | Samples | Callee                           | Location                                                                                |
| ----: | ------: | -------------------------------- | --------------------------------------------------------------------------------------- |
| 84.9% |     118 | `block in decorate`              | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |
|  4.3% |       6 | `block (2 levels) in eager_load` | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/loader/eager_load.rb`               |
|  0.7% |       1 | `block in initialize_i18n`       | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/i18n_railtie.rb`         |
|  0.7% |       1 | `(unknown) [c function]`         | `<unknown>`                                                                             |

##### `Kernel#catch [c function]` (`<unknown>`)

|     % | Samples | Callee                          | Location                                                                     |
| ----: | ------: | ------------------------------- | ---------------------------------------------------------------------------- |
| 96.1% |     122 | `block in translate_key`        | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`                             |
| 50.4% |      64 | `block (2 levels) in translate` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`           |
|  2.4% |       3 | `block in call`                 | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb` |
|  0.8% |       1 | `block in resolve_entry`        | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`           |

##### `Kernel.require [c function]` (`<unknown>`)

|     % | Samples | Callee                                 | Location                                                                |
| ----: | ------: | -------------------------------------- | ----------------------------------------------------------------------- |
| 55.0% |      61 | `block (2 levels) in replace_require`  | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb`                             |
| 36.9% |      41 | `Kernel#require_relative [c function]` | `<unknown>`                                                             |
| 34.2% |      38 | `(unknown) [c function]`               | `<unknown>`                                                             |
| 27.9% |      31 | `Kernel#require`                       | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/core_ext/kernel.rb` |
|  6.3% |       7 | `ActionView.render_tracker=`           | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view.rb`            |

##### `Nokogiri::Gumbo.fragment [c function]` (`<unknown>`)

|     % | Samples | Callee                                             | Location    |
| ----: | ------: | -------------------------------------------------- | ----------- |
| 27.0% |      30 | `Nokogiri::XML::Node#internal_subset [c function]` | `<unknown>` |

##### `BasicObject#instance_exec [c function]` (`<unknown>`)

|     % | Samples | Callee                                | Location                                                                               |
| ----: | ------: | ------------------------------------- | -------------------------------------------------------------------------------------- |
| 68.6% |      70 | `block in <module:Finisher>`          | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/application/finisher.rb`              |
| 10.8% |      11 | `block in allow_browser`              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/allow_browser.rb` |
|  9.8% |      10 | `block in <class:Railtie>`            | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/railtie.rb`             |
|  2.9% |       3 | `block in <module:Bootstrap>`         | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/application/bootstrap.rb`             |
|  2.0% |       2 | `block (2 levels) in <class:Railtie>` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/railtie.rb`             |

##### `Nokogiri::XML::Node#children [c function]` (`<unknown>`)

|     % | Samples | Callee                             | Location                                                                                |
| ----: | ------: | ---------------------------------- | --------------------------------------------------------------------------------------- |
| 73.5% |      72 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |

##### `Array#each [c function]` (`<unknown>`)

|     % | Samples | Callee                                       | Location                                                                   |
| ----: | ------: | -------------------------------------------- | -------------------------------------------------------------------------- |
| 93.6% |      88 | `block in each_strongly_connected_component` | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb`                          |
| 53.2% |      50 | `block in eager_load!`                       | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_source.rb`            |
| 53.2% |      50 | `TZInfo.eager_load!`                         | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo.rb`                        |
|  6.4% |       6 | `(unknown) [c function]`                     | `<unknown>`                                                                |
|  6.4% |       6 | `block in ls`                                | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/loader/file_system.rb` |

##### `Method#call [c function]` (`<unknown>`)

|      % | Samples | Callee                                              | Location                                                           |
| -----: | ------: | --------------------------------------------------- | ------------------------------------------------------------------ |
| 100.0% |      88 | `Rails::Initializable::Collection#each`             | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/initializable.rb` |
|   1.1% |       1 | `Rails::Initializable::Collection#tsort_each_child` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/initializable.rb` |

##### `Class#new [c function]` (`<unknown>`)

|     % | Samples | Callee                                                              | Location                                                                              |
| ----: | ------: | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| 13.0% |      10 | `TZInfo::DataSources::ZoneinfoDataSource#initialize`                | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_data_source.rb` |
|  7.8% |       6 | `ActionDispatch::MiddlewareStack#initialize`                        | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/stack.rb`     |
|  7.8% |       6 | `ActionDispatch::Cookies::EncryptedKeyRotatingCookieJar#initialize` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb`   |
|  7.8% |       6 | `OpenSSL::HMAC#initialize [c function]`                             | `<unknown>`                                                                           |
|  2.6% |       2 | `ActionDispatch::Response#initialize`                               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/response.rb`        |

##### `Kernel#extend [c function]` (`<unknown>`)

|     % | Samples | Callee                              | Location    |
| ----: | ------: | ----------------------------------- | ----------- |
| 90.1% |      64 | `Module#extend_object [c function]` | `<unknown>` |
|  1.4% |       1 | `Module#extended [c function]`      | `<unknown>` |

##### `Nokogiri::HTML4::Document.new [c function]` (`<unknown>`)

|     % | Samples | Callee                                 | Location                                                      |
| ----: | ------: | -------------------------------------- | ------------------------------------------------------------- |
| 26.2% |      17 | `Loofah::DocumentDecorator#initialize` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |

##### `IO.open [c function]` (`<unknown>`)

|     % | Samples | Callee                         | Location                                                                         |
| ----: | ------: | ------------------------------ | -------------------------------------------------------------------------------- |
| 94.2% |      49 | `block in read`                | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb` |
|  1.9% |       1 | `File#initialize [c function]` | `<unknown>`                                                                      |
|  1.9% |       1 | `block in data`                | `/usr/local/lib/ruby/3.4.0/rubygems/stub_specification.rb`                       |
|  1.9% |       1 | `block in unsafe_load_file`    | `/usr/local/lib/ruby/3.4.0/psych.rb`                                             |

##### `#<Class:0xffff86726ec0>#_app_views_layouts_application_html_erb___2491431836859781413_3952` (`<unknown>`)

|     % | Samples | Callee                                                    | Location                                                                                |
| ----: | ------: | --------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 80.0% |      28 | `ActionView::Helpers::CsrfHelper#csrf_meta_tags`          | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/csrf_helper.rb`        |
|  8.6% |       3 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb`   |
|  8.6% |       3 | `ActionView::OutputBuffer#<<`                             | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`                    |
|  2.9% |       1 | `block (2 levels) in render_with_layout`                  | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb` |

##### `ActionController::Base::HelperMethods#form_authenticity_token` (`<unknown>`)

|      % | Samples | Callee                                                               | Location                                                                                            |
| -----: | ------: | -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 100.0% |      24 | `ActionController::RequestForgeryProtection#form_authenticity_token` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb` |

##### `block (2 levels) in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

|     % | Samples | Callee                                   | Location                                                                           |
| ----: | ------: | ---------------------------------------- | ---------------------------------------------------------------------------------- |
| 70.6% |      12 | `block in define_url_helper`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb` |
| 11.8% |       2 | `ActionView::Helpers::UrlHelper#link_to` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb`    |

##### `Kernel#require` (`<unknown>`)

|     % | Samples | Callee                             | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 92.3% |      12 | `Kernel#require [c function]`      | `<unknown>` |
|  7.7% |       1 | `Monitor#synchronize [c function]` | `<unknown>` |

##### `Integer#times` (`<unknown>`)

|     % | Samples | Callee                       | Location                                                                           |
| ----: | ------: | ---------------------------- | ---------------------------------------------------------------------------------- |
| 84.6% |      11 | `(unknown) [c function]`     | `<unknown>`                                                                        |
|  7.7% |       1 | `block in parameterize_args` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb` |

##### `I18n::Base#default_separator` (`<unknown>`)

|     % | Samples | Callee                           | Location                                                |
| ----: | ------: | -------------------------------- | ------------------------------------------------------- |
| 75.0% |       6 | `I18n::Base#config`              | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`        |
| 25.0% |       2 | `I18n::Config#default_separator` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/config.rb` |

##### `Array#map` (`<unknown>`)

|     % | Samples | Callee                         | Location                                                                              |
| ----: | ------: | ------------------------------ | ------------------------------------------------------------------------------------- |
| 60.0% |       3 | `block in stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb` |
| 20.0% |       1 | `block in dispatch`            | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/broadcast_logger.rb`   |

##### `Kernel#tap` (`<unknown>`)

|     % | Samples | Callee          | Location                                                                             |
| ----: | ------: | --------------- | ------------------------------------------------------------------------------------ |
| 60.0% |       3 | `block in call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb`      |
| 20.0% |       1 | `block in run!` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb` |

##### `Rails::Railtie.config` (`<unknown>`)

|     % | Samples | Callee                        | Location                                                         |
| ----: | ------: | ----------------------------- | ---------------------------------------------------------------- |
| 40.0% |       2 | `Rails::Engine#config`        | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb`      |
| 20.0% |       1 | `Rails::Application.instance` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/application.rb` |
| 20.0% |       1 | `Rails::Railtie#config`       | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/railtie.rb`     |
| 20.0% |       1 | `Rails::Application#config`   | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/application.rb` |

##### `ActiveSupport::BroadcastLogger#info` (`<unknown>`)

|      % | Samples | Callee                                    | Location                                                                            |
| -----: | ------: | ----------------------------------------- | ----------------------------------------------------------------------------------- |
| 100.0% |       3 | `ActiveSupport::BroadcastLogger#dispatch` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/broadcast_logger.rb` |

##### `ActionController::Base#csrf_token_storage_strategy` (`<unknown>`)

|     % | Samples | Callee                                         | Location                                                                           |
| ----: | ------: | ---------------------------------------------- | ---------------------------------------------------------------------------------- |
| 50.0% |       1 | `ActiveSupport::OrderedOptions#method_missing` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/ordered_options.rb` |

##### `<compiled>` (`<unknown>`)

|      % | Samples | Callee                | Location                                   |
| -----: | ------: | --------------------- | ------------------------------------------ |
| 100.0% |       2 | `Bundler::Dsl#source` | `/usr/local/lib/ruby/3.4.0/bundler/dsl.rb` |

##### `Kernel#loop` (`<unknown>`)

|      % | Samples | Callee                              | Location                                        |
| -----: | ------: | ----------------------------------- | ----------------------------------------------- |
| 100.0% |       2 | `block in materialize_dependencies` | `/usr/local/lib/ruby/3.4.0/bundler/spec_set.rb` |

##### `ActionController::Base.logger` (`<unknown>`)

|     % | Samples | Callee                                         | Location                                                                           |
| ----: | ------: | ---------------------------------------------- | ---------------------------------------------------------------------------------- |
| 50.0% |       1 | `ActiveSupport::OrderedOptions#method_missing` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/ordered_options.rb` |

##### `ActionController::Metal#content_type=` (`<unknown>`)

|      % | Samples | Callee                                   | Location                                                                       |
| -----: | ------: | ---------------------------------------- | ------------------------------------------------------------------------------ |
| 100.0% |       2 | `ActionDispatch::Response#content_type=` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/response.rb` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

Common call stack: `Rack::ETag#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb`) ← `Rack::ConditionalGet#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/conditional_get.rb`) ← `Rack::Head#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/head.rb`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/content_security_policy.rb`) ← `Rack::Session::Abstract::Persisted#context` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb`) ← `Rack::Session::Abstract::Persisted#call` ← `ActionDispatch::Cookies#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb`) ← `block in call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `ActionDispatch::Callbacks#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb`) ← `ActionDispatch::DebugExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb`) ← `ActionDispatch::ShowExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb`) ← `Rails::Rack::Logger#call_app` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb`) ← `Rails::Rack::Logger#call` ← `Rails::Rack::SilenceRequest#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb`) ← `ActionDispatch::RemoteIp#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb`) ← `ActionDispatch::RequestId#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb`) ← `Rack::MethodOverride#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb`) ← `Rack::Runtime#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb`) ← `ActionDispatch::Executor#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb`) ← `ActionDispatch::Static#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb`) ← `Rack::Sendfile#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb`) ← `ActionDispatch::SSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb`) ← `ActionDispatch::AssumeSSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb`) ← `Rails::Engine#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb`) ← `<main>` (`./profile.rb`)

|    % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ---: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 4.9% |      81 | `Nokogiri::Gumbo.fragment [c function]` ← `Nokogiri::HTML5::DocumentFragment#initialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb`) ← `Nokogiri::XML::DocumentFragment.new` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`) ← `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah.html5_fragment` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah.rb`) ← `Rails::HTML::Concern::Parser::HTML5#parse_fragment` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Array#each` ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 4.0% |      67 | `Nokogiri::XML::Node#html_standard_serialize [c function]` ← `Nokogiri::HTML5::Node#write_to` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`) ← `Nokogiri::XML::Node#serialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`) ← `Nokogiri::XML::Node#to_format` ← `Nokogiri::XML::Node#to_html` ← `block in to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `(unknown) [c function]` ← `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Integer#upto [c function]` ← `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Enumerable#map [c function]` ← `Nokogiri::XML::NodeSet#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Nokogiri::XML::DocumentFragment#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`) ← `Rails::HTML::Sanitizer#properly_encode` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Array#each` ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 2.9% |      48 | `Nokogiri::HTML4::Document.new [c function]` ← `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah.html5_fragment` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah.rb`) ← `Rails::HTML::Concern::Parser::HTML5#parse_fragment` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Array#each` ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 2.6% |      44 | `Digest::Base#<< [c function]` ← `block in digest_body` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb`) ← `Array#each` ← `Rack::ETag#digest_body` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 2.0% |      34 | `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Array#each` ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 1.5% |      25 | `Nokogiri::HTML5::Node#write_to` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`) ← `Nokogiri::XML::Node#serialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`) ← `Nokogiri::XML::Node#to_format` ← `Nokogiri::XML::Node#to_html` ← `block in to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `(unknown) [c function]` ← `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Integer#upto [c function]` ← `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Enumerable#map [c function]` ← `Nokogiri::XML::NodeSet#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Nokogiri::XML::DocumentFragment#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`) ← `Rails::HTML::Sanitizer#properly_encode` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Array#each` ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 1.1% |      19 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb`) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` ← `ActiveSupport::NumberHelper::NumberConverter#execute` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`) ← `ActiveSupport::NumberHelper::NumberConverter.convert` ← `ActiveSupport::NumberHelper#number_to_delimited` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper.rb`) ← `Kernel#public_send [c function]` ← `block in delegate_number_helper_method` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`) ← `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` ← `ActionView::Helpers::NumberHelper#number_with_delimiter` ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Array#each` ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 1.0% |      17 | `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Array#each` ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 1.0% |      16 | `Nokogiri::HTML5::DocumentFragment#initialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb`) ← `Nokogiri::XML::DocumentFragment.new` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`) ← `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah.html5_fragment` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah.rb`) ← `Rails::HTML::Concern::Parser::HTML5#parse_fragment` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Array#each` ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 0.9% |      15 | `block (2 levels) in translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`) ← `Kernel#catch [c function]` ← `block in translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`) ← `Array#each` ← `I18n::Backend::Fallbacks#translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`) ← `block in translate_key` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`) ← `Kernel#catch [c function]` ← `I18n::Base#translate_key` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`) ← `I18n::Base#translate` ← `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`) ← `ActiveSupport::NumberHelper::NumberConverter#format_options` ← `ActiveSupport::NumberHelper::NumberConverter#options` ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#delimiter_pattern` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb`) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` ← `ActiveSupport::NumberHelper::NumberConverter#execute` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`) ← `ActiveSupport::NumberHelper::NumberConverter.convert` ← `ActiveSupport::NumberHelper#number_to_delimited` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper.rb`) ← `Kernel#public_send [c function]` ← `block in delegate_number_helper_method` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`) ← `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` ← `ActionView::Helpers::NumberHelper#number_with_delimiter` ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Array#each` ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`) |
| 0.9% |      15 | `Module#extend_object [c function]` ← `Kernel#extend [c function]` ← `block (2 levels) in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Array#each` ← `block in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Hash#each [c function]` ← `Nokogiri::XML::Document#decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Nokogiri::XML::Node#children [c function]` ← `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Array#each` ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 0.9% |      15 | `Kernel#lambda [c function]` ← `Nokogiri::HTML5::Node#write_to` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`) ← `Nokogiri::XML::Node#serialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`) ← `Nokogiri::XML::Node#to_format` ← `Nokogiri::XML::Node#to_html` ← `block in to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `(unknown) [c function]` ← `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Integer#upto [c function]` ← `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Enumerable#map [c function]` ← `Nokogiri::XML::NodeSet#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Nokogiri::XML::DocumentFragment#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`) ← `Rails::HTML::Sanitizer#properly_encode` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Array#each` ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 0.8% |      14 | `String#split [c function]` ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb`) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` ← `ActiveSupport::NumberHelper::NumberConverter#execute` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`) ← `ActiveSupport::NumberHelper::NumberConverter.convert` ← `ActiveSupport::NumberHelper#number_to_delimited` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper.rb`) ← `Kernel#public_send [c function]` ← `block in delegate_number_helper_method` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`) ← `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` ← `ActionView::Helpers::NumberHelper#number_with_delimiter` ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Array#each` ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 0.8% |      14 | `String#encode [c function]` ← `Nokogiri::HTML5::Node#write_to` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`) ← `Nokogiri::XML::Node#serialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`) ← `Nokogiri::XML::Node#to_format` ← `Nokogiri::XML::Node#to_html` ← `block in to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `(unknown) [c function]` ← `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Integer#upto [c function]` ← `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Enumerable#map [c function]` ← `Nokogiri::XML::NodeSet#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Nokogiri::XML::DocumentFragment#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`) ← `Rails::HTML::Sanitizer#properly_encode` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Array#each` ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 0.8% |      14 | `Module#extend_object [c function]` ← `Kernel#extend [c function]` ← `block (2 levels) in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Array#each` ← `block in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Hash#each [c function]` ← `Nokogiri::XML::Document#decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Nokogiri::XML::Node#children [c function]` ← `Nokogiri::XML::DocumentFragment#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`) ← `Rails::HTML::Sanitizer#properly_encode` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Array#each` ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 0.8% |      13 | `String#split [c function]` ← `Loofah::HTML5::Scrub.scrub_uri_attribute` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`) ← `Loofah::HTML5::Scrub.scrub_attribute_value` ← `Rails::HTML::PermitScrubber#scrub_attribute` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`) ← `block in scrub_attributes` ← `Array#each` ← `Rails::HTML::PermitScrubber#scrub_attributes` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`) ← `Rails::HTML::PermitScrubber#scrub` ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`) ← `Loofah::Scrubber#traverse` ← `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `block in scrub!` ← `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Integer#upto [c function]` ← `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah::ScrubBehavior::Node#scrub!` ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Array#each` ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                       |
| 0.7% |      12 | `Loofah::Scrubber#traverse_conditionally_bottom_up` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`) ← `Loofah::Scrubber#traverse` ← `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `block in scrub!` ← `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Integer#upto [c function]` ← `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah::ScrubBehavior::Node#scrub!` ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Array#each` ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 0.7% |      11 | `Rails::HTML::PermitScrubber#skip_node?` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`) ← `Rails::HTML::PermitScrubber#scrub` ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`) ← `block in traverse_conditionally_bottom_up` ← `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Integer#upto [c function]` ← `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`) ← `Loofah::Scrubber#traverse` ← `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `block in scrub!` ← `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Integer#upto [c function]` ← `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah::ScrubBehavior::Node#scrub!` ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Array#each` ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                 |
| 0.7% |      11 | `Module#extend_object [c function]` ← `Kernel#extend [c function]` ← `block (2 levels) in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Array#each` ← `block in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Hash#each [c function]` ← `Nokogiri::XML::Document#decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Nokogiri::XML::Node#children [c function]` ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`) ← `Loofah::Scrubber#traverse` ← `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `block in scrub!` ← `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Integer#upto [c function]` ← `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah::ScrubBehavior::Node#scrub!` ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Array#each` ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                     |
| 0.7% |      11 | `Rails::HTML::Sanitizer#properly_encode` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Array#each` ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
