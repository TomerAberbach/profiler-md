# Sampling profile

Collected 1,583 samples.

| Category         |     % | Samples |
| ---------------- | ----: | ------: |
| Native           | 60.3% |     954 |
| Third-party      | 35.5% |     562 |
| Unknown          |  3.5% |      55 |
| Standard library |  0.7% |      11 |
| Ours             |  0.1% |       1 |

Paths starting with `./` or `../` are relative to `/src/app/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
└── 1,582 samples (99.9%) <main> at ./profile.rb
    ├── … 1,474 samples (93.1%) ActionDispatch::Static#call at /usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb
    │   ├── … 1,460 samples (92.2%) ActiveSupport::Callbacks#run_callbacks at /usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb
    │   │   ├── … 1,359 samples (85.8%) AbstractController::Rendering#render at /usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/rendering.rb
    │   │   │   └── … 1,348 samples (85.2%) ActionView::TemplateRenderer#render at /usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb
    │   │   │       └── … 1,339 samples (84.6%) Kernel#public_send [c function]
    │   │   │           ├── 1,019 samples (64.4%) #<Class:0xffff7824ebb8>#_app_views_statuses_index_html_erb__1809193347984176_3112
    │   │   │           │   └── 1,017 samples (64.2%) Array#each
    │   │   │           │       ├── 745 samples (47.1%, self 1.5%) block in _app_views_statuses_index_html_erb__1809193347984176_3112
    │   │   │           │       │   ├── 591 samples (37.3%) ActionView::Helpers::SanitizeHelper#sanitize at /usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/sanitize_helper.rb
    │   │   │           │       │   │   └── 588 samples (37.1%) Rails::HTML::Concern::ComposedSanitize#sanitize at /usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb
    │   │   │           │       │   │       ├── 215 samples (13.6%) Rails::HTML::Concern::Serializer::UTF8Encode#serialize
    │   │   │           │       │   │       │   └── 208 samples (13.1%, self 0.7%) Rails::HTML::Sanitizer#properly_encode
    │   │   │           │       │   │       │       └── 197 samples (12.4%) Nokogiri::XML::DocumentFragment#to_html at /usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb
    │   │   │           │       │   │       │           ├── 182 samples (11.5%, self 0.9%) Nokogiri::XML::NodeSet#to_html at /usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb
    │   │   │           │       │   │       │           │   ├── 151 samples (9.5%, self 0.5%) Enumerable#map [c function]
    │   │   │           │       │   │       │           │   │   └── 143 samples (9.0%, self 1.5% globally) Nokogiri::XML::NodeSet#each at /usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb
    │   │   │           │       │   │       │           │   │       └── … 134 samples (8.5%, self 3.2% globally) (unknown) [c function]
    │   │   │           │       │   │       │           │   │           └── 132 samples (8.3%) block in to_html at /usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb …
    │   │   │           │       │   │       │           │   └── 9 samples (0.6%) Array#join [c function]
    │   │   │           │       │   │       │           └── 9 samples (0.6%, self 1.0% globally) Nokogiri::XML::Node#children [c function]
    │   │   │           │       │   │       ├── 203 samples (12.8%) Rails::HTML::Concern::Scrubber::SafeList#scrub …
    │   │   │           │       │   │       └── … 166 samples (10.5%) Loofah::HtmlFragmentBehavior::ClassMethods#parse at /usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb
    │   │   │           │       │   │           ├── 111 samples (7.0%, self 1.0%) Nokogiri::XML::DocumentFragment.new at /usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb
    │   │   │           │       │   │           │   ├── 81 samples (5.1%, self 0.6%) Nokogiri::HTML5::DocumentFragment#initialize at /usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb
    │   │   │           │       │   │           │   │   └── 69 samples (4.4%, self 4.0%) Nokogiri::Gumbo.fragment [c function]
    │   │   │           │       │   │           │   └── 14 samples (0.9%) Nokogiri::XML::DocumentFragment.native_new [c function] …
    │   │   │           │       │   │           └── 51 samples (3.2%, self 1.9%) Nokogiri::HTML4::Document.new [c function]
    │   │   │           │       │   │               └── 21 samples (1.3%) Loofah::DocumentDecorator#initialize at /usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb …
    │   │   │           │       │   └── 131 samples (8.3%) 6 more callees, led by (2.9%) ActionView::Helpers::UrlHelper#link_to at /usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/url_helper.rb
    │   │   │           │       ├── … 142 samples (9.0%) block (2 levels) in decorate at /usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb
    │   │   │           │       │   └── 140 samples (8.8%) Kernel#extend [c function]
    │   │   │           │       │       └── 134 samples (8.5%) Module#extend_object [c function]
    │   │   │           │       └── 123 samples (7.8%) 5 more callees, led by (4.5%) block in scrub_attributes at /usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb
    │   │   │           ├── … 267 samples (16.9%) ActiveSupport::NumberHelper#number_to_delimited at /usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper.rb
    │   │   │           │   └── 267 samples (16.9%) ActiveSupport::NumberHelper::NumberConverter.convert at /usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb …
    │   │   │           └── 46 samples (2.9%) #<Class:0xffff7824ebb8>#_app_views_layouts_application_html_erb___4602334727319372973_3936 …
    │   │   └── 95 samples (6.0%) 4 more callees, led by (5.7%) block in call at /usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/callbacks.rb
    │   └── 12 samples (0.8%) ActionDispatch::FileHandler#attempt …
    └── 105 samples (6.6%) 2 more callees, led by (6.4%) Kernel#require_relative [c function]
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|    % | Samples | Function                                                             | Location                                                                                            |
| ---: | ------: | -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 8.5% |     135 | `Module#extend_object [c function]`                                  | `<unknown>`                                                                                         |
| 4.0% |      63 | `Nokogiri::Gumbo.fragment [c function]`                              | `<unknown>`                                                                                         |
| 3.3% |      53 | `Nokogiri::XML::Node#html_standard_serialize [c function]`           | `<unknown>`                                                                                         |
| 3.2% |      51 | `(unknown) [c function]`                                             | `<unknown>`                                                                                         |
| 3.2% |      50 | `Digest::Base#<< [c function]`                                       | `<unknown>`                                                                                         |
| 2.3% |      37 | `block in decorate`                                                  | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`             |
| 2.0% |      31 | `Hash#merge [c function]`                                            | `<unknown>`                                                                                         |
| 1.9% |      30 | `Nokogiri::HTML4::Document.new [c function]`                         | `<unknown>`                                                                                         |
| 1.8% |      29 | `String#gsub! [c function]`                                          | `<unknown>`                                                                                         |
| 1.6% |      26 | `Kernel#dup [c function]`                                            | `<unknown>`                                                                                         |
| 1.5% |      24 | `Nokogiri::XML::NodeSet#each`                                        | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`             |
| 1.5% |      23 | `block in _app_views_statuses_index_html_erb__1809193347984176_3112` | `<unknown>`                                                                                         |
| 1.3% |      21 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options`   | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb` |
| 1.3% |      20 | `ActionView::OutputBuffer#<<`                                        | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/buffers.rb`                              |
| 1.3% |      20 | `String#split [c function]`                                          | `<unknown>`                                                                                         |
| 1.3% |      20 | `Hash#transform_keys [c function]`                                   | `<unknown>`                                                                                         |
| 1.3% |      20 | `String#encode [c function]`                                         | `<unknown>`                                                                                         |
| 1.1% |      18 | `Nokogiri::HTML5::Node#write_to`                                     | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`               |
| 1.1% |      17 | `Class#new [c function]`                                             | `<unknown>`                                                                                         |
| 1.1% |      17 | `Kernel.require [c function]`                                        | `<unknown>`                                                                                         |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|    % | Samples | Function                                                   | Location    |
| ---: | ------: | ---------------------------------------------------------- | ----------- |
| 8.5% |     135 | `Module#extend_object [c function]`                        | `<unknown>` |
| 4.0% |      63 | `Nokogiri::Gumbo.fragment [c function]`                    | `<unknown>` |
| 3.3% |      53 | `Nokogiri::XML::Node#html_standard_serialize [c function]` | `<unknown>` |
| 3.2% |      51 | `(unknown) [c function]`                                   | `<unknown>` |
| 3.2% |      50 | `Digest::Base#<< [c function]`                             | `<unknown>` |
| 2.0% |      31 | `Hash#merge [c function]`                                  | `<unknown>` |
| 1.9% |      30 | `Nokogiri::HTML4::Document.new [c function]`               | `<unknown>` |
| 1.8% |      29 | `String#gsub! [c function]`                                | `<unknown>` |
| 1.6% |      26 | `Kernel#dup [c function]`                                  | `<unknown>` |
| 1.3% |      20 | `String#split [c function]`                                | `<unknown>` |
| 1.3% |      20 | `Hash#transform_keys [c function]`                         | `<unknown>` |
| 1.3% |      20 | `String#encode [c function]`                               | `<unknown>` |
| 1.1% |      17 | `Class#new [c function]`                                   | `<unknown>` |
| 1.1% |      17 | `Kernel.require [c function]`                              | `<unknown>` |
| 1.1% |      17 | `Regexp#match? [c function]`                               | `<unknown>` |
| 1.1% |      17 | `Hash#except [c function]`                                 | `<unknown>` |
| 1.0% |      16 | `Nokogiri::XML::Node#children [c function]`                | `<unknown>` |
| 0.9% |      15 | `Hash#each [c function]`                                   | `<unknown>` |
| 0.9% |      15 | `Nokogiri::XML::Node#attribute_nodes [c function]`         | `<unknown>` |
| 0.9% |      15 | `String#gsub [c function]`                                 | `<unknown>` |

##### Third-party

|    % | Samples | Function                                                           | Location                                                                                            |
| ---: | ------: | ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| 2.3% |      37 | `block in decorate`                                                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`             |
| 1.5% |      24 | `Nokogiri::XML::NodeSet#each`                                      | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`             |
| 1.3% |      21 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb` |
| 1.3% |      20 | `ActionView::OutputBuffer#<<`                                      | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/buffers.rb`                              |
| 1.1% |      18 | `Nokogiri::HTML5::Node#write_to`                                   | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`               |
| 1.0% |      16 | `Nokogiri::XML::DocumentFragment.new`                              | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`    |
| 1.0% |      16 | `Nokogiri::XML::Document#decorators`                               | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`             |
| 0.9% |      15 | `Nokogiri::XML::NodeSet#to_html`                                   | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`             |
| 0.9% |      14 | `Loofah::Scrubber#traverse_conditionally_bottom_up`                | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`                                       |
| 0.8% |      12 | `I18n::Backend::Base#translate`                                    | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb`                                       |
| 0.8% |      12 | `block (2 levels) in translate`                                    | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`                                  |
| 0.7% |      11 | `Rails::HTML::Sanitizer#properly_encode`                           | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`                     |
| 0.6% |      10 | `Nokogiri::HTML5::DocumentFragment#initialize`                     | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb`  |
| 0.6% |       9 | `block in each`                                                    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`             |
| 0.5% |       8 | `Nokogiri::XML::Node#serialize`                                    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`                 |
| 0.4% |       7 | `Rails::HTML::Concern::Serializer::UTF8Encode#serialize`           | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`                     |
| 0.4% |       7 | `Rails::HTML::PermitScrubber#scrub`                                | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`                     |
| 0.4% |       7 | `Loofah::ScrubBehavior::Node#scrub!`                               | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                       |
| 0.4% |       7 | `block in scrub_attributes`                                        | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`                     |
| 0.4% |       7 | `ActionView::Helpers::TagHelper::TagBuilder#content_tag_string`    | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/tag_helper.rb`                   |

##### Unknown

|    % | Samples | Function                                                                        | Location    |
| ---: | ------: | ------------------------------------------------------------------------------- | ----------- |
| 1.5% |      23 | `block in _app_views_statuses_index_html_erb__1809193347984176_3112`            | `<unknown>` |
| 0.8% |      12 | `Array#each`                                                                    | `<unknown>` |
| 0.1% |       2 | `ActiveSupport::NumberHelper::NumberConverter#namespace`                        | `<unknown>` |
| 0.1% |       2 | `ActionView::Helpers::ControllerHelper#response`                                | `<unknown>` |
| 0.1% |       1 | `Array#map`                                                                     | `<unknown>` |
| 0.1% |       1 | `Hash#initialize`                                                               | `<unknown>` |
| 0.1% |       1 | `Array#select`                                                                  | `<unknown>` |
| 0.1% |       1 | `<compiled>`                                                                    | `<unknown>` |
| 0.1% |       1 | `Time#initialize`                                                               | `<unknown>` |
| 0.1% |       1 | `Kernel#Float`                                                                  | `<unknown>` |
| 0.1% |       1 | `Integer#times`                                                                 | `<unknown>` |
| 0.1% |       1 | `ActionController::Base#default_url_options`                                    | `<unknown>` |
| 0.1% |       1 | `block (2 levels) in _app_views_statuses_index_html_erb__1809193347984176_3112` | `<unknown>` |
| 0.1% |       1 | `ActionController::Base._renderers`                                             | `<unknown>` |
| 0.1% |       1 | `AbstractController::Base.config`                                               | `<unknown>` |
| 0.1% |       1 | `IO#readline`                                                                   | `<unknown>` |
| 0.1% |       1 | `ActionDispatch::Callbacks#__callbacks`                                         | `<unknown>` |
| 0.1% |       1 | `ActionView::LookupContext::Accessors#formats=`                                 | `<unknown>` |
| 0.1% |       1 | `ActionController::Metal#session`                                               | `<unknown>` |
| 0.1% |       1 | `String#unpack`                                                                 | `<unknown>` |

#### Lines

Lines with the largest contribution to each function's self samples.

##### `block in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`)

|      % | Samples | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------------- |
| 100.0% |      37 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:417` |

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

##### `Nokogiri::XML::DocumentFragment.new` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`)

|      % | Samples | Location                                                                                            |
| -----: | ------: | --------------------------------------------------------------------------------------------------- |
| 100.0% |      16 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb:46` |

##### `Nokogiri::XML::Document#decorators` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`)

|      % | Samples | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------------- |
| 100.0% |      16 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:372` |

##### `Nokogiri::XML::NodeSet#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`)

|      % | Samples | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------------- |
| 100.0% |      15 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:356` |

##### `Loofah::Scrubber#traverse_conditionally_bottom_up` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`)

|      % | Samples | Location                                                          |
| -----: | ------: | ----------------------------------------------------------------- |
| 100.0% |      14 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb:138` |

##### `I18n::Backend::Base#translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb`)

|      % | Samples | Location                                                         |
| -----: | ------: | ---------------------------------------------------------------- |
| 100.0% |      12 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb:69` |

##### `block (2 levels) in translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`)

|      % | Samples | Location                                                              |
| -----: | ------: | --------------------------------------------------------------------- |
| 100.0% |      12 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:63` |

##### `Array#each` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |      12 | 231      |

##### `Rails::HTML::Sanitizer#properly_encode` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`)

|      % | Samples | Location                                                                           |
| -----: | ------: | ---------------------------------------------------------------------------------- |
| 100.0% |      11 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:34` |

##### `Nokogiri::HTML5::DocumentFragment#initialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb`)

|      % | Samples | Location                                                                                               |
| -----: | ------: | ------------------------------------------------------------------------------------------------------ |
| 100.0% |      10 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:171` |

##### `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`)

|      % | Samples | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------------- |
| 100.0% |       9 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:238` |

##### `Nokogiri::XML::Node#serialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`)

|      % | Samples | Location                                                                                 |
| -----: | ------: | ---------------------------------------------------------------------------------------- |
| 100.0% |       8 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1435` |

##### `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`)

|      % | Samples | Location                                                                            |
| -----: | ------: | ----------------------------------------------------------------------------------- |
| 100.0% |       7 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:193` |

##### `Rails::HTML::PermitScrubber#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`)

|      % | Samples | Location                                                                           |
| -----: | ------: | ---------------------------------------------------------------------------------- |
| 100.0% |       7 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:80` |

##### `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

|      % | Samples | Location                                                         |
| -----: | ------: | ---------------------------------------------------------------- |
| 100.0% |       7 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:48` |

##### `block in scrub_attributes` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`)

|      % | Samples | Location                                                                            |
| -----: | ------: | ----------------------------------------------------------------------------------- |
| 100.0% |       7 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:120` |

##### `ActionView::Helpers::TagHelper::TagBuilder#content_tag_string` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/tag_helper.rb`)

|      % | Samples | Location                                                                              |
| -----: | ------: | ------------------------------------------------------------------------------------- |
| 100.0% |       7 | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/tag_helper.rb:233` |

##### `ActiveSupport::NumberHelper::NumberConverter#namespace` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       2 | 14       |

##### `ActionView::Helpers::ControllerHelper#response` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       2 | 18       |

##### `Array#map` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 251      |

##### `Hash#initialize` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 39       |

##### `Array#select` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 276      |

##### `<compiled>` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 4        |

##### `Time#initialize` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 453      |

##### `Kernel#Float` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 199      |

##### `Integer#times` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 261      |

##### `ActionController::Base#default_url_options` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 100      |

##### `block (2 levels) in _app_views_statuses_index_html_erb__1809193347984176_3112` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 19       |

##### `ActionController::Base._renderers` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 43       |

##### `AbstractController::Base.config` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 49       |

##### `IO#readline` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 135      |

##### `ActionDispatch::Callbacks#__callbacks` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 70       |

##### `ActionView::LookupContext::Accessors#formats=` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 34       |

##### `ActionController::Metal#session` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 176      |

##### `String#unpack` (`<unknown>`)

|      % | Samples | Location |
| -----: | ------: | -------- |
| 100.0% |       1 | 26       |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `Module#extend_object [c function]` (`<unknown>`)

|      % | Samples | Caller                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |     135 | `Kernel#extend [c function]` | `<unknown>` |

##### `Nokogiri::Gumbo.fragment [c function]` (`<unknown>`)

|      % | Samples | Caller                                         | Location                                                                                           |
| -----: | ------: | ---------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% |      63 | `Nokogiri::HTML5::DocumentFragment#initialize` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb` |

##### `Nokogiri::XML::Node#html_standard_serialize [c function]` (`<unknown>`)

|      % | Samples | Caller                           | Location                                                                              |
| -----: | ------: | -------------------------------- | ------------------------------------------------------------------------------------- |
| 100.0% |      53 | `Nokogiri::HTML5::Node#write_to` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb` |

##### `(unknown) [c function]` (`<unknown>`)

|     % | Samples | Caller                                 | Location                                                                                |
| ----: | ------: | -------------------------------------- | --------------------------------------------------------------------------------------- |
| 35.3% |      18 | `Kernel.require [c function]`          | `<unknown>`                                                                             |
| 33.3% |      17 | `Kernel#require_relative [c function]` | `<unknown>`                                                                             |
| 25.5% |      13 | `Array#each`                           | `<unknown>`                                                                             |
|  3.9% |       2 | `block in each`                        | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |
|  2.0% |       1 | `Kernel#require [c function]`          | `<unknown>`                                                                             |

##### `Digest::Base#<< [c function]` (`<unknown>`)

|      % | Samples | Caller                 | Location                                             |
| -----: | ------: | ---------------------- | ---------------------------------------------------- |
| 100.0% |      50 | `block in digest_body` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb` |

##### `block in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |      37 | `Hash#each [c function]` | `<unknown>` |

##### `Hash#merge [c function]` (`<unknown>`)

|     % | Samples | Caller                                                                                        | Location                                                                                            |
| ----: | ------: | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 67.7% |      21 | `I18n::Backend::Fallbacks#translate`                                                          | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`                                  |
| 19.4% |       6 | `ActiveSupport::NumberHelper::NumberConverter#options`                                        | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb` |
| 12.9% |       4 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`                |

##### `Nokogiri::HTML4::Document.new [c function]` (`<unknown>`)

|      % | Samples | Caller                                             | Location                                                      |
| -----: | ------: | -------------------------------------------------- | ------------------------------------------------------------- |
| 100.0% |      30 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |

##### `String#gsub! [c function]` (`<unknown>`)

|     % | Samples | Caller                                                          | Location                                                                                                         |
| ----: | ------: | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| 48.3% |      14 | `Loofah::HTML5::Scrub.allowed_uri?`                             | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                                                 |
| 41.4% |      12 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_to_delimited_converter.rb` |
| 10.3% |       3 | `Loofah::HTML5::Scrub.scrub_uri_attribute`                      | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                                                 |

##### `Kernel#dup [c function]` (`<unknown>`)

|     % | Samples | Caller                                                                | Location                                                                                            |
| ----: | ------: | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 34.6% |       9 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options`    | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb` |
| 34.6% |       9 | `ActiveSupport::NumberHelper::NumberConverter#default_format_options` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb` |
| 23.1% |       6 | `ActionController::UrlFor#url_options`                                | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/url_for.rb`                  |
|  7.7% |       2 | `ActionDispatch::Journey::Format#evaluate`                            | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/visitors.rb`                 |

##### `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`)

|     % | Samples | Caller                                              | Location                                                      |
| ----: | ------: | --------------------------------------------------- | ------------------------------------------------------------- |
| 58.3% |      14 | `Loofah::ScrubBehavior::NodeSet#scrub!`             | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |
| 37.5% |       9 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb` |
|  4.2% |       1 | `Enumerable#map [c function]`                       | `<unknown>`                                                   |

##### `block in _app_views_statuses_index_html_erb__1809193347984176_3112` (`<unknown>`)

|      % | Samples | Caller       | Location    |
| -----: | ------: | ------------ | ----------- |
| 100.0% |      23 | `Array#each` | `<unknown>` |

##### `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb`)

|      % | Samples | Caller                                                        | Location                                                                                            |
| -----: | ------: | ------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 100.0% |      21 | `ActiveSupport::NumberHelper::NumberConverter#format_options` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb` |

##### `ActionView::OutputBuffer#<<` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/buffers.rb`)

|     % | Samples | Caller                                                                                       | Location    |
| ----: | ------: | -------------------------------------------------------------------------------------------- | ----------- |
| 75.0% |      15 | `block in _app_views_statuses_index_html_erb__1809193347984176_3112`                         | `<unknown>` |
| 25.0% |       5 | `#<Class:0xffff7824ebb8>#_app_views_layouts_application_html_erb___4602334727319372973_3936` | `<unknown>` |

##### `String#split [c function]` (`<unknown>`)

|     % | Samples | Caller                                                          | Location                                                                                                         |
| ----: | ------: | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| 55.0% |      11 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_to_delimited_converter.rb` |
| 40.0% |       8 | `Loofah::HTML5::Scrub.scrub_uri_attribute`                      | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                                                 |
|  5.0% |       1 | `block (2 levels) in replace_require`                           | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb`                                                                      |

##### `Hash#transform_keys [c function]` (`<unknown>`)

|      % | Samples | Caller                | Location                                                                                |
| -----: | ------: | --------------------- | --------------------------------------------------------------------------------------- |
| 100.0% |      20 | `Hash#symbolize_keys` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/core_ext/hash/keys.rb` |

##### `String#encode [c function]` (`<unknown>`)

|     % | Samples | Caller                              | Location                                                                              |
| ----: | ------: | ----------------------------------- | ------------------------------------------------------------------------------------- |
| 95.0% |      19 | `Nokogiri::HTML5::Node#write_to`    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb` |
|  5.0% |       1 | `Loofah::HTML5::Scrub.allowed_uri?` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                      |

##### `Nokogiri::HTML5::Node#write_to` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`)

|      % | Samples | Caller                          | Location                                                                            |
| -----: | ------: | ------------------------------- | ----------------------------------------------------------------------------------- |
| 100.0% |      18 | `Nokogiri::XML::Node#serialize` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb` |

##### `Class#new [c function]` (`<unknown>`)

|     % | Samples | Caller                                                 | Location                                                                                            |
| ----: | ------: | ------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| 41.2% |       7 | `Rails::HTML::Concern::Scrubber::SafeList#scrub`       | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`                     |
| 11.8% |       2 | `Nokogiri::HTML5::Node#write_to`                       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`               |
|  5.9% |       1 | `ActiveSupport::Messages::Rotator#build_rotation`      | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/messages/rotator.rb`               |
|  5.9% |       1 | `ActiveSupport::NumberHelper::NumberConverter.convert` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb` |
|  5.9% |       1 | `block in recognize`                                   | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`                   |

##### `Kernel.require [c function]` (`<unknown>`)

|      % | Samples | Caller                                | Location                                    |
| -----: | ------: | ------------------------------------- | ------------------------------------------- |
| 100.0% |      17 | `block (2 levels) in replace_require` | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb` |

##### `Regexp#match? [c function]` (`<unknown>`)

|     % | Samples | Caller                                                       | Location                                                                                   |
| ----: | ------: | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| 52.9% |       9 | `String#blank?`                                              | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/core_ext/object/blank.rb` |
| 35.3% |       6 | `ActionView::Helpers::TagHelper#ensure_valid_html5_tag_name` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/tag_helper.rb`          |
| 11.8% |       2 | `Loofah::HTML5::Scrub.scrub_uri_attribute`                   | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                           |

##### `Hash#except [c function]` (`<unknown>`)

|      % | Samples | Caller               | Location                                               |
| -----: | ------: | -------------------- | ------------------------------------------------------ |
| 100.0% |      17 | `I18n::Utils.except` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/utils.rb` |

##### `Nokogiri::XML::Node#children [c function]` (`<unknown>`)

|     % | Samples | Caller                                              | Location                                                                                         |
| ----: | ------: | --------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 37.5% |       6 | `Nokogiri::XML::DocumentFragment#to_html`           | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb` |
| 31.3% |       5 | `Loofah::ScrubBehavior::Node#scrub!`                | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                    |
| 31.3% |       5 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`                                    |

##### `Nokogiri::XML::DocumentFragment.new` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`)

|      % | Samples | Caller                                             | Location                                                      |
| -----: | ------: | -------------------------------------------------- | ------------------------------------------------------------- |
| 100.0% |      16 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |

##### `Nokogiri::XML::Document#decorators` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`)

|      % | Samples | Caller                                 | Location                                                      |
| -----: | ------: | -------------------------------------- | ------------------------------------------------------------- |
| 100.0% |      16 | `Loofah::DocumentDecorator#initialize` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |

##### `Hash#each [c function]` (`<unknown>`)

|     % | Samples | Caller                                            | Location                                                                                  |
| ----: | ------: | ------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 93.3% |      14 | `Nokogiri::XML::Document#decorate`                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`   |
|  6.7% |       1 | `ActiveSupport::Notifications::Fanout#groups_for` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/fanout.rb` |

##### `Nokogiri::XML::Node#attribute_nodes [c function]` (`<unknown>`)

|     % | Samples | Caller                                                   | Location                                                                            |
| ----: | ------: | -------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| 80.0% |      12 | `Rails::HTML::PermitScrubber#scrub_attributes`           | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`     |
| 13.3% |       2 | `Nokogiri::XML::Node#attributes`                         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb` |
|  6.7% |       1 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                    |

##### `String#gsub [c function]` (`<unknown>`)

|     % | Samples | Caller                                                              | Location                                                                                |
| ----: | ------: | ------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 33.3% |       5 | `block in force_correct_attribute_escaping!`                        | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                        |
| 26.7% |       4 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape_segment` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router/utils.rb` |
| 20.0% |       3 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape`         | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router/utils.rb` |
| 13.3% |       2 | `Loofah::HTML5::Scrub.decode_numeric_character_references`          | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                        |
|  6.7% |       1 | `block in <module:Utils>`                                           | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/utils.rb`                                   |

##### `Nokogiri::XML::NodeSet#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`)

|      % | Samples | Caller                                    | Location                                                                                         |
| -----: | ------: | ----------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |      15 | `Nokogiri::XML::DocumentFragment#to_html` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb` |

##### `Loofah::Scrubber#traverse_conditionally_bottom_up` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`)

|     % | Samples | Caller                                      | Location                                                      |
| ----: | ------: | ------------------------------------------- | ------------------------------------------------------------- |
| 57.1% |       8 | `block in traverse_conditionally_bottom_up` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb` |
| 42.9% |       6 | `Loofah::Scrubber#traverse`                 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb` |

##### `I18n::Backend::Base#translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb`)

|      % | Samples | Caller                          | Location                                                           |
| -----: | ------: | ------------------------------- | ------------------------------------------------------------------ |
| 100.0% |      12 | `block (2 levels) in translate` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb` |

##### `block (2 levels) in translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`)

|      % | Samples | Caller                      | Location    |
| -----: | ------: | --------------------------- | ----------- |
| 100.0% |      12 | `Kernel#catch [c function]` | `<unknown>` |

##### `Array#each` (`<unknown>`)

|     % | Samples | Caller                                                                              | Location                                                                                |
| ----: | ------: | ----------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 16.7% |       2 | `block in decorate`                                                                 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |
| 16.7% |       2 | `ActionDispatch::Journey::Format#evaluate`                                          | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/visitors.rb`     |
| 16.7% |       2 | `Enumerable#detect [c function]`                                                    | `<unknown>`                                                                             |
|  8.3% |       1 | `#<Class:0xffff7824ebb8>#_app_views_statuses_index_html_erb__1809193347984176_3112` | `<unknown>`                                                                             |
|  8.3% |       1 | `Enumerable#each_with_object [c function]`                                          | `<unknown>`                                                                             |

##### `Rails::HTML::Sanitizer#properly_encode` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`)

|      % | Samples | Caller                                                   | Location                                                                        |
| -----: | ------: | -------------------------------------------------------- | ------------------------------------------------------------------------------- |
| 100.0% |      11 | `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb` |

##### `Nokogiri::HTML5::DocumentFragment#initialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb`)

|      % | Samples | Caller                                | Location                                                                                         |
| -----: | ------: | ------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |      10 | `Nokogiri::XML::DocumentFragment.new` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb` |

##### `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`)

|      % | Samples | Caller                      | Location    |
| -----: | ------: | --------------------------- | ----------- |
| 100.0% |       9 | `Integer#upto [c function]` | `<unknown>` |

##### `Nokogiri::XML::Node#serialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`)

|      % | Samples | Caller                          | Location                                                                            |
| -----: | ------: | ------------------------------- | ----------------------------------------------------------------------------------- |
| 100.0% |       8 | `Nokogiri::XML::Node#to_format` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb` |

##### `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`)

|      % | Samples | Caller                                            | Location                                                                        |
| -----: | ------: | ------------------------------------------------- | ------------------------------------------------------------------------------- |
| 100.0% |       7 | `Rails::HTML::Concern::ComposedSanitize#sanitize` | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb` |

##### `Rails::HTML::PermitScrubber#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`)

|      % | Samples | Caller                                              | Location                                                      |
| -----: | ------: | --------------------------------------------------- | ------------------------------------------------------------- |
| 100.0% |       7 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb` |

##### `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

|     % | Samples | Caller                                           | Location                                                                        |
| ----: | ------: | ------------------------------------------------ | ------------------------------------------------------------------------------- |
| 85.7% |       6 | `Rails::HTML::Concern::Scrubber::SafeList#scrub` | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb` |
| 14.3% |       1 | `block in scrub!`                                | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                   |

##### `block in scrub_attributes` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`)

|      % | Samples | Caller       | Location    |
| -----: | ------: | ------------ | ----------- |
| 100.0% |       7 | `Array#each` | `<unknown>` |

##### `ActionView::Helpers::TagHelper::TagBuilder#content_tag_string` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/tag_helper.rb`)

|      % | Samples | Caller                                       | Location                                                                          |
| -----: | ------: | -------------------------------------------- | --------------------------------------------------------------------------------- |
| 100.0% |       7 | `ActionView::Helpers::TagHelper#content_tag` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/tag_helper.rb` |

##### `ActiveSupport::NumberHelper::NumberConverter#namespace` (`<unknown>`)

|     % | Samples | Caller                                                                | Location                                                                                            |
| ----: | ------: | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 50.0% |       1 | `ActiveSupport::NumberHelper::NumberConverter#default_format_options` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb` |
| 50.0% |       1 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options`    | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb` |

##### `ActionView::Helpers::ControllerHelper#response` (`<unknown>`)

|      % | Samples | Caller                                                          | Location                                                                                |
| -----: | ------: | --------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 100.0% |       2 | `ActionView::Helpers::AssetTagHelper#send_preload_links_header` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/asset_tag_helper.rb` |

##### `Array#map` (`<unknown>`)

|      % | Samples | Caller                                                    | Location                                                                                |
| -----: | ------: | --------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 100.0% |       1 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/asset_tag_helper.rb` |

##### `Hash#initialize` (`<unknown>`)

|      % | Samples | Caller                                         | Location                                                                             |
| -----: | ------: | ---------------------------------------------- | ------------------------------------------------------------------------------------ |
| 100.0% |       1 | `ActiveSupport::InheritableOptions#initialize` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/ordered_options.rb` |

##### `Array#select` (`<unknown>`)

|      % | Samples | Caller                                                      | Location                                                                         |
| -----: | ------: | ----------------------------------------------------------- | -------------------------------------------------------------------------------- |
| 100.0% |       1 | `ActionView::FileSystemResolver#filter_and_sort_by_details` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template/resolver.rb` |

##### `<compiled>` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |       1 | `Kernel#eval [c function]` | `<unknown>` |

##### `Time#initialize` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |       1 | `Class#new [c function]` | `<unknown>` |

##### `Kernel#Float` (`<unknown>`)

|      % | Samples | Caller                                          | Location                                                                             |
| -----: | ------: | ----------------------------------------------- | ------------------------------------------------------------------------------------ |
| 100.0% |       1 | `ActionView::Helpers::NumberHelper#parse_float` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/number_helper.rb` |

##### `Integer#times` (`<unknown>`)

|      % | Samples | Caller                                                                                                     | Location                                                                             |
| -----: | ------: | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| 100.0% |       1 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#parameterize_args` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb` |

##### `ActionController::Base#default_url_options` (`<unknown>`)

|      % | Samples | Caller                                                        | Location                                                                           |
| -----: | ------: | ------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 100.0% |       1 | `ActionDispatch::Routing::UrlFor#optimize_routes_generation?` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/url_for.rb` |

##### `block (2 levels) in _app_views_statuses_index_html_erb__1809193347984176_3112` (`<unknown>`)

|      % | Samples | Caller       | Location    |
| -----: | ------: | ------------ | ----------- |
| 100.0% |       1 | `Array#each` | `<unknown>` |

##### `ActionController::Base._renderers` (`<unknown>`)

|      % | Samples | Caller                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |       1 | `ActionController::Base#_renderers` | `<unknown>` |

##### `AbstractController::Base.config` (`<unknown>`)

|      % | Samples | Caller                                            | Location    |
| -----: | ------: | ------------------------------------------------- | ----------- |
| 100.0% |       1 | `ActionController::Base.default_static_extension` | `<unknown>` |

##### `IO#readline` (`<unknown>`)

|      % | Samples | Caller          | Location                                                   |
| -----: | ------: | --------------- | ---------------------------------------------------------- |
| 100.0% |       1 | `block in data` | `/usr/local/lib/ruby/3.4.0/rubygems/stub_specification.rb` |

##### `ActionDispatch::Callbacks#__callbacks` (`<unknown>`)

|      % | Samples | Caller                                   | Location                                                                       |
| -----: | ------: | ---------------------------------------- | ------------------------------------------------------------------------------ |
| 100.0% |       1 | `ActiveSupport::Callbacks#run_callbacks` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb` |

##### `ActionView::LookupContext::Accessors#formats=` (`<unknown>`)

|      % | Samples | Caller                               | Location                                                                      |
| -----: | ------: | ------------------------------------ | ----------------------------------------------------------------------------- |
| 100.0% |       1 | `ActionView::LookupContext#formats=` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/lookup_context.rb` |

##### `ActionController::Metal#session` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                                                                                              |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `ActionController::RequestForgeryProtection#protect_against_forgery?` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/request_forgery_protection.rb` |

##### `String#unpack` (`<unknown>`)

|      % | Samples | Caller           | Location                                                                         |
| -----: | ------: | ---------------- | -------------------------------------------------------------------------------- |
| 100.0% |       1 | `block in parse` | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb` |

### Total samples

Functions with the most samples collected within the function and its callees.

|     % | Samples | Function                                 | Location                                                                                       |
| ----: | ------: | ---------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 99.9% |   1,582 | `<main>`                                 | `./profile.rb`                                                                                 |
| 93.2% |   1,476 | `ActionDispatch::SSL#call`               | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb`              |
| 93.2% |   1,476 | `ActionDispatch::AssumeSSL#call`         | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/assume_ssl.rb`       |
| 93.2% |   1,476 | `Rails::Engine#call`                     | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/engine.rb`                                  |
| 93.1% |   1,474 | `ActionDispatch::Static#call`            | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb`           |
| 93.1% |   1,474 | `Rack::Sendfile#call`                    | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb`                                       |
| 92.4% |   1,462 | `ActiveSupport::Callbacks#run_callbacks` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb`                 |
| 92.4% |   1,462 | `Rails::Rack::Logger#call`               | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb`                             |
| 92.4% |   1,462 | `Rails::Rack::SilenceRequest#call`       | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/silence_request.rb`                    |
| 92.4% |   1,462 | `ActionDispatch::RemoteIp#call`          | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/remote_ip.rb`        |
| 92.4% |   1,462 | `ActionDispatch::RequestId#call`         | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb`       |
| 92.4% |   1,462 | `Rack::MethodOverride#call`              | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb`                                |
| 92.4% |   1,462 | `Rack::Runtime#call`                     | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb`                                        |
| 92.4% |   1,462 | `ActionDispatch::Executor#call`          | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/executor.rb`         |
| 92.3% |   1,461 | `Rails::Rack::Logger#call_app`           | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb`                             |
| 92.2% |   1,460 | `ActionDispatch::Callbacks#call`         | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/callbacks.rb`        |
| 92.2% |   1,460 | `ActionDispatch::DebugExceptions#call`   | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/debug_exceptions.rb` |
| 92.2% |   1,460 | `ActionDispatch::ShowExceptions#call`    | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/show_exceptions.rb`  |
| 92.2% |   1,459 | `ActionDispatch::Cookies#call`           | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb`          |
| 92.2% |   1,459 | `block in call`                          | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/callbacks.rb`        |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|     % | Samples | Function                                                   | Location    |
| ----: | ------: | ---------------------------------------------------------- | ----------- |
| 84.6% |   1,339 | `Kernel#public_send [c function]`                          | `<unknown>` |
| 30.1% |     476 | `Integer#upto [c function]`                                | `<unknown>` |
| 13.8% |     218 | `(unknown) [c function]`                                   | `<unknown>` |
| 13.3% |     210 | `Hash#each [c function]`                                   | `<unknown>` |
| 10.1% |     160 | `Enumerable#map [c function]`                              | `<unknown>` |
|  8.9% |     141 | `Kernel#extend [c function]`                               | `<unknown>` |
|  8.8% |     139 | `Kernel#catch [c function]`                                | `<unknown>` |
|  8.5% |     135 | `Module#extend_object [c function]`                        | `<unknown>` |
|  8.2% |     130 | `Nokogiri::XML::Node#children [c function]`                | `<unknown>` |
|  6.4% |     101 | `Kernel#require_relative [c function]`                     | `<unknown>` |
|  5.2% |      83 | `Nokogiri::Gumbo.fragment [c function]`                    | `<unknown>` |
|  4.2% |      66 | `Class#new [c function]`                                   | `<unknown>` |
|  3.6% |      57 | `Nokogiri::XML::Node#attribute_nodes [c function]`         | `<unknown>` |
|  3.6% |      57 | `Kernel.require [c function]`                              | `<unknown>` |
|  3.4% |      54 | `Array#each [c function]`                                  | `<unknown>` |
|  3.3% |      53 | `Nokogiri::XML::Node#html_standard_serialize [c function]` | `<unknown>` |
|  3.2% |      51 | `Nokogiri::HTML4::Document.new [c function]`               | `<unknown>` |
|  3.2% |      50 | `BasicObject#instance_exec [c function]`                   | `<unknown>` |
|  3.2% |      50 | `Digest::Base#<< [c function]`                             | `<unknown>` |
|  2.9% |      46 | `Method#call [c function]`                                 | `<unknown>` |

##### Third-party

|     % | Samples | Function                                     | Location                                                                                       |
| ----: | ------: | -------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 93.2% |   1,476 | `ActionDispatch::SSL#call`                   | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb`              |
| 93.2% |   1,476 | `ActionDispatch::AssumeSSL#call`             | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/assume_ssl.rb`       |
| 93.2% |   1,476 | `Rails::Engine#call`                         | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/engine.rb`                                  |
| 93.1% |   1,474 | `ActionDispatch::Static#call`                | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb`           |
| 93.1% |   1,474 | `Rack::Sendfile#call`                        | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb`                                       |
| 92.4% |   1,462 | `ActiveSupport::Callbacks#run_callbacks`     | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb`                 |
| 92.4% |   1,462 | `Rails::Rack::Logger#call`                   | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb`                             |
| 92.4% |   1,462 | `Rails::Rack::SilenceRequest#call`           | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/silence_request.rb`                    |
| 92.4% |   1,462 | `ActionDispatch::RemoteIp#call`              | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/remote_ip.rb`        |
| 92.4% |   1,462 | `ActionDispatch::RequestId#call`             | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb`       |
| 92.4% |   1,462 | `Rack::MethodOverride#call`                  | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb`                                |
| 92.4% |   1,462 | `Rack::Runtime#call`                         | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb`                                        |
| 92.4% |   1,462 | `ActionDispatch::Executor#call`              | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/executor.rb`         |
| 92.3% |   1,461 | `Rails::Rack::Logger#call_app`               | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb`                             |
| 92.2% |   1,460 | `ActionDispatch::Callbacks#call`             | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/callbacks.rb`        |
| 92.2% |   1,460 | `ActionDispatch::DebugExceptions#call`       | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/debug_exceptions.rb` |
| 92.2% |   1,460 | `ActionDispatch::ShowExceptions#call`        | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/show_exceptions.rb`  |
| 92.2% |   1,459 | `ActionDispatch::Cookies#call`               | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb`          |
| 92.2% |   1,459 | `block in call`                              | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/callbacks.rb`        |
| 92.0% |   1,456 | `Rack::Session::Abstract::Persisted#context` | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb`                    |

##### Unknown

|     % | Samples | Function                                                                                     | Location    |
| ----: | ------: | -------------------------------------------------------------------------------------------- | ----------- |
| 91.3% |   1,446 | `Array#each`                                                                                 | `<unknown>` |
| 81.7% |   1,293 | `#<Class:0xffff7824ebb8>#_app_views_statuses_index_html_erb__1809193347984176_3112`          | `<unknown>` |
| 81.5% |   1,290 | `block in _app_views_statuses_index_html_erb__1809193347984176_3112`                         | `<unknown>` |
|  2.9% |      46 | `#<Class:0xffff7824ebb8>#_app_views_layouts_application_html_erb___4602334727319372973_3936` | `<unknown>` |
|  1.4% |      22 | `ActionController::Base::HelperMethods#form_authenticity_token`                              | `<unknown>` |
|  0.8% |      12 | `Kernel#require`                                                                             | `<unknown>` |
|  0.8% |      12 | `Integer#times`                                                                              | `<unknown>` |
|  0.5% |       8 | `block (2 levels) in _app_views_statuses_index_html_erb__1809193347984176_3112`              | `<unknown>` |
|  0.4% |       7 | `Rails::Railtie.config`                                                                      | `<unknown>` |
|  0.4% |       6 | `Array#map`                                                                                  | `<unknown>` |
|  0.3% |       4 | `<compiled>`                                                                                 | `<unknown>` |
|  0.2% |       3 | `Kernel#tap`                                                                                 | `<unknown>` |
|  0.2% |       3 | `ActionView::ViewPaths#template_exists?`                                                     | `<unknown>` |
|  0.2% |       3 | `ActionController::Metal#content_type=`                                                      | `<unknown>` |
|  0.2% |       3 | `ActionController::Base::HelperMethods#protect_against_forgery?`                             | `<unknown>` |
|  0.1% |       2 | `ActionView::ViewPaths#formats=`                                                             | `<unknown>` |
|  0.1% |       2 | `ActiveSupport::NumberHelper::NumberConverter#namespace`                                     | `<unknown>` |
|  0.1% |       2 | `ActionController::Base#allow_forgery_protection`                                            | `<unknown>` |
|  0.1% |       2 | `Kernel#loop`                                                                                | `<unknown>` |
|  0.1% |       2 | `ActionView::Helpers::ControllerHelper#response`                                             | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `ActionDispatch::SSL#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb`)

|      % | Samples | Caller                           | Location                                                                                 |
| -----: | ------: | -------------------------------- | ---------------------------------------------------------------------------------------- |
| 100.0% |   1,476 | `ActionDispatch::AssumeSSL#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/assume_ssl.rb` |

##### `ActionDispatch::AssumeSSL#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/assume_ssl.rb`)

|      % | Samples | Caller               | Location                                                      |
| -----: | ------: | -------------------- | ------------------------------------------------------------- |
| 100.0% |   1,476 | `Rails::Engine#call` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/engine.rb` |

##### `Rails::Engine#call` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/engine.rb`)

|      % | Samples | Caller   | Location       |
| -----: | ------: | -------- | -------------- |
| 100.0% |   1,476 | `<main>` | `./profile.rb` |

##### `ActionDispatch::Static#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb`)

|      % | Samples | Caller                | Location                                                 |
| -----: | ------: | --------------------- | -------------------------------------------------------- |
| 100.0% |   1,474 | `Rack::Sendfile#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb` |

##### `Rack::Sendfile#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb`)

|      % | Samples | Caller                     | Location                                                                          |
| -----: | ------: | -------------------------- | --------------------------------------------------------------------------------- |
| 100.0% |   1,474 | `ActionDispatch::SSL#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb` |

##### `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb`)

|     % | Samples | Caller                                         | Location                                                                                |
| ----: | ------: | ---------------------------------------------- | --------------------------------------------------------------------------------------- |
| 99.9% |   1,460 | `ActionDispatch::Callbacks#call`               | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/callbacks.rb` |
| 93.6% |   1,369 | `AbstractController::Callbacks#process_action` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`        |
|  0.1% |       2 | `ActiveSupport::ExecutionWrapper#complete`     | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/execution_wrapper.rb`  |

##### `Rails::Rack::Logger#call` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb`)

|      % | Samples | Caller                             | Location                                                                    |
| -----: | ------: | ---------------------------------- | --------------------------------------------------------------------------- |
| 100.0% |   1,462 | `Rails::Rack::SilenceRequest#call` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/silence_request.rb` |

##### `Rails::Rack::SilenceRequest#call` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/silence_request.rb`)

|      % | Samples | Caller                          | Location                                                                                |
| -----: | ------: | ------------------------------- | --------------------------------------------------------------------------------------- |
| 100.0% |   1,462 | `ActionDispatch::RemoteIp#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/remote_ip.rb` |

##### `ActionDispatch::RemoteIp#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/remote_ip.rb`)

|      % | Samples | Caller                           | Location                                                                                 |
| -----: | ------: | -------------------------------- | ---------------------------------------------------------------------------------------- |
| 100.0% |   1,462 | `ActionDispatch::RequestId#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb` |

##### `ActionDispatch::RequestId#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb`)

|      % | Samples | Caller                      | Location                                                        |
| -----: | ------: | --------------------------- | --------------------------------------------------------------- |
| 100.0% |   1,462 | `Rack::MethodOverride#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb` |

##### `Rack::MethodOverride#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb`)

|      % | Samples | Caller               | Location                                                |
| -----: | ------: | -------------------- | ------------------------------------------------------- |
| 100.0% |   1,462 | `Rack::Runtime#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb` |

##### `Rack::Runtime#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb`)

|      % | Samples | Caller                          | Location                                                                               |
| -----: | ------: | ------------------------------- | -------------------------------------------------------------------------------------- |
| 100.0% |   1,462 | `ActionDispatch::Executor#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/executor.rb` |

##### `ActionDispatch::Executor#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/executor.rb`)

|      % | Samples | Caller                        | Location                                                                             |
| -----: | ------: | ----------------------------- | ------------------------------------------------------------------------------------ |
| 100.0% |   1,462 | `ActionDispatch::Static#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb` |

##### `Rails::Rack::Logger#call_app` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb`)

|      % | Samples | Caller                     | Location                                                           |
| -----: | ------: | -------------------------- | ------------------------------------------------------------------ |
| 100.0% |   1,461 | `Rails::Rack::Logger#call` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb` |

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

##### `ActionDispatch::Cookies#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb`)

|      % | Samples | Caller          | Location                                                                                |
| -----: | ------: | --------------- | --------------------------------------------------------------------------------------- |
| 100.0% |   1,459 | `block in call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/callbacks.rb` |

##### `block in call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/callbacks.rb`)

|      % | Samples | Caller                                   | Location                                                                       |
| -----: | ------: | ---------------------------------------- | ------------------------------------------------------------------------------ |
| 100.0% |   1,459 | `ActiveSupport::Callbacks#run_callbacks` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb` |

##### `Rack::Session::Abstract::Persisted#context` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb`)

|      % | Samples | Caller                                    | Location                                                                    |
| -----: | ------: | ----------------------------------------- | --------------------------------------------------------------------------- |
| 100.0% |   1,456 | `Rack::Session::Abstract::Persisted#call` | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb` |

##### `Array#each` (`<unknown>`)

|     % | Samples | Caller                                                                              | Location                                                                                |
| ----: | ------: | ----------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 95.8% |   1,385 | `ActionDispatch::Journey::Router#recognize`                                         | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`       |
| 89.3% |   1,291 | `#<Class:0xffff7824ebb8>#_app_views_statuses_index_html_erb__1809193347984176_3112` | `<unknown>`                                                                             |
| 10.0% |     144 | `block in decorate`                                                                 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |
|  7.1% |     103 | `Rails::HTML::PermitScrubber#scrub_attributes`                                      | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`         |
|  5.4% |      78 | `I18n::Backend::Fallbacks#translate`                                                | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`                      |

##### `Kernel#public_send [c function]` (`<unknown>`)

|      % | Samples | Caller                                   | Location                                                                             |
| -----: | ------: | ---------------------------------------- | ------------------------------------------------------------------------------------ |
| 100.0% |   1,339 | `ActionView::Base#_run`                  | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`                  |
|  20.5% |     274 | `block in delegate_number_helper_method` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/number_helper.rb` |

##### `#<Class:0xffff7824ebb8>#_app_views_statuses_index_html_erb__1809193347984176_3112` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |   1,293 | `Kernel#public_send [c function]` | `<unknown>` |

##### `block in _app_views_statuses_index_html_erb__1809193347984176_3112` (`<unknown>`)

|      % | Samples | Caller       | Location    |
| -----: | ------: | ------------ | ----------- |
| 100.0% |   1,290 | `Array#each` | `<unknown>` |

##### `Integer#upto [c function]` (`<unknown>`)

|     % | Samples | Caller                         | Location                                                                                |
| ----: | ------: | ------------------------------ | --------------------------------------------------------------------------------------- |
| 96.6% |     460 | `Nokogiri::XML::NodeSet#each`  | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |
|  3.4% |      16 | `Enumerator#each [c function]` | `<unknown>`                                                                             |

##### `(unknown) [c function]` (`<unknown>`)

|     % | Samples | Caller                                 | Location                                                                                |
| ----: | ------: | -------------------------------------- | --------------------------------------------------------------------------------------- |
| 61.5% |     134 | `block in each`                        | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |
|  9.2% |      20 | `Array#each`                           | `<unknown>`                                                                             |
|  8.7% |      19 | `Kernel.require [c function]`          | `<unknown>`                                                                             |
|  7.8% |      17 | `Kernel#require_relative [c function]` | `<unknown>`                                                                             |
|  7.3% |      16 | `Integer#upto [c function]`            | `<unknown>`                                                                             |

##### `Hash#each [c function]` (`<unknown>`)

|     % | Samples | Caller                                            | Location                                                                                  |
| ----: | ------: | ------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 95.2% |     200 | `Nokogiri::XML::Document#decorate`                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`   |
|  1.4% |       3 | `ActiveSupport::Notifications::Fanout#groups_for` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/fanout.rb` |
|  1.4% |       3 | `ActionDispatch::Cookies::CookieJar#write`        | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb`     |
|  1.0% |       2 | `block in eager_load`                             | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/loader/eager_load.rb`                 |
|  0.5% |       1 | `ActionDispatch::Response#initialize`             | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/response.rb`          |

##### `Enumerable#map [c function]` (`<unknown>`)

|     % | Samples | Caller                                      | Location                                                                                |
| ----: | ------: | ------------------------------------------- | --------------------------------------------------------------------------------------- |
| 94.4% |     151 | `Nokogiri::XML::NodeSet#to_html`            | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |
|  5.0% |       8 | `TZInfo::DataSources::ZoneinfoReader#parse` | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb`        |
|  0.6% |       1 | `Kernel#require_relative [c function]`      | `<unknown>`                                                                             |

##### `Kernel#extend [c function]` (`<unknown>`)

|     % | Samples | Caller                         | Location                                                                                |
| ----: | ------: | ------------------------------ | --------------------------------------------------------------------------------------- |
| 99.3% |     140 | `block (2 levels) in decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |
|  0.7% |       1 | `Kernel.require [c function]`  | `<unknown>`                                                                             |

##### `Kernel#catch [c function]` (`<unknown>`)

|     % | Samples | Caller                                                            | Location                                                                       |
| ----: | ------: | ----------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| 98.6% |     137 | `I18n::Base#translate_key`                                        | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`                               |
| 56.1% |      78 | `block in translate`                                              | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`             |
|  1.4% |       2 | `ActiveSupport::Callbacks::CallbackChain::DefaultTerminator#call` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb` |
|  1.4% |       2 | `I18n::Backend::Fallbacks#resolve_entry`                          | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`             |

##### `Module#extend_object [c function]` (`<unknown>`)

|      % | Samples | Caller                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |     135 | `Kernel#extend [c function]` | `<unknown>` |

##### `Nokogiri::XML::Node#children [c function]` (`<unknown>`)

|     % | Samples | Caller                                              | Location                                                                                         |
| ----: | ------: | --------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 49.2% |      64 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`                                    |
| 26.2% |      34 | `Loofah::ScrubBehavior::Node#scrub!`                | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                    |
| 24.6% |      32 | `Nokogiri::XML::DocumentFragment#to_html`           | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb` |

##### `Kernel#require_relative [c function]` (`<unknown>`)

|      % | Samples | Caller                                    | Location                                               |
| -----: | ------: | ----------------------------------------- | ------------------------------------------------------ |
| 100.0% |     101 | `<main>`                                  | `./profile.rb`                                         |
|  54.5% |      55 | `Kernel#require_relative [c function]`    | `<unknown>`                                            |
|  24.8% |      25 | `Kernel.require [c function]`             | `<unknown>`                                            |
|   5.9% |       6 | `Kernel#require [c function]`             | `<unknown>`                                            |
|   2.0% |       2 | `Bundler::Source::Rubygems#normalize_uri` | `/usr/local/lib/ruby/3.4.0/bundler/source/rubygems.rb` |

##### `Nokogiri::Gumbo.fragment [c function]` (`<unknown>`)

|      % | Samples | Caller                                         | Location                                                                                           |
| -----: | ------: | ---------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% |      83 | `Nokogiri::HTML5::DocumentFragment#initialize` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb` |

##### `Class#new [c function]` (`<unknown>`)

|     % | Samples | Caller                                                 | Location                                                                                            |
| ----: | ------: | ------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| 16.7% |      11 | `Rails::HTML::Concern::Scrubber::SafeList#scrub`       | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`                     |
| 13.6% |       9 | `ActiveSupport::NumberHelper::NumberConverter.convert` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb` |
|  9.1% |       6 | `ActionDispatch::Cookies::ChainedCookieJars#encrypted` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb`               |
|  7.6% |       5 | `OpenSSL::HMAC.digest`                                 | `/usr/local/lib/ruby/3.4.0/openssl/hmac.rb`                                                         |
|  6.1% |       4 | `Nokogiri::HTML5::Node#write_to`                       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`               |

##### `Nokogiri::XML::Node#attribute_nodes [c function]` (`<unknown>`)

|     % | Samples | Caller                                                   | Location                                                                            |
| ----: | ------: | -------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| 94.7% |      54 | `Rails::HTML::PermitScrubber#scrub_attributes`           | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`     |
|  3.5% |       2 | `Nokogiri::XML::Node#attributes`                         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb` |
|  1.8% |       1 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                    |

##### `Kernel.require [c function]` (`<unknown>`)

|      % | Samples | Caller                                | Location                                    |
| -----: | ------: | ------------------------------------- | ------------------------------------------- |
| 100.0% |      57 | `block (2 levels) in replace_require` | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb` |

##### `Array#each [c function]` (`<unknown>`)

|     % | Samples | Caller                                  | Location                                                                                   |
| ----: | ------: | --------------------------------------- | ------------------------------------------------------------------------------------------ |
| 85.2% |      46 | `Rails::Initializable::Collection#each` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/initializable.rb`                       |
| 61.1% |      33 | `block in <module:Finisher>`            | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/application/finisher.rb`                |
| 55.6% |      30 | `TZInfo::DataSource#eager_load!`        | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_source.rb`                            |
|  5.6% |       3 | `ActiveSupport::Autoload#eager_load!`   | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/dependencies/autoload.rb` |
|  3.7% |       2 | `Zeitwerk::Loader::FileSystem#ls`       | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/loader/file_system.rb`                 |

##### `Nokogiri::XML::Node#html_standard_serialize [c function]` (`<unknown>`)

|      % | Samples | Caller                           | Location                                                                              |
| -----: | ------: | -------------------------------- | ------------------------------------------------------------------------------------- |
| 100.0% |      53 | `Nokogiri::HTML5::Node#write_to` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb` |

##### `Nokogiri::HTML4::Document.new [c function]` (`<unknown>`)

|      % | Samples | Caller                                             | Location                                                      |
| -----: | ------: | -------------------------------------------------- | ------------------------------------------------------------- |
| 100.0% |      51 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |

##### `BasicObject#instance_exec [c function]` (`<unknown>`)

|     % | Samples | Caller                                  | Location                                                                       |
| ----: | ------: | --------------------------------------- | ------------------------------------------------------------------------------ |
| 92.0% |      46 | `Rails::Initializable::Initializer#run` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/initializable.rb`           |
|  8.0% |       4 | `block in make_lambda`                  | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb` |

##### `Digest::Base#<< [c function]` (`<unknown>`)

|      % | Samples | Caller                 | Location                                             |
| -----: | ------: | ---------------------- | ---------------------------------------------------- |
| 100.0% |      50 | `block in digest_body` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb` |

##### `Method#call [c function]` (`<unknown>`)

|      % | Samples | Caller                                    | Location                                          |
| -----: | ------: | ----------------------------------------- | ------------------------------------------------- |
| 100.0% |      46 | `TSort.each_strongly_connected_component` | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb` |

##### `#<Class:0xffff7824ebb8>#_app_views_layouts_application_html_erb___4602334727319372973_3936` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |      46 | `Kernel#public_send [c function]` | `<unknown>` |

##### `ActionController::Base::HelperMethods#form_authenticity_token` (`<unknown>`)

|      % | Samples | Caller                                           | Location                                                                           |
| -----: | ------: | ------------------------------------------------ | ---------------------------------------------------------------------------------- |
| 100.0% |      22 | `ActionView::Helpers::CsrfHelper#csrf_meta_tags` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/csrf_helper.rb` |

##### `Kernel#require` (`<unknown>`)

|      % | Samples | Caller                                 | Location                               |
| -----: | ------: | -------------------------------------- | -------------------------------------- |
| 100.0% |      12 | `Kernel#require_relative [c function]` | `<unknown>`                            |
|   8.3% |       1 | `Bundler.ui`                           | `/usr/local/lib/ruby/3.4.0/bundler.rb` |
|   8.3% |       1 | `Bundler.definition`                   | `/usr/local/lib/ruby/3.4.0/bundler.rb` |

##### `Integer#times` (`<unknown>`)

|     % | Samples | Caller                                                                                                     | Location                                                                             |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| 66.7% |       8 | `Enumerator#each [c function]`                                                                             | `<unknown>`                                                                          |
| 33.3% |       4 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#parameterize_args` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb` |

##### `block (2 levels) in _app_views_statuses_index_html_erb__1809193347984176_3112` (`<unknown>`)

|      % | Samples | Caller       | Location    |
| -----: | ------: | ------------ | ----------- |
| 100.0% |       8 | `Array#each` | `<unknown>` |

##### `Rails::Railtie.config` (`<unknown>`)

|     % | Samples | Caller                                 | Location    |
| ----: | ------: | -------------------------------------- | ----------- |
| 85.7% |       6 | `Kernel#require_relative [c function]` | `<unknown>` |
| 14.3% |       1 | `Kernel.require [c function]`          | `<unknown>` |

##### `Array#map` (`<unknown>`)

|     % | Samples | Caller                                                    | Location                                                                                |
| ----: | ------: | --------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 83.3% |       5 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/asset_tag_helper.rb` |
| 16.7% |       1 | `ActiveSupport::BroadcastLogger#dispatch`                 | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/broadcast_logger.rb`   |

##### `<compiled>` (`<unknown>`)

|     % | Samples | Caller                                   | Location    |
| ----: | ------: | ---------------------------------------- | ----------- |
| 75.0% |       3 | `BasicObject#instance_eval [c function]` | `<unknown>` |
| 25.0% |       1 | `Kernel#eval [c function]`               | `<unknown>` |

##### `Kernel#tap` (`<unknown>`)

|     % | Samples | Caller                          | Location                                                                                |
| ----: | ------: | ------------------------------- | --------------------------------------------------------------------------------------- |
| 66.7% |       2 | `ActionDispatch::SSL#call`      | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb`       |
| 33.3% |       1 | `block in to_hash`              | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/version/info.rb` |
| 33.3% |       1 | `Nokogiri::VersionInfo#to_hash` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/version/info.rb` |

##### `ActionView::ViewPaths#template_exists?` (`<unknown>`)

|      % | Samples | Caller                                            | Location                                                                                   |
| -----: | ------: | ------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 100.0% |       3 | `ActionController::ImplicitRender#default_render` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/implicit_render.rb` |

##### `ActionController::Metal#content_type=` (`<unknown>`)

|      % | Samples | Caller                                                   | Location                                                                             |
| -----: | ------: | -------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| 100.0% |       3 | `ActionController::Rendering#_set_rendered_content_type` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb` |

##### `ActionController::Base::HelperMethods#protect_against_forgery?` (`<unknown>`)

|      % | Samples | Caller                                           | Location                                                                           |
| -----: | ------: | ------------------------------------------------ | ---------------------------------------------------------------------------------- |
| 100.0% |       3 | `ActionView::Helpers::CsrfHelper#csrf_meta_tags` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/csrf_helper.rb` |

##### `ActionView::ViewPaths#formats=` (`<unknown>`)

|      % | Samples | Caller                                       | Location                                                                             |
| -----: | ------: | -------------------------------------------- | ------------------------------------------------------------------------------------ |
| 100.0% |       2 | `ActionController::Rendering#process_action` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb` |

##### `ActiveSupport::NumberHelper::NumberConverter#namespace` (`<unknown>`)

|     % | Samples | Caller                                                                | Location                                                                                            |
| ----: | ------: | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 50.0% |       1 | `ActiveSupport::NumberHelper::NumberConverter#default_format_options` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb` |
| 50.0% |       1 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options`    | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb` |

##### `ActionController::Base#allow_forgery_protection` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                                                                                              |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 100.0% |       2 | `ActionController::RequestForgeryProtection#protect_against_forgery?` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/request_forgery_protection.rb` |

##### `Kernel#loop` (`<unknown>`)

|      % | Samples | Caller                                      | Location                                        |
| -----: | ------: | ------------------------------------------- | ----------------------------------------------- |
| 100.0% |       2 | `Bundler::SpecSet#materialize_dependencies` | `/usr/local/lib/ruby/3.4.0/bundler/spec_set.rb` |

##### `ActionView::Helpers::ControllerHelper#response` (`<unknown>`)

|      % | Samples | Caller                                                          | Location                                                                                |
| -----: | ------: | --------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 100.0% |       2 | `ActionView::Helpers::AssetTagHelper#send_preload_links_header` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/asset_tag_helper.rb` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `<main>` (`./profile.rb`)

|     % | Samples | Callee                                 | Location                                                      |
| ----: | ------: | -------------------------------------- | ------------------------------------------------------------- |
| 93.3% |   1,476 | `Rails::Engine#call`                   | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/engine.rb` |
|  6.4% |     101 | `Kernel#require_relative [c function]` | `<unknown>`                                                   |
|  0.3% |       4 | `Rack::BodyProxy#close`                | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb`    |

##### `ActionDispatch::SSL#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb`)

|     % | Samples | Callee                | Location                                                 |
| ----: | ------: | --------------------- | -------------------------------------------------------- |
| 99.9% |   1,474 | `Rack::Sendfile#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb` |
|  0.1% |       2 | `Kernel#tap`          | `<unknown>`                                              |

##### `ActionDispatch::AssumeSSL#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/assume_ssl.rb`)

|      % | Samples | Callee                     | Location                                                                          |
| -----: | ------: | -------------------------- | --------------------------------------------------------------------------------- |
| 100.0% |   1,476 | `ActionDispatch::SSL#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb` |

##### `Rails::Engine#call` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/engine.rb`)

|      % | Samples | Callee                           | Location                                                                                 |
| -----: | ------: | -------------------------------- | ---------------------------------------------------------------------------------------- |
| 100.0% |   1,476 | `ActionDispatch::AssumeSSL#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/assume_ssl.rb` |

##### `ActionDispatch::Static#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb`)

|     % | Samples | Callee                                | Location                                                                               |
| ----: | ------: | ------------------------------------- | -------------------------------------------------------------------------------------- |
| 99.2% |   1,462 | `ActionDispatch::Executor#call`       | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/executor.rb` |
|  0.8% |      12 | `ActionDispatch::FileHandler#attempt` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb`   |

##### `Rack::Sendfile#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb`)

|      % | Samples | Callee                        | Location                                                                             |
| -----: | ------: | ----------------------------- | ------------------------------------------------------------------------------------ |
| 100.0% |   1,474 | `ActionDispatch::Static#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb` |

##### `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb`)

|     % | Samples | Callee                                                     | Location                                                                                |
| ----: | ------: | ---------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 99.8% |   1,459 | `block in call`                                            | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/callbacks.rb` |
| 93.4% |   1,365 | `block in process_action`                                  | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`        |
|  0.3% |       5 | `ActiveSupport::Callbacks::CallbackSequence#invoke_before` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb`          |
|  0.1% |       1 | `ActionDispatch::Callbacks#__callbacks`                    | `<unknown>`                                                                             |
|  0.1% |       1 | `ActiveSupport::Callbacks::CallbackSequence#invoke_after`  | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb`          |

##### `Rails::Rack::Logger#call` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb`)

|     % | Samples | Callee                         | Location                                                           |
| ----: | ------: | ------------------------------ | ------------------------------------------------------------------ |
| 99.9% |   1,461 | `Rails::Rack::Logger#call_app` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb` |

##### `Rails::Rack::SilenceRequest#call` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/silence_request.rb`)

|      % | Samples | Callee                     | Location                                                           |
| -----: | ------: | -------------------------- | ------------------------------------------------------------------ |
| 100.0% |   1,462 | `Rails::Rack::Logger#call` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb` |

##### `ActionDispatch::RemoteIp#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/remote_ip.rb`)

|      % | Samples | Callee                             | Location                                                                    |
| -----: | ------: | ---------------------------------- | --------------------------------------------------------------------------- |
| 100.0% |   1,462 | `Rails::Rack::SilenceRequest#call` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/silence_request.rb` |

##### `ActionDispatch::RequestId#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb`)

|      % | Samples | Callee                          | Location                                                                                |
| -----: | ------: | ------------------------------- | --------------------------------------------------------------------------------------- |
| 100.0% |   1,462 | `ActionDispatch::RemoteIp#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/remote_ip.rb` |

##### `Rack::MethodOverride#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb`)

|      % | Samples | Callee                           | Location                                                                                 |
| -----: | ------: | -------------------------------- | ---------------------------------------------------------------------------------------- |
| 100.0% |   1,462 | `ActionDispatch::RequestId#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb` |

##### `Rack::Runtime#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb`)

|      % | Samples | Callee                      | Location                                                        |
| -----: | ------: | --------------------------- | --------------------------------------------------------------- |
| 100.0% |   1,462 | `Rack::MethodOverride#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb` |

##### `ActionDispatch::Executor#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/executor.rb`)

|      % | Samples | Callee               | Location                                                |
| -----: | ------: | -------------------- | ------------------------------------------------------- |
| 100.0% |   1,462 | `Rack::Runtime#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb` |

##### `Rails::Rack::Logger#call_app` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb`)

|     % | Samples | Callee                                | Location                                                                                      |
| ----: | ------: | ------------------------------------- | --------------------------------------------------------------------------------------------- |
| 99.9% |   1,460 | `ActionDispatch::ShowExceptions#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/show_exceptions.rb` |
|  0.1% |       1 | `ActiveSupport::BroadcastLogger#info` | `<unknown>`                                                                                   |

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

##### `ActionDispatch::Cookies#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb`)

|     % | Samples | Callee                                     | Location                                                                              |
| ----: | ------: | ------------------------------------------ | ------------------------------------------------------------------------------------- |
| 99.8% |   1,456 | `Rack::Session::Abstract::Persisted#call`  | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb`           |
|  0.2% |       3 | `ActionDispatch::Cookies::CookieJar#write` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb` |

##### `block in call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/callbacks.rb`)

|      % | Samples | Callee                         | Location                                                                              |
| -----: | ------: | ------------------------------ | ------------------------------------------------------------------------------------- |
| 100.0% |   1,459 | `ActionDispatch::Cookies#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb` |

##### `Rack::Session::Abstract::Persisted#context` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb`)

|     % | Samples | Callee                                                   | Location                                                                                             |
| ----: | ------: | -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| 99.0% |   1,441 | `ActionDispatch::ContentSecurityPolicy::Middleware#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/content_security_policy.rb`      |
|  1.0% |      14 | `ActionDispatch::Session::SessionObject#commit_session`  | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/session/abstract_store.rb` |
|  0.1% |       1 | `Class#new [c function]`                                 | `<unknown>`                                                                                          |

##### `Array#each` (`<unknown>`)

|     % | Samples | Callee                                                               | Location                                                                                |
| ----: | ------: | -------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 95.8% |   1,385 | `block in recognize`                                                 | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`       |
| 89.2% |   1,290 | `block in _app_views_statuses_index_html_erb__1809193347984176_3112` | `<unknown>`                                                                             |
|  9.8% |     142 | `block (2 levels) in decorate`                                       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |
|  7.1% |     103 | `block in scrub_attributes`                                          | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`         |
|  5.4% |      78 | `block in translate`                                                 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`                      |

##### `Kernel#public_send [c function]` (`<unknown>`)

|     % | Samples | Callee                                                                                       | Location                                                                           |
| ----: | ------: | -------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 96.6% |   1,293 | `#<Class:0xffff7824ebb8>#_app_views_statuses_index_html_erb__1809193347984176_3112`          | `<unknown>`                                                                        |
| 19.9% |     267 | `ActiveSupport::NumberHelper#number_to_delimited`                                            | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper.rb` |
|  3.4% |      46 | `#<Class:0xffff7824ebb8>#_app_views_layouts_application_html_erb___4602334727319372973_3936` | `<unknown>`                                                                        |

##### `#<Class:0xffff7824ebb8>#_app_views_statuses_index_html_erb__1809193347984176_3112` (`<unknown>`)

|     % | Samples | Callee                                      | Location                                                                           |
| ----: | ------: | ------------------------------------------- | ---------------------------------------------------------------------------------- |
| 99.8% |   1,291 | `Array#each`                                | `<unknown>`                                                                        |
|  0.2% |       2 | `ActionView::Helpers::TextHelper#pluralize` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/text_helper.rb` |

##### `block in _app_views_statuses_index_html_erb__1809193347984176_3112` (`<unknown>`)

|     % | Samples | Callee                                                    | Location                                                                               |
| ----: | ------: | --------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 65.3% |     843 | `ActionView::Helpers::SanitizeHelper#sanitize`            | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/sanitize_helper.rb` |
| 23.1% |     298 | `ActionView::Helpers::NumberHelper#number_with_delimiter` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/number_helper.rb`   |
|  3.6% |      46 | `ActionView::Helpers::UrlHelper#link_to`                  | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/url_helper.rb`      |
|  3.5% |      45 | `block in define_url_helper`                              | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`   |
|  1.8% |      23 | `ActionView::OutputBuffer#<<`                             | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/buffers.rb`                 |

##### `Integer#upto [c function]` (`<unknown>`)

|     % | Samples | Callee                   | Location                                                                                |
| ----: | ------: | ------------------------ | --------------------------------------------------------------------------------------- |
| 95.8% |     456 | `block in each`          | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |
|  3.4% |      16 | `(unknown) [c function]` | `<unknown>`                                                                             |

##### `(unknown) [c function]` (`<unknown>`)

|     % | Samples | Callee                                  | Location                                                                                |
| ----: | ------: | --------------------------------------- | --------------------------------------------------------------------------------------- |
| 60.6% |     132 | `block in to_html`                      | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |
|  7.3% |      16 | `block in apply_rules_with_transitions` | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb`        |
|  3.7% |       8 | `block in parse`                        | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb`        |
|  1.8% |       4 | `block in lookup`                       | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/simple.rb`                         |
|  1.4% |       3 | `block in attributes`                   | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`     |

##### `Hash#each [c function]` (`<unknown>`)

|     % | Samples | Callee                           | Location                                                                                  |
| ----: | ------: | -------------------------------- | ----------------------------------------------------------------------------------------- |
| 88.6% |     186 | `block in decorate`              | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`   |
|  1.4% |       3 | `block in write`                 | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb`     |
|  1.0% |       2 | `block in groups_for`            | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/fanout.rb` |
|  1.0% |       2 | `block (2 levels) in eager_load` | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/loader/eager_load.rb`                 |
|  0.5% |       1 | `block in initialize`            | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/response.rb`          |

##### `Enumerable#map [c function]` (`<unknown>`)

|     % | Samples | Callee                         | Location                                                                                |
| ----: | ------: | ------------------------------ | --------------------------------------------------------------------------------------- |
| 89.4% |     143 | `Nokogiri::XML::NodeSet#each`  | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |
|  5.0% |       8 | `Enumerator#each [c function]` | `<unknown>`                                                                             |
|  0.6% |       1 | `Hash#each [c function]`       | `<unknown>`                                                                             |

##### `Kernel#extend [c function]` (`<unknown>`)

|     % | Samples | Callee                              | Location    |
| ----: | ------: | ----------------------------------- | ----------- |
| 95.7% |     135 | `Module#extend_object [c function]` | `<unknown>` |

##### `Kernel#catch [c function]` (`<unknown>`)

|     % | Samples | Callee                          | Location                                                                       |
| ----: | ------: | ------------------------------- | ------------------------------------------------------------------------------ |
| 98.6% |     137 | `block in translate_key`        | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`                               |
| 53.2% |      74 | `block (2 levels) in translate` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`             |
|  1.4% |       2 | `block in call`                 | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb` |
|  1.4% |       2 | `block in resolve_entry`        | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`             |

##### `Nokogiri::XML::Node#children [c function]` (`<unknown>`)

|     % | Samples | Callee                             | Location                                                                                |
| ----: | ------: | ---------------------------------- | --------------------------------------------------------------------------------------- |
| 87.7% |     114 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |

##### `Kernel#require_relative [c function]` (`<unknown>`)

|     % | Samples | Callee                                 | Location                                                           |
| ----: | ------: | -------------------------------------- | ------------------------------------------------------------------ |
| 54.5% |      55 | `Kernel#require_relative [c function]` | `<unknown>`                                                        |
| 45.5% |      46 | `Rails::Application#initialize!`       | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/application.rb` |
| 32.7% |      33 | `block (2 levels) in replace_require`  | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb`                        |
| 16.8% |      17 | `(unknown) [c function]`               | `<unknown>`                                                        |
| 11.9% |      12 | `Kernel#require`                       | `<unknown>`                                                        |

##### `Nokogiri::Gumbo.fragment [c function]` (`<unknown>`)

|     % | Samples | Callee                                             | Location    |
| ----: | ------: | -------------------------------------------------- | ----------- |
| 24.1% |      20 | `Nokogiri::XML::Node#internal_subset [c function]` | `<unknown>` |

##### `Class#new [c function]` (`<unknown>`)

|     % | Samples | Callee                                                              | Location                                                                                            |
| ----: | ------: | ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 12.1% |       8 | `ActiveSupport::NumberHelper::NumberConverter#initialize`           | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb` |
|  9.1% |       6 | `ActionDispatch::Cookies::EncryptedKeyRotatingCookieJar#initialize` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb`               |
|  7.6% |       5 | `OpenSSL::HMAC#initialize [c function]`                             | `<unknown>`                                                                                         |
|  6.1% |       4 | `ActionDispatch::Routing::UrlFor#initialize`                        | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/url_for.rb`                  |
|  6.1% |       4 | `TZInfo::DataSources::ZoneinfoDataSource#initialize`                | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_data_source.rb`               |

##### `Nokogiri::XML::Node#attribute_nodes [c function]` (`<unknown>`)

|     % | Samples | Callee                             | Location                                                                                |
| ----: | ------: | ---------------------------------- | --------------------------------------------------------------------------------------- |
| 73.7% |      42 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |

##### `Kernel.require [c function]` (`<unknown>`)

|     % | Samples | Callee                                 | Location                                                                |
| ----: | ------: | -------------------------------------- | ----------------------------------------------------------------------- |
| 57.9% |      33 | `block (2 levels) in replace_require`  | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb`                             |
| 43.9% |      25 | `Kernel#require_relative [c function]` | `<unknown>`                                                             |
| 33.3% |      19 | `(unknown) [c function]`               | `<unknown>`                                                             |
| 22.8% |      13 | `Kernel#require`                       | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/core_ext/kernel.rb` |
|  3.5% |       2 | `Array#each [c function]`              | `<unknown>`                                                             |

##### `Array#each [c function]` (`<unknown>`)

|     % | Samples | Callee                                       | Location                                                                                   |
| ----: | ------: | -------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 85.2% |      46 | `block in each_strongly_connected_component` | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb`                                          |
| 55.6% |      30 | `block in eager_load!`                       | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_source.rb`                            |
| 55.6% |      30 | `TZInfo.eager_load!`                         | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo.rb`                                        |
|  5.6% |       3 | `block in eager_load!`                       | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/dependencies/autoload.rb` |
|  3.7% |       2 | `block in ls`                                | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/loader/file_system.rb`                 |

##### `Nokogiri::HTML4::Document.new [c function]` (`<unknown>`)

|     % | Samples | Callee                                 | Location                                                      |
| ----: | ------: | -------------------------------------- | ------------------------------------------------------------- |
| 41.2% |      21 | `Loofah::DocumentDecorator#initialize` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |

##### `BasicObject#instance_exec [c function]` (`<unknown>`)

|     % | Samples | Callee                                | Location                                                                                 |
| ----: | ------: | ------------------------------------- | ---------------------------------------------------------------------------------------- |
| 76.0% |      38 | `block in <module:Finisher>`          | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/application/finisher.rb`              |
| 10.0% |       5 | `block in <class:Railtie>`            | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/railtie.rb`             |
|  4.0% |       2 | `block (2 levels) in <class:Railtie>` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/railtie.rb`             |
|  4.0% |       2 | `block in allow_browser`              | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/allow_browser.rb` |
|  2.0% |       1 | `block in <class:Railtie>`            | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/railtie.rb`             |

##### `Method#call [c function]` (`<unknown>`)

|      % | Samples | Callee                                  | Location                                                             |
| -----: | ------: | --------------------------------------- | -------------------------------------------------------------------- |
| 100.0% |      46 | `Rails::Initializable::Collection#each` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/initializable.rb` |

##### `#<Class:0xffff7824ebb8>#_app_views_layouts_application_html_erb___4602334727319372973_3936` (`<unknown>`)

|     % | Samples | Callee                                                    | Location                                                                                |
| ----: | ------: | --------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 65.2% |      30 | `ActionView::Helpers::CsrfHelper#csrf_meta_tags`          | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/csrf_helper.rb`      |
| 21.7% |      10 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/asset_tag_helper.rb` |
| 10.9% |       5 | `ActionView::OutputBuffer#<<`                             | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/buffers.rb`                  |
|  2.2% |       1 | `ActionView::Helpers::CaptureHelper#content_for`          | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/capture_helper.rb`   |

##### `ActionController::Base::HelperMethods#form_authenticity_token` (`<unknown>`)

|      % | Samples | Callee                                                               | Location                                                                                              |
| -----: | ------: | -------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 100.0% |      22 | `ActionController::RequestForgeryProtection#form_authenticity_token` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/request_forgery_protection.rb` |

##### `Kernel#require` (`<unknown>`)

|      % | Samples | Callee                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |      12 | `Kernel#require [c function]` | `<unknown>` |

##### `Integer#times` (`<unknown>`)

|     % | Samples | Callee                       | Location                                                                             |
| ----: | ------: | ---------------------------- | ------------------------------------------------------------------------------------ |
| 66.7% |       8 | `(unknown) [c function]`     | `<unknown>`                                                                          |
| 25.0% |       3 | `block in parameterize_args` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb` |

##### `block (2 levels) in _app_views_statuses_index_html_erb__1809193347984176_3112` (`<unknown>`)

|     % | Samples | Callee                                   | Location                                                                             |
| ----: | ------: | ---------------------------------------- | ------------------------------------------------------------------------------------ |
| 62.5% |       5 | `block in define_url_helper`             | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb` |
| 25.0% |       2 | `ActionView::Helpers::UrlHelper#link_to` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/url_helper.rb`    |

##### `Rails::Railtie.config` (`<unknown>`)

|     % | Samples | Callee                        | Location                                                           |
| ----: | ------: | ----------------------------- | ------------------------------------------------------------------ |
| 71.4% |       5 | `Rails::Application#config`   | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/application.rb` |
| 14.3% |       1 | `Rails::Application.instance` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/application.rb` |
| 14.3% |       1 | `Rails::Engine#config`        | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/engine.rb`      |

##### `Array#map` (`<unknown>`)

|     % | Samples | Callee                         | Location                                                                                |
| ----: | ------: | ------------------------------ | --------------------------------------------------------------------------------------- |
| 66.7% |       4 | `block in stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/asset_tag_helper.rb` |
| 16.7% |       1 | `block in dispatch`            | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/broadcast_logger.rb`   |

##### `<compiled>` (`<unknown>`)

|     % | Samples | Callee                | Location                                   |
| ----: | ------: | --------------------- | ------------------------------------------ |
| 50.0% |       2 | `Bundler::Dsl#source` | `/usr/local/lib/ruby/3.4.0/bundler/dsl.rb` |
| 25.0% |       1 | `Bundler::Dsl#gem`    | `/usr/local/lib/ruby/3.4.0/bundler/dsl.rb` |

##### `Kernel#tap` (`<unknown>`)

|     % | Samples | Callee                        | Location                                                                                |
| ----: | ------: | ----------------------------- | --------------------------------------------------------------------------------------- |
| 66.7% |       2 | `block in call`               | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb`       |
| 33.3% |       1 | `block (2 levels) in to_hash` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/version/info.rb` |
| 33.3% |       1 | `block in to_hash`            | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/version/info.rb` |

##### `ActionView::ViewPaths#template_exists?` (`<unknown>`)

|      % | Samples | Callee                                         | Location                                                                      |
| -----: | ------: | ---------------------------------------------- | ----------------------------------------------------------------------------- |
| 100.0% |       3 | `ActionView::LookupContext::ViewPaths#exists?` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/lookup_context.rb` |

##### `ActionController::Metal#content_type=` (`<unknown>`)

|      % | Samples | Callee                                   | Location                                                                         |
| -----: | ------: | ---------------------------------------- | -------------------------------------------------------------------------------- |
| 100.0% |       3 | `ActionDispatch::Response#content_type=` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/response.rb` |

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

##### `Kernel#loop` (`<unknown>`)

|      % | Samples | Callee                              | Location                                        |
| -----: | ------: | ----------------------------------- | ----------------------------------------------- |
| 100.0% |       2 | `block in materialize_dependencies` | `/usr/local/lib/ruby/3.4.0/bundler/spec_set.rb` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

Common call stack: `Rack::ETag#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb`) ← `Rack::ConditionalGet#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/conditional_get.rb`) ← `Rack::Head#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/head.rb`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/content_security_policy.rb`) ← `Rack::Session::Abstract::Persisted#context` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb`) ← `Rack::Session::Abstract::Persisted#call` ← `ActionDispatch::Cookies#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb`) ← `block in call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb`) ← `ActionDispatch::Callbacks#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/callbacks.rb`) ← `ActionDispatch::DebugExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/debug_exceptions.rb`) ← `ActionDispatch::ShowExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/show_exceptions.rb`) ← `Rails::Rack::Logger#call_app` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb`) ← `Rails::Rack::Logger#call` ← `Rails::Rack::SilenceRequest#call` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/silence_request.rb`) ← `ActionDispatch::RemoteIp#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/remote_ip.rb`) ← `ActionDispatch::RequestId#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb`) ← `Rack::MethodOverride#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb`) ← `Rack::Runtime#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb`) ← `ActionDispatch::Executor#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/executor.rb`) ← `ActionDispatch::Static#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb`) ← `Rack::Sendfile#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb`) ← `ActionDispatch::SSL#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb`) ← `ActionDispatch::AssumeSSL#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/assume_ssl.rb`) ← `Rails::Engine#call` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/engine.rb`) ← `<main>` (`./profile.rb`)

|    % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ---: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 4.0% |      63 | `Nokogiri::Gumbo.fragment [c function]` ← `Nokogiri::HTML5::DocumentFragment#initialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb`) ← `Nokogiri::XML::DocumentFragment.new` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`) ← `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah.html5_fragment` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah.rb`) ← `Rails::HTML::Concern::Parser::HTML5#parse_fragment` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb__1809193347984176_3112` ← `Array#each` ← `#<Class:0xffff7824ebb8>#_app_views_statuses_index_html_erb__1809193347984176_3112` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 3.3% |      53 | `Nokogiri::XML::Node#html_standard_serialize [c function]` ← `Nokogiri::HTML5::Node#write_to` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`) ← `Nokogiri::XML::Node#serialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`) ← `Nokogiri::XML::Node#to_format` ← `Nokogiri::XML::Node#to_html` ← `block in to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `(unknown) [c function]` ← `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Integer#upto [c function]` ← `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Enumerable#map [c function]` ← `Nokogiri::XML::NodeSet#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Nokogiri::XML::DocumentFragment#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`) ← `Rails::HTML::Sanitizer#properly_encode` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb__1809193347984176_3112` ← `Array#each` ← `#<Class:0xffff7824ebb8>#_app_views_statuses_index_html_erb__1809193347984176_3112` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 3.2% |      50 | `Digest::Base#<< [c function]` ← `block in digest_body` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb`) ← `Array#each` ← `Rack::ETag#digest_body` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 1.9% |      30 | `Nokogiri::HTML4::Document.new [c function]` ← `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah.html5_fragment` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah.rb`) ← `Rails::HTML::Concern::Parser::HTML5#parse_fragment` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb__1809193347984176_3112` ← `Array#each` ← `#<Class:0xffff7824ebb8>#_app_views_statuses_index_html_erb__1809193347984176_3112` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 1.8% |      29 | `Module#extend_object [c function]` ← `Kernel#extend [c function]` ← `block (2 levels) in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Array#each` ← `block in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Hash#each [c function]` ← `Nokogiri::XML::Document#decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Nokogiri::XML::Node#children [c function]` ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`) ← `Loofah::Scrubber#traverse` ← `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `block in scrub!` ← `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Integer#upto [c function]` ← `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah::ScrubBehavior::Node#scrub!` ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb__1809193347984176_3112` ← `Array#each` ← `#<Class:0xffff7824ebb8>#_app_views_statuses_index_html_erb__1809193347984176_3112` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 1.6% |      26 | `Module#extend_object [c function]` ← `Kernel#extend [c function]` ← `block (2 levels) in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Array#each` ← `block in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Hash#each [c function]` ← `Nokogiri::XML::Document#decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Nokogiri::XML::Node#attribute_nodes [c function]` ← `Rails::HTML::PermitScrubber#scrub_attributes` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`) ← `Rails::HTML::PermitScrubber#scrub` ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`) ← `Loofah::Scrubber#traverse` ← `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `block in scrub!` ← `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Integer#upto [c function]` ← `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah::ScrubBehavior::Node#scrub!` ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb__1809193347984176_3112` ← `Array#each` ← `#<Class:0xffff7824ebb8>#_app_views_statuses_index_html_erb__1809193347984176_3112` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 1.5% |      23 | `block in _app_views_statuses_index_html_erb__1809193347984176_3112` ← `Array#each` ← `#<Class:0xffff7824ebb8>#_app_views_statuses_index_html_erb__1809193347984176_3112` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 1.3% |      21 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb`) ← `ActiveSupport::NumberHelper::NumberConverter#format_options` ← `ActiveSupport::NumberHelper::NumberConverter#options` ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#delimiter_pattern` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_to_delimited_converter.rb`) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` ← `ActiveSupport::NumberHelper::NumberConverter#execute` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb`) ← `ActiveSupport::NumberHelper::NumberConverter.convert` ← `ActiveSupport::NumberHelper#number_to_delimited` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper.rb`) ← `Kernel#public_send [c function]` ← `block in delegate_number_helper_method` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/number_helper.rb`) ← `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` ← `ActionView::Helpers::NumberHelper#number_with_delimiter` ← `block in _app_views_statuses_index_html_erb__1809193347984176_3112` ← `Array#each` ← `#<Class:0xffff7824ebb8>#_app_views_statuses_index_html_erb__1809193347984176_3112` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 1.3% |      21 | `Module#extend_object [c function]` ← `Kernel#extend [c function]` ← `block (2 levels) in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Array#each` ← `block in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Hash#each [c function]` ← `Nokogiri::XML::Document#decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Nokogiri::XML::Node#children [c function]` ← `Nokogiri::XML::DocumentFragment#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`) ← `Rails::HTML::Sanitizer#properly_encode` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb__1809193347984176_3112` ← `Array#each` ← `#<Class:0xffff7824ebb8>#_app_views_statuses_index_html_erb__1809193347984176_3112` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 1.3% |      21 | `Hash#merge [c function]` ← `I18n::Backend::Fallbacks#translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`) ← `block in translate_key` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`) ← `Kernel#catch [c function]` ← `I18n::Base#translate_key` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`) ← `I18n::Base#translate` ← `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb`) ← `ActiveSupport::NumberHelper::NumberConverter#format_options` ← `ActiveSupport::NumberHelper::NumberConverter#options` ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#delimiter_pattern` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_to_delimited_converter.rb`) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` ← `ActiveSupport::NumberHelper::NumberConverter#execute` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb`) ← `ActiveSupport::NumberHelper::NumberConverter.convert` ← `ActiveSupport::NumberHelper#number_to_delimited` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper.rb`) ← `Kernel#public_send [c function]` ← `block in delegate_number_helper_method` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/number_helper.rb`) ← `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` ← `ActionView::Helpers::NumberHelper#number_with_delimiter` ← `block in _app_views_statuses_index_html_erb__1809193347984176_3112` ← `Array#each` ← `#<Class:0xffff7824ebb8>#_app_views_statuses_index_html_erb__1809193347984176_3112` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 1.2% |      19 | `String#encode [c function]` ← `Nokogiri::HTML5::Node#write_to` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`) ← `Nokogiri::XML::Node#serialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`) ← `Nokogiri::XML::Node#to_format` ← `Nokogiri::XML::Node#to_html` ← `block in to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `(unknown) [c function]` ← `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Integer#upto [c function]` ← `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Enumerable#map [c function]` ← `Nokogiri::XML::NodeSet#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Nokogiri::XML::DocumentFragment#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`) ← `Rails::HTML::Sanitizer#properly_encode` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb__1809193347984176_3112` ← `Array#each` ← `#<Class:0xffff7824ebb8>#_app_views_statuses_index_html_erb__1809193347984176_3112` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 1.1% |      18 | `Nokogiri::HTML5::Node#write_to` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`) ← `Nokogiri::XML::Node#serialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`) ← `Nokogiri::XML::Node#to_format` ← `Nokogiri::XML::Node#to_html` ← `block in to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `(unknown) [c function]` ← `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Integer#upto [c function]` ← `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Enumerable#map [c function]` ← `Nokogiri::XML::NodeSet#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Nokogiri::XML::DocumentFragment#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`) ← `Rails::HTML::Sanitizer#properly_encode` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb__1809193347984176_3112` ← `Array#each` ← `#<Class:0xffff7824ebb8>#_app_views_statuses_index_html_erb__1809193347984176_3112` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 1.1% |      17 | `Module#extend_object [c function]` ← `Kernel#extend [c function]` ← `block (2 levels) in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Array#each` ← `block in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Hash#each [c function]` ← `Nokogiri::XML::Document#decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Nokogiri::XML::DocumentFragment.native_new [c function]` ← `Nokogiri::XML::DocumentFragment.new` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`) ← `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah.html5_fragment` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah.rb`) ← `Rails::HTML::Concern::Parser::HTML5#parse_fragment` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb__1809193347984176_3112` ← `Array#each` ← `#<Class:0xffff7824ebb8>#_app_views_statuses_index_html_erb__1809193347984176_3112` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 1.1% |      17 | `Hash#except [c function]` ← `I18n::Utils.except` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/utils.rb`) ← `I18n::Backend::Base#translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb`) ← `block (2 levels) in translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`) ← `Kernel#catch [c function]` ← `block in translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`) ← `Array#each` ← `I18n::Backend::Fallbacks#translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`) ← `block in translate_key` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`) ← `Kernel#catch [c function]` ← `I18n::Base#translate_key` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`) ← `I18n::Base#translate` ← `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb`) ← `ActiveSupport::NumberHelper::NumberConverter#format_options` ← `ActiveSupport::NumberHelper::NumberConverter#options` ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#delimiter_pattern` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_to_delimited_converter.rb`) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` ← `ActiveSupport::NumberHelper::NumberConverter#execute` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb`) ← `ActiveSupport::NumberHelper::NumberConverter.convert` ← `ActiveSupport::NumberHelper#number_to_delimited` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper.rb`) ← `Kernel#public_send [c function]` ← `block in delegate_number_helper_method` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/number_helper.rb`) ← `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` ← `ActionView::Helpers::NumberHelper#number_with_delimiter` ← `block in _app_views_statuses_index_html_erb__1809193347984176_3112` ← `Array#each` ← `#<Class:0xffff7824ebb8>#_app_views_statuses_index_html_erb__1809193347984176_3112` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`) |
| 1.1% |      17 | `Module#extend_object [c function]` ← `Kernel#extend [c function]` ← `block (2 levels) in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Array#each` ← `block in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Hash#each [c function]` ← `Nokogiri::XML::Document#decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Nokogiri::XML::Node#children [c function]` ← `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb__1809193347984176_3112` ← `Array#each` ← `#<Class:0xffff7824ebb8>#_app_views_statuses_index_html_erb__1809193347984176_3112` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 1.0% |      16 | `Nokogiri::XML::Document#decorators` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Loofah::DocumentDecorator#initialize` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Nokogiri::HTML4::Document.new [c function]` ← `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah.html5_fragment` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah.rb`) ← `Rails::HTML::Concern::Parser::HTML5#parse_fragment` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb__1809193347984176_3112` ← `Array#each` ← `#<Class:0xffff7824ebb8>#_app_views_statuses_index_html_erb__1809193347984176_3112` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 1.0% |      16 | `Nokogiri::XML::DocumentFragment.new` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`) ← `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah.html5_fragment` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah.rb`) ← `Rails::HTML::Concern::Parser::HTML5#parse_fragment` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb__1809193347984176_3112` ← `Array#each` ← `#<Class:0xffff7824ebb8>#_app_views_statuses_index_html_erb__1809193347984176_3112` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 0.9% |      15 | `ActionView::OutputBuffer#<<` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/buffers.rb`) ← `block in _app_views_statuses_index_html_erb__1809193347984176_3112` ← `Array#each` ← `#<Class:0xffff7824ebb8>#_app_views_statuses_index_html_erb__1809193347984176_3112` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 0.9% |      15 | `Nokogiri::XML::NodeSet#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Nokogiri::XML::DocumentFragment#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`) ← `Rails::HTML::Sanitizer#properly_encode` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb__1809193347984176_3112` ← `Array#each` ← `#<Class:0xffff7824ebb8>#_app_views_statuses_index_html_erb__1809193347984176_3112` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 0.9% |      14 | `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah::ScrubBehavior::Node#scrub!` ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb__1809193347984176_3112` ← `Array#each` ← `#<Class:0xffff7824ebb8>#_app_views_statuses_index_html_erb__1809193347984176_3112` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
