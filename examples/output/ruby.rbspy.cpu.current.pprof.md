# Wall time profile

Spent 16.90s over 1,663 samples (10.2ms per sample).

| Category         |     % |    Time | Samples |
| ---------------- | ----: | ------: | ------: |
| Native           | 58.3% |   9.84s |     969 |
| Third-party      | 37.0% |   6.25s |     616 |
| Standard library |  2.6% | 430.9ms |      40 |
| Ours             |  2.2% | 373.1ms |      38 |

Paths starting with `./` or `../` are relative to `/src/app/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
└── 16.90s (100.0%) <main> at profile.rb
    ├── … 14.91s (88.2%) ActionDispatch::Static#call at /usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb
    │   └── … 14.75s (87.3%) ActiveSupport::Callbacks#run_callbacks at /usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb
    │       ├── … 13.74s (81.3%) ActionView::Rendering#_render_template at /usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb
    │       │   └── … 13.63s (80.7%) ActionView::TemplateRenderer#render_with_layout at /usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb
    │       │       └── … 13.52s (80.0%) ActionView::Base#_run at /usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb
    │       │           └── 13.51s (80.0%) Kernel#public_send [c function]
    │       │               ├── 10.53s (62.3%) #<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128 at ./app/views/statuses/index.html.erb
    │       │               │   └── 10.49s (62.1%, self 0.7%, self 1.3% globally) Array#each at <internal:array>
    │       │               │       ├── 8.12s (48.1%, self 1.9%) block in _app_views_statuses_index_html_erb___4544376073180091116_3128 at ./app/views/statuses/index.html.erb
    │       │               │       │   ├── 7.05s (41.7%) ActionView::Helpers::SanitizeHelper#sanitize at /usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb
    │       │               │       │   │   └── 6.98s (41.3%) Rails::HTML::Concern::ComposedSanitize#sanitize at /usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb
    │       │               │       │   │       ├── 2.41s (14.2%) Rails::HTML::Concern::Serializer::UTF8Encode#serialize
    │       │               │       │   │       │   └── 2.38s (14.1%, self 0.7%) Rails::HTML::Sanitizer#properly_encode
    │       │               │       │   │       │       └── 2.20s (13.0%) Nokogiri::XML::DocumentFragment#to_html at /usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb
    │       │               │       │   │       │           ├── 2.02s (11.9%) Nokogiri::XML::NodeSet#to_html at /usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb
    │       │               │       │   │       │           │   └── 1.92s (11.4%, self 0.6%) Enumerable#map [c function]
    │       │               │       │   │       │           │       └── 1.81s (10.7%, self 1.1% globally) Nokogiri::XML::NodeSet#each at /usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb
    │       │               │       │   │       │           │           └── … 1.68s (9.9%, self 4.4% globally) (unknown) [c function]
    │       │               │       │   │       │           │               └── 1.67s (9.9%) block in to_html at /usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb …
    │       │               │       │   │       │           └── 149.7ms (0.9%, self 1.7% globally) Nokogiri::XML::Node#children [c function]
    │       │               │       │   │       ├── 2.39s (14.1%) Rails::HTML::Concern::Scrubber::SafeList#scrub …
    │       │               │       │   │       └── … 2.19s (12.9%) Loofah::HtmlFragmentBehavior::ClassMethods#parse at /usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb
    │       │               │       │   │           ├── 1.45s (8.6%) Nokogiri::XML::DocumentFragment.new at /usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb
    │       │               │       │   │           │   ├── 1.24s (7.3%, self 1.1%) Nokogiri::HTML5::DocumentFragment#initialize at /usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb
    │       │               │       │   │           │   │   └── 989.1ms (5.9%, self 4.8%) Nokogiri::Gumbo.fragment [c function]
    │       │               │       │   │           │   │       └── 177.0ms (1.0%, self 0.6%) Nokogiri::XML::Node#internal_subset [c function]
    │       │               │       │   │           │   └── 154.6ms (0.9%) Nokogiri::XML::DocumentFragment.native_new [c function] …
    │       │               │       │   │           └── 666.9ms (3.9%, self 2.9%) Nokogiri::HTML4::Document.new [c function]
    │       │               │       │   │               └── 174.9ms (1.0%) Loofah::DocumentDecorator#initialize at /usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb …
    │       │               │       │   └── 739.5ms (4.4%) 6 more callees, led by (1.7%) ActionView::Helpers::UrlHelper#link_to at /usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb
    │       │               │       ├── … 732.8ms (4.3%) block (2 levels) in decorate at /usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb
    │       │               │       │   └── 721.9ms (4.3%) Kernel#extend [c function]
    │       │               │       │       └── 645.8ms (3.8%) Module#extend_object [c function]
    │       │               │       └── 1.53s (9.0%) 5 more callees, led by (5.0%) block in scrub_attributes at /usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb
    │       │               ├── … 2.58s (15.3%) ActiveSupport::NumberHelper#number_to_delimited at /usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper.rb
    │       │               │   └── 2.58s (15.3%) ActiveSupport::NumberHelper::NumberConverter.convert at /usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb …
    │       │               └── 368.2ms (2.2%) #<Class:0xffff86726ec0>#_app_views_layouts_application_html_erb___2491431836859781413_3952 at ./app/views/layouts/application.html.erb …
    │       └── 923.3ms (5.5%) 2 more callees, led by (4.7%) block in call at /usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb
    └── 1.94s (11.5%) 2 more callees, led by (11.1%) Kernel#require_relative [c function]
```

## Hottest functions

### Self time

Functions with the most wall time spent within the function body, excluding callees.

|    % |    Time | Samples | Function                                                                 | Location                                                                                                       |
| ---: | ------: | ------: | ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| 4.8% | 812.1ms |      81 | `Nokogiri::Gumbo.fragment [c function]`                                  | `<unknown>`                                                                                                    |
| 4.4% | 748.2ms |      70 | `(unknown) [c function]`                                                 | `<unknown>`                                                                                                    |
| 4.0% | 668.0ms |      67 | `Nokogiri::XML::Node#html_standard_serialize [c function]`               | `<unknown>`                                                                                                    |
| 3.8% | 645.8ms |      64 | `Module#extend_object [c function]`                                      | `<unknown>`                                                                                                    |
| 2.9% | 492.0ms |      48 | `Nokogiri::HTML4::Document.new [c function]`                             | `<unknown>`                                                                                                    |
| 2.7% | 447.8ms |      43 | `Kernel.require [c function]`                                            | `<unknown>`                                                                                                    |
| 2.2% | 373.7ms |      37 | `block in decorate`                                                      | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`                        |
| 2.2% | 368.3ms |      44 | `Digest::Base#<< [c function]`                                           | `<unknown>`                                                                                                    |
| 1.9% | 328.5ms |      34 | `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` | `./app/views/statuses/index.html.erb`                                                                          |
| 1.7% | 288.9ms |      26 | `String#gsub [c function]`                                               | `<unknown>`                                                                                                    |
| 1.7% | 280.1ms |      26 | `Nokogiri::XML::Node#children [c function]`                              | `<unknown>`                                                                                                    |
| 1.6% | 270.4ms |      27 | `String#split [c function]`                                              | `<unknown>`                                                                                                    |
| 1.4% | 243.3ms |      25 | `Nokogiri::HTML5::Node#write_to`                                         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`                          |
| 1.3% | 227.3ms |      24 | `Class#new [c function]`                                                 | `<unknown>`                                                                                                    |
| 1.3% | 212.1ms |      18 | `Array#each`                                                             | `<internal:array>`                                                                                             |
| 1.2% | 203.1ms |      19 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`          | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |
| 1.2% | 196.5ms |      19 | `Loofah::Scrubber#traverse_conditionally_bottom_up`                      | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`                                                  |
| 1.1% | 189.0ms |      20 | `Nokogiri::XML::NodeSet#each`                                            | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`                        |
| 1.1% | 189.0ms |      18 | `Loofah::ScrubBehavior::Node#scrub!`                                     | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |
| 1.1% | 181.5ms |      16 | `Nokogiri::HTML5::DocumentFragment#initialize`                           | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb`             |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Native

|    % |    Time | Samples | Function                                                   | Location    |
| ---: | ------: | ------: | ---------------------------------------------------------- | ----------- |
| 4.8% | 812.1ms |      81 | `Nokogiri::Gumbo.fragment [c function]`                    | `<unknown>` |
| 4.4% | 748.2ms |      70 | `(unknown) [c function]`                                   | `<unknown>` |
| 4.0% | 668.0ms |      67 | `Nokogiri::XML::Node#html_standard_serialize [c function]` | `<unknown>` |
| 3.8% | 645.8ms |      64 | `Module#extend_object [c function]`                        | `<unknown>` |
| 2.9% | 492.0ms |      48 | `Nokogiri::HTML4::Document.new [c function]`               | `<unknown>` |
| 2.7% | 447.8ms |      43 | `Kernel.require [c function]`                              | `<unknown>` |
| 2.2% | 368.3ms |      44 | `Digest::Base#<< [c function]`                             | `<unknown>` |
| 1.7% | 288.9ms |      26 | `String#gsub [c function]`                                 | `<unknown>` |
| 1.7% | 280.1ms |      26 | `Nokogiri::XML::Node#children [c function]`                | `<unknown>` |
| 1.6% | 270.4ms |      27 | `String#split [c function]`                                | `<unknown>` |
| 1.3% | 227.3ms |      24 | `Class#new [c function]`                                   | `<unknown>` |
| 1.0% | 168.4ms |      18 | `String#encode [c function]`                               | `<unknown>` |
| 1.0% | 165.6ms |      14 | `String#gsub! [c function]`                                | `<unknown>` |
| 1.0% | 160.8ms |      15 | `String.new [c function]`                                  | `<unknown>` |
| 0.9% | 160.3ms |      15 | `Kernel#lambda [c function]`                               | `<unknown>` |
| 0.9% | 157.1ms |      16 | `Array#join [c function]`                                  | `<unknown>` |
| 0.9% | 153.7ms |      16 | `Nokogiri::XML::Node#node_name [c function]`               | `<unknown>` |
| 0.9% | 150.5ms |      16 | `Regexp#match? [c function]`                               | `<unknown>` |
| 0.8% | 142.5ms |      14 | `Nokogiri::XML::Node#attribute_nodes [c function]`         | `<unknown>` |
| 0.8% | 142.3ms |      14 | `IO#read [c function]`                                     | `<unknown>` |

##### Third-party

|    % |    Time | Samples | Function                                                        | Location                                                                                                       |
| ---: | ------: | ------: | --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 2.2% | 373.7ms |      37 | `block in decorate`                                             | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`                        |
| 1.4% | 243.3ms |      25 | `Nokogiri::HTML5::Node#write_to`                                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`                          |
| 1.2% | 203.1ms |      19 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |
| 1.2% | 196.5ms |      19 | `Loofah::Scrubber#traverse_conditionally_bottom_up`             | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`                                                  |
| 1.1% | 189.0ms |      20 | `Nokogiri::XML::NodeSet#each`                                   | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`                        |
| 1.1% | 189.0ms |      18 | `Loofah::ScrubBehavior::Node#scrub!`                            | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |
| 1.1% | 181.5ms |      16 | `Nokogiri::HTML5::DocumentFragment#initialize`                  | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb`             |
| 0.9% | 148.5ms |      15 | `block (2 levels) in translate`                                 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`                                             |
| 0.8% | 137.3ms |      13 | `Rails::HTML::PermitScrubber#skip_node?`                        | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`                                |
| 0.8% | 135.7ms |      13 | `block in each`                                                 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`                        |
| 0.7% | 114.4ms |      11 | `Rails::HTML::Sanitizer#properly_encode`                        | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`                                |
| 0.6% | 107.6ms |      10 | `Nokogiri::XML::Node#cdata?`                                    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`                            |
| 0.5% |  84.6ms |       9 | `Rails::HTML::Concern::Scrubber::SafeList#scrub`                | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`                                |
| 0.5% |  83.3ms |       8 | `block in force_correct_attribute_escaping!`                    | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                                               |
| 0.5% |  82.3ms |       8 | `ActionView::OutputBuffer#<<`                                   | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`                                           |
| 0.5% |  78.6ms |       8 | `block in scrub!`                                               | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |
| 0.5% |  77.9ms |       7 | `Loofah::HTML5::Scrub.prefixed_attribute_name`                  | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                                               |
| 0.4% |  73.0ms |       8 | `Nokogiri::XML::Document#decorators`                            | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`                        |
| 0.4% |  72.0ms |       7 | `Nokogiri::XML::Node#serialize`                                 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`                            |
| 0.4% |  71.3ms |       8 | `Loofah::ScrubBehavior.resolve_scrubber`                        | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |

##### Standard library

|     % |    Time | Samples | Function                                    | Location                                            |
| ----: | ------: | ------: | ------------------------------------------- | --------------------------------------------------- |
|  1.3% | 212.1ms |      18 | `Array#each`                                | `<internal:array>`                                  |
|  0.3% |  44.5ms |       5 | `Set#include?`                              | `/usr/local/lib/ruby/3.4.0/set.rb`                  |
|  0.1% |  21.7ms |       2 | `IO#readline`                               | `<internal:io>`                                     |
|  0.1% |  20.8ms |       2 | `Time#initialize`                           | `<internal:timev>`                                  |
|  0.1% |  19.9ms |       1 | `Integer#times`                             | `<internal:numeric>`                                |
|  0.1% |  19.5ms |       1 | `block (2 levels) in replace_require`       | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb`         |
|  0.1% |  13.3ms |       1 | `String#unpack`                             | `<internal:pack>`                                   |
|  0.1% |  12.9ms |       1 | `Singleton::SingletonClassMethods#instance` | `/usr/local/lib/ruby/3.4.0/singleton.rb`            |
|  0.1% |  11.5ms |       1 | `OpenSSL::Cipher#random_iv`                 | `/usr/local/lib/ruby/3.4.0/openssl/cipher.rb`       |
|  0.1% |  10.0ms |       1 | `block in <class:Requirement>`              | `/usr/local/lib/ruby/3.4.0/rubygems/requirement.rb` |
|  0.1% |   9.5ms |       1 | `Array#map`                                 | `<internal:array>`                                  |
|  0.1% |   8.6ms |       1 | `Kernel#Float`                              | `<internal:kernel>`                                 |
| <0.1% |   8.2ms |       1 | `Kernel#tap`                                | `<internal:kernel>`                                 |
| <0.1% |   6.2ms |       1 | `Random::Formatter#urlsafe_base64`          | `/usr/local/lib/ruby/3.4.0/random/formatter.rb`     |
| <0.1% |   6.2ms |       1 | `Set#initialize`                            | `/usr/local/lib/ruby/3.4.0/set.rb`                  |
| <0.1% |   6.0ms |       1 | `Gem::Version#<=>`                          | `/usr/local/lib/ruby/3.4.0/rubygems/version.rb`     |

##### Ours

|    % |    Time | Samples | Function                                                                                | Location                              |
| ---: | ------: | ------: | --------------------------------------------------------------------------------------- | ------------------------------------- |
| 1.9% | 328.5ms |      34 | `block in _app_views_statuses_index_html_erb___4544376073180091116_3128`                | `./app/views/statuses/index.html.erb` |
| 0.2% |  32.7ms |       3 | `block (2 levels) in _app_views_statuses_index_html_erb___4544376073180091116_3128`     | `./app/views/statuses/index.html.erb` |
| 0.1% |  12.0ms |       1 | `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` | `./app/views/statuses/index.html.erb` |

#### Lines

Lines with the largest contribution to each function's self time.

##### `block in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`)

|      % |    Time | Samples | Location                                                                                    |
| -----: | ------: | ------: | ------------------------------------------------------------------------------------------- |
| 100.0% | 373.7ms |      37 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:417` |

##### `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`)

|      % |    Time | Samples | Location                                 |
| -----: | ------: | ------: | ---------------------------------------- |
| 100.0% | 328.5ms |      34 | `./app/views/statuses/index.html.erb:29` |

##### `Nokogiri::HTML5::Node#write_to` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`)

|      % |    Time | Samples | Location                                                                                 |
| -----: | ------: | ------: | ---------------------------------------------------------------------------------------- |
| 100.0% | 243.3ms |      25 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:68` |

##### `Array#each` (`<internal:array>`)

|      % |    Time | Samples | Location               |
| -----: | ------: | ------: | ---------------------- |
| 100.0% | 212.1ms |      18 | `<internal:array>:231` |

##### `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb`)

|      % |    Time | Samples | Location                                                                                                          |
| -----: | ------: | ------: | ----------------------------------------------------------------------------------------------------------------- |
| 100.0% | 203.1ms |      19 | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb:37` |

##### `Loofah::Scrubber#traverse_conditionally_bottom_up` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`)

|      % |    Time | Samples | Location                                                          |
| -----: | ------: | ------: | ----------------------------------------------------------------- |
| 100.0% | 196.5ms |      19 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb:138` |

##### `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`)

|      % |    Time | Samples | Location                                                                                    |
| -----: | ------: | ------: | ------------------------------------------------------------------------------------------- |
| 100.0% | 189.0ms |      20 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:240` |

##### `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

|      % |    Time | Samples | Location                                                         |
| -----: | ------: | ------: | ---------------------------------------------------------------- |
| 100.0% | 189.0ms |      18 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:48` |

##### `Nokogiri::HTML5::DocumentFragment#initialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb`)

|      % |    Time | Samples | Location                                                                                               |
| -----: | ------: | ------: | ------------------------------------------------------------------------------------------------------ |
| 100.0% | 181.5ms |      16 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:171` |

##### `block (2 levels) in translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`)

|      % |    Time | Samples | Location                                                              |
| -----: | ------: | ------: | --------------------------------------------------------------------- |
| 100.0% | 148.5ms |      15 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:63` |

##### `Rails::HTML::PermitScrubber#skip_node?` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`)

|      % |    Time | Samples | Location                                                                           |
| -----: | ------: | ------: | ---------------------------------------------------------------------------------- |
| 100.0% | 137.3ms |      13 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:89` |

##### `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`)

|      % |    Time | Samples | Location                                                                                    |
| -----: | ------: | ------: | ------------------------------------------------------------------------------------------- |
| 100.0% | 135.7ms |      13 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:238` |

##### `Rails::HTML::Sanitizer#properly_encode` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`)

|      % |    Time | Samples | Location                                                                           |
| -----: | ------: | ------: | ---------------------------------------------------------------------------------- |
| 100.0% | 114.4ms |      11 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:34` |

##### `Nokogiri::XML::Node#cdata?` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`)

|      % |    Time | Samples | Location                                                                                 |
| -----: | ------: | ------: | ---------------------------------------------------------------------------------------- |
| 100.0% | 107.6ms |      10 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1269` |

##### `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`)

|      % |   Time | Samples | Location                                                                            |
| -----: | -----: | ------: | ----------------------------------------------------------------------------------- |
| 100.0% | 84.6ms |       9 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:172` |

##### `block in force_correct_attribute_escaping!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`)

|      % |   Time | Samples | Location                                                             |
| -----: | -----: | ------: | -------------------------------------------------------------------- |
| 100.0% | 83.3ms |       8 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:317` |

##### `ActionView::OutputBuffer#<<` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`)

|      % |   Time | Samples | Location                                                                |
| -----: | -----: | ------: | ----------------------------------------------------------------------- |
| 100.0% | 82.3ms |       8 | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb:52` |

##### `block in scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

|      % |   Time | Samples | Location                                                         |
| -----: | -----: | ------: | ---------------------------------------------------------------- |
| 100.0% | 78.6ms |       8 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:53` |

##### `Loofah::HTML5::Scrub.prefixed_attribute_name` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`)

|      % |   Time | Samples | Location                                                             |
| -----: | -----: | ------: | -------------------------------------------------------------------- |
| 100.0% | 77.9ms |       7 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:105` |

##### `Nokogiri::XML::Document#decorators` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`)

|      % |   Time | Samples | Location                                                                                    |
| -----: | -----: | ------: | ------------------------------------------------------------------------------------------- |
| 100.0% | 73.0ms |       8 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:372` |

##### `Nokogiri::XML::Node#serialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`)

|      % |   Time | Samples | Location                                                                                 |
| -----: | -----: | ------: | ---------------------------------------------------------------------------------------- |
| 100.0% | 72.0ms |       7 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1435` |

##### `Loofah::ScrubBehavior.resolve_scrubber` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

|      % |   Time | Samples | Location                                                         |
| -----: | -----: | ------: | ---------------------------------------------------------------- |
| 100.0% | 71.3ms |       8 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:66` |

##### `Set#include?` (`/usr/local/lib/ruby/3.4.0/set.rb`)

|      % |   Time | Samples | Location                               |
| -----: | -----: | ------: | -------------------------------------- |
| 100.0% | 44.5ms |       5 | `/usr/local/lib/ruby/3.4.0/set.rb:398` |

##### `block (2 levels) in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`)

|      % |   Time | Samples | Location                                 |
| -----: | -----: | ------: | ---------------------------------------- |
| 100.0% | 32.7ms |       3 | `./app/views/statuses/index.html.erb:19` |

##### `IO#readline` (`<internal:io>`)

|      % |   Time | Samples | Location            |
| -----: | -----: | ------: | ------------------- |
| 100.0% | 21.7ms |       2 | `<internal:io>:135` |

##### `Time#initialize` (`<internal:timev>`)

|      % |   Time | Samples | Location               |
| -----: | -----: | ------: | ---------------------- |
| 100.0% | 20.8ms |       2 | `<internal:timev>:453` |

##### `Integer#times` (`<internal:numeric>`)

|      % |   Time | Samples | Location                 |
| -----: | -----: | ------: | ------------------------ |
| 100.0% | 19.9ms |       1 | `<internal:numeric>:261` |

##### `block (2 levels) in replace_require` (`/usr/local/lib/ruby/3.4.0/bundled_gems.rb`)

|      % |   Time | Samples | Location                                       |
| -----: | -----: | ------: | ---------------------------------------------- |
| 100.0% | 19.5ms |       1 | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb:83` |

##### `String#unpack` (`<internal:pack>`)

|      % |   Time | Samples | Location             |
| -----: | -----: | ------: | -------------------- |
| 100.0% | 13.3ms |       1 | `<internal:pack>:26` |

##### `Singleton::SingletonClassMethods#instance` (`/usr/local/lib/ruby/3.4.0/singleton.rb`)

|      % |   Time | Samples | Location                                     |
| -----: | -----: | ------: | -------------------------------------------- |
| 100.0% | 12.9ms |       1 | `/usr/local/lib/ruby/3.4.0/singleton.rb:128` |

##### `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`)

|      % |   Time | Samples | Location                                 |
| -----: | -----: | ------: | ---------------------------------------- |
| 100.0% | 12.0ms |       1 | `./app/views/statuses/index.html.erb:33` |

##### `OpenSSL::Cipher#random_iv` (`/usr/local/lib/ruby/3.4.0/openssl/cipher.rb`)

|      % |   Time | Samples | Location                                         |
| -----: | -----: | ------: | ------------------------------------------------ |
| 100.0% | 11.5ms |       1 | `/usr/local/lib/ruby/3.4.0/openssl/cipher.rb:58` |

##### `block in <class:Requirement>` (`/usr/local/lib/ruby/3.4.0/rubygems/requirement.rb`)

|      % |   Time | Samples | Location                                               |
| -----: | -----: | ------: | ------------------------------------------------------ |
| 100.0% | 10.0ms |       1 | `/usr/local/lib/ruby/3.4.0/rubygems/requirement.rb:20` |

##### `Array#map` (`<internal:array>`)

|      % |  Time | Samples | Location               |
| -----: | ----: | ------: | ---------------------- |
| 100.0% | 9.5ms |       1 | `<internal:array>:251` |

##### `Kernel#Float` (`<internal:kernel>`)

|      % |  Time | Samples | Location                |
| -----: | ----: | ------: | ----------------------- |
| 100.0% | 8.6ms |       1 | `<internal:kernel>:199` |

##### `Kernel#tap` (`<internal:kernel>`)

|      % |  Time | Samples | Location               |
| -----: | ----: | ------: | ---------------------- |
| 100.0% | 8.2ms |       1 | `<internal:kernel>:93` |

##### `Random::Formatter#urlsafe_base64` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb`)

|      % |  Time | Samples | Location                                            |
| -----: | ----: | ------: | --------------------------------------------------- |
| 100.0% | 6.2ms |       1 | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:151` |

##### `Set#initialize` (`/usr/local/lib/ruby/3.4.0/set.rb`)

|      % |  Time | Samples | Location                               |
| -----: | ----: | ------: | -------------------------------------- |
| 100.0% | 6.2ms |       1 | `/usr/local/lib/ruby/3.4.0/set.rb:253` |

##### `Gem::Version#<=>` (`/usr/local/lib/ruby/3.4.0/rubygems/version.rb`)

|      % |  Time | Samples | Location                                            |
| -----: | ----: | ------: | --------------------------------------------------- |
| 100.0% | 6.0ms |       1 | `/usr/local/lib/ruby/3.4.0/rubygems/version.rb:406` |

#### Callers

Callers with the largest contribution to each function's self time. Inlining can make caller attribution imprecise.

##### `Nokogiri::Gumbo.fragment [c function]` (`<unknown>`)

|      % |    Time | Samples | Caller                                         | Location                                                                                           |
| -----: | ------: | ------: | ---------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% | 812.1ms |      81 | `Nokogiri::HTML5::DocumentFragment#initialize` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb` |

##### `(unknown) [c function]` (`<unknown>`)

|     % |    Time | Samples | Caller                                 | Location                                                                                |
| ----: | ------: | ------: | -------------------------------------- | --------------------------------------------------------------------------------------- |
| 55.0% | 411.7ms |      37 | `Kernel.require [c function]`          | `<unknown>`                                                                             |
| 20.7% | 155.1ms |      15 | `Kernel#require_relative [c function]` | `<unknown>`                                                                             |
| 18.1% | 135.8ms |      13 | `Array#each`                           | `<internal:array>`                                                                      |
|  4.6% |  34.2ms |       4 | `Kernel#require [c function]`          | `<unknown>`                                                                             |
|  1.5% |  11.4ms |       1 | `block in each`                        | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |

##### `Nokogiri::XML::Node#html_standard_serialize [c function]` (`<unknown>`)

|      % |    Time | Samples | Caller                           | Location                                                                              |
| -----: | ------: | ------: | -------------------------------- | ------------------------------------------------------------------------------------- |
| 100.0% | 668.0ms |      67 | `Nokogiri::HTML5::Node#write_to` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb` |

##### `Module#extend_object [c function]` (`<unknown>`)

|      % |    Time | Samples | Caller                       | Location    |
| -----: | ------: | ------: | ---------------------------- | ----------- |
| 100.0% | 645.8ms |      64 | `Kernel#extend [c function]` | `<unknown>` |

##### `Nokogiri::HTML4::Document.new [c function]` (`<unknown>`)

|      % |    Time | Samples | Caller                                             | Location                                                      |
| -----: | ------: | ------: | -------------------------------------------------- | ------------------------------------------------------------- |
| 100.0% | 492.0ms |      48 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |

##### `Kernel.require [c function]` (`<unknown>`)

|      % |    Time | Samples | Caller                                | Location                                    |
| -----: | ------: | ------: | ------------------------------------- | ------------------------------------------- |
| 100.0% | 447.8ms |      43 | `block (2 levels) in replace_require` | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb` |

##### `block in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`)

|      % |    Time | Samples | Caller                   | Location    |
| -----: | ------: | ------: | ------------------------ | ----------- |
| 100.0% | 373.7ms |      37 | `Hash#each [c function]` | `<unknown>` |

##### `Digest::Base#<< [c function]` (`<unknown>`)

|      % |    Time | Samples | Caller                 | Location                                             |
| -----: | ------: | ------: | ---------------------- | ---------------------------------------------------- |
| 100.0% | 368.3ms |      44 | `block in digest_body` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb` |

##### `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`)

|      % |    Time | Samples | Caller       | Location           |
| -----: | ------: | ------: | ------------ | ------------------ |
| 100.0% | 328.5ms |      34 | `Array#each` | `<internal:array>` |

##### `String#gsub [c function]` (`<unknown>`)

|     % |    Time | Samples | Caller                                                              | Location                                                                              |
| ----: | ------: | ------: | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| 35.6% | 102.8ms |      10 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape_segment` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb` |
| 18.6% |  53.8ms |       4 | `block in force_correct_attribute_escaping!`                        | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                      |
| 17.0% |  49.1ms |       5 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape`         | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb` |
| 16.7% |  48.1ms |       4 | `Loofah::HTML5::Scrub.decode_numeric_character_references`          | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                      |
|  7.8% |  22.6ms |       2 | `Loofah::HTML5::Scrub.allowed_uri?`                                 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                      |

##### `Nokogiri::XML::Node#children [c function]` (`<unknown>`)

|     % |    Time | Samples | Caller                                              | Location                                                                                         |
| ----: | ------: | ------: | --------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 38.6% | 108.1ms |      10 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`                                    |
| 33.7% |  94.3ms |       9 | `Loofah::ScrubBehavior::Node#scrub!`                | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                    |
| 27.7% |  77.7ms |       7 | `Nokogiri::XML::DocumentFragment#to_html`           | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb` |

##### `String#split [c function]` (`<unknown>`)

|     % |    Time | Samples | Caller                                                          | Location                                                                                                       |
| ----: | ------: | ------: | --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 50.9% | 137.7ms |      13 | `Loofah::HTML5::Scrub.scrub_uri_attribute`                      | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                                               |
| 49.1% | 132.7ms |      14 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |

##### `Nokogiri::HTML5::Node#write_to` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`)

|      % |    Time | Samples | Caller                          | Location                                                                            |
| -----: | ------: | ------: | ------------------------------- | ----------------------------------------------------------------------------------- |
| 100.0% | 243.3ms |      25 | `Nokogiri::XML::Node#serialize` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb` |

##### `Class#new [c function]` (`<unknown>`)

|     % |   Time | Samples | Caller                                                 | Location                                                                                          |
| ----: | -----: | ------: | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| 39.6% | 90.0ms |      10 | `ActiveSupport::NumberHelper::NumberConverter.convert` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |
| 16.3% | 37.0ms |       4 | `TZInfo::DayOfMonthTransitionRule#get_day`             | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/transition_rule.rb`                               |
| 13.5% | 30.6ms |       3 | `Nokogiri::HTML5::Node#write_to`                       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`             |
|  8.5% | 19.2ms |       2 | `ActionController::AllowBrowser#allow_browser`         | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/allow_browser.rb`            |
|  7.6% | 17.2ms |       2 | `Rails::HTML::Concern::Scrubber::SafeList#scrub`       | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`                   |

##### `Array#each` (`<internal:array>`)

|     % |   Time | Samples | Caller                                                                                  | Location                                                                                |
| ----: | -----: | ------: | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 20.0% | 42.4ms |       4 | `Enumerable#detect [c function]`                                                        | `<unknown>`                                                                             |
| 19.0% | 40.3ms |       3 | `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` | `./app/views/statuses/index.html.erb`                                                   |
| 15.3% | 32.4ms |       3 | `block in decorate`                                                                     | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |
| 13.5% | 28.7ms |       2 | `ActionDispatch::Journey::Format#evaluate`                                              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb`       |
| 12.7% | 26.9ms |       2 | `Enumerable#inject [c function]`                                                        | `<unknown>`                                                                             |

##### `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb`)

|      % |    Time | Samples | Caller                                                            | Location                                                                                                       |
| -----: | ------: | ------: | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 100.0% | 203.1ms |      19 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |

##### `Loofah::Scrubber#traverse_conditionally_bottom_up` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`)

|     % |    Time | Samples | Caller                                      | Location                                                      |
| ----: | ------: | ------: | ------------------------------------------- | ------------------------------------------------------------- |
| 65.5% | 128.7ms |      12 | `Loofah::Scrubber#traverse`                 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb` |
| 34.5% |  67.9ms |       7 | `block in traverse_conditionally_bottom_up` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb` |

##### `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`)

|     % |    Time | Samples | Caller                                              | Location                                                      |
| ----: | ------: | ------: | --------------------------------------------------- | ------------------------------------------------------------- |
| 53.6% | 101.3ms |      11 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb` |
| 26.4% |  49.9ms |       5 | `Enumerable#map [c function]`                       | `<unknown>`                                                   |
| 20.0% |  37.7ms |       4 | `Loofah::ScrubBehavior::NodeSet#scrub!`             | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |

##### `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

|     % |    Time | Samples | Caller                                           | Location                                                                        |
| ----: | ------: | ------: | ------------------------------------------------ | ------------------------------------------------------------------------------- |
| 93.8% | 177.2ms |      17 | `Rails::HTML::Concern::Scrubber::SafeList#scrub` | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb` |
|  6.2% |  11.8ms |       1 | `block in scrub!`                                | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                   |

##### `Nokogiri::HTML5::DocumentFragment#initialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb`)

|      % |    Time | Samples | Caller                                | Location                                                                                         |
| -----: | ------: | ------: | ------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 181.5ms |      16 | `Nokogiri::XML::DocumentFragment.new` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb` |

##### `String#encode [c function]` (`<unknown>`)

|     % |    Time | Samples | Caller                              | Location                                                                              |
| ----: | ------: | ------: | ----------------------------------- | ------------------------------------------------------------------------------------- |
| 74.2% | 124.9ms |      14 | `Nokogiri::HTML5::Node#write_to`    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb` |
| 25.8% |  43.5ms |       4 | `Loofah::HTML5::Scrub.allowed_uri?` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                      |

##### `String#gsub! [c function]` (`<unknown>`)

|     % |    Time | Samples | Caller                                     | Location                                                         |
| ----: | ------: | ------: | ------------------------------------------ | ---------------------------------------------------------------- |
| 76.2% | 126.1ms |      11 | `Loofah::HTML5::Scrub.allowed_uri?`        | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb` |
| 23.8% |  39.4ms |       3 | `Loofah::HTML5::Scrub.scrub_uri_attribute` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb` |

##### `String.new [c function]` (`<unknown>`)

|     % |    Time | Samples | Caller                          | Location                                                                                         |
| ----: | ------: | ------: | ------------------------------- | ------------------------------------------------------------------------------------------------ |
| 73.9% | 118.8ms |      11 | `String#html_safe`              | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/string/output_safety.rb` |
| 26.1% |  42.0ms |       4 | `Nokogiri::XML::Node#serialize` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`              |

##### `Kernel#lambda [c function]` (`<unknown>`)

|      % |    Time | Samples | Caller                           | Location                                                                              |
| -----: | ------: | ------: | -------------------------------- | ------------------------------------------------------------------------------------- |
| 100.0% | 160.3ms |      15 | `Nokogiri::HTML5::Node#write_to` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb` |

##### `Array#join [c function]` (`<unknown>`)

|     % |   Time | Samples | Caller                                                            | Location                                                                                                       |
| ----: | -----: | ------: | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 54.6% | 85.8ms |       8 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`   | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |
| 27.6% | 43.3ms |       5 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |
| 17.8% | 28.0ms |       3 | `Nokogiri::XML::NodeSet#to_html`                                  | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`                        |

##### `Nokogiri::XML::Node#node_name [c function]` (`<unknown>`)

|     % |   Time | Samples | Caller                                         | Location                                                                            |
| ----: | -----: | ------: | ---------------------------------------------- | ----------------------------------------------------------------------------------- |
| 20.6% | 31.6ms |       3 | `Loofah::HTML5::Scrub.scrub_attribute_value`   | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                    |
| 20.5% | 31.5ms |       4 | `Rails::HTML::PermitScrubber#allowed_node?`    | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`     |
| 18.3% | 28.1ms |       3 | `Loofah::HTML5::Scrub.prefixed_attribute_name` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                    |
| 14.1% | 21.7ms |       2 | `block in attributes`                          | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb` |
| 13.6% | 20.8ms |       2 | `block in scrub_attributes`                    | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`     |

##### `Regexp#match? [c function]` (`<unknown>`)

|     % |   Time | Samples | Caller                                                       | Location                                                                                 |
| ----: | -----: | ------: | ------------------------------------------------------------ | ---------------------------------------------------------------------------------------- |
| 49.0% | 73.7ms |       8 | `String#blank?`                                              | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/object/blank.rb` |
| 32.2% | 48.4ms |       5 | `ActionView::Helpers::TagHelper#ensure_valid_html5_tag_name` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`          |
| 12.8% | 19.3ms |       2 | `Loofah::HTML5::Scrub.scrub_uri_attribute`                   | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                         |
|  6.0% |  9.1ms |       1 | `ActionDispatch::FileHandler#compressible?`                  | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb`       |

##### `block (2 levels) in translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`)

|      % |    Time | Samples | Caller                      | Location    |
| -----: | ------: | ------: | --------------------------- | ----------- |
| 100.0% | 148.5ms |      15 | `Kernel#catch [c function]` | `<unknown>` |

##### `Nokogiri::XML::Node#attribute_nodes [c function]` (`<unknown>`)

|     % |   Time | Samples | Caller                                                   | Location                                                                            |
| ----: | -----: | ------: | -------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| 63.5% | 90.4ms |       9 | `Rails::HTML::PermitScrubber#scrub_attributes`           | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`     |
| 21.6% | 30.8ms |       3 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                    |
| 14.9% | 21.3ms |       2 | `Nokogiri::XML::Node#attributes`                         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb` |

##### `IO#read [c function]` (`<unknown>`)

|      % |    Time | Samples | Caller                                           | Location                                                                         |
| -----: | ------: | ------: | ------------------------------------------------ | -------------------------------------------------------------------------------- |
| 100.0% | 142.3ms |      14 | `TZInfo::DataSources::ZoneinfoReader#check_read` | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb` |

##### `Rails::HTML::PermitScrubber#skip_node?` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`)

|      % |    Time | Samples | Caller                              | Location                                                                        |
| -----: | ------: | ------: | ----------------------------------- | ------------------------------------------------------------------------------- |
| 100.0% | 137.3ms |      13 | `Rails::HTML::PermitScrubber#scrub` | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb` |

##### `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`)

|      % |    Time | Samples | Caller                      | Location    |
| -----: | ------: | ------: | --------------------------- | ----------- |
| 100.0% | 135.7ms |      13 | `Integer#upto [c function]` | `<unknown>` |

##### `Rails::HTML::Sanitizer#properly_encode` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`)

|      % |    Time | Samples | Caller                                                   | Location                                                                        |
| -----: | ------: | ------: | -------------------------------------------------------- | ------------------------------------------------------------------------------- |
| 100.0% | 114.4ms |      11 | `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb` |

##### `Nokogiri::XML::Node#cdata?` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`)

|      % |    Time | Samples | Caller                                       | Location                                                         |
| -----: | ------: | ------: | -------------------------------------------- | ---------------------------------------------------------------- |
| 100.0% | 107.6ms |      10 | `Loofah::HTML5::Scrub.cdata_needs_escaping?` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb` |

##### `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`)

|      % |   Time | Samples | Caller                                            | Location                                                                        |
| -----: | -----: | ------: | ------------------------------------------------- | ------------------------------------------------------------------------------- |
| 100.0% | 84.6ms |       9 | `Rails::HTML::Concern::ComposedSanitize#sanitize` | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb` |

##### `block in force_correct_attribute_escaping!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`)

|      % |   Time | Samples | Caller       | Location           |
| -----: | -----: | ------: | ------------ | ------------------ |
| 100.0% | 83.3ms |       8 | `Array#each` | `<internal:array>` |

##### `ActionView::OutputBuffer#<<` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`)

|     % |   Time | Samples | Caller                                                                                       | Location                                   |
| ----: | -----: | ------: | -------------------------------------------------------------------------------------------- | ------------------------------------------ |
| 60.3% | 49.7ms |       5 | `block in _app_views_statuses_index_html_erb___4544376073180091116_3128`                     | `./app/views/statuses/index.html.erb`      |
| 39.7% | 32.7ms |       3 | `#<Class:0xffff86726ec0>#_app_views_layouts_application_html_erb___2491431836859781413_3952` | `./app/views/layouts/application.html.erb` |

##### `block in scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

|      % |   Time | Samples | Caller          | Location                                                                                |
| -----: | -----: | ------: | --------------- | --------------------------------------------------------------------------------------- |
| 100.0% | 78.6ms |       8 | `block in each` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |

##### `Loofah::HTML5::Scrub.prefixed_attribute_name` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`)

|      % |   Time | Samples | Caller                                        | Location                                                                        |
| -----: | -----: | ------: | --------------------------------------------- | ------------------------------------------------------------------------------- |
| 100.0% | 77.9ms |       7 | `Rails::HTML::PermitScrubber#scrub_attribute` | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb` |

##### `Nokogiri::XML::Document#decorators` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`)

|      % |   Time | Samples | Caller                                 | Location                                                      |
| -----: | -----: | ------: | -------------------------------------- | ------------------------------------------------------------- |
| 100.0% | 73.0ms |       8 | `Loofah::DocumentDecorator#initialize` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |

##### `Nokogiri::XML::Node#serialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`)

|      % |   Time | Samples | Caller                          | Location                                                                            |
| -----: | -----: | ------: | ------------------------------- | ----------------------------------------------------------------------------------- |
| 100.0% | 72.0ms |       7 | `Nokogiri::XML::Node#to_format` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb` |

##### `Loofah::ScrubBehavior.resolve_scrubber` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

|      % |   Time | Samples | Caller                               | Location                                                      |
| -----: | -----: | ------: | ------------------------------------ | ------------------------------------------------------------- |
| 100.0% | 71.3ms |       8 | `Loofah::ScrubBehavior::Node#scrub!` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |

##### `Set#include?` (`/usr/local/lib/ruby/3.4.0/set.rb`)

|     % |   Time | Samples | Caller                                       | Location                                                         |
| ----: | -----: | ------: | -------------------------------------------- | ---------------------------------------------------------------- |
| 52.6% | 23.4ms |       3 | `Loofah::HTML5::Scrub.scrub_uri_attribute`   | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb` |
| 25.0% | 11.1ms |       1 | `Loofah::HTML5::Scrub.scrub_attribute_value` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb` |
| 22.3% |  9.9ms |       1 | `I18n::Base#locale_available?`               | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`                 |

##### `block (2 levels) in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`)

|      % |   Time | Samples | Caller       | Location           |
| -----: | -----: | ------: | ------------ | ------------------ |
| 100.0% | 32.7ms |       3 | `Array#each` | `<internal:array>` |

##### `IO#readline` (`<internal:io>`)

|     % |   Time | Samples | Caller                                      | Location                                                                         |
| ----: | -----: | ------: | ------------------------------------------- | -------------------------------------------------------------------------------- |
| 53.1% | 11.5ms |       1 | `block in data`                             | `/usr/local/lib/ruby/3.4.0/rubygems/stub_specification.rb`                       |
| 46.9% | 10.2ms |       1 | `TZInfo::DataSources::ZoneinfoReader#parse` | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb` |

##### `Time#initialize` (`<internal:timev>`)

|      % |   Time | Samples | Caller                   | Location    |
| -----: | -----: | ------: | ------------------------ | ----------- |
| 100.0% | 20.8ms |       2 | `Class#new [c function]` | `<unknown>` |

##### `Integer#times` (`<internal:numeric>`)

|      % |   Time | Samples | Caller                                                          | Location                                                                                                       |
| -----: | -----: | ------: | --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 100.0% | 19.9ms |       1 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |

##### `block (2 levels) in replace_require` (`/usr/local/lib/ruby/3.4.0/bundled_gems.rb`)

|      % |   Time | Samples | Caller                        | Location    |
| -----: | -----: | ------: | ----------------------------- | ----------- |
| 100.0% | 19.5ms |       1 | `Kernel.require [c function]` | `<unknown>` |

##### `String#unpack` (`<internal:pack>`)

|      % |   Time | Samples | Caller           | Location                                                                         |
| -----: | -----: | ------: | ---------------- | -------------------------------------------------------------------------------- |
| 100.0% | 13.3ms |       1 | `block in parse` | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb` |

##### `Singleton::SingletonClassMethods#instance` (`/usr/local/lib/ruby/3.4.0/singleton.rb`)

|      % |   Time | Samples | Caller            | Location                                                                                |
| -----: | -----: | ------: | ----------------- | --------------------------------------------------------------------------------------- |
| 100.0% | 12.9ms |       1 | `Nokogiri.jruby?` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/version/info.rb` |

##### `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`)

|      % |   Time | Samples | Caller                            | Location    |
| -----: | -----: | ------: | --------------------------------- | ----------- |
| 100.0% | 12.0ms |       1 | `Kernel#public_send [c function]` | `<unknown>` |

##### `OpenSSL::Cipher#random_iv` (`/usr/local/lib/ruby/3.4.0/openssl/cipher.rb`)

|      % |   Time | Samples | Caller                                    | Location                                                                             |
| -----: | -----: | ------: | ----------------------------------------- | ------------------------------------------------------------------------------------ |
| 100.0% | 11.5ms |       1 | `ActiveSupport::MessageEncryptor#encrypt` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/message_encryptor.rb` |

##### `block in <class:Requirement>` (`/usr/local/lib/ruby/3.4.0/rubygems/requirement.rb`)

|      % |   Time | Samples | Caller                   | Location                                            |
| -----: | -----: | ------: | ------------------------ | --------------------------------------------------- |
| 100.0% | 10.0ms |       1 | `block in satisfied_by?` | `/usr/local/lib/ruby/3.4.0/rubygems/requirement.rb` |

##### `Array#map` (`<internal:array>`)

|      % |  Time | Samples | Caller                                    | Location                                                                            |
| -----: | ----: | ------: | ----------------------------------------- | ----------------------------------------------------------------------------------- |
| 100.0% | 9.5ms |       1 | `ActiveSupport::BroadcastLogger#dispatch` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/broadcast_logger.rb` |

##### `Kernel#Float` (`<internal:kernel>`)

|      % |  Time | Samples | Caller                                          | Location                                                                           |
| -----: | ----: | ------: | ----------------------------------------------- | ---------------------------------------------------------------------------------- |
| 100.0% | 8.6ms |       1 | `ActionView::Helpers::NumberHelper#parse_float` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb` |

##### `Kernel#tap` (`<internal:kernel>`)

|      % |  Time | Samples | Caller                                                          | Location                                                                                 |
| -----: | ----: | ------: | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| 100.0% | 8.2ms |       1 | `ActionController::DefaultHeaders::ClassMethods#make_response!` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/default_headers.rb` |

##### `Random::Formatter#urlsafe_base64` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb`)

|      % |  Time | Samples | Caller                                                           | Location                                                                                            |
| -----: | ----: | ------: | ---------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 100.0% | 6.2ms |       1 | `ActionController::RequestForgeryProtection#generate_csrf_token` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb` |

##### `Set#initialize` (`/usr/local/lib/ruby/3.4.0/set.rb`)

|      % |  Time | Samples | Caller                   | Location    |
| -----: | ----: | ------: | ------------------------ | ----------- |
| 100.0% | 6.2ms |       1 | `Class#new [c function]` | `<unknown>` |

##### `Gem::Version#<=>` (`/usr/local/lib/ruby/3.4.0/rubygems/version.rb`)

|      % |  Time | Samples | Caller                      | Location    |
| -----: | ----: | ------: | --------------------------- | ----------- |
| 100.0% | 6.0ms |       1 | `Comparable#< [c function]` | `<unknown>` |

### Total time

Functions with the most wall time spent within the function and its callees. Every value includes callees.

|      % |   Time | Samples | Function                                 | Location                                                                                     |
| -----: | -----: | ------: | ---------------------------------------- | -------------------------------------------------------------------------------------------- |
| 100.0% | 16.90s |   1,662 | `<main>`                                 | `profile.rb`                                                                                 |
|  88.5% | 14.95s |   1,475 | `Rails::Engine#call`                     | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb`                                  |
|  88.4% | 14.94s |   1,473 | `ActionDispatch::SSL#call`               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb`              |
|  88.4% | 14.94s |   1,473 | `ActionDispatch::AssumeSSL#call`         | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb`       |
|  88.3% | 14.91s |   1,470 | `Rack::Sendfile#call`                    | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb`                                     |
|  88.2% | 14.91s |   1,469 | `ActionDispatch::Static#call`            | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb`           |
|  87.7% | 14.82s |   1,460 | `ActionDispatch::Executor#call`          | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb`         |
|  87.7% | 14.82s |   1,459 | `ActionDispatch::RequestId#call`         | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb`       |
|  87.7% | 14.82s |   1,459 | `Rack::MethodOverride#call`              | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb`                              |
|  87.7% | 14.82s |   1,459 | `Rack::Runtime#call`                     | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb`                                      |
|  87.5% | 14.78s |   1,455 | `Rails::Rack::Logger#call_app`           | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb`                             |
|  87.5% | 14.78s |   1,455 | `Rails::Rack::Logger#call`               | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb`                             |
|  87.5% | 14.78s |   1,455 | `Rails::Rack::SilenceRequest#call`       | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb`                    |
|  87.5% | 14.78s |   1,455 | `ActionDispatch::RemoteIp#call`          | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb`        |
|  87.5% | 14.78s |   1,455 | `ActiveSupport::Callbacks#run_callbacks` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`                 |
|  87.3% | 14.75s |   1,451 | `ActionDispatch::Cookies#call`           | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb`          |
|  87.3% | 14.75s |   1,451 | `block in call`                          | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb`        |
|  87.3% | 14.75s |   1,451 | `ActionDispatch::Callbacks#call`         | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb`        |
|  87.3% | 14.75s |   1,451 | `ActionDispatch::DebugExceptions#call`   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb` |
|  87.3% | 14.75s |   1,451 | `ActionDispatch::ShowExceptions#call`    | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb`  |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Native

|     % |    Time | Samples | Function                                                   | Location    |
| ----: | ------: | ------: | ---------------------------------------------------------- | ----------- |
| 80.0% |  13.51s |   1,314 | `Kernel#public_send [c function]`                          | `<unknown>` |
| 30.3% |   5.11s |     498 | `Integer#upto [c function]`                                | `<unknown>` |
| 17.3% |   2.92s |     287 | `(unknown) [c function]`                                   | `<unknown>` |
| 12.1% |   2.05s |     202 | `Enumerable#map [c function]`                              | `<unknown>` |
| 11.1% |   1.88s |     180 | `Kernel#require_relative [c function]`                     | `<unknown>` |
|  8.4% |   1.41s |     139 | `Hash#each [c function]`                                   | `<unknown>` |
|  7.9% |   1.33s |     127 | `Kernel#catch [c function]`                                | `<unknown>` |
|  7.0% |   1.18s |     111 | `Kernel.require [c function]`                              | `<unknown>` |
|  6.6% |   1.11s |     111 | `Nokogiri::Gumbo.fragment [c function]`                    | `<unknown>` |
|  6.1% |   1.03s |      98 | `Nokogiri::XML::Node#children [c function]`                | `<unknown>` |
|  6.0% |   1.02s |     102 | `BasicObject#instance_exec [c function]`                   | `<unknown>` |
|  5.6% | 939.4ms |      94 | `Array#each [c function]`                                  | `<unknown>` |
|  5.2% | 886.6ms |      88 | `Method#call [c function]`                                 | `<unknown>` |
|  4.6% | 785.1ms |      77 | `Class#new [c function]`                                   | `<unknown>` |
|  4.3% | 721.9ms |      71 | `Kernel#extend [c function]`                               | `<unknown>` |
|  4.0% | 668.0ms |      67 | `Nokogiri::XML::Node#html_standard_serialize [c function]` | `<unknown>` |
|  3.9% | 666.9ms |      65 | `Nokogiri::HTML4::Document.new [c function]`               | `<unknown>` |
|  3.8% | 645.8ms |      64 | `Module#extend_object [c function]`                        | `<unknown>` |
|  3.1% | 524.8ms |      52 | `IO.open [c function]`                                     | `<unknown>` |
|  2.4% | 404.6ms |      39 | `Nokogiri::XML::Node#attribute_nodes [c function]`         | `<unknown>` |

##### Third-party

|     % |   Time | Samples | Function                                     | Location                                                                                     |
| ----: | -----: | ------: | -------------------------------------------- | -------------------------------------------------------------------------------------------- |
| 88.5% | 14.95s |   1,475 | `Rails::Engine#call`                         | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb`                                  |
| 88.4% | 14.94s |   1,473 | `ActionDispatch::SSL#call`                   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb`              |
| 88.4% | 14.94s |   1,473 | `ActionDispatch::AssumeSSL#call`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb`       |
| 88.3% | 14.91s |   1,470 | `Rack::Sendfile#call`                        | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb`                                     |
| 88.2% | 14.91s |   1,469 | `ActionDispatch::Static#call`                | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb`           |
| 87.7% | 14.82s |   1,460 | `ActionDispatch::Executor#call`              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb`         |
| 87.7% | 14.82s |   1,459 | `ActionDispatch::RequestId#call`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb`       |
| 87.7% | 14.82s |   1,459 | `Rack::MethodOverride#call`                  | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb`                              |
| 87.7% | 14.82s |   1,459 | `Rack::Runtime#call`                         | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb`                                      |
| 87.5% | 14.78s |   1,455 | `Rails::Rack::Logger#call_app`               | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb`                             |
| 87.5% | 14.78s |   1,455 | `Rails::Rack::Logger#call`                   | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb`                             |
| 87.5% | 14.78s |   1,455 | `Rails::Rack::SilenceRequest#call`           | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb`                    |
| 87.5% | 14.78s |   1,455 | `ActionDispatch::RemoteIp#call`              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb`        |
| 87.5% | 14.78s |   1,455 | `ActiveSupport::Callbacks#run_callbacks`     | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`                 |
| 87.3% | 14.75s |   1,451 | `ActionDispatch::Cookies#call`               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb`          |
| 87.3% | 14.75s |   1,451 | `block in call`                              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb`        |
| 87.3% | 14.75s |   1,451 | `ActionDispatch::Callbacks#call`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb`        |
| 87.3% | 14.75s |   1,451 | `ActionDispatch::DebugExceptions#call`       | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb` |
| 87.3% | 14.75s |   1,451 | `ActionDispatch::ShowExceptions#call`        | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb`  |
| 87.2% | 14.73s |   1,449 | `Rack::Session::Abstract::Persisted#context` | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb`                  |

##### Standard library

|     % |    Time | Samples | Function                              | Location                                                                   |
| ----: | ------: | ------: | ------------------------------------- | -------------------------------------------------------------------------- |
| 86.7% |  14.65s |   1,439 | `Array#each`                          | `<internal:array>`                                                         |
|  7.0% |   1.18s |     111 | `block (2 levels) in replace_require` | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb`                                |
|  0.9% | 147.9ms |      13 | `Integer#times`                       | `<internal:numeric>`                                                       |
|  0.7% | 120.9ms |      13 | `Kernel#require`                      | `<internal:/usr/local/lib/ruby/3.4.0/rubygems/core_ext/kernel_require.rb>` |
|  0.5% |  82.5ms |      11 | `Random::Formatter#random_bytes`      | `/usr/local/lib/ruby/3.4.0/random/formatter.rb`                            |
|  0.4% |  69.7ms |       7 | `Bundler.setup`                       | `/usr/local/lib/ruby/3.4.0/bundler.rb`                                     |
|  0.4% |  69.7ms |       7 | `block in <top (required)>`           | `/usr/local/lib/ruby/3.4.0/bundler/setup.rb`                               |
|  0.4% |  69.7ms |       7 | `Bundler::UI::Shell#with_level`       | `/usr/local/lib/ruby/3.4.0/bundler/ui/shell.rb`                            |
|  0.4% |  69.7ms |       7 | `Bundler::UI::Shell#silence`          | `/usr/local/lib/ruby/3.4.0/bundler/ui/shell.rb`                            |
|  0.4% |  62.4ms |       6 | `OpenSSL::HMAC.digest`                | `/usr/local/lib/ruby/3.4.0/openssl/hmac.rb`                                |
|  0.3% |  49.6ms |       5 | `Array#map`                           | `<internal:array>`                                                         |
|  0.3% |  44.5ms |       5 | `Set#include?`                        | `/usr/local/lib/ruby/3.4.0/set.rb`                                         |
|  0.2% |  40.4ms |       4 | `Bundler.definition`                  | `/usr/local/lib/ruby/3.4.0/bundler.rb`                                     |
|  0.2% |  38.7ms |       5 | `Kernel#tap`                          | `<internal:kernel>`                                                        |
|  0.2% |  31.5ms |       4 | `Random::Formatter#uuid`              | `/usr/local/lib/ruby/3.4.0/random/formatter.rb`                            |
|  0.2% |  31.3ms |       3 | `Bundler::Dsl.evaluate`               | `/usr/local/lib/ruby/3.4.0/bundler/dsl.rb`                                 |
|  0.2% |  31.3ms |       3 | `Bundler::Definition.build`           | `/usr/local/lib/ruby/3.4.0/bundler/definition.rb`                          |
|  0.2% |  29.2ms |       3 | `Bundler::Runtime#setup`              | `/usr/local/lib/ruby/3.4.0/bundler/runtime.rb`                             |
|  0.1% |  24.5ms |       3 | `Random::Formatter#urlsafe_base64`    | `/usr/local/lib/ruby/3.4.0/random/formatter.rb`                            |
|  0.1% |  23.9ms |       3 | `MonitorMixin#mon_synchronize`        | `/usr/local/lib/ruby/3.4.0/monitor.rb`                                     |

##### Ours

|      % |    Time | Samples | Function                                                                                     | Location                                   |
| -----: | ------: | ------: | -------------------------------------------------------------------------------------------- | ------------------------------------------ |
| 100.0% |  16.90s |   1,662 | `<main>`                                                                                     | `profile.rb`                               |
|  77.8% |  13.15s |   1,279 | `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128`      | `./app/views/statuses/index.html.erb`      |
|  77.4% |  13.07s |   1,273 | `block in _app_views_statuses_index_html_erb___4544376073180091116_3128`                     | `./app/views/statuses/index.html.erb`      |
|   2.2% | 368.2ms |      35 | `#<Class:0xffff86726ec0>#_app_views_layouts_application_html_erb___2491431836859781413_3952` | `./app/views/layouts/application.html.erb` |
|   1.1% | 180.3ms |      17 | `block (2 levels) in _app_views_statuses_index_html_erb___4544376073180091116_3128`          | `./app/views/statuses/index.html.erb`      |
|   0.1% |  21.2ms |       2 | `<compiled>`                                                                                 | `./Gemfile`                                |

#### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `Rails::Engine#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb`)

|      % |   Time | Samples | Caller   | Location     |
| -----: | -----: | ------: | -------- | ------------ |
| 100.0% | 14.95s |   1,475 | `<main>` | `profile.rb` |

##### `ActionDispatch::SSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb`)

|      % |   Time | Samples | Caller                           | Location                                                                               |
| -----: | -----: | ------: | -------------------------------- | -------------------------------------------------------------------------------------- |
| 100.0% | 14.94s |   1,473 | `ActionDispatch::AssumeSSL#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb` |

##### `ActionDispatch::AssumeSSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb`)

|      % |   Time | Samples | Caller               | Location                                                    |
| -----: | -----: | ------: | -------------------- | ----------------------------------------------------------- |
| 100.0% | 14.94s |   1,473 | `Rails::Engine#call` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb` |

##### `Rack::Sendfile#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb`)

|      % |   Time | Samples | Caller                     | Location                                                                        |
| -----: | -----: | ------: | -------------------------- | ------------------------------------------------------------------------------- |
| 100.0% | 14.91s |   1,470 | `ActionDispatch::SSL#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb` |

##### `ActionDispatch::Static#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb`)

|      % |   Time | Samples | Caller                | Location                                                 |
| -----: | -----: | ------: | --------------------- | -------------------------------------------------------- |
| 100.0% | 14.91s |   1,469 | `Rack::Sendfile#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb` |

##### `ActionDispatch::Executor#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb`)

|      % |   Time | Samples | Caller                        | Location                                                                           |
| -----: | -----: | ------: | ----------------------------- | ---------------------------------------------------------------------------------- |
| 100.0% | 14.82s |   1,460 | `ActionDispatch::Static#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb` |

##### `ActionDispatch::RequestId#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb`)

|      % |   Time | Samples | Caller                      | Location                                                        |
| -----: | -----: | ------: | --------------------------- | --------------------------------------------------------------- |
| 100.0% | 14.82s |   1,459 | `Rack::MethodOverride#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb` |

##### `Rack::MethodOverride#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb`)

|      % |   Time | Samples | Caller               | Location                                                |
| -----: | -----: | ------: | -------------------- | ------------------------------------------------------- |
| 100.0% | 14.82s |   1,459 | `Rack::Runtime#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb` |

##### `Rack::Runtime#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb`)

|      % |   Time | Samples | Caller                          | Location                                                                             |
| -----: | -----: | ------: | ------------------------------- | ------------------------------------------------------------------------------------ |
| 100.0% | 14.82s |   1,459 | `ActionDispatch::Executor#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb` |

##### `Rails::Rack::Logger#call_app` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb`)

|      % |   Time | Samples | Caller                     | Location                                                         |
| -----: | -----: | ------: | -------------------------- | ---------------------------------------------------------------- |
| 100.0% | 14.78s |   1,455 | `Rails::Rack::Logger#call` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb` |

##### `Rails::Rack::Logger#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb`)

|      % |   Time | Samples | Caller                             | Location                                                                  |
| -----: | -----: | ------: | ---------------------------------- | ------------------------------------------------------------------------- |
| 100.0% | 14.78s |   1,455 | `Rails::Rack::SilenceRequest#call` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb` |

##### `Rails::Rack::SilenceRequest#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb`)

|      % |   Time | Samples | Caller                          | Location                                                                              |
| -----: | -----: | ------: | ------------------------------- | ------------------------------------------------------------------------------------- |
| 100.0% | 14.78s |   1,455 | `ActionDispatch::RemoteIp#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb` |

##### `ActionDispatch::RemoteIp#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb`)

|      % |   Time | Samples | Caller                           | Location                                                                               |
| -----: | -----: | ------: | -------------------------------- | -------------------------------------------------------------------------------------- |
| 100.0% | 14.78s |   1,455 | `ActionDispatch::RequestId#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb` |

##### `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`)

|     % |   Time | Samples | Caller                                         | Location                                                                              |
| ----: | -----: | ------: | ---------------------------------------------- | ------------------------------------------------------------------------------------- |
| 99.8% | 14.75s |   1,451 | `ActionDispatch::Callbacks#call`               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb` |
| 94.4% | 13.95s |   1,359 | `AbstractController::Callbacks#process_action` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`        |
|  0.2% | 25.3ms |       3 | `ActiveSupport::ExecutionWrapper#complete`     | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb`  |
| <0.1% |  5.4ms |       1 | `ActiveSupport::ExecutionWrapper#run`          | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb`  |

##### `ActionDispatch::Cookies#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb`)

|      % |   Time | Samples | Caller          | Location                                                                              |
| -----: | -----: | ------: | --------------- | ------------------------------------------------------------------------------------- |
| 100.0% | 14.75s |   1,451 | `block in call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb` |

##### `block in call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb`)

|      % |   Time | Samples | Caller                                   | Location                                                                     |
| -----: | -----: | ------: | ---------------------------------------- | ---------------------------------------------------------------------------- |
| 100.0% | 14.75s |   1,451 | `ActiveSupport::Callbacks#run_callbacks` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb` |

##### `ActionDispatch::Callbacks#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb`)

|      % |   Time | Samples | Caller                                 | Location                                                                                     |
| -----: | -----: | ------: | -------------------------------------- | -------------------------------------------------------------------------------------------- |
| 100.0% | 14.75s |   1,451 | `ActionDispatch::DebugExceptions#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb` |

##### `ActionDispatch::DebugExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb`)

|      % |   Time | Samples | Caller                                | Location                                                                                    |
| -----: | -----: | ------: | ------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% | 14.75s |   1,451 | `ActionDispatch::ShowExceptions#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb` |

##### `ActionDispatch::ShowExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb`)

|      % |   Time | Samples | Caller                         | Location                                                         |
| -----: | -----: | ------: | ------------------------------ | ---------------------------------------------------------------- |
| 100.0% | 14.75s |   1,451 | `Rails::Rack::Logger#call_app` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb` |

##### `Rack::Session::Abstract::Persisted#context` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb`)

|      % |   Time | Samples | Caller                                    | Location                                                                    |
| -----: | -----: | ------: | ----------------------------------------- | --------------------------------------------------------------------------- |
| 100.0% | 14.73s |   1,449 | `Rack::Session::Abstract::Persisted#call` | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb` |

##### `Array#each` (`<internal:array>`)

|     % |    Time | Samples | Caller                                                                                  | Location                                                                                |
| ----: | ------: | ------: | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 96.9% |  14.20s |   1,386 | `ActionDispatch::Journey::Router#recognize`                                             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`         |
| 89.5% |  13.11s |   1,276 | `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` | `./app/views/statuses/index.html.erb`                                                   |
|  7.4% |   1.09s |     104 | `Rails::HTML::PermitScrubber#scrub_attributes`                                          | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`         |
|  5.3% | 774.5ms |      76 | `block in decorate`                                                                     | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |
|  4.8% | 705.6ms |      67 | `I18n::Backend::Fallbacks#translate`                                                    | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`                      |

##### `Kernel#public_send [c function]` (`<unknown>`)

|      % |   Time | Samples | Caller                                   | Location                                                                           |
| -----: | -----: | ------: | ---------------------------------------- | ---------------------------------------------------------------------------------- |
| 100.0% | 13.51s |   1,314 | `ActionView::Base#_run`                  | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`                  |
|  19.4% |  2.62s |     248 | `block in delegate_number_helper_method` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb` |

##### `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`)

|      % |   Time | Samples | Caller                            | Location    |
| -----: | -----: | ------: | --------------------------------- | ----------- |
| 100.0% | 13.15s |   1,279 | `Kernel#public_send [c function]` | `<unknown>` |

##### `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`)

|      % |   Time | Samples | Caller       | Location           |
| -----: | -----: | ------: | ------------ | ------------------ |
| 100.0% | 13.07s |   1,273 | `Array#each` | `<internal:array>` |

##### `Integer#upto [c function]` (`<unknown>`)

|     % |    Time | Samples | Caller                         | Location                                                                                |
| ----: | ------: | ------: | ------------------------------ | --------------------------------------------------------------------------------------- |
| 95.3% |   4.87s |     474 | `Nokogiri::XML::NodeSet#each`  | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |
|  4.7% | 238.6ms |      24 | `Enumerator#each [c function]` | `<unknown>`                                                                             |

##### `(unknown) [c function]` (`<unknown>`)

|     % |    Time | Samples | Caller                                 | Location                                                                                |
| ----: | ------: | ------: | -------------------------------------- | --------------------------------------------------------------------------------------- |
| 57.5% |   1.68s |     167 | `block in each`                        | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |
| 14.5% | 423.5ms |      38 | `Kernel.require [c function]`          | `<unknown>`                                                                             |
|  8.2% | 238.6ms |      24 | `Integer#upto [c function]`            | `<unknown>`                                                                             |
|  7.7% | 225.5ms |      22 | `Array#each`                           | `<internal:array>`                                                                      |
|  5.3% | 155.1ms |      15 | `Kernel#require_relative [c function]` | `<unknown>`                                                                             |

##### `Enumerable#map [c function]` (`<unknown>`)

|     % |    Time | Samples | Caller                                      | Location                                                                                |
| ----: | ------: | ------: | ------------------------------------------- | --------------------------------------------------------------------------------------- |
| 93.8% |   1.92s |     190 | `Nokogiri::XML::NodeSet#to_html`            | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |
|  5.6% | 114.6ms |      11 | `TZInfo::DataSources::ZoneinfoReader#parse` | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb`        |
|  0.6% |  12.3ms |       1 | `Kernel#require_relative [c function]`      | `<unknown>`                                                                             |

##### `Kernel#require_relative [c function]` (`<unknown>`)

|      % |    Time | Samples | Caller                                    | Location                                               |
| -----: | ------: | ------: | ----------------------------------------- | ------------------------------------------------------ |
| 100.0% |   1.88s |     180 | `<main>`                                  | `profile.rb`                                           |
|  52.2% | 980.2ms |      91 | `Kernel#require_relative [c function]`    | `<unknown>`                                            |
|  22.8% | 428.3ms |      41 | `Kernel.require [c function]`             | `<unknown>`                                            |
|   3.4% |  64.1ms |       6 | `Kernel#require [c function]`             | `<unknown>`                                            |
|   1.1% |  21.2ms |       2 | `Bundler::Source::Rubygems#normalize_uri` | `/usr/local/lib/ruby/3.4.0/bundler/source/rubygems.rb` |

##### `Hash#each [c function]` (`<unknown>`)

|     % |   Time | Samples | Caller                             | Location                                                                                |
| ----: | -----: | ------: | ---------------------------------- | --------------------------------------------------------------------------------------- |
| 94.4% |  1.34s |     131 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |
|  4.1% | 58.4ms |       6 | `block in eager_load`              | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/loader/eager_load.rb`               |
|  0.9% | 12.3ms |       1 | `Enumerable#map [c function]`      | `<unknown>`                                                                             |
|  0.6% |  8.7ms |       1 | `I18n::Railtie.initialize_i18n`    | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/i18n_railtie.rb`         |

##### `Kernel#catch [c function]` (`<unknown>`)

|     % |    Time | Samples | Caller                                                            | Location                                                                     |
| ----: | ------: | ------: | ----------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| 98.1% |   1.30s |     124 | `I18n::Base#translate_key`                                        | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`                             |
| 51.5% | 684.5ms |      65 | `block in translate`                                              | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`           |
|  2.0% |  27.2ms |       2 | `I18n::Backend::Fallbacks#resolve_entry`                          | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`           |
|  1.9% |  25.3ms |       3 | `ActiveSupport::Callbacks::CallbackChain::DefaultTerminator#call` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb` |

##### `Kernel.require [c function]` (`<unknown>`)

|      % |  Time | Samples | Caller                                | Location                                    |
| -----: | ----: | ------: | ------------------------------------- | ------------------------------------------- |
| 100.0% | 1.18s |     111 | `block (2 levels) in replace_require` | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb` |

##### `block (2 levels) in replace_require` (`/usr/local/lib/ruby/3.4.0/bundled_gems.rb`)

|     % |    Time | Samples | Caller                                           | Location                                                                        |
| ----: | ------: | ------: | ------------------------------------------------ | ------------------------------------------------------------------------------- |
| 58.1% | 686.0ms |      62 | `Kernel#require_relative [c function]`           | `<unknown>`                                                                     |
| 57.4% | 677.1ms |      61 | `Kernel.require [c function]`                    | `<unknown>`                                                                     |
| 40.9% | 482.8ms |      48 | `Kernel#require`                                 | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/core_ext/kernel.rb`         |
|  7.7% |  90.4ms |       7 | `ActionView.render_tracker=`                     | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view.rb`                    |
|  2.5% |  29.5ms |       1 | `ActionView::DependencyTracker.register_tracker` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/dependency_tracker.rb` |

##### `Nokogiri::Gumbo.fragment [c function]` (`<unknown>`)

|      % |  Time | Samples | Caller                                         | Location                                                                                           |
| -----: | ----: | ------: | ---------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% | 1.11s |     111 | `Nokogiri::HTML5::DocumentFragment#initialize` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb` |

##### `Nokogiri::XML::Node#children [c function]` (`<unknown>`)

|     % |    Time | Samples | Caller                                              | Location                                                                                         |
| ----: | ------: | ------: | --------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 39.4% | 406.1ms |      39 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`                                    |
| 31.9% | 329.5ms |      31 | `Loofah::ScrubBehavior::Node#scrub!`                | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                    |
| 28.7% | 295.7ms |      28 | `Nokogiri::XML::DocumentFragment#to_html`           | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb` |

##### `BasicObject#instance_exec [c function]` (`<unknown>`)

|     % |    Time | Samples | Caller                                  | Location                                                                     |
| ----: | ------: | ------: | --------------------------------------- | ---------------------------------------------------------------------------- |
| 86.8% | 886.6ms |      88 | `Rails::Initializable::Initializer#run` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/initializable.rb`           |
| 13.2% | 134.4ms |      14 | `block in make_lambda`                  | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb` |

##### `Array#each [c function]` (`<unknown>`)

|     % |    Time | Samples | Caller                                  | Location                                                                   |
| ----: | ------: | ------: | --------------------------------------- | -------------------------------------------------------------------------- |
| 94.4% | 886.6ms |      88 | `Rails::Initializable::Collection#each` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/initializable.rb`         |
| 60.0% | 563.8ms |      56 | `block in <module:Finisher>`            | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/application/finisher.rb`  |
| 53.8% | 505.2ms |      50 | `TZInfo::DataSource#eager_load!`        | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_source.rb`            |
|  6.2% |  58.4ms |       6 | `Zeitwerk::Loader::FileSystem#ls`       | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/loader/file_system.rb` |
|  6.2% |  58.4ms |       6 | `Zeitwerk::Registry::Loaders#each`      | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/registry/loaders.rb`   |

##### `Method#call [c function]` (`<unknown>`)

|      % |    Time | Samples | Caller                                         | Location                                          |
| -----: | ------: | ------: | ---------------------------------------------- | ------------------------------------------------- |
| 100.0% | 886.6ms |      88 | `TSort.each_strongly_connected_component`      | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb` |
|   1.0% |   8.8ms |       1 | `TSort.each_strongly_connected_component_from` | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb` |

##### `Class#new [c function]` (`<unknown>`)

|     % |    Time | Samples | Caller                                                   | Location                                                                                          |
| ----: | ------: | ------: | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 14.4% | 112.7ms |      12 | `ActiveSupport::NumberHelper::NumberConverter.convert`   | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |
| 13.2% | 103.8ms |      10 | `TZInfo::DataSource.create_default_data_source`          | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_source.rb`                                   |
|  9.0% |  70.7ms |       6 | `ActionDispatch::Cookies::ChainedCookieJars#encrypted`   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb`               |
|  8.0% |  63.1ms |       6 | `Rails::Application::DefaultMiddlewareStack#build_stack` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/application/default_middleware_stack.rb`         |
|  7.9% |  62.4ms |       6 | `OpenSSL::HMAC.digest`                                   | `/usr/local/lib/ruby/3.4.0/openssl/hmac.rb`                                                       |

##### `Kernel#extend [c function]` (`<unknown>`)

|      % |    Time | Samples | Caller                         | Location                                                                                |
| -----: | ------: | ------: | ------------------------------ | --------------------------------------------------------------------------------------- |
| 100.0% | 721.9ms |      71 | `block (2 levels) in decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |

##### `Nokogiri::XML::Node#html_standard_serialize [c function]` (`<unknown>`)

|      % |    Time | Samples | Caller                           | Location                                                                              |
| -----: | ------: | ------: | -------------------------------- | ------------------------------------------------------------------------------------- |
| 100.0% | 668.0ms |      67 | `Nokogiri::HTML5::Node#write_to` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb` |

##### `Nokogiri::HTML4::Document.new [c function]` (`<unknown>`)

|      % |    Time | Samples | Caller                                             | Location                                                      |
| -----: | ------: | ------: | -------------------------------------------------- | ------------------------------------------------------------- |
| 100.0% | 666.9ms |      65 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |

##### `Module#extend_object [c function]` (`<unknown>`)

|      % |    Time | Samples | Caller                       | Location    |
| -----: | ------: | ------: | ---------------------------- | ----------- |
| 100.0% | 645.8ms |      64 | `Kernel#extend [c function]` | `<unknown>` |

##### `IO.open [c function]` (`<unknown>`)

|     % |    Time | Samples | Caller                                     | Location                                                                         |
| ----: | ------: | ------: | ------------------------------------------ | -------------------------------------------------------------------------------- |
| 96.3% | 505.2ms |      50 | `TZInfo::DataSources::ZoneinfoReader#read` | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb` |
|  2.2% |  11.5ms |       1 | `Gem.open_file`                            | `/usr/local/lib/ruby/3.4.0/rubygems.rb`                                          |
|  1.5% |   8.1ms |       1 | `Psych.unsafe_load_file`                   | `/usr/local/lib/ruby/3.4.0/psych.rb`                                             |

##### `Nokogiri::XML::Node#attribute_nodes [c function]` (`<unknown>`)

|     % |    Time | Samples | Caller                                                   | Location                                                                            |
| ----: | ------: | ------: | -------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| 87.1% | 352.5ms |      34 | `Rails::HTML::PermitScrubber#scrub_attributes`           | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`     |
|  7.6% |  30.8ms |       3 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                    |
|  5.3% |  21.3ms |       2 | `Nokogiri::XML::Node#attributes`                         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb` |

##### `#<Class:0xffff86726ec0>#_app_views_layouts_application_html_erb___2491431836859781413_3952` (`./app/views/layouts/application.html.erb`)

|      % |    Time | Samples | Caller                            | Location    |
| -----: | ------: | ------: | --------------------------------- | ----------- |
| 100.0% | 368.2ms |      35 | `Kernel#public_send [c function]` | `<unknown>` |

##### `block (2 levels) in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`)

|      % |    Time | Samples | Caller       | Location           |
| -----: | ------: | ------: | ------------ | ------------------ |
| 100.0% | 180.3ms |      17 | `Array#each` | `<internal:array>` |

##### `Integer#times` (`<internal:numeric>`)

|     % |    Time | Samples | Caller                                                                                                     | Location                                                                                                       |
| ----: | ------: | ------: | ---------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 77.5% | 114.6ms |      11 | `Enumerator#each [c function]`                                                                             | `<unknown>`                                                                                                    |
| 13.4% |  19.9ms |       1 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`                                            | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |
|  9.1% |  13.4ms |       1 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#parameterize_args` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`                             |

##### `Kernel#require` (`<internal:/usr/local/lib/ruby/3.4.0/rubygems/core_ext/kernel_require.rb>`)

|      % |    Time | Samples | Caller                                  | Location                                            |
| -----: | ------: | ------: | --------------------------------------- | --------------------------------------------------- |
| 100.0% | 120.9ms |      12 | `Kernel#require_relative [c function]`  | `<unknown>`                                         |
|   8.5% |  10.3ms |       1 | `Bundler.ui`                            | `/usr/local/lib/ruby/3.4.0/bundler.rb`              |
|   7.6% |   9.2ms |       1 | `Bundler.definition`                    | `/usr/local/lib/ruby/3.4.0/bundler.rb`              |
|   7.5% |   9.1ms |       1 | `Kernel#require [c function]`           | `<unknown>`                                         |
|   6.9% |   8.4ms |       1 | `Bundler::SelfManager#lockfile_version` | `/usr/local/lib/ruby/3.4.0/bundler/self_manager.rb` |

##### `Random::Formatter#random_bytes` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb`)

|     % |   Time | Samples | Caller                                                  | Location                                                                                            |
| ----: | -----: | ------: | ------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 38.2% | 31.5ms |       4 | `Random::Formatter#uuid`                                | `/usr/local/lib/ruby/3.4.0/random/formatter.rb`                                                     |
| 28.1% | 23.2ms |       4 | `Random::Formatter#hex`                                 | `/usr/local/lib/ruby/3.4.0/random/formatter.rb`                                                     |
| 22.2% | 18.3ms |       2 | `Random::Formatter#urlsafe_base64`                      | `/usr/local/lib/ruby/3.4.0/random/formatter.rb`                                                     |
| 11.5% |  9.5ms |       1 | `ActionController::RequestForgeryProtection#mask_token` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb` |

##### `Bundler.setup` (`/usr/local/lib/ruby/3.4.0/bundler.rb`)

|      % |   Time | Samples | Caller                      | Location                                     |
| -----: | -----: | ------: | --------------------------- | -------------------------------------------- |
| 100.0% | 69.7ms |       7 | `block in <top (required)>` | `/usr/local/lib/ruby/3.4.0/bundler/setup.rb` |

##### `block in <top (required)>` (`/usr/local/lib/ruby/3.4.0/bundler/setup.rb`)

|      % |   Time | Samples | Caller                          | Location                                        |
| -----: | -----: | ------: | ------------------------------- | ----------------------------------------------- |
| 100.0% | 69.7ms |       7 | `Bundler::UI::Shell#with_level` | `/usr/local/lib/ruby/3.4.0/bundler/ui/shell.rb` |

##### `Bundler::UI::Shell#with_level` (`/usr/local/lib/ruby/3.4.0/bundler/ui/shell.rb`)

|      % |   Time | Samples | Caller                       | Location                                        |
| -----: | -----: | ------: | ---------------------------- | ----------------------------------------------- |
| 100.0% | 69.7ms |       7 | `Bundler::UI::Shell#silence` | `/usr/local/lib/ruby/3.4.0/bundler/ui/shell.rb` |

##### `Bundler::UI::Shell#silence` (`/usr/local/lib/ruby/3.4.0/bundler/ui/shell.rb`)

|      % |   Time | Samples | Caller                        | Location    |
| -----: | -----: | ------: | ----------------------------- | ----------- |
| 100.0% | 69.7ms |       7 | `Kernel#require [c function]` | `<unknown>` |

##### `OpenSSL::HMAC.digest` (`/usr/local/lib/ruby/3.4.0/openssl/hmac.rb`)

|      % |   Time | Samples | Caller                                                       | Location                                                                                            |
| -----: | -----: | ------: | ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| 100.0% | 62.4ms |       6 | `ActionController::RequestForgeryProtection#csrf_token_hmac` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb` |

##### `Array#map` (`<internal:array>`)

|     % |   Time | Samples | Caller                                                    | Location                                                                              |
| ----: | -----: | ------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| 65.9% | 32.7ms |       3 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb` |
| 34.1% | 16.9ms |       2 | `ActiveSupport::BroadcastLogger#dispatch`                 | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/broadcast_logger.rb`   |

##### `Set#include?` (`/usr/local/lib/ruby/3.4.0/set.rb`)

|     % |   Time | Samples | Caller                                       | Location                                                         |
| ----: | -----: | ------: | -------------------------------------------- | ---------------------------------------------------------------- |
| 52.6% | 23.4ms |       3 | `Loofah::HTML5::Scrub.scrub_uri_attribute`   | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb` |
| 25.0% | 11.1ms |       1 | `Loofah::HTML5::Scrub.scrub_attribute_value` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb` |
| 22.3% |  9.9ms |       1 | `I18n::Base#locale_available?`               | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`                 |

##### `Bundler.definition` (`/usr/local/lib/ruby/3.4.0/bundler.rb`)

|      % |   Time | Samples | Caller          | Location                               |
| -----: | -----: | ------: | --------------- | -------------------------------------- |
| 100.0% | 40.4ms |       4 | `Bundler.setup` | `/usr/local/lib/ruby/3.4.0/bundler.rb` |

##### `Kernel#tap` (`<internal:kernel>`)

|     % |   Time | Samples | Caller                                                          | Location                                                                                 |
| ----: | -----: | ------: | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| 64.8% | 25.1ms |       3 | `ActionDispatch::SSL#call`                                      | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb`          |
| 21.3% |  8.2ms |       1 | `ActionController::DefaultHeaders::ClassMethods#make_response!` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/default_headers.rb` |
| 13.9% |  5.4ms |       1 | `ActiveSupport::ExecutionWrapper.run!`                          | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb`     |

##### `Random::Formatter#uuid` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb`)

|      % |   Time | Samples | Caller                                          | Location                                                                               |
| -----: | -----: | ------: | ----------------------------------------------- | -------------------------------------------------------------------------------------- |
| 100.0% | 31.5ms |       4 | `ActionDispatch::RequestId#internal_request_id` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb` |

##### `Bundler::Dsl.evaluate` (`/usr/local/lib/ruby/3.4.0/bundler/dsl.rb`)

|      % |   Time | Samples | Caller                      | Location                                          |
| -----: | -----: | ------: | --------------------------- | ------------------------------------------------- |
| 100.0% | 31.3ms |       3 | `Bundler::Definition.build` | `/usr/local/lib/ruby/3.4.0/bundler/definition.rb` |

##### `Bundler::Definition.build` (`/usr/local/lib/ruby/3.4.0/bundler/definition.rb`)

|      % |   Time | Samples | Caller               | Location                               |
| -----: | -----: | ------: | -------------------- | -------------------------------------- |
| 100.0% | 31.3ms |       3 | `Bundler.definition` | `/usr/local/lib/ruby/3.4.0/bundler.rb` |

##### `Bundler::Runtime#setup` (`/usr/local/lib/ruby/3.4.0/bundler/runtime.rb`)

|      % |   Time | Samples | Caller          | Location                               |
| -----: | -----: | ------: | --------------- | -------------------------------------- |
| 100.0% | 29.2ms |       3 | `Bundler.setup` | `/usr/local/lib/ruby/3.4.0/bundler.rb` |

##### `Random::Formatter#urlsafe_base64` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb`)

|      % |   Time | Samples | Caller                                                           | Location                                                                                            |
| -----: | -----: | ------: | ---------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 100.0% | 24.5ms |       3 | `ActionController::RequestForgeryProtection#generate_csrf_token` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb` |

##### `MonitorMixin#mon_synchronize` (`/usr/local/lib/ruby/3.4.0/monitor.rb`)

|     % |   Time | Samples | Caller                             | Location                                                                       |
| ----: | -----: | ------: | ---------------------------------- | ------------------------------------------------------------------------------ |
| 70.3% | 16.8ms |       2 | `ActionDispatch::Response#commit!` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/response.rb` |
| 29.7% |  7.1ms |       1 | `ActionDispatch::Response#body=`   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/response.rb` |

##### `<compiled>` (`./Gemfile`)

|      % |   Time | Samples | Caller                                   | Location    |
| -----: | -----: | ------: | ---------------------------------------- | ----------- |
| 100.0% | 21.2ms |       2 | `BasicObject#instance_eval [c function]` | `<unknown>` |

#### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `<main>` (`profile.rb`)

|     % |   Time | Samples | Callee                                 | Location                                                    |
| ----: | -----: | ------: | -------------------------------------- | ----------------------------------------------------------- |
| 88.5% | 14.95s |   1,475 | `Rails::Engine#call`                   | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb` |
| 11.1% |  1.88s |     180 | `Kernel#require_relative [c function]` | `<unknown>`                                                 |
|  0.4% | 61.7ms |       7 | `Rack::BodyProxy#close`                | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb`  |

##### `Rails::Engine#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb`)

|     % |   Time | Samples | Callee                             | Location                                                                               |
| ----: | -----: | ------: | ---------------------------------- | -------------------------------------------------------------------------------------- |
| 99.9% | 14.94s |   1,473 | `ActionDispatch::AssumeSSL#call`   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb` |
|  0.1% | 15.0ms |       2 | `Rails::Application#build_request` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/application.rb`                       |

##### `ActionDispatch::SSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb`)

|     % |   Time | Samples | Callee                | Location                                                 |
| ----: | -----: | ------: | --------------------- | -------------------------------------------------------- |
| 99.8% | 14.91s |   1,470 | `Rack::Sendfile#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb` |
|  0.2% | 25.1ms |       3 | `Kernel#tap`          | `<internal:kernel>`                                      |

##### `ActionDispatch::AssumeSSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb`)

|      % |   Time | Samples | Callee                     | Location                                                                        |
| -----: | -----: | ------: | -------------------------- | ------------------------------------------------------------------------------- |
| 100.0% | 14.94s |   1,473 | `ActionDispatch::SSL#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb` |

##### `Rack::Sendfile#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb`)

|     % |   Time | Samples | Callee                            | Location                                                                           |
| ----: | -----: | ------: | --------------------------------- | ---------------------------------------------------------------------------------- |
| 99.9% | 14.91s |   1,469 | `ActionDispatch::Static#call`     | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb` |
|  0.1% |  8.5ms |       1 | `Kernel#respond_to? [c function]` | `<unknown>`                                                                        |

##### `ActionDispatch::Static#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb`)

|     % |   Time | Samples | Callee                                | Location                                                                             |
| ----: | -----: | ------: | ------------------------------------- | ------------------------------------------------------------------------------------ |
| 99.4% | 14.82s |   1,460 | `ActionDispatch::Executor#call`       | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb` |
|  0.6% | 84.5ms |       9 | `ActionDispatch::FileHandler#attempt` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb`   |

##### `ActionDispatch::Executor#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb`)

|      % |   Time | Samples | Callee                                 | Location                                                                             |
| -----: | -----: | ------: | -------------------------------------- | ------------------------------------------------------------------------------------ |
| 100.0% | 14.82s |   1,459 | `Rack::Runtime#call`                   | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb`                              |
|  <0.1% |  5.4ms |       1 | `ActiveSupport::ExecutionWrapper.run!` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb` |

##### `ActionDispatch::RequestId#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb`)

|     % |   Time | Samples | Callee                                      | Location                                                                               |
| ----: | -----: | ------: | ------------------------------------------- | -------------------------------------------------------------------------------------- |
| 99.8% | 14.78s |   1,455 | `ActionDispatch::RemoteIp#call`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb`  |
|  0.2% | 31.5ms |       4 | `ActionDispatch::RequestId#make_request_id` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb` |

##### `Rack::MethodOverride#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb`)

|      % |   Time | Samples | Callee                           | Location                                                                               |
| -----: | -----: | ------: | -------------------------------- | -------------------------------------------------------------------------------------- |
| 100.0% | 14.82s |   1,459 | `ActionDispatch::RequestId#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb` |

##### `Rack::Runtime#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb`)

|      % |   Time | Samples | Callee                      | Location                                                        |
| -----: | -----: | ------: | --------------------------- | --------------------------------------------------------------- |
| 100.0% | 14.82s |   1,459 | `Rack::MethodOverride#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb` |

##### `Rails::Rack::Logger#call_app` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb`)

|     % |   Time | Samples | Callee                                | Location                                                                                    |
| ----: | -----: | ------: | ------------------------------------- | ------------------------------------------------------------------------------------------- |
| 99.8% | 14.75s |   1,451 | `ActionDispatch::ShowExceptions#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb` |
|  0.2% | 25.6ms |       3 | `ActiveSupport::BroadcastLogger#info` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/broadcast_logger.rb`         |

##### `Rails::Rack::Logger#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb`)

|      % |   Time | Samples | Callee                         | Location                                                         |
| -----: | -----: | ------: | ------------------------------ | ---------------------------------------------------------------- |
| 100.0% | 14.78s |   1,455 | `Rails::Rack::Logger#call_app` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb` |

##### `Rails::Rack::SilenceRequest#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb`)

|      % |   Time | Samples | Callee                     | Location                                                         |
| -----: | -----: | ------: | -------------------------- | ---------------------------------------------------------------- |
| 100.0% | 14.78s |   1,455 | `Rails::Rack::Logger#call` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb` |

##### `ActionDispatch::RemoteIp#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb`)

|      % |   Time | Samples | Callee                             | Location                                                                  |
| -----: | -----: | ------: | ---------------------------------- | ------------------------------------------------------------------------- |
| 100.0% | 14.78s |   1,455 | `Rails::Rack::SilenceRequest#call` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb` |

##### `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`)

|     % |    Time | Samples | Callee                                                     | Location                                                                              |
| ----: | ------: | ------: | ---------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| 99.8% |  14.75s |   1,451 | `block in call`                                            | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb` |
| 93.5% |  13.82s |   1,345 | `block in process_action`                                  | `/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`        |
|  1.0% | 151.1ms |      16 | `ActiveSupport::Callbacks::CallbackSequence#invoke_before` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`          |

##### `ActionDispatch::Cookies#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb`)

|     % |   Time | Samples | Callee                                    | Location                                                                    |
| ----: | -----: | ------: | ----------------------------------------- | --------------------------------------------------------------------------- |
| 99.9% | 14.73s |   1,449 | `Rack::Session::Abstract::Persisted#call` | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb` |
|  0.1% | 10.4ms |       1 | `Rack::Response.[]`                       | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/response.rb`                    |
|  0.1% |  9.8ms |       1 | `Rack::Response#finish`                   | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/response.rb`                    |

##### `block in call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb`)

|      % |   Time | Samples | Callee                         | Location                                                                            |
| -----: | -----: | ------: | ------------------------------ | ----------------------------------------------------------------------------------- |
| 100.0% | 14.75s |   1,451 | `ActionDispatch::Cookies#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb` |

##### `ActionDispatch::Callbacks#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb`)

|      % |   Time | Samples | Callee                                   | Location                                                                     |
| -----: | -----: | ------: | ---------------------------------------- | ---------------------------------------------------------------------------- |
| 100.0% | 14.75s |   1,451 | `ActiveSupport::Callbacks#run_callbacks` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb` |

##### `ActionDispatch::DebugExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb`)

|      % |   Time | Samples | Callee                           | Location                                                                              |
| -----: | -----: | ------: | -------------------------------- | ------------------------------------------------------------------------------------- |
| 100.0% | 14.75s |   1,451 | `ActionDispatch::Callbacks#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb` |

##### `ActionDispatch::ShowExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb`)

|      % |   Time | Samples | Callee                                 | Location                                                                                     |
| -----: | -----: | ------: | -------------------------------------- | -------------------------------------------------------------------------------------------- |
| 100.0% | 14.75s |   1,451 | `ActionDispatch::DebugExceptions#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb` |

##### `Rack::Session::Abstract::Persisted#context` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb`)

|     % |   Time | Samples | Callee                                                   | Location                                                                                           |
| ----: | -----: | ------: | -------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 99.3% | 14.62s |   1,436 | `ActionDispatch::ContentSecurityPolicy::Middleware#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/content_security_policy.rb`      |
|  0.6% | 94.1ms |      12 | `ActionDispatch::Session::SessionObject#commit_session`  | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/session/abstract_store.rb` |
|  0.1% | 11.9ms |       1 | `ActionDispatch::Session::SessionObject#prepare_session` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/session/abstract_store.rb` |

##### `Array#each` (`<internal:array>`)

|     % |    Time | Samples | Callee                                                                   | Location                                                                                |
| ----: | ------: | ------: | ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| 96.9% |  14.20s |   1,386 | `block in recognize`                                                     | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`         |
| 89.2% |  13.07s |   1,273 | `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` | `./app/views/statuses/index.html.erb`                                                   |
|  7.4% |   1.09s |     104 | `block in scrub_attributes`                                              | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`         |
|  5.0% | 732.8ms |      72 | `block (2 levels) in decorate`                                           | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |
|  4.8% | 697.3ms |      66 | `block in translate`                                                     | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`                      |

##### `Kernel#public_send [c function]` (`<unknown>`)

|     % |    Time | Samples | Callee                                                                                       | Location                                                                         |
| ----: | ------: | ------: | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| 97.3% |  13.15s |   1,279 | `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128`      | `./app/views/statuses/index.html.erb`                                            |
| 19.1% |   2.58s |     245 | `ActiveSupport::NumberHelper#number_to_delimited`                                            | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper.rb` |
|  2.7% | 368.2ms |      35 | `#<Class:0xffff86726ec0>#_app_views_layouts_application_html_erb___2491431836859781413_3952` | `./app/views/layouts/application.html.erb`                                       |

##### `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`)

|     % |   Time | Samples | Callee                                      | Location                                                                         |
| ----: | -----: | ------: | ------------------------------------------- | -------------------------------------------------------------------------------- |
| 99.7% | 13.11s |   1,276 | `Array#each`                                | `<internal:array>`                                                               |
|  0.2% | 22.4ms |       2 | `ActionView::Helpers::TextHelper#pluralize` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/text_helper.rb` |

##### `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`)

|     % |    Time | Samples | Callee                                                    | Location                                                                             |
| ----: | ------: | ------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| 68.8% |   8.99s |     880 | `ActionView::Helpers::SanitizeHelper#sanitize`            | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb` |
| 20.6% |   2.70s |     256 | `ActionView::Helpers::NumberHelper#number_with_delimiter` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`   |
|  3.6% | 472.7ms |      46 | `block in define_url_helper`                              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`   |
|  2.1% | 279.3ms |      28 | `ActionView::Helpers::UrlHelper#link_to`                  | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb`      |
|  1.4% | 180.3ms |      17 | `Array#each`                                              | `<internal:array>`                                                                   |

##### `Integer#upto [c function]` (`<unknown>`)

|     % |    Time | Samples | Callee                   | Location                                                                                |
| ----: | ------: | ------: | ------------------------ | --------------------------------------------------------------------------------------- |
| 95.3% |   4.87s |     474 | `block in each`          | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |
|  4.7% | 238.6ms |      24 | `(unknown) [c function]` | `<unknown>`                                                                             |

##### `(unknown) [c function]` (`<unknown>`)

|     % |    Time | Samples | Callee                                                     | Location                                                                                |
| ----: | ------: | ------: | ---------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 57.1% |   1.67s |     166 | `block in to_html`                                         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |
|  8.2% | 238.6ms |      24 | `block in apply_rules_with_transitions`                    | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb`        |
|  3.9% | 114.6ms |      11 | `block in parse`                                           | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb`        |
|  2.1% |  61.6ms |       6 | `block in attributes`                                      | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`     |
|  0.7% |  19.1ms |       2 | `Bundler::LazySpecification#materialized_for_installation` | `/usr/local/lib/ruby/3.4.0/bundler/lazy_specification.rb`                               |

##### `Enumerable#map [c function]` (`<unknown>`)

|     % |    Time | Samples | Callee                         | Location                                                                                |
| ----: | ------: | ------: | ------------------------------ | --------------------------------------------------------------------------------------- |
| 88.5% |   1.81s |     180 | `Nokogiri::XML::NodeSet#each`  | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |
|  5.6% | 114.6ms |      11 | `Enumerator#each [c function]` | `<unknown>`                                                                             |
|  0.6% |  12.3ms |       1 | `Hash#each [c function]`       | `<unknown>`                                                                             |

##### `Kernel#require_relative [c function]` (`<unknown>`)

|     % |    Time | Samples | Callee                                            | Location                                                                       |
| ----: | ------: | ------: | ------------------------------------------------- | ------------------------------------------------------------------------------ |
| 52.2% | 980.2ms |      91 | `Kernel#require_relative [c function]`            | `<unknown>`                                                                    |
| 47.8% | 898.6ms |      89 | `Rails::Application#initialize!`                  | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/application.rb`               |
| 36.5% | 686.0ms |      62 | `block (2 levels) in replace_require`             | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb`                                    |
|  8.3% | 155.1ms |      15 | `(unknown) [c function]`                          | `<unknown>`                                                                    |
|  7.8% | 146.6ms |      15 | `Rails::Application::Configuration#load_defaults` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/application/configuration.rb` |

##### `Hash#each [c function]` (`<unknown>`)

|     % |   Time | Samples | Callee                           | Location                                                                                |
| ----: | -----: | ------: | -------------------------------- | --------------------------------------------------------------------------------------- |
| 84.4% |  1.19s |     118 | `block in decorate`              | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |
|  4.1% | 58.4ms |       6 | `block (2 levels) in eager_load` | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/loader/eager_load.rb`               |
|  0.9% | 12.3ms |       1 | `(unknown) [c function]`         | `<unknown>`                                                                             |
|  0.6% |  8.7ms |       1 | `block in initialize_i18n`       | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/i18n_railtie.rb`         |

##### `Kernel#catch [c function]` (`<unknown>`)

|     % |    Time | Samples | Callee                          | Location                                                                     |
| ----: | ------: | ------: | ------------------------------- | ---------------------------------------------------------------------------- |
| 96.5% |   1.28s |     122 | `block in translate_key`        | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`                             |
| 50.9% | 676.8ms |      64 | `block (2 levels) in translate` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`           |
|  1.9% |  25.3ms |       3 | `block in call`                 | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb` |
|  1.0% |  13.1ms |       1 | `block in resolve_entry`        | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`           |

##### `Kernel.require [c function]` (`<unknown>`)

|     % |    Time | Samples | Callee                                 | Location                                                                |
| ----: | ------: | ------: | -------------------------------------- | ----------------------------------------------------------------------- |
| 57.4% | 677.1ms |      61 | `block (2 levels) in replace_require`  | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb`                             |
| 36.3% | 428.3ms |      41 | `Kernel#require_relative [c function]` | `<unknown>`                                                             |
| 35.9% | 423.5ms |      38 | `(unknown) [c function]`               | `<unknown>`                                                             |
| 26.8% | 316.8ms |      31 | `Kernel#require`                       | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/core_ext/kernel.rb` |
|  7.7% |  90.4ms |       7 | `ActionView.render_tracker=`           | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view.rb`            |

##### `block (2 levels) in replace_require` (`/usr/local/lib/ruby/3.4.0/bundled_gems.rb`)

|      % |  Time | Samples | Callee                        | Location    |
| -----: | ----: | ------: | ----------------------------- | ----------- |
| 100.0% | 1.18s |     111 | `Kernel.require [c function]` | `<unknown>` |

##### `Nokogiri::Gumbo.fragment [c function]` (`<unknown>`)

|     % |    Time | Samples | Callee                                             | Location    |
| ----: | ------: | ------: | -------------------------------------------------- | ----------- |
| 27.1% | 302.3ms |      30 | `Nokogiri::XML::Node#internal_subset [c function]` | `<unknown>` |

##### `Nokogiri::XML::Node#children [c function]` (`<unknown>`)

|     % |    Time | Samples | Callee                             | Location                                                                                |
| ----: | ------: | ------: | ---------------------------------- | --------------------------------------------------------------------------------------- |
| 72.8% | 751.2ms |      72 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |

##### `BasicObject#instance_exec [c function]` (`<unknown>`)

|     % |    Time | Samples | Callee                        | Location                                                                               |
| ----: | ------: | ------: | ----------------------------- | -------------------------------------------------------------------------------------- |
| 68.9% | 703.7ms |      70 | `block in <module:Finisher>`  | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/application/finisher.rb`              |
| 10.5% | 107.6ms |      11 | `block in allow_browser`      | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/allow_browser.rb` |
| 10.2% | 103.8ms |      10 | `block in <class:Railtie>`    | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/railtie.rb`             |
|  2.7% |  27.9ms |       3 | `block in <module:Bootstrap>` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/application/bootstrap.rb`             |
|  2.1% |  21.9ms |       2 | `block in <class:Railtie>`    | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/railtie.rb`               |

##### `Array#each [c function]` (`<unknown>`)

|     % |    Time | Samples | Callee                                       | Location                                                                   |
| ----: | ------: | ------: | -------------------------------------------- | -------------------------------------------------------------------------- |
| 94.4% | 886.6ms |      88 | `block in each_strongly_connected_component` | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb`                          |
| 53.8% | 505.2ms |      50 | `block in eager_load!`                       | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_source.rb`            |
| 53.8% | 505.2ms |      50 | `TZInfo.eager_load!`                         | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo.rb`                        |
|  6.2% |  58.4ms |       6 | `block in ls`                                | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/loader/file_system.rb` |
|  6.2% |  58.4ms |       6 | `block in eager_load_all`                    | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/loader.rb`             |

##### `Method#call [c function]` (`<unknown>`)

|      % |    Time | Samples | Callee                                              | Location                                                           |
| -----: | ------: | ------: | --------------------------------------------------- | ------------------------------------------------------------------ |
| 100.0% | 886.6ms |      88 | `Rails::Initializable::Collection#each`             | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/initializable.rb` |
|   1.0% |   8.8ms |       1 | `Rails::Initializable::Collection#tsort_each_child` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/initializable.rb` |

##### `Class#new [c function]` (`<unknown>`)

|     % |    Time | Samples | Callee                                                              | Location                                                                                          |
| ----: | ------: | ------: | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 13.2% | 103.8ms |      10 | `TZInfo::DataSources::ZoneinfoDataSource#initialize`                | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_data_source.rb`             |
|  9.0% |  70.7ms |       6 | `ActionDispatch::Cookies::EncryptedKeyRotatingCookieJar#initialize` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb`               |
|  8.0% |  63.1ms |       6 | `ActionDispatch::MiddlewareStack#initialize`                        | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/stack.rb`                 |
|  7.9% |  62.4ms |       6 | `OpenSSL::HMAC#initialize [c function]`                             | `<unknown>`                                                                                       |
|  2.9% |  22.7ms |       2 | `ActiveSupport::NumberHelper::NumberConverter#initialize`           | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |

##### `Kernel#extend [c function]` (`<unknown>`)

|     % |    Time | Samples | Callee                              | Location    |
| ----: | ------: | ------: | ----------------------------------- | ----------- |
| 89.5% | 645.8ms |      64 | `Module#extend_object [c function]` | `<unknown>` |
|  1.0% |   7.1ms |       1 | `Module#extended [c function]`      | `<unknown>` |

##### `Nokogiri::HTML4::Document.new [c function]` (`<unknown>`)

|     % |    Time | Samples | Callee                                 | Location                                                      |
| ----: | ------: | ------: | -------------------------------------- | ------------------------------------------------------------- |
| 26.2% | 174.9ms |      17 | `Loofah::DocumentDecorator#initialize` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |

##### `IO.open [c function]` (`<unknown>`)

|     % |    Time | Samples | Callee                         | Location                                                                         |
| ----: | ------: | ------: | ------------------------------ | -------------------------------------------------------------------------------- |
| 93.6% | 491.0ms |      49 | `block in read`                | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb` |
|  2.7% |  14.2ms |       1 | `File#initialize [c function]` | `<unknown>`                                                                      |
|  2.2% |  11.5ms |       1 | `block in data`                | `/usr/local/lib/ruby/3.4.0/rubygems/stub_specification.rb`                       |
|  1.5% |   8.1ms |       1 | `block in unsafe_load_file`    | `/usr/local/lib/ruby/3.4.0/psych.rb`                                             |

##### `Nokogiri::XML::Node#attribute_nodes [c function]` (`<unknown>`)

|     % |    Time | Samples | Callee                             | Location                                                                                |
| ----: | ------: | ------: | ---------------------------------- | --------------------------------------------------------------------------------------- |
| 64.8% | 262.1ms |      25 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |

##### `#<Class:0xffff86726ec0>#_app_views_layouts_application_html_erb___2491431836859781413_3952` (`./app/views/layouts/application.html.erb`)

|     % |    Time | Samples | Callee                                                    | Location                                                                                |
| ----: | ------: | ------: | --------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 80.2% | 295.2ms |      28 | `ActionView::Helpers::CsrfHelper#csrf_meta_tags`          | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/csrf_helper.rb`        |
|  8.9% |  32.7ms |       3 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb`   |
|  8.9% |  32.7ms |       3 | `ActionView::OutputBuffer#<<`                             | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`                    |
|  2.1% |   7.7ms |       1 | `block (2 levels) in render_with_layout`                  | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb` |

##### `block (2 levels) in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`)

|     % |    Time | Samples | Callee                                   | Location                                                                           |
| ----: | ------: | ------: | ---------------------------------------- | ---------------------------------------------------------------------------------- |
| 70.1% | 126.4ms |      12 | `block in define_url_helper`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb` |
| 11.8% |  21.2ms |       2 | `ActionView::Helpers::UrlHelper#link_to` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb`    |

##### `Integer#times` (`<internal:numeric>`)

|     % |    Time | Samples | Callee                       | Location                                                                           |
| ----: | ------: | ------: | ---------------------------- | ---------------------------------------------------------------------------------- |
| 77.5% | 114.6ms |      11 | `(unknown) [c function]`     | `<unknown>`                                                                        |
|  9.1% |  13.4ms |       1 | `block in parameterize_args` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb` |

##### `Kernel#require` (`<internal:/usr/local/lib/ruby/3.4.0/rubygems/core_ext/kernel_require.rb>`)

|      % |    Time | Samples | Callee                        | Location    |
| -----: | ------: | ------: | ----------------------------- | ----------- |
| 100.0% | 120.9ms |      12 | `Kernel#require [c function]` | `<unknown>` |

##### `Random::Formatter#random_bytes` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb`)

|      % |   Time | Samples | Callee                            | Location                                                        |
| -----: | -----: | ------: | --------------------------------- | --------------------------------------------------------------- |
| 100.0% | 82.5ms |      11 | `SecureRandom.gen_random_urandom` | `/usr/local/bundle/gems/securerandom-0.4.1/lib/securerandom.rb` |

##### `Bundler.setup` (`/usr/local/lib/ruby/3.4.0/bundler.rb`)

|     % |   Time | Samples | Callee                   | Location                                       |
| ----: | -----: | ------: | ------------------------ | ---------------------------------------------- |
| 58.0% | 40.4ms |       4 | `Bundler.definition`     | `/usr/local/lib/ruby/3.4.0/bundler.rb`         |
| 42.0% | 29.2ms |       3 | `Bundler::Runtime#setup` | `/usr/local/lib/ruby/3.4.0/bundler/runtime.rb` |

##### `block in <top (required)>` (`/usr/local/lib/ruby/3.4.0/bundler/setup.rb`)

|      % |   Time | Samples | Callee          | Location                               |
| -----: | -----: | ------: | --------------- | -------------------------------------- |
| 100.0% | 69.7ms |       7 | `Bundler.setup` | `/usr/local/lib/ruby/3.4.0/bundler.rb` |

##### `Bundler::UI::Shell#with_level` (`/usr/local/lib/ruby/3.4.0/bundler/ui/shell.rb`)

|      % |   Time | Samples | Callee                      | Location                                     |
| -----: | -----: | ------: | --------------------------- | -------------------------------------------- |
| 100.0% | 69.7ms |       7 | `block in <top (required)>` | `/usr/local/lib/ruby/3.4.0/bundler/setup.rb` |

##### `Bundler::UI::Shell#silence` (`/usr/local/lib/ruby/3.4.0/bundler/ui/shell.rb`)

|      % |   Time | Samples | Callee                          | Location                                        |
| -----: | -----: | ------: | ------------------------------- | ----------------------------------------------- |
| 100.0% | 69.7ms |       7 | `Bundler::UI::Shell#with_level` | `/usr/local/lib/ruby/3.4.0/bundler/ui/shell.rb` |

##### `OpenSSL::HMAC.digest` (`/usr/local/lib/ruby/3.4.0/openssl/hmac.rb`)

|      % |   Time | Samples | Callee                   | Location    |
| -----: | -----: | ------: | ------------------------ | ----------- |
| 100.0% | 62.4ms |       6 | `Class#new [c function]` | `<unknown>` |

##### `Array#map` (`<internal:array>`)

|     % |   Time | Samples | Callee                         | Location                                                                              |
| ----: | -----: | ------: | ------------------------------ | ------------------------------------------------------------------------------------- |
| 65.9% | 32.7ms |       3 | `block in stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb` |
| 14.8% |  7.4ms |       1 | `block in dispatch`            | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/broadcast_logger.rb`   |

##### `Bundler.definition` (`/usr/local/lib/ruby/3.4.0/bundler.rb`)

|     % |   Time | Samples | Callee                      | Location                                                                   |
| ----: | -----: | ------: | --------------------------- | -------------------------------------------------------------------------- |
| 77.3% | 31.3ms |       3 | `Bundler::Definition.build` | `/usr/local/lib/ruby/3.4.0/bundler/definition.rb`                          |
| 22.7% |  9.2ms |       1 | `Kernel#require`            | `<internal:/usr/local/lib/ruby/3.4.0/rubygems/core_ext/kernel_require.rb>` |

##### `Kernel#tap` (`<internal:kernel>`)

|     % |   Time | Samples | Callee          | Location                                                                             |
| ----: | -----: | ------: | --------------- | ------------------------------------------------------------------------------------ |
| 64.8% | 25.1ms |       3 | `block in call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb`      |
| 13.9% |  5.4ms |       1 | `block in run!` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb` |

##### `Random::Formatter#uuid` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb`)

|      % |   Time | Samples | Callee                           | Location                                        |
| -----: | -----: | ------: | -------------------------------- | ----------------------------------------------- |
| 100.0% | 31.5ms |       4 | `Random::Formatter#random_bytes` | `/usr/local/lib/ruby/3.4.0/random/formatter.rb` |

##### `Bundler::Dsl.evaluate` (`/usr/local/lib/ruby/3.4.0/bundler/dsl.rb`)

|     % |   Time | Samples | Callee                       | Location                                   |
| ----: | -----: | ------: | ---------------------------- | ------------------------------------------ |
| 67.9% | 21.2ms |       2 | `Bundler::Dsl#eval_gemfile`  | `/usr/local/lib/ruby/3.4.0/bundler/dsl.rb` |
| 32.1% | 10.0ms |       1 | `Bundler::Dsl#to_definition` | `/usr/local/lib/ruby/3.4.0/bundler/dsl.rb` |

##### `Bundler::Definition.build` (`/usr/local/lib/ruby/3.4.0/bundler/definition.rb`)

|      % |   Time | Samples | Callee                  | Location                                   |
| -----: | -----: | ------: | ----------------------- | ------------------------------------------ |
| 100.0% | 31.3ms |       3 | `Bundler::Dsl.evaluate` | `/usr/local/lib/ruby/3.4.0/bundler/dsl.rb` |

##### `Bundler::Runtime#setup` (`/usr/local/lib/ruby/3.4.0/bundler/runtime.rb`)

|     % |   Time | Samples | Callee                                             | Location                                                    |
| ----: | -----: | ------: | -------------------------------------------------- | ----------------------------------------------------------- |
| 65.3% | 19.1ms |       2 | `Bundler::Definition#specs_for`                    | `/usr/local/lib/ruby/3.4.0/bundler/definition.rb`           |
| 34.7% | 10.1ms |       1 | `Bundler::RubygemsIntegration#replace_entrypoints` | `/usr/local/lib/ruby/3.4.0/bundler/rubygems_integration.rb` |

##### `Random::Formatter#urlsafe_base64` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb`)

|     % |   Time | Samples | Callee                           | Location                                        |
| ----: | -----: | ------: | -------------------------------- | ----------------------------------------------- |
| 74.8% | 18.3ms |       2 | `Random::Formatter#random_bytes` | `/usr/local/lib/ruby/3.4.0/random/formatter.rb` |

##### `MonitorMixin#mon_synchronize` (`/usr/local/lib/ruby/3.4.0/monitor.rb`)

|      % |   Time | Samples | Callee                             | Location    |
| -----: | -----: | ------: | ---------------------------------- | ----------- |
| 100.0% | 23.9ms |       3 | `Monitor#synchronize [c function]` | `<unknown>` |

##### `<compiled>` (`./Gemfile`)

|      % |   Time | Samples | Callee                | Location                                   |
| -----: | -----: | ------: | --------------------- | ------------------------------------------ |
| 100.0% | 21.2ms |       2 | `Bundler::Dsl#source` | `/usr/local/lib/ruby/3.4.0/bundler/dsl.rb` |

## Hottest call stacks

Call stacks with the most wall time spent in their leaf frame.

Common call stack: `Rack::ETag#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb`) ← `Rack::ConditionalGet#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/conditional_get.rb`) ← `Rack::Head#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/head.rb`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/content_security_policy.rb`) ← `Rack::Session::Abstract::Persisted#context` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb`) ← `Rack::Session::Abstract::Persisted#call` ← `ActionDispatch::Cookies#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb`) ← `block in call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `ActionDispatch::Callbacks#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb`) ← `ActionDispatch::DebugExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb`) ← `ActionDispatch::ShowExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb`) ← `Rails::Rack::Logger#call_app` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb`) ← `Rails::Rack::Logger#call` ← `Rails::Rack::SilenceRequest#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb`) ← `ActionDispatch::RemoteIp#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb`) ← `ActionDispatch::RequestId#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb`) ← `Rack::MethodOverride#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb`) ← `Rack::Runtime#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb`) ← `ActionDispatch::Executor#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb`) ← `ActionDispatch::Static#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb`) ← `Rack::Sendfile#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb`) ← `ActionDispatch::SSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb`) ← `ActionDispatch::AssumeSSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb`) ← `Rails::Engine#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb`) ← `<main>` (`profile.rb`)

|    % |    Time | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ---: | ------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 4.8% | 812.1ms |      81 | `Nokogiri::Gumbo.fragment [c function]` ← `Nokogiri::HTML5::DocumentFragment#initialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb`) ← `Nokogiri::XML::DocumentFragment.new` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`) ← `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah.html5_fragment` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah.rb`) ← `Rails::HTML::Concern::Parser::HTML5#parse_fragment` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>`) ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`) ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` (`<internal:array>`) ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 4.0% | 668.0ms |      67 | `Nokogiri::XML::Node#html_standard_serialize [c function]` ← `Nokogiri::HTML5::Node#write_to` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`) ← `Nokogiri::XML::Node#serialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`) ← `Nokogiri::XML::Node#to_format` ← `Nokogiri::XML::Node#to_html` ← `block in to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `(unknown) [c function]` ← `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Integer#upto [c function]` ← `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Enumerable#map [c function]` ← `Nokogiri::XML::NodeSet#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Nokogiri::XML::DocumentFragment#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`) ← `Rails::HTML::Sanitizer#properly_encode` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>`) ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`) ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` (`<internal:array>`) ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 2.9% | 492.0ms |      48 | `Nokogiri::HTML4::Document.new [c function]` ← `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah.html5_fragment` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah.rb`) ← `Rails::HTML::Concern::Parser::HTML5#parse_fragment` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>`) ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`) ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` (`<internal:array>`) ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 2.2% | 368.3ms |      44 | `Digest::Base#<< [c function]` ← `block in digest_body` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb`) ← `Array#each` (`<internal:array>`) ← `Rack::ETag#digest_body` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 1.9% | 328.5ms |      34 | `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>`) ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`) ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` (`<internal:array>`) ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 1.4% | 243.3ms |      25 | `Nokogiri::HTML5::Node#write_to` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`) ← `Nokogiri::XML::Node#serialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`) ← `Nokogiri::XML::Node#to_format` ← `Nokogiri::XML::Node#to_html` ← `block in to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `(unknown) [c function]` ← `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Integer#upto [c function]` ← `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Enumerable#map [c function]` ← `Nokogiri::XML::NodeSet#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Nokogiri::XML::DocumentFragment#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`) ← `Rails::HTML::Sanitizer#properly_encode` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>`) ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`) ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` (`<internal:array>`) ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 1.2% | 203.1ms |      19 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb`) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` ← `ActiveSupport::NumberHelper::NumberConverter#execute` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`) ← `ActiveSupport::NumberHelper::NumberConverter.convert` ← `ActiveSupport::NumberHelper#number_to_delimited` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper.rb`) ← `Kernel#public_send [c function]` ← `block in delegate_number_helper_method` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`) ← `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` ← `ActionView::Helpers::NumberHelper#number_with_delimiter` ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>`) ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`) ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` (`<internal:array>`) ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 1.1% | 181.5ms |      16 | `Nokogiri::HTML5::DocumentFragment#initialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb`) ← `Nokogiri::XML::DocumentFragment.new` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`) ← `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah.html5_fragment` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah.rb`) ← `Rails::HTML::Concern::Parser::HTML5#parse_fragment` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>`) ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`) ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` (`<internal:array>`) ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 1.0% | 177.2ms |      17 | `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>`) ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`) ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` (`<internal:array>`) ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 1.0% | 162.9ms |      15 | `Module#extend_object [c function]` ← `Kernel#extend [c function]` ← `block (2 levels) in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Array#each` (`<internal:array>`) ← `block in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Hash#each [c function]` ← `Nokogiri::XML::Document#decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Nokogiri::XML::Node#children [c function]` ← `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>`) ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`) ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` (`<internal:array>`) ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 0.9% | 160.3ms |      15 | `Kernel#lambda [c function]` ← `Nokogiri::HTML5::Node#write_to` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`) ← `Nokogiri::XML::Node#serialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`) ← `Nokogiri::XML::Node#to_format` ← `Nokogiri::XML::Node#to_html` ← `block in to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `(unknown) [c function]` ← `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Integer#upto [c function]` ← `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Enumerable#map [c function]` ← `Nokogiri::XML::NodeSet#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Nokogiri::XML::DocumentFragment#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`) ← `Rails::HTML::Sanitizer#properly_encode` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>`) ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`) ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` (`<internal:array>`) ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 0.9% | 148.5ms |      15 | `block (2 levels) in translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`) ← `Kernel#catch [c function]` ← `block in translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`) ← `Array#each` (`<internal:array>`) ← `I18n::Backend::Fallbacks#translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`) ← `block in translate_key` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`) ← `Kernel#catch [c function]` ← `I18n::Base#translate_key` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`) ← `I18n::Base#translate` ← `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`) ← `ActiveSupport::NumberHelper::NumberConverter#format_options` ← `ActiveSupport::NumberHelper::NumberConverter#options` ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#delimiter_pattern` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb`) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` ← `ActiveSupport::NumberHelper::NumberConverter#execute` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`) ← `ActiveSupport::NumberHelper::NumberConverter.convert` ← `ActiveSupport::NumberHelper#number_to_delimited` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper.rb`) ← `Kernel#public_send [c function]` ← `block in delegate_number_helper_method` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`) ← `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` ← `ActionView::Helpers::NumberHelper#number_with_delimiter` ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>`) ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`) ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` (`<internal:array>`) ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`) |
| 0.9% | 146.0ms |      14 | `Module#extend_object [c function]` ← `Kernel#extend [c function]` ← `block (2 levels) in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Array#each` (`<internal:array>`) ← `block in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Hash#each [c function]` ← `Nokogiri::XML::Document#decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Nokogiri::XML::Node#children [c function]` ← `Nokogiri::XML::DocumentFragment#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`) ← `Rails::HTML::Sanitizer#properly_encode` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>`) ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`) ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` (`<internal:array>`) ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 0.8% | 137.7ms |      13 | `String#split [c function]` ← `Loofah::HTML5::Scrub.scrub_uri_attribute` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`) ← `Loofah::HTML5::Scrub.scrub_attribute_value` ← `Rails::HTML::PermitScrubber#scrub_attribute` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`) ← `block in scrub_attributes` ← `Array#each` (`<internal:array>`) ← `Rails::HTML::PermitScrubber#scrub_attributes` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`) ← `Rails::HTML::PermitScrubber#scrub` ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`) ← `Loofah::Scrubber#traverse` ← `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `block in scrub!` ← `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Integer#upto [c function]` ← `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah::ScrubBehavior::Node#scrub!` ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>`) ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`) ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` (`<internal:array>`) ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                       |
| 0.8% | 132.7ms |      14 | `String#split [c function]` ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb`) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` ← `ActiveSupport::NumberHelper::NumberConverter#execute` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`) ← `ActiveSupport::NumberHelper::NumberConverter.convert` ← `ActiveSupport::NumberHelper#number_to_delimited` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper.rb`) ← `Kernel#public_send [c function]` ← `block in delegate_number_helper_method` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`) ← `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` ← `ActionView::Helpers::NumberHelper#number_with_delimiter` ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>`) ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`) ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` (`<internal:array>`) ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 0.8% | 128.7ms |      12 | `Loofah::Scrubber#traverse_conditionally_bottom_up` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`) ← `Loofah::Scrubber#traverse` ← `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `block in scrub!` ← `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Integer#upto [c function]` ← `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah::ScrubBehavior::Node#scrub!` ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>`) ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`) ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` (`<internal:array>`) ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 0.7% | 126.1ms |      11 | `String#gsub! [c function]` ← `Loofah::HTML5::Scrub.allowed_uri?` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`) ← `Loofah::HTML5::Scrub.scrub_uri_attribute` ← `Loofah::HTML5::Scrub.scrub_attribute_value` ← `Rails::HTML::PermitScrubber#scrub_attribute` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`) ← `block in scrub_attributes` ← `Array#each` (`<internal:array>`) ← `Rails::HTML::PermitScrubber#scrub_attributes` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`) ← `Rails::HTML::PermitScrubber#scrub` ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`) ← `Loofah::Scrubber#traverse` ← `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `block in scrub!` ← `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Integer#upto [c function]` ← `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah::ScrubBehavior::Node#scrub!` ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>`) ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`) ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` (`<internal:array>`) ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                 |
| 0.7% | 124.9ms |      14 | `String#encode [c function]` ← `Nokogiri::HTML5::Node#write_to` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`) ← `Nokogiri::XML::Node#serialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`) ← `Nokogiri::XML::Node#to_format` ← `Nokogiri::XML::Node#to_html` ← `block in to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `(unknown) [c function]` ← `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Integer#upto [c function]` ← `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Enumerable#map [c function]` ← `Nokogiri::XML::NodeSet#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Nokogiri::XML::DocumentFragment#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`) ← `Rails::HTML::Sanitizer#properly_encode` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>`) ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`) ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` (`<internal:array>`) ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 0.7% | 118.4ms |      11 | `Module#extend_object [c function]` ← `Kernel#extend [c function]` ← `block (2 levels) in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Array#each` (`<internal:array>`) ← `block in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Hash#each [c function]` ← `Nokogiri::XML::Document#decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Nokogiri::XML::Node#children [c function]` ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`) ← `Loofah::Scrubber#traverse` ← `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `block in scrub!` ← `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Integer#upto [c function]` ← `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah::ScrubBehavior::Node#scrub!` ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>`) ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`) ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` (`<internal:array>`) ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                     |
| 0.7% | 114.4ms |      11 | `Rails::HTML::Sanitizer#properly_encode` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>`) ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`./app/views/statuses/index.html.erb`) ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` (`<internal:array>`) ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
