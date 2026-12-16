# Sampling profile

Collected 1,192 samples in a 2.02s recording.

| Category         |     % | Samples |
| ---------------- | ----: | ------: |
| Third-party      | 49.4% |     589 |
| Native           | 46.6% |     556 |
| Ours             |  2.0% |      24 |
| Standard library |  1.9% |      23 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
└── … 1,189 samples (99.7%) <top (required)> at profile.rb
    ├── … 1,174 samples (98.5%) ActionDispatch::Static#call at gem:actionpack-8.1.4:lib/action_dispatch/middleware/static.rb:26
    │   ├── 1,152 samples (96.6%) ActionDispatch::Executor#call at gem:actionpack-8.1.4:lib/action_dispatch/middleware/executor.rb:13
    │   │   └── … 1,143 samples (95.9%) Rails::Rack::Logger#call at gem:railties-8.1.4:lib/rails/rack/logger.rb:20
    │   │       └── … 1,135 samples (95.2%) ActionDispatch::Callbacks#call at gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28
    │   │           └── … 1,133 samples (95.1%) ActionDispatch::Cookies#call at gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:706
    │   │               ├── 1,121 samples (94.0%) Rack::Session::Abstract::Persisted#call at gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:267
    │   │               │   └── 1,121 samples (94.0%) Rack::Session::Abstract::Persisted#context at 271
    │   │               │       ├── … 1,085 samples (91.0%) Rack::ConditionalGet#call at gem:rack-3.2.9:lib/rack/conditional_get.rb:28
    │   │               │       │   └── 1,083 samples (90.9%) Rack::ETag#call at gem:rack-3.2.9:lib/rack/etag.rb:28
    │   │               │       │       ├── … 1,046 samples (87.8%) ActionDispatch::Journey::Router#serve at gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:30
    │   │               │       │       │   ├── … 1,039 samples (87.2%) ActionDispatch::Routing::RouteSet::Dispatcher#serve at gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:46
    │   │               │       │       │   │   ├── … 1,029 samples (86.3%) ActionView::Rendering#process at gem:actionview-8.1.4:lib/action_view/rendering.rb:38
    │   │               │       │       │   │   │   └── … 1,022 samples (85.7%) ActionController::Instrumentation#process_action at gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59
    │   │               │       │       │   │   │       ├── … 1,000 samples (83.9%) ActionController::Rescue#process_action at gem:actionpack-8.1.4:lib/action_controller/metal/rescue.rb:35
    │   │               │       │       │   │   │       │   └── 1,000 samples (83.9%) AbstractController::Callbacks#process_action at gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265
    │   │               │       │       │   │   │       │       ├── … 978 samples (82.0%) ActionController::ImplicitRender#default_render at gem:actionpack-8.1.4:lib/action_controller/metal/implicit_render.rb:37
    │   │               │       │       │   │   │       │       │   └── … 971 samples (81.5%) AbstractController::Rendering#render at gem:actionpack-8.1.4:lib/abstract_controller/rendering.rb:26
    │   │               │       │       │   │   │       │       │       ├── … 957 samples (80.3%) ActionView::Rendering#_render_template at gem:actionview-8.1.4:lib/action_view/rendering.rb:127
    │   │               │       │       │   │   │       │       │       │   ├── … 948 samples (79.5%) ActionView::TemplateRenderer#render at gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:5
    │   │               │       │       │   │   │       │       │       │   │   ├── 942 samples (79.0%) ActionView::TemplateRenderer#render_template at 58
    │   │               │       │       │   │   │       │       │       │   │   │   ├── … 884 samples (74.2%) Kernel#public_send
    │   │               │       │       │   │   │       │       │       │   │   │   │   ├── 710 samples (59.6%, self 1.8%) #<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144 at app/views/statuses/index.html.erb
    │   │               │       │       │   │   │       │       │       │   │   │   │   │   └── 689 samples (57.8%) 10 more callees, led by (47.4%) ActionView::Helpers::SanitizeHelper#sanitize at gem:actionview-8.1.4:lib/action_view/helpers/sanitize_helper.rb:117
    │   │               │       │       │   │   │       │       │       │   │   │   │   └── … 170 samples (14.3%) ActiveSupport::NumberHelper#number_to_delimited at gem:activesupport-8.1.4:lib/active_support/number_helper.rb:264 …
    │   │               │       │       │   │   │       │       │       │   │   │   └── 56 samples (4.7%) 2 more callees, led by (4.4%) ActionView::TemplateRenderer#render_with_layout at 71
    │   │               │       │       │   │   │       │       │       │   │   └── 4 samples (0.3%) ActionView::TemplateRenderer#determine_template at 16
    │   │               │       │       │   │   │       │       │       │   └── 8 samples (0.7%) 3 more callees, led by (0.5%) ActionView::Rendering#view_context at 109
    │   │               │       │       │   │   │       │       │       └── 9 samples (0.8%) 4 more callees, led by (0.3%) ActionController::Rendering#_set_rendered_content_type at gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:220
    │   │               │       │       │   │   │       │       └── … 15 samples (1.3%) ActionController::AllowBrowser::ClassMethods#allow_browser at gem:actionpack-8.1.4:lib/action_controller/metal/allow_browser.rb:57
    │   │               │       │       │   │   │       │           └── … 12 samples (1.0%, self 0.9%) Kernel.require
    │   │               │       │       │   │   │       └── 22 samples (1.8%) 5 more callees, led by (0.9%) ActionDispatch::Http::FilterParameters#filtered_parameters at gem:actionpack-8.1.4:lib/action_dispatch/http/filter_parameters.rb:35
    │   │               │       │       │   │   └── 4 samples (0.3%) ActionController::DefaultHeaders::ClassMethods#make_response! at gem:actionpack-8.1.4:lib/action_controller/metal/default_headers.rb:14
    │   │               │       │       │   └── 4 samples (0.3%) ActionDispatch::Journey::Router#recognize at 43
    │   │               │       │       └── 31 samples (2.6%) Rack::ETag#digest_body at 61
    │   │               │       │           └── … 30 samples (2.5%) Digest::Base#<<
    │   │               │       └── 32 samples (2.7%) 2 more callees, led by (2.4%) ActionDispatch::Session::SessionObject#commit_session at gem:actionpack-8.1.4:lib/action_dispatch/middleware/session/abstract_store.rb:72
    │   │               └── 12 samples (1.0%) 5 more callees, led by (0.6%) ActionDispatch::Cookies::CookieJar#write at 429
    │   └── 22 samples (1.8%) ActionDispatch::FileHandler#attempt at 69 …
    └── 10 samples (0.8%) 2 more callees, led by (0.8%) Rack::BodyProxy#close at gem:rack-3.2.9:lib/rack/body_proxy.rb:28
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|    % | Samples | Function                                                                                   | Location                                                                                       |
| ---: | ------: | ------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| 4.9% |      59 | `Module#extend_object`                                                                     | `<unknown>`                                                                                    |
| 3.6% |      43 | `Nokogiri::XML::Document#decorate`                                                         | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`                       |
| 3.2% |      38 | `Nokogiri::HTML4::Document.new`                                                            | `<unknown>`                                                                                    |
| 2.9% |      34 | `Nokogiri::XML::Node#html_standard_serialize`                                              | `<unknown>`                                                                                    |
| 2.8% |      33 | `Nokogiri::Gumbo.fragment`                                                                 | `<unknown>`                                                                                    |
| 2.5% |      30 | `Digest::Base#<<`                                                                          | `<unknown>`                                                                                    |
| 1.8% |      21 | `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` | `app/views/statuses/index.html.erb`                                                            |
| 1.8% |      21 | `Nokogiri::XML::NodeSet#each`                                                              | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`                       |
| 1.5% |      18 | `Hash#merge`                                                                               | `<unknown>`                                                                                    |
| 1.4% |      17 | `String#gsub`                                                                              | `<unknown>`                                                                                    |
| 1.3% |      16 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`                            | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_to_delimited_converter.rb:15` |
| 1.3% |      16 | `Nokogiri::XML::Node#attribute_nodes`                                                      | `<unknown>`                                                                                    |
| 1.3% |      16 | `String#split`                                                                             | `<unknown>`                                                                                    |
| 1.3% |      16 | `Nokogiri::XML::Node#node_name`                                                            | `<unknown>`                                                                                    |
| 1.3% |      15 | `Enumerable#map`                                                                           | `<unknown>`                                                                                    |
| 1.3% |      15 | `String#encode`                                                                            | `<unknown>`                                                                                    |
| 1.2% |      14 | `Class#new`                                                                                | `<unknown>`                                                                                    |
| 1.2% |      14 | `Kernel#dup`                                                                               | `<unknown>`                                                                                    |
| 1.2% |      14 | `String.new`                                                                               | `<unknown>`                                                                                    |
| 1.1% |      13 | `ActionView::OutputBuffer#<<`                                                              | `gem:actionview-8.1.4:lib/action_view/buffers.rb:42`                                           |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Third-party

|    % | Samples | Function                                                           | Location                                                                                       |
| ---: | ------: | ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| 3.6% |      43 | `Nokogiri::XML::Document#decorate`                                 | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`                       |
| 1.8% |      21 | `Nokogiri::XML::NodeSet#each`                                      | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`                       |
| 1.3% |      16 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`    | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_to_delimited_converter.rb:15` |
| 1.1% |      13 | `ActionView::OutputBuffer#<<`                                      | `gem:actionview-8.1.4:lib/action_view/buffers.rb:42`                                           |
| 1.0% |      12 | `Loofah::Scrubber#traverse_conditionally_bottom_up`                | `gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`                                                 |
| 0.9% |      11 | `I18n::Backend::Fallbacks#translate`                               | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`                                             |
| 0.9% |      11 | `Nokogiri::XML::Node#attributes`                                   | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:737`                           |
| 0.9% |      11 | `Nokogiri::XML::NodeSet#to_html`                                   | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343`                       |
| 0.9% |      11 | `Nokogiri::HTML5::Node#write_to`                                   | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:39`                          |
| 0.8% |      10 | `I18n::Backend::Fallbacks#extract_non_symbol_default!`             | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:97`                                             |
| 0.8% |       9 | `Nokogiri::HTML5::DocumentFragment#initialize`                     | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/document_fragment.rb:146`            |
| 0.7% |       8 | `Loofah::HTML5::Scrub.prefixed_attribute_name`                     | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:99`                                               |
| 0.6% |       7 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:158`             |
| 0.6% |       7 | `Nokogiri::XML::DocumentFragment.new`                              | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:42`               |
| 0.6% |       7 | `Loofah::ScrubBehavior::Node#scrub!`                               | `gem:loofah-2.25.3:lib/loofah/concerns.rb:32`                                                  |
| 0.6% |       7 | `Loofah::ScrubBehavior::NodeSet#scrub!`                            | `gem:loofah-2.25.3:lib/loofah/concerns.rb:52`                                                  |
| 0.6% |       7 | `Rails::HTML::Concern::Scrubber::SafeList#scrub`                   | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160`                               |
| 0.5% |       6 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!`           | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:299`                                              |
| 0.5% |       6 | `Loofah::HTML5::Scrub.cdata_needs_escaping?`                       | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:320`                                              |
| 0.5% |       6 | `Nokogiri::XML::Document#decorators`                               | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:369`                       |

##### Native

|    % | Samples | Function                                      | Location    |
| ---: | ------: | --------------------------------------------- | ----------- |
| 4.9% |      59 | `Module#extend_object`                        | `<unknown>` |
| 3.2% |      38 | `Nokogiri::HTML4::Document.new`               | `<unknown>` |
| 2.9% |      34 | `Nokogiri::XML::Node#html_standard_serialize` | `<unknown>` |
| 2.8% |      33 | `Nokogiri::Gumbo.fragment`                    | `<unknown>` |
| 2.5% |      30 | `Digest::Base#<<`                             | `<unknown>` |
| 1.5% |      18 | `Hash#merge`                                  | `<unknown>` |
| 1.4% |      17 | `String#gsub`                                 | `<unknown>` |
| 1.3% |      16 | `Nokogiri::XML::Node#attribute_nodes`         | `<unknown>` |
| 1.3% |      16 | `String#split`                                | `<unknown>` |
| 1.3% |      16 | `Nokogiri::XML::Node#node_name`               | `<unknown>` |
| 1.3% |      15 | `Enumerable#map`                              | `<unknown>` |
| 1.3% |      15 | `String#encode`                               | `<unknown>` |
| 1.2% |      14 | `Class#new`                                   | `<unknown>` |
| 1.2% |      14 | `Kernel#dup`                                  | `<unknown>` |
| 1.2% |      14 | `String.new`                                  | `<unknown>` |
| 1.1% |      13 | `Hash#transform_keys`                         | `<unknown>` |
| 1.1% |      13 | `File.file?`                                  | `<unknown>` |
| 1.0% |      12 | `Array#join`                                  | `<unknown>` |
| 0.9% |      11 | `Kernel.require`                              | `<unknown>` |
| 0.8% |       9 | `Nokogiri::XML::Node#children`                | `<unknown>` |

##### Ours

|    % | Samples | Function                                                                                        | Location                                 |
| ---: | ------: | ----------------------------------------------------------------------------------------------- | ---------------------------------------- |
| 1.8% |      21 | `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144`      | `app/views/statuses/index.html.erb`      |
| 0.3% |       3 | `#<Class:0x0000ffff919ee6c0>#_app_views_layouts_application_html_erb___247494216684579906_3968` | `app/views/layouts/application.html.erb` |

##### Standard library

|    % | Samples | Function                    | Location                                 |
| ---: | ------: | --------------------------- | ---------------------------------------- |
| 0.8% |      10 | `Array#each`                | `<internal:array>:219`                   |
| 0.4% |       5 | `Set#include?`              | `rubylib:3.4.11:set.rb:396`              |
| 0.2% |       2 | `Array#select`              | `<internal:array>:262`                   |
| 0.2% |       2 | `Gem::Version#<=>`          | `rubylib:3.4.11:rubygems/version.rb:360` |
| 0.1% |       1 | `Integer#to_i`              | `<internal:numeric>:267`                 |
| 0.1% |       1 | `Array#map`                 | `<internal:array>:237`                   |
| 0.1% |       1 | `OpenSSL::Cipher#random_iv` | `rubylib:3.4.11:openssl/cipher.rb:55`    |
| 0.1% |       1 | `Dir.glob`                  | `<internal:dir>:410`                     |

#### Lines

Lines with the largest contribution to each function's self samples.

##### `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`)

|    % | Samples | Location                                                                 |
| ---: | ------: | ------------------------------------------------------------------------ |
| 4.7% |       2 | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:411` |
| 2.3% |       1 | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:416` |

##### `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`)

|    % | Samples | Location                              |
| ---: | ------: | ------------------------------------- |
| 4.8% |       1 | `app/views/statuses/index.html.erb:4` |
| 4.8% |       1 | `app/views/statuses/index.html.erb:1` |

##### `I18n::Backend::Fallbacks#translate` (`gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`)

|    % | Samples | Location                                           |
| ---: | ------: | -------------------------------------------------- |
| 9.1% |       1 | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:60` |

##### `Nokogiri::XML::Node#attributes` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:737`)

|    % | Samples | Location                                                             |
| ---: | ------: | -------------------------------------------------------------------- |
| 9.1% |       1 | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:739` |

##### `Array#each` (`<internal:array>:219`)

|     % | Samples | Location               |
| ----: | ------: | ---------------------- |
| 10.0% |       1 | `<internal:array>:222` |

##### `Loofah::ScrubBehavior::Node#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:32`)

|     % | Samples | Location                                      |
| ----: | ------: | --------------------------------------------- |
| 14.3% |       1 | `gem:loofah-2.25.3:lib/loofah/concerns.rb:38` |

##### `Array#select` (`<internal:array>:262`)

|     % | Samples | Location               |
| ----: | ------: | ---------------------- |
| 50.0% |       1 | `<internal:array>:265` |

##### `Gem::Version#<=>` (`rubylib:3.4.11:rubygems/version.rb:360`)

|     % | Samples | Location                                 |
| ----: | ------: | ---------------------------------------- |
| 50.0% |       1 | `rubylib:3.4.11:rubygems/version.rb:364` |

##### `Integer#to_i` (`<internal:numeric>:267`)

|      % | Samples | Location                 |
| -----: | ------: | ------------------------ |
| 100.0% |       1 | `<internal:numeric>:268` |

##### `Dir.glob` (`<internal:dir>:410`)

|      % | Samples | Location             |
| -----: | ------: | -------------------- |
| 100.0% |       1 | `<internal:dir>:412` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `Module#extend_object` (`<unknown>`)

|      % | Samples | Caller          | Location    |
| -----: | ------: | --------------- | ----------- |
| 100.0% |      59 | `Kernel#extend` | `<unknown>` |

##### `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`)

|     % | Samples | Caller                         | Location               |
| ----: | ------: | ------------------------------ | ---------------------- |
| 90.7% |      39 | `Hash#each`                    | `<unknown>`            |
|  7.0% |       3 | `Nokogiri::XML::Node#children` | `<unknown>`            |
|  2.3% |       1 | `Array#each`                   | `<internal:array>:219` |

##### `Nokogiri::HTML4::Document.new` (`<unknown>`)

|      % | Samples | Caller                                             | Location                                       |
| -----: | ------: | -------------------------------------------------- | ---------------------------------------------- |
| 100.0% |      38 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse` | `gem:loofah-2.25.3:lib/loofah/concerns.rb:171` |

##### `Nokogiri::XML::Node#html_standard_serialize` (`<unknown>`)

|      % | Samples | Caller                           | Location                                                              |
| -----: | ------: | -------------------------------- | --------------------------------------------------------------------- |
| 100.0% |      34 | `Nokogiri::HTML5::Node#write_to` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:39` |

##### `Nokogiri::Gumbo.fragment` (`<unknown>`)

|      % | Samples | Caller                                         | Location                                                                            |
| -----: | ------: | ---------------------------------------------- | ----------------------------------------------------------------------------------- |
| 100.0% |      33 | `Nokogiri::HTML5::DocumentFragment#initialize` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/document_fragment.rb:146` |

##### `Digest::Base#<<` (`<unknown>`)

|      % | Samples | Caller                   | Location                             |
| -----: | ------: | ------------------------ | ------------------------------------ |
| 100.0% |      30 | `Rack::ETag#digest_body` | `gem:rack-3.2.9:lib/rack/etag.rb:61` |

##### `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`)

|     % | Samples | Caller               | Location               |
| ----: | ------: | -------------------- | ---------------------- |
| 95.2% |      20 | `Array#each`         | `<internal:array>:219` |
|  4.8% |       1 | `Kernel#public_send` | `<unknown>`            |

##### `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`)

|     % | Samples | Caller                                              | Location                                       |
| ----: | ------: | --------------------------------------------------- | ---------------------------------------------- |
| 47.6% |      10 | `Integer#upto`                                      | `<unknown>`                                    |
| 42.9% |       9 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `gem:loofah-2.25.3:lib/loofah/scrubber.rb:131` |
|  9.5% |       2 | `Enumerable#map`                                    | `<unknown>`                                    |

##### `Hash#merge` (`<unknown>`)

|     % | Samples | Caller                                                                                        | Location                                                                           |
| ----: | ------: | --------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 50.0% |       9 | `I18n::Backend::Fallbacks#translate`                                                          | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`                                 |
| 22.2% |       4 | `ActiveSupport::NumberHelper::NumberConverter#options`                                        | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:144` |
| 16.7% |       3 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#call` | `gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:212`                |
| 11.1% |       2 | `ActionDispatch::Journey::Router#recognize`                                                   | `gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:43`                    |

##### `String#gsub` (`<unknown>`)

|     % | Samples | Caller                                                      | Location                                                              |
| ----: | ------: | ----------------------------------------------------------- | --------------------------------------------------------------------- |
| 52.9% |       9 | `Loofah::HTML5::Scrub.decode_numeric_character_references`  | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:265`                     |
| 47.1% |       8 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape` | `gem:actionpack-8.1.4:lib/action_dispatch/journey/router/utils.rb:72` |

##### `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (`gem:activesupport-8.1.4:lib/active_support/number_helper/number_to_delimited_converter.rb:15`)

|     % | Samples | Caller                                                            | Location                                                                                       |
| ----: | ------: | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 93.8% |      15 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_to_delimited_converter.rb:10` |
|  6.3% |       1 | `Integer#times`                                                   | `<internal:numeric>:250`                                                                       |

##### `Nokogiri::XML::Node#attribute_nodes` (`<unknown>`)

|     % | Samples | Caller                                                   | Location                                                             |
| ----: | ------: | -------------------------------------------------------- | -------------------------------------------------------------------- |
| 43.8% |       7 | `Rails::HTML::PermitScrubber#scrub_attributes`           | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112`     |
| 37.5% |       6 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:299`                    |
| 18.8% |       3 | `Nokogiri::XML::Node#attributes`                         | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:737` |

##### `String#split` (`<unknown>`)

|     % | Samples | Caller                                                          | Location                                                                                       |
| ----: | ------: | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 62.5% |      10 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_to_delimited_converter.rb:15` |
| 37.5% |       6 | `Loofah::HTML5::Scrub.allowed_uri?`                             | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:230`                                              |

##### `Nokogiri::XML::Node#node_name` (`<unknown>`)

|     % | Samples | Caller                                                   | Location                                                         |
| ----: | ------: | -------------------------------------------------------- | ---------------------------------------------------------------- |
| 56.3% |       9 | `Rails::HTML::PermitScrubber#scrub_attributes`           | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112` |
| 18.8% |       3 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:299`                |
| 12.5% |       2 | `Loofah::HTML5::Scrub.prefixed_attribute_name`           | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:99`                 |
|  6.3% |       1 | `Rails::HTML::PermitScrubber#allowed_node?`              | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:83`  |
|  6.3% |       1 | `Loofah::HTML5::Scrub.scrub_attribute_value`             | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:110`                |

##### `Enumerable#map` (`<unknown>`)

|     % | Samples | Caller                           | Location                                                                 |
| ----: | ------: | -------------------------------- | ------------------------------------------------------------------------ |
| 86.7% |      13 | `Nokogiri::XML::NodeSet#to_html` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343` |
| 13.3% |       2 | `Nokogiri::XML::NodeSet#each`    | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233` |

##### `String#encode` (`<unknown>`)

|     % | Samples | Caller                              | Location                                                              |
| ----: | ------: | ----------------------------------- | --------------------------------------------------------------------- |
| 60.0% |       9 | `Nokogiri::HTML5::Node#write_to`    | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:39` |
| 40.0% |       6 | `Loofah::HTML5::Scrub.allowed_uri?` | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:230`                     |

##### `Class#new` (`<unknown>`)

|     % | Samples | Caller                                                              | Location                                                                           |
| ----: | ------: | ------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 28.6% |       4 | `Rails::HTML::Concern::Scrubber::SafeList#scrub`                    | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160`                   |
| 21.4% |       3 | `ActiveSupport::NumberHelper::NumberConverter.convert`              | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:123` |
|  7.1% |       1 | `ActiveSupport::MessageEncryptor.key_len`                           | `gem:activesupport-8.1.4:lib/active_support/message_encryptor.rb:252`              |
|  7.1% |       1 | `ActionDispatch::Cookies::EncryptedKeyRotatingCookieJar#initialize` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:653`               |
|  7.1% |       1 | `ActionDispatch::Http::FilterParameters#parameter_filter_for`       | `gem:actionpack-8.1.4:lib/action_dispatch/http/filter_parameters.rb:69`            |

##### `Kernel#dup` (`<unknown>`)

|     % | Samples | Caller                                                                | Location                                                                           |
| ----: | ------: | --------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 50.0% |       7 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options`    | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:158` |
| 21.4% |       3 | `ActionDispatch::Journey::Format#evaluate`                            | `gem:actionpack-8.1.4:lib/action_dispatch/journey/visitors.rb:39`                  |
| 14.3% |       2 | `ActionDispatch::Request::Session::Options#initialize`                | `gem:actionpack-8.1.4:lib/action_dispatch/request/session.rb:56`                   |
|  7.1% |       1 | `ActiveSupport::NumberHelper::NumberConverter#default_format_options` | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:152` |
|  7.1% |       1 | `ActionController::UrlFor#url_options`                                | `gem:actionpack-8.1.4:lib/action_controller/metal/url_for.rb:37`                   |

##### `String.new` (`<unknown>`)

|     % | Samples | Caller                          | Location                                                                          |
| ----: | ------: | ------------------------------- | --------------------------------------------------------------------------------- |
| 78.6% |      11 | `String#html_safe`              | `gem:activesupport-8.1.4:lib/active_support/core_ext/string/output_safety.rb:241` |
| 21.4% |       3 | `Nokogiri::XML::Node#serialize` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:1417`             |

##### `ActionView::OutputBuffer#<<` (`gem:actionview-8.1.4:lib/action_view/buffers.rb:42`)

|     % | Samples | Caller                                                                                          | Location                                 |
| ----: | ------: | ----------------------------------------------------------------------------------------------- | ---------------------------------------- |
| 92.3% |      12 | `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144`      | `app/views/statuses/index.html.erb`      |
|  7.7% |       1 | `#<Class:0x0000ffff919ee6c0>#_app_views_layouts_application_html_erb___247494216684579906_3968` | `app/views/layouts/application.html.erb` |

##### `Hash#transform_keys` (`<unknown>`)

|      % | Samples | Caller                | Location                                                              |
| -----: | ------: | --------------------- | --------------------------------------------------------------------- |
| 100.0% |      13 | `Hash#symbolize_keys` | `gem:activesupport-8.1.4:lib/active_support/core_ext/hash/keys.rb:27` |

##### `File.file?` (`<unknown>`)

|      % | Samples | Caller                                       | Location                                                            |
| -----: | ------: | -------------------------------------------- | ------------------------------------------------------------------- |
| 100.0% |      13 | `ActionDispatch::FileHandler#file_readable?` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/static.rb:144` |

##### `Loofah::Scrubber#traverse_conditionally_bottom_up` (`gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`)

|     % | Samples | Caller                                              | Location                                       |
| ----: | ------: | --------------------------------------------------- | ---------------------------------------------- |
| 58.3% |       7 | `Loofah::Scrubber#traverse`                         | `gem:loofah-2.25.3:lib/loofah/scrubber.rb:80`  |
| 41.7% |       5 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `gem:loofah-2.25.3:lib/loofah/scrubber.rb:131` |

##### `Array#join` (`<unknown>`)

|     % | Samples | Caller                                                            | Location                                                                                       |
| ----: | ------: | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 58.3% |       7 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_to_delimited_converter.rb:10` |
| 25.0% |       3 | `Nokogiri::XML::NodeSet#to_html`                                  | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343`                       |
|  8.3% |       1 | `ActionDispatch::Journey::Format#evaluate`                        | `gem:actionpack-8.1.4:lib/action_dispatch/journey/visitors.rb:39`                              |
|  8.3% |       1 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`   | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_to_delimited_converter.rb:15` |

##### `I18n::Backend::Fallbacks#translate` (`gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`)

|     % | Samples | Caller                     | Location                          |
| ----: | ------: | -------------------------- | --------------------------------- |
| 81.8% |       9 | `Kernel#catch`             | `<unknown>`                       |
|  9.1% |       1 | `Array#each`               | `<internal:array>:219`            |
|  9.1% |       1 | `I18n::Base#translate_key` | `gem:i18n-1.15.2:lib/i18n.rb:422` |

##### `Nokogiri::XML::Node#attributes` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:737`)

|     % | Samples | Caller                                     | Location                                          |
| ----: | ------: | ------------------------------------------ | ------------------------------------------------- |
| 63.6% |       7 | `Loofah::HTML5::Scrub.scrub_css_attribute` | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:131` |
| 36.4% |       4 | `Enumerable#each_with_object`              | `<unknown>`                                       |

##### `Nokogiri::XML::NodeSet#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343`)

|     % | Samples | Caller                                    | Location                                                                          |
| ----: | ------: | ----------------------------------------- | --------------------------------------------------------------------------------- |
| 54.5% |       6 | `Nokogiri::XML::DocumentFragment#to_html` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:138` |
| 45.5% |       5 | `Enumerable#map`                          | `<unknown>`                                                                       |

##### `Nokogiri::HTML5::Node#write_to` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:39`)

|      % | Samples | Caller                          | Location                                                              |
| -----: | ------: | ------------------------------- | --------------------------------------------------------------------- |
| 100.0% |      11 | `Nokogiri::XML::Node#serialize` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:1417` |

##### `Kernel.require` (`<unknown>`)

|      % | Samples | Caller             | Location                            |
| -----: | ------: | ------------------ | ----------------------------------- |
| 100.0% |      11 | `#replace_require` | `rubylib:3.4.11:bundled_gems.rb:73` |

##### `I18n::Backend::Fallbacks#extract_non_symbol_default!` (`gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:97`)

|      % | Samples | Caller                               | Location                                           |
| -----: | ------: | ------------------------------------ | -------------------------------------------------- |
| 100.0% |      10 | `I18n::Backend::Fallbacks#translate` | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49` |

##### `Array#each` (`<internal:array>:219`)

|     % | Samples | Caller                                                                                     | Location                                                         |
| ----: | ------: | ------------------------------------------------------------------------------------------ | ---------------------------------------------------------------- |
| 10.0% |       1 | `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` | `app/views/statuses/index.html.erb`                              |
| 10.0% |       1 | `I18n::Backend::Fallbacks#translate`                                                       | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`               |
| 10.0% |       1 | `Enumerable#inject`                                                                        | `<unknown>`                                                      |
| 10.0% |       1 | `Rails::HTML::PermitScrubber#scrub_attributes`                                             | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112` |
| 10.0% |       1 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!`                                   | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:299`                |

##### `Nokogiri::HTML5::DocumentFragment#initialize` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/document_fragment.rb:146`)

|      % | Samples | Caller                                | Location                                                                         |
| -----: | ------: | ------------------------------------- | -------------------------------------------------------------------------------- |
| 100.0% |       9 | `Nokogiri::XML::DocumentFragment.new` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:42` |

##### `Nokogiri::XML::Node#children` (`<unknown>`)

|     % | Samples | Caller                                              | Location                                                                          |
| ----: | ------: | --------------------------------------------------- | --------------------------------------------------------------------------------- |
| 44.4% |       4 | `Loofah::ScrubBehavior::Node#scrub!`                | `gem:loofah-2.25.3:lib/loofah/concerns.rb:32`                                     |
| 33.3% |       3 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`                                    |
| 22.2% |       2 | `Nokogiri::XML::DocumentFragment#to_html`           | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:138` |

##### `Loofah::HTML5::Scrub.prefixed_attribute_name` (`gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:99`)

|      % | Samples | Caller                                        | Location                                                         |
| -----: | ------: | --------------------------------------------- | ---------------------------------------------------------------- |
| 100.0% |       8 | `Rails::HTML::PermitScrubber#scrub_attribute` | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:162` |

##### `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:158`)

|      % | Samples | Caller                                                        | Location                                                                           |
| -----: | ------: | ------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 100.0% |       7 | `ActiveSupport::NumberHelper::NumberConverter#format_options` | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:148` |

##### `Nokogiri::XML::DocumentFragment.new` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:42`)

|      % | Samples | Caller                                             | Location                                       |
| -----: | ------: | -------------------------------------------------- | ---------------------------------------------- |
| 100.0% |       7 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse` | `gem:loofah-2.25.3:lib/loofah/concerns.rb:171` |

##### `Loofah::ScrubBehavior::Node#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:32`)

|     % | Samples | Caller                                           | Location                                                         |
| ----: | ------: | ------------------------------------------------ | ---------------------------------------------------------------- |
| 71.4% |       5 | `Rails::HTML::Concern::Scrubber::SafeList#scrub` | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160` |
| 28.6% |       2 | `Loofah::ScrubBehavior::NodeSet#scrub!`          | `gem:loofah-2.25.3:lib/loofah/concerns.rb:52`                    |

##### `Loofah::ScrubBehavior::NodeSet#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:52`)

|     % | Samples | Caller                               | Location                                                                 |
| ----: | ------: | ------------------------------------ | ------------------------------------------------------------------------ |
| 71.4% |       5 | `Nokogiri::XML::NodeSet#each`        | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233` |
| 28.6% |       2 | `Loofah::ScrubBehavior::Node#scrub!` | `gem:loofah-2.25.3:lib/loofah/concerns.rb:32`                            |

##### `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160`)

|      % | Samples | Caller                                            | Location                                                        |
| -----: | ------: | ------------------------------------------------- | --------------------------------------------------------------- |
| 100.0% |       7 | `Rails::HTML::Concern::ComposedSanitize#sanitize` | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:39` |

##### `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` (`gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:299`)

|     % | Samples | Caller                                        | Location                                                         |
| ----: | ------: | --------------------------------------------- | ---------------------------------------------------------------- |
| 83.3% |       5 | `Array#each`                                  | `<internal:array>:219`                                           |
| 16.7% |       1 | `Rails::HTML::PermitScrubber#scrub_attribute` | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:162` |

##### `Loofah::HTML5::Scrub.cdata_needs_escaping?` (`gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:320`)

|      % | Samples | Caller                              | Location                                                        |
| -----: | ------: | ----------------------------------- | --------------------------------------------------------------- |
| 100.0% |       6 | `Rails::HTML::PermitScrubber#scrub` | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:66` |

##### `Nokogiri::XML::Document#decorators` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:369`)

|      % | Samples | Caller                                 | Location                                       |
| -----: | ------: | -------------------------------------- | ---------------------------------------------- |
| 100.0% |       6 | `Loofah::DocumentDecorator#initialize` | `gem:loofah-2.25.3:lib/loofah/concerns.rb:126` |

##### `Set#include?` (`rubylib:3.4.11:set.rb:396`)

|     % | Samples | Caller                                       | Location                                                      |
| ----: | ------: | -------------------------------------------- | ------------------------------------------------------------- |
| 40.0% |       2 | `I18n::Base#locale_available?`               | `gem:i18n-1.15.2:lib/i18n.rb:405`                             |
| 20.0% |       1 | `ActiveSupport::Delegation.generate`         | `gem:activesupport-8.1.4:lib/active_support/delegation.rb:21` |
| 20.0% |       1 | `Loofah::HTML5::Scrub.scrub_attribute_value` | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:110`             |
| 20.0% |       1 | `Loofah::HTML5::Scrub.allowed_uri?`          | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:230`             |

##### `#<Class:0x0000ffff919ee6c0>#_app_views_layouts_application_html_erb___247494216684579906_3968` (`app/views/layouts/application.html.erb`)

|      % | Samples | Caller               | Location    |
| -----: | ------: | -------------------- | ----------- |
| 100.0% |       3 | `Kernel#public_send` | `<unknown>` |

##### `Array#select` (`<internal:array>:262`)

|      % | Samples | Caller                                          | Location                                                             |
| -----: | ------: | ----------------------------------------------- | -------------------------------------------------------------------- |
| 100.0% |       2 | `ActiveSupport::BroadcastLogger#method_missing` | `gem:activesupport-8.1.4:lib/active_support/broadcast_logger.rb:222` |

##### `Gem::Version#<=>` (`rubylib:3.4.11:rubygems/version.rb:360`)

|      % | Samples | Caller         | Location    |
| -----: | ------: | -------------- | ----------- |
| 100.0% |       2 | `Comparable#<` | `<unknown>` |

##### `Integer#to_i` (`<internal:numeric>:267`)

|      % | Samples | Caller                           | Location                                                              |
| -----: | ------: | -------------------------------- | --------------------------------------------------------------------- |
| 100.0% |       1 | `Nokogiri::HTML5::Node#write_to` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:39` |

##### `Array#map` (`<internal:array>:237`)

|      % | Samples | Caller                                        | Location                                                         |
| -----: | ------: | --------------------------------------------- | ---------------------------------------------------------------- |
| 100.0% |       1 | `ActionDispatch::SSL#flag_cookies_as_secure!` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/ssl.rb:129` |

##### `OpenSSL::Cipher#random_iv` (`rubylib:3.4.11:openssl/cipher.rb:55`)

|      % | Samples | Caller                                    | Location                                                              |
| -----: | ------: | ----------------------------------------- | --------------------------------------------------------------------- |
| 100.0% |       1 | `ActiveSupport::MessageEncryptor#encrypt` | `gem:activesupport-8.1.4:lib/active_support/message_encryptor.rb:277` |

##### `Dir.glob` (`<internal:dir>:410`)

|      % | Samples | Caller                                         | Location                                                        |
| -----: | ------: | ---------------------------------------------- | --------------------------------------------------------------- |
| 100.0% |       1 | `ActionView::FileSystemResolver#template_glob` | `gem:actionview-8.1.4:lib/action_view/template/resolver.rb:195` |

### Total samples

Functions with the most samples collected within the function and its callees.

|      % | Samples | Function                                 | Location                                                               |
| -----: | ------: | ---------------------------------------- | ---------------------------------------------------------------------- |
| 100.0% |   1,192 | `Kernel#load`                            | `<unknown>`                                                            |
| 100.0% |   1,192 | `block in <main>`                        | `-e:5`                                                                 |
| 100.0% |   1,192 | `Vernier.profile`                        | `gem:vernier-1.12.0:lib/vernier.rb:24`                                 |
| 100.0% |   1,192 | `<main>`                                 | `-e`                                                                   |
|  99.7% |   1,189 | `<top (required)>`                       | `profile.rb`                                                           |
|  98.9% |   1,179 | `ActionDispatch::SSL#call`               | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/ssl.rb:88`        |
|  98.9% |   1,179 | `ActionDispatch::AssumeSSL#call`         | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/assume_ssl.rb:18` |
|  98.9% |   1,179 | `Rails::Engine#call`                     | `gem:railties-8.1.4:lib/rails/engine.rb:532`                           |
|  98.5% |   1,174 | `ActionDispatch::Static#call`            | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/static.rb:26`     |
|  98.5% |   1,174 | `Rack::Sendfile#call`                    | `gem:rack-3.2.9:lib/rack/sendfile.rb:130`                              |
|  97.0% |   1,156 | `ActionDispatch::Executor#call`          | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/executor.rb:13`   |
|  96.1% |   1,146 | `Rack::Runtime#call`                     | `gem:rack-3.2.9:lib/rack/runtime.rb:22`                                |
|  96.1% |   1,145 | `Rails::Rack::Logger#call_app`           | `gem:railties-8.1.4:lib/rails/rack/logger.rb:33`                       |
|  96.0% |   1,144 | `ActionDispatch::RequestId#call`         | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/request_id.rb:31` |
|  96.0% |   1,144 | `Rack::MethodOverride#call`              | `gem:rack-3.2.9:lib/rack/method_override.rb:19`                        |
|  95.9% |   1,143 | `Rails::Rack::Logger#call`               | `gem:railties-8.1.4:lib/rails/rack/logger.rb:20`                       |
|  95.9% |   1,143 | `Rails::Rack::SilenceRequest#call`       | `gem:railties-8.1.4:lib/rails/rack/silence_request.rb:27`              |
|  95.9% |   1,143 | `ActionDispatch::RemoteIp#call`          | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/remote_ip.rb:95`  |
|  95.5% |   1,138 | `ActiveSupport::Callbacks#run_callbacks` | `gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`           |
|  95.2% |   1,135 | `ActionDispatch::Callbacks#call`         | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`  |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Third-party

|      % | Samples | Function                                     | Location                                                                     |
| -----: | ------: | -------------------------------------------- | ---------------------------------------------------------------------------- |
| 100.0% |   1,192 | `Vernier.profile`                            | `gem:vernier-1.12.0:lib/vernier.rb:24`                                       |
|  98.9% |   1,179 | `ActionDispatch::SSL#call`                   | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/ssl.rb:88`              |
|  98.9% |   1,179 | `ActionDispatch::AssumeSSL#call`             | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/assume_ssl.rb:18`       |
|  98.9% |   1,179 | `Rails::Engine#call`                         | `gem:railties-8.1.4:lib/rails/engine.rb:532`                                 |
|  98.5% |   1,174 | `ActionDispatch::Static#call`                | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/static.rb:26`           |
|  98.5% |   1,174 | `Rack::Sendfile#call`                        | `gem:rack-3.2.9:lib/rack/sendfile.rb:130`                                    |
|  97.0% |   1,156 | `ActionDispatch::Executor#call`              | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/executor.rb:13`         |
|  96.1% |   1,146 | `Rack::Runtime#call`                         | `gem:rack-3.2.9:lib/rack/runtime.rb:22`                                      |
|  96.1% |   1,145 | `Rails::Rack::Logger#call_app`               | `gem:railties-8.1.4:lib/rails/rack/logger.rb:33`                             |
|  96.0% |   1,144 | `ActionDispatch::RequestId#call`             | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/request_id.rb:31`       |
|  96.0% |   1,144 | `Rack::MethodOverride#call`                  | `gem:rack-3.2.9:lib/rack/method_override.rb:19`                              |
|  95.9% |   1,143 | `Rails::Rack::Logger#call`                   | `gem:railties-8.1.4:lib/rails/rack/logger.rb:20`                             |
|  95.9% |   1,143 | `Rails::Rack::SilenceRequest#call`           | `gem:railties-8.1.4:lib/rails/rack/silence_request.rb:27`                    |
|  95.9% |   1,143 | `ActionDispatch::RemoteIp#call`              | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/remote_ip.rb:95`        |
|  95.5% |   1,138 | `ActiveSupport::Callbacks#run_callbacks`     | `gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`                 |
|  95.2% |   1,135 | `ActionDispatch::Callbacks#call`             | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`        |
|  95.2% |   1,135 | `ActionDispatch::DebugExceptions#call`       | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/debug_exceptions.rb:30` |
|  95.2% |   1,135 | `ActionDispatch::ShowExceptions#call`        | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/show_exceptions.rb:31`  |
|  95.1% |   1,133 | `ActionDispatch::Cookies#call`               | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:706`         |
|  94.0% |   1,121 | `Rack::Session::Abstract::Persisted#context` | `gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`                 |

##### Native

|      % | Samples | Function                                      | Location    |
| -----: | ------: | --------------------------------------------- | ----------- |
| 100.0% |   1,192 | `Kernel#load`                                 | `<unknown>` |
|  78.1% |     931 | `Kernel#public_send`                          | `<unknown>` |
|  26.6% |     317 | `Integer#upto`                                | `<unknown>` |
|   9.9% |     118 | `Hash#each`                                   | `<unknown>` |
|   9.0% |     107 | `Enumerable#map`                              | `<unknown>` |
|   6.2% |      74 | `Kernel#catch`                                | `<unknown>` |
|   5.8% |      69 | `Nokogiri::XML::Node#children`                | `<unknown>` |
|   4.9% |      59 | `Module#extend_object`                        | `<unknown>` |
|   4.9% |      59 | `Kernel#extend`                               | `<unknown>` |
|   4.5% |      54 | `Class#new`                                   | `<unknown>` |
|   4.4% |      52 | `Nokogiri::HTML4::Document.new`               | `<unknown>` |
|   3.7% |      44 | `Nokogiri::Gumbo.fragment`                    | `<unknown>` |
|   2.9% |      34 | `Nokogiri::XML::Node#html_standard_serialize` | `<unknown>` |
|   2.8% |      33 | `Nokogiri::XML::Node#attribute_nodes`         | `<unknown>` |
|   2.5% |      30 | `Digest::Base#<<`                             | `<unknown>` |
|   2.3% |      27 | `Hash#fetch`                                  | `<unknown>` |
|   1.9% |      23 | `Nokogiri::XML::DocumentFragment.native_new`  | `<unknown>` |
|   1.5% |      18 | `BasicObject#instance_exec`                   | `<unknown>` |
|   1.5% |      18 | `String.new`                                  | `<unknown>` |
|   1.5% |      18 | `Hash#merge`                                  | `<unknown>` |

##### Ours

|      % | Samples | Function                                                                                        | Location                                   |
| -----: | ------: | ----------------------------------------------------------------------------------------------- | ------------------------------------------ |
| 100.0% |   1,192 | `block in <main>`                                                                               | `-e:5`                                     |
| 100.0% |   1,192 | `<main>`                                                                                        | `-e`                                       |
|  99.7% |   1,189 | `<top (required)>`                                                                              | `profile.rb`                               |
|  74.2% |     884 | `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144`      | `app/views/statuses/index.html.erb`        |
|   3.9% |      47 | `#<Class:0x0000ffff919ee6c0>#_app_views_layouts_application_html_erb___247494216684579906_3968` | `app/views/layouts/application.html.erb`   |
|   0.1% |       1 | `StatusesController#index`                                                                      | `app/controllers/statuses_controller.rb:4` |

##### Standard library

|     % | Samples | Function                             | Location                                 |
| ----: | ------: | ------------------------------------ | ---------------------------------------- |
| 91.7% |   1,093 | `Array#each`                         | `<internal:array>:219`                   |
|  1.2% |      14 | `#replace_require`                   | `rubylib:3.4.11:bundled_gems.rb:73`      |
|  0.8% |      10 | `Array#map`                          | `<internal:array>:237`                   |
|  0.6% |       7 | `MonitorMixin#mon_synchronize`       | `rubylib:3.4.11:monitor.rb:200`          |
|  0.5% |       6 | `Kernel#tap`                         | `<internal:kernel>:89`                   |
|  0.4% |       5 | `Set#include?`                       | `rubylib:3.4.11:set.rb:396`              |
|  0.2% |       2 | `Array#select`                       | `<internal:array>:262`                   |
|  0.2% |       2 | `block (3 levels) in <class:Digest>` | `rubylib:3.4.11:openssl/digest.rb:31`    |
|  0.2% |       2 | `Gem::Version#<=>`                   | `rubylib:3.4.11:rubygems/version.rb:360` |
|  0.1% |       1 | `Random::Formatter#random_bytes`     | `rubylib:3.4.11:random/formatter.rb:72`  |
|  0.1% |       1 | `Random::Formatter#hex`              | `rubylib:3.4.11:random/formatter.rb:93`  |
|  0.1% |       1 | `Integer#times`                      | `<internal:numeric>:250`                 |
|  0.1% |       1 | `Integer#to_i`                       | `<internal:numeric>:267`                 |
|  0.1% |       1 | `OpenSSL::PKCS5.pbkdf2_hmac`         | `rubylib:3.4.11:openssl/pkcs5.rb:13`     |
|  0.1% |       1 | `OpenSSL::Cipher#random_iv`          | `rubylib:3.4.11:openssl/cipher.rb:55`    |
|  0.1% |       1 | `OpenSSL::HMAC.digest`               | `rubylib:3.4.11:openssl/hmac.rb:35`      |
|  0.1% |       1 | `Dir.glob`                           | `<internal:dir>:410`                     |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `Kernel#load` (`<unknown>`)

|      % | Samples | Caller            | Location |
| -----: | ------: | ----------------- | -------- |
| 100.0% |   1,192 | `block in <main>` | `-e:5`   |

##### `block in <main>` (`-e:5`)

|      % | Samples | Caller            | Location                               |
| -----: | ------: | ----------------- | -------------------------------------- |
| 100.0% |   1,192 | `Vernier.profile` | `gem:vernier-1.12.0:lib/vernier.rb:24` |

##### `Vernier.profile` (`gem:vernier-1.12.0:lib/vernier.rb:24`)

|      % | Samples | Caller   | Location |
| -----: | ------: | -------- | -------- |
| 100.0% |   1,192 | `<main>` | `-e`     |

##### `<top (required)>` (`profile.rb`)

|      % | Samples | Caller        | Location    |
| -----: | ------: | ------------- | ----------- |
| 100.0% |   1,189 | `Kernel#load` | `<unknown>` |

##### `ActionDispatch::SSL#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/ssl.rb:88`)

|      % | Samples | Caller                           | Location                                                               |
| -----: | ------: | -------------------------------- | ---------------------------------------------------------------------- |
| 100.0% |   1,179 | `ActionDispatch::AssumeSSL#call` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/assume_ssl.rb:18` |
|   0.4% |       5 | `Kernel#tap`                     | `<internal:kernel>:89`                                                 |

##### `ActionDispatch::AssumeSSL#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/assume_ssl.rb:18`)

|      % | Samples | Caller               | Location                                     |
| -----: | ------: | -------------------- | -------------------------------------------- |
| 100.0% |   1,179 | `Rails::Engine#call` | `gem:railties-8.1.4:lib/rails/engine.rb:532` |

##### `Rails::Engine#call` (`gem:railties-8.1.4:lib/rails/engine.rb:532`)

|      % | Samples | Caller             | Location     |
| -----: | ------: | ------------------ | ------------ |
| 100.0% |   1,179 | `<top (required)>` | `profile.rb` |

##### `ActionDispatch::Static#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/static.rb:26`)

|      % | Samples | Caller                | Location                                  |
| -----: | ------: | --------------------- | ----------------------------------------- |
| 100.0% |   1,174 | `Rack::Sendfile#call` | `gem:rack-3.2.9:lib/rack/sendfile.rb:130` |

##### `Rack::Sendfile#call` (`gem:rack-3.2.9:lib/rack/sendfile.rb:130`)

|      % | Samples | Caller                     | Location                                                        |
| -----: | ------: | -------------------------- | --------------------------------------------------------------- |
| 100.0% |   1,174 | `ActionDispatch::SSL#call` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/ssl.rb:88` |

##### `ActionDispatch::Executor#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/executor.rb:13`)

|     % | Samples | Caller                        | Location                                                           |
| ----: | ------: | ----------------------------- | ------------------------------------------------------------------ |
| 99.7% |   1,152 | `ActionDispatch::Static#call` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/static.rb:26` |
|  0.3% |       4 | `Rack::BodyProxy#close`       | `gem:rack-3.2.9:lib/rack/body_proxy.rb:28`                         |

##### `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`)

|      % | Samples | Caller                          | Location                                                             |
| -----: | ------: | ------------------------------- | -------------------------------------------------------------------- |
| 100.0% |   1,146 | `ActionDispatch::Executor#call` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/executor.rb:13` |

##### `Rails::Rack::Logger#call_app` (`gem:railties-8.1.4:lib/rails/rack/logger.rb:33`)

|     % | Samples | Caller                     | Location                                         |
| ----: | ------: | -------------------------- | ------------------------------------------------ |
| 99.6% |   1,140 | `Rails::Rack::Logger#call` | `gem:railties-8.1.4:lib/rails/rack/logger.rb:20` |
|  0.4% |       5 | `Rack::BodyProxy#close`    | `gem:rack-3.2.9:lib/rack/body_proxy.rb:28`       |

##### `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/request_id.rb:31`)

|      % | Samples | Caller                      | Location                                        |
| -----: | ------: | --------------------------- | ----------------------------------------------- |
| 100.0% |   1,144 | `Rack::MethodOverride#call` | `gem:rack-3.2.9:lib/rack/method_override.rb:19` |

##### `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`)

|      % | Samples | Caller               | Location                                |
| -----: | ------: | -------------------- | --------------------------------------- |
| 100.0% |   1,144 | `Rack::Runtime#call` | `gem:rack-3.2.9:lib/rack/runtime.rb:22` |

##### `Rails::Rack::Logger#call` (`gem:railties-8.1.4:lib/rails/rack/logger.rb:20`)

|      % | Samples | Caller                             | Location                                                  |
| -----: | ------: | ---------------------------------- | --------------------------------------------------------- |
| 100.0% |   1,143 | `Rails::Rack::SilenceRequest#call` | `gem:railties-8.1.4:lib/rails/rack/silence_request.rb:27` |

##### `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.4:lib/rails/rack/silence_request.rb:27`)

|      % | Samples | Caller                          | Location                                                              |
| -----: | ------: | ------------------------------- | --------------------------------------------------------------------- |
| 100.0% |   1,143 | `ActionDispatch::RemoteIp#call` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/remote_ip.rb:95` |

##### `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/remote_ip.rb:95`)

|      % | Samples | Caller                           | Location                                                               |
| -----: | ------: | -------------------------------- | ---------------------------------------------------------------------- |
| 100.0% |   1,143 | `ActionDispatch::RequestId#call` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/request_id.rb:31` |

##### `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`)

|     % | Samples | Caller                                         | Location                                                              |
| ----: | ------: | ---------------------------------------------- | --------------------------------------------------------------------- |
| 99.6% |   1,134 | `ActionDispatch::Callbacks#call`               | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28` |
| 87.9% |   1,000 | `AbstractController::Callbacks#process_action` | `gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`       |
|  0.3% |       3 | `ActiveSupport::ExecutionWrapper#complete`     | `gem:activesupport-8.1.4:lib/active_support/execution_wrapper.rb:141` |
|  0.1% |       1 | `ActiveSupport::ExecutionWrapper#run`          | `gem:activesupport-8.1.4:lib/active_support/execution_wrapper.rb:127` |

##### `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`)

|      % | Samples | Caller                                   | Location                                                                     |
| -----: | ------: | ---------------------------------------- | ---------------------------------------------------------------------------- |
| 100.0% |   1,135 | `ActionDispatch::DebugExceptions#call`   | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/debug_exceptions.rb:30` |
|  99.8% |   1,133 | `ActiveSupport::Callbacks#run_callbacks` | `gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`                 |

##### `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/debug_exceptions.rb:30`)

|      % | Samples | Caller                                | Location                                                                    |
| -----: | ------: | ------------------------------------- | --------------------------------------------------------------------------- |
| 100.0% |   1,135 | `ActionDispatch::ShowExceptions#call` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/show_exceptions.rb:31` |

##### `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/show_exceptions.rb:31`)

|      % | Samples | Caller                         | Location                                         |
| -----: | ------: | ------------------------------ | ------------------------------------------------ |
| 100.0% |   1,135 | `Rails::Rack::Logger#call_app` | `gem:railties-8.1.4:lib/rails/rack/logger.rb:33` |

##### `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:706`)

|      % | Samples | Caller                           | Location                                                              |
| -----: | ------: | -------------------------------- | --------------------------------------------------------------------- |
| 100.0% |   1,133 | `ActionDispatch::Callbacks#call` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28` |

##### `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`)

|      % | Samples | Caller                                    | Location                                                     |
| -----: | ------: | ----------------------------------------- | ------------------------------------------------------------ |
| 100.0% |   1,121 | `Rack::Session::Abstract::Persisted#call` | `gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:267` |

##### `Array#each` (`<internal:array>:219`)

|     % | Samples | Caller                                                                                     | Location                                                                 |
| ----: | ------: | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| 95.6% |   1,045 | `ActionDispatch::Journey::Router#recognize`                                                | `gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:43`          |
| 80.4% |     879 | `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` | `app/views/statuses/index.html.erb`                                      |
|  8.4% |      92 | `Rails::HTML::PermitScrubber#scrub_attributes`                                             | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112`         |
|  5.6% |      61 | `Nokogiri::XML::Document#decorate`                                                         | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410` |
|  3.6% |      39 | `I18n::Backend::Fallbacks#translate`                                                       | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`                       |

##### `Kernel#public_send` (`<unknown>`)

|      % | Samples | Caller                                                            | Location                                                            |
| -----: | ------: | ----------------------------------------------------------------- | ------------------------------------------------------------------- |
| 100.0% |     931 | `ActionView::Base#_run`                                           | `gem:actionview-8.1.4:lib/action_view/base.rb:264`                  |
|  18.7% |     174 | `ActionView::Helpers::NumberHelper#delegate_number_helper_method` | `gem:actionview-8.1.4:lib/action_view/helpers/number_helper.rb:130` |

##### `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`)

|      % | Samples | Caller               | Location               |
| -----: | ------: | -------------------- | ---------------------- |
| 100.0% |     884 | `Kernel#public_send` | `<unknown>`            |
|  99.3% |     878 | `Array#each`         | `<internal:array>:219` |

##### `Integer#upto` (`<unknown>`)

|      % | Samples | Caller                        | Location                                                                 |
| -----: | ------: | ----------------------------- | ------------------------------------------------------------------------ |
| 100.0% |     317 | `Nokogiri::XML::NodeSet#each` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233` |

##### `Hash#each` (`<unknown>`)

|     % | Samples | Caller                                            | Location                                                                 |
| ----: | ------: | ------------------------------------------------- | ------------------------------------------------------------------------ |
| 90.7% |     107 | `Nokogiri::XML::Document#decorate`                | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410` |
|  5.9% |       7 | `ActionDispatch::Cookies::CookieJar#write`        | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:429`     |
|  1.7% |       2 | `ActiveSupport::Notifications::Fanout#groups_for` | `gem:activesupport-8.1.4:lib/active_support/notifications/fanout.rb:196` |
|  0.8% |       1 | `ActiveSupport::ParameterFilter#call`             | `gem:activesupport-8.1.4:lib/active_support/parameter_filter.rb:125`     |
|  0.8% |       1 | `Rack::Response#initialize`                       | `gem:rack-3.2.9:lib/rack/response.rb:54`                                 |

##### `Enumerable#map` (`<unknown>`)

|      % | Samples | Caller                           | Location                                                                 |
| -----: | ------: | -------------------------------- | ------------------------------------------------------------------------ |
| 100.0% |     107 | `Nokogiri::XML::NodeSet#to_html` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343` |
|  81.3% |      87 | `Nokogiri::XML::NodeSet#each`    | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233` |

##### `Kernel#catch` (`<unknown>`)

|     % | Samples | Caller                                                            | Location                                                      |
| ----: | ------: | ----------------------------------------------------------------- | ------------------------------------------------------------- |
| 95.9% |      71 | `I18n::Base#translate_key`                                        | `gem:i18n-1.15.2:lib/i18n.rb:422`                             |
| 50.0% |      37 | `I18n::Backend::Fallbacks#translate`                              | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`            |
|  4.1% |       3 | `ActiveSupport::Callbacks::CallbackChain::DefaultTerminator#call` | `gem:activesupport-8.1.4:lib/active_support/callbacks.rb:666` |
|  1.4% |       1 | `I18n::Backend::Fallbacks#resolve_entry`                          | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:75`            |

##### `Nokogiri::XML::Node#children` (`<unknown>`)

|     % | Samples | Caller                                              | Location                                                                          |
| ----: | ------: | --------------------------------------------------- | --------------------------------------------------------------------------------- |
| 55.1% |      38 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`                                    |
| 24.6% |      17 | `Loofah::ScrubBehavior::Node#scrub!`                | `gem:loofah-2.25.3:lib/loofah/concerns.rb:32`                                     |
| 20.3% |      14 | `Nokogiri::XML::DocumentFragment#to_html`           | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:138` |

##### `Module#extend_object` (`<unknown>`)

|      % | Samples | Caller          | Location    |
| -----: | ------: | --------------- | ----------- |
| 100.0% |      59 | `Kernel#extend` | `<unknown>` |

##### `Kernel#extend` (`<unknown>`)

|      % | Samples | Caller                             | Location                                                                 |
| -----: | ------: | ---------------------------------- | ------------------------------------------------------------------------ |
| 100.0% |      59 | `Nokogiri::XML::Document#decorate` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410` |

##### `Class#new` (`<unknown>`)

|     % | Samples | Caller                                                 | Location                                                                           |
| ----: | ------: | ------------------------------------------------------ | ---------------------------------------------------------------------------------- |
| 24.1% |      13 | `ActiveSupport::NumberHelper::NumberConverter.convert` | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:123` |
| 22.2% |      12 | `ActionDispatch::Cookies::ChainedCookieJars#encrypted` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:274`               |
|  7.4% |       4 | `Rails::HTML::Concern::Scrubber::SafeList#scrub`       | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160`                   |
|  5.6% |       3 | `ActionView::Rendering#view_context`                   | `gem:actionview-8.1.4:lib/action_view/rendering.rb:109`                            |
|  5.6% |       3 | `ActionDispatch::Response.create`                      | `gem:actionpack-8.1.4:lib/action_dispatch/http/response.rb:186`                    |

##### `Nokogiri::HTML4::Document.new` (`<unknown>`)

|      % | Samples | Caller                                             | Location                                       |
| -----: | ------: | -------------------------------------------------- | ---------------------------------------------- |
| 100.0% |      52 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse` | `gem:loofah-2.25.3:lib/loofah/concerns.rb:171` |

##### `#<Class:0x0000ffff919ee6c0>#_app_views_layouts_application_html_erb___247494216684579906_3968` (`app/views/layouts/application.html.erb`)

|      % | Samples | Caller               | Location    |
| -----: | ------: | -------------------- | ----------- |
| 100.0% |      47 | `Kernel#public_send` | `<unknown>` |

##### `Nokogiri::Gumbo.fragment` (`<unknown>`)

|      % | Samples | Caller                                         | Location                                                                            |
| -----: | ------: | ---------------------------------------------- | ----------------------------------------------------------------------------------- |
| 100.0% |      44 | `Nokogiri::HTML5::DocumentFragment#initialize` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/document_fragment.rb:146` |

##### `Nokogiri::XML::Node#html_standard_serialize` (`<unknown>`)

|      % | Samples | Caller                           | Location                                                              |
| -----: | ------: | -------------------------------- | --------------------------------------------------------------------- |
| 100.0% |      34 | `Nokogiri::HTML5::Node#write_to` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:39` |

##### `Nokogiri::XML::Node#attribute_nodes` (`<unknown>`)

|     % | Samples | Caller                                                   | Location                                                             |
| ----: | ------: | -------------------------------------------------------- | -------------------------------------------------------------------- |
| 72.7% |      24 | `Rails::HTML::PermitScrubber#scrub_attributes`           | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112`     |
| 18.2% |       6 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:299`                    |
|  9.1% |       3 | `Nokogiri::XML::Node#attributes`                         | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:737` |

##### `Digest::Base#<<` (`<unknown>`)

|      % | Samples | Caller                   | Location                             |
| -----: | ------: | ------------------------ | ------------------------------------ |
| 100.0% |      30 | `Rack::ETag#digest_body` | `gem:rack-3.2.9:lib/rack/etag.rb:61` |

##### `Hash#fetch` (`<unknown>`)

|     % | Samples | Caller                                                           | Location                                                                                                    |
| ----: | ------: | ---------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 85.2% |      23 | `Rack::Request::Env#fetch_header`                                | `gem:rack-3.2.9:lib/rack/request.rb:111`                                                                    |
| 66.7% |      18 | `ActionController::RequestForgeryProtection#real_csrf_token`     | `gem:actionpack-8.1.4:lib/action_controller/metal/request_forgery_protection.rb:575`                        |
| 59.3% |      16 | `ActionDispatch::Request::Session::Options#id`                   | `gem:actionpack-8.1.4:lib/action_dispatch/request/session.rb:65`                                            |
|  3.7% |       1 | `Concurrent::Collection::NonConcurrentMapBackend#get_or_default` | `gem:concurrent-ruby-1.3.8:lib/concurrent-ruby/concurrent/collection/map/non_concurrent_map_backend.rb:110` |

##### `Nokogiri::XML::DocumentFragment.native_new` (`<unknown>`)

|      % | Samples | Caller                                | Location                                                                         |
| -----: | ------: | ------------------------------------- | -------------------------------------------------------------------------------- |
| 100.0% |      23 | `Nokogiri::XML::DocumentFragment.new` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:42` |

##### `BasicObject#instance_exec` (`<unknown>`)

|      % | Samples | Caller                                                              | Location                                                      |
| -----: | ------: | ------------------------------------------------------------------- | ------------------------------------------------------------- |
| 100.0% |      18 | `ActiveSupport::Callbacks::CallTemplate::InstanceExec0#make_lambda` | `gem:activesupport-8.1.4:lib/active_support/callbacks.rb:405` |

##### `String.new` (`<unknown>`)

|     % | Samples | Caller                          | Location                                                                          |
| ----: | ------: | ------------------------------- | --------------------------------------------------------------------------------- |
| 83.3% |      15 | `String#html_safe`              | `gem:activesupport-8.1.4:lib/active_support/core_ext/string/output_safety.rb:241` |
| 16.7% |       3 | `Nokogiri::XML::Node#serialize` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:1417`             |

##### `Hash#merge` (`<unknown>`)

|     % | Samples | Caller                                                                                        | Location                                                                           |
| ----: | ------: | --------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 50.0% |       9 | `I18n::Backend::Fallbacks#translate`                                                          | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`                                 |
| 22.2% |       4 | `ActiveSupport::NumberHelper::NumberConverter#options`                                        | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:144` |
| 16.7% |       3 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#call` | `gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:212`                |
| 11.1% |       2 | `ActionDispatch::Journey::Router#recognize`                                                   | `gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:43`                    |

##### `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`)

|      % | Samples | Caller           | Location                                                |
| -----: | ------: | ---------------- | ------------------------------------------------------- |
| 100.0% |      14 | `Kernel#require` | `gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23` |

##### `Array#map` (`<internal:array>:237`)

|     % | Samples | Caller                                                    | Location                                                               |
| ----: | ------: | --------------------------------------------------------- | ---------------------------------------------------------------------- |
| 60.0% |       6 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `gem:actionview-8.1.4:lib/action_view/helpers/asset_tag_helper.rb:207` |
| 10.0% |       1 | `Rails::Rack::Logger#compute_tags`                        | `gem:railties-8.1.4:lib/rails/rack/logger.rb:64`                       |
| 10.0% |       1 | `Rack::Utils.set_cookie_header`                           | `gem:rack-3.2.9:lib/rack/utils.rb:376`                                 |
| 10.0% |       1 | `ActionDispatch::SSL#flag_cookies_as_secure!`             | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/ssl.rb:129`       |
| 10.0% |       1 | `ActiveSupport::BroadcastLogger#dispatch`                 | `gem:activesupport-8.1.4:lib/active_support/broadcast_logger.rb:202`   |

##### `MonitorMixin#mon_synchronize` (`rubylib:3.4.11:monitor.rb:200`)

|     % | Samples | Caller                             | Location                                                        |
| ----: | ------: | ---------------------------------- | --------------------------------------------------------------- |
| 57.1% |       4 | `ActionDispatch::Response#body=`   | `gem:actionpack-8.1.4:lib/action_dispatch/http/response.rb:385` |
| 42.9% |       3 | `ActionDispatch::Response#commit!` | `gem:actionpack-8.1.4:lib/action_dispatch/http/response.rb:234` |

##### `Kernel#tap` (`<internal:kernel>:89`)

|     % | Samples | Caller                                 | Location                                                             |
| ----: | ------: | -------------------------------------- | -------------------------------------------------------------------- |
| 83.3% |       5 | `ActionDispatch::SSL#call`             | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/ssl.rb:88`      |
| 16.7% |       1 | `ActiveSupport::ExecutionWrapper.run!` | `gem:activesupport-8.1.4:lib/active_support/execution_wrapper.rb:66` |

##### `Set#include?` (`rubylib:3.4.11:set.rb:396`)

|     % | Samples | Caller                                       | Location                                                      |
| ----: | ------: | -------------------------------------------- | ------------------------------------------------------------- |
| 40.0% |       2 | `I18n::Base#locale_available?`               | `gem:i18n-1.15.2:lib/i18n.rb:405`                             |
| 20.0% |       1 | `ActiveSupport::Delegation.generate`         | `gem:activesupport-8.1.4:lib/active_support/delegation.rb:21` |
| 20.0% |       1 | `Loofah::HTML5::Scrub.scrub_attribute_value` | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:110`             |
| 20.0% |       1 | `Loofah::HTML5::Scrub.allowed_uri?`          | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:230`             |

##### `Array#select` (`<internal:array>:262`)

|      % | Samples | Caller                                          | Location                                                             |
| -----: | ------: | ----------------------------------------------- | -------------------------------------------------------------------- |
| 100.0% |       2 | `ActiveSupport::BroadcastLogger#method_missing` | `gem:activesupport-8.1.4:lib/active_support/broadcast_logger.rb:222` |

##### `block (3 levels) in <class:Digest>` (`rubylib:3.4.11:openssl/digest.rb:31`)

|      % | Samples | Caller      | Location    |
| -----: | ------: | ----------- | ----------- |
| 100.0% |       2 | `Class#new` | `<unknown>` |

##### `Gem::Version#<=>` (`rubylib:3.4.11:rubygems/version.rb:360`)

|      % | Samples | Caller         | Location    |
| -----: | ------: | -------------- | ----------- |
| 100.0% |       2 | `Comparable#<` | `<unknown>` |

##### `StatusesController#index` (`app/controllers/statuses_controller.rb:4`)

|      % | Samples | Caller                                              | Location                                                                      |
| -----: | ------: | --------------------------------------------------- | ----------------------------------------------------------------------------- |
| 100.0% |       1 | `ActionController::BasicImplicitRender#send_action` | `gem:actionpack-8.1.4:lib/action_controller/metal/basic_implicit_render.rb:7` |

##### `Random::Formatter#random_bytes` (`rubylib:3.4.11:random/formatter.rb:72`)

|      % | Samples | Caller                  | Location                                |
| -----: | ------: | ----------------------- | --------------------------------------- |
| 100.0% |       1 | `Random::Formatter#hex` | `rubylib:3.4.11:random/formatter.rb:93` |

##### `Random::Formatter#hex` (`rubylib:3.4.11:random/formatter.rb:93`)

|      % | Samples | Caller                                                 | Location                                                                       |
| -----: | ------: | ------------------------------------------------------ | ------------------------------------------------------------------------------ |
| 100.0% |       1 | `ActiveSupport::Notifications::Instrumenter#unique_id` | `gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:101` |

##### `Integer#times` (`<internal:numeric>:250`)

|      % | Samples | Caller                                                          | Location                                                                                       |
| -----: | ------: | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_to_delimited_converter.rb:15` |

##### `Integer#to_i` (`<internal:numeric>:267`)

|      % | Samples | Caller                           | Location                                                              |
| -----: | ------: | -------------------------------- | --------------------------------------------------------------------- |
| 100.0% |       1 | `Nokogiri::HTML5::Node#write_to` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:39` |

##### `OpenSSL::PKCS5.pbkdf2_hmac` (`rubylib:3.4.11:openssl/pkcs5.rb:13`)

|      % | Samples | Caller                                     | Location                                                         |
| -----: | ------: | ------------------------------------------ | ---------------------------------------------------------------- |
| 100.0% |       1 | `ActiveSupport::KeyGenerator#generate_key` | `gem:activesupport-8.1.4:lib/active_support/key_generator.rb:41` |

##### `OpenSSL::Cipher#random_iv` (`rubylib:3.4.11:openssl/cipher.rb:55`)

|      % | Samples | Caller                                    | Location                                                              |
| -----: | ------: | ----------------------------------------- | --------------------------------------------------------------------- |
| 100.0% |       1 | `ActiveSupport::MessageEncryptor#encrypt` | `gem:activesupport-8.1.4:lib/active_support/message_encryptor.rb:277` |

##### `OpenSSL::HMAC.digest` (`rubylib:3.4.11:openssl/hmac.rb:35`)

|      % | Samples | Caller                                                       | Location                                                                             |
| -----: | ------: | ------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| 100.0% |       1 | `ActionController::RequestForgeryProtection#csrf_token_hmac` | `gem:actionpack-8.1.4:lib/action_controller/metal/request_forgery_protection.rb:594` |

##### `Dir.glob` (`<internal:dir>:410`)

|      % | Samples | Caller                                         | Location                                                        |
| -----: | ------: | ---------------------------------------------- | --------------------------------------------------------------- |
| 100.0% |       1 | `ActionView::FileSystemResolver#template_glob` | `gem:actionview-8.1.4:lib/action_view/template/resolver.rb:195` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `Kernel#load` (`<unknown>`)

|     % | Samples | Callee             | Location     |
| ----: | ------: | ------------------ | ------------ |
| 99.7% |   1,189 | `<top (required)>` | `profile.rb` |

##### `block in <main>` (`-e:5`)

|      % | Samples | Callee        | Location    |
| -----: | ------: | ------------- | ----------- |
| 100.0% |   1,192 | `Kernel#load` | `<unknown>` |

##### `Vernier.profile` (`gem:vernier-1.12.0:lib/vernier.rb:24`)

|      % | Samples | Callee            | Location |
| -----: | ------: | ----------------- | -------- |
| 100.0% |   1,192 | `block in <main>` | `-e:5`   |

##### `<main>` (`-e`)

|      % | Samples | Callee            | Location                               |
| -----: | ------: | ----------------- | -------------------------------------- |
| 100.0% |   1,192 | `Vernier.profile` | `gem:vernier-1.12.0:lib/vernier.rb:24` |

##### `<top (required)>` (`profile.rb`)

|     % | Samples | Callee                  | Location                                     |
| ----: | ------: | ----------------------- | -------------------------------------------- |
| 99.2% |   1,179 | `Rails::Engine#call`    | `gem:railties-8.1.4:lib/rails/engine.rb:532` |
|  0.8% |       9 | `Rack::BodyProxy#close` | `gem:rack-3.2.9:lib/rack/body_proxy.rb:28`   |
|  0.1% |       1 | `Comparable#<`          | `<unknown>`                                  |

##### `ActionDispatch::SSL#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/ssl.rb:88`)

|     % | Samples | Callee                                        | Location                                                         |
| ----: | ------: | --------------------------------------------- | ---------------------------------------------------------------- |
| 99.6% |   1,174 | `Rack::Sendfile#call`                         | `gem:rack-3.2.9:lib/rack/sendfile.rb:130`                        |
|  0.4% |       5 | `Kernel#tap`                                  | `<internal:kernel>:89`                                           |
|  0.3% |       4 | `ActionDispatch::SSL#flag_cookies_as_secure!` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/ssl.rb:129` |

##### `ActionDispatch::AssumeSSL#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/assume_ssl.rb:18`)

|      % | Samples | Callee                     | Location                                                        |
| -----: | ------: | -------------------------- | --------------------------------------------------------------- |
| 100.0% |   1,179 | `ActionDispatch::SSL#call` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/ssl.rb:88` |

##### `Rails::Engine#call` (`gem:railties-8.1.4:lib/rails/engine.rb:532`)

|      % | Samples | Callee                           | Location                                                               |
| -----: | ------: | -------------------------------- | ---------------------------------------------------------------------- |
| 100.0% |   1,179 | `ActionDispatch::AssumeSSL#call` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/assume_ssl.rb:18` |

##### `ActionDispatch::Static#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/static.rb:26`)

|     % | Samples | Callee                                | Location                                                             |
| ----: | ------: | ------------------------------------- | -------------------------------------------------------------------- |
| 98.1% |   1,152 | `ActionDispatch::Executor#call`       | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/executor.rb:13` |
|  1.9% |      22 | `ActionDispatch::FileHandler#attempt` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/static.rb:69`   |

##### `Rack::Sendfile#call` (`gem:rack-3.2.9:lib/rack/sendfile.rb:130`)

|      % | Samples | Callee                        | Location                                                           |
| -----: | ------: | ----------------------------- | ------------------------------------------------------------------ |
| 100.0% |   1,174 | `ActionDispatch::Static#call` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/static.rb:26` |

##### `ActionDispatch::Executor#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/executor.rb:13`)

|     % | Samples | Callee                                      | Location                                                              |
| ----: | ------: | ------------------------------------------- | --------------------------------------------------------------------- |
| 99.1% |   1,146 | `Rack::Runtime#call`                        | `gem:rack-3.2.9:lib/rack/runtime.rb:22`                               |
|  0.3% |       4 | `ActiveSupport::ExecutionWrapper#complete!` | `gem:activesupport-8.1.4:lib/active_support/execution_wrapper.rb:135` |
|  0.3% |       3 | `ActiveSupport::ExecutionWrapper.run!`      | `gem:activesupport-8.1.4:lib/active_support/execution_wrapper.rb:66`  |

##### `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`)

|     % | Samples | Callee                      | Location                                        |
| ----: | ------: | --------------------------- | ----------------------------------------------- |
| 99.8% |   1,144 | `Rack::MethodOverride#call` | `gem:rack-3.2.9:lib/rack/method_override.rb:19` |
|  0.1% |       1 | `String#%`                  | `<unknown>`                                     |
|  0.1% |       1 | `Rack::Headers#has_key?`    | `gem:rack-3.2.9:lib/rack/headers.rb:144`        |

##### `Rails::Rack::Logger#call_app` (`gem:railties-8.1.4:lib/rails/rack/logger.rb:33`)

|     % | Samples | Callee                                               | Location                                                                    |
| ----: | ------: | ---------------------------------------------------- | --------------------------------------------------------------------------- |
| 99.1% |   1,135 | `ActionDispatch::ShowExceptions#call`                | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/show_exceptions.rb:31` |
|  0.4% |       5 | `Rails::Rack::Logger#finish_request_instrumentation` | `gem:railties-8.1.4:lib/rails/rack/logger.rb:81`                            |
|  0.2% |       2 | `ActiveSupport::Notifications.instrumenter`          | `gem:activesupport-8.1.4:lib/active_support/notifications.rb:269`           |
|  0.1% |       1 | `ActiveSupport::BroadcastLogger#info`                | `gem:activesupport-8.1.4:lib/active_support/broadcast_logger.rb:128`        |

##### `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/request_id.rb:31`)

|     % | Samples | Callee                          | Location                                                              |
| ----: | ------: | ------------------------------- | --------------------------------------------------------------------- |
| 99.9% |   1,143 | `ActionDispatch::RemoteIp#call` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/remote_ip.rb:95` |

##### `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`)

|      % | Samples | Callee                           | Location                                                               |
| -----: | ------: | -------------------------------- | ---------------------------------------------------------------------- |
| 100.0% |   1,144 | `ActionDispatch::RequestId#call` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/request_id.rb:31` |

##### `Rails::Rack::Logger#call` (`gem:railties-8.1.4:lib/rails/rack/logger.rb:20`)

|     % | Samples | Callee                                          | Location                                                             |
| ----: | ------: | ----------------------------------------------- | -------------------------------------------------------------------- |
| 99.7% |   1,140 | `Rails::Rack::Logger#call_app`                  | `gem:railties-8.1.4:lib/rails/rack/logger.rb:33`                     |
|  0.1% |       1 | `ActiveSupport::BroadcastLogger#method_missing` | `gem:activesupport-8.1.4:lib/active_support/broadcast_logger.rb:222` |
|  0.1% |       1 | `Rails::Rack::Logger#compute_tags`              | `gem:railties-8.1.4:lib/rails/rack/logger.rb:64`                     |
|  0.1% |       1 | `Kernel#respond_to?`                            | `<unknown>`                                                          |

##### `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.4:lib/rails/rack/silence_request.rb:27`)

|      % | Samples | Callee                     | Location                                         |
| -----: | ------: | -------------------------- | ------------------------------------------------ |
| 100.0% |   1,143 | `Rails::Rack::Logger#call` | `gem:railties-8.1.4:lib/rails/rack/logger.rb:20` |

##### `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/remote_ip.rb:95`)

|      % | Samples | Callee                             | Location                                                  |
| -----: | ------: | ---------------------------------- | --------------------------------------------------------- |
| 100.0% |   1,143 | `Rails::Rack::SilenceRequest#call` | `gem:railties-8.1.4:lib/rails/rack/silence_request.rb:27` |

##### `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`)

|     % | Samples | Callee                                                     | Location                                                              |
| ----: | ------: | ---------------------------------------------------------- | --------------------------------------------------------------------- |
| 99.6% |   1,133 | `ActionDispatch::Callbacks#call`                           | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28` |
| 86.1% |     980 | `AbstractController::Callbacks#process_action`             | `gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`       |
|  1.8% |      21 | `ActiveSupport::Callbacks::CallbackSequence#invoke_before` | `gem:activesupport-8.1.4:lib/active_support/callbacks.rb:559`         |
|  0.1% |       1 | `ActionController::Base#__callbacks`                       | `gem:activesupport-8.1.4:lib/active_support/callbacks.rb:70`          |
|  0.1% |       1 | `ActiveSupport::Callbacks::CallbackSequence#invoke_after`  | `gem:activesupport-8.1.4:lib/active_support/callbacks.rb:563`         |

##### `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`)

|     % | Samples | Callee                                   | Location                                                             |
| ----: | ------: | ---------------------------------------- | -------------------------------------------------------------------- |
| 99.9% |   1,134 | `ActiveSupport::Callbacks#run_callbacks` | `gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`         |
| 99.8% |   1,133 | `ActionDispatch::Cookies#call`           | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:706` |

##### `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/debug_exceptions.rb:30`)

|      % | Samples | Callee                           | Location                                                              |
| -----: | ------: | -------------------------------- | --------------------------------------------------------------------- |
| 100.0% |   1,135 | `ActionDispatch::Callbacks#call` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28` |

##### `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/show_exceptions.rb:31`)

|      % | Samples | Callee                                 | Location                                                                     |
| -----: | ------: | -------------------------------------- | ---------------------------------------------------------------------------- |
| 100.0% |   1,135 | `ActionDispatch::DebugExceptions#call` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/debug_exceptions.rb:30` |

##### `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:706`)

|     % | Samples | Callee                                                  | Location                                                             |
| ----: | ------: | ------------------------------------------------------- | -------------------------------------------------------------------- |
| 98.9% |   1,121 | `Rack::Session::Abstract::Persisted#call`               | `gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:267`         |
|  0.6% |       7 | `ActionDispatch::Cookies::CookieJar#write`              | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:429` |
|  0.2% |       2 | `ActionDispatch::RequestCookieMethods#have_cookie_jar?` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:26`  |
|  0.1% |       1 | `ActionDispatch::Cookies::CookieJar#committed?`         | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:332` |
|  0.1% |       1 | `Rack::Response.[]`                                     | `gem:rack-3.2.9:lib/rack/response.rb:24`                             |

##### `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`)

|     % | Samples | Callee                                                   | Location                                                                           |
| ----: | ------: | -------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 97.1% |   1,089 | `ActionDispatch::ContentSecurityPolicy::Middleware#call` | `gem:actionpack-8.1.4:lib/action_dispatch/http/content_security_policy.rb:37`      |
|  2.6% |      29 | `ActionDispatch::Session::SessionObject#commit_session`  | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/session/abstract_store.rb:72` |
|  0.3% |       3 | `ActionDispatch::Session::SessionObject#prepare_session` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/session/abstract_store.rb:77` |

##### `Array#each` (`<internal:array>:219`)

|     % | Samples | Callee                                                                                     | Location                                                                 |
| ----: | ------: | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| 95.6% |   1,045 | `ActionDispatch::Journey::Router#recognize`                                                | `gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:43`          |
| 80.3% |     878 | `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` | `app/views/statuses/index.html.erb`                                      |
|  8.3% |      91 | `Rails::HTML::PermitScrubber#scrub_attributes`                                             | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112`         |
|  5.5% |      60 | `Nokogiri::XML::Document#decorate`                                                         | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410` |
|  3.5% |      38 | `I18n::Backend::Fallbacks#translate`                                                       | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`                       |

##### `Kernel#public_send` (`<unknown>`)

|     % | Samples | Callee                                                                                          | Location                                                          |
| ----: | ------: | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| 95.0% |     884 | `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144`      | `app/views/statuses/index.html.erb`                               |
| 18.3% |     170 | `ActiveSupport::NumberHelper#number_to_delimited`                                               | `gem:activesupport-8.1.4:lib/active_support/number_helper.rb:264` |
|  5.0% |      47 | `#<Class:0x0000ffff919ee6c0>#_app_views_layouts_application_html_erb___247494216684579906_3968` | `app/views/layouts/application.html.erb`                          |

##### `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`)

|     % | Samples | Callee                                                    | Location                                                              |
| ----: | ------: | --------------------------------------------------------- | --------------------------------------------------------------------- |
| 99.4% |     879 | `Array#each`                                              | `<internal:array>:219`                                                |
| 63.9% |     565 | `ActionView::Helpers::SanitizeHelper#sanitize`            | `gem:actionview-8.1.4:lib/action_view/helpers/sanitize_helper.rb:117` |
| 21.6% |     191 | `ActionView::Helpers::NumberHelper#number_with_delimiter` | `gem:actionview-8.1.4:lib/action_view/helpers/number_helper.rb:83`    |
|  5.3% |      47 | `#define_url_helper`                                      | `gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:334`   |
|  3.5% |      31 | `ActionView::Helpers::UrlHelper#link_to`                  | `gem:actionview-8.1.4:lib/action_view/helpers/url_helper.rb:198`      |

##### `Integer#upto` (`<unknown>`)

|      % | Samples | Callee                        | Location                                                                 |
| -----: | ------: | ----------------------------- | ------------------------------------------------------------------------ |
| 100.0% |     317 | `Nokogiri::XML::NodeSet#each` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233` |

##### `Hash#each` (`<unknown>`)

|     % | Samples | Callee                                            | Location                                                                 |
| ----: | ------: | ------------------------------------------------- | ------------------------------------------------------------------------ |
| 87.3% |     103 | `Nokogiri::XML::Document#decorate`                | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410` |
|  5.9% |       7 | `ActionDispatch::Cookies::CookieJar#write`        | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:429`     |
|  1.7% |       2 | `ActiveSupport::Notifications::Fanout#groups_for` | `gem:activesupport-8.1.4:lib/active_support/notifications/fanout.rb:196` |
|  0.8% |       1 | `ActiveSupport::ParameterFilter#call`             | `gem:activesupport-8.1.4:lib/active_support/parameter_filter.rb:125`     |
|  0.8% |       1 | `Rack::Response#initialize`                       | `gem:rack-3.2.9:lib/rack/response.rb:54`                                 |

##### `Enumerable#map` (`<unknown>`)

|     % | Samples | Callee                           | Location                                                                 |
| ----: | ------: | -------------------------------- | ------------------------------------------------------------------------ |
| 87.9% |      94 | `Nokogiri::XML::NodeSet#each`    | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233` |
| 79.4% |      85 | `Nokogiri::XML::NodeSet#to_html` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343` |

##### `Kernel#catch` (`<unknown>`)

|     % | Samples | Callee                                                            | Location                                                      |
| ----: | ------: | ----------------------------------------------------------------- | ------------------------------------------------------------- |
| 93.2% |      69 | `I18n::Base#translate_key`                                        | `gem:i18n-1.15.2:lib/i18n.rb:422`                             |
| 50.0% |      37 | `I18n::Backend::Fallbacks#translate`                              | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`            |
|  4.1% |       3 | `ActiveSupport::Callbacks::CallbackChain::DefaultTerminator#call` | `gem:activesupport-8.1.4:lib/active_support/callbacks.rb:666` |

##### `Nokogiri::XML::Node#children` (`<unknown>`)

|     % | Samples | Callee                             | Location                                                                 |
| ----: | ------: | ---------------------------------- | ------------------------------------------------------------------------ |
| 87.0% |      60 | `Nokogiri::XML::Document#decorate` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410` |

##### `Kernel#extend` (`<unknown>`)

|      % | Samples | Callee                 | Location    |
| -----: | ------: | ---------------------- | ----------- |
| 100.0% |      59 | `Module#extend_object` | `<unknown>` |

##### `Class#new` (`<unknown>`)

|     % | Samples | Callee                                                              | Location                                                                           |
| ----: | ------: | ------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 22.2% |      12 | `ActionDispatch::Cookies::EncryptedKeyRotatingCookieJar#initialize` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:653`               |
| 18.5% |      10 | `ActiveSupport::NumberHelper::NumberConverter#initialize`           | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:127` |
|  7.4% |       4 | `ActiveSupport::Messages::Rotator#initialize`                       | `gem:activesupport-8.1.4:lib/active_support/messages/rotator.rb:6`                 |
|  5.6% |       3 | `ActionDispatch::Routing::UrlFor#initialize`                        | `gem:actionpack-8.1.4:lib/action_dispatch/routing/url_for.rb:111`                  |
|  5.6% |       3 | `ActionDispatch::Response#initialize`                               | `gem:actionpack-8.1.4:lib/action_dispatch/http/response.rb:198`                    |

##### `Nokogiri::HTML4::Document.new` (`<unknown>`)

|     % | Samples | Callee                                 | Location                                       |
| ----: | ------: | -------------------------------------- | ---------------------------------------------- |
| 26.9% |      14 | `Loofah::DocumentDecorator#initialize` | `gem:loofah-2.25.3:lib/loofah/concerns.rb:126` |

##### `#<Class:0x0000ffff919ee6c0>#_app_views_layouts_application_html_erb___247494216684579906_3968` (`app/views/layouts/application.html.erb`)

|     % | Samples | Callee                                                    | Location                                                               |
| ----: | ------: | --------------------------------------------------------- | ---------------------------------------------------------------------- |
| 63.8% |      30 | `ActionView::Helpers::CsrfHelper#csrf_meta_tags`          | `gem:actionview-8.1.4:lib/action_view/helpers/csrf_helper.rb:22`       |
| 25.5% |      12 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `gem:actionview-8.1.4:lib/action_view/helpers/asset_tag_helper.rb:207` |
|  2.1% |       1 | `ActionView::Helpers::CaptureHelper#content_for`          | `gem:actionview-8.1.4:lib/action_view/helpers/capture_helper.rb:172`   |
|  2.1% |       1 | `ActionView::OutputBuffer#<<`                             | `gem:actionview-8.1.4:lib/action_view/buffers.rb:42`                   |

##### `Nokogiri::Gumbo.fragment` (`<unknown>`)

|     % | Samples | Callee                                | Location    |
| ----: | ------: | ------------------------------------- | ----------- |
| 25.0% |      11 | `Nokogiri::XML::Node#internal_subset` | `<unknown>` |

##### `Nokogiri::XML::Node#attribute_nodes` (`<unknown>`)

|     % | Samples | Callee                             | Location                                                                 |
| ----: | ------: | ---------------------------------- | ------------------------------------------------------------------------ |
| 51.5% |      17 | `Nokogiri::XML::Document#decorate` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410` |

##### `Hash#fetch` (`<unknown>`)

|     % | Samples | Callee                                                       | Location                                                                             |
| ----: | ------: | ------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| 66.7% |      18 | `ActionController::RequestForgeryProtection#real_csrf_token` | `gem:actionpack-8.1.4:lib/action_controller/metal/request_forgery_protection.rb:575` |
| 59.3% |      16 | `ActionDispatch::Request::Session::Options#id`               | `gem:actionpack-8.1.4:lib/action_dispatch/request/session.rb:65`                     |
| 55.6% |      15 | `ActionDispatch::Session::CookieStore#unpacked_cookie_data`  | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/session/cookie_store.rb:93`     |
| 11.1% |       3 | `ActionDispatch::Http::MimeNegotiation#formats`              | `gem:actionpack-8.1.4:lib/action_dispatch/http/mime_negotiation.rb:72`               |
|  7.4% |       2 | `ActionDispatch::Request#GET`                                | `gem:actionpack-8.1.4:lib/action_dispatch/http/request.rb:400`                       |

##### `Nokogiri::XML::DocumentFragment.native_new` (`<unknown>`)

|     % | Samples | Callee                             | Location                                                                 |
| ----: | ------: | ---------------------------------- | ------------------------------------------------------------------------ |
| 95.7% |      22 | `Nokogiri::XML::Document#decorate` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410` |

##### `BasicObject#instance_exec` (`<unknown>`)

|     % | Samples | Callee                                                       | Location                                                               |
| ----: | ------: | ------------------------------------------------------------ | ---------------------------------------------------------------------- |
| 83.3% |      15 | `ActionController::AllowBrowser::ClassMethods#allow_browser` | `gem:actionpack-8.1.4:lib/action_controller/metal/allow_browser.rb:57` |
| 16.7% |       3 | `block (2 levels) in <class:Railtie>`                        | `gem:activesupport-8.1.4:lib/active_support/railtie.rb:60`             |

##### `String.new` (`<unknown>`)

|     % | Samples | Callee                                 | Location                                                                         |
| ----: | ------: | -------------------------------------- | -------------------------------------------------------------------------------- |
| 22.2% |       4 | `ActiveSupport::SafeBuffer#initialize` | `gem:activesupport-8.1.4:lib/active_support/core_ext/string/output_safety.rb:70` |

##### `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`)

|      % | Samples | Callee           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |      14 | `Kernel.require` | `<unknown>` |

##### `Array#map` (`<internal:array>:237`)

|     % | Samples | Callee                                                    | Location                                                               |
| ----: | ------: | --------------------------------------------------------- | ---------------------------------------------------------------------- |
| 60.0% |       6 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `gem:actionview-8.1.4:lib/action_view/helpers/asset_tag_helper.rb:207` |
| 10.0% |       1 | `Rails::Rack::Logger#compute_tags`                        | `gem:railties-8.1.4:lib/rails/rack/logger.rb:64`                       |
| 10.0% |       1 | `Rack::Utils.set_cookie_header`                           | `gem:rack-3.2.9:lib/rack/utils.rb:376`                                 |
| 10.0% |       1 | `ActiveSupport::BroadcastLogger#dispatch`                 | `gem:activesupport-8.1.4:lib/active_support/broadcast_logger.rb:202`   |

##### `MonitorMixin#mon_synchronize` (`rubylib:3.4.11:monitor.rb:200`)

|      % | Samples | Callee                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |       7 | `Monitor#synchronize` | `<unknown>` |

##### `Kernel#tap` (`<internal:kernel>:89`)

|     % | Samples | Callee                                 | Location                                                             |
| ----: | ------: | -------------------------------------- | -------------------------------------------------------------------- |
| 83.3% |       5 | `ActionDispatch::SSL#call`             | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/ssl.rb:88`      |
| 16.7% |       1 | `ActiveSupport::ExecutionWrapper.run!` | `gem:activesupport-8.1.4:lib/active_support/execution_wrapper.rb:66` |

##### `block (3 levels) in <class:Digest>` (`rubylib:3.4.11:openssl/digest.rb:31`)

|      % | Samples | Callee                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |       2 | `OpenSSL::Digest#initialize` | `<unknown>` |

##### `StatusesController#index` (`app/controllers/statuses_controller.rb:4`)

|      % | Samples | Callee                                                     | Location                                                        |
| -----: | ------: | ---------------------------------------------------------- | --------------------------------------------------------------- |
| 100.0% |       1 | `Rails::Application::Configuration::Custom#method_missing` | `gem:railties-8.1.4:lib/rails/application/configuration.rb:625` |

##### `Random::Formatter#random_bytes` (`rubylib:3.4.11:random/formatter.rb:72`)

|      % | Samples | Callee                            | Location                                        |
| -----: | ------: | --------------------------------- | ----------------------------------------------- |
| 100.0% |       1 | `SecureRandom.gen_random_urandom` | `gem:securerandom-0.4.1:lib/securerandom.rb:70` |

##### `Random::Formatter#hex` (`rubylib:3.4.11:random/formatter.rb:93`)

|      % | Samples | Callee                           | Location                                |
| -----: | ------: | -------------------------------- | --------------------------------------- |
| 100.0% |       1 | `Random::Formatter#random_bytes` | `rubylib:3.4.11:random/formatter.rb:72` |

##### `Integer#times` (`<internal:numeric>:250`)

|      % | Samples | Callee                                                          | Location                                                                                       |
| -----: | ------: | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_to_delimited_converter.rb:15` |

##### `OpenSSL::PKCS5.pbkdf2_hmac` (`rubylib:3.4.11:openssl/pkcs5.rb:13`)

|      % | Samples | Callee                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |       1 | `OpenSSL::KDF.pbkdf2_hmac` | `<unknown>` |

##### `OpenSSL::HMAC.digest` (`rubylib:3.4.11:openssl/hmac.rb:35`)

|      % | Samples | Callee      | Location    |
| -----: | ------: | ----------- | ----------- |
| 100.0% |       1 | `Class#new` | `<unknown>` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

Common call stack: `ActionDispatch::Static#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/static.rb:26`) ← `Rack::Sendfile#call` (`gem:rack-3.2.9:lib/rack/sendfile.rb:130`) ← `ActionDispatch::SSL#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/ssl.rb:88`) ← `ActionDispatch::AssumeSSL#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/assume_ssl.rb:18`) ← `Rails::Engine#call` (`gem:railties-8.1.4:lib/rails/engine.rb:532`) ← `<top (required)>` (`profile.rb`) ← `Kernel#load` ← `block in <main>` (`-e:5`) ← `Vernier.profile` (`gem:vernier-1.12.0:lib/vernier.rb:24`) ← `<main>` (`-e`)

|    % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ---: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 3.2% |      38 | `Nokogiri::HTML4::Document.new` ← `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:171`) ← `Loofah.html5_fragment` (`gem:loofah-2.25.3:lib/loofah.rb:102`) ← `Rails::HTML::Concern::Parser::HTML5#parse_fragment` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:55`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.4:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>:219`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`) ← `Kernel#public_send` ← `ActionView::Base#_run` (`gem:actionview-8.1.4:lib/action_view/base.rb:264`) ← `ActionView::Template#render` (`gem:actionview-8.1.4:lib/action_view/template.rb:271`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::Template#instrument_render_template` (`gem:actionview-8.1.4:lib/action_view/template.rb:589`) ← `ActionView::Template#render` (271) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58`) ← `ActionView::TemplateRenderer#render_with_layout` (71) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_with_layout` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:71`) ← `ActionView::TemplateRenderer#render_template` (58) ← `ActionView::TemplateRenderer#render` (5) ← `ActionView::Renderer#render_template_to_object` (`gem:actionview-8.1.4:lib/action_view/renderer/renderer.rb:57`) ← `ActionView::Renderer#render_to_object` (27) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:127`) ← `ActionView::Base#in_rendering_context` (`gem:actionview-8.1.4:lib/action_view/base.rb:295`) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:127`) ← `ActionController::Streaming#_render_template` (`gem:actionpack-8.1.4:lib/action_controller/metal/streaming.rb:172`) ← `ActionView::Rendering#render_to_body` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:119`) ← `ActionController::Rendering#render_to_body` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:191`) ← `ActionController::Renderers#render_to_body` (`gem:actionpack-8.1.4:lib/action_controller/metal/renderers.rb:154`) ← `AbstractController::Rendering#render` (`gem:actionpack-8.1.4:lib/abstract_controller/rendering.rb:26`) ← `ActionController::Rendering#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:171`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:28`) ← `ActiveSupport::Benchmark.realtime` (`gem:activesupport-8.1.4:lib/active_support/benchmark.rb:15`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:28`) ← `ActionController::Instrumentation#cleanup_view_runtime` (99) ← `ActionController::Instrumentation#render` (28) ← `ActionController::ImplicitRender#default_render` (`gem:actionpack-8.1.4:lib/action_controller/metal/implicit_render.rb:37`) ← `ActionController::BasicImplicitRender#send_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/basic_implicit_render.rb:7`) ← `AbstractController::Base#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/base.rb:220`) ← `ActionController::Rendering#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:197`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`) ← `ActionController::Rescue#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/rescue.rb:35`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59`) ← `ActionController::ParamsWrapper#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/params_wrapper.rb:257`) ← `AbstractController::Base#process` (`gem:actionpack-8.1.4:lib/abstract_controller/base.rb:145`) ← `ActionView::Rendering#process` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:38`) ← `ActionController::Metal#dispatch` (`gem:actionpack-8.1.4:lib/action_controller/metal.rb:249`) ← `ActionController::Metal.dispatch` (331) ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:64`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` (46) ← `ActionDispatch::Journey::Router#serve` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:30`) ← `ActionDispatch::Journey::Router#recognize` (43) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::Journey::Router#recognize` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:43`) ← `ActionDispatch::Journey::Router#serve` (30) ← `ActionDispatch::Routing::RouteSet#call` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:903`) ← `Rack::TempfileReaper#call` (`gem:rack-3.2.9:lib/rack/tempfile_reaper.rb:16`) ← `Rack::ETag#call` (`gem:rack-3.2.9:lib/rack/etag.rb:28`) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.4:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.4:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.4:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/executor.rb:13`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 2.9% |      34 | `Nokogiri::XML::Node#html_standard_serialize` ← `Nokogiri::HTML5::Node#write_to` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:39`) ← `Nokogiri::XML::Node#serialize` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:1417`) ← `Nokogiri::XML::Node#to_format` (1676) ← `Nokogiri::XML::Node#to_html` (1444) ← `Nokogiri::XML::NodeSet#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343`) ← `Enumerable#map` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Integer#upto` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Enumerable#map` ← `Nokogiri::XML::NodeSet#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343`) ← `Nokogiri::XML::DocumentFragment#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:138`) ← `Rails::HTML::Sanitizer#properly_encode` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:32`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` (191) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.4:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>:219`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`) ← `Kernel#public_send` ← `ActionView::Base#_run` (`gem:actionview-8.1.4:lib/action_view/base.rb:264`) ← `ActionView::Template#render` (`gem:actionview-8.1.4:lib/action_view/template.rb:271`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::Template#instrument_render_template` (`gem:actionview-8.1.4:lib/action_view/template.rb:589`) ← `ActionView::Template#render` (271) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58`) ← `ActionView::TemplateRenderer#render_with_layout` (71) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_with_layout` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:71`) ← `ActionView::TemplateRenderer#render_template` (58) ← `ActionView::TemplateRenderer#render` (5) ← `ActionView::Renderer#render_template_to_object` (`gem:actionview-8.1.4:lib/action_view/renderer/renderer.rb:57`) ← `ActionView::Renderer#render_to_object` (27) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:127`) ← `ActionView::Base#in_rendering_context` (`gem:actionview-8.1.4:lib/action_view/base.rb:295`) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:127`) ← `ActionController::Streaming#_render_template` (`gem:actionpack-8.1.4:lib/action_controller/metal/streaming.rb:172`) ← `ActionView::Rendering#render_to_body` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:119`) ← `ActionController::Rendering#render_to_body` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:191`) ← `ActionController::Renderers#render_to_body` (`gem:actionpack-8.1.4:lib/action_controller/metal/renderers.rb:154`) ← `AbstractController::Rendering#render` (`gem:actionpack-8.1.4:lib/abstract_controller/rendering.rb:26`) ← `ActionController::Rendering#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:171`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:28`) ← `ActiveSupport::Benchmark.realtime` (`gem:activesupport-8.1.4:lib/active_support/benchmark.rb:15`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:28`) ← `ActionController::Instrumentation#cleanup_view_runtime` (99) ← `ActionController::Instrumentation#render` (28) ← `ActionController::ImplicitRender#default_render` (`gem:actionpack-8.1.4:lib/action_controller/metal/implicit_render.rb:37`) ← `ActionController::BasicImplicitRender#send_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/basic_implicit_render.rb:7`) ← `AbstractController::Base#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/base.rb:220`) ← `ActionController::Rendering#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:197`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`) ← `ActionController::Rescue#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/rescue.rb:35`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59`) ← `ActionController::ParamsWrapper#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/params_wrapper.rb:257`) ← `AbstractController::Base#process` (`gem:actionpack-8.1.4:lib/abstract_controller/base.rb:145`) ← `ActionView::Rendering#process` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:38`) ← `ActionController::Metal#dispatch` (`gem:actionpack-8.1.4:lib/action_controller/metal.rb:249`) ← `ActionController::Metal.dispatch` (331) ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:64`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` (46) ← `ActionDispatch::Journey::Router#serve` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:30`) ← `ActionDispatch::Journey::Router#recognize` (43) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::Journey::Router#recognize` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:43`) ← `ActionDispatch::Journey::Router#serve` (30) ← `ActionDispatch::Routing::RouteSet#call` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:903`) ← `Rack::TempfileReaper#call` (`gem:rack-3.2.9:lib/rack/tempfile_reaper.rb:16`) ← `Rack::ETag#call` (`gem:rack-3.2.9:lib/rack/etag.rb:28`) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.4:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.4:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.4:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/executor.rb:13`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 2.8% |      33 | `Nokogiri::Gumbo.fragment` ← `Nokogiri::HTML5::DocumentFragment#initialize` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/document_fragment.rb:146`) ← `Nokogiri::XML::DocumentFragment.new` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:42`) ← `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:171`) ← `Loofah.html5_fragment` (`gem:loofah-2.25.3:lib/loofah.rb:102`) ← `Rails::HTML::Concern::Parser::HTML5#parse_fragment` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:55`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.4:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>:219`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`) ← `Kernel#public_send` ← `ActionView::Base#_run` (`gem:actionview-8.1.4:lib/action_view/base.rb:264`) ← `ActionView::Template#render` (`gem:actionview-8.1.4:lib/action_view/template.rb:271`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::Template#instrument_render_template` (`gem:actionview-8.1.4:lib/action_view/template.rb:589`) ← `ActionView::Template#render` (271) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58`) ← `ActionView::TemplateRenderer#render_with_layout` (71) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_with_layout` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:71`) ← `ActionView::TemplateRenderer#render_template` (58) ← `ActionView::TemplateRenderer#render` (5) ← `ActionView::Renderer#render_template_to_object` (`gem:actionview-8.1.4:lib/action_view/renderer/renderer.rb:57`) ← `ActionView::Renderer#render_to_object` (27) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:127`) ← `ActionView::Base#in_rendering_context` (`gem:actionview-8.1.4:lib/action_view/base.rb:295`) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:127`) ← `ActionController::Streaming#_render_template` (`gem:actionpack-8.1.4:lib/action_controller/metal/streaming.rb:172`) ← `ActionView::Rendering#render_to_body` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:119`) ← `ActionController::Rendering#render_to_body` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:191`) ← `ActionController::Renderers#render_to_body` (`gem:actionpack-8.1.4:lib/action_controller/metal/renderers.rb:154`) ← `AbstractController::Rendering#render` (`gem:actionpack-8.1.4:lib/abstract_controller/rendering.rb:26`) ← `ActionController::Rendering#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:171`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:28`) ← `ActiveSupport::Benchmark.realtime` (`gem:activesupport-8.1.4:lib/active_support/benchmark.rb:15`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:28`) ← `ActionController::Instrumentation#cleanup_view_runtime` (99) ← `ActionController::Instrumentation#render` (28) ← `ActionController::ImplicitRender#default_render` (`gem:actionpack-8.1.4:lib/action_controller/metal/implicit_render.rb:37`) ← `ActionController::BasicImplicitRender#send_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/basic_implicit_render.rb:7`) ← `AbstractController::Base#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/base.rb:220`) ← `ActionController::Rendering#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:197`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`) ← `ActionController::Rescue#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/rescue.rb:35`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59`) ← `ActionController::ParamsWrapper#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/params_wrapper.rb:257`) ← `AbstractController::Base#process` (`gem:actionpack-8.1.4:lib/abstract_controller/base.rb:145`) ← `ActionView::Rendering#process` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:38`) ← `ActionController::Metal#dispatch` (`gem:actionpack-8.1.4:lib/action_controller/metal.rb:249`) ← `ActionController::Metal.dispatch` (331) ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:64`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` (46) ← `ActionDispatch::Journey::Router#serve` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:30`) ← `ActionDispatch::Journey::Router#recognize` (43) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::Journey::Router#recognize` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:43`) ← `ActionDispatch::Journey::Router#serve` (30) ← `ActionDispatch::Routing::RouteSet#call` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:903`) ← `Rack::TempfileReaper#call` (`gem:rack-3.2.9:lib/rack/tempfile_reaper.rb:16`) ← `Rack::ETag#call` (`gem:rack-3.2.9:lib/rack/etag.rb:28`) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.4:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.4:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.4:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/executor.rb:13`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 2.5% |      30 | `Digest::Base#<<` ← `Rack::ETag#digest_body` (`gem:rack-3.2.9:lib/rack/etag.rb:61`) ← `Array#each` (`<internal:array>:219`) ← `Rack::ETag#digest_body` (`gem:rack-3.2.9:lib/rack/etag.rb:61`) ← `Rack::ETag#call` (28) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.4:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.4:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.4:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/executor.rb:13`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 1.6% |      19 | `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>:219`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`) ← `Kernel#public_send` ← `ActionView::Base#_run` (`gem:actionview-8.1.4:lib/action_view/base.rb:264`) ← `ActionView::Template#render` (`gem:actionview-8.1.4:lib/action_view/template.rb:271`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::Template#instrument_render_template` (`gem:actionview-8.1.4:lib/action_view/template.rb:589`) ← `ActionView::Template#render` (271) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58`) ← `ActionView::TemplateRenderer#render_with_layout` (71) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_with_layout` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:71`) ← `ActionView::TemplateRenderer#render_template` (58) ← `ActionView::TemplateRenderer#render` (5) ← `ActionView::Renderer#render_template_to_object` (`gem:actionview-8.1.4:lib/action_view/renderer/renderer.rb:57`) ← `ActionView::Renderer#render_to_object` (27) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:127`) ← `ActionView::Base#in_rendering_context` (`gem:actionview-8.1.4:lib/action_view/base.rb:295`) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:127`) ← `ActionController::Streaming#_render_template` (`gem:actionpack-8.1.4:lib/action_controller/metal/streaming.rb:172`) ← `ActionView::Rendering#render_to_body` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:119`) ← `ActionController::Rendering#render_to_body` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:191`) ← `ActionController::Renderers#render_to_body` (`gem:actionpack-8.1.4:lib/action_controller/metal/renderers.rb:154`) ← `AbstractController::Rendering#render` (`gem:actionpack-8.1.4:lib/abstract_controller/rendering.rb:26`) ← `ActionController::Rendering#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:171`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:28`) ← `ActiveSupport::Benchmark.realtime` (`gem:activesupport-8.1.4:lib/active_support/benchmark.rb:15`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:28`) ← `ActionController::Instrumentation#cleanup_view_runtime` (99) ← `ActionController::Instrumentation#render` (28) ← `ActionController::ImplicitRender#default_render` (`gem:actionpack-8.1.4:lib/action_controller/metal/implicit_render.rb:37`) ← `ActionController::BasicImplicitRender#send_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/basic_implicit_render.rb:7`) ← `AbstractController::Base#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/base.rb:220`) ← `ActionController::Rendering#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:197`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`) ← `ActionController::Rescue#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/rescue.rb:35`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59`) ← `ActionController::ParamsWrapper#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/params_wrapper.rb:257`) ← `AbstractController::Base#process` (`gem:actionpack-8.1.4:lib/abstract_controller/base.rb:145`) ← `ActionView::Rendering#process` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:38`) ← `ActionController::Metal#dispatch` (`gem:actionpack-8.1.4:lib/action_controller/metal.rb:249`) ← `ActionController::Metal.dispatch` (331) ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:64`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` (46) ← `ActionDispatch::Journey::Router#serve` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:30`) ← `ActionDispatch::Journey::Router#recognize` (43) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::Journey::Router#recognize` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:43`) ← `ActionDispatch::Journey::Router#serve` (30) ← `ActionDispatch::Routing::RouteSet#call` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:903`) ← `Rack::TempfileReaper#call` (`gem:rack-3.2.9:lib/rack/tempfile_reaper.rb:16`) ← `Rack::ETag#call` (`gem:rack-3.2.9:lib/rack/etag.rb:28`) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.4:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.4:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.4:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/executor.rb:13`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 1.3% |      16 | `Module#extend_object` ← `Kernel#extend` ← `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`) ← `Array#each` (`<internal:array>:219`) ← `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`) ← `Hash#each` ← `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`) ← `Nokogiri::XML::Node#children` ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (`gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`) ← `Loofah::Scrubber#traverse` (80) ← `Loofah::ScrubBehavior::Node#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:32`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (52) ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Integer#upto` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:52`) ← `Loofah::ScrubBehavior::Node#scrub!` (32) ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.4:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>:219`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`) ← `Kernel#public_send` ← `ActionView::Base#_run` (`gem:actionview-8.1.4:lib/action_view/base.rb:264`) ← `ActionView::Template#render` (`gem:actionview-8.1.4:lib/action_view/template.rb:271`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::Template#instrument_render_template` (`gem:actionview-8.1.4:lib/action_view/template.rb:589`) ← `ActionView::Template#render` (271) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58`) ← `ActionView::TemplateRenderer#render_with_layout` (71) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_with_layout` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:71`) ← `ActionView::TemplateRenderer#render_template` (58) ← `ActionView::TemplateRenderer#render` (5) ← `ActionView::Renderer#render_template_to_object` (`gem:actionview-8.1.4:lib/action_view/renderer/renderer.rb:57`) ← `ActionView::Renderer#render_to_object` (27) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:127`) ← `ActionView::Base#in_rendering_context` (`gem:actionview-8.1.4:lib/action_view/base.rb:295`) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:127`) ← `ActionController::Streaming#_render_template` (`gem:actionpack-8.1.4:lib/action_controller/metal/streaming.rb:172`) ← `ActionView::Rendering#render_to_body` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:119`) ← `ActionController::Rendering#render_to_body` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:191`) ← `ActionController::Renderers#render_to_body` (`gem:actionpack-8.1.4:lib/action_controller/metal/renderers.rb:154`) ← `AbstractController::Rendering#render` (`gem:actionpack-8.1.4:lib/abstract_controller/rendering.rb:26`) ← `ActionController::Rendering#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:171`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:28`) ← `ActiveSupport::Benchmark.realtime` (`gem:activesupport-8.1.4:lib/active_support/benchmark.rb:15`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:28`) ← `ActionController::Instrumentation#cleanup_view_runtime` (99) ← `ActionController::Instrumentation#render` (28) ← `ActionController::ImplicitRender#default_render` (`gem:actionpack-8.1.4:lib/action_controller/metal/implicit_render.rb:37`) ← `ActionController::BasicImplicitRender#send_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/basic_implicit_render.rb:7`) ← `AbstractController::Base#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/base.rb:220`) ← `ActionController::Rendering#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:197`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`) ← `ActionController::Rescue#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/rescue.rb:35`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59`) ← `ActionController::ParamsWrapper#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/params_wrapper.rb:257`) ← `AbstractController::Base#process` (`gem:actionpack-8.1.4:lib/abstract_controller/base.rb:145`) ← `ActionView::Rendering#process` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:38`) ← `ActionController::Metal#dispatch` (`gem:actionpack-8.1.4:lib/action_controller/metal.rb:249`) ← `ActionController::Metal.dispatch` (331) ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:64`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` (46) ← `ActionDispatch::Journey::Router#serve` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:30`) ← `ActionDispatch::Journey::Router#recognize` (43) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::Journey::Router#recognize` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:43`) ← `ActionDispatch::Journey::Router#serve` (30) ← `ActionDispatch::Routing::RouteSet#call` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:903`) ← `Rack::TempfileReaper#call` (`gem:rack-3.2.9:lib/rack/tempfile_reaper.rb:16`) ← `Rack::ETag#call` (`gem:rack-3.2.9:lib/rack/etag.rb:28`) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.4:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.4:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.4:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/executor.rb:13`)                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 1.3% |      15 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (`gem:activesupport-8.1.4:lib/active_support/number_helper/number_to_delimited_converter.rb:15`) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` (10) ← `ActiveSupport::NumberHelper::NumberConverter#execute` (`gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:133`) ← `ActiveSupport::NumberHelper::NumberConverter.convert` (123) ← `ActiveSupport::NumberHelper#number_to_delimited` (`gem:activesupport-8.1.4:lib/active_support/number_helper.rb:264`) ← `Kernel#public_send` ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (`gem:actionview-8.1.4:lib/action_view/helpers/number_helper.rb:130`) ← `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` (155) ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (130) ← `ActionView::Helpers::NumberHelper#number_with_delimiter` (83) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>:219`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`) ← `Kernel#public_send` ← `ActionView::Base#_run` (`gem:actionview-8.1.4:lib/action_view/base.rb:264`) ← `ActionView::Template#render` (`gem:actionview-8.1.4:lib/action_view/template.rb:271`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::Template#instrument_render_template` (`gem:actionview-8.1.4:lib/action_view/template.rb:589`) ← `ActionView::Template#render` (271) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58`) ← `ActionView::TemplateRenderer#render_with_layout` (71) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_with_layout` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:71`) ← `ActionView::TemplateRenderer#render_template` (58) ← `ActionView::TemplateRenderer#render` (5) ← `ActionView::Renderer#render_template_to_object` (`gem:actionview-8.1.4:lib/action_view/renderer/renderer.rb:57`) ← `ActionView::Renderer#render_to_object` (27) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:127`) ← `ActionView::Base#in_rendering_context` (`gem:actionview-8.1.4:lib/action_view/base.rb:295`) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:127`) ← `ActionController::Streaming#_render_template` (`gem:actionpack-8.1.4:lib/action_controller/metal/streaming.rb:172`) ← `ActionView::Rendering#render_to_body` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:119`) ← `ActionController::Rendering#render_to_body` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:191`) ← `ActionController::Renderers#render_to_body` (`gem:actionpack-8.1.4:lib/action_controller/metal/renderers.rb:154`) ← `AbstractController::Rendering#render` (`gem:actionpack-8.1.4:lib/abstract_controller/rendering.rb:26`) ← `ActionController::Rendering#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:171`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:28`) ← `ActiveSupport::Benchmark.realtime` (`gem:activesupport-8.1.4:lib/active_support/benchmark.rb:15`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:28`) ← `ActionController::Instrumentation#cleanup_view_runtime` (99) ← `ActionController::Instrumentation#render` (28) ← `ActionController::ImplicitRender#default_render` (`gem:actionpack-8.1.4:lib/action_controller/metal/implicit_render.rb:37`) ← `ActionController::BasicImplicitRender#send_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/basic_implicit_render.rb:7`) ← `AbstractController::Base#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/base.rb:220`) ← `ActionController::Rendering#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:197`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`) ← `ActionController::Rescue#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/rescue.rb:35`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59`) ← `ActionController::ParamsWrapper#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/params_wrapper.rb:257`) ← `AbstractController::Base#process` (`gem:actionpack-8.1.4:lib/abstract_controller/base.rb:145`) ← `ActionView::Rendering#process` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:38`) ← `ActionController::Metal#dispatch` (`gem:actionpack-8.1.4:lib/action_controller/metal.rb:249`) ← `ActionController::Metal.dispatch` (331) ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:64`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` (46) ← `ActionDispatch::Journey::Router#serve` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:30`) ← `ActionDispatch::Journey::Router#recognize` (43) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::Journey::Router#recognize` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:43`) ← `ActionDispatch::Journey::Router#serve` (30) ← `ActionDispatch::Routing::RouteSet#call` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:903`) ← `Rack::TempfileReaper#call` (`gem:rack-3.2.9:lib/rack/tempfile_reaper.rb:16`) ← `Rack::ETag#call` (`gem:rack-3.2.9:lib/rack/etag.rb:28`) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.4:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.4:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.4:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/executor.rb:13`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 1.1% |      13 | `Enumerable#map` ← `Nokogiri::XML::NodeSet#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343`) ← `Nokogiri::XML::DocumentFragment#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:138`) ← `Rails::HTML::Sanitizer#properly_encode` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:32`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` (191) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.4:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>:219`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`) ← `Kernel#public_send` ← `ActionView::Base#_run` (`gem:actionview-8.1.4:lib/action_view/base.rb:264`) ← `ActionView::Template#render` (`gem:actionview-8.1.4:lib/action_view/template.rb:271`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::Template#instrument_render_template` (`gem:actionview-8.1.4:lib/action_view/template.rb:589`) ← `ActionView::Template#render` (271) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58`) ← `ActionView::TemplateRenderer#render_with_layout` (71) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_with_layout` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:71`) ← `ActionView::TemplateRenderer#render_template` (58) ← `ActionView::TemplateRenderer#render` (5) ← `ActionView::Renderer#render_template_to_object` (`gem:actionview-8.1.4:lib/action_view/renderer/renderer.rb:57`) ← `ActionView::Renderer#render_to_object` (27) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:127`) ← `ActionView::Base#in_rendering_context` (`gem:actionview-8.1.4:lib/action_view/base.rb:295`) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:127`) ← `ActionController::Streaming#_render_template` (`gem:actionpack-8.1.4:lib/action_controller/metal/streaming.rb:172`) ← `ActionView::Rendering#render_to_body` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:119`) ← `ActionController::Rendering#render_to_body` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:191`) ← `ActionController::Renderers#render_to_body` (`gem:actionpack-8.1.4:lib/action_controller/metal/renderers.rb:154`) ← `AbstractController::Rendering#render` (`gem:actionpack-8.1.4:lib/abstract_controller/rendering.rb:26`) ← `ActionController::Rendering#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:171`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:28`) ← `ActiveSupport::Benchmark.realtime` (`gem:activesupport-8.1.4:lib/active_support/benchmark.rb:15`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:28`) ← `ActionController::Instrumentation#cleanup_view_runtime` (99) ← `ActionController::Instrumentation#render` (28) ← `ActionController::ImplicitRender#default_render` (`gem:actionpack-8.1.4:lib/action_controller/metal/implicit_render.rb:37`) ← `ActionController::BasicImplicitRender#send_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/basic_implicit_render.rb:7`) ← `AbstractController::Base#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/base.rb:220`) ← `ActionController::Rendering#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:197`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`) ← `ActionController::Rescue#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/rescue.rb:35`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59`) ← `ActionController::ParamsWrapper#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/params_wrapper.rb:257`) ← `AbstractController::Base#process` (`gem:actionpack-8.1.4:lib/abstract_controller/base.rb:145`) ← `ActionView::Rendering#process` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:38`) ← `ActionController::Metal#dispatch` (`gem:actionpack-8.1.4:lib/action_controller/metal.rb:249`) ← `ActionController::Metal.dispatch` (331) ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:64`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` (46) ← `ActionDispatch::Journey::Router#serve` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:30`) ← `ActionDispatch::Journey::Router#recognize` (43) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::Journey::Router#recognize` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:43`) ← `ActionDispatch::Journey::Router#serve` (30) ← `ActionDispatch::Routing::RouteSet#call` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:903`) ← `Rack::TempfileReaper#call` (`gem:rack-3.2.9:lib/rack/tempfile_reaper.rb:16`) ← `Rack::ETag#call` (`gem:rack-3.2.9:lib/rack/etag.rb:28`) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.4:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.4:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.4:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/executor.rb:13`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 1.1% |      13 | `File.file?` ← `ActionDispatch::FileHandler#file_readable?` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/static.rb:144`) ← `ActionDispatch::FileHandler#try_precompressed_files` (122) ← `ActionDispatch::FileHandler#each_precompressed_filepath` (153) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::FileHandler#each_precompressed_filepath` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/static.rb:153`) ← `ActionDispatch::FileHandler#try_precompressed_files` (122) ← `ActionDispatch::FileHandler#try_files` (112) ← `ActionDispatch::FileHandler#find_file` (104) ← `ActionDispatch::FileHandler#each_candidate_filepath` (162) ← `ActionDispatch::FileHandler#find_file` (104) ← `ActionDispatch::FileHandler#attempt` (69)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 1.0% |      12 | `Module#extend_object` ← `Kernel#extend` ← `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`) ← `Array#each` (`<internal:array>:219`) ← `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`) ← `Hash#each` ← `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`) ← `Nokogiri::XML::DocumentFragment.native_new` ← `Nokogiri::XML::DocumentFragment.new` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:42`) ← `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:171`) ← `Loofah.html5_fragment` (`gem:loofah-2.25.3:lib/loofah.rb:102`) ← `Rails::HTML::Concern::Parser::HTML5#parse_fragment` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:55`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.4:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>:219`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`) ← `Kernel#public_send` ← `ActionView::Base#_run` (`gem:actionview-8.1.4:lib/action_view/base.rb:264`) ← `ActionView::Template#render` (`gem:actionview-8.1.4:lib/action_view/template.rb:271`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::Template#instrument_render_template` (`gem:actionview-8.1.4:lib/action_view/template.rb:589`) ← `ActionView::Template#render` (271) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58`) ← `ActionView::TemplateRenderer#render_with_layout` (71) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_with_layout` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:71`) ← `ActionView::TemplateRenderer#render_template` (58) ← `ActionView::TemplateRenderer#render` (5) ← `ActionView::Renderer#render_template_to_object` (`gem:actionview-8.1.4:lib/action_view/renderer/renderer.rb:57`) ← `ActionView::Renderer#render_to_object` (27) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:127`) ← `ActionView::Base#in_rendering_context` (`gem:actionview-8.1.4:lib/action_view/base.rb:295`) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:127`) ← `ActionController::Streaming#_render_template` (`gem:actionpack-8.1.4:lib/action_controller/metal/streaming.rb:172`) ← `ActionView::Rendering#render_to_body` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:119`) ← `ActionController::Rendering#render_to_body` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:191`) ← `ActionController::Renderers#render_to_body` (`gem:actionpack-8.1.4:lib/action_controller/metal/renderers.rb:154`) ← `AbstractController::Rendering#render` (`gem:actionpack-8.1.4:lib/abstract_controller/rendering.rb:26`) ← `ActionController::Rendering#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:171`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:28`) ← `ActiveSupport::Benchmark.realtime` (`gem:activesupport-8.1.4:lib/active_support/benchmark.rb:15`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:28`) ← `ActionController::Instrumentation#cleanup_view_runtime` (99) ← `ActionController::Instrumentation#render` (28) ← `ActionController::ImplicitRender#default_render` (`gem:actionpack-8.1.4:lib/action_controller/metal/implicit_render.rb:37`) ← `ActionController::BasicImplicitRender#send_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/basic_implicit_render.rb:7`) ← `AbstractController::Base#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/base.rb:220`) ← `ActionController::Rendering#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:197`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`) ← `ActionController::Rescue#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/rescue.rb:35`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59`) ← `ActionController::ParamsWrapper#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/params_wrapper.rb:257`) ← `AbstractController::Base#process` (`gem:actionpack-8.1.4:lib/abstract_controller/base.rb:145`) ← `ActionView::Rendering#process` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:38`) ← `ActionController::Metal#dispatch` (`gem:actionpack-8.1.4:lib/action_controller/metal.rb:249`) ← `ActionController::Metal.dispatch` (331) ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:64`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` (46) ← `ActionDispatch::Journey::Router#serve` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:30`) ← `ActionDispatch::Journey::Router#recognize` (43) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::Journey::Router#recognize` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:43`) ← `ActionDispatch::Journey::Router#serve` (30) ← `ActionDispatch::Routing::RouteSet#call` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:903`) ← `Rack::TempfileReaper#call` (`gem:rack-3.2.9:lib/rack/tempfile_reaper.rb:16`) ← `Rack::ETag#call` (`gem:rack-3.2.9:lib/rack/etag.rb:28`) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.4:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.4:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.4:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/executor.rb:13`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 0.9% |      11 | `Nokogiri::HTML5::Node#write_to` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:39`) ← `Nokogiri::XML::Node#serialize` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:1417`) ← `Nokogiri::XML::Node#to_format` (1676) ← `Nokogiri::XML::Node#to_html` (1444) ← `Nokogiri::XML::NodeSet#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343`) ← `Enumerable#map` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Integer#upto` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Enumerable#map` ← `Nokogiri::XML::NodeSet#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343`) ← `Nokogiri::XML::DocumentFragment#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:138`) ← `Rails::HTML::Sanitizer#properly_encode` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:32`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` (191) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.4:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>:219`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`) ← `Kernel#public_send` ← `ActionView::Base#_run` (`gem:actionview-8.1.4:lib/action_view/base.rb:264`) ← `ActionView::Template#render` (`gem:actionview-8.1.4:lib/action_view/template.rb:271`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::Template#instrument_render_template` (`gem:actionview-8.1.4:lib/action_view/template.rb:589`) ← `ActionView::Template#render` (271) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58`) ← `ActionView::TemplateRenderer#render_with_layout` (71) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_with_layout` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:71`) ← `ActionView::TemplateRenderer#render_template` (58) ← `ActionView::TemplateRenderer#render` (5) ← `ActionView::Renderer#render_template_to_object` (`gem:actionview-8.1.4:lib/action_view/renderer/renderer.rb:57`) ← `ActionView::Renderer#render_to_object` (27) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:127`) ← `ActionView::Base#in_rendering_context` (`gem:actionview-8.1.4:lib/action_view/base.rb:295`) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:127`) ← `ActionController::Streaming#_render_template` (`gem:actionpack-8.1.4:lib/action_controller/metal/streaming.rb:172`) ← `ActionView::Rendering#render_to_body` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:119`) ← `ActionController::Rendering#render_to_body` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:191`) ← `ActionController::Renderers#render_to_body` (`gem:actionpack-8.1.4:lib/action_controller/metal/renderers.rb:154`) ← `AbstractController::Rendering#render` (`gem:actionpack-8.1.4:lib/abstract_controller/rendering.rb:26`) ← `ActionController::Rendering#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:171`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:28`) ← `ActiveSupport::Benchmark.realtime` (`gem:activesupport-8.1.4:lib/active_support/benchmark.rb:15`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:28`) ← `ActionController::Instrumentation#cleanup_view_runtime` (99) ← `ActionController::Instrumentation#render` (28) ← `ActionController::ImplicitRender#default_render` (`gem:actionpack-8.1.4:lib/action_controller/metal/implicit_render.rb:37`) ← `ActionController::BasicImplicitRender#send_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/basic_implicit_render.rb:7`) ← `AbstractController::Base#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/base.rb:220`) ← `ActionController::Rendering#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:197`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`) ← `ActionController::Rescue#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/rescue.rb:35`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59`) ← `ActionController::ParamsWrapper#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/params_wrapper.rb:257`) ← `AbstractController::Base#process` (`gem:actionpack-8.1.4:lib/abstract_controller/base.rb:145`) ← `ActionView::Rendering#process` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:38`) ← `ActionController::Metal#dispatch` (`gem:actionpack-8.1.4:lib/action_controller/metal.rb:249`) ← `ActionController::Metal.dispatch` (331) ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:64`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` (46) ← `ActionDispatch::Journey::Router#serve` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:30`) ← `ActionDispatch::Journey::Router#recognize` (43) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::Journey::Router#recognize` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:43`) ← `ActionDispatch::Journey::Router#serve` (30) ← `ActionDispatch::Routing::RouteSet#call` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:903`) ← `Rack::TempfileReaper#call` (`gem:rack-3.2.9:lib/rack/tempfile_reaper.rb:16`) ← `Rack::ETag#call` (`gem:rack-3.2.9:lib/rack/etag.rb:28`) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.4:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.4:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.4:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/executor.rb:13`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 0.9% |      11 | `ActionView::OutputBuffer#<<` (`gem:actionview-8.1.4:lib/action_view/buffers.rb:42`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>:219`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`) ← `Kernel#public_send` ← `ActionView::Base#_run` (`gem:actionview-8.1.4:lib/action_view/base.rb:264`) ← `ActionView::Template#render` (`gem:actionview-8.1.4:lib/action_view/template.rb:271`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::Template#instrument_render_template` (`gem:actionview-8.1.4:lib/action_view/template.rb:589`) ← `ActionView::Template#render` (271) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58`) ← `ActionView::TemplateRenderer#render_with_layout` (71) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_with_layout` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:71`) ← `ActionView::TemplateRenderer#render_template` (58) ← `ActionView::TemplateRenderer#render` (5) ← `ActionView::Renderer#render_template_to_object` (`gem:actionview-8.1.4:lib/action_view/renderer/renderer.rb:57`) ← `ActionView::Renderer#render_to_object` (27) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:127`) ← `ActionView::Base#in_rendering_context` (`gem:actionview-8.1.4:lib/action_view/base.rb:295`) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:127`) ← `ActionController::Streaming#_render_template` (`gem:actionpack-8.1.4:lib/action_controller/metal/streaming.rb:172`) ← `ActionView::Rendering#render_to_body` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:119`) ← `ActionController::Rendering#render_to_body` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:191`) ← `ActionController::Renderers#render_to_body` (`gem:actionpack-8.1.4:lib/action_controller/metal/renderers.rb:154`) ← `AbstractController::Rendering#render` (`gem:actionpack-8.1.4:lib/abstract_controller/rendering.rb:26`) ← `ActionController::Rendering#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:171`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:28`) ← `ActiveSupport::Benchmark.realtime` (`gem:activesupport-8.1.4:lib/active_support/benchmark.rb:15`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:28`) ← `ActionController::Instrumentation#cleanup_view_runtime` (99) ← `ActionController::Instrumentation#render` (28) ← `ActionController::ImplicitRender#default_render` (`gem:actionpack-8.1.4:lib/action_controller/metal/implicit_render.rb:37`) ← `ActionController::BasicImplicitRender#send_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/basic_implicit_render.rb:7`) ← `AbstractController::Base#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/base.rb:220`) ← `ActionController::Rendering#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:197`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`) ← `ActionController::Rescue#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/rescue.rb:35`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59`) ← `ActionController::ParamsWrapper#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/params_wrapper.rb:257`) ← `AbstractController::Base#process` (`gem:actionpack-8.1.4:lib/abstract_controller/base.rb:145`) ← `ActionView::Rendering#process` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:38`) ← `ActionController::Metal#dispatch` (`gem:actionpack-8.1.4:lib/action_controller/metal.rb:249`) ← `ActionController::Metal.dispatch` (331) ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:64`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` (46) ← `ActionDispatch::Journey::Router#serve` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:30`) ← `ActionDispatch::Journey::Router#recognize` (43) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::Journey::Router#recognize` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:43`) ← `ActionDispatch::Journey::Router#serve` (30) ← `ActionDispatch::Routing::RouteSet#call` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:903`) ← `Rack::TempfileReaper#call` (`gem:rack-3.2.9:lib/rack/tempfile_reaper.rb:16`) ← `Rack::ETag#call` (`gem:rack-3.2.9:lib/rack/etag.rb:28`) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.4:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.4:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.4:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/executor.rb:13`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 0.9% |      11 | `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`) ← `Hash#each` ← `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`) ← `Nokogiri::XML::Node#attribute_nodes` ← `Rails::HTML::PermitScrubber#scrub_attributes` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112`) ← `Rails::HTML::PermitScrubber#scrub` (66) ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (`gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`) ← `Loofah::Scrubber#traverse` (80) ← `Loofah::ScrubBehavior::Node#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:32`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (52) ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Integer#upto` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:52`) ← `Loofah::ScrubBehavior::Node#scrub!` (32) ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.4:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>:219`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`) ← `Kernel#public_send` ← `ActionView::Base#_run` (`gem:actionview-8.1.4:lib/action_view/base.rb:264`) ← `ActionView::Template#render` (`gem:actionview-8.1.4:lib/action_view/template.rb:271`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::Template#instrument_render_template` (`gem:actionview-8.1.4:lib/action_view/template.rb:589`) ← `ActionView::Template#render` (271) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58`) ← `ActionView::TemplateRenderer#render_with_layout` (71) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_with_layout` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:71`) ← `ActionView::TemplateRenderer#render_template` (58) ← `ActionView::TemplateRenderer#render` (5) ← `ActionView::Renderer#render_template_to_object` (`gem:actionview-8.1.4:lib/action_view/renderer/renderer.rb:57`) ← `ActionView::Renderer#render_to_object` (27) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:127`) ← `ActionView::Base#in_rendering_context` (`gem:actionview-8.1.4:lib/action_view/base.rb:295`) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:127`) ← `ActionController::Streaming#_render_template` (`gem:actionpack-8.1.4:lib/action_controller/metal/streaming.rb:172`) ← `ActionView::Rendering#render_to_body` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:119`) ← `ActionController::Rendering#render_to_body` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:191`) ← `ActionController::Renderers#render_to_body` (`gem:actionpack-8.1.4:lib/action_controller/metal/renderers.rb:154`) ← `AbstractController::Rendering#render` (`gem:actionpack-8.1.4:lib/abstract_controller/rendering.rb:26`) ← `ActionController::Rendering#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:171`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:28`) ← `ActiveSupport::Benchmark.realtime` (`gem:activesupport-8.1.4:lib/active_support/benchmark.rb:15`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:28`) ← `ActionController::Instrumentation#cleanup_view_runtime` (99) ← `ActionController::Instrumentation#render` (28) ← `ActionController::ImplicitRender#default_render` (`gem:actionpack-8.1.4:lib/action_controller/metal/implicit_render.rb:37`) ← `ActionController::BasicImplicitRender#send_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/basic_implicit_render.rb:7`) ← `AbstractController::Base#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/base.rb:220`) ← `ActionController::Rendering#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:197`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`) ← `ActionController::Rescue#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/rescue.rb:35`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59`) ← `ActionController::ParamsWrapper#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/params_wrapper.rb:257`) ← `AbstractController::Base#process` (`gem:actionpack-8.1.4:lib/abstract_controller/base.rb:145`) ← `ActionView::Rendering#process` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:38`) ← `ActionController::Metal#dispatch` (`gem:actionpack-8.1.4:lib/action_controller/metal.rb:249`) ← `ActionController::Metal.dispatch` (331) ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:64`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` (46) ← `ActionDispatch::Journey::Router#serve` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:30`) ← `ActionDispatch::Journey::Router#recognize` (43) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::Journey::Router#recognize` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:43`) ← `ActionDispatch::Journey::Router#serve` (30) ← `ActionDispatch::Routing::RouteSet#call` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:903`) ← `Rack::TempfileReaper#call` (`gem:rack-3.2.9:lib/rack/tempfile_reaper.rb:16`) ← `Rack::ETag#call` (`gem:rack-3.2.9:lib/rack/etag.rb:28`) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.4:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.4:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.4:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/executor.rb:13`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 0.8% |      10 | `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`) ← `Hash#each` ← `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`) ← `Nokogiri::XML::Node#children` ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (`gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`) ← `Loofah::Scrubber#traverse` (80) ← `Loofah::ScrubBehavior::Node#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:32`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (52) ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Integer#upto` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:52`) ← `Loofah::ScrubBehavior::Node#scrub!` (32) ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.4:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>:219`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`) ← `Kernel#public_send` ← `ActionView::Base#_run` (`gem:actionview-8.1.4:lib/action_view/base.rb:264`) ← `ActionView::Template#render` (`gem:actionview-8.1.4:lib/action_view/template.rb:271`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::Template#instrument_render_template` (`gem:actionview-8.1.4:lib/action_view/template.rb:589`) ← `ActionView::Template#render` (271) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58`) ← `ActionView::TemplateRenderer#render_with_layout` (71) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_with_layout` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:71`) ← `ActionView::TemplateRenderer#render_template` (58) ← `ActionView::TemplateRenderer#render` (5) ← `ActionView::Renderer#render_template_to_object` (`gem:actionview-8.1.4:lib/action_view/renderer/renderer.rb:57`) ← `ActionView::Renderer#render_to_object` (27) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:127`) ← `ActionView::Base#in_rendering_context` (`gem:actionview-8.1.4:lib/action_view/base.rb:295`) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:127`) ← `ActionController::Streaming#_render_template` (`gem:actionpack-8.1.4:lib/action_controller/metal/streaming.rb:172`) ← `ActionView::Rendering#render_to_body` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:119`) ← `ActionController::Rendering#render_to_body` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:191`) ← `ActionController::Renderers#render_to_body` (`gem:actionpack-8.1.4:lib/action_controller/metal/renderers.rb:154`) ← `AbstractController::Rendering#render` (`gem:actionpack-8.1.4:lib/abstract_controller/rendering.rb:26`) ← `ActionController::Rendering#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:171`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:28`) ← `ActiveSupport::Benchmark.realtime` (`gem:activesupport-8.1.4:lib/active_support/benchmark.rb:15`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:28`) ← `ActionController::Instrumentation#cleanup_view_runtime` (99) ← `ActionController::Instrumentation#render` (28) ← `ActionController::ImplicitRender#default_render` (`gem:actionpack-8.1.4:lib/action_controller/metal/implicit_render.rb:37`) ← `ActionController::BasicImplicitRender#send_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/basic_implicit_render.rb:7`) ← `AbstractController::Base#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/base.rb:220`) ← `ActionController::Rendering#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:197`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`) ← `ActionController::Rescue#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/rescue.rb:35`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59`) ← `ActionController::ParamsWrapper#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/params_wrapper.rb:257`) ← `AbstractController::Base#process` (`gem:actionpack-8.1.4:lib/abstract_controller/base.rb:145`) ← `ActionView::Rendering#process` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:38`) ← `ActionController::Metal#dispatch` (`gem:actionpack-8.1.4:lib/action_controller/metal.rb:249`) ← `ActionController::Metal.dispatch` (331) ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:64`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` (46) ← `ActionDispatch::Journey::Router#serve` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:30`) ← `ActionDispatch::Journey::Router#recognize` (43) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::Journey::Router#recognize` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:43`) ← `ActionDispatch::Journey::Router#serve` (30) ← `ActionDispatch::Routing::RouteSet#call` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:903`) ← `Rack::TempfileReaper#call` (`gem:rack-3.2.9:lib/rack/tempfile_reaper.rb:16`) ← `Rack::ETag#call` (`gem:rack-3.2.9:lib/rack/etag.rb:28`) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.4:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.4:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.4:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/executor.rb:13`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 0.8% |      10 | `I18n::Backend::Fallbacks#extract_non_symbol_default!` (`gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:97`) ← `I18n::Backend::Fallbacks#translate` (49) ← `I18n::Base#translate_key` (`gem:i18n-1.15.2:lib/i18n.rb:422`) ← `Kernel#catch` ← `I18n::Base#translate_key` (`gem:i18n-1.15.2:lib/i18n.rb:422`) ← `I18n::Base#translate` (241) ← `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:158`) ← `ActiveSupport::NumberHelper::NumberConverter#format_options` (148) ← `ActiveSupport::NumberHelper::NumberConverter#options` (144) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#delimiter_pattern` (`gem:activesupport-8.1.4:lib/active_support/number_helper/number_to_delimited_converter.rb:39`) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (15) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` (10) ← `ActiveSupport::NumberHelper::NumberConverter#execute` (`gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:133`) ← `ActiveSupport::NumberHelper::NumberConverter.convert` (123) ← `ActiveSupport::NumberHelper#number_to_delimited` (`gem:activesupport-8.1.4:lib/active_support/number_helper.rb:264`) ← `Kernel#public_send` ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (`gem:actionview-8.1.4:lib/action_view/helpers/number_helper.rb:130`) ← `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` (155) ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (130) ← `ActionView::Helpers::NumberHelper#number_with_delimiter` (83) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>:219`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`) ← `Kernel#public_send` ← `ActionView::Base#_run` (`gem:actionview-8.1.4:lib/action_view/base.rb:264`) ← `ActionView::Template#render` (`gem:actionview-8.1.4:lib/action_view/template.rb:271`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::Template#instrument_render_template` (`gem:actionview-8.1.4:lib/action_view/template.rb:589`) ← `ActionView::Template#render` (271) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58`) ← `ActionView::TemplateRenderer#render_with_layout` (71) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_with_layout` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:71`) ← `ActionView::TemplateRenderer#render_template` (58) ← `ActionView::TemplateRenderer#render` (5) ← `ActionView::Renderer#render_template_to_object` (`gem:actionview-8.1.4:lib/action_view/renderer/renderer.rb:57`) ← `ActionView::Renderer#render_to_object` (27) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:127`) ← `ActionView::Base#in_rendering_context` (`gem:actionview-8.1.4:lib/action_view/base.rb:295`) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:127`) ← `ActionController::Streaming#_render_template` (`gem:actionpack-8.1.4:lib/action_controller/metal/streaming.rb:172`) ← `ActionView::Rendering#render_to_body` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:119`) ← `ActionController::Rendering#render_to_body` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:191`) ← `ActionController::Renderers#render_to_body` (`gem:actionpack-8.1.4:lib/action_controller/metal/renderers.rb:154`) ← `AbstractController::Rendering#render` (`gem:actionpack-8.1.4:lib/abstract_controller/rendering.rb:26`) ← `ActionController::Rendering#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:171`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:28`) ← `ActiveSupport::Benchmark.realtime` (`gem:activesupport-8.1.4:lib/active_support/benchmark.rb:15`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:28`) ← `ActionController::Instrumentation#cleanup_view_runtime` (99) ← `ActionController::Instrumentation#render` (28) ← `ActionController::ImplicitRender#default_render` (`gem:actionpack-8.1.4:lib/action_controller/metal/implicit_render.rb:37`) ← `ActionController::BasicImplicitRender#send_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/basic_implicit_render.rb:7`) ← `AbstractController::Base#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/base.rb:220`) ← `ActionController::Rendering#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:197`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`) ← `ActionController::Rescue#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/rescue.rb:35`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59`) ← `ActionController::ParamsWrapper#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/params_wrapper.rb:257`) ← `AbstractController::Base#process` (`gem:actionpack-8.1.4:lib/abstract_controller/base.rb:145`) ← `ActionView::Rendering#process` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:38`) ← `ActionController::Metal#dispatch` (`gem:actionpack-8.1.4:lib/action_controller/metal.rb:249`) ← `ActionController::Metal.dispatch` (331) ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:64`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` (46) ← `ActionDispatch::Journey::Router#serve` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:30`) ← `ActionDispatch::Journey::Router#recognize` (43) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::Journey::Router#recognize` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:43`) ← `ActionDispatch::Journey::Router#serve` (30) ← `ActionDispatch::Routing::RouteSet#call` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:903`) ← `Rack::TempfileReaper#call` (`gem:rack-3.2.9:lib/rack/tempfile_reaper.rb:16`) ← `Rack::ETag#call` (`gem:rack-3.2.9:lib/rack/etag.rb:28`) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.4:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.4:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.4:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/executor.rb:13`)                                                                                                                                                                                    |
| 0.8% |      10 | `String#split` ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (`gem:activesupport-8.1.4:lib/active_support/number_helper/number_to_delimited_converter.rb:15`) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` (10) ← `ActiveSupport::NumberHelper::NumberConverter#execute` (`gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:133`) ← `ActiveSupport::NumberHelper::NumberConverter.convert` (123) ← `ActiveSupport::NumberHelper#number_to_delimited` (`gem:activesupport-8.1.4:lib/active_support/number_helper.rb:264`) ← `Kernel#public_send` ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (`gem:actionview-8.1.4:lib/action_view/helpers/number_helper.rb:130`) ← `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` (155) ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (130) ← `ActionView::Helpers::NumberHelper#number_with_delimiter` (83) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>:219`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`) ← `Kernel#public_send` ← `ActionView::Base#_run` (`gem:actionview-8.1.4:lib/action_view/base.rb:264`) ← `ActionView::Template#render` (`gem:actionview-8.1.4:lib/action_view/template.rb:271`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::Template#instrument_render_template` (`gem:actionview-8.1.4:lib/action_view/template.rb:589`) ← `ActionView::Template#render` (271) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58`) ← `ActionView::TemplateRenderer#render_with_layout` (71) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_with_layout` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:71`) ← `ActionView::TemplateRenderer#render_template` (58) ← `ActionView::TemplateRenderer#render` (5) ← `ActionView::Renderer#render_template_to_object` (`gem:actionview-8.1.4:lib/action_view/renderer/renderer.rb:57`) ← `ActionView::Renderer#render_to_object` (27) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:127`) ← `ActionView::Base#in_rendering_context` (`gem:actionview-8.1.4:lib/action_view/base.rb:295`) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:127`) ← `ActionController::Streaming#_render_template` (`gem:actionpack-8.1.4:lib/action_controller/metal/streaming.rb:172`) ← `ActionView::Rendering#render_to_body` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:119`) ← `ActionController::Rendering#render_to_body` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:191`) ← `ActionController::Renderers#render_to_body` (`gem:actionpack-8.1.4:lib/action_controller/metal/renderers.rb:154`) ← `AbstractController::Rendering#render` (`gem:actionpack-8.1.4:lib/abstract_controller/rendering.rb:26`) ← `ActionController::Rendering#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:171`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:28`) ← `ActiveSupport::Benchmark.realtime` (`gem:activesupport-8.1.4:lib/active_support/benchmark.rb:15`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:28`) ← `ActionController::Instrumentation#cleanup_view_runtime` (99) ← `ActionController::Instrumentation#render` (28) ← `ActionController::ImplicitRender#default_render` (`gem:actionpack-8.1.4:lib/action_controller/metal/implicit_render.rb:37`) ← `ActionController::BasicImplicitRender#send_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/basic_implicit_render.rb:7`) ← `AbstractController::Base#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/base.rb:220`) ← `ActionController::Rendering#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:197`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`) ← `ActionController::Rescue#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/rescue.rb:35`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59`) ← `ActionController::ParamsWrapper#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/params_wrapper.rb:257`) ← `AbstractController::Base#process` (`gem:actionpack-8.1.4:lib/abstract_controller/base.rb:145`) ← `ActionView::Rendering#process` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:38`) ← `ActionController::Metal#dispatch` (`gem:actionpack-8.1.4:lib/action_controller/metal.rb:249`) ← `ActionController::Metal.dispatch` (331) ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:64`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` (46) ← `ActionDispatch::Journey::Router#serve` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:30`) ← `ActionDispatch::Journey::Router#recognize` (43) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::Journey::Router#recognize` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:43`) ← `ActionDispatch::Journey::Router#serve` (30) ← `ActionDispatch::Routing::RouteSet#call` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:903`) ← `Rack::TempfileReaper#call` (`gem:rack-3.2.9:lib/rack/tempfile_reaper.rb:16`) ← `Rack::ETag#call` (`gem:rack-3.2.9:lib/rack/etag.rb:28`) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.4:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.4:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.4:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/executor.rb:13`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 0.8% |       9 | `I18n::Backend::Fallbacks#translate` (`gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`) ← `Kernel#catch` ← `I18n::Backend::Fallbacks#translate` (`gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`) ← `Array#each` (`<internal:array>:219`) ← `I18n::Backend::Fallbacks#translate` (`gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`) ← `I18n::Base#translate_key` (`gem:i18n-1.15.2:lib/i18n.rb:422`) ← `Kernel#catch` ← `I18n::Base#translate_key` (`gem:i18n-1.15.2:lib/i18n.rb:422`) ← `I18n::Base#translate` (241) ← `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:158`) ← `ActiveSupport::NumberHelper::NumberConverter#format_options` (148) ← `ActiveSupport::NumberHelper::NumberConverter#options` (144) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#delimiter_pattern` (`gem:activesupport-8.1.4:lib/active_support/number_helper/number_to_delimited_converter.rb:39`) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (15) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` (10) ← `ActiveSupport::NumberHelper::NumberConverter#execute` (`gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:133`) ← `ActiveSupport::NumberHelper::NumberConverter.convert` (123) ← `ActiveSupport::NumberHelper#number_to_delimited` (`gem:activesupport-8.1.4:lib/active_support/number_helper.rb:264`) ← `Kernel#public_send` ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (`gem:actionview-8.1.4:lib/action_view/helpers/number_helper.rb:130`) ← `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` (155) ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (130) ← `ActionView::Helpers::NumberHelper#number_with_delimiter` (83) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>:219`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`) ← `Kernel#public_send` ← `ActionView::Base#_run` (`gem:actionview-8.1.4:lib/action_view/base.rb:264`) ← `ActionView::Template#render` (`gem:actionview-8.1.4:lib/action_view/template.rb:271`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::Template#instrument_render_template` (`gem:actionview-8.1.4:lib/action_view/template.rb:589`) ← `ActionView::Template#render` (271) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58`) ← `ActionView::TemplateRenderer#render_with_layout` (71) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_with_layout` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:71`) ← `ActionView::TemplateRenderer#render_template` (58) ← `ActionView::TemplateRenderer#render` (5) ← `ActionView::Renderer#render_template_to_object` (`gem:actionview-8.1.4:lib/action_view/renderer/renderer.rb:57`) ← `ActionView::Renderer#render_to_object` (27) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:127`) ← `ActionView::Base#in_rendering_context` (`gem:actionview-8.1.4:lib/action_view/base.rb:295`) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:127`) ← `ActionController::Streaming#_render_template` (`gem:actionpack-8.1.4:lib/action_controller/metal/streaming.rb:172`) ← `ActionView::Rendering#render_to_body` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:119`) ← `ActionController::Rendering#render_to_body` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:191`) ← `ActionController::Renderers#render_to_body` (`gem:actionpack-8.1.4:lib/action_controller/metal/renderers.rb:154`) ← `AbstractController::Rendering#render` (`gem:actionpack-8.1.4:lib/abstract_controller/rendering.rb:26`) ← `ActionController::Rendering#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:171`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:28`) ← `ActiveSupport::Benchmark.realtime` (`gem:activesupport-8.1.4:lib/active_support/benchmark.rb:15`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:28`) ← `ActionController::Instrumentation#cleanup_view_runtime` (99) ← `ActionController::Instrumentation#render` (28) ← `ActionController::ImplicitRender#default_render` (`gem:actionpack-8.1.4:lib/action_controller/metal/implicit_render.rb:37`) ← `ActionController::BasicImplicitRender#send_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/basic_implicit_render.rb:7`) ← `AbstractController::Base#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/base.rb:220`) ← `ActionController::Rendering#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:197`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`) ← `ActionController::Rescue#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/rescue.rb:35`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59`) ← `ActionController::ParamsWrapper#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/params_wrapper.rb:257`) ← `AbstractController::Base#process` (`gem:actionpack-8.1.4:lib/abstract_controller/base.rb:145`) ← `ActionView::Rendering#process` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:38`) ← `ActionController::Metal#dispatch` (`gem:actionpack-8.1.4:lib/action_controller/metal.rb:249`) ← `ActionController::Metal.dispatch` (331) ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:64`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` (46) ← `ActionDispatch::Journey::Router#serve` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:30`) ← `ActionDispatch::Journey::Router#recognize` (43) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::Journey::Router#recognize` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:43`) ← `ActionDispatch::Journey::Router#serve` (30) ← `ActionDispatch::Routing::RouteSet#call` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:903`) ← `Rack::TempfileReaper#call` (`gem:rack-3.2.9:lib/rack/tempfile_reaper.rb:16`) ← `Rack::ETag#call` (`gem:rack-3.2.9:lib/rack/etag.rb:28`) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.4:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.4:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.4:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/executor.rb:13`) |
| 0.8% |       9 | `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`) ← `Hash#each` ← `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`) ← `Nokogiri::XML::DocumentFragment.native_new` ← `Nokogiri::XML::DocumentFragment.new` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:42`) ← `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:171`) ← `Loofah.html5_fragment` (`gem:loofah-2.25.3:lib/loofah.rb:102`) ← `Rails::HTML::Concern::Parser::HTML5#parse_fragment` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:55`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.4:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>:219`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`) ← `Kernel#public_send` ← `ActionView::Base#_run` (`gem:actionview-8.1.4:lib/action_view/base.rb:264`) ← `ActionView::Template#render` (`gem:actionview-8.1.4:lib/action_view/template.rb:271`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::Template#instrument_render_template` (`gem:actionview-8.1.4:lib/action_view/template.rb:589`) ← `ActionView::Template#render` (271) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58`) ← `ActionView::TemplateRenderer#render_with_layout` (71) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_with_layout` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:71`) ← `ActionView::TemplateRenderer#render_template` (58) ← `ActionView::TemplateRenderer#render` (5) ← `ActionView::Renderer#render_template_to_object` (`gem:actionview-8.1.4:lib/action_view/renderer/renderer.rb:57`) ← `ActionView::Renderer#render_to_object` (27) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:127`) ← `ActionView::Base#in_rendering_context` (`gem:actionview-8.1.4:lib/action_view/base.rb:295`) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:127`) ← `ActionController::Streaming#_render_template` (`gem:actionpack-8.1.4:lib/action_controller/metal/streaming.rb:172`) ← `ActionView::Rendering#render_to_body` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:119`) ← `ActionController::Rendering#render_to_body` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:191`) ← `ActionController::Renderers#render_to_body` (`gem:actionpack-8.1.4:lib/action_controller/metal/renderers.rb:154`) ← `AbstractController::Rendering#render` (`gem:actionpack-8.1.4:lib/abstract_controller/rendering.rb:26`) ← `ActionController::Rendering#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:171`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:28`) ← `ActiveSupport::Benchmark.realtime` (`gem:activesupport-8.1.4:lib/active_support/benchmark.rb:15`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:28`) ← `ActionController::Instrumentation#cleanup_view_runtime` (99) ← `ActionController::Instrumentation#render` (28) ← `ActionController::ImplicitRender#default_render` (`gem:actionpack-8.1.4:lib/action_controller/metal/implicit_render.rb:37`) ← `ActionController::BasicImplicitRender#send_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/basic_implicit_render.rb:7`) ← `AbstractController::Base#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/base.rb:220`) ← `ActionController::Rendering#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:197`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`) ← `ActionController::Rescue#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/rescue.rb:35`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59`) ← `ActionController::ParamsWrapper#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/params_wrapper.rb:257`) ← `AbstractController::Base#process` (`gem:actionpack-8.1.4:lib/abstract_controller/base.rb:145`) ← `ActionView::Rendering#process` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:38`) ← `ActionController::Metal#dispatch` (`gem:actionpack-8.1.4:lib/action_controller/metal.rb:249`) ← `ActionController::Metal.dispatch` (331) ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:64`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` (46) ← `ActionDispatch::Journey::Router#serve` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:30`) ← `ActionDispatch::Journey::Router#recognize` (43) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::Journey::Router#recognize` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:43`) ← `ActionDispatch::Journey::Router#serve` (30) ← `ActionDispatch::Routing::RouteSet#call` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:903`) ← `Rack::TempfileReaper#call` (`gem:rack-3.2.9:lib/rack/tempfile_reaper.rb:16`) ← `Rack::ETag#call` (`gem:rack-3.2.9:lib/rack/etag.rb:28`) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.4:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.4:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.4:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/executor.rb:13`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 0.8% |       9 | `Nokogiri::HTML5::DocumentFragment#initialize` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/document_fragment.rb:146`) ← `Nokogiri::XML::DocumentFragment.new` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:42`) ← `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:171`) ← `Loofah.html5_fragment` (`gem:loofah-2.25.3:lib/loofah.rb:102`) ← `Rails::HTML::Concern::Parser::HTML5#parse_fragment` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:55`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.4:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>:219`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`) ← `Kernel#public_send` ← `ActionView::Base#_run` (`gem:actionview-8.1.4:lib/action_view/base.rb:264`) ← `ActionView::Template#render` (`gem:actionview-8.1.4:lib/action_view/template.rb:271`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::Template#instrument_render_template` (`gem:actionview-8.1.4:lib/action_view/template.rb:589`) ← `ActionView::Template#render` (271) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58`) ← `ActionView::TemplateRenderer#render_with_layout` (71) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_with_layout` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:71`) ← `ActionView::TemplateRenderer#render_template` (58) ← `ActionView::TemplateRenderer#render` (5) ← `ActionView::Renderer#render_template_to_object` (`gem:actionview-8.1.4:lib/action_view/renderer/renderer.rb:57`) ← `ActionView::Renderer#render_to_object` (27) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:127`) ← `ActionView::Base#in_rendering_context` (`gem:actionview-8.1.4:lib/action_view/base.rb:295`) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:127`) ← `ActionController::Streaming#_render_template` (`gem:actionpack-8.1.4:lib/action_controller/metal/streaming.rb:172`) ← `ActionView::Rendering#render_to_body` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:119`) ← `ActionController::Rendering#render_to_body` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:191`) ← `ActionController::Renderers#render_to_body` (`gem:actionpack-8.1.4:lib/action_controller/metal/renderers.rb:154`) ← `AbstractController::Rendering#render` (`gem:actionpack-8.1.4:lib/abstract_controller/rendering.rb:26`) ← `ActionController::Rendering#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:171`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:28`) ← `ActiveSupport::Benchmark.realtime` (`gem:activesupport-8.1.4:lib/active_support/benchmark.rb:15`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:28`) ← `ActionController::Instrumentation#cleanup_view_runtime` (99) ← `ActionController::Instrumentation#render` (28) ← `ActionController::ImplicitRender#default_render` (`gem:actionpack-8.1.4:lib/action_controller/metal/implicit_render.rb:37`) ← `ActionController::BasicImplicitRender#send_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/basic_implicit_render.rb:7`) ← `AbstractController::Base#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/base.rb:220`) ← `ActionController::Rendering#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:197`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`) ← `ActionController::Rescue#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/rescue.rb:35`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59`) ← `ActionController::ParamsWrapper#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/params_wrapper.rb:257`) ← `AbstractController::Base#process` (`gem:actionpack-8.1.4:lib/abstract_controller/base.rb:145`) ← `ActionView::Rendering#process` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:38`) ← `ActionController::Metal#dispatch` (`gem:actionpack-8.1.4:lib/action_controller/metal.rb:249`) ← `ActionController::Metal.dispatch` (331) ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:64`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` (46) ← `ActionDispatch::Journey::Router#serve` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:30`) ← `ActionDispatch::Journey::Router#recognize` (43) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::Journey::Router#recognize` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:43`) ← `ActionDispatch::Journey::Router#serve` (30) ← `ActionDispatch::Routing::RouteSet#call` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:903`) ← `Rack::TempfileReaper#call` (`gem:rack-3.2.9:lib/rack/tempfile_reaper.rb:16`) ← `Rack::ETag#call` (`gem:rack-3.2.9:lib/rack/etag.rb:28`) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.4:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.4:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.4:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/executor.rb:13`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 0.8% |       9 | `String#gsub` ← `Loofah::HTML5::Scrub.decode_numeric_character_references` (`gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:265`) ← `Loofah::HTML5::Scrub.allowed_uri?` (230) ← `Loofah::HTML5::Scrub.scrub_uri_attribute` (285) ← `Loofah::HTML5::Scrub.scrub_attribute_value` (110) ← `Rails::HTML::PermitScrubber#scrub_attribute` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:162`) ← `Rails::HTML::PermitScrubber#scrub_attributes` (112) ← `Array#each` (`<internal:array>:219`) ← `Rails::HTML::PermitScrubber#scrub_attributes` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112`) ← `Rails::HTML::PermitScrubber#scrub` (66) ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (`gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`) ← `Loofah::Scrubber#traverse` (80) ← `Loofah::ScrubBehavior::Node#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:32`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (52) ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Integer#upto` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:52`) ← `Loofah::ScrubBehavior::Node#scrub!` (32) ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.4:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>:219`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`) ← `Kernel#public_send` ← `ActionView::Base#_run` (`gem:actionview-8.1.4:lib/action_view/base.rb:264`) ← `ActionView::Template#render` (`gem:actionview-8.1.4:lib/action_view/template.rb:271`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::Template#instrument_render_template` (`gem:actionview-8.1.4:lib/action_view/template.rb:589`) ← `ActionView::Template#render` (271) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58`) ← `ActionView::TemplateRenderer#render_with_layout` (71) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_with_layout` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:71`) ← `ActionView::TemplateRenderer#render_template` (58) ← `ActionView::TemplateRenderer#render` (5) ← `ActionView::Renderer#render_template_to_object` (`gem:actionview-8.1.4:lib/action_view/renderer/renderer.rb:57`) ← `ActionView::Renderer#render_to_object` (27) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:127`) ← `ActionView::Base#in_rendering_context` (`gem:actionview-8.1.4:lib/action_view/base.rb:295`) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:127`) ← `ActionController::Streaming#_render_template` (`gem:actionpack-8.1.4:lib/action_controller/metal/streaming.rb:172`) ← `ActionView::Rendering#render_to_body` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:119`) ← `ActionController::Rendering#render_to_body` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:191`) ← `ActionController::Renderers#render_to_body` (`gem:actionpack-8.1.4:lib/action_controller/metal/renderers.rb:154`) ← `AbstractController::Rendering#render` (`gem:actionpack-8.1.4:lib/abstract_controller/rendering.rb:26`) ← `ActionController::Rendering#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:171`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:28`) ← `ActiveSupport::Benchmark.realtime` (`gem:activesupport-8.1.4:lib/active_support/benchmark.rb:15`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:28`) ← `ActionController::Instrumentation#cleanup_view_runtime` (99) ← `ActionController::Instrumentation#render` (28) ← `ActionController::ImplicitRender#default_render` (`gem:actionpack-8.1.4:lib/action_controller/metal/implicit_render.rb:37`) ← `ActionController::BasicImplicitRender#send_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/basic_implicit_render.rb:7`) ← `AbstractController::Base#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/base.rb:220`) ← `ActionController::Rendering#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:197`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`) ← `ActionController::Rescue#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/rescue.rb:35`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59`) ← `ActionController::ParamsWrapper#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/params_wrapper.rb:257`) ← `AbstractController::Base#process` (`gem:actionpack-8.1.4:lib/abstract_controller/base.rb:145`) ← `ActionView::Rendering#process` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:38`) ← `ActionController::Metal#dispatch` (`gem:actionpack-8.1.4:lib/action_controller/metal.rb:249`) ← `ActionController::Metal.dispatch` (331) ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:64`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` (46) ← `ActionDispatch::Journey::Router#serve` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:30`) ← `ActionDispatch::Journey::Router#recognize` (43) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::Journey::Router#recognize` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:43`) ← `ActionDispatch::Journey::Router#serve` (30) ← `ActionDispatch::Routing::RouteSet#call` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:903`) ← `Rack::TempfileReaper#call` (`gem:rack-3.2.9:lib/rack/tempfile_reaper.rb:16`) ← `Rack::ETag#call` (`gem:rack-3.2.9:lib/rack/etag.rb:28`) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.4:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.4:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.4:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/executor.rb:13`)                                                                                                                                                                                                                                                 |

# Allocation sample profile

Collected 1,699 samples in a 2.02s recording.

| Category         |     % | Allocation samples |
| ---------------- | ----: | -----------------: |
| Native           | 54.4% |                925 |
| Third-party      | 42.4% |                721 |
| Ours             |  2.9% |                 49 |
| Standard library |  0.2% |                  4 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
└── … 1,694 samples (99.7%) ActionDispatch::Executor#call at gem:actionpack-8.1.4:lib/action_dispatch/middleware/executor.rb:13
    └── … 1,682 samples (99.0%) AbstractController::Callbacks#process_action at gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265
        └── … 1,677 samples (98.7%) ActionView::TemplateRenderer#render_template at gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58
            ├── … 1,653 samples (97.3%) Kernel#public_send
            │   ├── 1,240 samples (73.0%, self 2.9%) #<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144 at app/views/statuses/index.html.erb
            │   │   ├── … 1,035 samples (60.9%) ActionView::Helpers::SanitizeHelper#sanitize at gem:actionview-8.1.4:lib/action_view/helpers/sanitize_helper.rb:117
            │   │   │   ├── 1,017 samples (59.9%) Rails::HTML::Concern::ComposedSanitize#sanitize at gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:39
            │   │   │   │   ├── 603 samples (35.5%) Rails::HTML::Concern::Scrubber::SafeList#scrub at 160
            │   │   │   │   │   ├── 578 samples (34.0%, self 0.9%) Loofah::ScrubBehavior::Node#scrub! at gem:loofah-2.25.3:lib/loofah/concerns.rb:32
            │   │   │   │   │   │   ├── … 503 samples (29.6%) Loofah::Scrubber#traverse at gem:loofah-2.25.3:lib/loofah/scrubber.rb:80
            │   │   │   │   │   │   │   └── 503 samples (29.6%, self 1.3%) Loofah::Scrubber#traverse_conditionally_bottom_up at 131
            │   │   │   │   │   │   │       ├── … 386 samples (22.7%) Rails::HTML::PermitScrubber#scrub at gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:66
            │   │   │   │   │   │   │       │   ├── 326 samples (19.2%, self 1.6%) Rails::HTML::PermitScrubber#scrub_attributes at 112
            │   │   │   │   │   │   │       │   │   ├── … 179 samples (10.5%) Rails::HTML::PermitScrubber#scrub_attribute at gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:162
            │   │   │   │   │   │   │       │   │   │   ├── 93 samples (5.5%) Loofah::HTML5::Scrub.scrub_attribute_value at gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:110
            │   │   │   │   │   │   │       │   │   │   │   └── 86 samples (5.1%) Loofah::HTML5::Scrub.scrub_uri_attribute at 285
            │   │   │   │   │   │   │       │   │   │   │       └── 76 samples (4.5%) Loofah::HTML5::Scrub.allowed_uri? at 230
            │   │   │   │   │   │   │       │   │   │   │           ├── 40 samples (2.4%, self 3.6% globally) String#split
            │   │   │   │   │   │   │       │   │   │   │           └── 36 samples (2.1%) 4 more callees, led by (0.6%) CGI::Escape#unescapeHTML
            │   │   │   │   │   │   │       │   │   │   ├── 69 samples (4.1%, self 0.7%) Loofah::HTML5::Scrub.force_correct_attribute_escaping! at gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:299
            │   │   │   │   │   │   │       │   │   │   │   ├── … 24 samples (1.4%, self 3.8% globally) Nokogiri::XML::Node#node_name
            │   │   │   │   │   │   │       │   │   │   │   └── 33 samples (1.9%) 3 more callees, led by (0.8%) Nokogiri::XML::Node#content
            │   │   │   │   │   │   │       │   │   │   └── 17 samples (1.0%, self 0.8%) Loofah::HTML5::Scrub.prefixed_attribute_name at gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:99
            │   │   │   │   │   │   │       │   │   ├── 64 samples (3.8%, self 1.4%, self 2.5% globally) Nokogiri::XML::Node#attribute_nodes
            │   │   │   │   │   │   │       │   │   │   └── 41 samples (2.4%) Nokogiri::XML::Document#decorate at gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410 …
            │   │   │   │   │   │   │       │   │   └── 56 samples (3.3%) 2 more callees, led by (2.2%) Rails::HTML::PermitScrubber#scrub_css_attribute at 128
            │   │   │   │   │   │   │       │   └── 54 samples (3.2%) 3 more callees, led by (1.6%) Loofah::HTML5::Scrub.cdata_needs_escaping? at gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:320
            │   │   │   │   │   │   │       ├── … 62 samples (3.6%, self 0.9%, self 2.2% globally) Nokogiri::XML::Node#children
            │   │   │   │   │   │   │       │   └── 46 samples (2.7%, self 2.1% globally) Nokogiri::XML::Document#decorate at gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410
            │   │   │   │   │   │   │       │       └── … 39 samples (2.3%) Kernel#extend
            │   │   │   │   │   │   │       │           └── 39 samples (2.3%, self 5.7% globally) Module#extend_object
            │   │   │   │   │   │   │       └── … 33 samples (1.9%, self 3.4% globally) Nokogiri::XML::NodeSet#each at gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233
            │   │   │   │   │   │   └── 60 samples (3.5%) 2 more callees, led by (2.1%) Loofah::ScrubBehavior::NodeSet#scrub! at 52
            │   │   │   │   │   └── 17 samples (1.0%) 3 more callees, led by (0.4%) Class#new
            │   │   │   │   └── 414 samples (24.4%) 2 more callees, led by (16.5%) Rails::HTML::Concern::Serializer::UTF8Encode#serialize at 191
            │   │   │   └── 18 samples (1.1%) String#html_safe at gem:activesupport-8.1.4:lib/active_support/core_ext/string/output_safety.rb:241 …
            │   │   └── 156 samples (9.2%) 4 more callees, led by (4.2%) #define_url_helper at gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:334
            │   └── … 413 samples (24.3%) ActiveSupport::NumberHelper#number_to_delimited at gem:activesupport-8.1.4:lib/active_support/number_helper.rb:264
            │       └── 413 samples (24.3%) ActiveSupport::NumberHelper::NumberConverter.convert at gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:123 …
            └── 21 samples (1.2%) 2 more callees, led by (1.1%) ActionView::TemplateRenderer#render_with_layout at 71
```

## Hottest functions

### Self allocation samples

Functions with the most samples collected within the function body, excluding callees.

|    % | Allocation samples | Function                                                                                   | Location                                                                                       |
| ---: | -----------------: | ------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| 5.7% |                 96 | `Module#extend_object`                                                                     | `<unknown>`                                                                                    |
| 3.8% |                 64 | `Nokogiri::XML::Node#node_name`                                                            | `<unknown>`                                                                                    |
| 3.6% |                 61 | `String#split`                                                                             | `<unknown>`                                                                                    |
| 3.4% |                 58 | `Nokogiri::XML::NodeSet#each`                                                              | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`                       |
| 2.9% |                 49 | `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` | `app/views/statuses/index.html.erb`                                                            |
| 2.8% |                 48 | `Hash#merge`                                                                               | `<unknown>`                                                                                    |
| 2.7% |                 46 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`                            | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_to_delimited_converter.rb:15` |
| 2.7% |                 46 | `Kernel#dup`                                                                               | `<unknown>`                                                                                    |
| 2.5% |                 43 | `String.new`                                                                               | `<unknown>`                                                                                    |
| 2.5% |                 42 | `Nokogiri::XML::Node#attribute_nodes`                                                      | `<unknown>`                                                                                    |
| 2.2% |                 38 | `String#gsub`                                                                              | `<unknown>`                                                                                    |
| 2.2% |                 37 | `Nokogiri::XML::Node#children`                                                             | `<unknown>`                                                                                    |
| 2.2% |                 37 | `Hash#transform_keys`                                                                      | `<unknown>`                                                                                    |
| 2.1% |                 35 | `Nokogiri::XML::Document#decorate`                                                         | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`                       |
| 1.9% |                 32 | `Array#join`                                                                               | `<unknown>`                                                                                    |
| 1.9% |                 32 | `String#encode`                                                                            | `<unknown>`                                                                                    |
| 1.8% |                 31 | `I18n::Backend::Fallbacks#translate`                                                       | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`                                             |
| 1.8% |                 31 | `Enumerable#map`                                                                           | `<unknown>`                                                                                    |
| 1.7% |                 29 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options`                         | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:158`             |
| 1.6% |                 28 | `Class#new`                                                                                | `<unknown>`                                                                                    |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|    % | Allocation samples | Function                              | Location    |
| ---: | -----------------: | ------------------------------------- | ----------- |
| 5.7% |                 96 | `Module#extend_object`                | `<unknown>` |
| 3.8% |                 64 | `Nokogiri::XML::Node#node_name`       | `<unknown>` |
| 3.6% |                 61 | `String#split`                        | `<unknown>` |
| 2.8% |                 48 | `Hash#merge`                          | `<unknown>` |
| 2.7% |                 46 | `Kernel#dup`                          | `<unknown>` |
| 2.5% |                 43 | `String.new`                          | `<unknown>` |
| 2.5% |                 42 | `Nokogiri::XML::Node#attribute_nodes` | `<unknown>` |
| 2.2% |                 38 | `String#gsub`                         | `<unknown>` |
| 2.2% |                 37 | `Nokogiri::XML::Node#children`        | `<unknown>` |
| 2.2% |                 37 | `Hash#transform_keys`                 | `<unknown>` |
| 1.9% |                 32 | `Array#join`                          | `<unknown>` |
| 1.9% |                 32 | `String#encode`                       | `<unknown>` |
| 1.8% |                 31 | `Enumerable#map`                      | `<unknown>` |
| 1.6% |                 28 | `Class#new`                           | `<unknown>` |
| 1.6% |                 27 | `Enumerable#detect`                   | `<unknown>` |
| 1.3% |                 22 | `Enumerable#inject`                   | `<unknown>` |
| 1.2% |                 20 | `Nokogiri::HTML4::Document.new`       | `<unknown>` |
| 1.1% |                 19 | `Hash#except`                         | `<unknown>` |
| 1.1% |                 18 | `Nokogiri::XML::Node#content`         | `<unknown>` |
| 1.1% |                 18 | `Kernel#lambda`                       | `<unknown>` |

##### Third-party

|    % | Allocation samples | Function                                                           | Location                                                                                       |
| ---: | -----------------: | ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| 3.4% |                 58 | `Nokogiri::XML::NodeSet#each`                                      | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`                       |
| 2.7% |                 46 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`    | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_to_delimited_converter.rb:15` |
| 2.1% |                 35 | `Nokogiri::XML::Document#decorate`                                 | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`                       |
| 1.8% |                 31 | `I18n::Backend::Fallbacks#translate`                               | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`                                             |
| 1.7% |                 29 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:158`             |
| 1.6% |                 28 | `Nokogiri::HTML5::Node#write_to`                                   | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:39`                          |
| 1.6% |                 27 | `Rails::HTML::PermitScrubber#scrub_attributes`                     | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112`                               |
| 1.3% |                 22 | `Loofah::Scrubber#traverse_conditionally_bottom_up`                | `gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`                                                 |
| 1.2% |                 20 | `Nokogiri::XML::NodeSet#to_html`                                   | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343`                       |
| 1.2% |                 20 | `Rails::HTML::Sanitizer#properly_encode`                           | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:32`                                |
| 1.1% |                 19 | `Loofah::ScrubBehavior::NodeSet#scrub!`                            | `gem:loofah-2.25.3:lib/loofah/concerns.rb:52`                                                  |
| 1.1% |                 18 | `I18n::Backend::Base#translate`                                    | `gem:i18n-1.15.2:lib/i18n/backend/base.rb:28`                                                  |
| 1.0% |                 17 | `I18n::Base#normalize_keys`                                        | `gem:i18n-1.15.2:lib/i18n.rb:393`                                                              |
| 0.9% |                 16 | `ActionView::Helpers::NumberHelper#number_with_delimiter`          | `gem:actionview-8.1.4:lib/action_view/helpers/number_helper.rb:83`                             |
| 0.9% |                 15 | `Nokogiri::XML::Node#serialize`                                    | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:1417`                          |
| 0.9% |                 15 | `Loofah::ScrubBehavior::Node#scrub!`                               | `gem:loofah-2.25.3:lib/loofah/concerns.rb:32`                                                  |
| 0.8% |                 14 | `Nokogiri::HTML5::DocumentFragment#initialize`                     | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/document_fragment.rb:146`            |
| 0.8% |                 14 | `I18n::Backend::Fallbacks#extract_non_symbol_default!`             | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:97`                                             |
| 0.8% |                 14 | `Loofah::HTML5::Scrub.prefixed_attribute_name`                     | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:99`                                               |
| 0.8% |                 14 | `Nokogiri::XML::Node#cdata?`                                       | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:1267`                          |

##### Ours

|    % | Allocation samples | Function                                                                                   | Location                            |
| ---: | -----------------: | ------------------------------------------------------------------------------------------ | ----------------------------------- |
| 2.9% |                 49 | `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` | `app/views/statuses/index.html.erb` |

#### Lines

Lines with the largest contribution to each function's self samples.

##### `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`)

|    % | Allocation samples | Location                              |
| ---: | -----------------: | ------------------------------------- |
| 4.1% |                  2 | `app/views/statuses/index.html.erb:1` |
| 2.0% |                  1 | `app/views/statuses/index.html.erb:2` |

##### `I18n::Backend::Fallbacks#translate` (`gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`)

|    % | Allocation samples | Location                                           |
| ---: | -----------------: | -------------------------------------------------- |
| 3.2% |                  1 | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:60` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `Module#extend_object` (`<unknown>`)

|      % | Allocation samples | Caller          | Location    |
| -----: | -----------------: | --------------- | ----------- |
| 100.0% |                 96 | `Kernel#extend` | `<unknown>` |

##### `Nokogiri::XML::Node#node_name` (`<unknown>`)

|     % | Allocation samples | Caller                                                   | Location                                                         |
| ----: | -----------------: | -------------------------------------------------------- | ---------------------------------------------------------------- |
| 37.5% |                 24 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:299`                |
| 29.7% |                 19 | `Rails::HTML::PermitScrubber#scrub_attributes`           | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112` |
| 14.1% |                  9 | `Rails::HTML::PermitScrubber#allowed_node?`              | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:83`  |
| 10.9% |                  7 | `Loofah::HTML5::Scrub.scrub_attribute_value`             | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:110`                |
|  4.7% |                  3 | `Loofah::HTML5::Scrub.prefixed_attribute_name`           | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:99`                 |

##### `String#split` (`<unknown>`)

|     % | Allocation samples | Caller                                                          | Location                                                                                       |
| ----: | -----------------: | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 65.6% |                 40 | `Loofah::HTML5::Scrub.allowed_uri?`                             | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:230`                                              |
| 34.4% |                 21 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_to_delimited_converter.rb:15` |

##### `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`)

|     % | Allocation samples | Caller                                              | Location                                       |
| ----: | -----------------: | --------------------------------------------------- | ---------------------------------------------- |
| 50.0% |                 29 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `gem:loofah-2.25.3:lib/loofah/scrubber.rb:131` |
| 29.3% |                 17 | `Integer#upto`                                      | `<unknown>`                                    |
| 13.8% |                  8 | `Loofah::ScrubBehavior::NodeSet#scrub!`             | `gem:loofah-2.25.3:lib/loofah/concerns.rb:52`  |
|  6.9% |                  4 | `Enumerable#map`                                    | `<unknown>`                                    |

##### `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`)

|     % | Allocation samples | Caller               | Location               |
| ----: | -----------------: | -------------------- | ---------------------- |
| 93.9% |                 46 | `Array#each`         | `<internal:array>:219` |
|  6.1% |                  3 | `Kernel#public_send` | `<unknown>`            |

##### `Hash#merge` (`<unknown>`)

|     % | Allocation samples | Caller                                                                                        | Location                                                                           |
| ----: | -----------------: | --------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 56.3% |                 27 | `I18n::Backend::Fallbacks#translate`                                                          | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`                                 |
| 25.0% |                 12 | `ActiveSupport::NumberHelper::NumberConverter#options`                                        | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:144` |
| 18.8% |                  9 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#call` | `gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:212`                |

##### `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (`gem:activesupport-8.1.4:lib/active_support/number_helper/number_to_delimited_converter.rb:15`)

|      % | Allocation samples | Caller                                                            | Location                                                                                       |
| -----: | -----------------: | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 100.0% |                 46 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_to_delimited_converter.rb:10` |

##### `Kernel#dup` (`<unknown>`)

|     % | Allocation samples | Caller                                                                | Location                                                                           |
| ----: | -----------------: | --------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 26.1% |                 12 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options`    | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:158` |
| 23.9% |                 11 | `ActiveSupport::NumberHelper::NumberConverter#default_format_options` | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:152` |
| 17.4% |                  8 | `ActionDispatch::Journey::Format#evaluate`                            | `gem:actionpack-8.1.4:lib/action_dispatch/journey/visitors.rb:39`                  |
| 13.0% |                  6 | `Rails::HTML::PermitScrubber#tags=`                                   | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:58`                    |
| 10.9% |                  5 | `ActionController::UrlFor#url_options`                                | `gem:actionpack-8.1.4:lib/action_controller/metal/url_for.rb:37`                   |

##### `String.new` (`<unknown>`)

|     % | Allocation samples | Caller                                | Location                                                                          |
| ----: | -----------------: | ------------------------------------- | --------------------------------------------------------------------------------- |
| 48.8% |                 21 | `String#html_safe`                    | `gem:activesupport-8.1.4:lib/active_support/core_ext/string/output_safety.rb:241` |
| 46.5% |                 20 | `Nokogiri::XML::Node#serialize`       | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:1417`             |
|  4.7% |                  2 | `ActionView::OutputBuffer#initialize` | `gem:actionview-8.1.4:lib/action_view/buffers.rb:22`                              |

##### `Nokogiri::XML::Node#attribute_nodes` (`<unknown>`)

|     % | Allocation samples | Caller                                                   | Location                                                             |
| ----: | -----------------: | -------------------------------------------------------- | -------------------------------------------------------------------- |
| 54.8% |                 23 | `Rails::HTML::PermitScrubber#scrub_attributes`           | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112`     |
| 28.6% |                 12 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:299`                    |
| 16.7% |                  7 | `Nokogiri::XML::Node#attributes`                         | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:737` |

##### `String#gsub` (`<unknown>`)

|     % | Allocation samples | Caller                                                      | Location                                                              |
| ----: | -----------------: | ----------------------------------------------------------- | --------------------------------------------------------------------- |
| 50.0% |                 19 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape` | `gem:actionpack-8.1.4:lib/action_dispatch/journey/router/utils.rb:72` |
| 28.9% |                 11 | `Loofah::HTML5::Scrub.decode_numeric_character_references`  | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:265`                     |
| 21.1% |                  8 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!`    | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:299`                     |

##### `Nokogiri::XML::Node#children` (`<unknown>`)

|     % | Allocation samples | Caller                                              | Location                                                                          |
| ----: | -----------------: | --------------------------------------------------- | --------------------------------------------------------------------------------- |
| 43.2% |                 16 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`                                    |
| 29.7% |                 11 | `Loofah::ScrubBehavior::Node#scrub!`                | `gem:loofah-2.25.3:lib/loofah/concerns.rb:32`                                     |
| 27.0% |                 10 | `Nokogiri::XML::DocumentFragment#to_html`           | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:138` |

##### `Hash#transform_keys` (`<unknown>`)

|     % | Allocation samples | Caller                | Location                                                              |
| ----: | -----------------: | --------------------- | --------------------------------------------------------------------- |
| 94.6% |                 35 | `Hash#symbolize_keys` | `gem:activesupport-8.1.4:lib/active_support/core_ext/hash/keys.rb:27` |
|  5.4% |                  2 | `Hash#stringify_keys` | `gem:activesupport-8.1.4:lib/active_support/core_ext/hash/keys.rb:10` |

##### `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`)

|      % | Allocation samples | Caller      | Location    |
| -----: | -----------------: | ----------- | ----------- |
| 100.0% |                 35 | `Hash#each` | `<unknown>` |

##### `Array#join` (`<unknown>`)

|     % | Allocation samples | Caller                                                            | Location                                                                                       |
| ----: | -----------------: | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 31.3% |                 10 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`   | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_to_delimited_converter.rb:15` |
| 31.3% |                 10 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_to_delimited_converter.rb:10` |
| 28.1% |                  9 | `ActionDispatch::Journey::Format#evaluate`                        | `gem:actionpack-8.1.4:lib/action_dispatch/journey/visitors.rb:39`                              |
|  6.3% |                  2 | `Nokogiri::XML::NodeSet#to_html`                                  | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343`                       |
|  3.1% |                  1 | `Random::Formatter#uuid`                                          | `rubylib:3.4.11:random/formatter.rb:170`                                                       |

##### `String#encode` (`<unknown>`)

|     % | Allocation samples | Caller                              | Location                                                              |
| ----: | -----------------: | ----------------------------------- | --------------------------------------------------------------------- |
| 78.1% |                 25 | `Nokogiri::HTML5::Node#write_to`    | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:39` |
| 21.9% |                  7 | `Loofah::HTML5::Scrub.allowed_uri?` | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:230`                     |

##### `I18n::Backend::Fallbacks#translate` (`gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`)

|      % | Allocation samples | Caller         | Location    |
| -----: | -----------------: | -------------- | ----------- |
| 100.0% |                 31 | `Kernel#catch` | `<unknown>` |

##### `Enumerable#map` (`<unknown>`)

|     % | Allocation samples | Caller                                              | Location                                                                 |
| ----: | -----------------: | --------------------------------------------------- | ------------------------------------------------------------------------ |
| 96.8% |                 30 | `Nokogiri::XML::NodeSet#to_html`                    | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343` |
|  3.2% |                  1 | `ActiveSupport::Notifications::Fanout#build_handle` | `gem:activesupport-8.1.4:lib/active_support/notifications/fanout.rb:286` |

##### `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:158`)

|      % | Allocation samples | Caller                                                        | Location                                                                           |
| -----: | -----------------: | ------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 100.0% |                 29 | `ActiveSupport::NumberHelper::NumberConverter#format_options` | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:148` |

##### `Class#new` (`<unknown>`)

|     % | Allocation samples | Caller                                                              | Location                                                                           |
| ----: | -----------------: | ------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 39.3% |                 11 | `ActiveSupport::NumberHelper::NumberConverter.convert`              | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:123` |
| 28.6% |                  8 | `Nokogiri::HTML5::Node#write_to`                                    | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:39`              |
| 14.3% |                  4 | `Rails::HTML::Concern::Scrubber::SafeList#scrub`                    | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160`                   |
|  7.1% |                  2 | `ActionView::Template#render`                                       | `gem:actionview-8.1.4:lib/action_view/template.rb:271`                             |
|  3.6% |                  1 | `ActionDispatch::Cookies::EncryptedKeyRotatingCookieJar#initialize` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:653`               |

##### `Nokogiri::HTML5::Node#write_to` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:39`)

|      % | Allocation samples | Caller                          | Location                                                              |
| -----: | -----------------: | ------------------------------- | --------------------------------------------------------------------- |
| 100.0% |                 28 | `Nokogiri::XML::Node#serialize` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:1417` |

##### `Enumerable#detect` (`<unknown>`)

|     % | Allocation samples | Caller                                                 | Location                                           |
| ----: | -----------------: | ------------------------------------------------------ | -------------------------------------------------- |
| 70.4% |                 19 | `I18n::Backend::Fallbacks#extract_non_symbol_default!` | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:97` |
| 29.6% |                  8 | `Array#each`                                           | `<internal:array>:219`                             |

##### `Rails::HTML::PermitScrubber#scrub_attributes` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112`)

|     % | Allocation samples | Caller                              | Location                                                        |
| ----: | -----------------: | ----------------------------------- | --------------------------------------------------------------- |
| 59.3% |                 16 | `Array#each`                        | `<internal:array>:219`                                          |
| 40.7% |                 11 | `Rails::HTML::PermitScrubber#scrub` | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:66` |

##### `Enumerable#inject` (`<unknown>`)

|      % | Allocation samples | Caller                                         | Location                                        |
| -----: | -----------------: | ---------------------------------------------- | ----------------------------------------------- |
| 100.0% |                 22 | `I18n::Backend::Simple::Implementation#lookup` | `gem:i18n-1.15.2:lib/i18n/backend/simple.rb:93` |

##### `Loofah::Scrubber#traverse_conditionally_bottom_up` (`gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`)

|     % | Allocation samples | Caller                                              | Location                                       |
| ----: | -----------------: | --------------------------------------------------- | ---------------------------------------------- |
| 59.1% |                 13 | `Loofah::Scrubber#traverse`                         | `gem:loofah-2.25.3:lib/loofah/scrubber.rb:80`  |
| 40.9% |                  9 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `gem:loofah-2.25.3:lib/loofah/scrubber.rb:131` |

##### `Nokogiri::HTML4::Document.new` (`<unknown>`)

|      % | Allocation samples | Caller                                             | Location                                       |
| -----: | -----------------: | -------------------------------------------------- | ---------------------------------------------- |
| 100.0% |                 20 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse` | `gem:loofah-2.25.3:lib/loofah/concerns.rb:171` |

##### `Nokogiri::XML::NodeSet#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343`)

|     % | Allocation samples | Caller                                    | Location                                                                          |
| ----: | -----------------: | ----------------------------------------- | --------------------------------------------------------------------------------- |
| 90.0% |                 18 | `Nokogiri::XML::DocumentFragment#to_html` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:138` |
| 10.0% |                  2 | `Enumerable#map`                          | `<unknown>`                                                                       |

##### `Rails::HTML::Sanitizer#properly_encode` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:32`)

|      % | Allocation samples | Caller                                                   | Location                                                         |
| -----: | -----------------: | -------------------------------------------------------- | ---------------------------------------------------------------- |
| 100.0% |                 20 | `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:191` |

##### `Hash#except` (`<unknown>`)

|      % | Allocation samples | Caller               | Location                              |
| -----: | -----------------: | -------------------- | ------------------------------------- |
| 100.0% |                 19 | `I18n::Utils.except` | `gem:i18n-1.15.2:lib/i18n/utils.rb:7` |

##### `Loofah::ScrubBehavior::NodeSet#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:52`)

|     % | Allocation samples | Caller                               | Location                                                                 |
| ----: | -----------------: | ------------------------------------ | ------------------------------------------------------------------------ |
| 63.2% |                 12 | `Nokogiri::XML::NodeSet#each`        | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233` |
| 36.8% |                  7 | `Loofah::ScrubBehavior::Node#scrub!` | `gem:loofah-2.25.3:lib/loofah/concerns.rb:32`                            |

##### `Nokogiri::XML::Node#content` (`<unknown>`)

|     % | Allocation samples | Caller                                                   | Location                                          |
| ----: | -----------------: | -------------------------------------------------------- | ------------------------------------------------- |
| 72.2% |                 13 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:299` |
| 27.8% |                  5 | `Loofah::HTML5::Scrub.scrub_uri_attribute`               | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:285` |

##### `Kernel#lambda` (`<unknown>`)

|      % | Allocation samples | Caller                           | Location                                                              |
| -----: | -----------------: | -------------------------------- | --------------------------------------------------------------------- |
| 100.0% |                 18 | `Nokogiri::HTML5::Node#write_to` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:39` |

##### `I18n::Backend::Base#translate` (`gem:i18n-1.15.2:lib/i18n/backend/base.rb:28`)

|      % | Allocation samples | Caller                               | Location                                           |
| -----: | -----------------: | ------------------------------------ | -------------------------------------------------- |
| 100.0% |                 18 | `I18n::Backend::Fallbacks#translate` | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49` |

##### `I18n::Base#normalize_keys` (`gem:i18n-1.15.2:lib/i18n.rb:393`)

|      % | Allocation samples | Caller                                         | Location                                        |
| -----: | -----------------: | ---------------------------------------------- | ----------------------------------------------- |
| 100.0% |                 17 | `I18n::Backend::Simple::Implementation#lookup` | `gem:i18n-1.15.2:lib/i18n/backend/simple.rb:93` |

##### `ActionView::Helpers::NumberHelper#number_with_delimiter` (`gem:actionview-8.1.4:lib/action_view/helpers/number_helper.rb:83`)

|      % | Allocation samples | Caller                                                                                     | Location                            |
| -----: | -----------------: | ------------------------------------------------------------------------------------------ | ----------------------------------- |
| 100.0% |                 16 | `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` | `app/views/statuses/index.html.erb` |

##### `Nokogiri::XML::Node#serialize` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:1417`)

|      % | Allocation samples | Caller                          | Location                                                              |
| -----: | -----------------: | ------------------------------- | --------------------------------------------------------------------- |
| 100.0% |                 15 | `Nokogiri::XML::Node#to_format` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:1676` |

##### `Loofah::ScrubBehavior::Node#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:32`)

|      % | Allocation samples | Caller                                           | Location                                                         |
| -----: | -----------------: | ------------------------------------------------ | ---------------------------------------------------------------- |
| 100.0% |                 15 | `Rails::HTML::Concern::Scrubber::SafeList#scrub` | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160` |

##### `Nokogiri::HTML5::DocumentFragment#initialize` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/document_fragment.rb:146`)

|      % | Allocation samples | Caller                                | Location                                                                         |
| -----: | -----------------: | ------------------------------------- | -------------------------------------------------------------------------------- |
| 100.0% |                 14 | `Nokogiri::XML::DocumentFragment.new` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:42` |

##### `I18n::Backend::Fallbacks#extract_non_symbol_default!` (`gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:97`)

|      % | Allocation samples | Caller                               | Location                                           |
| -----: | -----------------: | ------------------------------------ | -------------------------------------------------- |
| 100.0% |                 14 | `I18n::Backend::Fallbacks#translate` | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49` |

##### `Loofah::HTML5::Scrub.prefixed_attribute_name` (`gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:99`)

|      % | Allocation samples | Caller                                        | Location                                                         |
| -----: | -----------------: | --------------------------------------------- | ---------------------------------------------------------------- |
| 100.0% |                 14 | `Rails::HTML::PermitScrubber#scrub_attribute` | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:162` |

##### `Nokogiri::XML::Node#cdata?` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:1267`)

|      % | Allocation samples | Caller                                       | Location                                          |
| -----: | -----------------: | -------------------------------------------- | ------------------------------------------------- |
| 100.0% |                 14 | `Loofah::HTML5::Scrub.cdata_needs_escaping?` | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:320` |

### Total allocation samples

Functions with the most samples collected within the function and its callees.

|      % | Allocation samples | Function                                 | Location                                                               |
| -----: | -----------------: | ---------------------------------------- | ---------------------------------------------------------------------- |
| 100.0% |              1,699 | `<top (required)>`                       | `profile.rb`                                                           |
| 100.0% |              1,699 | `Kernel#load`                            | `<unknown>`                                                            |
| 100.0% |              1,699 | `block in <main>`                        | `-e:5`                                                                 |
| 100.0% |              1,699 | `Vernier.profile`                        | `gem:vernier-1.12.0:lib/vernier.rb:24`                                 |
| 100.0% |              1,699 | `<main>`                                 | `-e`                                                                   |
|  99.9% |              1,698 | `Rails::Engine#call`                     | `gem:railties-8.1.4:lib/rails/engine.rb:532`                           |
|  99.9% |              1,697 | `ActionDispatch::Static#call`            | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/static.rb:26`     |
|  99.9% |              1,697 | `Rack::Sendfile#call`                    | `gem:rack-3.2.9:lib/rack/sendfile.rb:130`                              |
|  99.9% |              1,697 | `ActionDispatch::SSL#call`               | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/ssl.rb:88`        |
|  99.9% |              1,697 | `ActionDispatch::AssumeSSL#call`         | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/assume_ssl.rb:18` |
|  99.8% |              1,695 | `ActionDispatch::Executor#call`          | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/executor.rb:13`   |
|  99.5% |              1,690 | `Array#each`                             | `<internal:array>:219`                                                 |
|  99.5% |              1,690 | `ActionDispatch::RequestId#call`         | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/request_id.rb:31` |
|  99.5% |              1,690 | `Rack::MethodOverride#call`              | `gem:rack-3.2.9:lib/rack/method_override.rb:19`                        |
|  99.5% |              1,690 | `Rack::Runtime#call`                     | `gem:rack-3.2.9:lib/rack/runtime.rb:22`                                |
|  99.4% |              1,689 | `ActiveSupport::Callbacks#run_callbacks` | `gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`           |
|  99.2% |              1,686 | `Rails::Rack::Logger#call_app`           | `gem:railties-8.1.4:lib/rails/rack/logger.rb:33`                       |
|  99.2% |              1,686 | `Rails::Rack::Logger#call`               | `gem:railties-8.1.4:lib/rails/rack/logger.rb:20`                       |
|  99.2% |              1,686 | `Rails::Rack::SilenceRequest#call`       | `gem:railties-8.1.4:lib/rails/rack/silence_request.rb:27`              |
|  99.2% |              1,686 | `ActionDispatch::RemoteIp#call`          | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/remote_ip.rb:95`  |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|      % | Allocation samples | Function                              | Location    |
| -----: | -----------------: | ------------------------------------- | ----------- |
| 100.0% |              1,699 | `Kernel#load`                         | `<unknown>` |
|  98.2% |              1,668 | `Kernel#public_send`                  | `<unknown>` |
|  40.3% |                684 | `Integer#upto`                        | `<unknown>` |
|  11.9% |                203 | `Kernel#catch`                        | `<unknown>` |
|  11.5% |                196 | `Enumerable#map`                      | `<unknown>` |
|   7.9% |                134 | `Hash#each`                           | `<unknown>` |
|   6.1% |                104 | `Nokogiri::XML::Node#children`        | `<unknown>` |
|   5.7% |                 96 | `Module#extend_object`                | `<unknown>` |
|   5.7% |                 96 | `Kernel#extend`                       | `<unknown>` |
|   4.9% |                 83 | `Nokogiri::XML::Node#attribute_nodes` | `<unknown>` |
|   3.8% |                 64 | `Nokogiri::XML::Node#node_name`       | `<unknown>` |
|   3.6% |                 61 | `String#split`                        | `<unknown>` |
|   3.4% |                 58 | `String.new`                          | `<unknown>` |
|   3.0% |                 51 | `Class#new`                           | `<unknown>` |
|   2.9% |                 49 | `Nokogiri::HTML4::Document.new`       | `<unknown>` |
|   2.8% |                 48 | `Hash#merge`                          | `<unknown>` |
|   2.7% |                 46 | `Kernel#dup`                          | `<unknown>` |
|   2.2% |                 38 | `String#gsub`                         | `<unknown>` |
|   2.2% |                 37 | `Hash#transform_keys`                 | `<unknown>` |
|   1.9% |                 32 | `Array#join`                          | `<unknown>` |

##### Third-party

|      % | Allocation samples | Function                                 | Location                                                                     |
| -----: | -----------------: | ---------------------------------------- | ---------------------------------------------------------------------------- |
| 100.0% |              1,699 | `Vernier.profile`                        | `gem:vernier-1.12.0:lib/vernier.rb:24`                                       |
|  99.9% |              1,698 | `Rails::Engine#call`                     | `gem:railties-8.1.4:lib/rails/engine.rb:532`                                 |
|  99.9% |              1,697 | `ActionDispatch::Static#call`            | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/static.rb:26`           |
|  99.9% |              1,697 | `Rack::Sendfile#call`                    | `gem:rack-3.2.9:lib/rack/sendfile.rb:130`                                    |
|  99.9% |              1,697 | `ActionDispatch::SSL#call`               | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/ssl.rb:88`              |
|  99.9% |              1,697 | `ActionDispatch::AssumeSSL#call`         | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/assume_ssl.rb:18`       |
|  99.8% |              1,695 | `ActionDispatch::Executor#call`          | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/executor.rb:13`         |
|  99.5% |              1,690 | `ActionDispatch::RequestId#call`         | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/request_id.rb:31`       |
|  99.5% |              1,690 | `Rack::MethodOverride#call`              | `gem:rack-3.2.9:lib/rack/method_override.rb:19`                              |
|  99.5% |              1,690 | `Rack::Runtime#call`                     | `gem:rack-3.2.9:lib/rack/runtime.rb:22`                                      |
|  99.4% |              1,689 | `ActiveSupport::Callbacks#run_callbacks` | `gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`                 |
|  99.2% |              1,686 | `Rails::Rack::Logger#call_app`           | `gem:railties-8.1.4:lib/rails/rack/logger.rb:33`                             |
|  99.2% |              1,686 | `Rails::Rack::Logger#call`               | `gem:railties-8.1.4:lib/rails/rack/logger.rb:20`                             |
|  99.2% |              1,686 | `Rails::Rack::SilenceRequest#call`       | `gem:railties-8.1.4:lib/rails/rack/silence_request.rb:27`                    |
|  99.2% |              1,686 | `ActionDispatch::RemoteIp#call`          | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/remote_ip.rb:95`        |
|  99.1% |              1,684 | `ActionDispatch::Cookies#call`           | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:706`         |
|  99.1% |              1,684 | `ActionDispatch::Callbacks#call`         | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`        |
|  99.1% |              1,684 | `ActionDispatch::DebugExceptions#call`   | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/debug_exceptions.rb:30` |
|  99.1% |              1,684 | `ActionDispatch::ShowExceptions#call`    | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/show_exceptions.rb:31`  |
|  99.1% |              1,683 | `ActionView::Rendering#process`          | `gem:actionview-8.1.4:lib/action_view/rendering.rb:38`                       |

##### Ours

|      % | Allocation samples | Function                                                                                        | Location                                 |
| -----: | -----------------: | ----------------------------------------------------------------------------------------------- | ---------------------------------------- |
| 100.0% |              1,699 | `<top (required)>`                                                                              | `profile.rb`                             |
| 100.0% |              1,699 | `block in <main>`                                                                               | `-e:5`                                   |
| 100.0% |              1,699 | `<main>`                                                                                        | `-e`                                     |
|  97.3% |              1,653 | `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144`      | `app/views/statuses/index.html.erb`      |
|   0.9% |                 15 | `#<Class:0x0000ffff919ee6c0>#_app_views_layouts_application_html_erb___247494216684579906_3968` | `app/views/layouts/application.html.erb` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `<top (required)>` (`profile.rb`)

|      % | Allocation samples | Caller        | Location    |
| -----: | -----------------: | ------------- | ----------- |
| 100.0% |              1,699 | `Kernel#load` | `<unknown>` |

##### `Kernel#load` (`<unknown>`)

|      % | Allocation samples | Caller            | Location |
| -----: | -----------------: | ----------------- | -------- |
| 100.0% |              1,699 | `block in <main>` | `-e:5`   |

##### `block in <main>` (`-e:5`)

|      % | Allocation samples | Caller            | Location                               |
| -----: | -----------------: | ----------------- | -------------------------------------- |
| 100.0% |              1,699 | `Vernier.profile` | `gem:vernier-1.12.0:lib/vernier.rb:24` |

##### `Vernier.profile` (`gem:vernier-1.12.0:lib/vernier.rb:24`)

|      % | Allocation samples | Caller   | Location |
| -----: | -----------------: | -------- | -------- |
| 100.0% |              1,699 | `<main>` | `-e`     |

##### `Rails::Engine#call` (`gem:railties-8.1.4:lib/rails/engine.rb:532`)

|      % | Allocation samples | Caller             | Location     |
| -----: | -----------------: | ------------------ | ------------ |
| 100.0% |              1,698 | `<top (required)>` | `profile.rb` |

##### `ActionDispatch::Static#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/static.rb:26`)

|      % | Allocation samples | Caller                | Location                                  |
| -----: | -----------------: | --------------------- | ----------------------------------------- |
| 100.0% |              1,697 | `Rack::Sendfile#call` | `gem:rack-3.2.9:lib/rack/sendfile.rb:130` |

##### `Rack::Sendfile#call` (`gem:rack-3.2.9:lib/rack/sendfile.rb:130`)

|      % | Allocation samples | Caller                     | Location                                                        |
| -----: | -----------------: | -------------------------- | --------------------------------------------------------------- |
| 100.0% |              1,697 | `ActionDispatch::SSL#call` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/ssl.rb:88` |

##### `ActionDispatch::SSL#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/ssl.rb:88`)

|      % | Allocation samples | Caller                           | Location                                                               |
| -----: | -----------------: | -------------------------------- | ---------------------------------------------------------------------- |
| 100.0% |              1,697 | `ActionDispatch::AssumeSSL#call` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/assume_ssl.rb:18` |

##### `ActionDispatch::AssumeSSL#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/assume_ssl.rb:18`)

|      % | Allocation samples | Caller               | Location                                     |
| -----: | -----------------: | -------------------- | -------------------------------------------- |
| 100.0% |              1,697 | `Rails::Engine#call` | `gem:railties-8.1.4:lib/rails/engine.rb:532` |

##### `ActionDispatch::Executor#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/executor.rb:13`)

|     % | Allocation samples | Caller                        | Location                                                           |
| ----: | -----------------: | ----------------------------- | ------------------------------------------------------------------ |
| 99.9% |              1,694 | `ActionDispatch::Static#call` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/static.rb:26` |
|  0.1% |                  1 | `Rack::BodyProxy#close`       | `gem:rack-3.2.9:lib/rack/body_proxy.rb:28`                         |

##### `Array#each` (`<internal:array>:219`)

|     % | Allocation samples | Caller                                                                                     | Location                                                                 |
| ----: | -----------------: | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| 99.6% |              1,683 | `ActionDispatch::Journey::Router#recognize`                                                | `gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:43`          |
| 97.6% |              1,649 | `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` | `app/views/statuses/index.html.erb`                                      |
| 12.7% |                214 | `Rails::HTML::PermitScrubber#scrub_attributes`                                             | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112`         |
|  6.3% |                107 | `I18n::Backend::Fallbacks#translate`                                                       | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`                       |
|  5.7% |                 96 | `Nokogiri::XML::Document#decorate`                                                         | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410` |

##### `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/request_id.rb:31`)

|      % | Allocation samples | Caller                      | Location                                        |
| -----: | -----------------: | --------------------------- | ----------------------------------------------- |
| 100.0% |              1,690 | `Rack::MethodOverride#call` | `gem:rack-3.2.9:lib/rack/method_override.rb:19` |

##### `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`)

|      % | Allocation samples | Caller               | Location                                |
| -----: | -----------------: | -------------------- | --------------------------------------- |
| 100.0% |              1,690 | `Rack::Runtime#call` | `gem:rack-3.2.9:lib/rack/runtime.rb:22` |

##### `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`)

|      % | Allocation samples | Caller                          | Location                                                             |
| -----: | -----------------: | ------------------------------- | -------------------------------------------------------------------- |
| 100.0% |              1,690 | `ActionDispatch::Executor#call` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/executor.rb:13` |

##### `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`)

|     % | Allocation samples | Caller                                         | Location                                                              |
| ----: | -----------------: | ---------------------------------------------- | --------------------------------------------------------------------- |
| 99.7% |              1,684 | `ActionDispatch::Callbacks#call`               | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28` |
| 99.6% |              1,682 | `AbstractController::Callbacks#process_action` | `gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`       |
|  0.2% |                  4 | `ActiveSupport::ExecutionWrapper#run`          | `gem:activesupport-8.1.4:lib/active_support/execution_wrapper.rb:127` |
|  0.1% |                  1 | `ActiveSupport::ExecutionWrapper#complete`     | `gem:activesupport-8.1.4:lib/active_support/execution_wrapper.rb:141` |

##### `Rails::Rack::Logger#call_app` (`gem:railties-8.1.4:lib/rails/rack/logger.rb:33`)

|      % | Allocation samples | Caller                     | Location                                         |
| -----: | -----------------: | -------------------------- | ------------------------------------------------ |
| 100.0% |              1,686 | `Rails::Rack::Logger#call` | `gem:railties-8.1.4:lib/rails/rack/logger.rb:20` |

##### `Rails::Rack::Logger#call` (`gem:railties-8.1.4:lib/rails/rack/logger.rb:20`)

|      % | Allocation samples | Caller                             | Location                                                  |
| -----: | -----------------: | ---------------------------------- | --------------------------------------------------------- |
| 100.0% |              1,686 | `Rails::Rack::SilenceRequest#call` | `gem:railties-8.1.4:lib/rails/rack/silence_request.rb:27` |

##### `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.4:lib/rails/rack/silence_request.rb:27`)

|      % | Allocation samples | Caller                          | Location                                                              |
| -----: | -----------------: | ------------------------------- | --------------------------------------------------------------------- |
| 100.0% |              1,686 | `ActionDispatch::RemoteIp#call` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/remote_ip.rb:95` |

##### `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/remote_ip.rb:95`)

|      % | Allocation samples | Caller                           | Location                                                               |
| -----: | -----------------: | -------------------------------- | ---------------------------------------------------------------------- |
| 100.0% |              1,686 | `ActionDispatch::RequestId#call` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/request_id.rb:31` |

##### `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:706`)

|      % | Allocation samples | Caller                           | Location                                                              |
| -----: | -----------------: | -------------------------------- | --------------------------------------------------------------------- |
| 100.0% |              1,684 | `ActionDispatch::Callbacks#call` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28` |

##### `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`)

|      % | Allocation samples | Caller                                   | Location                                                                     |
| -----: | -----------------: | ---------------------------------------- | ---------------------------------------------------------------------------- |
| 100.0% |              1,684 | `ActiveSupport::Callbacks#run_callbacks` | `gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`                 |
| 100.0% |              1,684 | `ActionDispatch::DebugExceptions#call`   | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/debug_exceptions.rb:30` |

##### `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/debug_exceptions.rb:30`)

|      % | Allocation samples | Caller                                | Location                                                                    |
| -----: | -----------------: | ------------------------------------- | --------------------------------------------------------------------------- |
| 100.0% |              1,684 | `ActionDispatch::ShowExceptions#call` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/show_exceptions.rb:31` |

##### `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/show_exceptions.rb:31`)

|      % | Allocation samples | Caller                         | Location                                         |
| -----: | -----------------: | ------------------------------ | ------------------------------------------------ |
| 100.0% |              1,684 | `Rails::Rack::Logger#call_app` | `gem:railties-8.1.4:lib/rails/rack/logger.rb:33` |

##### `ActionView::Rendering#process` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:38`)

|      % | Allocation samples | Caller                             | Location                                                  |
| -----: | -----------------: | ---------------------------------- | --------------------------------------------------------- |
| 100.0% |              1,683 | `ActionController::Metal#dispatch` | `gem:actionpack-8.1.4:lib/action_controller/metal.rb:249` |

##### `Kernel#public_send` (`<unknown>`)

|      % | Allocation samples | Caller                                                            | Location                                                            |
| -----: | -----------------: | ----------------------------------------------------------------- | ------------------------------------------------------------------- |
| 100.0% |              1,668 | `ActionView::Base#_run`                                           | `gem:actionview-8.1.4:lib/action_view/base.rb:264`                  |
|  24.8% |                413 | `ActionView::Helpers::NumberHelper#delegate_number_helper_method` | `gem:actionview-8.1.4:lib/action_view/helpers/number_helper.rb:130` |

##### `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`)

|      % | Allocation samples | Caller               | Location               |
| -----: | -----------------: | -------------------- | ---------------------- |
| 100.0% |              1,653 | `Kernel#public_send` | `<unknown>`            |
|  99.8% |              1,649 | `Array#each`         | `<internal:array>:219` |

##### `Integer#upto` (`<unknown>`)

|      % | Allocation samples | Caller                        | Location                                                                 |
| -----: | -----------------: | ----------------------------- | ------------------------------------------------------------------------ |
| 100.0% |                684 | `Nokogiri::XML::NodeSet#each` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233` |

##### `Kernel#catch` (`<unknown>`)

|     % | Allocation samples | Caller                                                            | Location                                                      |
| ----: | -----------------: | ----------------------------------------------------------------- | ------------------------------------------------------------- |
| 99.5% |                202 | `I18n::Base#translate_key`                                        | `gem:i18n-1.15.2:lib/i18n.rb:422`                             |
| 52.7% |                107 | `I18n::Backend::Fallbacks#translate`                              | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`            |
|  0.5% |                  1 | `ActiveSupport::Callbacks::CallbackChain::DefaultTerminator#call` | `gem:activesupport-8.1.4:lib/active_support/callbacks.rb:666` |

##### `Enumerable#map` (`<unknown>`)

|     % | Allocation samples | Caller                                              | Location                                                                 |
| ----: | -----------------: | --------------------------------------------------- | ------------------------------------------------------------------------ |
| 99.0% |                194 | `Nokogiri::XML::NodeSet#to_html`                    | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343` |
| 79.6% |                156 | `Nokogiri::XML::NodeSet#each`                       | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233` |
|  1.0% |                  2 | `ActiveSupport::Notifications::Fanout#build_handle` | `gem:activesupport-8.1.4:lib/active_support/notifications/fanout.rb:286` |
|  0.5% |                  1 | `Hash#each`                                         | `<unknown>`                                                              |

##### `Hash#each` (`<unknown>`)

|     % | Allocation samples | Caller                                            | Location                                                                 |
| ----: | -----------------: | ------------------------------------------------- | ------------------------------------------------------------------------ |
| 97.8% |                131 | `Nokogiri::XML::Document#decorate`                | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410` |
|  0.7% |                  1 | `ActiveSupport::Notifications::Fanout#groups_for` | `gem:activesupport-8.1.4:lib/active_support/notifications/fanout.rb:196` |
|  0.7% |                  1 | `Enumerable#map`                                  | `<unknown>`                                                              |
|  0.7% |                  1 | `ActionDispatch::Cookies::CookieJar#write`        | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:429`     |

##### `Nokogiri::XML::Node#children` (`<unknown>`)

|     % | Allocation samples | Caller                                              | Location                                                                          |
| ----: | -----------------: | --------------------------------------------------- | --------------------------------------------------------------------------------- |
| 59.6% |                 62 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`                                    |
| 23.1% |                 24 | `Loofah::ScrubBehavior::Node#scrub!`                | `gem:loofah-2.25.3:lib/loofah/concerns.rb:32`                                     |
| 17.3% |                 18 | `Nokogiri::XML::DocumentFragment#to_html`           | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:138` |

##### `Module#extend_object` (`<unknown>`)

|      % | Allocation samples | Caller          | Location    |
| -----: | -----------------: | --------------- | ----------- |
| 100.0% |                 96 | `Kernel#extend` | `<unknown>` |

##### `Kernel#extend` (`<unknown>`)

|      % | Allocation samples | Caller                             | Location                                                                 |
| -----: | -----------------: | ---------------------------------- | ------------------------------------------------------------------------ |
| 100.0% |                 96 | `Nokogiri::XML::Document#decorate` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410` |

##### `Nokogiri::XML::Node#attribute_nodes` (`<unknown>`)

|     % | Allocation samples | Caller                                                   | Location                                                             |
| ----: | -----------------: | -------------------------------------------------------- | -------------------------------------------------------------------- |
| 77.1% |                 64 | `Rails::HTML::PermitScrubber#scrub_attributes`           | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112`     |
| 14.5% |                 12 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:299`                    |
|  8.4% |                  7 | `Nokogiri::XML::Node#attributes`                         | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:737` |

##### `Nokogiri::XML::Node#node_name` (`<unknown>`)

|     % | Allocation samples | Caller                                                   | Location                                                         |
| ----: | -----------------: | -------------------------------------------------------- | ---------------------------------------------------------------- |
| 37.5% |                 24 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:299`                |
| 29.7% |                 19 | `Rails::HTML::PermitScrubber#scrub_attributes`           | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112` |
| 14.1% |                  9 | `Rails::HTML::PermitScrubber#allowed_node?`              | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:83`  |
| 10.9% |                  7 | `Loofah::HTML5::Scrub.scrub_attribute_value`             | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:110`                |
|  4.7% |                  3 | `Loofah::HTML5::Scrub.prefixed_attribute_name`           | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:99`                 |

##### `String#split` (`<unknown>`)

|     % | Allocation samples | Caller                                                          | Location                                                                                       |
| ----: | -----------------: | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 65.6% |                 40 | `Loofah::HTML5::Scrub.allowed_uri?`                             | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:230`                                              |
| 34.4% |                 21 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_to_delimited_converter.rb:15` |

##### `String.new` (`<unknown>`)

|     % | Allocation samples | Caller                                | Location                                                                          |
| ----: | -----------------: | ------------------------------------- | --------------------------------------------------------------------------------- |
| 62.1% |                 36 | `String#html_safe`                    | `gem:activesupport-8.1.4:lib/active_support/core_ext/string/output_safety.rb:241` |
| 34.5% |                 20 | `Nokogiri::XML::Node#serialize`       | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:1417`             |
|  3.4% |                  2 | `ActionView::OutputBuffer#initialize` | `gem:actionview-8.1.4:lib/action_view/buffers.rb:22`                              |

##### `Class#new` (`<unknown>`)

|     % | Allocation samples | Caller                                                 | Location                                                                           |
| ----: | -----------------: | ------------------------------------------------------ | ---------------------------------------------------------------------------------- |
| 54.9% |                 28 | `ActiveSupport::NumberHelper::NumberConverter.convert` | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:123` |
| 15.7% |                  8 | `Nokogiri::HTML5::Node#write_to`                       | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:39`              |
| 13.7% |                  7 | `Rails::HTML::Concern::Scrubber::SafeList#scrub`       | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160`                   |
|  5.9% |                  3 | `ActionView::Template#render`                          | `gem:actionview-8.1.4:lib/action_view/template.rb:271`                             |
|  3.9% |                  2 | `ActionView::Context#_prepare_context`                 | `gem:actionview-8.1.4:lib/action_view/context.rb:18`                               |

##### `Nokogiri::HTML4::Document.new` (`<unknown>`)

|      % | Allocation samples | Caller                                             | Location                                       |
| -----: | -----------------: | -------------------------------------------------- | ---------------------------------------------- |
| 100.0% |                 49 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse` | `gem:loofah-2.25.3:lib/loofah/concerns.rb:171` |

##### `Hash#merge` (`<unknown>`)

|     % | Allocation samples | Caller                                                                                        | Location                                                                           |
| ----: | -----------------: | --------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 56.3% |                 27 | `I18n::Backend::Fallbacks#translate`                                                          | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`                                 |
| 25.0% |                 12 | `ActiveSupport::NumberHelper::NumberConverter#options`                                        | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:144` |
| 18.8% |                  9 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#call` | `gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:212`                |

##### `Kernel#dup` (`<unknown>`)

|     % | Allocation samples | Caller                                                                | Location                                                                           |
| ----: | -----------------: | --------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 26.1% |                 12 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options`    | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:158` |
| 23.9% |                 11 | `ActiveSupport::NumberHelper::NumberConverter#default_format_options` | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:152` |
| 17.4% |                  8 | `ActionDispatch::Journey::Format#evaluate`                            | `gem:actionpack-8.1.4:lib/action_dispatch/journey/visitors.rb:39`                  |
| 13.0% |                  6 | `Rails::HTML::PermitScrubber#tags=`                                   | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:58`                    |
| 10.9% |                  5 | `ActionController::UrlFor#url_options`                                | `gem:actionpack-8.1.4:lib/action_controller/metal/url_for.rb:37`                   |

##### `String#gsub` (`<unknown>`)

|     % | Allocation samples | Caller                                                      | Location                                                              |
| ----: | -----------------: | ----------------------------------------------------------- | --------------------------------------------------------------------- |
| 50.0% |                 19 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape` | `gem:actionpack-8.1.4:lib/action_dispatch/journey/router/utils.rb:72` |
| 28.9% |                 11 | `Loofah::HTML5::Scrub.decode_numeric_character_references`  | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:265`                     |
| 21.1% |                  8 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!`    | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:299`                     |

##### `Hash#transform_keys` (`<unknown>`)

|     % | Allocation samples | Caller                | Location                                                              |
| ----: | -----------------: | --------------------- | --------------------------------------------------------------------- |
| 94.6% |                 35 | `Hash#symbolize_keys` | `gem:activesupport-8.1.4:lib/active_support/core_ext/hash/keys.rb:27` |
|  5.4% |                  2 | `Hash#stringify_keys` | `gem:activesupport-8.1.4:lib/active_support/core_ext/hash/keys.rb:10` |

##### `Array#join` (`<unknown>`)

|     % | Allocation samples | Caller                                                            | Location                                                                                       |
| ----: | -----------------: | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 31.3% |                 10 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`   | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_to_delimited_converter.rb:15` |
| 31.3% |                 10 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_to_delimited_converter.rb:10` |
| 28.1% |                  9 | `ActionDispatch::Journey::Format#evaluate`                        | `gem:actionpack-8.1.4:lib/action_dispatch/journey/visitors.rb:39`                              |
|  6.3% |                  2 | `Nokogiri::XML::NodeSet#to_html`                                  | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343`                       |
|  3.1% |                  1 | `Random::Formatter#uuid`                                          | `rubylib:3.4.11:random/formatter.rb:170`                                                       |

##### `#<Class:0x0000ffff919ee6c0>#_app_views_layouts_application_html_erb___247494216684579906_3968` (`app/views/layouts/application.html.erb`)

|      % | Allocation samples | Caller               | Location    |
| -----: | -----------------: | -------------------- | ----------- |
| 100.0% |                 15 | `Kernel#public_send` | `<unknown>` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `<top (required)>` (`profile.rb`)

|     % | Allocation samples | Callee                  | Location                                     |
| ----: | -----------------: | ----------------------- | -------------------------------------------- |
| 99.9% |              1,698 | `Rails::Engine#call`    | `gem:railties-8.1.4:lib/rails/engine.rb:532` |
|  0.1% |                  1 | `Rack::BodyProxy#close` | `gem:rack-3.2.9:lib/rack/body_proxy.rb:28`   |

##### `Kernel#load` (`<unknown>`)

|      % | Allocation samples | Callee             | Location     |
| -----: | -----------------: | ------------------ | ------------ |
| 100.0% |              1,699 | `<top (required)>` | `profile.rb` |

##### `block in <main>` (`-e:5`)

|      % | Allocation samples | Callee        | Location    |
| -----: | -----------------: | ------------- | ----------- |
| 100.0% |              1,699 | `Kernel#load` | `<unknown>` |

##### `Vernier.profile` (`gem:vernier-1.12.0:lib/vernier.rb:24`)

|      % | Allocation samples | Callee            | Location |
| -----: | -----------------: | ----------------- | -------- |
| 100.0% |              1,699 | `block in <main>` | `-e:5`   |

##### `<main>` (`-e`)

|      % | Allocation samples | Callee            | Location                               |
| -----: | -----------------: | ----------------- | -------------------------------------- |
| 100.0% |              1,699 | `Vernier.profile` | `gem:vernier-1.12.0:lib/vernier.rb:24` |

##### `Rails::Engine#call` (`gem:railties-8.1.4:lib/rails/engine.rb:532`)

|     % | Allocation samples | Callee                             | Location                                                               |
| ----: | -----------------: | ---------------------------------- | ---------------------------------------------------------------------- |
| 99.9% |              1,697 | `ActionDispatch::AssumeSSL#call`   | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/assume_ssl.rb:18` |
|  0.1% |                  1 | `Rails::Application#build_request` | `gem:railties-8.1.4:lib/rails/application.rb:635`                      |

##### `ActionDispatch::Static#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/static.rb:26`)

|     % | Allocation samples | Callee                                | Location                                                             |
| ----: | -----------------: | ------------------------------------- | -------------------------------------------------------------------- |
| 99.8% |              1,694 | `ActionDispatch::Executor#call`       | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/executor.rb:13` |
|  0.2% |                  3 | `ActionDispatch::FileHandler#attempt` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/static.rb:69`   |

##### `Rack::Sendfile#call` (`gem:rack-3.2.9:lib/rack/sendfile.rb:130`)

|      % | Allocation samples | Callee                        | Location                                                           |
| -----: | -----------------: | ----------------------------- | ------------------------------------------------------------------ |
| 100.0% |              1,697 | `ActionDispatch::Static#call` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/static.rb:26` |

##### `ActionDispatch::SSL#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/ssl.rb:88`)

|      % | Allocation samples | Callee                | Location                                  |
| -----: | -----------------: | --------------------- | ----------------------------------------- |
| 100.0% |              1,697 | `Rack::Sendfile#call` | `gem:rack-3.2.9:lib/rack/sendfile.rb:130` |

##### `ActionDispatch::AssumeSSL#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/assume_ssl.rb:18`)

|      % | Allocation samples | Callee                     | Location                                                        |
| -----: | -----------------: | -------------------------- | --------------------------------------------------------------- |
| 100.0% |              1,697 | `ActionDispatch::SSL#call` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/ssl.rb:88` |

##### `ActionDispatch::Executor#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/executor.rb:13`)

|     % | Allocation samples | Callee                                      | Location                                                              |
| ----: | -----------------: | ------------------------------------------- | --------------------------------------------------------------------- |
| 99.7% |              1,690 | `Rack::Runtime#call`                        | `gem:rack-3.2.9:lib/rack/runtime.rb:22`                               |
|  0.2% |                  4 | `ActiveSupport::ExecutionWrapper.run!`      | `gem:activesupport-8.1.4:lib/active_support/execution_wrapper.rb:66`  |
|  0.1% |                  1 | `ActiveSupport::ExecutionWrapper#complete!` | `gem:activesupport-8.1.4:lib/active_support/execution_wrapper.rb:135` |

##### `Array#each` (`<internal:array>:219`)

|     % | Allocation samples | Callee                                                                                     | Location                                                                 |
| ----: | -----------------: | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| 99.6% |              1,683 | `ActionDispatch::Journey::Router#recognize`                                                | `gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:43`          |
| 97.6% |              1,649 | `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` | `app/views/statuses/index.html.erb`                                      |
| 12.7% |                214 | `Rails::HTML::PermitScrubber#scrub_attributes`                                             | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112`         |
|  6.3% |                107 | `I18n::Backend::Fallbacks#translate`                                                       | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`                       |
|  5.7% |                 96 | `Nokogiri::XML::Document#decorate`                                                         | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410` |

##### `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/request_id.rb:31`)

|     % | Allocation samples | Callee                                      | Location                                                               |
| ----: | -----------------: | ------------------------------------------- | ---------------------------------------------------------------------- |
| 99.8% |              1,686 | `ActionDispatch::RemoteIp#call`             | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/remote_ip.rb:95`  |
|  0.2% |                  3 | `ActionDispatch::RequestId#make_request_id` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/request_id.rb:38` |
|  0.1% |                  1 | `Class#new`                                 | `<unknown>`                                                            |

##### `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`)

|      % | Allocation samples | Callee                           | Location                                                               |
| -----: | -----------------: | -------------------------------- | ---------------------------------------------------------------------- |
| 100.0% |              1,690 | `ActionDispatch::RequestId#call` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/request_id.rb:31` |

##### `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`)

|      % | Allocation samples | Callee                      | Location                                        |
| -----: | -----------------: | --------------------------- | ----------------------------------------------- |
| 100.0% |              1,690 | `Rack::MethodOverride#call` | `gem:rack-3.2.9:lib/rack/method_override.rb:19` |

##### `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`)

|     % | Allocation samples | Callee                                                     | Location                                                              |
| ----: | -----------------: | ---------------------------------------------------------- | --------------------------------------------------------------------- |
| 99.7% |              1,684 | `ActionDispatch::Callbacks#call`                           | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28` |
| 99.5% |              1,680 | `AbstractController::Callbacks#process_action`             | `gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`       |
|  0.4% |                  6 | `ActiveSupport::Callbacks::CallbackSequence#invoke_before` | `gem:activesupport-8.1.4:lib/active_support/callbacks.rb:559`         |
|  0.1% |                  1 | `ActiveSupport::Callbacks::Filters::Environment.new`       | `<unknown>`                                                           |

##### `Rails::Rack::Logger#call_app` (`gem:railties-8.1.4:lib/rails/rack/logger.rb:33`)

|     % | Allocation samples | Callee                                                    | Location                                                                      |
| ----: | -----------------: | --------------------------------------------------------- | ----------------------------------------------------------------------------- |
| 99.9% |              1,684 | `ActionDispatch::ShowExceptions#call`                     | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/show_exceptions.rb:31`   |
|  0.1% |                  1 | `ActiveSupport::Notifications::Instrumenter#build_handle` | `gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:78` |

##### `Rails::Rack::Logger#call` (`gem:railties-8.1.4:lib/rails/rack/logger.rb:20`)

|      % | Allocation samples | Callee                         | Location                                         |
| -----: | -----------------: | ------------------------------ | ------------------------------------------------ |
| 100.0% |              1,686 | `Rails::Rack::Logger#call_app` | `gem:railties-8.1.4:lib/rails/rack/logger.rb:33` |

##### `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.4:lib/rails/rack/silence_request.rb:27`)

|      % | Allocation samples | Callee                     | Location                                         |
| -----: | -----------------: | -------------------------- | ------------------------------------------------ |
| 100.0% |              1,686 | `Rails::Rack::Logger#call` | `gem:railties-8.1.4:lib/rails/rack/logger.rb:20` |

##### `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/remote_ip.rb:95`)

|      % | Allocation samples | Callee                             | Location                                                  |
| -----: | -----------------: | ---------------------------------- | --------------------------------------------------------- |
| 100.0% |              1,686 | `Rails::Rack::SilenceRequest#call` | `gem:railties-8.1.4:lib/rails/rack/silence_request.rb:27` |

##### `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:706`)

|     % | Allocation samples | Callee                                     | Location                                                             |
| ----: | -----------------: | ------------------------------------------ | -------------------------------------------------------------------- |
| 99.9% |              1,683 | `Rack::Session::Abstract::Persisted#call`  | `gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:267`         |
|  0.1% |                  1 | `ActionDispatch::Cookies::CookieJar#write` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:429` |

##### `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`)

|      % | Allocation samples | Callee                                   | Location                                                             |
| -----: | -----------------: | ---------------------------------------- | -------------------------------------------------------------------- |
| 100.0% |              1,684 | `ActionDispatch::Cookies#call`           | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:706` |
| 100.0% |              1,684 | `ActiveSupport::Callbacks#run_callbacks` | `gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`         |

##### `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/debug_exceptions.rb:30`)

|      % | Allocation samples | Callee                           | Location                                                              |
| -----: | -----------------: | -------------------------------- | --------------------------------------------------------------------- |
| 100.0% |              1,684 | `ActionDispatch::Callbacks#call` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28` |

##### `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/show_exceptions.rb:31`)

|      % | Allocation samples | Callee                                 | Location                                                                     |
| -----: | -----------------: | -------------------------------------- | ---------------------------------------------------------------------------- |
| 100.0% |              1,684 | `ActionDispatch::DebugExceptions#call` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/debug_exceptions.rb:30` |

##### `ActionView::Rendering#process` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:38`)

|     % | Allocation samples | Callee                             | Location                                                   |
| ----: | -----------------: | ---------------------------------- | ---------------------------------------------------------- |
| 99.9% |              1,682 | `AbstractController::Base#process` | `gem:actionpack-8.1.4:lib/abstract_controller/base.rb:145` |

##### `Kernel#public_send` (`<unknown>`)

|     % | Allocation samples | Callee                                                                                          | Location                                                          |
| ----: | -----------------: | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| 99.1% |              1,653 | `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144`      | `app/views/statuses/index.html.erb`                               |
| 24.8% |                413 | `ActiveSupport::NumberHelper#number_to_delimited`                                               | `gem:activesupport-8.1.4:lib/active_support/number_helper.rb:264` |
|  0.9% |                 15 | `#<Class:0x0000ffff919ee6c0>#_app_views_layouts_application_html_erb___247494216684579906_3968` | `app/views/layouts/application.html.erb`                          |

##### `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`)

|     % | Allocation samples | Callee                                                    | Location                                                              |
| ----: | -----------------: | --------------------------------------------------------- | --------------------------------------------------------------------- |
| 99.8% |              1,649 | `Array#each`                                              | `<internal:array>:219`                                                |
| 62.6% |              1,035 | `ActionView::Helpers::SanitizeHelper#sanitize`            | `gem:actionview-8.1.4:lib/action_view/helpers/sanitize_helper.rb:117` |
| 27.6% |                456 | `ActionView::Helpers::NumberHelper#number_with_delimiter` | `gem:actionview-8.1.4:lib/action_view/helpers/number_helper.rb:83`    |
|  4.3% |                 71 | `#define_url_helper`                                      | `gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:334`   |
|  2.5% |                 41 | `ActionView::Helpers::UrlHelper#link_to`                  | `gem:actionview-8.1.4:lib/action_view/helpers/url_helper.rb:198`      |

##### `Integer#upto` (`<unknown>`)

|      % | Allocation samples | Callee                        | Location                                                                 |
| -----: | -----------------: | ----------------------------- | ------------------------------------------------------------------------ |
| 100.0% |                684 | `Nokogiri::XML::NodeSet#each` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233` |

##### `Kernel#catch` (`<unknown>`)

|     % | Allocation samples | Callee                                                            | Location                                                      |
| ----: | -----------------: | ----------------------------------------------------------------- | ------------------------------------------------------------- |
| 99.5% |                202 | `I18n::Base#translate_key`                                        | `gem:i18n-1.15.2:lib/i18n.rb:422`                             |
| 52.7% |                107 | `I18n::Backend::Fallbacks#translate`                              | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`            |
|  0.5% |                  1 | `ActiveSupport::Callbacks::CallbackChain::DefaultTerminator#call` | `gem:activesupport-8.1.4:lib/active_support/callbacks.rb:666` |

##### `Enumerable#map` (`<unknown>`)

|     % | Allocation samples | Callee                                              | Location                                                                 |
| ----: | -----------------: | --------------------------------------------------- | ------------------------------------------------------------------------ |
| 83.7% |                164 | `Nokogiri::XML::NodeSet#each`                       | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233` |
| 79.6% |                156 | `Nokogiri::XML::NodeSet#to_html`                    | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343` |
|  0.5% |                  1 | `ActiveSupport::Notifications::Fanout#build_handle` | `gem:activesupport-8.1.4:lib/active_support/notifications/fanout.rb:286` |
|  0.5% |                  1 | `Hash#each`                                         | `<unknown>`                                                              |

##### `Hash#each` (`<unknown>`)

|     % | Allocation samples | Callee                                            | Location                                                                 |
| ----: | -----------------: | ------------------------------------------------- | ------------------------------------------------------------------------ |
| 97.8% |                131 | `Nokogiri::XML::Document#decorate`                | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410` |
|  0.7% |                  1 | `ActiveSupport::Notifications::Fanout#groups_for` | `gem:activesupport-8.1.4:lib/active_support/notifications/fanout.rb:196` |
|  0.7% |                  1 | `Enumerable#map`                                  | `<unknown>`                                                              |
|  0.7% |                  1 | `ActionDispatch::Cookies::CookieJar#write`        | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:429`     |

##### `Nokogiri::XML::Node#children` (`<unknown>`)

|     % | Allocation samples | Callee                             | Location                                                                 |
| ----: | -----------------: | ---------------------------------- | ------------------------------------------------------------------------ |
| 64.4% |                 67 | `Nokogiri::XML::Document#decorate` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410` |

##### `Kernel#extend` (`<unknown>`)

|      % | Allocation samples | Callee                 | Location    |
| -----: | -----------------: | ---------------------- | ----------- |
| 100.0% |                 96 | `Module#extend_object` | `<unknown>` |

##### `Nokogiri::XML::Node#attribute_nodes` (`<unknown>`)

|     % | Allocation samples | Callee                             | Location                                                                 |
| ----: | -----------------: | ---------------------------------- | ------------------------------------------------------------------------ |
| 49.4% |                 41 | `Nokogiri::XML::Document#decorate` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410` |

##### `String.new` (`<unknown>`)

|     % | Allocation samples | Callee                                 | Location                                                                         |
| ----: | -----------------: | -------------------------------------- | -------------------------------------------------------------------------------- |
| 25.9% |                 15 | `ActiveSupport::SafeBuffer#initialize` | `gem:activesupport-8.1.4:lib/active_support/core_ext/string/output_safety.rb:70` |

##### `Class#new` (`<unknown>`)

|     % | Allocation samples | Callee                                                              | Location                                                                           |
| ----: | -----------------: | ------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 33.3% |                 17 | `ActiveSupport::NumberHelper::NumberConverter#initialize`           | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:127` |
|  5.9% |                  3 | `Rails::HTML::PermitScrubber#initialize`                            | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:52`                    |
|  3.9% |                  2 | `ActionView::OutputBuffer#initialize`                               | `gem:actionview-8.1.4:lib/action_view/buffers.rb:22`                               |
|  3.9% |                  2 | `ActionDispatch::Routing::UrlFor#initialize`                        | `gem:actionpack-8.1.4:lib/action_dispatch/routing/url_for.rb:111`                  |
|  2.0% |                  1 | `ActionDispatch::Cookies::EncryptedKeyRotatingCookieJar#initialize` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:653`               |

##### `Nokogiri::HTML4::Document.new` (`<unknown>`)

|     % | Allocation samples | Callee                                 | Location                                       |
| ----: | -----------------: | -------------------------------------- | ---------------------------------------------- |
| 59.2% |                 29 | `Loofah::DocumentDecorator#initialize` | `gem:loofah-2.25.3:lib/loofah/concerns.rb:126` |

##### `#<Class:0x0000ffff919ee6c0>#_app_views_layouts_application_html_erb___247494216684579906_3968` (`app/views/layouts/application.html.erb`)

|     % | Allocation samples | Callee                                                    | Location                                                               |
| ----: | -----------------: | --------------------------------------------------------- | ---------------------------------------------------------------------- |
| 86.7% |                 13 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `gem:actionview-8.1.4:lib/action_view/helpers/asset_tag_helper.rb:207` |
| 13.3% |                  2 | `ActionView::Helpers::CsrfHelper#csrf_meta_tags`          | `gem:actionview-8.1.4:lib/action_view/helpers/csrf_helper.rb:22`       |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

Common call stack: `Array#each` (`<internal:array>:219`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`) ← `Kernel#public_send` ← `ActionView::Base#_run` (`gem:actionview-8.1.4:lib/action_view/base.rb:264`) ← `ActionView::Template#render` (`gem:actionview-8.1.4:lib/action_view/template.rb:271`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::Template#instrument_render_template` (`gem:actionview-8.1.4:lib/action_view/template.rb:589`) ← `ActionView::Template#render` (271) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:58`) ← `ActionView::TemplateRenderer#render_with_layout` (71) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_with_layout` (`gem:actionview-8.1.4:lib/action_view/renderer/template_renderer.rb:71`) ← `ActionView::TemplateRenderer#render_template` (58) ← `ActionView::TemplateRenderer#render` (5) ← `ActionView::Renderer#render_template_to_object` (`gem:actionview-8.1.4:lib/action_view/renderer/renderer.rb:57`) ← `ActionView::Renderer#render_to_object` (27) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:127`) ← `ActionView::Base#in_rendering_context` (`gem:actionview-8.1.4:lib/action_view/base.rb:295`) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:127`) ← `ActionController::Streaming#_render_template` (`gem:actionpack-8.1.4:lib/action_controller/metal/streaming.rb:172`) ← `ActionView::Rendering#render_to_body` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:119`) ← `ActionController::Rendering#render_to_body` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:191`) ← `ActionController::Renderers#render_to_body` (`gem:actionpack-8.1.4:lib/action_controller/metal/renderers.rb:154`) ← `AbstractController::Rendering#render` (`gem:actionpack-8.1.4:lib/abstract_controller/rendering.rb:26`) ← `ActionController::Rendering#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:171`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:28`) ← `ActiveSupport::Benchmark.realtime` (`gem:activesupport-8.1.4:lib/active_support/benchmark.rb:15`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:28`) ← `ActionController::Instrumentation#cleanup_view_runtime` (99) ← `ActionController::Instrumentation#render` (28) ← `ActionController::ImplicitRender#default_render` (`gem:actionpack-8.1.4:lib/action_controller/metal/implicit_render.rb:37`) ← `ActionController::BasicImplicitRender#send_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/basic_implicit_render.rb:7`) ← `AbstractController::Base#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/base.rb:220`) ← `ActionController::Rendering#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:197`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.4:lib/abstract_controller/callbacks.rb:265`) ← `ActionController::Rescue#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/rescue.rb:35`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/instrumentation.rb:59`) ← `ActionController::ParamsWrapper#process_action` (`gem:actionpack-8.1.4:lib/action_controller/metal/params_wrapper.rb:257`) ← `AbstractController::Base#process` (`gem:actionpack-8.1.4:lib/abstract_controller/base.rb:145`) ← `ActionView::Rendering#process` (`gem:actionview-8.1.4:lib/action_view/rendering.rb:38`) ← `ActionController::Metal#dispatch` (`gem:actionpack-8.1.4:lib/action_controller/metal.rb:249`) ← `ActionController::Metal.dispatch` (331) ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:64`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` (46) ← `ActionDispatch::Journey::Router#serve` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:30`) ← `ActionDispatch::Journey::Router#recognize` (43) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::Journey::Router#recognize` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/router.rb:43`) ← `ActionDispatch::Journey::Router#serve` (30) ← `ActionDispatch::Routing::RouteSet#call` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:903`) ← `Rack::TempfileReaper#call` (`gem:rack-3.2.9:lib/rack/tempfile_reaper.rb:16`) ← `Rack::ETag#call` (`gem:rack-3.2.9:lib/rack/etag.rb:28`) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.4:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.4:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.4:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.4:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/executor.rb:13`) ← `ActionDispatch::Static#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/static.rb:26`) ← `Rack::Sendfile#call` (`gem:rack-3.2.9:lib/rack/sendfile.rb:130`) ← `ActionDispatch::SSL#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/ssl.rb:88`) ← `ActionDispatch::AssumeSSL#call` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/assume_ssl.rb:18`) ← `Rails::Engine#call` (`gem:railties-8.1.4:lib/rails/engine.rb:532`) ← `<top (required)>` (`profile.rb`) ← `Kernel#load` ← `block in <main>` (`-e:5`) ← `Vernier.profile` (`gem:vernier-1.12.0:lib/vernier.rb:24`) ← `<main>` (`-e`)

|    % | Allocation samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ---: | -----------------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2.7% |                 46 | `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 2.7% |                 46 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (`gem:activesupport-8.1.4:lib/active_support/number_helper/number_to_delimited_converter.rb:15`) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` (10) ← `ActiveSupport::NumberHelper::NumberConverter#execute` (`gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:133`) ← `ActiveSupport::NumberHelper::NumberConverter.convert` (123) ← `ActiveSupport::NumberHelper#number_to_delimited` (`gem:activesupport-8.1.4:lib/active_support/number_helper.rb:264`) ← `Kernel#public_send` ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (`gem:actionview-8.1.4:lib/action_view/helpers/number_helper.rb:130`) ← `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` (155) ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (130) ← `ActionView::Helpers::NumberHelper#number_with_delimiter` (83) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 2.4% |                 40 | `String#split` ← `Loofah::HTML5::Scrub.allowed_uri?` (`gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:230`) ← `Loofah::HTML5::Scrub.scrub_uri_attribute` (285) ← `Loofah::HTML5::Scrub.scrub_attribute_value` (110) ← `Rails::HTML::PermitScrubber#scrub_attribute` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:162`) ← `Rails::HTML::PermitScrubber#scrub_attributes` (112) ← `Array#each` (`<internal:array>:219`) ← `Rails::HTML::PermitScrubber#scrub_attributes` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112`) ← `Rails::HTML::PermitScrubber#scrub` (66) ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (`gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`) ← `Loofah::Scrubber#traverse` (80) ← `Loofah::ScrubBehavior::Node#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:32`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (52) ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Integer#upto` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:52`) ← `Loofah::ScrubBehavior::Node#scrub!` (32) ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.4:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 1.8% |                 31 | `I18n::Backend::Fallbacks#translate` (`gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`) ← `Kernel#catch` ← `I18n::Backend::Fallbacks#translate` (`gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`) ← `Array#each` (`<internal:array>:219`) ← `I18n::Backend::Fallbacks#translate` (`gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`) ← `I18n::Base#translate_key` (`gem:i18n-1.15.2:lib/i18n.rb:422`) ← `Kernel#catch` ← `I18n::Base#translate_key` (`gem:i18n-1.15.2:lib/i18n.rb:422`) ← `I18n::Base#translate` (241) ← `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:158`) ← `ActiveSupport::NumberHelper::NumberConverter#format_options` (148) ← `ActiveSupport::NumberHelper::NumberConverter#options` (144) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#delimiter_pattern` (`gem:activesupport-8.1.4:lib/active_support/number_helper/number_to_delimited_converter.rb:39`) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (15) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` (10) ← `ActiveSupport::NumberHelper::NumberConverter#execute` (`gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:133`) ← `ActiveSupport::NumberHelper::NumberConverter.convert` (123) ← `ActiveSupport::NumberHelper#number_to_delimited` (`gem:activesupport-8.1.4:lib/active_support/number_helper.rb:264`) ← `Kernel#public_send` ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (`gem:actionview-8.1.4:lib/action_view/helpers/number_helper.rb:130`) ← `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` (155) ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (130) ← `ActionView::Helpers::NumberHelper#number_with_delimiter` (83) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`)                                                                                                                                                                                                            |
| 1.8% |                 30 | `Enumerable#map` ← `Nokogiri::XML::NodeSet#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343`) ← `Nokogiri::XML::DocumentFragment#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:138`) ← `Rails::HTML::Sanitizer#properly_encode` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:32`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` (191) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.4:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 1.7% |                 29 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:158`) ← `ActiveSupport::NumberHelper::NumberConverter#format_options` (148) ← `ActiveSupport::NumberHelper::NumberConverter#options` (144) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#delimiter_pattern` (`gem:activesupport-8.1.4:lib/active_support/number_helper/number_to_delimited_converter.rb:39`) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (15) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` (10) ← `ActiveSupport::NumberHelper::NumberConverter#execute` (`gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:133`) ← `ActiveSupport::NumberHelper::NumberConverter.convert` (123) ← `ActiveSupport::NumberHelper#number_to_delimited` (`gem:activesupport-8.1.4:lib/active_support/number_helper.rb:264`) ← `Kernel#public_send` ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (`gem:actionview-8.1.4:lib/action_view/helpers/number_helper.rb:130`) ← `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` (155) ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (130) ← `ActionView::Helpers::NumberHelper#number_with_delimiter` (83) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 1.6% |                 28 | `Nokogiri::HTML5::Node#write_to` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:39`) ← `Nokogiri::XML::Node#serialize` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:1417`) ← `Nokogiri::XML::Node#to_format` (1676) ← `Nokogiri::XML::Node#to_html` (1444) ← `Nokogiri::XML::NodeSet#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343`) ← `Enumerable#map` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Integer#upto` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Enumerable#map` ← `Nokogiri::XML::NodeSet#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343`) ← `Nokogiri::XML::DocumentFragment#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:138`) ← `Rails::HTML::Sanitizer#properly_encode` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:32`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` (191) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.4:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 1.6% |                 27 | `Hash#merge` ← `I18n::Backend::Fallbacks#translate` (`gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`) ← `I18n::Base#translate_key` (`gem:i18n-1.15.2:lib/i18n.rb:422`) ← `Kernel#catch` ← `I18n::Base#translate_key` (`gem:i18n-1.15.2:lib/i18n.rb:422`) ← `I18n::Base#translate` (241) ← `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:158`) ← `ActiveSupport::NumberHelper::NumberConverter#format_options` (148) ← `ActiveSupport::NumberHelper::NumberConverter#options` (144) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#delimiter_pattern` (`gem:activesupport-8.1.4:lib/active_support/number_helper/number_to_delimited_converter.rb:39`) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (15) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` (10) ← `ActiveSupport::NumberHelper::NumberConverter#execute` (`gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:133`) ← `ActiveSupport::NumberHelper::NumberConverter.convert` (123) ← `ActiveSupport::NumberHelper#number_to_delimited` (`gem:activesupport-8.1.4:lib/active_support/number_helper.rb:264`) ← `Kernel#public_send` ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (`gem:actionview-8.1.4:lib/action_view/helpers/number_helper.rb:130`) ← `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` (155) ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (130) ← `ActionView::Helpers::NumberHelper#number_with_delimiter` (83) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`)                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 1.5% |                 25 | `String#encode` ← `Nokogiri::HTML5::Node#write_to` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:39`) ← `Nokogiri::XML::Node#serialize` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:1417`) ← `Nokogiri::XML::Node#to_format` (1676) ← `Nokogiri::XML::Node#to_html` (1444) ← `Nokogiri::XML::NodeSet#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343`) ← `Enumerable#map` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Integer#upto` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Enumerable#map` ← `Nokogiri::XML::NodeSet#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343`) ← `Nokogiri::XML::DocumentFragment#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:138`) ← `Rails::HTML::Sanitizer#properly_encode` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:32`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` (191) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.4:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 1.4% |                 24 | `Nokogiri::XML::Node#node_name` ← `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` (`gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:299`) ← `Array#each` (`<internal:array>:219`) ← `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` (`gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:299`) ← `Rails::HTML::PermitScrubber#scrub_attribute` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:162`) ← `Rails::HTML::PermitScrubber#scrub_attributes` (112) ← `Array#each` (`<internal:array>:219`) ← `Rails::HTML::PermitScrubber#scrub_attributes` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112`) ← `Rails::HTML::PermitScrubber#scrub` (66) ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (`gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`) ← `Loofah::Scrubber#traverse` (80) ← `Loofah::ScrubBehavior::Node#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:32`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (52) ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Integer#upto` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:52`) ← `Loofah::ScrubBehavior::Node#scrub!` (32) ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.4:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`)                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 1.4% |                 24 | `Module#extend_object` ← `Kernel#extend` ← `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`) ← `Array#each` (`<internal:array>:219`) ← `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`) ← `Hash#each` ← `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`) ← `Nokogiri::XML::Node#children` ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (`gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`) ← `Loofah::Scrubber#traverse` (80) ← `Loofah::ScrubBehavior::Node#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:32`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (52) ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Integer#upto` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:52`) ← `Loofah::ScrubBehavior::Node#scrub!` (32) ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.4:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 1.4% |                 23 | `Nokogiri::XML::Node#attribute_nodes` ← `Rails::HTML::PermitScrubber#scrub_attributes` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112`) ← `Rails::HTML::PermitScrubber#scrub` (66) ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (`gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`) ← `Loofah::Scrubber#traverse` (80) ← `Loofah::ScrubBehavior::Node#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:32`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (52) ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Integer#upto` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:52`) ← `Loofah::ScrubBehavior::Node#scrub!` (32) ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.4:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 1.3% |                 22 | `Enumerable#inject` ← `I18n::Backend::Simple::Implementation#lookup` (`gem:i18n-1.15.2:lib/i18n/backend/simple.rb:93`) ← `I18n::Backend::Base#translate` (`gem:i18n-1.15.2:lib/i18n/backend/base.rb:28`) ← `I18n::Backend::Fallbacks#translate` (`gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`) ← `Kernel#catch` ← `I18n::Backend::Fallbacks#translate` (`gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`) ← `Array#each` (`<internal:array>:219`) ← `I18n::Backend::Fallbacks#translate` (`gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`) ← `I18n::Base#translate_key` (`gem:i18n-1.15.2:lib/i18n.rb:422`) ← `Kernel#catch` ← `I18n::Base#translate_key` (`gem:i18n-1.15.2:lib/i18n.rb:422`) ← `I18n::Base#translate` (241) ← `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:158`) ← `ActiveSupport::NumberHelper::NumberConverter#format_options` (148) ← `ActiveSupport::NumberHelper::NumberConverter#options` (144) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#delimiter_pattern` (`gem:activesupport-8.1.4:lib/active_support/number_helper/number_to_delimited_converter.rb:39`) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (15) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` (10) ← `ActiveSupport::NumberHelper::NumberConverter#execute` (`gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:133`) ← `ActiveSupport::NumberHelper::NumberConverter.convert` (123) ← `ActiveSupport::NumberHelper#number_to_delimited` (`gem:activesupport-8.1.4:lib/active_support/number_helper.rb:264`) ← `Kernel#public_send` ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (`gem:actionview-8.1.4:lib/action_view/helpers/number_helper.rb:130`) ← `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` (155) ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (130) ← `ActionView::Helpers::NumberHelper#number_with_delimiter` (83) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`) |
| 1.2% |                 21 | `String#split` ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (`gem:activesupport-8.1.4:lib/active_support/number_helper/number_to_delimited_converter.rb:15`) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` (10) ← `ActiveSupport::NumberHelper::NumberConverter#execute` (`gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:133`) ← `ActiveSupport::NumberHelper::NumberConverter.convert` (123) ← `ActiveSupport::NumberHelper#number_to_delimited` (`gem:activesupport-8.1.4:lib/active_support/number_helper.rb:264`) ← `Kernel#public_send` ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (`gem:actionview-8.1.4:lib/action_view/helpers/number_helper.rb:130`) ← `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` (155) ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (130) ← `ActionView::Helpers::NumberHelper#number_with_delimiter` (83) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 1.2% |                 21 | `Module#extend_object` ← `Kernel#extend` ← `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`) ← `Array#each` (`<internal:array>:219`) ← `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`) ← `Hash#each` ← `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`) ← `Nokogiri::XML::Node#attribute_nodes` ← `Rails::HTML::PermitScrubber#scrub_attributes` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112`) ← `Rails::HTML::PermitScrubber#scrub` (66) ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (`gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`) ← `Loofah::Scrubber#traverse` (80) ← `Loofah::ScrubBehavior::Node#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:32`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (52) ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Integer#upto` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:52`) ← `Loofah::ScrubBehavior::Node#scrub!` (32) ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.4:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 1.2% |                 20 | `Nokogiri::HTML4::Document.new` ← `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:171`) ← `Loofah.html5_fragment` (`gem:loofah-2.25.3:lib/loofah.rb:102`) ← `Rails::HTML::Concern::Parser::HTML5#parse_fragment` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:55`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.4:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 1.2% |                 20 | `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`) ← `Hash#each` ← `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`) ← `Nokogiri::XML::Node#attribute_nodes` ← `Rails::HTML::PermitScrubber#scrub_attributes` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112`) ← `Rails::HTML::PermitScrubber#scrub` (66) ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (`gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`) ← `Loofah::Scrubber#traverse` (80) ← `Loofah::ScrubBehavior::Node#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:32`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (52) ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Integer#upto` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:52`) ← `Loofah::ScrubBehavior::Node#scrub!` (32) ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.4:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 1.2% |                 20 | `String.new` ← `Nokogiri::XML::Node#serialize` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:1417`) ← `Nokogiri::XML::Node#to_format` (1676) ← `Nokogiri::XML::Node#to_html` (1444) ← `Nokogiri::XML::NodeSet#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343`) ← `Enumerable#map` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Integer#upto` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Enumerable#map` ← `Nokogiri::XML::NodeSet#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343`) ← `Nokogiri::XML::DocumentFragment#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:138`) ← `Rails::HTML::Sanitizer#properly_encode` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:32`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` (191) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.4:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 1.2% |                 20 | `Rails::HTML::Sanitizer#properly_encode` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:32`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` (191) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.4:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 1.1% |                 19 | `Hash#except` ← `I18n::Utils.except` (`gem:i18n-1.15.2:lib/i18n/utils.rb:7`) ← `I18n::Backend::Base#translate` (`gem:i18n-1.15.2:lib/i18n/backend/base.rb:28`) ← `I18n::Backend::Fallbacks#translate` (`gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`) ← `Kernel#catch` ← `I18n::Backend::Fallbacks#translate` (`gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`) ← `Array#each` (`<internal:array>:219`) ← `I18n::Backend::Fallbacks#translate` (`gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`) ← `I18n::Base#translate_key` (`gem:i18n-1.15.2:lib/i18n.rb:422`) ← `Kernel#catch` ← `I18n::Base#translate_key` (`gem:i18n-1.15.2:lib/i18n.rb:422`) ← `I18n::Base#translate` (241) ← `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:158`) ← `ActiveSupport::NumberHelper::NumberConverter#format_options` (148) ← `ActiveSupport::NumberHelper::NumberConverter#options` (144) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#delimiter_pattern` (`gem:activesupport-8.1.4:lib/active_support/number_helper/number_to_delimited_converter.rb:39`) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (15) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` (10) ← `ActiveSupport::NumberHelper::NumberConverter#execute` (`gem:activesupport-8.1.4:lib/active_support/number_helper/number_converter.rb:133`) ← `ActiveSupport::NumberHelper::NumberConverter.convert` (123) ← `ActiveSupport::NumberHelper#number_to_delimited` (`gem:activesupport-8.1.4:lib/active_support/number_helper.rb:264`) ← `Kernel#public_send` ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (`gem:actionview-8.1.4:lib/action_view/helpers/number_helper.rb:130`) ← `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` (155) ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (130) ← `ActionView::Helpers::NumberHelper#number_with_delimiter` (83) ← `#<Class:0x0000ffff919ee6c0>#_app_views_statuses_index_html_erb__3578259507958120886_3144` (`app/views/statuses/index.html.erb`)                                           |
