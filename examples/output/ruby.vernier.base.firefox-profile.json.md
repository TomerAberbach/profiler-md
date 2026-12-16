# Sampling profile

Collected 1,025 samples in a 2.01s recording.

| Category         |     % | Samples |
| ---------------- | ----: | ------: |
| Third-party      | 51.7% |     530 |
| Native           | 42.7% |     438 |
| Ours             |  3.2% |      33 |
| Standard library |  2.3% |      24 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
└── … 1,023 samples (99.8%) <top (required)> at profile.rb
    ├── 1,011 samples (98.6%) Rails::Engine#call at gem:railties-8.1.3.1:lib/rails/engine.rb:532
    │   └── 1,007 samples (98.2%) ActionDispatch::AssumeSSL#call at gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/assume_ssl.rb:18
    │       └── … 1,004 samples (98.0%) ActionDispatch::Static#call at gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/static.rb:26
    │           ├── … 966 samples (94.2%) Rails::Rack::Logger#call_app at gem:railties-8.1.3.1:lib/rails/rack/logger.rb:33
    │           │   └── … 964 samples (94.0%) ActionDispatch::Cookies#call at gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:706
    │           │       ├── 954 samples (93.1%) Rack::Session::Abstract::Persisted#call at gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:267
    │           │       │   └── 954 samples (93.1%) Rack::Session::Abstract::Persisted#context at 271
    │           │       │       ├── … 922 samples (90.0%) Rack::ETag#call at gem:rack-3.2.9:lib/rack/etag.rb:28
    │           │       │       │   ├── … 902 samples (88.0%) ActionDispatch::Journey::Router#serve at gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:30
    │           │       │       │   │   ├── … 887 samples (86.5%) ActionController::Metal#dispatch at gem:actionpack-8.1.3.1:lib/action_controller/metal.rb:249
    │           │       │       │   │   │   └── 881 samples (86.0%) ActionView::Rendering#process at gem:actionview-8.1.3.1:lib/action_view/rendering.rb:38
    │           │       │       │   │   │       └── … 875 samples (85.4%) ActionController::Instrumentation#process_action at gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59
    │           │       │       │   │   │           ├── … 849 samples (82.8%) ActionController::Rescue#process_action at gem:actionpack-8.1.3.1:lib/action_controller/metal/rescue.rb:35
    │           │       │       │   │   │           │   └── 849 samples (82.8%) AbstractController::Callbacks#process_action at gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265
    │           │       │       │   │   │           │       ├── … 814 samples (79.4%) ActionController::ImplicitRender#default_render at gem:actionpack-8.1.3.1:lib/action_controller/metal/implicit_render.rb:37
    │           │       │       │   │   │           │       │   ├── … 801 samples (78.1%) AbstractController::Rendering#render at gem:actionpack-8.1.3.1:lib/abstract_controller/rendering.rb:26
    │           │       │       │   │   │           │       │   │   ├── … 790 samples (77.1%) ActionView::Rendering#_render_template at gem:actionview-8.1.3.1:lib/action_view/rendering.rb:127
    │           │       │       │   │   │           │       │   │   │   └── … 783 samples (76.4%) ActionView::TemplateRenderer#render at gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:5
    │           │       │       │   │   │           │       │   │   │       ├── 774 samples (75.5%) ActionView::TemplateRenderer#render_template at 58
    │           │       │       │   │   │           │       │   │   │       │   ├── … 699 samples (68.2%) Kernel#public_send
    │           │       │       │   │   │           │       │   │   │       │   │   ├── 595 samples (58.0%, self 2.9%) #<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128 at app/views/statuses/index.html.erb
    │           │       │       │   │   │           │       │   │   │       │   │   │   ├── … 13 samples (1.3%, self 1.1%) ActionView::OutputBuffer#<< at gem:actionview-8.1.3.1:lib/action_view/buffers.rb:42
    │           │       │       │   │   │           │       │   │   │       │   │   │   └── 552 samples (53.9%) 9 more callees, led by (45.1%) ActionView::Helpers::SanitizeHelper#sanitize at gem:actionview-8.1.3.1:lib/action_view/helpers/sanitize_helper.rb:117
    │           │       │       │   │   │           │       │   │   │       │   │   └── … 102 samples (10.0%) ActiveSupport::NumberHelper#number_to_delimited at gem:activesupport-8.1.3.1:lib/active_support/number_helper.rb:264 …
    │           │       │       │   │   │           │       │   │   │       │   └── 71 samples (6.9%) 2 more callees, led by (6.5%) ActionView::TemplateRenderer#render_with_layout at 71
    │           │       │       │   │   │           │       │   │   │       └── 4 samples (0.4%) ActionView::TemplateRenderer#determine_template at 16
    │           │       │       │   │   │           │       │   │   └── 4 samples (0.4%) ActionController::Rendering#_set_rendered_content_type at gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:220
    │           │       │       │   │   │           │       │   └── 10 samples (1.0%) ActionView::ViewPaths#template_exists? at gem:actionview-8.1.3.1:lib/action_view/view_paths.rb:11 …
    │           │       │       │   │   │           │       └── … 30 samples (2.9%) ActiveSupport::Callbacks::Filters::Before#call at gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:173
    │           │       │       │   │   │           │           └── … 23 samples (2.2%, self 2.0%) Kernel.require
    │           │       │       │   │   │           └── 24 samples (2.3%) 4 more callees, led by (1.7%) ActionDispatch::Http::FilterParameters#filtered_parameters at gem:actionpack-8.1.3.1:lib/action_dispatch/http/filter_parameters.rb:35
    │           │       │       │   │   └── 5 samples (0.5%) ActionDispatch::Journey::Router#recognize at 43
    │           │       │       │   └── 17 samples (1.7%) 2 more callees, led by (1.4%) Rack::ETag#digest_body at 61
    │           │       │       └── 30 samples (2.9%) 3 more callees, led by (2.6%) ActionDispatch::Session::SessionObject#commit_session at gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/session/abstract_store.rb:72
    │           │       └── 10 samples (1.0%) 3 more callees, led by (0.7%) ActionDispatch::Cookies::CookieJar#write at 429
    │           └── … 28 samples (2.7%) ActionDispatch::FileHandler#try_precompressed_files at gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/static.rb:122
    │               └── … 26 samples (2.5%) ActionDispatch::FileHandler#file_readable? at gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/static.rb:144
    │                   └── 26 samples (2.5%) File.file?
    └── 12 samples (1.2%) 3 more callees, led by (1.0%) Rack::BodyProxy#close at gem:rack-3.2.9:lib/rack/body_proxy.rb:28
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|    % | Samples | Function                                                                                   | Location                                                                            |
| ---: | ------: | ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------- |
| 3.7% |      38 | `Module#extend_object`                                                                     | `<unknown>`                                                                         |
| 3.6% |      37 | `Nokogiri::Gumbo.fragment`                                                                 | `<unknown>`                                                                         |
| 2.9% |      30 | `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` | `app/views/statuses/index.html.erb`                                                 |
| 2.5% |      26 | `Kernel.require`                                                                           | `<unknown>`                                                                         |
| 2.5% |      26 | `Nokogiri::XML::Document#decorate`                                                         | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`            |
| 2.5% |      26 | `File.file?`                                                                               | `<unknown>`                                                                         |
| 2.3% |      24 | `Nokogiri::XML::NodeSet#each`                                                              | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`            |
| 2.0% |      21 | `Nokogiri::HTML4::Document.new`                                                            | `<unknown>`                                                                         |
| 1.8% |      18 | `Kernel#dup`                                                                               | `<unknown>`                                                                         |
| 1.6% |      16 | `String#gsub`                                                                              | `<unknown>`                                                                         |
| 1.5% |      15 | `Nokogiri::XML::Node#children`                                                             | `<unknown>`                                                                         |
| 1.4% |      14 | `Class#new`                                                                                | `<unknown>`                                                                         |
| 1.4% |      14 | `ActionView::OutputBuffer#<<`                                                              | `gem:actionview-8.1.3.1:lib/action_view/buffers.rb:42`                              |
| 1.4% |      14 | `Nokogiri::XML::Node#html_standard_serialize`                                              | `<unknown>`                                                                         |
| 1.4% |      14 | `String.new`                                                                               | `<unknown>`                                                                         |
| 1.3% |      13 | `Nokogiri::HTML5::DocumentFragment#initialize`                                             | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/document_fragment.rb:146` |
| 1.3% |      13 | `Nokogiri::XML::Node#node_name`                                                            | `<unknown>`                                                                         |
| 1.2% |      12 | `Nokogiri::HTML5::Node#write_to`                                                           | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:39`               |
| 1.2% |      12 | `Digest::Base#<<`                                                                          | `<unknown>`                                                                         |
| 1.1% |      11 | `Array#each`                                                                               | `<internal:array>:219`                                                              |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Third-party

|    % | Samples | Function                                                           | Location                                                                             |
| ---: | ------: | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| 2.5% |      26 | `Nokogiri::XML::Document#decorate`                                 | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`             |
| 2.3% |      24 | `Nokogiri::XML::NodeSet#each`                                      | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`             |
| 1.4% |      14 | `ActionView::OutputBuffer#<<`                                      | `gem:actionview-8.1.3.1:lib/action_view/buffers.rb:42`                               |
| 1.3% |      13 | `Nokogiri::HTML5::DocumentFragment#initialize`                     | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/document_fragment.rb:146`  |
| 1.2% |      12 | `Nokogiri::HTML5::Node#write_to`                                   | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:39`                |
| 1.0% |      10 | `Loofah::Scrubber#traverse_conditionally_bottom_up`                | `gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`                                       |
| 0.8% |       8 | `Rails::HTML::Concern::Scrubber::SafeList#scrub`                   | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160`                     |
| 0.8% |       8 | `I18n::Backend::Fallbacks#translate`                               | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`                                   |
| 0.8% |       8 | `Nokogiri::XML::DocumentFragment#to_html`                          | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:138`    |
| 0.7% |       7 | `Rails::HTML::PermitScrubber#scrub_attributes`                     | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112`                     |
| 0.7% |       7 | `Rails::HTML::PermitScrubber#scrub`                                | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:66`                      |
| 0.7% |       7 | `Loofah::ScrubBehavior::NodeSet#scrub!`                            | `gem:loofah-2.25.3:lib/loofah/concerns.rb:52`                                        |
| 0.7% |       7 | `Nokogiri::XML::Node#serialize`                                    | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:1417`                |
| 0.6% |       6 | `I18n::Base#normalize_keys`                                        | `gem:i18n-1.15.2:lib/i18n.rb:393`                                                    |
| 0.6% |       6 | `Loofah::HTML5::Scrub.allowed_uri?`                                | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:230`                                    |
| 0.6% |       6 | `Nokogiri::XML::NodeSet#to_html`                                   | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343`             |
| 0.5% |       5 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` | `gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_converter.rb:155` |
| 0.5% |       5 | `I18n::Backend::Fallbacks#extract_non_symbol_default!`             | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:97`                                   |
| 0.5% |       5 | `Rails::HTML::Sanitizer#properly_encode`                           | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:32`                      |
| 0.4% |       4 | `Loofah::ScrubBehavior::Node#scrub!`                               | `gem:loofah-2.25.3:lib/loofah/concerns.rb:32`                                        |

##### Native

|    % | Samples | Function                                      | Location    |
| ---: | ------: | --------------------------------------------- | ----------- |
| 3.7% |      38 | `Module#extend_object`                        | `<unknown>` |
| 3.6% |      37 | `Nokogiri::Gumbo.fragment`                    | `<unknown>` |
| 2.5% |      26 | `Kernel.require`                              | `<unknown>` |
| 2.5% |      26 | `File.file?`                                  | `<unknown>` |
| 2.0% |      21 | `Nokogiri::HTML4::Document.new`               | `<unknown>` |
| 1.8% |      18 | `Kernel#dup`                                  | `<unknown>` |
| 1.6% |      16 | `String#gsub`                                 | `<unknown>` |
| 1.5% |      15 | `Nokogiri::XML::Node#children`                | `<unknown>` |
| 1.4% |      14 | `Class#new`                                   | `<unknown>` |
| 1.4% |      14 | `Nokogiri::XML::Node#html_standard_serialize` | `<unknown>` |
| 1.4% |      14 | `String.new`                                  | `<unknown>` |
| 1.3% |      13 | `Nokogiri::XML::Node#node_name`               | `<unknown>` |
| 1.2% |      12 | `Digest::Base#<<`                             | `<unknown>` |
| 1.1% |      11 | `String#gsub!`                                | `<unknown>` |
| 1.0% |      10 | `String#split`                                | `<unknown>` |
| 1.0% |      10 | `String#encode`                               | `<unknown>` |
| 0.8% |       8 | `Enumerable#detect`                           | `<unknown>` |
| 0.7% |       7 | `String#initialize`                           | `<unknown>` |
| 0.7% |       7 | `Nokogiri::XML::Node#content`                 | `<unknown>` |
| 0.6% |       6 | `Nokogiri::XML::Attr#value=`                  | `<unknown>` |

##### Ours

|    % | Samples | Function                                                                                        | Location                                   |
| ---: | ------: | ----------------------------------------------------------------------------------------------- | ------------------------------------------ |
| 2.9% |      30 | `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128`      | `app/views/statuses/index.html.erb`        |
| 0.2% |       2 | `#<Class:0x0000ffff763953c0>#_app_views_layouts_application_html_erb___961445036233957039_3952` | `app/views/layouts/application.html.erb`   |
| 0.1% |       1 | `StatusesController#index`                                                                      | `app/controllers/statuses_controller.rb:4` |

##### Standard library

|    % | Samples | Function                                    | Location                             |
| ---: | ------: | ------------------------------------------- | ------------------------------------ |
| 1.1% |      11 | `Array#each`                                | `<internal:array>:219`               |
| 0.3% |       3 | `Gem::BUNDLED_GEMS.warning?`                | `rubylib:3.4.11:bundled_gems.rb:132` |
| 0.3% |       3 | `Set#include?`                              | `rubylib:3.4.11:set.rb:396`          |
| 0.2% |       2 | `Dir.glob`                                  | `<internal:dir>:410`                 |
| 0.1% |       1 | `Array#map`                                 | `<internal:array>:237`               |
| 0.1% |       1 | `OpenSSL::HMAC.digest`                      | `rubylib:3.4.11:openssl/hmac.rb:35`  |
| 0.1% |       1 | `Array#select`                              | `<internal:array>:262`               |
| 0.1% |       1 | `Singleton::SingletonClassMethods#instance` | `rubylib:3.4.11:singleton.rb:126`    |
| 0.1% |       1 | `MonitorMixin#new_cond`                     | `rubylib:3.4.11:monitor.rb:209`      |

#### Lines

Lines with the largest contribution to each function's self samples.

##### `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`)

|    % | Samples | Location                              |
| ---: | ------: | ------------------------------------- |
| 3.3% |       1 | `app/views/statuses/index.html.erb:9` |

##### `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`)

|    % | Samples | Location                                                                 |
| ---: | ------: | ------------------------------------------------------------------------ |
| 3.8% |       1 | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:411` |
| 3.8% |       1 | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:413` |

##### `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`)

|    % | Samples | Location                                                                 |
| ---: | ------: | ------------------------------------------------------------------------ |
| 8.3% |       2 | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:234` |
| 4.2% |       1 | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:237` |

##### `Nokogiri::HTML5::Node#write_to` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:39`)

|    % | Samples | Location                                                              |
| ---: | ------: | --------------------------------------------------------------------- |
| 8.3% |       1 | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:44` |

##### `Array#each` (`<internal:array>:219`)

|    % | Samples | Location               |
| ---: | ------: | ---------------------- |
| 9.1% |       1 | `<internal:array>:222` |

##### `Loofah::ScrubBehavior::Node#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:32`)

|     % | Samples | Location                                      |
| ----: | ------: | --------------------------------------------- |
| 25.0% |       1 | `gem:loofah-2.25.3:lib/loofah/concerns.rb:38` |

##### `Dir.glob` (`<internal:dir>:410`)

|      % | Samples | Location             |
| -----: | ------: | -------------------- |
| 100.0% |       2 | `<internal:dir>:412` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `Module#extend_object` (`<unknown>`)

|      % | Samples | Caller          | Location    |
| -----: | ------: | --------------- | ----------- |
| 100.0% |      38 | `Kernel#extend` | `<unknown>` |

##### `Nokogiri::Gumbo.fragment` (`<unknown>`)

|      % | Samples | Caller                                         | Location                                                                            |
| -----: | ------: | ---------------------------------------------- | ----------------------------------------------------------------------------------- |
| 100.0% |      37 | `Nokogiri::HTML5::DocumentFragment#initialize` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/document_fragment.rb:146` |

##### `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`)

|     % | Samples | Caller               | Location               |
| ----: | ------: | -------------------- | ---------------------- |
| 96.7% |      29 | `Array#each`         | `<internal:array>:219` |
|  3.3% |       1 | `Kernel#public_send` | `<unknown>`            |

##### `Kernel.require` (`<unknown>`)

|      % | Samples | Caller             | Location                            |
| -----: | ------: | ------------------ | ----------------------------------- |
| 100.0% |      26 | `#replace_require` | `rubylib:3.4.11:bundled_gems.rb:73` |

##### `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`)

|     % | Samples | Caller                                | Location    |
| ----: | ------: | ------------------------------------- | ----------- |
| 84.6% |      22 | `Hash#each`                           | `<unknown>` |
| 11.5% |       3 | `Nokogiri::XML::Node#children`        | `<unknown>` |
|  3.8% |       1 | `Nokogiri::XML::Node#internal_subset` | `<unknown>` |

##### `File.file?` (`<unknown>`)

|      % | Samples | Caller                                       | Location                                                              |
| -----: | ------: | -------------------------------------------- | --------------------------------------------------------------------- |
| 100.0% |      26 | `ActionDispatch::FileHandler#file_readable?` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/static.rb:144` |

##### `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`)

|     % | Samples | Caller                                              | Location                                       |
| ----: | ------: | --------------------------------------------------- | ---------------------------------------------- |
| 37.5% |       9 | `Loofah::ScrubBehavior::NodeSet#scrub!`             | `gem:loofah-2.25.3:lib/loofah/concerns.rb:52`  |
| 29.2% |       7 | `Integer#upto`                                      | `<unknown>`                                    |
| 29.2% |       7 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `gem:loofah-2.25.3:lib/loofah/scrubber.rb:131` |
|  4.2% |       1 | `Enumerable#map`                                    | `<unknown>`                                    |

##### `Nokogiri::HTML4::Document.new` (`<unknown>`)

|      % | Samples | Caller                                             | Location                                       |
| -----: | ------: | -------------------------------------------------- | ---------------------------------------------- |
| 100.0% |      21 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse` | `gem:loofah-2.25.3:lib/loofah/concerns.rb:171` |

##### `Kernel#dup` (`<unknown>`)

|     % | Samples | Caller                                                                | Location                                                                             |
| ----: | ------: | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| 27.8% |       5 | `ActionController::UrlFor#url_options`                                | `gem:actionpack-8.1.3.1:lib/action_controller/metal/url_for.rb:37`                   |
| 16.7% |       3 | `Rails::HTML::PermitScrubber#attributes=`                             | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:62`                      |
| 16.7% |       3 | `ActionDispatch::Journey::Format#evaluate`                            | `gem:actionpack-8.1.3.1:lib/action_dispatch/journey/visitors.rb:39`                  |
| 16.7% |       3 | `ActiveSupport::NumberHelper::NumberConverter#default_format_options` | `gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_converter.rb:149` |
| 16.7% |       3 | `Rails::HTML::PermitScrubber#tags=`                                   | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:58`                      |

##### `String#gsub` (`<unknown>`)

|     % | Samples | Caller                                                      | Location                                                                |
| ----: | ------: | ----------------------------------------------------------- | ----------------------------------------------------------------------- |
| 43.8% |       7 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape` | `gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router/utils.rb:72` |
| 43.8% |       7 | `Loofah::HTML5::Scrub.decode_numeric_character_references`  | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:265`                       |
| 12.5% |       2 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!`    | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:299`                       |

##### `Nokogiri::XML::Node#children` (`<unknown>`)

|     % | Samples | Caller                                              | Location                                                                          |
| ----: | ------: | --------------------------------------------------- | --------------------------------------------------------------------------------- |
| 60.0% |       9 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`                                    |
| 26.7% |       4 | `Loofah::ScrubBehavior::Node#scrub!`                | `gem:loofah-2.25.3:lib/loofah/concerns.rb:32`                                     |
| 13.3% |       2 | `Nokogiri::XML::DocumentFragment#to_html`           | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:138` |

##### `Class#new` (`<unknown>`)

|     % | Samples | Caller                                                 | Location                                                                             |
| ----: | ------: | ------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| 28.6% |       4 | `ActiveSupport::NumberHelper::NumberConverter.convert` | `gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_converter.rb:120` |
| 28.6% |       4 | `Rails::HTML::Concern::Scrubber::SafeList#scrub`       | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160`                     |
| 21.4% |       3 | `Nokogiri::HTML5::Node#write_to`                       | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:39`                |
|  7.1% |       1 | `ActionView::Template#render`                          | `gem:actionview-8.1.3.1:lib/action_view/template.rb:271`                             |
|  7.1% |       1 | `ActiveSupport::Notifications::Fanout#build_handle`    | `gem:activesupport-8.1.3.1:lib/active_support/notifications/fanout.rb:286`           |

##### `ActionView::OutputBuffer#<<` (`gem:actionview-8.1.3.1:lib/action_view/buffers.rb:42`)

|     % | Samples | Caller                                                                                          | Location                                 |
| ----: | ------: | ----------------------------------------------------------------------------------------------- | ---------------------------------------- |
| 78.6% |      11 | `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128`      | `app/views/statuses/index.html.erb`      |
| 21.4% |       3 | `#<Class:0x0000ffff763953c0>#_app_views_layouts_application_html_erb___961445036233957039_3952` | `app/views/layouts/application.html.erb` |

##### `Nokogiri::XML::Node#html_standard_serialize` (`<unknown>`)

|      % | Samples | Caller                           | Location                                                              |
| -----: | ------: | -------------------------------- | --------------------------------------------------------------------- |
| 100.0% |      14 | `Nokogiri::HTML5::Node#write_to` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:39` |

##### `String.new` (`<unknown>`)

|     % | Samples | Caller                          | Location                                                                            |
| ----: | ------: | ------------------------------- | ----------------------------------------------------------------------------------- |
| 78.6% |      11 | `String#html_safe`              | `gem:activesupport-8.1.3.1:lib/active_support/core_ext/string/output_safety.rb:241` |
| 21.4% |       3 | `Nokogiri::XML::Node#serialize` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:1417`               |

##### `Nokogiri::HTML5::DocumentFragment#initialize` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/document_fragment.rb:146`)

|      % | Samples | Caller                                | Location                                                                         |
| -----: | ------: | ------------------------------------- | -------------------------------------------------------------------------------- |
| 100.0% |      13 | `Nokogiri::XML::DocumentFragment.new` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:42` |

##### `Nokogiri::XML::Node#node_name` (`<unknown>`)

|     % | Samples | Caller                                                   | Location                                                             |
| ----: | ------: | -------------------------------------------------------- | -------------------------------------------------------------------- |
| 30.8% |       4 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:299`                    |
| 23.1% |       3 | `Rails::HTML::PermitScrubber#allowed_node?`              | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:83`      |
| 23.1% |       3 | `Rails::HTML::PermitScrubber#scrub_attributes`           | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112`     |
|  7.7% |       1 | `Loofah::HTML5::Scrub.prefixed_attribute_name`           | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:99`                     |
|  7.7% |       1 | `Nokogiri::XML::Node#attributes`                         | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:737` |

##### `Nokogiri::HTML5::Node#write_to` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:39`)

|      % | Samples | Caller                          | Location                                                              |
| -----: | ------: | ------------------------------- | --------------------------------------------------------------------- |
| 100.0% |      12 | `Nokogiri::XML::Node#serialize` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:1417` |

##### `Digest::Base#<<` (`<unknown>`)

|      % | Samples | Caller                   | Location                             |
| -----: | ------: | ------------------------ | ------------------------------------ |
| 100.0% |      12 | `Rack::ETag#digest_body` | `gem:rack-3.2.9:lib/rack/etag.rb:61` |

##### `Array#each` (`<internal:array>:219`)

|     % | Samples | Caller                                                                                     | Location                                                            |
| ----: | ------: | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------- |
| 18.2% |       2 | `ActionDispatch::Journey::Format#evaluate`                                                 | `gem:actionpack-8.1.3.1:lib/action_dispatch/journey/visitors.rb:39` |
|  9.1% |       1 | `ActiveSupport::Callbacks::CallbackSequence#invoke_before`                                 | `gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:559`     |
|  9.1% |       1 | `Enumerable#each_with_index`                                                               | `<unknown>`                                                         |
|  9.1% |       1 | `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` | `app/views/statuses/index.html.erb`                                 |
|  9.1% |       1 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!`                                   | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:299`                   |

##### `String#gsub!` (`<unknown>`)

|     % | Samples | Caller                                                          | Location                                                                                         |
| ----: | ------: | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 63.6% |       7 | `Loofah::HTML5::Scrub.allowed_uri?`                             | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:230`                                                |
| 36.4% |       4 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_to_delimited_converter.rb:17` |

##### `Loofah::Scrubber#traverse_conditionally_bottom_up` (`gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`)

|     % | Samples | Caller                                              | Location                                       |
| ----: | ------: | --------------------------------------------------- | ---------------------------------------------- |
| 60.0% |       6 | `Loofah::Scrubber#traverse`                         | `gem:loofah-2.25.3:lib/loofah/scrubber.rb:80`  |
| 40.0% |       4 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `gem:loofah-2.25.3:lib/loofah/scrubber.rb:131` |

##### `String#split` (`<unknown>`)

|     % | Samples | Caller                                                          | Location                                                                                         |
| ----: | ------: | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 80.0% |       8 | `Loofah::HTML5::Scrub.allowed_uri?`                             | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:230`                                                |
| 20.0% |       2 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_to_delimited_converter.rb:17` |

##### `String#encode` (`<unknown>`)

|     % | Samples | Caller                              | Location                                                              |
| ----: | ------: | ----------------------------------- | --------------------------------------------------------------------- |
| 90.0% |       9 | `Nokogiri::HTML5::Node#write_to`    | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:39` |
| 10.0% |       1 | `Loofah::HTML5::Scrub.allowed_uri?` | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:230`                     |

##### `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160`)

|      % | Samples | Caller                                            | Location                                                        |
| -----: | ------: | ------------------------------------------------- | --------------------------------------------------------------- |
| 100.0% |       8 | `Rails::HTML::Concern::ComposedSanitize#sanitize` | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:39` |

##### `I18n::Backend::Fallbacks#translate` (`gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`)

|      % | Samples | Caller         | Location    |
| -----: | ------: | -------------- | ----------- |
| 100.0% |       8 | `Kernel#catch` | `<unknown>` |

##### `Nokogiri::XML::DocumentFragment#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:138`)

|      % | Samples | Caller                                   | Location                                                        |
| -----: | ------: | ---------------------------------------- | --------------------------------------------------------------- |
| 100.0% |       8 | `Rails::HTML::Sanitizer#properly_encode` | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:32` |

##### `Enumerable#detect` (`<unknown>`)

|     % | Samples | Caller                                                 | Location                                           |
| ----: | ------: | ------------------------------------------------------ | -------------------------------------------------- |
| 62.5% |       5 | `I18n::Backend::Fallbacks#extract_non_symbol_default!` | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:97` |
| 37.5% |       3 | `Array#each`                                           | `<internal:array>:219`                             |

##### `Rails::HTML::PermitScrubber#scrub_attributes` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112`)

|     % | Samples | Caller                              | Location                                                        |
| ----: | ------: | ----------------------------------- | --------------------------------------------------------------- |
| 57.1% |       4 | `Array#each`                        | `<internal:array>:219`                                          |
| 42.9% |       3 | `Rails::HTML::PermitScrubber#scrub` | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:66` |

##### `Rails::HTML::PermitScrubber#scrub` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:66`)

|      % | Samples | Caller                                              | Location                                       |
| -----: | ------: | --------------------------------------------------- | ---------------------------------------------- |
| 100.0% |       7 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `gem:loofah-2.25.3:lib/loofah/scrubber.rb:131` |

##### `Loofah::ScrubBehavior::NodeSet#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:52`)

|     % | Samples | Caller                               | Location                                                                 |
| ----: | ------: | ------------------------------------ | ------------------------------------------------------------------------ |
| 71.4% |       5 | `Loofah::ScrubBehavior::Node#scrub!` | `gem:loofah-2.25.3:lib/loofah/concerns.rb:32`                            |
| 28.6% |       2 | `Nokogiri::XML::NodeSet#each`        | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233` |

##### `Nokogiri::XML::Node#serialize` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:1417`)

|      % | Samples | Caller                          | Location                                                              |
| -----: | ------: | ------------------------------- | --------------------------------------------------------------------- |
| 100.0% |       7 | `Nokogiri::XML::Node#to_format` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:1676` |

##### `String#initialize` (`<unknown>`)

|      % | Samples | Caller                                 | Location                                                                           |
| -----: | ------: | -------------------------------------- | ---------------------------------------------------------------------------------- |
| 100.0% |       7 | `ActiveSupport::SafeBuffer#initialize` | `gem:activesupport-8.1.3.1:lib/active_support/core_ext/string/output_safety.rb:70` |

##### `Nokogiri::XML::Node#content` (`<unknown>`)

|     % | Samples | Caller                                                   | Location                                          |
| ----: | ------: | -------------------------------------------------------- | ------------------------------------------------- |
| 71.4% |       5 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:299` |
| 28.6% |       2 | `Loofah::HTML5::Scrub.scrub_uri_attribute`               | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:285` |

##### `I18n::Base#normalize_keys` (`gem:i18n-1.15.2:lib/i18n.rb:393`)

|      % | Samples | Caller                                         | Location                                        |
| -----: | ------: | ---------------------------------------------- | ----------------------------------------------- |
| 100.0% |       6 | `I18n::Backend::Simple::Implementation#lookup` | `gem:i18n-1.15.2:lib/i18n/backend/simple.rb:93` |

##### `Loofah::HTML5::Scrub.allowed_uri?` (`gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:230`)

|      % | Samples | Caller                                     | Location                                          |
| -----: | ------: | ------------------------------------------ | ------------------------------------------------- |
| 100.0% |       6 | `Loofah::HTML5::Scrub.scrub_uri_attribute` | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:285` |

##### `Nokogiri::XML::NodeSet#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343`)

|     % | Samples | Caller                                    | Location                                                                          |
| ----: | ------: | ----------------------------------------- | --------------------------------------------------------------------------------- |
| 66.7% |       4 | `Nokogiri::XML::DocumentFragment#to_html` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:138` |
| 33.3% |       2 | `Enumerable#map`                          | `<unknown>`                                                                       |

##### `Nokogiri::XML::Attr#value=` (`<unknown>`)

|      % | Samples | Caller                                                   | Location                                          |
| -----: | ------: | -------------------------------------------------------- | ------------------------------------------------- |
| 100.0% |       6 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:299` |

##### `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_converter.rb:155`)

|      % | Samples | Caller                                                        | Location                                                                             |
| -----: | ------: | ------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| 100.0% |       5 | `ActiveSupport::NumberHelper::NumberConverter#format_options` | `gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_converter.rb:145` |

##### `I18n::Backend::Fallbacks#extract_non_symbol_default!` (`gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:97`)

|      % | Samples | Caller                               | Location                                           |
| -----: | ------: | ------------------------------------ | -------------------------------------------------- |
| 100.0% |       5 | `I18n::Backend::Fallbacks#translate` | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49` |

##### `Rails::HTML::Sanitizer#properly_encode` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:32`)

|      % | Samples | Caller                                                   | Location                                                         |
| -----: | ------: | -------------------------------------------------------- | ---------------------------------------------------------------- |
| 100.0% |       5 | `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:191` |

##### `Loofah::ScrubBehavior::Node#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:32`)

|     % | Samples | Caller                                           | Location                                                         |
| ----: | ------: | ------------------------------------------------ | ---------------------------------------------------------------- |
| 50.0% |       2 | `Loofah::ScrubBehavior::NodeSet#scrub!`          | `gem:loofah-2.25.3:lib/loofah/concerns.rb:52`                    |
| 50.0% |       2 | `Rails::HTML::Concern::Scrubber::SafeList#scrub` | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160` |

##### `Gem::BUNDLED_GEMS.warning?` (`rubylib:3.4.11:bundled_gems.rb:132`)

|      % | Samples | Caller             | Location                            |
| -----: | ------: | ------------------ | ----------------------------------- |
| 100.0% |       3 | `#replace_require` | `rubylib:3.4.11:bundled_gems.rb:73` |

##### `Set#include?` (`rubylib:3.4.11:set.rb:396`)

|     % | Samples | Caller                                       | Location                                          |
| ----: | ------: | -------------------------------------------- | ------------------------------------------------- |
| 66.7% |       2 | `Loofah::HTML5::Scrub.allowed_uri?`          | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:230` |
| 33.3% |       1 | `Loofah::HTML5::Scrub.scrub_attribute_value` | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:110` |

##### `#<Class:0x0000ffff763953c0>#_app_views_layouts_application_html_erb___961445036233957039_3952` (`app/views/layouts/application.html.erb`)

|      % | Samples | Caller               | Location    |
| -----: | ------: | -------------------- | ----------- |
| 100.0% |       2 | `Kernel#public_send` | `<unknown>` |

##### `Dir.glob` (`<internal:dir>:410`)

|      % | Samples | Caller                                         | Location                                                          |
| -----: | ------: | ---------------------------------------------- | ----------------------------------------------------------------- |
| 100.0% |       2 | `ActionView::FileSystemResolver#template_glob` | `gem:actionview-8.1.3.1:lib/action_view/template/resolver.rb:195` |

##### `StatusesController#index` (`app/controllers/statuses_controller.rb:4`)

|      % | Samples | Caller                                              | Location                                                                        |
| -----: | ------: | --------------------------------------------------- | ------------------------------------------------------------------------------- |
| 100.0% |       1 | `ActionController::BasicImplicitRender#send_action` | `gem:actionpack-8.1.3.1:lib/action_controller/metal/basic_implicit_render.rb:7` |

##### `Array#map` (`<internal:array>:237`)

|      % | Samples | Caller                          | Location                               |
| -----: | ------: | ------------------------------- | -------------------------------------- |
| 100.0% |       1 | `Rack::Utils.set_cookie_header` | `gem:rack-3.2.9:lib/rack/utils.rb:376` |

##### `OpenSSL::HMAC.digest` (`rubylib:3.4.11:openssl/hmac.rb:35`)

|      % | Samples | Caller                                                       | Location                                                                               |
| -----: | ------: | ------------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| 100.0% |       1 | `ActionController::RequestForgeryProtection#csrf_token_hmac` | `gem:actionpack-8.1.3.1:lib/action_controller/metal/request_forgery_protection.rb:594` |

##### `Array#select` (`<internal:array>:262`)

|      % | Samples | Caller                                          | Location                                                               |
| -----: | ------: | ----------------------------------------------- | ---------------------------------------------------------------------- |
| 100.0% |       1 | `ActiveSupport::BroadcastLogger#method_missing` | `gem:activesupport-8.1.3.1:lib/active_support/broadcast_logger.rb:222` |

##### `Singleton::SingletonClassMethods#instance` (`rubylib:3.4.11:singleton.rb:126`)

|      % | Samples | Caller            | Location                                                                 |
| -----: | ------: | ----------------- | ------------------------------------------------------------------------ |
| 100.0% |       1 | `Nokogiri.jruby?` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/version/info.rb:216` |

##### `MonitorMixin#new_cond` (`rubylib:3.4.11:monitor.rb:209`)

|      % | Samples | Caller                                | Location                                                          |
| -----: | ------: | ------------------------------------- | ----------------------------------------------------------------- |
| 100.0% |       1 | `ActionDispatch::Response#initialize` | `gem:actionpack-8.1.3.1:lib/action_dispatch/http/response.rb:197` |

### Total samples

Functions with the most samples collected within the function and its callees.

|      % | Samples | Function                                 | Location                                                                 |
| -----: | ------: | ---------------------------------------- | ------------------------------------------------------------------------ |
| 100.0% |   1,025 | `Kernel#load`                            | `<unknown>`                                                              |
| 100.0% |   1,025 | `block in <main>`                        | `-e:5`                                                                   |
| 100.0% |   1,025 | `Vernier.profile`                        | `gem:vernier-1.12.0:lib/vernier.rb:24`                                   |
| 100.0% |   1,025 | `<main>`                                 | `-e`                                                                     |
|  99.8% |   1,023 | `<top (required)>`                       | `profile.rb`                                                             |
|  98.6% |   1,011 | `Rails::Engine#call`                     | `gem:railties-8.1.3.1:lib/rails/engine.rb:532`                           |
|  98.2% |   1,007 | `ActionDispatch::SSL#call`               | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/ssl.rb:88`        |
|  98.2% |   1,007 | `ActionDispatch::AssumeSSL#call`         | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/assume_ssl.rb:18` |
|  98.0% |   1,005 | `Rack::Sendfile#call`                    | `gem:rack-3.2.9:lib/rack/sendfile.rb:130`                                |
|  98.0% |   1,004 | `ActionDispatch::Static#call`            | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/static.rb:26`     |
|  95.2% |     976 | `ActionDispatch::Executor#call`          | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/executor.rb:13`   |
|  94.6% |     970 | `Rails::Rack::Logger#call_app`           | `gem:railties-8.1.3.1:lib/rails/rack/logger.rb:33`                       |
|  94.6% |     970 | `ActiveSupport::Callbacks#run_callbacks` | `gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`           |
|  94.5% |     969 | `ActionDispatch::RequestId#call`         | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/request_id.rb:31` |
|  94.5% |     969 | `Rack::MethodOverride#call`              | `gem:rack-3.2.9:lib/rack/method_override.rb:19`                          |
|  94.5% |     969 | `Rack::Runtime#call`                     | `gem:rack-3.2.9:lib/rack/runtime.rb:22`                                  |
|  94.4% |     968 | `ActionDispatch::RemoteIp#call`          | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/remote_ip.rb:95`  |
|  94.3% |     967 | `Rails::Rack::Logger#call`               | `gem:railties-8.1.3.1:lib/rails/rack/logger.rb:20`                       |
|  94.3% |     967 | `Rails::Rack::SilenceRequest#call`       | `gem:railties-8.1.3.1:lib/rails/rack/silence_request.rb:27`              |
|  94.0% |     964 | `ActionDispatch::Cookies#call`           | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:706`   |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Third-party

|      % | Samples | Function                                     | Location                                                                       |
| -----: | ------: | -------------------------------------------- | ------------------------------------------------------------------------------ |
| 100.0% |   1,025 | `Vernier.profile`                            | `gem:vernier-1.12.0:lib/vernier.rb:24`                                         |
|  98.6% |   1,011 | `Rails::Engine#call`                         | `gem:railties-8.1.3.1:lib/rails/engine.rb:532`                                 |
|  98.2% |   1,007 | `ActionDispatch::SSL#call`                   | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/ssl.rb:88`              |
|  98.2% |   1,007 | `ActionDispatch::AssumeSSL#call`             | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/assume_ssl.rb:18`       |
|  98.0% |   1,005 | `Rack::Sendfile#call`                        | `gem:rack-3.2.9:lib/rack/sendfile.rb:130`                                      |
|  98.0% |   1,004 | `ActionDispatch::Static#call`                | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/static.rb:26`           |
|  95.2% |     976 | `ActionDispatch::Executor#call`              | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/executor.rb:13`         |
|  94.6% |     970 | `Rails::Rack::Logger#call_app`               | `gem:railties-8.1.3.1:lib/rails/rack/logger.rb:33`                             |
|  94.6% |     970 | `ActiveSupport::Callbacks#run_callbacks`     | `gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`                 |
|  94.5% |     969 | `ActionDispatch::RequestId#call`             | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/request_id.rb:31`       |
|  94.5% |     969 | `Rack::MethodOverride#call`                  | `gem:rack-3.2.9:lib/rack/method_override.rb:19`                                |
|  94.5% |     969 | `Rack::Runtime#call`                         | `gem:rack-3.2.9:lib/rack/runtime.rb:22`                                        |
|  94.4% |     968 | `ActionDispatch::RemoteIp#call`              | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/remote_ip.rb:95`        |
|  94.3% |     967 | `Rails::Rack::Logger#call`                   | `gem:railties-8.1.3.1:lib/rails/rack/logger.rb:20`                             |
|  94.3% |     967 | `Rails::Rack::SilenceRequest#call`           | `gem:railties-8.1.3.1:lib/rails/rack/silence_request.rb:27`                    |
|  94.0% |     964 | `ActionDispatch::Cookies#call`               | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:706`         |
|  94.0% |     964 | `ActionDispatch::Callbacks#call`             | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`        |
|  94.0% |     964 | `ActionDispatch::DebugExceptions#call`       | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/debug_exceptions.rb:30` |
|  94.0% |     964 | `ActionDispatch::ShowExceptions#call`        | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/show_exceptions.rb:31`  |
|  93.1% |     954 | `Rack::Session::Abstract::Persisted#context` | `gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`                   |

##### Native

|      % | Samples | Function                                     | Location    |
| -----: | ------: | -------------------------------------------- | ----------- |
| 100.0% |   1,025 | `Kernel#load`                                | `<unknown>` |
|  73.5% |     753 | `Kernel#public_send`                         | `<unknown>` |
|  23.7% |     243 | `Integer#upto`                               | `<unknown>` |
|   7.4% |      76 | `Enumerable#map`                             | `<unknown>` |
|   7.2% |      74 | `Hash#each`                                  | `<unknown>` |
|   5.8% |      59 | `Kernel#catch`                               | `<unknown>` |
|   5.1% |      52 | `Class#new`                                  | `<unknown>` |
|   5.1% |      52 | `Nokogiri::Gumbo.fragment`                   | `<unknown>` |
|   4.7% |      48 | `Nokogiri::XML::Node#children`               | `<unknown>` |
|   3.7% |      38 | `Module#extend_object`                       | `<unknown>` |
|   3.7% |      38 | `Kernel#extend`                              | `<unknown>` |
|   3.1% |      32 | `Hash#fetch`                                 | `<unknown>` |
|   3.0% |      31 | `Kernel.require`                             | `<unknown>` |
|   2.9% |      30 | `Nokogiri::HTML4::Document.new`              | `<unknown>` |
|   2.8% |      29 | `BasicObject#instance_exec`                  | `<unknown>` |
|   2.5% |      26 | `File.file?`                                 | `<unknown>` |
|   2.1% |      22 | `Kernel#dup`                                 | `<unknown>` |
|   2.1% |      22 | `String.new`                                 | `<unknown>` |
|   2.0% |      20 | `String#gsub`                                | `<unknown>` |
|   1.7% |      17 | `Nokogiri::XML::DocumentFragment.native_new` | `<unknown>` |

##### Ours

|      % | Samples | Function                                                                                        | Location                                   |
| -----: | ------: | ----------------------------------------------------------------------------------------------- | ------------------------------------------ |
| 100.0% |   1,025 | `block in <main>`                                                                               | `-e:5`                                     |
| 100.0% |   1,025 | `<main>`                                                                                        | `-e`                                       |
|  99.8% |   1,023 | `<top (required)>`                                                                              | `profile.rb`                               |
|  68.2% |     699 | `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128`      | `app/views/statuses/index.html.erb`        |
|   5.3% |      54 | `#<Class:0x0000ffff763953c0>#_app_views_layouts_application_html_erb___961445036233957039_3952` | `app/views/layouts/application.html.erb`   |
|   0.1% |       1 | `StatusesController#index`                                                                      | `app/controllers/statuses_controller.rb:4` |

##### Standard library

|     % | Samples | Function                                    | Location                              |
| ----: | ------: | ------------------------------------------- | ------------------------------------- |
| 92.1% |     944 | `Array#each`                                | `<internal:array>:219`                |
|  3.0% |      31 | `#replace_require`                          | `rubylib:3.4.11:bundled_gems.rb:73`   |
|  1.1% |      11 | `Array#map`                                 | `<internal:array>:237`                |
|  0.5% |       5 | `OpenSSL::HMAC.digest`                      | `rubylib:3.4.11:openssl/hmac.rb:35`   |
|  0.5% |       5 | `MonitorMixin#mon_synchronize`              | `rubylib:3.4.11:monitor.rb:200`       |
|  0.3% |       3 | `Integer#times`                             | `<internal:numeric>:250`              |
|  0.3% |       3 | `Gem::BUNDLED_GEMS.warning?`                | `rubylib:3.4.11:bundled_gems.rb:132`  |
|  0.3% |       3 | `Array#select`                              | `<internal:array>:262`                |
|  0.3% |       3 | `OpenSSL::Cipher#random_iv`                 | `rubylib:3.4.11:openssl/cipher.rb:55` |
|  0.3% |       3 | `Set#include?`                              | `rubylib:3.4.11:set.rb:396`           |
|  0.2% |       2 | `Dir.glob`                                  | `<internal:dir>:410`                  |
|  0.2% |       2 | `OpenSSL::PKCS5.pbkdf2_hmac`                | `rubylib:3.4.11:openssl/pkcs5.rb:13`  |
|  0.2% |       2 | `Kernel#tap`                                | `<internal:kernel>:89`                |
|  0.1% |       1 | `Singleton::SingletonClassMethods#instance` | `rubylib:3.4.11:singleton.rb:126`     |
|  0.1% |       1 | `block (3 levels) in <class:Digest>`        | `rubylib:3.4.11:openssl/digest.rb:31` |
|  0.1% |       1 | `MonitorMixin#new_cond`                     | `rubylib:3.4.11:monitor.rb:209`       |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `Kernel#load` (`<unknown>`)

|      % | Samples | Caller            | Location |
| -----: | ------: | ----------------- | -------- |
| 100.0% |   1,025 | `block in <main>` | `-e:5`   |

##### `block in <main>` (`-e:5`)

|      % | Samples | Caller            | Location                               |
| -----: | ------: | ----------------- | -------------------------------------- |
| 100.0% |   1,025 | `Vernier.profile` | `gem:vernier-1.12.0:lib/vernier.rb:24` |

##### `Vernier.profile` (`gem:vernier-1.12.0:lib/vernier.rb:24`)

|      % | Samples | Caller   | Location |
| -----: | ------: | -------- | -------- |
| 100.0% |   1,025 | `<main>` | `-e`     |

##### `<top (required)>` (`profile.rb`)

|      % | Samples | Caller        | Location    |
| -----: | ------: | ------------- | ----------- |
| 100.0% |   1,023 | `Kernel#load` | `<unknown>` |

##### `Rails::Engine#call` (`gem:railties-8.1.3.1:lib/rails/engine.rb:532`)

|      % | Samples | Caller             | Location     |
| -----: | ------: | ------------------ | ------------ |
| 100.0% |   1,011 | `<top (required)>` | `profile.rb` |

##### `ActionDispatch::SSL#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/ssl.rb:88`)

|      % | Samples | Caller                           | Location                                                                 |
| -----: | ------: | -------------------------------- | ------------------------------------------------------------------------ |
| 100.0% |   1,007 | `ActionDispatch::AssumeSSL#call` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/assume_ssl.rb:18` |

##### `ActionDispatch::AssumeSSL#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/assume_ssl.rb:18`)

|      % | Samples | Caller               | Location                                       |
| -----: | ------: | -------------------- | ---------------------------------------------- |
| 100.0% |   1,007 | `Rails::Engine#call` | `gem:railties-8.1.3.1:lib/rails/engine.rb:532` |

##### `Rack::Sendfile#call` (`gem:rack-3.2.9:lib/rack/sendfile.rb:130`)

|      % | Samples | Caller                     | Location                                                          |
| -----: | ------: | -------------------------- | ----------------------------------------------------------------- |
| 100.0% |   1,005 | `ActionDispatch::SSL#call` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/ssl.rb:88` |

##### `ActionDispatch::Static#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/static.rb:26`)

|      % | Samples | Caller                | Location                                  |
| -----: | ------: | --------------------- | ----------------------------------------- |
| 100.0% |   1,004 | `Rack::Sendfile#call` | `gem:rack-3.2.9:lib/rack/sendfile.rb:130` |

##### `ActionDispatch::Executor#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/executor.rb:13`)

|     % | Samples | Caller                        | Location                                                             |
| ----: | ------: | ----------------------------- | -------------------------------------------------------------------- |
| 99.4% |     970 | `ActionDispatch::Static#call` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/static.rb:26` |
|  0.6% |       6 | `Rack::BodyProxy#close`       | `gem:rack-3.2.9:lib/rack/body_proxy.rb:28`                           |

##### `Rails::Rack::Logger#call_app` (`gem:railties-8.1.3.1:lib/rails/rack/logger.rb:33`)

|     % | Samples | Caller                     | Location                                           |
| ----: | ------: | -------------------------- | -------------------------------------------------- |
| 99.6% |     966 | `Rails::Rack::Logger#call` | `gem:railties-8.1.3.1:lib/rails/rack/logger.rb:20` |
|  0.4% |       4 | `Rack::BodyProxy#close`    | `gem:rack-3.2.9:lib/rack/body_proxy.rb:28`         |

##### `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`)

|     % | Samples | Caller                                         | Location                                                                |
| ----: | ------: | ---------------------------------------------- | ----------------------------------------------------------------------- |
| 99.4% |     964 | `ActionDispatch::Callbacks#call`               | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28` |
| 87.5% |     849 | `AbstractController::Callbacks#process_action` | `gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`       |
|  0.6% |       6 | `ActiveSupport::ExecutionWrapper#complete`     | `gem:activesupport-8.1.3.1:lib/active_support/execution_wrapper.rb:141` |

##### `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/request_id.rb:31`)

|      % | Samples | Caller                      | Location                                        |
| -----: | ------: | --------------------------- | ----------------------------------------------- |
| 100.0% |     969 | `Rack::MethodOverride#call` | `gem:rack-3.2.9:lib/rack/method_override.rb:19` |

##### `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`)

|      % | Samples | Caller               | Location                                |
| -----: | ------: | -------------------- | --------------------------------------- |
| 100.0% |     969 | `Rack::Runtime#call` | `gem:rack-3.2.9:lib/rack/runtime.rb:22` |

##### `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`)

|      % | Samples | Caller                          | Location                                                               |
| -----: | ------: | ------------------------------- | ---------------------------------------------------------------------- |
| 100.0% |     969 | `ActionDispatch::Executor#call` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/executor.rb:13` |

##### `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/remote_ip.rb:95`)

|      % | Samples | Caller                           | Location                                                                 |
| -----: | ------: | -------------------------------- | ------------------------------------------------------------------------ |
| 100.0% |     968 | `ActionDispatch::RequestId#call` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/request_id.rb:31` |

##### `Rails::Rack::Logger#call` (`gem:railties-8.1.3.1:lib/rails/rack/logger.rb:20`)

|      % | Samples | Caller                             | Location                                                    |
| -----: | ------: | ---------------------------------- | ----------------------------------------------------------- |
| 100.0% |     967 | `Rails::Rack::SilenceRequest#call` | `gem:railties-8.1.3.1:lib/rails/rack/silence_request.rb:27` |

##### `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.3.1:lib/rails/rack/silence_request.rb:27`)

|      % | Samples | Caller                          | Location                                                                |
| -----: | ------: | ------------------------------- | ----------------------------------------------------------------------- |
| 100.0% |     967 | `ActionDispatch::RemoteIp#call` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/remote_ip.rb:95` |

##### `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:706`)

|      % | Samples | Caller                           | Location                                                                |
| -----: | ------: | -------------------------------- | ----------------------------------------------------------------------- |
| 100.0% |     964 | `ActionDispatch::Callbacks#call` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28` |

##### `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`)

|      % | Samples | Caller                                   | Location                                                                       |
| -----: | ------: | ---------------------------------------- | ------------------------------------------------------------------------------ |
| 100.0% |     964 | `ActiveSupport::Callbacks#run_callbacks` | `gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`                 |
| 100.0% |     964 | `ActionDispatch::DebugExceptions#call`   | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/debug_exceptions.rb:30` |

##### `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/debug_exceptions.rb:30`)

|      % | Samples | Caller                                | Location                                                                      |
| -----: | ------: | ------------------------------------- | ----------------------------------------------------------------------------- |
| 100.0% |     964 | `ActionDispatch::ShowExceptions#call` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/show_exceptions.rb:31` |

##### `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/show_exceptions.rb:31`)

|      % | Samples | Caller                         | Location                                           |
| -----: | ------: | ------------------------------ | -------------------------------------------------- |
| 100.0% |     964 | `Rails::Rack::Logger#call_app` | `gem:railties-8.1.3.1:lib/rails/rack/logger.rb:33` |

##### `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`)

|      % | Samples | Caller                                    | Location                                                     |
| -----: | ------: | ----------------------------------------- | ------------------------------------------------------------ |
| 100.0% |     954 | `Rack::Session::Abstract::Persisted#call` | `gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:267` |

##### `Array#each` (`<internal:array>:219`)

|     % | Samples | Caller                                                                                     | Location                                                                 |
| ----: | ------: | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| 95.1% |     898 | `ActionDispatch::Journey::Router#recognize`                                                | `gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:43`        |
| 73.4% |     693 | `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` | `app/views/statuses/index.html.erb`                                      |
|  8.5% |      80 | `Rails::HTML::PermitScrubber#scrub_attributes`                                             | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112`         |
|  4.1% |      39 | `Nokogiri::XML::Document#decorate`                                                         | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410` |
|  3.9% |      37 | `ActiveSupport::Callbacks::CallbackSequence#invoke_before`                                 | `gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:559`          |

##### `Kernel#public_send` (`<unknown>`)

|      % | Samples | Caller                                                            | Location                                                              |
| -----: | ------: | ----------------------------------------------------------------- | --------------------------------------------------------------------- |
| 100.0% |     753 | `ActionView::Base#_run`                                           | `gem:actionview-8.1.3.1:lib/action_view/base.rb:264`                  |
|  13.8% |     104 | `ActionView::Helpers::NumberHelper#delegate_number_helper_method` | `gem:actionview-8.1.3.1:lib/action_view/helpers/number_helper.rb:130` |

##### `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`)

|      % | Samples | Caller               | Location               |
| -----: | ------: | -------------------- | ---------------------- |
| 100.0% |     699 | `Kernel#public_send` | `<unknown>`            |
|  99.0% |     692 | `Array#each`         | `<internal:array>:219` |

##### `Integer#upto` (`<unknown>`)

|      % | Samples | Caller                        | Location                                                                 |
| -----: | ------: | ----------------------------- | ------------------------------------------------------------------------ |
| 100.0% |     243 | `Nokogiri::XML::NodeSet#each` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233` |

##### `Enumerable#map` (`<unknown>`)

|     % | Samples | Caller                                              | Location                                                                   |
| ----: | ------: | --------------------------------------------------- | -------------------------------------------------------------------------- |
| 98.7% |      75 | `Nokogiri::XML::NodeSet#to_html`                    | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343`   |
| 88.2% |      67 | `Nokogiri::XML::NodeSet#each`                       | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`   |
|  1.3% |       1 | `Hash#each`                                         | `<unknown>`                                                                |
|  1.3% |       1 | `ActiveSupport::Notifications::Fanout#build_handle` | `gem:activesupport-8.1.3.1:lib/active_support/notifications/fanout.rb:286` |

##### `Hash#each` (`<unknown>`)

|     % | Samples | Caller                                            | Location                                                                   |
| ----: | ------: | ------------------------------------------------- | -------------------------------------------------------------------------- |
| 87.8% |      65 | `Nokogiri::XML::Document#decorate`                | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`   |
|  9.5% |       7 | `ActionDispatch::Cookies::CookieJar#write`        | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:429`     |
|  1.4% |       1 | `ActiveSupport::Notifications::Fanout#groups_for` | `gem:activesupport-8.1.3.1:lib/active_support/notifications/fanout.rb:196` |
|  1.4% |       1 | `Enumerable#map`                                  | `<unknown>`                                                                |

##### `Kernel#catch` (`<unknown>`)

|     % | Samples | Caller                                                            | Location                                                        |
| ----: | ------: | ----------------------------------------------------------------- | --------------------------------------------------------------- |
| 89.8% |      53 | `I18n::Base#translate_key`                                        | `gem:i18n-1.15.2:lib/i18n.rb:422`                               |
| 52.5% |      31 | `I18n::Backend::Fallbacks#translate`                              | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`              |
| 10.2% |       6 | `ActiveSupport::Callbacks::CallbackChain::DefaultTerminator#call` | `gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:666` |
|  1.7% |       1 | `I18n::Backend::Fallbacks#resolve_entry`                          | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:75`              |

##### `#<Class:0x0000ffff763953c0>#_app_views_layouts_application_html_erb___961445036233957039_3952` (`app/views/layouts/application.html.erb`)

|      % | Samples | Caller               | Location    |
| -----: | ------: | -------------------- | ----------- |
| 100.0% |      54 | `Kernel#public_send` | `<unknown>` |

##### `Class#new` (`<unknown>`)

|     % | Samples | Caller                                                 | Location                                                                             |
| ----: | ------: | ------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| 25.0% |      13 | `ActionDispatch::Cookies::ChainedCookieJars#encrypted` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:274`               |
|  9.6% |       5 | `Nokogiri::HTML5::Node#write_to`                       | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:39`                |
|  7.7% |       4 | `ActiveSupport::NumberHelper::NumberConverter.convert` | `gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_converter.rb:120` |
|  7.7% |       4 | `Rails::HTML::Concern::Scrubber::SafeList#scrub`       | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160`                     |
|  7.7% |       4 | `ActionView::ViewPaths#lookup_context`                 | `gem:actionview-8.1.3.1:lib/action_view/view_paths.rb:88`                            |

##### `Nokogiri::Gumbo.fragment` (`<unknown>`)

|      % | Samples | Caller                                         | Location                                                                            |
| -----: | ------: | ---------------------------------------------- | ----------------------------------------------------------------------------------- |
| 100.0% |      52 | `Nokogiri::HTML5::DocumentFragment#initialize` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/document_fragment.rb:146` |

##### `Nokogiri::XML::Node#children` (`<unknown>`)

|     % | Samples | Caller                                              | Location                                                                          |
| ----: | ------: | --------------------------------------------------- | --------------------------------------------------------------------------------- |
| 41.7% |      20 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`                                    |
| 33.3% |      16 | `Loofah::ScrubBehavior::Node#scrub!`                | `gem:loofah-2.25.3:lib/loofah/concerns.rb:32`                                     |
| 25.0% |      12 | `Nokogiri::XML::DocumentFragment#to_html`           | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:138` |

##### `Module#extend_object` (`<unknown>`)

|      % | Samples | Caller          | Location    |
| -----: | ------: | --------------- | ----------- |
| 100.0% |      38 | `Kernel#extend` | `<unknown>` |

##### `Kernel#extend` (`<unknown>`)

|      % | Samples | Caller                             | Location                                                                 |
| -----: | ------: | ---------------------------------- | ------------------------------------------------------------------------ |
| 100.0% |      38 | `Nokogiri::XML::Document#decorate` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410` |

##### `Hash#fetch` (`<unknown>`)

|     % | Samples | Caller                                                       | Location                                                                               |
| ----: | ------: | ------------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| 87.5% |      28 | `Rack::Request::Env#fetch_header`                            | `gem:rack-3.2.9:lib/rack/request.rb:111`                                               |
| 59.4% |      19 | `ActionDispatch::Request::Session::Options#id`               | `gem:actionpack-8.1.3.1:lib/action_dispatch/request/session.rb:65`                     |
| 59.4% |      19 | `ActionController::RequestForgeryProtection#real_csrf_token` | `gem:actionpack-8.1.3.1:lib/action_controller/metal/request_forgery_protection.rb:575` |
|  3.1% |       1 | `Nokogiri::HTML5::DocumentFragment#noscript_parsing_mode`    | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/document_fragment.rb:173`    |
|  3.1% |       1 | `ActiveSupport::Messages::SerializerWithFallback.[]`         | `gem:activesupport-8.1.3.1:lib/active_support/messages/serializer_with_fallback.rb:9`  |

##### `Kernel.require` (`<unknown>`)

|      % | Samples | Caller             | Location                            |
| -----: | ------: | ------------------ | ----------------------------------- |
| 100.0% |      31 | `#replace_require` | `rubylib:3.4.11:bundled_gems.rb:73` |

##### `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`)

|      % | Samples | Caller           | Location                                                |
| -----: | ------: | ---------------- | ------------------------------------------------------- |
| 100.0% |      31 | `Kernel#require` | `gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23` |

##### `Nokogiri::HTML4::Document.new` (`<unknown>`)

|      % | Samples | Caller                                             | Location                                       |
| -----: | ------: | -------------------------------------------------- | ---------------------------------------------- |
| 100.0% |      30 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse` | `gem:loofah-2.25.3:lib/loofah/concerns.rb:171` |

##### `BasicObject#instance_exec` (`<unknown>`)

|      % | Samples | Caller                                                              | Location                                                        |
| -----: | ------: | ------------------------------------------------------------------- | --------------------------------------------------------------- |
| 100.0% |      29 | `ActiveSupport::Callbacks::CallTemplate::InstanceExec0#make_lambda` | `gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:405` |

##### `File.file?` (`<unknown>`)

|      % | Samples | Caller                                       | Location                                                              |
| -----: | ------: | -------------------------------------------- | --------------------------------------------------------------------- |
| 100.0% |      26 | `ActionDispatch::FileHandler#file_readable?` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/static.rb:144` |

##### `Kernel#dup` (`<unknown>`)

|     % | Samples | Caller                                                                | Location                                                                             |
| ----: | ------: | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| 22.7% |       5 | `ActiveSupport::NumberHelper::NumberConverter#default_format_options` | `gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_converter.rb:149` |
| 22.7% |       5 | `ActionController::UrlFor#url_options`                                | `gem:actionpack-8.1.3.1:lib/action_controller/metal/url_for.rb:37`                   |
| 18.2% |       4 | `ActionDispatch::Journey::Format#evaluate`                            | `gem:actionpack-8.1.3.1:lib/action_dispatch/journey/visitors.rb:39`                  |
| 18.2% |       4 | `Rails::HTML::PermitScrubber#tags=`                                   | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:58`                      |
| 13.6% |       3 | `Rails::HTML::PermitScrubber#attributes=`                             | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:62`                      |

##### `String.new` (`<unknown>`)

|     % | Samples | Caller                          | Location                                                                            |
| ----: | ------: | ------------------------------- | ----------------------------------------------------------------------------------- |
| 86.4% |      19 | `String#html_safe`              | `gem:activesupport-8.1.3.1:lib/active_support/core_ext/string/output_safety.rb:241` |
| 13.6% |       3 | `Nokogiri::XML::Node#serialize` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:1417`               |

##### `String#gsub` (`<unknown>`)

|     % | Samples | Caller                                                      | Location                                                                |
| ----: | ------: | ----------------------------------------------------------- | ----------------------------------------------------------------------- |
| 55.0% |      11 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape` | `gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router/utils.rb:72` |
| 35.0% |       7 | `Loofah::HTML5::Scrub.decode_numeric_character_references`  | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:265`                       |
| 10.0% |       2 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!`    | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:299`                       |

##### `Nokogiri::XML::DocumentFragment.native_new` (`<unknown>`)

|      % | Samples | Caller                                | Location                                                                         |
| -----: | ------: | ------------------------------------- | -------------------------------------------------------------------------------- |
| 100.0% |      17 | `Nokogiri::XML::DocumentFragment.new` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:42` |

##### `Array#map` (`<internal:array>:237`)

|     % | Samples | Caller                                                       | Location                                                                 |
| ----: | ------: | ------------------------------------------------------------ | ------------------------------------------------------------------------ |
| 36.4% |       4 | `ActionView::FileSystemResolver#unbound_templates_from_path` | `gem:actionview-8.1.3.1:lib/action_view/template/resolver.rb:163`        |
| 36.4% |       4 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag`    | `gem:actionview-8.1.3.1:lib/action_view/helpers/asset_tag_helper.rb:207` |
| 18.2% |       2 | `Rack::Utils.set_cookie_header`                              | `gem:rack-3.2.9:lib/rack/utils.rb:376`                                   |
|  9.1% |       1 | `Rails::Rack::Logger#compute_tags`                           | `gem:railties-8.1.3.1:lib/rails/rack/logger.rb:64`                       |

##### `OpenSSL::HMAC.digest` (`rubylib:3.4.11:openssl/hmac.rb:35`)

|      % | Samples | Caller                                                       | Location                                                                               |
| -----: | ------: | ------------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| 100.0% |       5 | `ActionController::RequestForgeryProtection#csrf_token_hmac` | `gem:actionpack-8.1.3.1:lib/action_controller/metal/request_forgery_protection.rb:594` |

##### `MonitorMixin#mon_synchronize` (`rubylib:3.4.11:monitor.rb:200`)

|      % | Samples | Caller                             | Location                                                          |
| -----: | ------: | ---------------------------------- | ----------------------------------------------------------------- |
| 100.0% |       5 | `ActionDispatch::Response#commit!` | `gem:actionpack-8.1.3.1:lib/action_dispatch/http/response.rb:233` |

##### `Integer#times` (`<internal:numeric>:250`)

|      % | Samples | Caller                                                                                                     | Location                                                              |
| -----: | ------: | ---------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| 100.0% |       3 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#parameterize_args` | `gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:247` |

##### `Gem::BUNDLED_GEMS.warning?` (`rubylib:3.4.11:bundled_gems.rb:132`)

|      % | Samples | Caller             | Location                            |
| -----: | ------: | ------------------ | ----------------------------------- |
| 100.0% |       3 | `#replace_require` | `rubylib:3.4.11:bundled_gems.rb:73` |

##### `Array#select` (`<internal:array>:262`)

|     % | Samples | Caller                                                      | Location                                                               |
| ----: | ------: | ----------------------------------------------------------- | ---------------------------------------------------------------------- |
| 66.7% |       2 | `ActionView::FileSystemResolver#filter_and_sort_by_details` | `gem:actionview-8.1.3.1:lib/action_view/template/resolver.rb:180`      |
| 33.3% |       1 | `ActiveSupport::BroadcastLogger#method_missing`             | `gem:activesupport-8.1.3.1:lib/active_support/broadcast_logger.rb:222` |

##### `OpenSSL::Cipher#random_iv` (`rubylib:3.4.11:openssl/cipher.rb:55`)

|      % | Samples | Caller                                    | Location                                                                |
| -----: | ------: | ----------------------------------------- | ----------------------------------------------------------------------- |
| 100.0% |       3 | `ActiveSupport::MessageEncryptor#encrypt` | `gem:activesupport-8.1.3.1:lib/active_support/message_encryptor.rb:277` |

##### `Set#include?` (`rubylib:3.4.11:set.rb:396`)

|     % | Samples | Caller                                       | Location                                          |
| ----: | ------: | -------------------------------------------- | ------------------------------------------------- |
| 66.7% |       2 | `Loofah::HTML5::Scrub.allowed_uri?`          | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:230` |
| 33.3% |       1 | `Loofah::HTML5::Scrub.scrub_attribute_value` | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:110` |

##### `Dir.glob` (`<internal:dir>:410`)

|      % | Samples | Caller                                         | Location                                                          |
| -----: | ------: | ---------------------------------------------- | ----------------------------------------------------------------- |
| 100.0% |       2 | `ActionView::FileSystemResolver#template_glob` | `gem:actionview-8.1.3.1:lib/action_view/template/resolver.rb:195` |

##### `OpenSSL::PKCS5.pbkdf2_hmac` (`rubylib:3.4.11:openssl/pkcs5.rb:13`)

|      % | Samples | Caller                                     | Location                                                           |
| -----: | ------: | ------------------------------------------ | ------------------------------------------------------------------ |
| 100.0% |       2 | `ActiveSupport::KeyGenerator#generate_key` | `gem:activesupport-8.1.3.1:lib/active_support/key_generator.rb:41` |

##### `Kernel#tap` (`<internal:kernel>:89`)

|     % | Samples | Caller                                                          | Location                                                                   |
| ----: | ------: | --------------------------------------------------------------- | -------------------------------------------------------------------------- |
| 50.0% |       1 | `ActionController::DefaultHeaders::ClassMethods#make_response!` | `gem:actionpack-8.1.3.1:lib/action_controller/metal/default_headers.rb:14` |
| 50.0% |       1 | `ActionDispatch::Cookies::AbstractCookieJar#cookie_metadata`    | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:548`     |

##### `StatusesController#index` (`app/controllers/statuses_controller.rb:4`)

|      % | Samples | Caller                                              | Location                                                                        |
| -----: | ------: | --------------------------------------------------- | ------------------------------------------------------------------------------- |
| 100.0% |       1 | `ActionController::BasicImplicitRender#send_action` | `gem:actionpack-8.1.3.1:lib/action_controller/metal/basic_implicit_render.rb:7` |

##### `Singleton::SingletonClassMethods#instance` (`rubylib:3.4.11:singleton.rb:126`)

|      % | Samples | Caller            | Location                                                                 |
| -----: | ------: | ----------------- | ------------------------------------------------------------------------ |
| 100.0% |       1 | `Nokogiri.jruby?` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/version/info.rb:216` |

##### `block (3 levels) in <class:Digest>` (`rubylib:3.4.11:openssl/digest.rb:31`)

|      % | Samples | Caller      | Location    |
| -----: | ------: | ----------- | ----------- |
| 100.0% |       1 | `Class#new` | `<unknown>` |

##### `MonitorMixin#new_cond` (`rubylib:3.4.11:monitor.rb:209`)

|      % | Samples | Caller                                | Location                                                          |
| -----: | ------: | ------------------------------------- | ----------------------------------------------------------------- |
| 100.0% |       1 | `ActionDispatch::Response#initialize` | `gem:actionpack-8.1.3.1:lib/action_dispatch/http/response.rb:197` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `Kernel#load` (`<unknown>`)

|     % | Samples | Callee             | Location     |
| ----: | ------: | ------------------ | ------------ |
| 99.8% |   1,023 | `<top (required)>` | `profile.rb` |

##### `block in <main>` (`-e:5`)

|      % | Samples | Callee        | Location    |
| -----: | ------: | ------------- | ----------- |
| 100.0% |   1,025 | `Kernel#load` | `<unknown>` |

##### `Vernier.profile` (`gem:vernier-1.12.0:lib/vernier.rb:24`)

|      % | Samples | Callee            | Location |
| -----: | ------: | ----------------- | -------- |
| 100.0% |   1,025 | `block in <main>` | `-e:5`   |

##### `<main>` (`-e`)

|      % | Samples | Callee            | Location                               |
| -----: | ------: | ----------------- | -------------------------------------- |
| 100.0% |   1,025 | `Vernier.profile` | `gem:vernier-1.12.0:lib/vernier.rb:24` |

##### `<top (required)>` (`profile.rb`)

|     % | Samples | Callee                  | Location                                       |
| ----: | ------: | ----------------------- | ---------------------------------------------- |
| 98.8% |   1,011 | `Rails::Engine#call`    | `gem:railties-8.1.3.1:lib/rails/engine.rb:532` |
|  1.0% |      10 | `Rack::BodyProxy#close` | `gem:rack-3.2.9:lib/rack/body_proxy.rb:28`     |
|  0.1% |       1 | `Rails.application`     | `gem:railties-8.1.3.1:lib/rails.rb:44`         |
|  0.1% |       1 | `Comparable#<`          | `<unknown>`                                    |

##### `Rails::Engine#call` (`gem:railties-8.1.3.1:lib/rails/engine.rb:532`)

|     % | Samples | Callee                             | Location                                                                 |
| ----: | ------: | ---------------------------------- | ------------------------------------------------------------------------ |
| 99.6% |   1,007 | `ActionDispatch::AssumeSSL#call`   | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/assume_ssl.rb:18` |
|  0.4% |       4 | `Rails::Application#build_request` | `gem:railties-8.1.3.1:lib/rails/application.rb:639`                      |

##### `ActionDispatch::SSL#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/ssl.rb:88`)

|     % | Samples | Callee                | Location                                  |
| ----: | ------: | --------------------- | ----------------------------------------- |
| 99.8% |   1,005 | `Rack::Sendfile#call` | `gem:rack-3.2.9:lib/rack/sendfile.rb:130` |

##### `ActionDispatch::AssumeSSL#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/assume_ssl.rb:18`)

|      % | Samples | Callee                     | Location                                                          |
| -----: | ------: | -------------------------- | ----------------------------------------------------------------- |
| 100.0% |   1,007 | `ActionDispatch::SSL#call` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/ssl.rb:88` |

##### `Rack::Sendfile#call` (`gem:rack-3.2.9:lib/rack/sendfile.rb:130`)

|     % | Samples | Callee                        | Location                                                             |
| ----: | ------: | ----------------------------- | -------------------------------------------------------------------- |
| 99.9% |   1,004 | `ActionDispatch::Static#call` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/static.rb:26` |
|  0.1% |       1 | `Kernel#respond_to?`          | `<unknown>`                                                          |

##### `ActionDispatch::Static#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/static.rb:26`)

|     % | Samples | Callee                                | Location                                                               |
| ----: | ------: | ------------------------------------- | ---------------------------------------------------------------------- |
| 96.6% |     970 | `ActionDispatch::Executor#call`       | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/executor.rb:13` |
|  3.3% |      33 | `ActionDispatch::FileHandler#attempt` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/static.rb:69`   |

##### `ActionDispatch::Executor#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/executor.rb:13`)

|     % | Samples | Callee                                      | Location                                                                |
| ----: | ------: | ------------------------------------------- | ----------------------------------------------------------------------- |
| 99.3% |     969 | `Rack::Runtime#call`                        | `gem:rack-3.2.9:lib/rack/runtime.rb:22`                                 |
|  0.6% |       6 | `ActiveSupport::ExecutionWrapper#complete!` | `gem:activesupport-8.1.3.1:lib/active_support/execution_wrapper.rb:135` |

##### `Rails::Rack::Logger#call_app` (`gem:railties-8.1.3.1:lib/rails/rack/logger.rb:33`)

|     % | Samples | Callee                                               | Location                                                                      |
| ----: | ------: | ---------------------------------------------------- | ----------------------------------------------------------------------------- |
| 99.4% |     964 | `ActionDispatch::ShowExceptions#call`                | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/show_exceptions.rb:31` |
|  0.4% |       4 | `Rails::Rack::Logger#finish_request_instrumentation` | `gem:railties-8.1.3.1:lib/rails/rack/logger.rb:81`                            |
|  0.1% |       1 | `ActiveSupport::Notifications.instrumenter`          | `gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:269`           |
|  0.1% |       1 | `ActiveSupport::BroadcastLogger#info`                | `gem:activesupport-8.1.3.1:lib/active_support/broadcast_logger.rb:128`        |

##### `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`)

|     % | Samples | Callee                                                     | Location                                                                |
| ----: | ------: | ---------------------------------------------------------- | ----------------------------------------------------------------------- |
| 99.4% |     964 | `ActionDispatch::Callbacks#call`                           | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28` |
| 84.1% |     816 | `AbstractController::Callbacks#process_action`             | `gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`       |
|  3.8% |      37 | `ActiveSupport::Callbacks::CallbackSequence#invoke_before` | `gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:559`         |
|  0.1% |       1 | `ActionController::Base#__callbacks`                       | `gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:70`          |
|  0.1% |       1 | `ActiveSupport::Callbacks::CallbackSequence#invoke_after`  | `gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:563`         |

##### `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/request_id.rb:31`)

|     % | Samples | Callee                                      | Location                                                                 |
| ----: | ------: | ------------------------------------------- | ------------------------------------------------------------------------ |
| 99.9% |     968 | `ActionDispatch::RemoteIp#call`             | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/remote_ip.rb:95`  |
|  0.1% |       1 | `ActionDispatch::RequestId#make_request_id` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/request_id.rb:38` |

##### `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`)

|      % | Samples | Callee                           | Location                                                                 |
| -----: | ------: | -------------------------------- | ------------------------------------------------------------------------ |
| 100.0% |     969 | `ActionDispatch::RequestId#call` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/request_id.rb:31` |

##### `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`)

|      % | Samples | Callee                      | Location                                        |
| -----: | ------: | --------------------------- | ----------------------------------------------- |
| 100.0% |     969 | `Rack::MethodOverride#call` | `gem:rack-3.2.9:lib/rack/method_override.rb:19` |

##### `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/remote_ip.rb:95`)

|     % | Samples | Callee                             | Location                                                    |
| ----: | ------: | ---------------------------------- | ----------------------------------------------------------- |
| 99.9% |     967 | `Rails::Rack::SilenceRequest#call` | `gem:railties-8.1.3.1:lib/rails/rack/silence_request.rb:27` |

##### `Rails::Rack::Logger#call` (`gem:railties-8.1.3.1:lib/rails/rack/logger.rb:20`)

|     % | Samples | Callee                             | Location                                           |
| ----: | ------: | ---------------------------------- | -------------------------------------------------- |
| 99.9% |     966 | `Rails::Rack::Logger#call_app`     | `gem:railties-8.1.3.1:lib/rails/rack/logger.rb:33` |
|  0.1% |       1 | `Rails::Rack::Logger#compute_tags` | `gem:railties-8.1.3.1:lib/rails/rack/logger.rb:64` |

##### `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.3.1:lib/rails/rack/silence_request.rb:27`)

|      % | Samples | Callee                     | Location                                           |
| -----: | ------: | -------------------------- | -------------------------------------------------- |
| 100.0% |     967 | `Rails::Rack::Logger#call` | `gem:railties-8.1.3.1:lib/rails/rack/logger.rb:20` |

##### `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:706`)

|     % | Samples | Callee                                     | Location                                                               |
| ----: | ------: | ------------------------------------------ | ---------------------------------------------------------------------- |
| 99.0% |     954 | `Rack::Session::Abstract::Persisted#call`  | `gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:267`           |
|  0.7% |       7 | `ActionDispatch::Cookies::CookieJar#write` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:429` |
|  0.2% |       2 | `Rack::Response.[]`                        | `gem:rack-3.2.9:lib/rack/response.rb:24`                               |
|  0.1% |       1 | `Rack::Response#finish`                    | `gem:rack-3.2.9:lib/rack/response.rb:107`                              |

##### `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`)

|      % | Samples | Callee                                   | Location                                                               |
| -----: | ------: | ---------------------------------------- | ---------------------------------------------------------------------- |
| 100.0% |     964 | `ActionDispatch::Cookies#call`           | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:706` |
| 100.0% |     964 | `ActiveSupport::Callbacks#run_callbacks` | `gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`         |

##### `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/debug_exceptions.rb:30`)

|      % | Samples | Callee                           | Location                                                                |
| -----: | ------: | -------------------------------- | ----------------------------------------------------------------------- |
| 100.0% |     964 | `ActionDispatch::Callbacks#call` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28` |

##### `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/show_exceptions.rb:31`)

|      % | Samples | Callee                                 | Location                                                                       |
| -----: | ------: | -------------------------------------- | ------------------------------------------------------------------------------ |
| 100.0% |     964 | `ActionDispatch::DebugExceptions#call` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/debug_exceptions.rb:30` |

##### `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`)

|     % | Samples | Callee                                                   | Location                                                                             |
| ----: | ------: | -------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| 96.9% |     924 | `ActionDispatch::ContentSecurityPolicy::Middleware#call` | `gem:actionpack-8.1.3.1:lib/action_dispatch/http/content_security_policy.rb:37`      |
|  2.8% |      27 | `ActionDispatch::Session::SessionObject#commit_session`  | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/session/abstract_store.rb:72` |
|  0.2% |       2 | `ActionDispatch::Session::SessionObject#prepare_session` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/session/abstract_store.rb:77` |
|  0.1% |       1 | `ActionDispatch::Session::Compatibility#make_request`    | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/session/abstract_store.rb:40` |

##### `Array#each` (`<internal:array>:219`)

|     % | Samples | Callee                                                                                     | Location                                                                 |
| ----: | ------: | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| 95.1% |     898 | `ActionDispatch::Journey::Router#recognize`                                                | `gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:43`        |
| 73.3% |     692 | `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` | `app/views/statuses/index.html.erb`                                      |
|  8.4% |      79 | `Rails::HTML::PermitScrubber#scrub_attributes`                                             | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112`         |
|  4.0% |      38 | `Nokogiri::XML::Document#decorate`                                                         | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410` |
|  3.8% |      36 | `ActiveSupport::Callbacks::CallbackSequence#invoke_before`                                 | `gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:559`          |

##### `Kernel#public_send` (`<unknown>`)

|     % | Samples | Callee                                                                                          | Location                                                            |
| ----: | ------: | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| 92.8% |     699 | `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128`      | `app/views/statuses/index.html.erb`                                 |
| 13.5% |     102 | `ActiveSupport::NumberHelper#number_to_delimited`                                               | `gem:activesupport-8.1.3.1:lib/active_support/number_helper.rb:264` |
|  7.2% |      54 | `#<Class:0x0000ffff763953c0>#_app_views_layouts_application_html_erb___961445036233957039_3952` | `app/views/layouts/application.html.erb`                            |

##### `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`)

|     % | Samples | Callee                                                    | Location                                                                |
| ----: | ------: | --------------------------------------------------------- | ----------------------------------------------------------------------- |
| 99.1% |     693 | `Array#each`                                              | `<internal:array>:219`                                                  |
| 66.1% |     462 | `ActionView::Helpers::SanitizeHelper#sanitize`            | `gem:actionview-8.1.3.1:lib/action_view/helpers/sanitize_helper.rb:117` |
| 16.7% |     117 | `ActionView::Helpers::NumberHelper#number_with_delimiter` | `gem:actionview-8.1.3.1:lib/action_view/helpers/number_helper.rb:83`    |
|  6.2% |      43 | `#define_url_helper`                                      | `gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:334`   |
|  3.1% |      22 | `ActionView::Helpers::UrlHelper#link_to`                  | `gem:actionview-8.1.3.1:lib/action_view/helpers/url_helper.rb:198`      |

##### `Integer#upto` (`<unknown>`)

|     % | Samples | Callee                        | Location                                                                 |
| ----: | ------: | ----------------------------- | ------------------------------------------------------------------------ |
| 99.2% |     241 | `Nokogiri::XML::NodeSet#each` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233` |

##### `Enumerable#map` (`<unknown>`)

|     % | Samples | Callee                                              | Location                                                                   |
| ----: | ------: | --------------------------------------------------- | -------------------------------------------------------------------------- |
| 93.4% |      71 | `Nokogiri::XML::NodeSet#each`                       | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`   |
| 88.2% |      67 | `Nokogiri::XML::NodeSet#to_html`                    | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343`   |
|  1.3% |       1 | `ActiveSupport::Notifications::Fanout#build_handle` | `gem:activesupport-8.1.3.1:lib/active_support/notifications/fanout.rb:286` |
|  1.3% |       1 | `Hash#each`                                         | `<unknown>`                                                                |

##### `Hash#each` (`<unknown>`)

|     % | Samples | Callee                                            | Location                                                                   |
| ----: | ------: | ------------------------------------------------- | -------------------------------------------------------------------------- |
| 82.4% |      61 | `Nokogiri::XML::Document#decorate`                | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`   |
|  9.5% |       7 | `ActionDispatch::Cookies::CookieJar#write`        | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:429`     |
|  1.4% |       1 | `ActiveSupport::Notifications::Fanout#groups_for` | `gem:activesupport-8.1.3.1:lib/active_support/notifications/fanout.rb:196` |
|  1.4% |       1 | `Enumerable#map`                                  | `<unknown>`                                                                |

##### `Kernel#catch` (`<unknown>`)

|     % | Samples | Callee                                                            | Location                                                        |
| ----: | ------: | ----------------------------------------------------------------- | --------------------------------------------------------------- |
| 89.8% |      53 | `I18n::Base#translate_key`                                        | `gem:i18n-1.15.2:lib/i18n.rb:422`                               |
| 52.5% |      31 | `I18n::Backend::Fallbacks#translate`                              | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`              |
| 10.2% |       6 | `ActiveSupport::Callbacks::CallbackChain::DefaultTerminator#call` | `gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:666` |
|  1.7% |       1 | `I18n::Backend::Fallbacks#resolve_entry`                          | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:75`              |

##### `#<Class:0x0000ffff763953c0>#_app_views_layouts_application_html_erb___961445036233957039_3952` (`app/views/layouts/application.html.erb`)

|     % | Samples | Callee                                                    | Location                                                                 |
| ----: | ------: | --------------------------------------------------------- | ------------------------------------------------------------------------ |
| 68.5% |      37 | `ActionView::Helpers::CsrfHelper#csrf_meta_tags`          | `gem:actionview-8.1.3.1:lib/action_view/helpers/csrf_helper.rb:22`       |
| 20.4% |      11 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `gem:actionview-8.1.3.1:lib/action_view/helpers/asset_tag_helper.rb:207` |
|  5.6% |       3 | `ActionView::OutputBuffer#<<`                             | `gem:actionview-8.1.3.1:lib/action_view/buffers.rb:42`                   |
|  1.9% |       1 | `ActionView::Helpers::CaptureHelper#content_for`          | `gem:actionview-8.1.3.1:lib/action_view/helpers/capture_helper.rb:172`   |

##### `Class#new` (`<unknown>`)

|     % | Samples | Callee                                                              | Location                                                               |
| ----: | ------: | ------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| 25.0% |      13 | `ActionDispatch::Cookies::EncryptedKeyRotatingCookieJar#initialize` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:653` |
|  7.7% |       4 | `ActionView::LookupContext#initialize`                              | `gem:actionview-8.1.3.1:lib/action_view/lookup_context.rb:232`         |
|  5.8% |       3 | `OpenSSL::HMAC#initialize`                                          | `<unknown>`                                                            |
|  5.8% |       3 | `ActiveSupport::Messages::Rotator#initialize`                       | `gem:activesupport-8.1.3.1:lib/active_support/messages/rotator.rb:6`   |
|  5.8% |       3 | `ActionDispatch::Routing::UrlFor#initialize`                        | `gem:actionpack-8.1.3.1:lib/action_dispatch/routing/url_for.rb:111`    |

##### `Nokogiri::Gumbo.fragment` (`<unknown>`)

|     % | Samples | Callee                                | Location    |
| ----: | ------: | ------------------------------------- | ----------- |
| 28.8% |      15 | `Nokogiri::XML::Node#internal_subset` | `<unknown>` |

##### `Nokogiri::XML::Node#children` (`<unknown>`)

|     % | Samples | Callee                             | Location                                                                 |
| ----: | ------: | ---------------------------------- | ------------------------------------------------------------------------ |
| 68.8% |      33 | `Nokogiri::XML::Document#decorate` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410` |

##### `Kernel#extend` (`<unknown>`)

|      % | Samples | Callee                 | Location    |
| -----: | ------: | ---------------------- | ----------- |
| 100.0% |      38 | `Module#extend_object` | `<unknown>` |

##### `Hash#fetch` (`<unknown>`)

|     % | Samples | Callee                                                       | Location                                                                               |
| ----: | ------: | ------------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| 59.4% |      19 | `ActionDispatch::Request::Session::Options#id`               | `gem:actionpack-8.1.3.1:lib/action_dispatch/request/session.rb:65`                     |
| 59.4% |      19 | `ActionController::RequestForgeryProtection#real_csrf_token` | `gem:actionpack-8.1.3.1:lib/action_controller/metal/request_forgery_protection.rb:575` |
| 56.3% |      18 | `ActionDispatch::Session::CookieStore#unpacked_cookie_data`  | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/session/cookie_store.rb:93`     |
| 12.5% |       4 | `ActionDispatch::Request#POST`                               | `gem:actionpack-8.1.3.1:lib/action_dispatch/http/request.rb:413`                       |
|  9.4% |       3 | `ActionDispatch::Http::MimeNegotiation#formats`              | `gem:actionpack-8.1.3.1:lib/action_dispatch/http/mime_negotiation.rb:72`               |

##### `Kernel.require` (`<unknown>`)

|     % | Samples | Callee             | Location                                                             |
| ----: | ------: | ------------------ | -------------------------------------------------------------------- |
| 64.5% |      20 | `<top (required)>` | `gem:useragent-0.16.11:lib/useragent.rb`                             |
| 51.6% |      16 | `<top (required)>` | `gem:useragent-0.16.11:lib/user_agent.rb`                            |
| 45.2% |      14 | `<top (required)>` | `gem:useragent-0.16.11:lib/user_agent/browsers.rb`                   |
|  9.7% |       3 | `<top (required)>` | `gem:activesupport-8.1.3.1:lib/active_support/current_attributes.rb` |
|  3.2% |       1 | `<top (required)>` | `gem:useragent-0.16.11:lib/user_agent/browsers/podcast_addict.rb`    |

##### `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`)

|      % | Samples | Callee                       | Location                             |
| -----: | ------: | ---------------------------- | ------------------------------------ |
| 100.0% |      31 | `Kernel.require`             | `<unknown>`                          |
|   9.7% |       3 | `Gem::BUNDLED_GEMS.warning?` | `rubylib:3.4.11:bundled_gems.rb:132` |

##### `Nokogiri::HTML4::Document.new` (`<unknown>`)

|     % | Samples | Callee                                 | Location                                       |
| ----: | ------: | -------------------------------------- | ---------------------------------------------- |
| 30.0% |       9 | `Loofah::DocumentDecorator#initialize` | `gem:loofah-2.25.3:lib/loofah/concerns.rb:126` |

##### `BasicObject#instance_exec` (`<unknown>`)

|     % | Samples | Callee                                                       | Location                                                                 |
| ----: | ------: | ------------------------------------------------------------ | ------------------------------------------------------------------------ |
| 82.8% |      24 | `ActionController::AllowBrowser::ClassMethods#allow_browser` | `gem:actionpack-8.1.3.1:lib/action_controller/metal/allow_browser.rb:57` |
| 17.2% |       5 | `block (2 levels) in <class:Railtie>`                        | `gem:activesupport-8.1.3.1:lib/active_support/railtie.rb:60`             |

##### `Kernel#dup` (`<unknown>`)

|     % | Samples | Callee                  | Location    |
| ----: | ------: | ----------------------- | ----------- |
| 18.2% |       4 | `Kernel#initialize_dup` | `<unknown>` |

##### `String.new` (`<unknown>`)

|     % | Samples | Callee                                 | Location                                                                           |
| ----: | ------: | -------------------------------------- | ---------------------------------------------------------------------------------- |
| 36.4% |       8 | `ActiveSupport::SafeBuffer#initialize` | `gem:activesupport-8.1.3.1:lib/active_support/core_ext/string/output_safety.rb:70` |

##### `String#gsub` (`<unknown>`)

|     % | Samples | Callee                                                      | Location                                                                |
| ----: | ------: | ----------------------------------------------------------- | ----------------------------------------------------------------------- |
| 20.0% |       4 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape` | `gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router/utils.rb:72` |

##### `Nokogiri::XML::DocumentFragment.native_new` (`<unknown>`)

|     % | Samples | Callee                             | Location                                                                 |
| ----: | ------: | ---------------------------------- | ------------------------------------------------------------------------ |
| 76.5% |      13 | `Nokogiri::XML::Document#decorate` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410` |

##### `Array#map` (`<internal:array>:237`)

|     % | Samples | Callee                                                       | Location                                                                 |
| ----: | ------: | ------------------------------------------------------------ | ------------------------------------------------------------------------ |
| 36.4% |       4 | `ActionView::FileSystemResolver#unbound_templates_from_path` | `gem:actionview-8.1.3.1:lib/action_view/template/resolver.rb:163`        |
| 36.4% |       4 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag`    | `gem:actionview-8.1.3.1:lib/action_view/helpers/asset_tag_helper.rb:207` |
|  9.1% |       1 | `Rails::Rack::Logger#compute_tags`                           | `gem:railties-8.1.3.1:lib/rails/rack/logger.rb:64`                       |
|  9.1% |       1 | `Rack::Utils.set_cookie_header`                              | `gem:rack-3.2.9:lib/rack/utils.rb:376`                                   |

##### `OpenSSL::HMAC.digest` (`rubylib:3.4.11:openssl/hmac.rb:35`)

|     % | Samples | Callee                 | Location    |
| ----: | ------: | ---------------------- | ----------- |
| 60.0% |       3 | `Class#new`            | `<unknown>` |
| 20.0% |       1 | `OpenSSL::HMAC#digest` | `<unknown>` |

##### `MonitorMixin#mon_synchronize` (`rubylib:3.4.11:monitor.rb:200`)

|      % | Samples | Callee                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |       5 | `Monitor#synchronize` | `<unknown>` |

##### `Integer#times` (`<internal:numeric>:250`)

|      % | Samples | Callee                                                                                                     | Location                                                              |
| -----: | ------: | ---------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| 100.0% |       3 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#parameterize_args` | `gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:247` |

##### `Array#select` (`<internal:array>:262`)

|     % | Samples | Callee                                                      | Location                                                          |
| ----: | ------: | ----------------------------------------------------------- | ----------------------------------------------------------------- |
| 66.7% |       2 | `ActionView::FileSystemResolver#filter_and_sort_by_details` | `gem:actionview-8.1.3.1:lib/action_view/template/resolver.rb:180` |

##### `OpenSSL::Cipher#random_iv` (`rubylib:3.4.11:openssl/cipher.rb:55`)

|      % | Samples | Callee                         | Location    |
| -----: | ------: | ------------------------------ | ----------- |
| 100.0% |       3 | `OpenSSL::Random.random_bytes` | `<unknown>` |

##### `OpenSSL::PKCS5.pbkdf2_hmac` (`rubylib:3.4.11:openssl/pkcs5.rb:13`)

|      % | Samples | Callee                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |       2 | `OpenSSL::KDF.pbkdf2_hmac` | `<unknown>` |

##### `Kernel#tap` (`<internal:kernel>:89`)

|     % | Samples | Callee                                                          | Location                                                                   |
| ----: | ------: | --------------------------------------------------------------- | -------------------------------------------------------------------------- |
| 50.0% |       1 | `ActionController::DefaultHeaders::ClassMethods#make_response!` | `gem:actionpack-8.1.3.1:lib/action_controller/metal/default_headers.rb:14` |
| 50.0% |       1 | `ActionDispatch::Cookies::AbstractCookieJar#cookie_metadata`    | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:548`     |

##### `block (3 levels) in <class:Digest>` (`rubylib:3.4.11:openssl/digest.rb:31`)

|      % | Samples | Callee                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |       1 | `OpenSSL::Digest#initialize` | `<unknown>` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

Common call stack: `ActionDispatch::Static#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/static.rb:26`) ← `Rack::Sendfile#call` (`gem:rack-3.2.9:lib/rack/sendfile.rb:130`) ← `ActionDispatch::SSL#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/ssl.rb:88`) ← `ActionDispatch::AssumeSSL#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/assume_ssl.rb:18`) ← `Rails::Engine#call` (`gem:railties-8.1.3.1:lib/rails/engine.rb:532`) ← `<top (required)>` (`profile.rb`) ← `Kernel#load` ← `block in <main>` (`-e:5`) ← `Vernier.profile` (`gem:vernier-1.12.0:lib/vernier.rb:24`) ← `<main>` (`-e`)

|    % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ---: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 3.6% |      37 | `Nokogiri::Gumbo.fragment` ← `Nokogiri::HTML5::DocumentFragment#initialize` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/document_fragment.rb:146`) ← `Nokogiri::XML::DocumentFragment.new` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:42`) ← `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:171`) ← `Loofah.html5_fragment` (`gem:loofah-2.25.3:lib/loofah.rb:102`) ← `Rails::HTML::Concern::Parser::HTML5#parse_fragment` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:55`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.3.1:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>:219`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`) ← `Kernel#public_send` ← `ActionView::Base#_run` (`gem:actionview-8.1.3.1:lib/action_view/base.rb:264`) ← `ActionView::Template#render` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:271`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::Template#instrument_render_template` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:588`) ← `ActionView::Template#render` (271) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:58`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:58`) ← `ActionView::TemplateRenderer#render_with_layout` (71) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_with_layout` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:71`) ← `ActionView::TemplateRenderer#render_template` (58) ← `ActionView::TemplateRenderer#render` (5) ← `ActionView::Renderer#render_template_to_object` (`gem:actionview-8.1.3.1:lib/action_view/renderer/renderer.rb:57`) ← `ActionView::Renderer#render_to_object` (27) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:127`) ← `ActionView::Base#in_rendering_context` (`gem:actionview-8.1.3.1:lib/action_view/base.rb:295`) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:127`) ← `ActionController::Streaming#_render_template` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/streaming.rb:172`) ← `ActionView::Rendering#render_to_body` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:119`) ← `ActionController::Rendering#render_to_body` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:191`) ← `ActionController::Renderers#render_to_body` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/renderers.rb:154`) ← `AbstractController::Rendering#render` (`gem:actionpack-8.1.3.1:lib/abstract_controller/rendering.rb:26`) ← `ActionController::Rendering#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:171`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:28`) ← `ActiveSupport::Benchmark.realtime` (`gem:activesupport-8.1.3.1:lib/active_support/benchmark.rb:15`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:28`) ← `ActionController::Instrumentation#cleanup_view_runtime` (99) ← `ActionController::Instrumentation#render` (28) ← `ActionController::ImplicitRender#default_render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/implicit_render.rb:37`) ← `ActionController::BasicImplicitRender#send_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/basic_implicit_render.rb:7`) ← `AbstractController::Base#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/base.rb:220`) ← `ActionController::Rendering#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:197`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`) ← `ActionController::Rescue#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rescue.rb:35`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59`) ← `ActionController::ParamsWrapper#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/params_wrapper.rb:257`) ← `AbstractController::Base#process` (`gem:actionpack-8.1.3.1:lib/abstract_controller/base.rb:145`) ← `ActionView::Rendering#process` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:38`) ← `ActionController::Metal#dispatch` (`gem:actionpack-8.1.3.1:lib/action_controller/metal.rb:249`) ← `ActionController::Metal.dispatch` (331) ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:64`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` (46) ← `ActionDispatch::Journey::Router#serve` (`gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:30`) ← `ActionDispatch::Journey::Router#recognize` (43) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::Journey::Router#recognize` (`gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:43`) ← `ActionDispatch::Journey::Router#serve` (30) ← `ActionDispatch::Routing::RouteSet#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:903`) ← `Rack::TempfileReaper#call` (`gem:rack-3.2.9:lib/rack/tempfile_reaper.rb:16`) ← `Rack::ETag#call` (`gem:rack-3.2.9:lib/rack/etag.rb:28`) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.3.1:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.3.1:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/executor.rb:13`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 2.7% |      28 | `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>:219`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`) ← `Kernel#public_send` ← `ActionView::Base#_run` (`gem:actionview-8.1.3.1:lib/action_view/base.rb:264`) ← `ActionView::Template#render` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:271`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::Template#instrument_render_template` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:588`) ← `ActionView::Template#render` (271) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:58`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:58`) ← `ActionView::TemplateRenderer#render_with_layout` (71) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_with_layout` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:71`) ← `ActionView::TemplateRenderer#render_template` (58) ← `ActionView::TemplateRenderer#render` (5) ← `ActionView::Renderer#render_template_to_object` (`gem:actionview-8.1.3.1:lib/action_view/renderer/renderer.rb:57`) ← `ActionView::Renderer#render_to_object` (27) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:127`) ← `ActionView::Base#in_rendering_context` (`gem:actionview-8.1.3.1:lib/action_view/base.rb:295`) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:127`) ← `ActionController::Streaming#_render_template` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/streaming.rb:172`) ← `ActionView::Rendering#render_to_body` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:119`) ← `ActionController::Rendering#render_to_body` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:191`) ← `ActionController::Renderers#render_to_body` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/renderers.rb:154`) ← `AbstractController::Rendering#render` (`gem:actionpack-8.1.3.1:lib/abstract_controller/rendering.rb:26`) ← `ActionController::Rendering#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:171`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:28`) ← `ActiveSupport::Benchmark.realtime` (`gem:activesupport-8.1.3.1:lib/active_support/benchmark.rb:15`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:28`) ← `ActionController::Instrumentation#cleanup_view_runtime` (99) ← `ActionController::Instrumentation#render` (28) ← `ActionController::ImplicitRender#default_render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/implicit_render.rb:37`) ← `ActionController::BasicImplicitRender#send_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/basic_implicit_render.rb:7`) ← `AbstractController::Base#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/base.rb:220`) ← `ActionController::Rendering#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:197`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`) ← `ActionController::Rescue#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rescue.rb:35`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59`) ← `ActionController::ParamsWrapper#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/params_wrapper.rb:257`) ← `AbstractController::Base#process` (`gem:actionpack-8.1.3.1:lib/abstract_controller/base.rb:145`) ← `ActionView::Rendering#process` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:38`) ← `ActionController::Metal#dispatch` (`gem:actionpack-8.1.3.1:lib/action_controller/metal.rb:249`) ← `ActionController::Metal.dispatch` (331) ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:64`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` (46) ← `ActionDispatch::Journey::Router#serve` (`gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:30`) ← `ActionDispatch::Journey::Router#recognize` (43) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::Journey::Router#recognize` (`gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:43`) ← `ActionDispatch::Journey::Router#serve` (30) ← `ActionDispatch::Routing::RouteSet#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:903`) ← `Rack::TempfileReaper#call` (`gem:rack-3.2.9:lib/rack/tempfile_reaper.rb:16`) ← `Rack::ETag#call` (`gem:rack-3.2.9:lib/rack/etag.rb:28`) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.3.1:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.3.1:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/executor.rb:13`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 2.5% |      26 | `File.file?` ← `ActionDispatch::FileHandler#file_readable?` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/static.rb:144`) ← `ActionDispatch::FileHandler#try_precompressed_files` (122) ← `ActionDispatch::FileHandler#each_precompressed_filepath` (153) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::FileHandler#each_precompressed_filepath` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/static.rb:153`) ← `ActionDispatch::FileHandler#try_precompressed_files` (122) ← `ActionDispatch::FileHandler#try_files` (112) ← `ActionDispatch::FileHandler#find_file` (104) ← `ActionDispatch::FileHandler#each_candidate_filepath` (162) ← `ActionDispatch::FileHandler#find_file` (104) ← `ActionDispatch::FileHandler#attempt` (69)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 2.0% |      21 | `Nokogiri::HTML4::Document.new` ← `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:171`) ← `Loofah.html5_fragment` (`gem:loofah-2.25.3:lib/loofah.rb:102`) ← `Rails::HTML::Concern::Parser::HTML5#parse_fragment` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:55`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.3.1:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>:219`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`) ← `Kernel#public_send` ← `ActionView::Base#_run` (`gem:actionview-8.1.3.1:lib/action_view/base.rb:264`) ← `ActionView::Template#render` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:271`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::Template#instrument_render_template` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:588`) ← `ActionView::Template#render` (271) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:58`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:58`) ← `ActionView::TemplateRenderer#render_with_layout` (71) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_with_layout` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:71`) ← `ActionView::TemplateRenderer#render_template` (58) ← `ActionView::TemplateRenderer#render` (5) ← `ActionView::Renderer#render_template_to_object` (`gem:actionview-8.1.3.1:lib/action_view/renderer/renderer.rb:57`) ← `ActionView::Renderer#render_to_object` (27) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:127`) ← `ActionView::Base#in_rendering_context` (`gem:actionview-8.1.3.1:lib/action_view/base.rb:295`) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:127`) ← `ActionController::Streaming#_render_template` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/streaming.rb:172`) ← `ActionView::Rendering#render_to_body` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:119`) ← `ActionController::Rendering#render_to_body` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:191`) ← `ActionController::Renderers#render_to_body` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/renderers.rb:154`) ← `AbstractController::Rendering#render` (`gem:actionpack-8.1.3.1:lib/abstract_controller/rendering.rb:26`) ← `ActionController::Rendering#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:171`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:28`) ← `ActiveSupport::Benchmark.realtime` (`gem:activesupport-8.1.3.1:lib/active_support/benchmark.rb:15`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:28`) ← `ActionController::Instrumentation#cleanup_view_runtime` (99) ← `ActionController::Instrumentation#render` (28) ← `ActionController::ImplicitRender#default_render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/implicit_render.rb:37`) ← `ActionController::BasicImplicitRender#send_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/basic_implicit_render.rb:7`) ← `AbstractController::Base#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/base.rb:220`) ← `ActionController::Rendering#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:197`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`) ← `ActionController::Rescue#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rescue.rb:35`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59`) ← `ActionController::ParamsWrapper#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/params_wrapper.rb:257`) ← `AbstractController::Base#process` (`gem:actionpack-8.1.3.1:lib/abstract_controller/base.rb:145`) ← `ActionView::Rendering#process` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:38`) ← `ActionController::Metal#dispatch` (`gem:actionpack-8.1.3.1:lib/action_controller/metal.rb:249`) ← `ActionController::Metal.dispatch` (331) ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:64`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` (46) ← `ActionDispatch::Journey::Router#serve` (`gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:30`) ← `ActionDispatch::Journey::Router#recognize` (43) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::Journey::Router#recognize` (`gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:43`) ← `ActionDispatch::Journey::Router#serve` (30) ← `ActionDispatch::Routing::RouteSet#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:903`) ← `Rack::TempfileReaper#call` (`gem:rack-3.2.9:lib/rack/tempfile_reaper.rb:16`) ← `Rack::ETag#call` (`gem:rack-3.2.9:lib/rack/etag.rb:28`) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.3.1:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.3.1:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/executor.rb:13`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 1.4% |      14 | `Nokogiri::XML::Node#html_standard_serialize` ← `Nokogiri::HTML5::Node#write_to` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:39`) ← `Nokogiri::XML::Node#serialize` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:1417`) ← `Nokogiri::XML::Node#to_format` (1676) ← `Nokogiri::XML::Node#to_html` (1444) ← `Nokogiri::XML::NodeSet#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343`) ← `Enumerable#map` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Integer#upto` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Enumerable#map` ← `Nokogiri::XML::NodeSet#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343`) ← `Nokogiri::XML::DocumentFragment#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:138`) ← `Rails::HTML::Sanitizer#properly_encode` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:32`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` (191) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.3.1:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>:219`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`) ← `Kernel#public_send` ← `ActionView::Base#_run` (`gem:actionview-8.1.3.1:lib/action_view/base.rb:264`) ← `ActionView::Template#render` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:271`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::Template#instrument_render_template` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:588`) ← `ActionView::Template#render` (271) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:58`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:58`) ← `ActionView::TemplateRenderer#render_with_layout` (71) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_with_layout` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:71`) ← `ActionView::TemplateRenderer#render_template` (58) ← `ActionView::TemplateRenderer#render` (5) ← `ActionView::Renderer#render_template_to_object` (`gem:actionview-8.1.3.1:lib/action_view/renderer/renderer.rb:57`) ← `ActionView::Renderer#render_to_object` (27) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:127`) ← `ActionView::Base#in_rendering_context` (`gem:actionview-8.1.3.1:lib/action_view/base.rb:295`) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:127`) ← `ActionController::Streaming#_render_template` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/streaming.rb:172`) ← `ActionView::Rendering#render_to_body` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:119`) ← `ActionController::Rendering#render_to_body` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:191`) ← `ActionController::Renderers#render_to_body` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/renderers.rb:154`) ← `AbstractController::Rendering#render` (`gem:actionpack-8.1.3.1:lib/abstract_controller/rendering.rb:26`) ← `ActionController::Rendering#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:171`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:28`) ← `ActiveSupport::Benchmark.realtime` (`gem:activesupport-8.1.3.1:lib/active_support/benchmark.rb:15`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:28`) ← `ActionController::Instrumentation#cleanup_view_runtime` (99) ← `ActionController::Instrumentation#render` (28) ← `ActionController::ImplicitRender#default_render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/implicit_render.rb:37`) ← `ActionController::BasicImplicitRender#send_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/basic_implicit_render.rb:7`) ← `AbstractController::Base#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/base.rb:220`) ← `ActionController::Rendering#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:197`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`) ← `ActionController::Rescue#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rescue.rb:35`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59`) ← `ActionController::ParamsWrapper#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/params_wrapper.rb:257`) ← `AbstractController::Base#process` (`gem:actionpack-8.1.3.1:lib/abstract_controller/base.rb:145`) ← `ActionView::Rendering#process` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:38`) ← `ActionController::Metal#dispatch` (`gem:actionpack-8.1.3.1:lib/action_controller/metal.rb:249`) ← `ActionController::Metal.dispatch` (331) ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:64`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` (46) ← `ActionDispatch::Journey::Router#serve` (`gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:30`) ← `ActionDispatch::Journey::Router#recognize` (43) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::Journey::Router#recognize` (`gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:43`) ← `ActionDispatch::Journey::Router#serve` (30) ← `ActionDispatch::Routing::RouteSet#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:903`) ← `Rack::TempfileReaper#call` (`gem:rack-3.2.9:lib/rack/tempfile_reaper.rb:16`) ← `Rack::ETag#call` (`gem:rack-3.2.9:lib/rack/etag.rb:28`) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.3.1:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.3.1:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/executor.rb:13`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 1.3% |      13 | `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:useragent-0.16.11:lib/user_agent/browsers.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:useragent-0.16.11:lib/user_agent.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:useragent-0.16.11:lib/useragent.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `ActionController::AllowBrowser#allow_browser` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/allow_browser.rb:63`) ← `ActionController::AllowBrowser::ClassMethods#allow_browser` (57) ← `BasicObject#instance_exec` ← `ActiveSupport::Callbacks::CallTemplate::InstanceExec0#make_lambda` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:405`) ← `ActiveSupport::Callbacks::Filters::Before#call` (173) ← `block (2 levels) in <module:Callbacks>` (`gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:36`) ← `ActiveSupport::Callbacks::Filters::Before#call` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:173`) ← `ActiveSupport::Callbacks::CallbackSequence#invoke_before` (559) ← `Array#each` (`<internal:array>:219`) ← `ActiveSupport::Callbacks::CallbackSequence#invoke_before` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:559`) ← `ActiveSupport::Callbacks#run_callbacks` (97) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`) ← `ActionController::Rescue#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rescue.rb:35`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59`) ← `ActionController::ParamsWrapper#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/params_wrapper.rb:257`) ← `AbstractController::Base#process` (`gem:actionpack-8.1.3.1:lib/abstract_controller/base.rb:145`) ← `ActionView::Rendering#process` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:38`) ← `ActionController::Metal#dispatch` (`gem:actionpack-8.1.3.1:lib/action_controller/metal.rb:249`) ← `ActionController::Metal.dispatch` (331) ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:64`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` (46) ← `ActionDispatch::Journey::Router#serve` (`gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:30`) ← `ActionDispatch::Journey::Router#recognize` (43) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::Journey::Router#recognize` (`gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:43`) ← `ActionDispatch::Journey::Router#serve` (30) ← `ActionDispatch::Routing::RouteSet#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:903`) ← `Rack::TempfileReaper#call` (`gem:rack-3.2.9:lib/rack/tempfile_reaper.rb:16`) ← `Rack::ETag#call` (`gem:rack-3.2.9:lib/rack/etag.rb:28`) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.3.1:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.3.1:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/executor.rb:13`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 1.3% |      13 | `Nokogiri::HTML5::DocumentFragment#initialize` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/document_fragment.rb:146`) ← `Nokogiri::XML::DocumentFragment.new` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:42`) ← `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:171`) ← `Loofah.html5_fragment` (`gem:loofah-2.25.3:lib/loofah.rb:102`) ← `Rails::HTML::Concern::Parser::HTML5#parse_fragment` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:55`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.3.1:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>:219`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`) ← `Kernel#public_send` ← `ActionView::Base#_run` (`gem:actionview-8.1.3.1:lib/action_view/base.rb:264`) ← `ActionView::Template#render` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:271`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::Template#instrument_render_template` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:588`) ← `ActionView::Template#render` (271) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:58`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:58`) ← `ActionView::TemplateRenderer#render_with_layout` (71) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_with_layout` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:71`) ← `ActionView::TemplateRenderer#render_template` (58) ← `ActionView::TemplateRenderer#render` (5) ← `ActionView::Renderer#render_template_to_object` (`gem:actionview-8.1.3.1:lib/action_view/renderer/renderer.rb:57`) ← `ActionView::Renderer#render_to_object` (27) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:127`) ← `ActionView::Base#in_rendering_context` (`gem:actionview-8.1.3.1:lib/action_view/base.rb:295`) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:127`) ← `ActionController::Streaming#_render_template` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/streaming.rb:172`) ← `ActionView::Rendering#render_to_body` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:119`) ← `ActionController::Rendering#render_to_body` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:191`) ← `ActionController::Renderers#render_to_body` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/renderers.rb:154`) ← `AbstractController::Rendering#render` (`gem:actionpack-8.1.3.1:lib/abstract_controller/rendering.rb:26`) ← `ActionController::Rendering#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:171`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:28`) ← `ActiveSupport::Benchmark.realtime` (`gem:activesupport-8.1.3.1:lib/active_support/benchmark.rb:15`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:28`) ← `ActionController::Instrumentation#cleanup_view_runtime` (99) ← `ActionController::Instrumentation#render` (28) ← `ActionController::ImplicitRender#default_render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/implicit_render.rb:37`) ← `ActionController::BasicImplicitRender#send_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/basic_implicit_render.rb:7`) ← `AbstractController::Base#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/base.rb:220`) ← `ActionController::Rendering#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:197`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`) ← `ActionController::Rescue#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rescue.rb:35`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59`) ← `ActionController::ParamsWrapper#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/params_wrapper.rb:257`) ← `AbstractController::Base#process` (`gem:actionpack-8.1.3.1:lib/abstract_controller/base.rb:145`) ← `ActionView::Rendering#process` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:38`) ← `ActionController::Metal#dispatch` (`gem:actionpack-8.1.3.1:lib/action_controller/metal.rb:249`) ← `ActionController::Metal.dispatch` (331) ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:64`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` (46) ← `ActionDispatch::Journey::Router#serve` (`gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:30`) ← `ActionDispatch::Journey::Router#recognize` (43) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::Journey::Router#recognize` (`gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:43`) ← `ActionDispatch::Journey::Router#serve` (30) ← `ActionDispatch::Routing::RouteSet#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:903`) ← `Rack::TempfileReaper#call` (`gem:rack-3.2.9:lib/rack/tempfile_reaper.rb:16`) ← `Rack::ETag#call` (`gem:rack-3.2.9:lib/rack/etag.rb:28`) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.3.1:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.3.1:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/executor.rb:13`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 1.2% |      12 | `Nokogiri::HTML5::Node#write_to` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:39`) ← `Nokogiri::XML::Node#serialize` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:1417`) ← `Nokogiri::XML::Node#to_format` (1676) ← `Nokogiri::XML::Node#to_html` (1444) ← `Nokogiri::XML::NodeSet#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343`) ← `Enumerable#map` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Integer#upto` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Enumerable#map` ← `Nokogiri::XML::NodeSet#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343`) ← `Nokogiri::XML::DocumentFragment#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:138`) ← `Rails::HTML::Sanitizer#properly_encode` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:32`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` (191) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.3.1:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>:219`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`) ← `Kernel#public_send` ← `ActionView::Base#_run` (`gem:actionview-8.1.3.1:lib/action_view/base.rb:264`) ← `ActionView::Template#render` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:271`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::Template#instrument_render_template` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:588`) ← `ActionView::Template#render` (271) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:58`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:58`) ← `ActionView::TemplateRenderer#render_with_layout` (71) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_with_layout` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:71`) ← `ActionView::TemplateRenderer#render_template` (58) ← `ActionView::TemplateRenderer#render` (5) ← `ActionView::Renderer#render_template_to_object` (`gem:actionview-8.1.3.1:lib/action_view/renderer/renderer.rb:57`) ← `ActionView::Renderer#render_to_object` (27) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:127`) ← `ActionView::Base#in_rendering_context` (`gem:actionview-8.1.3.1:lib/action_view/base.rb:295`) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:127`) ← `ActionController::Streaming#_render_template` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/streaming.rb:172`) ← `ActionView::Rendering#render_to_body` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:119`) ← `ActionController::Rendering#render_to_body` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:191`) ← `ActionController::Renderers#render_to_body` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/renderers.rb:154`) ← `AbstractController::Rendering#render` (`gem:actionpack-8.1.3.1:lib/abstract_controller/rendering.rb:26`) ← `ActionController::Rendering#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:171`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:28`) ← `ActiveSupport::Benchmark.realtime` (`gem:activesupport-8.1.3.1:lib/active_support/benchmark.rb:15`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:28`) ← `ActionController::Instrumentation#cleanup_view_runtime` (99) ← `ActionController::Instrumentation#render` (28) ← `ActionController::ImplicitRender#default_render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/implicit_render.rb:37`) ← `ActionController::BasicImplicitRender#send_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/basic_implicit_render.rb:7`) ← `AbstractController::Base#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/base.rb:220`) ← `ActionController::Rendering#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:197`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`) ← `ActionController::Rescue#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rescue.rb:35`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59`) ← `ActionController::ParamsWrapper#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/params_wrapper.rb:257`) ← `AbstractController::Base#process` (`gem:actionpack-8.1.3.1:lib/abstract_controller/base.rb:145`) ← `ActionView::Rendering#process` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:38`) ← `ActionController::Metal#dispatch` (`gem:actionpack-8.1.3.1:lib/action_controller/metal.rb:249`) ← `ActionController::Metal.dispatch` (331) ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:64`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` (46) ← `ActionDispatch::Journey::Router#serve` (`gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:30`) ← `ActionDispatch::Journey::Router#recognize` (43) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::Journey::Router#recognize` (`gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:43`) ← `ActionDispatch::Journey::Router#serve` (30) ← `ActionDispatch::Routing::RouteSet#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:903`) ← `Rack::TempfileReaper#call` (`gem:rack-3.2.9:lib/rack/tempfile_reaper.rb:16`) ← `Rack::ETag#call` (`gem:rack-3.2.9:lib/rack/etag.rb:28`) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.3.1:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.3.1:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/executor.rb:13`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 1.2% |      12 | `Digest::Base#<<` ← `Rack::ETag#digest_body` (`gem:rack-3.2.9:lib/rack/etag.rb:61`) ← `Array#each` (`<internal:array>:219`) ← `Rack::ETag#digest_body` (`gem:rack-3.2.9:lib/rack/etag.rb:61`) ← `Rack::ETag#call` (28) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.3.1:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.3.1:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/executor.rb:13`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 1.1% |      11 | `ActionView::OutputBuffer#<<` (`gem:actionview-8.1.3.1:lib/action_view/buffers.rb:42`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>:219`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`) ← `Kernel#public_send` ← `ActionView::Base#_run` (`gem:actionview-8.1.3.1:lib/action_view/base.rb:264`) ← `ActionView::Template#render` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:271`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::Template#instrument_render_template` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:588`) ← `ActionView::Template#render` (271) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:58`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:58`) ← `ActionView::TemplateRenderer#render_with_layout` (71) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_with_layout` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:71`) ← `ActionView::TemplateRenderer#render_template` (58) ← `ActionView::TemplateRenderer#render` (5) ← `ActionView::Renderer#render_template_to_object` (`gem:actionview-8.1.3.1:lib/action_view/renderer/renderer.rb:57`) ← `ActionView::Renderer#render_to_object` (27) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:127`) ← `ActionView::Base#in_rendering_context` (`gem:actionview-8.1.3.1:lib/action_view/base.rb:295`) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:127`) ← `ActionController::Streaming#_render_template` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/streaming.rb:172`) ← `ActionView::Rendering#render_to_body` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:119`) ← `ActionController::Rendering#render_to_body` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:191`) ← `ActionController::Renderers#render_to_body` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/renderers.rb:154`) ← `AbstractController::Rendering#render` (`gem:actionpack-8.1.3.1:lib/abstract_controller/rendering.rb:26`) ← `ActionController::Rendering#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:171`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:28`) ← `ActiveSupport::Benchmark.realtime` (`gem:activesupport-8.1.3.1:lib/active_support/benchmark.rb:15`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:28`) ← `ActionController::Instrumentation#cleanup_view_runtime` (99) ← `ActionController::Instrumentation#render` (28) ← `ActionController::ImplicitRender#default_render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/implicit_render.rb:37`) ← `ActionController::BasicImplicitRender#send_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/basic_implicit_render.rb:7`) ← `AbstractController::Base#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/base.rb:220`) ← `ActionController::Rendering#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:197`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`) ← `ActionController::Rescue#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rescue.rb:35`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59`) ← `ActionController::ParamsWrapper#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/params_wrapper.rb:257`) ← `AbstractController::Base#process` (`gem:actionpack-8.1.3.1:lib/abstract_controller/base.rb:145`) ← `ActionView::Rendering#process` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:38`) ← `ActionController::Metal#dispatch` (`gem:actionpack-8.1.3.1:lib/action_controller/metal.rb:249`) ← `ActionController::Metal.dispatch` (331) ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:64`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` (46) ← `ActionDispatch::Journey::Router#serve` (`gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:30`) ← `ActionDispatch::Journey::Router#recognize` (43) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::Journey::Router#recognize` (`gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:43`) ← `ActionDispatch::Journey::Router#serve` (30) ← `ActionDispatch::Routing::RouteSet#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:903`) ← `Rack::TempfileReaper#call` (`gem:rack-3.2.9:lib/rack/tempfile_reaper.rb:16`) ← `Rack::ETag#call` (`gem:rack-3.2.9:lib/rack/etag.rb:28`) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.3.1:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.3.1:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/executor.rb:13`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 0.9% |       9 | `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:52`) ← `Loofah::ScrubBehavior::Node#scrub!` (32) ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.3.1:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>:219`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`) ← `Kernel#public_send` ← `ActionView::Base#_run` (`gem:actionview-8.1.3.1:lib/action_view/base.rb:264`) ← `ActionView::Template#render` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:271`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::Template#instrument_render_template` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:588`) ← `ActionView::Template#render` (271) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:58`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:58`) ← `ActionView::TemplateRenderer#render_with_layout` (71) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_with_layout` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:71`) ← `ActionView::TemplateRenderer#render_template` (58) ← `ActionView::TemplateRenderer#render` (5) ← `ActionView::Renderer#render_template_to_object` (`gem:actionview-8.1.3.1:lib/action_view/renderer/renderer.rb:57`) ← `ActionView::Renderer#render_to_object` (27) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:127`) ← `ActionView::Base#in_rendering_context` (`gem:actionview-8.1.3.1:lib/action_view/base.rb:295`) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:127`) ← `ActionController::Streaming#_render_template` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/streaming.rb:172`) ← `ActionView::Rendering#render_to_body` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:119`) ← `ActionController::Rendering#render_to_body` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:191`) ← `ActionController::Renderers#render_to_body` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/renderers.rb:154`) ← `AbstractController::Rendering#render` (`gem:actionpack-8.1.3.1:lib/abstract_controller/rendering.rb:26`) ← `ActionController::Rendering#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:171`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:28`) ← `ActiveSupport::Benchmark.realtime` (`gem:activesupport-8.1.3.1:lib/active_support/benchmark.rb:15`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:28`) ← `ActionController::Instrumentation#cleanup_view_runtime` (99) ← `ActionController::Instrumentation#render` (28) ← `ActionController::ImplicitRender#default_render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/implicit_render.rb:37`) ← `ActionController::BasicImplicitRender#send_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/basic_implicit_render.rb:7`) ← `AbstractController::Base#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/base.rb:220`) ← `ActionController::Rendering#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:197`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`) ← `ActionController::Rescue#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rescue.rb:35`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59`) ← `ActionController::ParamsWrapper#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/params_wrapper.rb:257`) ← `AbstractController::Base#process` (`gem:actionpack-8.1.3.1:lib/abstract_controller/base.rb:145`) ← `ActionView::Rendering#process` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:38`) ← `ActionController::Metal#dispatch` (`gem:actionpack-8.1.3.1:lib/action_controller/metal.rb:249`) ← `ActionController::Metal.dispatch` (331) ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:64`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` (46) ← `ActionDispatch::Journey::Router#serve` (`gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:30`) ← `ActionDispatch::Journey::Router#recognize` (43) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::Journey::Router#recognize` (`gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:43`) ← `ActionDispatch::Journey::Router#serve` (30) ← `ActionDispatch::Routing::RouteSet#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:903`) ← `Rack::TempfileReaper#call` (`gem:rack-3.2.9:lib/rack/tempfile_reaper.rb:16`) ← `Rack::ETag#call` (`gem:rack-3.2.9:lib/rack/etag.rb:28`) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.3.1:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.3.1:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/executor.rb:13`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 0.9% |       9 | `Module#extend_object` ← `Kernel#extend` ← `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`) ← `Array#each` (`<internal:array>:219`) ← `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`) ← `Hash#each` ← `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`) ← `Nokogiri::XML::Node#children` ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (`gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`) ← `Loofah::Scrubber#traverse` (80) ← `Loofah::ScrubBehavior::Node#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:32`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (52) ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Integer#upto` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:52`) ← `Loofah::ScrubBehavior::Node#scrub!` (32) ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.3.1:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>:219`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`) ← `Kernel#public_send` ← `ActionView::Base#_run` (`gem:actionview-8.1.3.1:lib/action_view/base.rb:264`) ← `ActionView::Template#render` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:271`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::Template#instrument_render_template` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:588`) ← `ActionView::Template#render` (271) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:58`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:58`) ← `ActionView::TemplateRenderer#render_with_layout` (71) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_with_layout` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:71`) ← `ActionView::TemplateRenderer#render_template` (58) ← `ActionView::TemplateRenderer#render` (5) ← `ActionView::Renderer#render_template_to_object` (`gem:actionview-8.1.3.1:lib/action_view/renderer/renderer.rb:57`) ← `ActionView::Renderer#render_to_object` (27) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:127`) ← `ActionView::Base#in_rendering_context` (`gem:actionview-8.1.3.1:lib/action_view/base.rb:295`) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:127`) ← `ActionController::Streaming#_render_template` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/streaming.rb:172`) ← `ActionView::Rendering#render_to_body` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:119`) ← `ActionController::Rendering#render_to_body` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:191`) ← `ActionController::Renderers#render_to_body` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/renderers.rb:154`) ← `AbstractController::Rendering#render` (`gem:actionpack-8.1.3.1:lib/abstract_controller/rendering.rb:26`) ← `ActionController::Rendering#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:171`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:28`) ← `ActiveSupport::Benchmark.realtime` (`gem:activesupport-8.1.3.1:lib/active_support/benchmark.rb:15`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:28`) ← `ActionController::Instrumentation#cleanup_view_runtime` (99) ← `ActionController::Instrumentation#render` (28) ← `ActionController::ImplicitRender#default_render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/implicit_render.rb:37`) ← `ActionController::BasicImplicitRender#send_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/basic_implicit_render.rb:7`) ← `AbstractController::Base#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/base.rb:220`) ← `ActionController::Rendering#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:197`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`) ← `ActionController::Rescue#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rescue.rb:35`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59`) ← `ActionController::ParamsWrapper#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/params_wrapper.rb:257`) ← `AbstractController::Base#process` (`gem:actionpack-8.1.3.1:lib/abstract_controller/base.rb:145`) ← `ActionView::Rendering#process` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:38`) ← `ActionController::Metal#dispatch` (`gem:actionpack-8.1.3.1:lib/action_controller/metal.rb:249`) ← `ActionController::Metal.dispatch` (331) ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:64`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` (46) ← `ActionDispatch::Journey::Router#serve` (`gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:30`) ← `ActionDispatch::Journey::Router#recognize` (43) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::Journey::Router#recognize` (`gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:43`) ← `ActionDispatch::Journey::Router#serve` (30) ← `ActionDispatch::Routing::RouteSet#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:903`) ← `Rack::TempfileReaper#call` (`gem:rack-3.2.9:lib/rack/tempfile_reaper.rb:16`) ← `Rack::ETag#call` (`gem:rack-3.2.9:lib/rack/etag.rb:28`) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.3.1:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.3.1:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/executor.rb:13`)                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 0.9% |       9 | `String#encode` ← `Nokogiri::HTML5::Node#write_to` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:39`) ← `Nokogiri::XML::Node#serialize` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:1417`) ← `Nokogiri::XML::Node#to_format` (1676) ← `Nokogiri::XML::Node#to_html` (1444) ← `Nokogiri::XML::NodeSet#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343`) ← `Enumerable#map` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Integer#upto` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Enumerable#map` ← `Nokogiri::XML::NodeSet#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343`) ← `Nokogiri::XML::DocumentFragment#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:138`) ← `Rails::HTML::Sanitizer#properly_encode` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:32`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` (191) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.3.1:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>:219`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`) ← `Kernel#public_send` ← `ActionView::Base#_run` (`gem:actionview-8.1.3.1:lib/action_view/base.rb:264`) ← `ActionView::Template#render` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:271`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::Template#instrument_render_template` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:588`) ← `ActionView::Template#render` (271) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:58`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:58`) ← `ActionView::TemplateRenderer#render_with_layout` (71) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_with_layout` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:71`) ← `ActionView::TemplateRenderer#render_template` (58) ← `ActionView::TemplateRenderer#render` (5) ← `ActionView::Renderer#render_template_to_object` (`gem:actionview-8.1.3.1:lib/action_view/renderer/renderer.rb:57`) ← `ActionView::Renderer#render_to_object` (27) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:127`) ← `ActionView::Base#in_rendering_context` (`gem:actionview-8.1.3.1:lib/action_view/base.rb:295`) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:127`) ← `ActionController::Streaming#_render_template` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/streaming.rb:172`) ← `ActionView::Rendering#render_to_body` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:119`) ← `ActionController::Rendering#render_to_body` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:191`) ← `ActionController::Renderers#render_to_body` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/renderers.rb:154`) ← `AbstractController::Rendering#render` (`gem:actionpack-8.1.3.1:lib/abstract_controller/rendering.rb:26`) ← `ActionController::Rendering#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:171`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:28`) ← `ActiveSupport::Benchmark.realtime` (`gem:activesupport-8.1.3.1:lib/active_support/benchmark.rb:15`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:28`) ← `ActionController::Instrumentation#cleanup_view_runtime` (99) ← `ActionController::Instrumentation#render` (28) ← `ActionController::ImplicitRender#default_render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/implicit_render.rb:37`) ← `ActionController::BasicImplicitRender#send_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/basic_implicit_render.rb:7`) ← `AbstractController::Base#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/base.rb:220`) ← `ActionController::Rendering#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:197`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`) ← `ActionController::Rescue#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rescue.rb:35`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59`) ← `ActionController::ParamsWrapper#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/params_wrapper.rb:257`) ← `AbstractController::Base#process` (`gem:actionpack-8.1.3.1:lib/abstract_controller/base.rb:145`) ← `ActionView::Rendering#process` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:38`) ← `ActionController::Metal#dispatch` (`gem:actionpack-8.1.3.1:lib/action_controller/metal.rb:249`) ← `ActionController::Metal.dispatch` (331) ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:64`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` (46) ← `ActionDispatch::Journey::Router#serve` (`gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:30`) ← `ActionDispatch::Journey::Router#recognize` (43) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::Journey::Router#recognize` (`gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:43`) ← `ActionDispatch::Journey::Router#serve` (30) ← `ActionDispatch::Routing::RouteSet#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:903`) ← `Rack::TempfileReaper#call` (`gem:rack-3.2.9:lib/rack/tempfile_reaper.rb:16`) ← `Rack::ETag#call` (`gem:rack-3.2.9:lib/rack/etag.rb:28`) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.3.1:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.3.1:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/executor.rb:13`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 0.8% |       8 | `I18n::Backend::Fallbacks#translate` (`gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`) ← `Kernel#catch` ← `I18n::Backend::Fallbacks#translate` (`gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`) ← `Array#each` (`<internal:array>:219`) ← `I18n::Backend::Fallbacks#translate` (`gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`) ← `I18n::Base#translate_key` (`gem:i18n-1.15.2:lib/i18n.rb:422`) ← `Kernel#catch` ← `I18n::Base#translate_key` (`gem:i18n-1.15.2:lib/i18n.rb:422`) ← `I18n::Base#translate` (241) ← `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_converter.rb:155`) ← `ActiveSupport::NumberHelper::NumberConverter#format_options` (145) ← `ActiveSupport::NumberHelper::NumberConverter#options` (141) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#delimiter_pattern` (`gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_to_delimited_converter.rb:40`) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (17) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` (12) ← `ActiveSupport::NumberHelper::NumberConverter#execute` (`gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_converter.rb:130`) ← `ActiveSupport::NumberHelper::NumberConverter.convert` (120) ← `ActiveSupport::NumberHelper#number_to_delimited` (`gem:activesupport-8.1.3.1:lib/active_support/number_helper.rb:264`) ← `Kernel#public_send` ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (`gem:actionview-8.1.3.1:lib/action_view/helpers/number_helper.rb:130`) ← `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` (155) ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (130) ← `ActionView::Helpers::NumberHelper#number_with_delimiter` (83) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>:219`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`) ← `Kernel#public_send` ← `ActionView::Base#_run` (`gem:actionview-8.1.3.1:lib/action_view/base.rb:264`) ← `ActionView::Template#render` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:271`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::Template#instrument_render_template` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:588`) ← `ActionView::Template#render` (271) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:58`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:58`) ← `ActionView::TemplateRenderer#render_with_layout` (71) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_with_layout` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:71`) ← `ActionView::TemplateRenderer#render_template` (58) ← `ActionView::TemplateRenderer#render` (5) ← `ActionView::Renderer#render_template_to_object` (`gem:actionview-8.1.3.1:lib/action_view/renderer/renderer.rb:57`) ← `ActionView::Renderer#render_to_object` (27) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:127`) ← `ActionView::Base#in_rendering_context` (`gem:actionview-8.1.3.1:lib/action_view/base.rb:295`) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:127`) ← `ActionController::Streaming#_render_template` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/streaming.rb:172`) ← `ActionView::Rendering#render_to_body` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:119`) ← `ActionController::Rendering#render_to_body` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:191`) ← `ActionController::Renderers#render_to_body` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/renderers.rb:154`) ← `AbstractController::Rendering#render` (`gem:actionpack-8.1.3.1:lib/abstract_controller/rendering.rb:26`) ← `ActionController::Rendering#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:171`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:28`) ← `ActiveSupport::Benchmark.realtime` (`gem:activesupport-8.1.3.1:lib/active_support/benchmark.rb:15`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:28`) ← `ActionController::Instrumentation#cleanup_view_runtime` (99) ← `ActionController::Instrumentation#render` (28) ← `ActionController::ImplicitRender#default_render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/implicit_render.rb:37`) ← `ActionController::BasicImplicitRender#send_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/basic_implicit_render.rb:7`) ← `AbstractController::Base#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/base.rb:220`) ← `ActionController::Rendering#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:197`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`) ← `ActionController::Rescue#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rescue.rb:35`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59`) ← `ActionController::ParamsWrapper#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/params_wrapper.rb:257`) ← `AbstractController::Base#process` (`gem:actionpack-8.1.3.1:lib/abstract_controller/base.rb:145`) ← `ActionView::Rendering#process` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:38`) ← `ActionController::Metal#dispatch` (`gem:actionpack-8.1.3.1:lib/action_controller/metal.rb:249`) ← `ActionController::Metal.dispatch` (331) ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:64`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` (46) ← `ActionDispatch::Journey::Router#serve` (`gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:30`) ← `ActionDispatch::Journey::Router#recognize` (43) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::Journey::Router#recognize` (`gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:43`) ← `ActionDispatch::Journey::Router#serve` (30) ← `ActionDispatch::Routing::RouteSet#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:903`) ← `Rack::TempfileReaper#call` (`gem:rack-3.2.9:lib/rack/tempfile_reaper.rb:16`) ← `Rack::ETag#call` (`gem:rack-3.2.9:lib/rack/etag.rb:28`) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.3.1:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.3.1:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/executor.rb:13`) |
| 0.8% |       8 | `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.3.1:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>:219`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`) ← `Kernel#public_send` ← `ActionView::Base#_run` (`gem:actionview-8.1.3.1:lib/action_view/base.rb:264`) ← `ActionView::Template#render` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:271`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::Template#instrument_render_template` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:588`) ← `ActionView::Template#render` (271) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:58`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:58`) ← `ActionView::TemplateRenderer#render_with_layout` (71) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_with_layout` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:71`) ← `ActionView::TemplateRenderer#render_template` (58) ← `ActionView::TemplateRenderer#render` (5) ← `ActionView::Renderer#render_template_to_object` (`gem:actionview-8.1.3.1:lib/action_view/renderer/renderer.rb:57`) ← `ActionView::Renderer#render_to_object` (27) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:127`) ← `ActionView::Base#in_rendering_context` (`gem:actionview-8.1.3.1:lib/action_view/base.rb:295`) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:127`) ← `ActionController::Streaming#_render_template` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/streaming.rb:172`) ← `ActionView::Rendering#render_to_body` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:119`) ← `ActionController::Rendering#render_to_body` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:191`) ← `ActionController::Renderers#render_to_body` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/renderers.rb:154`) ← `AbstractController::Rendering#render` (`gem:actionpack-8.1.3.1:lib/abstract_controller/rendering.rb:26`) ← `ActionController::Rendering#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:171`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:28`) ← `ActiveSupport::Benchmark.realtime` (`gem:activesupport-8.1.3.1:lib/active_support/benchmark.rb:15`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:28`) ← `ActionController::Instrumentation#cleanup_view_runtime` (99) ← `ActionController::Instrumentation#render` (28) ← `ActionController::ImplicitRender#default_render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/implicit_render.rb:37`) ← `ActionController::BasicImplicitRender#send_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/basic_implicit_render.rb:7`) ← `AbstractController::Base#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/base.rb:220`) ← `ActionController::Rendering#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:197`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`) ← `ActionController::Rescue#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rescue.rb:35`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59`) ← `ActionController::ParamsWrapper#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/params_wrapper.rb:257`) ← `AbstractController::Base#process` (`gem:actionpack-8.1.3.1:lib/abstract_controller/base.rb:145`) ← `ActionView::Rendering#process` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:38`) ← `ActionController::Metal#dispatch` (`gem:actionpack-8.1.3.1:lib/action_controller/metal.rb:249`) ← `ActionController::Metal.dispatch` (331) ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:64`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` (46) ← `ActionDispatch::Journey::Router#serve` (`gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:30`) ← `ActionDispatch::Journey::Router#recognize` (43) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::Journey::Router#recognize` (`gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:43`) ← `ActionDispatch::Journey::Router#serve` (30) ← `ActionDispatch::Routing::RouteSet#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:903`) ← `Rack::TempfileReaper#call` (`gem:rack-3.2.9:lib/rack/tempfile_reaper.rb:16`) ← `Rack::ETag#call` (`gem:rack-3.2.9:lib/rack/etag.rb:28`) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.3.1:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.3.1:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/executor.rb:13`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 0.8% |       8 | `Module#extend_object` ← `Kernel#extend` ← `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`) ← `Array#each` (`<internal:array>:219`) ← `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`) ← `Hash#each` ← `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`) ← `Nokogiri::XML::Node#attribute_nodes` ← `Rails::HTML::PermitScrubber#scrub_attributes` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112`) ← `Rails::HTML::PermitScrubber#scrub` (66) ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (`gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`) ← `Loofah::Scrubber#traverse` (80) ← `Loofah::ScrubBehavior::Node#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:32`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (52) ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Integer#upto` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:52`) ← `Loofah::ScrubBehavior::Node#scrub!` (32) ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.3.1:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>:219`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`) ← `Kernel#public_send` ← `ActionView::Base#_run` (`gem:actionview-8.1.3.1:lib/action_view/base.rb:264`) ← `ActionView::Template#render` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:271`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::Template#instrument_render_template` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:588`) ← `ActionView::Template#render` (271) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:58`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:58`) ← `ActionView::TemplateRenderer#render_with_layout` (71) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_with_layout` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:71`) ← `ActionView::TemplateRenderer#render_template` (58) ← `ActionView::TemplateRenderer#render` (5) ← `ActionView::Renderer#render_template_to_object` (`gem:actionview-8.1.3.1:lib/action_view/renderer/renderer.rb:57`) ← `ActionView::Renderer#render_to_object` (27) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:127`) ← `ActionView::Base#in_rendering_context` (`gem:actionview-8.1.3.1:lib/action_view/base.rb:295`) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:127`) ← `ActionController::Streaming#_render_template` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/streaming.rb:172`) ← `ActionView::Rendering#render_to_body` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:119`) ← `ActionController::Rendering#render_to_body` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:191`) ← `ActionController::Renderers#render_to_body` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/renderers.rb:154`) ← `AbstractController::Rendering#render` (`gem:actionpack-8.1.3.1:lib/abstract_controller/rendering.rb:26`) ← `ActionController::Rendering#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:171`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:28`) ← `ActiveSupport::Benchmark.realtime` (`gem:activesupport-8.1.3.1:lib/active_support/benchmark.rb:15`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:28`) ← `ActionController::Instrumentation#cleanup_view_runtime` (99) ← `ActionController::Instrumentation#render` (28) ← `ActionController::ImplicitRender#default_render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/implicit_render.rb:37`) ← `ActionController::BasicImplicitRender#send_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/basic_implicit_render.rb:7`) ← `AbstractController::Base#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/base.rb:220`) ← `ActionController::Rendering#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:197`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`) ← `ActionController::Rescue#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rescue.rb:35`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59`) ← `ActionController::ParamsWrapper#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/params_wrapper.rb:257`) ← `AbstractController::Base#process` (`gem:actionpack-8.1.3.1:lib/abstract_controller/base.rb:145`) ← `ActionView::Rendering#process` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:38`) ← `ActionController::Metal#dispatch` (`gem:actionpack-8.1.3.1:lib/action_controller/metal.rb:249`) ← `ActionController::Metal.dispatch` (331) ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:64`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` (46) ← `ActionDispatch::Journey::Router#serve` (`gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:30`) ← `ActionDispatch::Journey::Router#recognize` (43) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::Journey::Router#recognize` (`gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:43`) ← `ActionDispatch::Journey::Router#serve` (30) ← `ActionDispatch::Routing::RouteSet#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:903`) ← `Rack::TempfileReaper#call` (`gem:rack-3.2.9:lib/rack/tempfile_reaper.rb:16`) ← `Rack::ETag#call` (`gem:rack-3.2.9:lib/rack/etag.rb:28`) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.3.1:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.3.1:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/executor.rb:13`)                                                                                                                                                                                                                                                                       |
| 0.8% |       8 | `Nokogiri::XML::DocumentFragment#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:138`) ← `Rails::HTML::Sanitizer#properly_encode` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:32`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` (191) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.3.1:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>:219`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`) ← `Kernel#public_send` ← `ActionView::Base#_run` (`gem:actionview-8.1.3.1:lib/action_view/base.rb:264`) ← `ActionView::Template#render` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:271`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::Template#instrument_render_template` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:588`) ← `ActionView::Template#render` (271) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:58`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:58`) ← `ActionView::TemplateRenderer#render_with_layout` (71) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_with_layout` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:71`) ← `ActionView::TemplateRenderer#render_template` (58) ← `ActionView::TemplateRenderer#render` (5) ← `ActionView::Renderer#render_template_to_object` (`gem:actionview-8.1.3.1:lib/action_view/renderer/renderer.rb:57`) ← `ActionView::Renderer#render_to_object` (27) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:127`) ← `ActionView::Base#in_rendering_context` (`gem:actionview-8.1.3.1:lib/action_view/base.rb:295`) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:127`) ← `ActionController::Streaming#_render_template` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/streaming.rb:172`) ← `ActionView::Rendering#render_to_body` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:119`) ← `ActionController::Rendering#render_to_body` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:191`) ← `ActionController::Renderers#render_to_body` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/renderers.rb:154`) ← `AbstractController::Rendering#render` (`gem:actionpack-8.1.3.1:lib/abstract_controller/rendering.rb:26`) ← `ActionController::Rendering#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:171`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:28`) ← `ActiveSupport::Benchmark.realtime` (`gem:activesupport-8.1.3.1:lib/active_support/benchmark.rb:15`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:28`) ← `ActionController::Instrumentation#cleanup_view_runtime` (99) ← `ActionController::Instrumentation#render` (28) ← `ActionController::ImplicitRender#default_render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/implicit_render.rb:37`) ← `ActionController::BasicImplicitRender#send_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/basic_implicit_render.rb:7`) ← `AbstractController::Base#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/base.rb:220`) ← `ActionController::Rendering#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:197`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`) ← `ActionController::Rescue#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rescue.rb:35`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59`) ← `ActionController::ParamsWrapper#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/params_wrapper.rb:257`) ← `AbstractController::Base#process` (`gem:actionpack-8.1.3.1:lib/abstract_controller/base.rb:145`) ← `ActionView::Rendering#process` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:38`) ← `ActionController::Metal#dispatch` (`gem:actionpack-8.1.3.1:lib/action_controller/metal.rb:249`) ← `ActionController::Metal.dispatch` (331) ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:64`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` (46) ← `ActionDispatch::Journey::Router#serve` (`gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:30`) ← `ActionDispatch::Journey::Router#recognize` (43) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::Journey::Router#recognize` (`gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:43`) ← `ActionDispatch::Journey::Router#serve` (30) ← `ActionDispatch::Routing::RouteSet#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:903`) ← `Rack::TempfileReaper#call` (`gem:rack-3.2.9:lib/rack/tempfile_reaper.rb:16`) ← `Rack::ETag#call` (`gem:rack-3.2.9:lib/rack/etag.rb:28`) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.3.1:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.3.1:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/executor.rb:13`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 0.8% |       8 | `String#split` ← `Loofah::HTML5::Scrub.allowed_uri?` (`gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:230`) ← `Loofah::HTML5::Scrub.scrub_uri_attribute` (285) ← `Loofah::HTML5::Scrub.scrub_attribute_value` (110) ← `Rails::HTML::PermitScrubber#scrub_attribute` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:162`) ← `Rails::HTML::PermitScrubber#scrub_attributes` (112) ← `Array#each` (`<internal:array>:219`) ← `Rails::HTML::PermitScrubber#scrub_attributes` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112`) ← `Rails::HTML::PermitScrubber#scrub` (66) ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (`gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`) ← `Loofah::Scrubber#traverse` (80) ← `Loofah::ScrubBehavior::Node#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:32`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (52) ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Integer#upto` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:52`) ← `Loofah::ScrubBehavior::Node#scrub!` (32) ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.3.1:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>:219`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`) ← `Kernel#public_send` ← `ActionView::Base#_run` (`gem:actionview-8.1.3.1:lib/action_view/base.rb:264`) ← `ActionView::Template#render` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:271`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::Template#instrument_render_template` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:588`) ← `ActionView::Template#render` (271) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:58`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:58`) ← `ActionView::TemplateRenderer#render_with_layout` (71) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_with_layout` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:71`) ← `ActionView::TemplateRenderer#render_template` (58) ← `ActionView::TemplateRenderer#render` (5) ← `ActionView::Renderer#render_template_to_object` (`gem:actionview-8.1.3.1:lib/action_view/renderer/renderer.rb:57`) ← `ActionView::Renderer#render_to_object` (27) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:127`) ← `ActionView::Base#in_rendering_context` (`gem:actionview-8.1.3.1:lib/action_view/base.rb:295`) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:127`) ← `ActionController::Streaming#_render_template` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/streaming.rb:172`) ← `ActionView::Rendering#render_to_body` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:119`) ← `ActionController::Rendering#render_to_body` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:191`) ← `ActionController::Renderers#render_to_body` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/renderers.rb:154`) ← `AbstractController::Rendering#render` (`gem:actionpack-8.1.3.1:lib/abstract_controller/rendering.rb:26`) ← `ActionController::Rendering#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:171`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:28`) ← `ActiveSupport::Benchmark.realtime` (`gem:activesupport-8.1.3.1:lib/active_support/benchmark.rb:15`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:28`) ← `ActionController::Instrumentation#cleanup_view_runtime` (99) ← `ActionController::Instrumentation#render` (28) ← `ActionController::ImplicitRender#default_render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/implicit_render.rb:37`) ← `ActionController::BasicImplicitRender#send_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/basic_implicit_render.rb:7`) ← `AbstractController::Base#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/base.rb:220`) ← `ActionController::Rendering#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:197`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`) ← `ActionController::Rescue#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rescue.rb:35`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59`) ← `ActionController::ParamsWrapper#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/params_wrapper.rb:257`) ← `AbstractController::Base#process` (`gem:actionpack-8.1.3.1:lib/abstract_controller/base.rb:145`) ← `ActionView::Rendering#process` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:38`) ← `ActionController::Metal#dispatch` (`gem:actionpack-8.1.3.1:lib/action_controller/metal.rb:249`) ← `ActionController::Metal.dispatch` (331) ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:64`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` (46) ← `ActionDispatch::Journey::Router#serve` (`gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:30`) ← `ActionDispatch::Journey::Router#recognize` (43) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::Journey::Router#recognize` (`gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:43`) ← `ActionDispatch::Journey::Router#serve` (30) ← `ActionDispatch::Routing::RouteSet#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:903`) ← `Rack::TempfileReaper#call` (`gem:rack-3.2.9:lib/rack/tempfile_reaper.rb:16`) ← `Rack::ETag#call` (`gem:rack-3.2.9:lib/rack/etag.rb:28`) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.3.1:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.3.1:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/executor.rb:13`)                                                                                                                                                                                                                                                                                                                           |
| 0.7% |       7 | `String#gsub!` ← `Loofah::HTML5::Scrub.allowed_uri?` (`gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:230`) ← `Loofah::HTML5::Scrub.scrub_uri_attribute` (285) ← `Loofah::HTML5::Scrub.scrub_attribute_value` (110) ← `Rails::HTML::PermitScrubber#scrub_attribute` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:162`) ← `Rails::HTML::PermitScrubber#scrub_attributes` (112) ← `Array#each` (`<internal:array>:219`) ← `Rails::HTML::PermitScrubber#scrub_attributes` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112`) ← `Rails::HTML::PermitScrubber#scrub` (66) ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (`gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`) ← `Loofah::Scrubber#traverse` (80) ← `Loofah::ScrubBehavior::Node#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:32`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (52) ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Integer#upto` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:52`) ← `Loofah::ScrubBehavior::Node#scrub!` (32) ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.3.1:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>:219`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`) ← `Kernel#public_send` ← `ActionView::Base#_run` (`gem:actionview-8.1.3.1:lib/action_view/base.rb:264`) ← `ActionView::Template#render` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:271`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::Template#instrument_render_template` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:588`) ← `ActionView::Template#render` (271) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:58`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:58`) ← `ActionView::TemplateRenderer#render_with_layout` (71) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_with_layout` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:71`) ← `ActionView::TemplateRenderer#render_template` (58) ← `ActionView::TemplateRenderer#render` (5) ← `ActionView::Renderer#render_template_to_object` (`gem:actionview-8.1.3.1:lib/action_view/renderer/renderer.rb:57`) ← `ActionView::Renderer#render_to_object` (27) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:127`) ← `ActionView::Base#in_rendering_context` (`gem:actionview-8.1.3.1:lib/action_view/base.rb:295`) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:127`) ← `ActionController::Streaming#_render_template` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/streaming.rb:172`) ← `ActionView::Rendering#render_to_body` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:119`) ← `ActionController::Rendering#render_to_body` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:191`) ← `ActionController::Renderers#render_to_body` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/renderers.rb:154`) ← `AbstractController::Rendering#render` (`gem:actionpack-8.1.3.1:lib/abstract_controller/rendering.rb:26`) ← `ActionController::Rendering#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:171`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:28`) ← `ActiveSupport::Benchmark.realtime` (`gem:activesupport-8.1.3.1:lib/active_support/benchmark.rb:15`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:28`) ← `ActionController::Instrumentation#cleanup_view_runtime` (99) ← `ActionController::Instrumentation#render` (28) ← `ActionController::ImplicitRender#default_render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/implicit_render.rb:37`) ← `ActionController::BasicImplicitRender#send_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/basic_implicit_render.rb:7`) ← `AbstractController::Base#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/base.rb:220`) ← `ActionController::Rendering#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:197`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`) ← `ActionController::Rescue#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rescue.rb:35`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59`) ← `ActionController::ParamsWrapper#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/params_wrapper.rb:257`) ← `AbstractController::Base#process` (`gem:actionpack-8.1.3.1:lib/abstract_controller/base.rb:145`) ← `ActionView::Rendering#process` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:38`) ← `ActionController::Metal#dispatch` (`gem:actionpack-8.1.3.1:lib/action_controller/metal.rb:249`) ← `ActionController::Metal.dispatch` (331) ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:64`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` (46) ← `ActionDispatch::Journey::Router#serve` (`gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:30`) ← `ActionDispatch::Journey::Router#recognize` (43) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::Journey::Router#recognize` (`gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:43`) ← `ActionDispatch::Journey::Router#serve` (30) ← `ActionDispatch::Routing::RouteSet#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:903`) ← `Rack::TempfileReaper#call` (`gem:rack-3.2.9:lib/rack/tempfile_reaper.rb:16`) ← `Rack::ETag#call` (`gem:rack-3.2.9:lib/rack/etag.rb:28`) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.3.1:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.3.1:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/executor.rb:13`)                                                                                                                                                                                                                                                                                                                           |
| 0.7% |       7 | `Module#extend_object` ← `Kernel#extend` ← `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`) ← `Array#each` (`<internal:array>:219`) ← `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`) ← `Hash#each` ← `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`) ← `Nokogiri::XML::DocumentFragment.native_new` ← `Nokogiri::XML::DocumentFragment.new` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:42`) ← `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:171`) ← `Loofah.html5_fragment` (`gem:loofah-2.25.3:lib/loofah.rb:102`) ← `Rails::HTML::Concern::Parser::HTML5#parse_fragment` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:55`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.3.1:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`) ← `Array#each` (`<internal:array>:219`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`) ← `Kernel#public_send` ← `ActionView::Base#_run` (`gem:actionview-8.1.3.1:lib/action_view/base.rb:264`) ← `ActionView::Template#render` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:271`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::Template#instrument_render_template` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:588`) ← `ActionView::Template#render` (271) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:58`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:58`) ← `ActionView::TemplateRenderer#render_with_layout` (71) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_with_layout` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:71`) ← `ActionView::TemplateRenderer#render_template` (58) ← `ActionView::TemplateRenderer#render` (5) ← `ActionView::Renderer#render_template_to_object` (`gem:actionview-8.1.3.1:lib/action_view/renderer/renderer.rb:57`) ← `ActionView::Renderer#render_to_object` (27) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:127`) ← `ActionView::Base#in_rendering_context` (`gem:actionview-8.1.3.1:lib/action_view/base.rb:295`) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:127`) ← `ActionController::Streaming#_render_template` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/streaming.rb:172`) ← `ActionView::Rendering#render_to_body` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:119`) ← `ActionController::Rendering#render_to_body` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:191`) ← `ActionController::Renderers#render_to_body` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/renderers.rb:154`) ← `AbstractController::Rendering#render` (`gem:actionpack-8.1.3.1:lib/abstract_controller/rendering.rb:26`) ← `ActionController::Rendering#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:171`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:28`) ← `ActiveSupport::Benchmark.realtime` (`gem:activesupport-8.1.3.1:lib/active_support/benchmark.rb:15`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:28`) ← `ActionController::Instrumentation#cleanup_view_runtime` (99) ← `ActionController::Instrumentation#render` (28) ← `ActionController::ImplicitRender#default_render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/implicit_render.rb:37`) ← `ActionController::BasicImplicitRender#send_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/basic_implicit_render.rb:7`) ← `AbstractController::Base#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/base.rb:220`) ← `ActionController::Rendering#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:197`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`) ← `ActionController::Rescue#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rescue.rb:35`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59`) ← `ActionController::ParamsWrapper#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/params_wrapper.rb:257`) ← `AbstractController::Base#process` (`gem:actionpack-8.1.3.1:lib/abstract_controller/base.rb:145`) ← `ActionView::Rendering#process` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:38`) ← `ActionController::Metal#dispatch` (`gem:actionpack-8.1.3.1:lib/action_controller/metal.rb:249`) ← `ActionController::Metal.dispatch` (331) ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:64`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` (46) ← `ActionDispatch::Journey::Router#serve` (`gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:30`) ← `ActionDispatch::Journey::Router#recognize` (43) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::Journey::Router#recognize` (`gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:43`) ← `ActionDispatch::Journey::Router#serve` (30) ← `ActionDispatch::Routing::RouteSet#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:903`) ← `Rack::TempfileReaper#call` (`gem:rack-3.2.9:lib/rack/tempfile_reaper.rb:16`) ← `Rack::ETag#call` (`gem:rack-3.2.9:lib/rack/etag.rb:28`) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.3.1:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.3.1:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/executor.rb:13`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |

# Allocation sample profile

Collected 984 samples in a 2.01s recording.

| Category         |     % | Allocation samples |
| ---------------- | ----: | -----------------: |
| Native           | 53.6% |                527 |
| Third-party      | 42.5% |                418 |
| Ours             |  3.9% |                 38 |
| Standard library |  0.1% |                  1 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
└── … 980 samples (99.6%) ActionDispatch::Cookies#call at gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:706
    └── … 973 samples (98.9%) ActionDispatch::Routing::RouteSet::Dispatcher#serve at gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:46
        └── … 968 samples (98.4%) AbstractController::Base#process_action at gem:actionpack-8.1.3.1:lib/abstract_controller/base.rb:220
            └── … 965 samples (98.1%) ActionView::TemplateRenderer#render_template at gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:58
                ├── … 954 samples (97.0%) Kernel#public_send
                │   ├── 741 samples (75.3%, self 3.9%) #<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128 at app/views/statuses/index.html.erb
                │   │   ├── … 613 samples (62.3%) ActionView::Helpers::SanitizeHelper#sanitize at gem:actionview-8.1.3.1:lib/action_view/helpers/sanitize_helper.rb:117
                │   │   │   ├── 605 samples (61.5%) Rails::HTML::Concern::ComposedSanitize#sanitize at gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:39
                │   │   │   │   ├── 347 samples (35.3%, self 0.5%) Rails::HTML::Concern::Scrubber::SafeList#scrub at 160
                │   │   │   │   │   ├── 326 samples (33.1%, self 1.1%) Loofah::ScrubBehavior::Node#scrub! at gem:loofah-2.25.3:lib/loofah/concerns.rb:32
                │   │   │   │   │   │   ├── … 269 samples (27.3%) Loofah::Scrubber#traverse at gem:loofah-2.25.3:lib/loofah/scrubber.rb:80
                │   │   │   │   │   │   │   └── 269 samples (27.3%, self 1.6%) Loofah::Scrubber#traverse_conditionally_bottom_up at 131
                │   │   │   │   │   │   │       ├── … 196 samples (19.9%) Rails::HTML::PermitScrubber#scrub at gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:66
                │   │   │   │   │   │   │       │   ├── 167 samples (17.0%, self 1.5%) Rails::HTML::PermitScrubber#scrub_attributes at 112
                │   │   │   │   │   │   │       │   │   ├── … 97 samples (9.9%) Rails::HTML::PermitScrubber#scrub_attribute at gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:162
                │   │   │   │   │   │   │       │   │   │   ├── 48 samples (4.9%, self 1.3%) Loofah::HTML5::Scrub.force_correct_attribute_escaping! at gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:299
                │   │   │   │   │   │   │       │   │   │   │   ├── … 12 samples (1.2%, self 3.4% globally) Nokogiri::XML::Node#node_name
                │   │   │   │   │   │   │       │   │   │   │   └── 23 samples (2.3%) 3 more callees, led by (1.1%) Nokogiri::XML::Node#content
                │   │   │   │   │   │   │       │   │   │   └── 49 samples (5.0%) 2 more callees, led by (3.8%) Loofah::HTML5::Scrub.scrub_attribute_value at gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:110
                │   │   │   │   │   │   │       │   │   └── 55 samples (5.6%) 3 more callees, led by (3.4%) Nokogiri::XML::Node#attribute_nodes
                │   │   │   │   │   │   │       │   └── 27 samples (2.7%) 3 more callees, led by (1.0%) Loofah::HTML5::Scrub.cdata_needs_escaping? at gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:320
                │   │   │   │   │   │   │       ├── … 33 samples (3.4%) Nokogiri::XML::Node#children …
                │   │   │   │   │   │   │       └── … 24 samples (2.4%, self 3.3% globally) Nokogiri::XML::NodeSet#each at gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233
                │   │   │   │   │   │   ├── 31 samples (3.2%, self 0.7%, self 2.1% globally) Nokogiri::XML::Node#children
                │   │   │   │   │   │   │   └── 24 samples (2.4%, self 0.5%, self 2.2% globally) Nokogiri::XML::Document#decorate at gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410
                │   │   │   │   │   │   │       └── … 19 samples (1.9%) Kernel#extend
                │   │   │   │   │   │   │           └── 19 samples (1.9%, self 7.3% globally) Module#extend_object
                │   │   │   │   │   │   └── 15 samples (1.5%, self 1.1%) Loofah::ScrubBehavior::NodeSet#scrub! at 52
                │   │   │   │   │   └── 16 samples (1.6%) 3 more callees, led by (0.8%) Class#new
                │   │   │   │   └── 258 samples (26.2%) 2 more callees, led by (16.2%) Rails::HTML::Concern::Serializer::UTF8Encode#serialize at 191
                │   │   │   └── 8 samples (0.8%) String#html_safe at gem:activesupport-8.1.3.1:lib/active_support/core_ext/string/output_safety.rb:241 …
                │   │   ├── … 41 samples (4.2%) #define_url_helper at gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:334
                │   │   │   └── 41 samples (4.2%) ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#call at 212
                │   │   │       ├── … 26 samples (2.6%, self 0.5%) ActionDispatch::Journey::Format#evaluate at gem:actionpack-8.1.3.1:lib/action_dispatch/journey/visitors.rb:39
                │   │   │       │   ├── … 12 samples (1.2%, self 2.9% globally) String#gsub
                │   │   │       │   └── 4 samples (0.4%, self 2.8% globally) Kernel#dup
                │   │   │       └── 13 samples (1.3%) 3 more callees, led by (0.7%) block in <class:RouteSet> at 349
                │   │   └── 49 samples (5.0%) 2 more callees, led by (2.8%) ActionView::Helpers::UrlHelper#link_to at gem:actionview-8.1.3.1:lib/action_view/helpers/url_helper.rb:198
                │   └── … 213 samples (21.6%) ActiveSupport::NumberHelper#number_to_delimited at gem:activesupport-8.1.3.1:lib/active_support/number_helper.rb:264 …
                └── 11 samples (1.1%) 2 more callees, led by (1.0%) ActionView::TemplateRenderer#render_with_layout at 71
```

## Hottest functions

### Self allocation samples

Functions with the most samples collected within the function body, excluding callees.

|    % | Allocation samples | Function                                                                                   | Location                                                                            |
| ---: | -----------------: | ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------- |
| 7.3% |                 72 | `Module#extend_object`                                                                     | `<unknown>`                                                                         |
| 3.9% |                 38 | `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` | `app/views/statuses/index.html.erb`                                                 |
| 3.4% |                 33 | `Nokogiri::XML::Node#node_name`                                                            | `<unknown>`                                                                         |
| 3.3% |                 32 | `Nokogiri::XML::NodeSet#each`                                                              | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`            |
| 2.9% |                 29 | `String#gsub`                                                                              | `<unknown>`                                                                         |
| 2.8% |                 28 | `Kernel#dup`                                                                               | `<unknown>`                                                                         |
| 2.8% |                 28 | `Class#new`                                                                                | `<unknown>`                                                                         |
| 2.8% |                 28 | `String.new`                                                                               | `<unknown>`                                                                         |
| 2.8% |                 28 | `String#split`                                                                             | `<unknown>`                                                                         |
| 2.2% |                 22 | `Nokogiri::XML::Document#decorate`                                                         | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`            |
| 2.2% |                 22 | `Enumerable#detect`                                                                        | `<unknown>`                                                                         |
| 2.1% |                 21 | `Nokogiri::XML::Node#children`                                                             | `<unknown>`                                                                         |
| 2.1% |                 21 | `String#encode`                                                                            | `<unknown>`                                                                         |
| 1.9% |                 19 | `Enumerable#inject`                                                                        | `<unknown>`                                                                         |
| 1.9% |                 19 | `I18n::Backend::Fallbacks#translate`                                                       | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`                                  |
| 1.9% |                 19 | `Nokogiri::HTML5::Node#write_to`                                                           | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:39`               |
| 1.9% |                 19 | `String#gsub!`                                                                             | `<unknown>`                                                                         |
| 1.8% |                 18 | `Hash#merge`                                                                               | `<unknown>`                                                                         |
| 1.7% |                 17 | `Nokogiri::HTML5::DocumentFragment#initialize`                                             | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/document_fragment.rb:146` |
| 1.6% |                 16 | `Loofah::Scrubber#traverse_conditionally_bottom_up`                                        | `gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`                                      |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|    % | Allocation samples | Function                              | Location    |
| ---: | -----------------: | ------------------------------------- | ----------- |
| 7.3% |                 72 | `Module#extend_object`                | `<unknown>` |
| 3.4% |                 33 | `Nokogiri::XML::Node#node_name`       | `<unknown>` |
| 2.9% |                 29 | `String#gsub`                         | `<unknown>` |
| 2.8% |                 28 | `Kernel#dup`                          | `<unknown>` |
| 2.8% |                 28 | `Class#new`                           | `<unknown>` |
| 2.8% |                 28 | `String.new`                          | `<unknown>` |
| 2.8% |                 28 | `String#split`                        | `<unknown>` |
| 2.2% |                 22 | `Enumerable#detect`                   | `<unknown>` |
| 2.1% |                 21 | `Nokogiri::XML::Node#children`        | `<unknown>` |
| 2.1% |                 21 | `String#encode`                       | `<unknown>` |
| 1.9% |                 19 | `Enumerable#inject`                   | `<unknown>` |
| 1.9% |                 19 | `String#gsub!`                        | `<unknown>` |
| 1.8% |                 18 | `Hash#merge`                          | `<unknown>` |
| 1.6% |                 16 | `Nokogiri::XML::Node#attribute_nodes` | `<unknown>` |
| 1.3% |                 13 | `Nokogiri::XML::Node#content`         | `<unknown>` |
| 1.2% |                 12 | `Nokogiri::HTML4::Document.new`       | `<unknown>` |
| 1.2% |                 12 | `Enumerable#map`                      | `<unknown>` |
| 1.0% |                 10 | `Hash#transform_keys`                 | `<unknown>` |
| 0.9% |                  9 | `Nokogiri::Gumbo.fragment`            | `<unknown>` |
| 0.9% |                  9 | `Kernel#lambda`                       | `<unknown>` |

##### Third-party

|    % | Allocation samples | Function                                                           | Location                                                                                         |
| ---: | -----------------: | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| 3.3% |                 32 | `Nokogiri::XML::NodeSet#each`                                      | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`                         |
| 2.2% |                 22 | `Nokogiri::XML::Document#decorate`                                 | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`                         |
| 1.9% |                 19 | `I18n::Backend::Fallbacks#translate`                               | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`                                               |
| 1.9% |                 19 | `Nokogiri::HTML5::Node#write_to`                                   | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:39`                            |
| 1.7% |                 17 | `Nokogiri::HTML5::DocumentFragment#initialize`                     | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/document_fragment.rb:146`              |
| 1.6% |                 16 | `Loofah::Scrubber#traverse_conditionally_bottom_up`                | `gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`                                                   |
| 1.5% |                 15 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` | `gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_converter.rb:155`             |
| 1.5% |                 15 | `Rails::HTML::PermitScrubber#scrub_attributes`                     | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112`                                 |
| 1.5% |                 15 | `Nokogiri::XML::NodeSet#to_html`                                   | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343`                         |
| 1.3% |                 13 | `I18n::Backend::Fallbacks#extract_non_symbol_default!`             | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:97`                                               |
| 1.3% |                 13 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!`           | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:299`                                                |
| 1.1% |                 11 | `Loofah::ScrubBehavior::Node#scrub!`                               | `gem:loofah-2.25.3:lib/loofah/concerns.rb:32`                                                    |
| 1.1% |                 11 | `Loofah::ScrubBehavior::NodeSet#scrub!`                            | `gem:loofah-2.25.3:lib/loofah/concerns.rb:52`                                                    |
| 1.1% |                 11 | `Nokogiri::XML::Document#decorators`                               | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:369`                         |
| 1.0% |                 10 | `Loofah::HTML5::Scrub.prefixed_attribute_name`                     | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:99`                                                 |
| 0.9% |                  9 | `Nokogiri::XML::DocumentFragment.new`                              | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:42`                 |
| 0.9% |                  9 | `Nokogiri::XML::DocumentFragment#to_html`                          | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:138`                |
| 0.9% |                  9 | `Rails::HTML::Sanitizer#properly_encode`                           | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:32`                                  |
| 0.9% |                  9 | `Nokogiri::XML::Node#serialize`                                    | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:1417`                            |
| 0.8% |                  8 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`    | `gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_to_delimited_converter.rb:17` |

##### Ours

|    % | Allocation samples | Function                                                                                   | Location                            |
| ---: | -----------------: | ------------------------------------------------------------------------------------------ | ----------------------------------- |
| 3.9% |                 38 | `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` | `app/views/statuses/index.html.erb` |

#### Lines

Lines with the largest contribution to each function's self samples.

##### `I18n::Backend::Fallbacks#translate` (`gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`)

|    % | Allocation samples | Location                                           |
| ---: | -----------------: | -------------------------------------------------- |
| 5.3% |                  1 | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:60` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `Module#extend_object` (`<unknown>`)

|      % | Allocation samples | Caller          | Location    |
| -----: | -----------------: | --------------- | ----------- |
| 100.0% |                 72 | `Kernel#extend` | `<unknown>` |

##### `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`)

|      % | Allocation samples | Caller       | Location               |
| -----: | -----------------: | ------------ | ---------------------- |
| 100.0% |                 38 | `Array#each` | `<internal:array>:219` |

##### `Nokogiri::XML::Node#node_name` (`<unknown>`)

|     % | Allocation samples | Caller                                                   | Location                                                         |
| ----: | -----------------: | -------------------------------------------------------- | ---------------------------------------------------------------- |
| 36.4% |                 12 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:299`                |
| 27.3% |                  9 | `Rails::HTML::PermitScrubber#scrub_attributes`           | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112` |
| 18.2% |                  6 | `Rails::HTML::PermitScrubber#allowed_node?`              | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:83`  |
|  6.1% |                  2 | `Loofah::HTML5::Scrub.prefixed_attribute_name`           | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:99`                 |
|  6.1% |                  2 | `Loofah::HTML5::Scrub.scrub_attribute_value`             | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:110`                |

##### `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`)

|     % | Allocation samples | Caller                                              | Location                                       |
| ----: | -----------------: | --------------------------------------------------- | ---------------------------------------------- |
| 56.3% |                 18 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `gem:loofah-2.25.3:lib/loofah/scrubber.rb:131` |
| 31.3% |                 10 | `Integer#upto`                                      | `<unknown>`                                    |
| 12.5% |                  4 | `Loofah::ScrubBehavior::NodeSet#scrub!`             | `gem:loofah-2.25.3:lib/loofah/concerns.rb:52`  |

##### `String#gsub` (`<unknown>`)

|     % | Allocation samples | Caller                                                      | Location                                                                |
| ----: | -----------------: | ----------------------------------------------------------- | ----------------------------------------------------------------------- |
| 41.4% |                 12 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape` | `gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router/utils.rb:72` |
| 31.0% |                  9 | `Loofah::HTML5::Scrub.decode_numeric_character_references`  | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:265`                       |
| 27.6% |                  8 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!`    | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:299`                       |

##### `Kernel#dup` (`<unknown>`)

|     % | Allocation samples | Caller                                                                | Location                                                                             |
| ----: | -----------------: | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| 25.0% |                  7 | `ActiveSupport::NumberHelper::NumberConverter#default_format_options` | `gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_converter.rb:149` |
| 21.4% |                  6 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options`    | `gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_converter.rb:155` |
| 14.3% |                  4 | `Rails::HTML::PermitScrubber#attributes=`                             | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:62`                      |
| 14.3% |                  4 | `ActionDispatch::Journey::Format#evaluate`                            | `gem:actionpack-8.1.3.1:lib/action_dispatch/journey/visitors.rb:39`                  |
| 14.3% |                  4 | `Rails::HTML::PermitScrubber#tags=`                                   | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:58`                      |

##### `Class#new` (`<unknown>`)

|     % | Allocation samples | Caller                                                 | Location                                                                             |
| ----: | -----------------: | ------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| 32.1% |                  9 | `Nokogiri::HTML5::Node#write_to`                       | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:39`                |
| 32.1% |                  9 | `ActiveSupport::NumberHelper::NumberConverter.convert` | `gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_converter.rb:120` |
| 21.4% |                  6 | `Rails::HTML::Concern::Scrubber::SafeList#scrub`       | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160`                     |
|  7.1% |                  2 | `Hash#extract!`                                        | `gem:activesupport-8.1.3.1:lib/active_support/core_ext/hash/slice.rb:24`             |
|  3.6% |                  1 | `Rack::Session::Abstract::Persisted#commit_session`    | `gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:381`                         |

##### `String.new` (`<unknown>`)

|     % | Allocation samples | Caller                          | Location                                                                            |
| ----: | -----------------: | ------------------------------- | ----------------------------------------------------------------------------------- |
| 71.4% |                 20 | `String#html_safe`              | `gem:activesupport-8.1.3.1:lib/active_support/core_ext/string/output_safety.rb:241` |
| 28.6% |                  8 | `Nokogiri::XML::Node#serialize` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:1417`               |

##### `String#split` (`<unknown>`)

|     % | Allocation samples | Caller                                                          | Location                                                                                         |
| ----: | -----------------: | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 50.0% |                 14 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_to_delimited_converter.rb:17` |
| 50.0% |                 14 | `Loofah::HTML5::Scrub.allowed_uri?`                             | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:230`                                                |

##### `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`)

|      % | Allocation samples | Caller      | Location    |
| -----: | -----------------: | ----------- | ----------- |
| 100.0% |                 22 | `Hash#each` | `<unknown>` |

##### `Enumerable#detect` (`<unknown>`)

|     % | Allocation samples | Caller                                                 | Location                                           |
| ----: | -----------------: | ------------------------------------------------------ | -------------------------------------------------- |
| 68.2% |                 15 | `I18n::Backend::Fallbacks#extract_non_symbol_default!` | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:97` |
| 31.8% |                  7 | `Array#each`                                           | `<internal:array>:219`                             |

##### `Nokogiri::XML::Node#children` (`<unknown>`)

|     % | Allocation samples | Caller                                              | Location                                                                          |
| ----: | -----------------: | --------------------------------------------------- | --------------------------------------------------------------------------------- |
| 57.1% |                 12 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`                                    |
| 33.3% |                  7 | `Loofah::ScrubBehavior::Node#scrub!`                | `gem:loofah-2.25.3:lib/loofah/concerns.rb:32`                                     |
|  9.5% |                  2 | `Nokogiri::XML::DocumentFragment#to_html`           | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:138` |

##### `String#encode` (`<unknown>`)

|     % | Allocation samples | Caller                              | Location                                                              |
| ----: | -----------------: | ----------------------------------- | --------------------------------------------------------------------- |
| 90.5% |                 19 | `Nokogiri::HTML5::Node#write_to`    | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:39` |
|  9.5% |                  2 | `Loofah::HTML5::Scrub.allowed_uri?` | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:230`                     |

##### `Enumerable#inject` (`<unknown>`)

|      % | Allocation samples | Caller                                         | Location                                        |
| -----: | -----------------: | ---------------------------------------------- | ----------------------------------------------- |
| 100.0% |                 19 | `I18n::Backend::Simple::Implementation#lookup` | `gem:i18n-1.15.2:lib/i18n/backend/simple.rb:93` |

##### `I18n::Backend::Fallbacks#translate` (`gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`)

|      % | Allocation samples | Caller         | Location    |
| -----: | -----------------: | -------------- | ----------- |
| 100.0% |                 19 | `Kernel#catch` | `<unknown>` |

##### `Nokogiri::HTML5::Node#write_to` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:39`)

|      % | Allocation samples | Caller                          | Location                                                              |
| -----: | -----------------: | ------------------------------- | --------------------------------------------------------------------- |
| 100.0% |                 19 | `Nokogiri::XML::Node#serialize` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:1417` |

##### `String#gsub!` (`<unknown>`)

|     % | Allocation samples | Caller                                                          | Location                                                                                         |
| ----: | -----------------: | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 52.6% |                 10 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_to_delimited_converter.rb:17` |
| 31.6% |                  6 | `Loofah::HTML5::Scrub.allowed_uri?`                             | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:230`                                                |
| 15.8% |                  3 | `URI._encode_uri_component`                                     | `gem:uri-1.1.3:lib/uri/common.rb:447`                                                            |

##### `Hash#merge` (`<unknown>`)

|     % | Allocation samples | Caller                                                                                        | Location                                                                             |
| ----: | -----------------: | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| 50.0% |                  9 | `I18n::Backend::Fallbacks#translate`                                                          | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`                                   |
| 33.3% |                  6 | `ActiveSupport::NumberHelper::NumberConverter#options`                                        | `gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_converter.rb:141` |
| 16.7% |                  3 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#call` | `gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:212`                |

##### `Nokogiri::HTML5::DocumentFragment#initialize` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/document_fragment.rb:146`)

|      % | Allocation samples | Caller                                | Location                                                                         |
| -----: | -----------------: | ------------------------------------- | -------------------------------------------------------------------------------- |
| 100.0% |                 17 | `Nokogiri::XML::DocumentFragment.new` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:42` |

##### `Loofah::Scrubber#traverse_conditionally_bottom_up` (`gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`)

|     % | Allocation samples | Caller                                              | Location                                       |
| ----: | -----------------: | --------------------------------------------------- | ---------------------------------------------- |
| 56.3% |                  9 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `gem:loofah-2.25.3:lib/loofah/scrubber.rb:131` |
| 43.8% |                  7 | `Loofah::Scrubber#traverse`                         | `gem:loofah-2.25.3:lib/loofah/scrubber.rb:80`  |

##### `Nokogiri::XML::Node#attribute_nodes` (`<unknown>`)

|     % | Allocation samples | Caller                                                   | Location                                                             |
| ----: | -----------------: | -------------------------------------------------------- | -------------------------------------------------------------------- |
| 68.8% |                 11 | `Rails::HTML::PermitScrubber#scrub_attributes`           | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112`     |
| 25.0% |                  4 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:299`                    |
|  6.3% |                  1 | `Nokogiri::XML::Node#attributes`                         | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:737` |

##### `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_converter.rb:155`)

|      % | Allocation samples | Caller                                                        | Location                                                                             |
| -----: | -----------------: | ------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| 100.0% |                 15 | `ActiveSupport::NumberHelper::NumberConverter#format_options` | `gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_converter.rb:145` |

##### `Rails::HTML::PermitScrubber#scrub_attributes` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112`)

|     % | Allocation samples | Caller                              | Location                                                        |
| ----: | -----------------: | ----------------------------------- | --------------------------------------------------------------- |
| 86.7% |                 13 | `Array#each`                        | `<internal:array>:219`                                          |
| 13.3% |                  2 | `Rails::HTML::PermitScrubber#scrub` | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:66` |

##### `Nokogiri::XML::NodeSet#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343`)

|     % | Allocation samples | Caller                                    | Location                                                                          |
| ----: | -----------------: | ----------------------------------------- | --------------------------------------------------------------------------------- |
| 66.7% |                 10 | `Nokogiri::XML::DocumentFragment#to_html` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:138` |
| 33.3% |                  5 | `Enumerable#map`                          | `<unknown>`                                                                       |

##### `Nokogiri::XML::Node#content` (`<unknown>`)

|     % | Allocation samples | Caller                                                   | Location                                          |
| ----: | -----------------: | -------------------------------------------------------- | ------------------------------------------------- |
| 84.6% |                 11 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:299` |
| 15.4% |                  2 | `Loofah::HTML5::Scrub.scrub_uri_attribute`               | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:285` |

##### `I18n::Backend::Fallbacks#extract_non_symbol_default!` (`gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:97`)

|      % | Allocation samples | Caller                               | Location                                           |
| -----: | -----------------: | ------------------------------------ | -------------------------------------------------- |
| 100.0% |                 13 | `I18n::Backend::Fallbacks#translate` | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49` |

##### `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` (`gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:299`)

|      % | Allocation samples | Caller       | Location               |
| -----: | -----------------: | ------------ | ---------------------- |
| 100.0% |                 13 | `Array#each` | `<internal:array>:219` |

##### `Nokogiri::HTML4::Document.new` (`<unknown>`)

|      % | Allocation samples | Caller                                             | Location                                       |
| -----: | -----------------: | -------------------------------------------------- | ---------------------------------------------- |
| 100.0% |                 12 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse` | `gem:loofah-2.25.3:lib/loofah/concerns.rb:171` |

##### `Enumerable#map` (`<unknown>`)

|      % | Allocation samples | Caller                           | Location                                                                 |
| -----: | -----------------: | -------------------------------- | ------------------------------------------------------------------------ |
| 100.0% |                 12 | `Nokogiri::XML::NodeSet#to_html` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343` |

##### `Loofah::ScrubBehavior::Node#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:32`)

|      % | Allocation samples | Caller                                           | Location                                                         |
| -----: | -----------------: | ------------------------------------------------ | ---------------------------------------------------------------- |
| 100.0% |                 11 | `Rails::HTML::Concern::Scrubber::SafeList#scrub` | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160` |

##### `Loofah::ScrubBehavior::NodeSet#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:52`)

|     % | Allocation samples | Caller                               | Location                                                                 |
| ----: | -----------------: | ------------------------------------ | ------------------------------------------------------------------------ |
| 54.5% |                  6 | `Nokogiri::XML::NodeSet#each`        | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233` |
| 45.5% |                  5 | `Loofah::ScrubBehavior::Node#scrub!` | `gem:loofah-2.25.3:lib/loofah/concerns.rb:32`                            |

##### `Nokogiri::XML::Document#decorators` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:369`)

|      % | Allocation samples | Caller                                 | Location                                       |
| -----: | -----------------: | -------------------------------------- | ---------------------------------------------- |
| 100.0% |                 11 | `Loofah::DocumentDecorator#initialize` | `gem:loofah-2.25.3:lib/loofah/concerns.rb:126` |

##### `Hash#transform_keys` (`<unknown>`)

|      % | Allocation samples | Caller                | Location                                                                |
| -----: | -----------------: | --------------------- | ----------------------------------------------------------------------- |
| 100.0% |                 10 | `Hash#symbolize_keys` | `gem:activesupport-8.1.3.1:lib/active_support/core_ext/hash/keys.rb:27` |

##### `Loofah::HTML5::Scrub.prefixed_attribute_name` (`gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:99`)

|      % | Allocation samples | Caller                                        | Location                                                         |
| -----: | -----------------: | --------------------------------------------- | ---------------------------------------------------------------- |
| 100.0% |                 10 | `Rails::HTML::PermitScrubber#scrub_attribute` | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:162` |

##### `Nokogiri::Gumbo.fragment` (`<unknown>`)

|      % | Allocation samples | Caller                                         | Location                                                                            |
| -----: | -----------------: | ---------------------------------------------- | ----------------------------------------------------------------------------------- |
| 100.0% |                  9 | `Nokogiri::HTML5::DocumentFragment#initialize` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/document_fragment.rb:146` |

##### `Kernel#lambda` (`<unknown>`)

|      % | Allocation samples | Caller                           | Location                                                              |
| -----: | -----------------: | -------------------------------- | --------------------------------------------------------------------- |
| 100.0% |                  9 | `Nokogiri::HTML5::Node#write_to` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:39` |

##### `Nokogiri::XML::DocumentFragment.new` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:42`)

|      % | Allocation samples | Caller                                             | Location                                       |
| -----: | -----------------: | -------------------------------------------------- | ---------------------------------------------- |
| 100.0% |                  9 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse` | `gem:loofah-2.25.3:lib/loofah/concerns.rb:171` |

##### `Nokogiri::XML::DocumentFragment#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:138`)

|      % | Allocation samples | Caller                                   | Location                                                        |
| -----: | -----------------: | ---------------------------------------- | --------------------------------------------------------------- |
| 100.0% |                  9 | `Rails::HTML::Sanitizer#properly_encode` | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:32` |

##### `Rails::HTML::Sanitizer#properly_encode` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:32`)

|      % | Allocation samples | Caller                                                   | Location                                                         |
| -----: | -----------------: | -------------------------------------------------------- | ---------------------------------------------------------------- |
| 100.0% |                  9 | `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:191` |

##### `Nokogiri::XML::Node#serialize` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:1417`)

|      % | Allocation samples | Caller                          | Location                                                              |
| -----: | -----------------: | ------------------------------- | --------------------------------------------------------------------- |
| 100.0% |                  9 | `Nokogiri::XML::Node#to_format` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:1676` |

##### `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (`gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_to_delimited_converter.rb:17`)

|      % | Allocation samples | Caller                                                            | Location                                                                                         |
| -----: | -----------------: | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |                  8 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` | `gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_to_delimited_converter.rb:12` |

### Total allocation samples

Functions with the most samples collected within the function and its callees.

|      % | Allocation samples | Function                                 | Location                                                                       |
| -----: | -----------------: | ---------------------------------------- | ------------------------------------------------------------------------------ |
| 100.0% |                984 | `<top (required)>`                       | `profile.rb`                                                                   |
| 100.0% |                984 | `Kernel#load`                            | `<unknown>`                                                                    |
| 100.0% |                984 | `block in <main>`                        | `-e:5`                                                                         |
| 100.0% |                984 | `Vernier.profile`                        | `gem:vernier-1.12.0:lib/vernier.rb:24`                                         |
| 100.0% |                984 | `<main>`                                 | `-e`                                                                           |
|  99.9% |                983 | `Rails::Engine#call`                     | `gem:railties-8.1.3.1:lib/rails/engine.rb:532`                                 |
|  99.8% |                982 | `ActionDispatch::Static#call`            | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/static.rb:26`           |
|  99.8% |                982 | `Rack::Sendfile#call`                    | `gem:rack-3.2.9:lib/rack/sendfile.rb:130`                                      |
|  99.8% |                982 | `ActionDispatch::SSL#call`               | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/ssl.rb:88`              |
|  99.8% |                982 | `ActionDispatch::AssumeSSL#call`         | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/assume_ssl.rb:18`       |
|  99.7% |                981 | `ActiveSupport::Callbacks#run_callbacks` | `gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`                 |
|  99.7% |                981 | `ActionDispatch::Executor#call`          | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/executor.rb:13`         |
|  99.6% |                980 | `ActionDispatch::Cookies#call`           | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:706`         |
|  99.6% |                980 | `ActionDispatch::Callbacks#call`         | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`        |
|  99.6% |                980 | `ActionDispatch::DebugExceptions#call`   | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/debug_exceptions.rb:30` |
|  99.6% |                980 | `ActionDispatch::ShowExceptions#call`    | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/show_exceptions.rb:31`  |
|  99.6% |                980 | `Rails::Rack::Logger#call_app`           | `gem:railties-8.1.3.1:lib/rails/rack/logger.rb:33`                             |
|  99.6% |                980 | `Rails::Rack::Logger#call`               | `gem:railties-8.1.3.1:lib/rails/rack/logger.rb:20`                             |
|  99.6% |                980 | `Rails::Rack::SilenceRequest#call`       | `gem:railties-8.1.3.1:lib/rails/rack/silence_request.rb:27`                    |
|  99.6% |                980 | `ActionDispatch::RemoteIp#call`          | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/remote_ip.rb:95`        |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|      % | Allocation samples | Function                                     | Location    |
| -----: | -----------------: | -------------------------------------------- | ----------- |
| 100.0% |                984 | `Kernel#load`                                | `<unknown>` |
|  97.6% |                960 | `Kernel#public_send`                         | `<unknown>` |
|  37.8% |                372 | `Integer#upto`                               | `<unknown>` |
|  11.6% |                114 | `Kernel#catch`                               | `<unknown>` |
|  11.1% |                109 | `Enumerable#map`                             | `<unknown>` |
|  10.1% |                 99 | `Hash#each`                                  | `<unknown>` |
|   7.3% |                 72 | `Nokogiri::XML::Node#children`               | `<unknown>` |
|   7.3% |                 72 | `Module#extend_object`                       | `<unknown>` |
|   7.3% |                 72 | `Kernel#extend`                              | `<unknown>` |
|   4.0% |                 39 | `Class#new`                                  | `<unknown>` |
|   3.9% |                 38 | `Nokogiri::XML::Node#attribute_nodes`        | `<unknown>` |
|   3.7% |                 36 | `String.new`                                 | `<unknown>` |
|   3.4% |                 33 | `Nokogiri::XML::Node#node_name`              | `<unknown>` |
|   3.3% |                 32 | `Nokogiri::HTML4::Document.new`              | `<unknown>` |
|   3.2% |                 31 | `String#gsub`                                | `<unknown>` |
|   2.8% |                 28 | `Kernel#dup`                                 | `<unknown>` |
|   2.8% |                 28 | `String#split`                               | `<unknown>` |
|   2.2% |                 22 | `Enumerable#detect`                          | `<unknown>` |
|   2.1% |                 21 | `Nokogiri::XML::DocumentFragment.native_new` | `<unknown>` |
|   2.1% |                 21 | `String#encode`                              | `<unknown>` |

##### Third-party

|      % | Allocation samples | Function                                     | Location                                                                       |
| -----: | -----------------: | -------------------------------------------- | ------------------------------------------------------------------------------ |
| 100.0% |                984 | `Vernier.profile`                            | `gem:vernier-1.12.0:lib/vernier.rb:24`                                         |
|  99.9% |                983 | `Rails::Engine#call`                         | `gem:railties-8.1.3.1:lib/rails/engine.rb:532`                                 |
|  99.8% |                982 | `ActionDispatch::Static#call`                | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/static.rb:26`           |
|  99.8% |                982 | `Rack::Sendfile#call`                        | `gem:rack-3.2.9:lib/rack/sendfile.rb:130`                                      |
|  99.8% |                982 | `ActionDispatch::SSL#call`                   | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/ssl.rb:88`              |
|  99.8% |                982 | `ActionDispatch::AssumeSSL#call`             | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/assume_ssl.rb:18`       |
|  99.7% |                981 | `ActiveSupport::Callbacks#run_callbacks`     | `gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`                 |
|  99.7% |                981 | `ActionDispatch::Executor#call`              | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/executor.rb:13`         |
|  99.6% |                980 | `ActionDispatch::Cookies#call`               | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:706`         |
|  99.6% |                980 | `ActionDispatch::Callbacks#call`             | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`        |
|  99.6% |                980 | `ActionDispatch::DebugExceptions#call`       | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/debug_exceptions.rb:30` |
|  99.6% |                980 | `ActionDispatch::ShowExceptions#call`        | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/show_exceptions.rb:31`  |
|  99.6% |                980 | `Rails::Rack::Logger#call_app`               | `gem:railties-8.1.3.1:lib/rails/rack/logger.rb:33`                             |
|  99.6% |                980 | `Rails::Rack::Logger#call`                   | `gem:railties-8.1.3.1:lib/rails/rack/logger.rb:20`                             |
|  99.6% |                980 | `Rails::Rack::SilenceRequest#call`           | `gem:railties-8.1.3.1:lib/rails/rack/silence_request.rb:27`                    |
|  99.6% |                980 | `ActionDispatch::RemoteIp#call`              | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/remote_ip.rb:95`        |
|  99.6% |                980 | `ActionDispatch::RequestId#call`             | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/request_id.rb:31`       |
|  99.6% |                980 | `Rack::MethodOverride#call`                  | `gem:rack-3.2.9:lib/rack/method_override.rb:19`                                |
|  99.6% |                980 | `Rack::Runtime#call`                         | `gem:rack-3.2.9:lib/rack/runtime.rb:22`                                        |
|  99.3% |                977 | `Rack::Session::Abstract::Persisted#context` | `gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`                   |

##### Ours

|      % | Allocation samples | Function                                                                                        | Location                                 |
| -----: | -----------------: | ----------------------------------------------------------------------------------------------- | ---------------------------------------- |
| 100.0% |                984 | `<top (required)>`                                                                              | `profile.rb`                             |
| 100.0% |                984 | `block in <main>`                                                                               | `-e:5`                                   |
| 100.0% |                984 | `<main>`                                                                                        | `-e`                                     |
|  97.0% |                954 | `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128`      | `app/views/statuses/index.html.erb`      |
|   0.6% |                  6 | `#<Class:0x0000ffff763953c0>#_app_views_layouts_application_html_erb___961445036233957039_3952` | `app/views/layouts/application.html.erb` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `<top (required)>` (`profile.rb`)

|      % | Allocation samples | Caller        | Location    |
| -----: | -----------------: | ------------- | ----------- |
| 100.0% |                984 | `Kernel#load` | `<unknown>` |

##### `Kernel#load` (`<unknown>`)

|      % | Allocation samples | Caller            | Location |
| -----: | -----------------: | ----------------- | -------- |
| 100.0% |                984 | `block in <main>` | `-e:5`   |

##### `block in <main>` (`-e:5`)

|      % | Allocation samples | Caller            | Location                               |
| -----: | -----------------: | ----------------- | -------------------------------------- |
| 100.0% |                984 | `Vernier.profile` | `gem:vernier-1.12.0:lib/vernier.rb:24` |

##### `Vernier.profile` (`gem:vernier-1.12.0:lib/vernier.rb:24`)

|      % | Allocation samples | Caller   | Location |
| -----: | -----------------: | -------- | -------- |
| 100.0% |                984 | `<main>` | `-e`     |

##### `Rails::Engine#call` (`gem:railties-8.1.3.1:lib/rails/engine.rb:532`)

|      % | Allocation samples | Caller             | Location     |
| -----: | -----------------: | ------------------ | ------------ |
| 100.0% |                983 | `<top (required)>` | `profile.rb` |

##### `ActionDispatch::Static#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/static.rb:26`)

|      % | Allocation samples | Caller                | Location                                  |
| -----: | -----------------: | --------------------- | ----------------------------------------- |
| 100.0% |                982 | `Rack::Sendfile#call` | `gem:rack-3.2.9:lib/rack/sendfile.rb:130` |

##### `Rack::Sendfile#call` (`gem:rack-3.2.9:lib/rack/sendfile.rb:130`)

|      % | Allocation samples | Caller                     | Location                                                          |
| -----: | -----------------: | -------------------------- | ----------------------------------------------------------------- |
| 100.0% |                982 | `ActionDispatch::SSL#call` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/ssl.rb:88` |

##### `ActionDispatch::SSL#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/ssl.rb:88`)

|      % | Allocation samples | Caller                           | Location                                                                 |
| -----: | -----------------: | -------------------------------- | ------------------------------------------------------------------------ |
| 100.0% |                982 | `ActionDispatch::AssumeSSL#call` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/assume_ssl.rb:18` |

##### `ActionDispatch::AssumeSSL#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/assume_ssl.rb:18`)

|      % | Allocation samples | Caller               | Location                                       |
| -----: | -----------------: | -------------------- | ---------------------------------------------- |
| 100.0% |                982 | `Rails::Engine#call` | `gem:railties-8.1.3.1:lib/rails/engine.rb:532` |

##### `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`)

|     % | Allocation samples | Caller                                         | Location                                                                |
| ----: | -----------------: | ---------------------------------------------- | ----------------------------------------------------------------------- |
| 99.9% |                980 | `ActionDispatch::Callbacks#call`               | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28` |
| 98.9% |                970 | `AbstractController::Callbacks#process_action` | `gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`       |
|  0.1% |                  1 | `ActiveSupport::ExecutionWrapper#complete`     | `gem:activesupport-8.1.3.1:lib/active_support/execution_wrapper.rb:141` |

##### `ActionDispatch::Executor#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/executor.rb:13`)

|     % | Allocation samples | Caller                        | Location                                                             |
| ----: | -----------------: | ----------------------------- | -------------------------------------------------------------------- |
| 99.9% |                980 | `ActionDispatch::Static#call` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/static.rb:26` |
|  0.1% |                  1 | `Rack::BodyProxy#close`       | `gem:rack-3.2.9:lib/rack/body_proxy.rb:28`                           |

##### `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:706`)

|      % | Allocation samples | Caller                           | Location                                                                |
| -----: | -----------------: | -------------------------------- | ----------------------------------------------------------------------- |
| 100.0% |                980 | `ActionDispatch::Callbacks#call` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28` |

##### `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`)

|      % | Allocation samples | Caller                                   | Location                                                                       |
| -----: | -----------------: | ---------------------------------------- | ------------------------------------------------------------------------------ |
| 100.0% |                980 | `ActiveSupport::Callbacks#run_callbacks` | `gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`                 |
| 100.0% |                980 | `ActionDispatch::DebugExceptions#call`   | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/debug_exceptions.rb:30` |

##### `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/debug_exceptions.rb:30`)

|      % | Allocation samples | Caller                                | Location                                                                      |
| -----: | -----------------: | ------------------------------------- | ----------------------------------------------------------------------------- |
| 100.0% |                980 | `ActionDispatch::ShowExceptions#call` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/show_exceptions.rb:31` |

##### `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/show_exceptions.rb:31`)

|      % | Allocation samples | Caller                         | Location                                           |
| -----: | -----------------: | ------------------------------ | -------------------------------------------------- |
| 100.0% |                980 | `Rails::Rack::Logger#call_app` | `gem:railties-8.1.3.1:lib/rails/rack/logger.rb:33` |

##### `Rails::Rack::Logger#call_app` (`gem:railties-8.1.3.1:lib/rails/rack/logger.rb:33`)

|      % | Allocation samples | Caller                     | Location                                           |
| -----: | -----------------: | -------------------------- | -------------------------------------------------- |
| 100.0% |                980 | `Rails::Rack::Logger#call` | `gem:railties-8.1.3.1:lib/rails/rack/logger.rb:20` |

##### `Rails::Rack::Logger#call` (`gem:railties-8.1.3.1:lib/rails/rack/logger.rb:20`)

|      % | Allocation samples | Caller                             | Location                                                    |
| -----: | -----------------: | ---------------------------------- | ----------------------------------------------------------- |
| 100.0% |                980 | `Rails::Rack::SilenceRequest#call` | `gem:railties-8.1.3.1:lib/rails/rack/silence_request.rb:27` |

##### `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.3.1:lib/rails/rack/silence_request.rb:27`)

|      % | Allocation samples | Caller                          | Location                                                                |
| -----: | -----------------: | ------------------------------- | ----------------------------------------------------------------------- |
| 100.0% |                980 | `ActionDispatch::RemoteIp#call` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/remote_ip.rb:95` |

##### `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/remote_ip.rb:95`)

|      % | Allocation samples | Caller                           | Location                                                                 |
| -----: | -----------------: | -------------------------------- | ------------------------------------------------------------------------ |
| 100.0% |                980 | `ActionDispatch::RequestId#call` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/request_id.rb:31` |

##### `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/request_id.rb:31`)

|      % | Allocation samples | Caller                      | Location                                        |
| -----: | -----------------: | --------------------------- | ----------------------------------------------- |
| 100.0% |                980 | `Rack::MethodOverride#call` | `gem:rack-3.2.9:lib/rack/method_override.rb:19` |

##### `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`)

|      % | Allocation samples | Caller               | Location                                |
| -----: | -----------------: | -------------------- | --------------------------------------- |
| 100.0% |                980 | `Rack::Runtime#call` | `gem:rack-3.2.9:lib/rack/runtime.rb:22` |

##### `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`)

|      % | Allocation samples | Caller                          | Location                                                               |
| -----: | -----------------: | ------------------------------- | ---------------------------------------------------------------------- |
| 100.0% |                980 | `ActionDispatch::Executor#call` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/executor.rb:13` |

##### `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`)

|      % | Allocation samples | Caller                                    | Location                                                     |
| -----: | -----------------: | ----------------------------------------- | ------------------------------------------------------------ |
| 100.0% |                977 | `Rack::Session::Abstract::Persisted#call` | `gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:267` |

##### `Kernel#public_send` (`<unknown>`)

|      % | Allocation samples | Caller                                                            | Location                                                              |
| -----: | -----------------: | ----------------------------------------------------------------- | --------------------------------------------------------------------- |
| 100.0% |                960 | `ActionView::Base#_run`                                           | `gem:actionview-8.1.3.1:lib/action_view/base.rb:264`                  |
|  22.2% |                213 | `ActionView::Helpers::NumberHelper#delegate_number_helper_method` | `gem:actionview-8.1.3.1:lib/action_view/helpers/number_helper.rb:130` |

##### `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`)

|      % | Allocation samples | Caller               | Location               |
| -----: | -----------------: | -------------------- | ---------------------- |
| 100.0% |                954 | `Array#each`         | `<internal:array>:219` |
| 100.0% |                954 | `Kernel#public_send` | `<unknown>`            |

##### `Integer#upto` (`<unknown>`)

|      % | Allocation samples | Caller                        | Location                                                                 |
| -----: | -----------------: | ----------------------------- | ------------------------------------------------------------------------ |
| 100.0% |                372 | `Nokogiri::XML::NodeSet#each` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233` |

##### `Kernel#catch` (`<unknown>`)

|     % | Allocation samples | Caller                                                            | Location                                                        |
| ----: | -----------------: | ----------------------------------------------------------------- | --------------------------------------------------------------- |
| 99.1% |                113 | `I18n::Base#translate_key`                                        | `gem:i18n-1.15.2:lib/i18n.rb:422`                               |
| 48.2% |                 55 | `I18n::Backend::Fallbacks#translate`                              | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`              |
|  0.9% |                  1 | `ActiveSupport::Callbacks::CallbackChain::DefaultTerminator#call` | `gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:666` |

##### `Enumerable#map` (`<unknown>`)

|      % | Allocation samples | Caller                           | Location                                                                 |
| -----: | -----------------: | -------------------------------- | ------------------------------------------------------------------------ |
| 100.0% |                109 | `Nokogiri::XML::NodeSet#to_html` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343` |
|  85.3% |                 93 | `Nokogiri::XML::NodeSet#each`    | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233` |

##### `Hash#each` (`<unknown>`)

|     % | Allocation samples | Caller                                            | Location                                                                   |
| ----: | -----------------: | ------------------------------------------------- | -------------------------------------------------------------------------- |
| 94.9% |                 94 | `Nokogiri::XML::Document#decorate`                | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`   |
|  3.0% |                  3 | `ActionDispatch::Cookies::CookieJar#write`        | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:429`     |
|  1.0% |                  1 | `ActiveSupport::Notifications::Fanout#groups_for` | `gem:activesupport-8.1.3.1:lib/active_support/notifications/fanout.rb:196` |
|  1.0% |                  1 | `ActionView::Base#assign`                         | `gem:actionview-8.1.3.1:lib/action_view/base.rb:228`                       |

##### `Nokogiri::XML::Node#children` (`<unknown>`)

|     % | Allocation samples | Caller                                              | Location                                                                          |
| ----: | -----------------: | --------------------------------------------------- | --------------------------------------------------------------------------------- |
| 45.8% |                 33 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`                                    |
| 43.1% |                 31 | `Loofah::ScrubBehavior::Node#scrub!`                | `gem:loofah-2.25.3:lib/loofah/concerns.rb:32`                                     |
| 11.1% |                  8 | `Nokogiri::XML::DocumentFragment#to_html`           | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:138` |

##### `Module#extend_object` (`<unknown>`)

|      % | Allocation samples | Caller          | Location    |
| -----: | -----------------: | --------------- | ----------- |
| 100.0% |                 72 | `Kernel#extend` | `<unknown>` |

##### `Kernel#extend` (`<unknown>`)

|      % | Allocation samples | Caller                             | Location                                                                 |
| -----: | -----------------: | ---------------------------------- | ------------------------------------------------------------------------ |
| 100.0% |                 72 | `Nokogiri::XML::Document#decorate` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410` |

##### `Class#new` (`<unknown>`)

|     % | Allocation samples | Caller                                                 | Location                                                                             |
| ----: | -----------------: | ------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| 38.5% |                 15 | `ActiveSupport::NumberHelper::NumberConverter.convert` | `gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_converter.rb:120` |
| 23.1% |                  9 | `Nokogiri::HTML5::Node#write_to`                       | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:39`                |
| 20.5% |                  8 | `Rails::HTML::Concern::Scrubber::SafeList#scrub`       | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160`                     |
|  5.1% |                  2 | `Hash#extract!`                                        | `gem:activesupport-8.1.3.1:lib/active_support/core_ext/hash/slice.rb:24`             |
|  2.6% |                  1 | `ActionDispatch::Cookies::ChainedCookieJars#encrypted` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:274`               |

##### `Nokogiri::XML::Node#attribute_nodes` (`<unknown>`)

|     % | Allocation samples | Caller                                                   | Location                                                             |
| ----: | -----------------: | -------------------------------------------------------- | -------------------------------------------------------------------- |
| 86.8% |                 33 | `Rails::HTML::PermitScrubber#scrub_attributes`           | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112`     |
| 10.5% |                  4 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:299`                    |
|  2.6% |                  1 | `Nokogiri::XML::Node#attributes`                         | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:737` |

##### `String.new` (`<unknown>`)

|     % | Allocation samples | Caller                          | Location                                                                            |
| ----: | -----------------: | ------------------------------- | ----------------------------------------------------------------------------------- |
| 77.8% |                 28 | `String#html_safe`              | `gem:activesupport-8.1.3.1:lib/active_support/core_ext/string/output_safety.rb:241` |
| 22.2% |                  8 | `Nokogiri::XML::Node#serialize` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:1417`               |

##### `Nokogiri::XML::Node#node_name` (`<unknown>`)

|     % | Allocation samples | Caller                                                   | Location                                                         |
| ----: | -----------------: | -------------------------------------------------------- | ---------------------------------------------------------------- |
| 36.4% |                 12 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:299`                |
| 27.3% |                  9 | `Rails::HTML::PermitScrubber#scrub_attributes`           | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112` |
| 18.2% |                  6 | `Rails::HTML::PermitScrubber#allowed_node?`              | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:83`  |
|  6.1% |                  2 | `Loofah::HTML5::Scrub.prefixed_attribute_name`           | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:99`                 |
|  6.1% |                  2 | `Loofah::HTML5::Scrub.scrub_attribute_value`             | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:110`                |

##### `Nokogiri::HTML4::Document.new` (`<unknown>`)

|      % | Allocation samples | Caller                                             | Location                                       |
| -----: | -----------------: | -------------------------------------------------- | ---------------------------------------------- |
| 100.0% |                 32 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse` | `gem:loofah-2.25.3:lib/loofah/concerns.rb:171` |

##### `String#gsub` (`<unknown>`)

|     % | Allocation samples | Caller                                                      | Location                                                                |
| ----: | -----------------: | ----------------------------------------------------------- | ----------------------------------------------------------------------- |
| 45.2% |                 14 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape` | `gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router/utils.rb:72` |
| 29.0% |                  9 | `Loofah::HTML5::Scrub.decode_numeric_character_references`  | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:265`                       |
| 25.8% |                  8 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!`    | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:299`                       |

##### `Kernel#dup` (`<unknown>`)

|     % | Allocation samples | Caller                                                                | Location                                                                             |
| ----: | -----------------: | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| 25.0% |                  7 | `ActiveSupport::NumberHelper::NumberConverter#default_format_options` | `gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_converter.rb:149` |
| 21.4% |                  6 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options`    | `gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_converter.rb:155` |
| 14.3% |                  4 | `Rails::HTML::PermitScrubber#attributes=`                             | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:62`                      |
| 14.3% |                  4 | `ActionDispatch::Journey::Format#evaluate`                            | `gem:actionpack-8.1.3.1:lib/action_dispatch/journey/visitors.rb:39`                  |
| 14.3% |                  4 | `Rails::HTML::PermitScrubber#tags=`                                   | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:58`                      |

##### `String#split` (`<unknown>`)

|     % | Allocation samples | Caller                                                          | Location                                                                                         |
| ----: | -----------------: | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 50.0% |                 14 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_to_delimited_converter.rb:17` |
| 50.0% |                 14 | `Loofah::HTML5::Scrub.allowed_uri?`                             | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:230`                                                |

##### `Enumerable#detect` (`<unknown>`)

|      % | Allocation samples | Caller                                                 | Location                                           |
| -----: | -----------------: | ------------------------------------------------------ | -------------------------------------------------- |
| 100.0% |                 22 | `I18n::Backend::Fallbacks#extract_non_symbol_default!` | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:97` |
|  31.8% |                  7 | `Array#each`                                           | `<internal:array>:219`                             |

##### `Nokogiri::XML::DocumentFragment.native_new` (`<unknown>`)

|      % | Allocation samples | Caller                                | Location                                                                         |
| -----: | -----------------: | ------------------------------------- | -------------------------------------------------------------------------------- |
| 100.0% |                 21 | `Nokogiri::XML::DocumentFragment.new` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:42` |

##### `String#encode` (`<unknown>`)

|     % | Allocation samples | Caller                              | Location                                                              |
| ----: | -----------------: | ----------------------------------- | --------------------------------------------------------------------- |
| 90.5% |                 19 | `Nokogiri::HTML5::Node#write_to`    | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:39` |
|  9.5% |                  2 | `Loofah::HTML5::Scrub.allowed_uri?` | `gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:230`                     |

##### `#<Class:0x0000ffff763953c0>#_app_views_layouts_application_html_erb___961445036233957039_3952` (`app/views/layouts/application.html.erb`)

|      % | Allocation samples | Caller               | Location    |
| -----: | -----------------: | -------------------- | ----------- |
| 100.0% |                  6 | `Kernel#public_send` | `<unknown>` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `<top (required)>` (`profile.rb`)

|     % | Allocation samples | Callee                  | Location                                       |
| ----: | -----------------: | ----------------------- | ---------------------------------------------- |
| 99.9% |                983 | `Rails::Engine#call`    | `gem:railties-8.1.3.1:lib/rails/engine.rb:532` |
|  0.1% |                  1 | `Rack::BodyProxy#close` | `gem:rack-3.2.9:lib/rack/body_proxy.rb:28`     |

##### `Kernel#load` (`<unknown>`)

|      % | Allocation samples | Callee             | Location     |
| -----: | -----------------: | ------------------ | ------------ |
| 100.0% |                984 | `<top (required)>` | `profile.rb` |

##### `block in <main>` (`-e:5`)

|      % | Allocation samples | Callee        | Location    |
| -----: | -----------------: | ------------- | ----------- |
| 100.0% |                984 | `Kernel#load` | `<unknown>` |

##### `Vernier.profile` (`gem:vernier-1.12.0:lib/vernier.rb:24`)

|      % | Allocation samples | Callee            | Location |
| -----: | -----------------: | ----------------- | -------- |
| 100.0% |                984 | `block in <main>` | `-e:5`   |

##### `<main>` (`-e`)

|      % | Allocation samples | Callee            | Location                               |
| -----: | -----------------: | ----------------- | -------------------------------------- |
| 100.0% |                984 | `Vernier.profile` | `gem:vernier-1.12.0:lib/vernier.rb:24` |

##### `Rails::Engine#call` (`gem:railties-8.1.3.1:lib/rails/engine.rb:532`)

|     % | Allocation samples | Callee                             | Location                                                                 |
| ----: | -----------------: | ---------------------------------- | ------------------------------------------------------------------------ |
| 99.9% |                982 | `ActionDispatch::AssumeSSL#call`   | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/assume_ssl.rb:18` |
|  0.1% |                  1 | `Rails::Application#build_request` | `gem:railties-8.1.3.1:lib/rails/application.rb:639`                      |

##### `ActionDispatch::Static#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/static.rb:26`)

|     % | Allocation samples | Callee                                | Location                                                               |
| ----: | -----------------: | ------------------------------------- | ---------------------------------------------------------------------- |
| 99.8% |                980 | `ActionDispatch::Executor#call`       | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/executor.rb:13` |
|  0.2% |                  2 | `ActionDispatch::FileHandler#attempt` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/static.rb:69`   |

##### `Rack::Sendfile#call` (`gem:rack-3.2.9:lib/rack/sendfile.rb:130`)

|      % | Allocation samples | Callee                        | Location                                                             |
| -----: | -----------------: | ----------------------------- | -------------------------------------------------------------------- |
| 100.0% |                982 | `ActionDispatch::Static#call` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/static.rb:26` |

##### `ActionDispatch::SSL#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/ssl.rb:88`)

|      % | Allocation samples | Callee                | Location                                  |
| -----: | -----------------: | --------------------- | ----------------------------------------- |
| 100.0% |                982 | `Rack::Sendfile#call` | `gem:rack-3.2.9:lib/rack/sendfile.rb:130` |

##### `ActionDispatch::AssumeSSL#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/assume_ssl.rb:18`)

|      % | Allocation samples | Callee                     | Location                                                          |
| -----: | -----------------: | -------------------------- | ----------------------------------------------------------------- |
| 100.0% |                982 | `ActionDispatch::SSL#call` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/ssl.rb:88` |

##### `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`)

|     % | Allocation samples | Callee                                                     | Location                                                                |
| ----: | -----------------: | ---------------------------------------------------------- | ----------------------------------------------------------------------- |
| 99.9% |                980 | `ActionDispatch::Callbacks#call`                           | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28` |
| 98.7% |                968 | `AbstractController::Callbacks#process_action`             | `gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`       |
|  0.3% |                  3 | `ActiveSupport::Callbacks::CallbackSequence#invoke_before` | `gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:559`         |

##### `ActionDispatch::Executor#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/executor.rb:13`)

|     % | Allocation samples | Callee                                      | Location                                                                |
| ----: | -----------------: | ------------------------------------------- | ----------------------------------------------------------------------- |
| 99.9% |                980 | `Rack::Runtime#call`                        | `gem:rack-3.2.9:lib/rack/runtime.rb:22`                                 |
|  0.1% |                  1 | `ActiveSupport::ExecutionWrapper#complete!` | `gem:activesupport-8.1.3.1:lib/active_support/execution_wrapper.rb:135` |

##### `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:706`)

|     % | Allocation samples | Callee                                     | Location                                                               |
| ----: | -----------------: | ------------------------------------------ | ---------------------------------------------------------------------- |
| 99.7% |                977 | `Rack::Session::Abstract::Persisted#call`  | `gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:267`           |
|  0.3% |                  3 | `ActionDispatch::Cookies::CookieJar#write` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:429` |

##### `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`)

|      % | Allocation samples | Callee                                   | Location                                                               |
| -----: | -----------------: | ---------------------------------------- | ---------------------------------------------------------------------- |
| 100.0% |                980 | `ActionDispatch::Cookies#call`           | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:706` |
| 100.0% |                980 | `ActiveSupport::Callbacks#run_callbacks` | `gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`         |

##### `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/debug_exceptions.rb:30`)

|      % | Allocation samples | Callee                           | Location                                                                |
| -----: | -----------------: | -------------------------------- | ----------------------------------------------------------------------- |
| 100.0% |                980 | `ActionDispatch::Callbacks#call` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28` |

##### `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/show_exceptions.rb:31`)

|      % | Allocation samples | Callee                                 | Location                                                                       |
| -----: | -----------------: | -------------------------------------- | ------------------------------------------------------------------------------ |
| 100.0% |                980 | `ActionDispatch::DebugExceptions#call` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/debug_exceptions.rb:30` |

##### `Rails::Rack::Logger#call_app` (`gem:railties-8.1.3.1:lib/rails/rack/logger.rb:33`)

|      % | Allocation samples | Callee                                | Location                                                                      |
| -----: | -----------------: | ------------------------------------- | ----------------------------------------------------------------------------- |
| 100.0% |                980 | `ActionDispatch::ShowExceptions#call` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/show_exceptions.rb:31` |

##### `Rails::Rack::Logger#call` (`gem:railties-8.1.3.1:lib/rails/rack/logger.rb:20`)

|      % | Allocation samples | Callee                         | Location                                           |
| -----: | -----------------: | ------------------------------ | -------------------------------------------------- |
| 100.0% |                980 | `Rails::Rack::Logger#call_app` | `gem:railties-8.1.3.1:lib/rails/rack/logger.rb:33` |

##### `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.3.1:lib/rails/rack/silence_request.rb:27`)

|      % | Allocation samples | Callee                     | Location                                           |
| -----: | -----------------: | -------------------------- | -------------------------------------------------- |
| 100.0% |                980 | `Rails::Rack::Logger#call` | `gem:railties-8.1.3.1:lib/rails/rack/logger.rb:20` |

##### `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/remote_ip.rb:95`)

|      % | Allocation samples | Callee                             | Location                                                    |
| -----: | -----------------: | ---------------------------------- | ----------------------------------------------------------- |
| 100.0% |                980 | `Rails::Rack::SilenceRequest#call` | `gem:railties-8.1.3.1:lib/rails/rack/silence_request.rb:27` |

##### `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/request_id.rb:31`)

|      % | Allocation samples | Callee                          | Location                                                                |
| -----: | -----------------: | ------------------------------- | ----------------------------------------------------------------------- |
| 100.0% |                980 | `ActionDispatch::RemoteIp#call` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/remote_ip.rb:95` |

##### `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`)

|      % | Allocation samples | Callee                           | Location                                                                 |
| -----: | -----------------: | -------------------------------- | ------------------------------------------------------------------------ |
| 100.0% |                980 | `ActionDispatch::RequestId#call` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/request_id.rb:31` |

##### `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`)

|      % | Allocation samples | Callee                      | Location                                        |
| -----: | -----------------: | --------------------------- | ----------------------------------------------- |
| 100.0% |                980 | `Rack::MethodOverride#call` | `gem:rack-3.2.9:lib/rack/method_override.rb:19` |

##### `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`)

|     % | Allocation samples | Callee                                                   | Location                                                                             |
| ----: | -----------------: | -------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| 99.7% |                974 | `ActionDispatch::ContentSecurityPolicy::Middleware#call` | `gem:actionpack-8.1.3.1:lib/action_dispatch/http/content_security_policy.rb:37`      |
|  0.2% |                  2 | `ActionDispatch::Session::SessionObject#commit_session`  | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/session/abstract_store.rb:72` |
|  0.1% |                  1 | `ActionDispatch::Session::Compatibility#make_request`    | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/session/abstract_store.rb:40` |

##### `Kernel#public_send` (`<unknown>`)

|     % | Allocation samples | Callee                                                                                          | Location                                                            |
| ----: | -----------------: | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| 99.4% |                954 | `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128`      | `app/views/statuses/index.html.erb`                                 |
| 22.2% |                213 | `ActiveSupport::NumberHelper#number_to_delimited`                                               | `gem:activesupport-8.1.3.1:lib/active_support/number_helper.rb:264` |
|  0.6% |                  6 | `#<Class:0x0000ffff763953c0>#_app_views_layouts_application_html_erb___961445036233957039_3952` | `app/views/layouts/application.html.erb`                            |

##### `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`)

|      % | Allocation samples | Callee                                                    | Location                                                                |
| -----: | -----------------: | --------------------------------------------------------- | ----------------------------------------------------------------------- |
| 100.0% |                954 | `Array#each`                                              | `<internal:array>:219`                                                  |
|  64.3% |                613 | `ActionView::Helpers::SanitizeHelper#sanitize`            | `gem:actionview-8.1.3.1:lib/action_view/helpers/sanitize_helper.rb:117` |
|  24.5% |                234 | `ActionView::Helpers::NumberHelper#number_with_delimiter` | `gem:actionview-8.1.3.1:lib/action_view/helpers/number_helper.rb:83`    |
|   4.3% |                 41 | `#define_url_helper`                                      | `gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:334`   |
|   2.9% |                 28 | `ActionView::Helpers::UrlHelper#link_to`                  | `gem:actionview-8.1.3.1:lib/action_view/helpers/url_helper.rb:198`      |

##### `Integer#upto` (`<unknown>`)

|      % | Allocation samples | Callee                        | Location                                                                 |
| -----: | -----------------: | ----------------------------- | ------------------------------------------------------------------------ |
| 100.0% |                372 | `Nokogiri::XML::NodeSet#each` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233` |

##### `Kernel#catch` (`<unknown>`)

|     % | Allocation samples | Callee                                                            | Location                                                        |
| ----: | -----------------: | ----------------------------------------------------------------- | --------------------------------------------------------------- |
| 99.1% |                113 | `I18n::Base#translate_key`                                        | `gem:i18n-1.15.2:lib/i18n.rb:422`                               |
| 48.2% |                 55 | `I18n::Backend::Fallbacks#translate`                              | `gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`              |
|  0.9% |                  1 | `ActiveSupport::Callbacks::CallbackChain::DefaultTerminator#call` | `gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:666` |

##### `Enumerable#map` (`<unknown>`)

|     % | Allocation samples | Callee                           | Location                                                                 |
| ----: | -----------------: | -------------------------------- | ------------------------------------------------------------------------ |
| 89.0% |                 97 | `Nokogiri::XML::NodeSet#each`    | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233` |
| 85.3% |                 93 | `Nokogiri::XML::NodeSet#to_html` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343` |

##### `Hash#each` (`<unknown>`)

|     % | Allocation samples | Callee                                            | Location                                                                   |
| ----: | -----------------: | ------------------------------------------------- | -------------------------------------------------------------------------- |
| 94.9% |                 94 | `Nokogiri::XML::Document#decorate`                | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`   |
|  3.0% |                  3 | `ActionDispatch::Cookies::CookieJar#write`        | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:429`     |
|  1.0% |                  1 | `ActiveSupport::Notifications::Fanout#groups_for` | `gem:activesupport-8.1.3.1:lib/active_support/notifications/fanout.rb:196` |
|  1.0% |                  1 | `ActionView::Base#assign`                         | `gem:actionview-8.1.3.1:lib/action_view/base.rb:228`                       |

##### `Nokogiri::XML::Node#children` (`<unknown>`)

|     % | Allocation samples | Callee                             | Location                                                                 |
| ----: | -----------------: | ---------------------------------- | ------------------------------------------------------------------------ |
| 70.8% |                 51 | `Nokogiri::XML::Document#decorate` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410` |

##### `Kernel#extend` (`<unknown>`)

|      % | Allocation samples | Callee                 | Location    |
| -----: | -----------------: | ---------------------- | ----------- |
| 100.0% |                 72 | `Module#extend_object` | `<unknown>` |

##### `Class#new` (`<unknown>`)

|     % | Allocation samples | Callee                                                              | Location                                                                             |
| ----: | -----------------: | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| 15.4% |                  6 | `ActiveSupport::NumberHelper::NumberConverter#initialize`           | `gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_converter.rb:124` |
|  5.1% |                  2 | `Rails::HTML::PermitScrubber#initialize`                            | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:52`                      |
|  2.6% |                  1 | `ActionDispatch::Cookies::EncryptedKeyRotatingCookieJar#initialize` | `gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:653`               |
|  2.6% |                  1 | `ActionDispatch::Routing::UrlFor#initialize`                        | `gem:actionpack-8.1.3.1:lib/action_dispatch/routing/url_for.rb:111`                  |
|  2.6% |                  1 | `ActiveSupport::ExecutionContext::Record#initialize`                | `gem:activesupport-8.1.3.1:lib/active_support/execution_context.rb:8`                |

##### `Nokogiri::XML::Node#attribute_nodes` (`<unknown>`)

|     % | Allocation samples | Callee                             | Location                                                                 |
| ----: | -----------------: | ---------------------------------- | ------------------------------------------------------------------------ |
| 57.9% |                 22 | `Nokogiri::XML::Document#decorate` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410` |

##### `String.new` (`<unknown>`)

|     % | Allocation samples | Callee                                 | Location                                                                           |
| ----: | -----------------: | -------------------------------------- | ---------------------------------------------------------------------------------- |
| 22.2% |                  8 | `ActiveSupport::SafeBuffer#initialize` | `gem:activesupport-8.1.3.1:lib/active_support/core_ext/string/output_safety.rb:70` |

##### `Nokogiri::HTML4::Document.new` (`<unknown>`)

|     % | Allocation samples | Callee                                 | Location                                       |
| ----: | -----------------: | -------------------------------------- | ---------------------------------------------- |
| 62.5% |                 20 | `Loofah::DocumentDecorator#initialize` | `gem:loofah-2.25.3:lib/loofah/concerns.rb:126` |

##### `String#gsub` (`<unknown>`)

|    % | Allocation samples | Callee                                                      | Location                                                                |
| ---: | -----------------: | ----------------------------------------------------------- | ----------------------------------------------------------------------- |
| 6.5% |                  2 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape` | `gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router/utils.rb:72` |

##### `Enumerable#detect` (`<unknown>`)

|     % | Allocation samples | Callee       | Location               |
| ----: | -----------------: | ------------ | ---------------------- |
| 31.8% |                  7 | `Array#each` | `<internal:array>:219` |

##### `Nokogiri::XML::DocumentFragment.native_new` (`<unknown>`)

|     % | Allocation samples | Callee                             | Location                                                                 |
| ----: | -----------------: | ---------------------------------- | ------------------------------------------------------------------------ |
| 76.2% |                 16 | `Nokogiri::XML::Document#decorate` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410` |

##### `#<Class:0x0000ffff763953c0>#_app_views_layouts_application_html_erb___961445036233957039_3952` (`app/views/layouts/application.html.erb`)

|     % | Allocation samples | Callee                                                    | Location                                                                 |
| ----: | -----------------: | --------------------------------------------------------- | ------------------------------------------------------------------------ |
| 66.7% |                  4 | `ActionView::Helpers::CsrfHelper#csrf_meta_tags`          | `gem:actionview-8.1.3.1:lib/action_view/helpers/csrf_helper.rb:22`       |
| 33.3% |                  2 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `gem:actionview-8.1.3.1:lib/action_view/helpers/asset_tag_helper.rb:207` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

Common call stack: `Array#each` (`<internal:array>:219`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`) ← `Kernel#public_send` ← `ActionView::Base#_run` (`gem:actionview-8.1.3.1:lib/action_view/base.rb:264`) ← `ActionView::Template#render` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:271`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::Template#instrument_render_template` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:588`) ← `ActionView::Template#render` (271) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:58`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_template` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:58`) ← `ActionView::TemplateRenderer#render_with_layout` (71) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications/instrumenter.rb:54`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionView::TemplateRenderer#render_with_layout` (`gem:actionview-8.1.3.1:lib/action_view/renderer/template_renderer.rb:71`) ← `ActionView::TemplateRenderer#render_template` (58) ← `ActionView::TemplateRenderer#render` (5) ← `ActionView::Renderer#render_template_to_object` (`gem:actionview-8.1.3.1:lib/action_view/renderer/renderer.rb:57`) ← `ActionView::Renderer#render_to_object` (27) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:127`) ← `ActionView::Base#in_rendering_context` (`gem:actionview-8.1.3.1:lib/action_view/base.rb:295`) ← `ActionView::Rendering#_render_template` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:127`) ← `ActionController::Streaming#_render_template` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/streaming.rb:172`) ← `ActionView::Rendering#render_to_body` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:119`) ← `ActionController::Rendering#render_to_body` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:191`) ← `ActionController::Renderers#render_to_body` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/renderers.rb:154`) ← `AbstractController::Rendering#render` (`gem:actionpack-8.1.3.1:lib/abstract_controller/rendering.rb:26`) ← `ActionController::Rendering#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:171`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:28`) ← `ActiveSupport::Benchmark.realtime` (`gem:activesupport-8.1.3.1:lib/active_support/benchmark.rb:15`) ← `ActionController::Instrumentation#render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:28`) ← `ActionController::Instrumentation#cleanup_view_runtime` (99) ← `ActionController::Instrumentation#render` (28) ← `ActionController::ImplicitRender#default_render` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/implicit_render.rb:37`) ← `ActionController::BasicImplicitRender#send_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/basic_implicit_render.rb:7`) ← `AbstractController::Base#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/base.rb:220`) ← `ActionController::Rendering#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rendering.rb:197`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`) ← `AbstractController::Callbacks#process_action` (`gem:actionpack-8.1.3.1:lib/abstract_controller/callbacks.rb:265`) ← `ActionController::Rescue#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/rescue.rb:35`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.3.1:lib/active_support/notifications.rb:208`) ← `ActionController::Instrumentation#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/instrumentation.rb:59`) ← `ActionController::ParamsWrapper#process_action` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/params_wrapper.rb:257`) ← `AbstractController::Base#process` (`gem:actionpack-8.1.3.1:lib/abstract_controller/base.rb:145`) ← `ActionView::Rendering#process` (`gem:actionview-8.1.3.1:lib/action_view/rendering.rb:38`) ← `ActionController::Metal#dispatch` (`gem:actionpack-8.1.3.1:lib/action_controller/metal.rb:249`) ← `ActionController::Metal.dispatch` (331) ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:64`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` (46) ← `ActionDispatch::Journey::Router#serve` (`gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:30`) ← `ActionDispatch::Journey::Router#recognize` (43) ← `Array#each` (`<internal:array>:219`) ← `ActionDispatch::Journey::Router#recognize` (`gem:actionpack-8.1.3.1:lib/action_dispatch/journey/router.rb:43`) ← `ActionDispatch::Journey::Router#serve` (30) ← `ActionDispatch::Routing::RouteSet#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/routing/route_set.rb:903`) ← `Rack::TempfileReaper#call` (`gem:rack-3.2.9:lib/rack/tempfile_reaper.rb:16`) ← `Rack::ETag#call` (`gem:rack-3.2.9:lib/rack/etag.rb:28`) ← `Rack::ConditionalGet#call` (`gem:rack-3.2.9:lib/rack/conditional_get.rb:28`) ← `Rack::Head#call` (`gem:rack-3.2.9:lib/rack/head.rb:14`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/http/content_security_policy.rb:37`) ← `Rack::Session::Abstract::Persisted#context` (`gem:rack-session-2.1.2:lib/rack/session/abstract/id.rb:271`) ← `Rack::Session::Abstract::Persisted#call` (267) ← `ActionDispatch::Cookies#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/cookies.rb:706`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActiveSupport::Callbacks#run_callbacks` (`gem:activesupport-8.1.3.1:lib/active_support/callbacks.rb:97`) ← `ActionDispatch::Callbacks#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/callbacks.rb:28`) ← `ActionDispatch::DebugExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/debug_exceptions.rb:30`) ← `ActionDispatch::ShowExceptions#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/show_exceptions.rb:31`) ← `Rails::Rack::Logger#call_app` (`gem:railties-8.1.3.1:lib/rails/rack/logger.rb:33`) ← `Rails::Rack::Logger#call` (20) ← `Rails::Rack::SilenceRequest#call` (`gem:railties-8.1.3.1:lib/rails/rack/silence_request.rb:27`) ← `ActionDispatch::RemoteIp#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/remote_ip.rb:95`) ← `ActionDispatch::RequestId#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/request_id.rb:31`) ← `Rack::MethodOverride#call` (`gem:rack-3.2.9:lib/rack/method_override.rb:19`) ← `Rack::Runtime#call` (`gem:rack-3.2.9:lib/rack/runtime.rb:22`) ← `ActionDispatch::Executor#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/executor.rb:13`) ← `ActionDispatch::Static#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/static.rb:26`) ← `Rack::Sendfile#call` (`gem:rack-3.2.9:lib/rack/sendfile.rb:130`) ← `ActionDispatch::SSL#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/ssl.rb:88`) ← `ActionDispatch::AssumeSSL#call` (`gem:actionpack-8.1.3.1:lib/action_dispatch/middleware/assume_ssl.rb:18`) ← `Rails::Engine#call` (`gem:railties-8.1.3.1:lib/rails/engine.rb:532`) ← `<top (required)>` (`profile.rb`) ← `Kernel#load` ← `block in <main>` (`-e:5`) ← `Vernier.profile` (`gem:vernier-1.12.0:lib/vernier.rb:24`) ← `<main>` (`-e`)

|    % | Allocation samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ---: | -----------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 3.9% |                 38 | `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 1.9% |                 19 | `Enumerable#inject` ← `I18n::Backend::Simple::Implementation#lookup` (`gem:i18n-1.15.2:lib/i18n/backend/simple.rb:93`) ← `I18n::Backend::Base#translate` (`gem:i18n-1.15.2:lib/i18n/backend/base.rb:28`) ← `I18n::Backend::Fallbacks#translate` (`gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`) ← `Kernel#catch` ← `I18n::Backend::Fallbacks#translate` (`gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`) ← `Array#each` (`<internal:array>:219`) ← `I18n::Backend::Fallbacks#translate` (`gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`) ← `I18n::Base#translate_key` (`gem:i18n-1.15.2:lib/i18n.rb:422`) ← `Kernel#catch` ← `I18n::Base#translate_key` (`gem:i18n-1.15.2:lib/i18n.rb:422`) ← `I18n::Base#translate` (241) ← `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_converter.rb:155`) ← `ActiveSupport::NumberHelper::NumberConverter#format_options` (145) ← `ActiveSupport::NumberHelper::NumberConverter#options` (141) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#delimiter_pattern` (`gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_to_delimited_converter.rb:40`) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (17) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` (12) ← `ActiveSupport::NumberHelper::NumberConverter#execute` (`gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_converter.rb:130`) ← `ActiveSupport::NumberHelper::NumberConverter.convert` (120) ← `ActiveSupport::NumberHelper#number_to_delimited` (`gem:activesupport-8.1.3.1:lib/active_support/number_helper.rb:264`) ← `Kernel#public_send` ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (`gem:actionview-8.1.3.1:lib/action_view/helpers/number_helper.rb:130`) ← `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` (155) ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (130) ← `ActionView::Helpers::NumberHelper#number_with_delimiter` (83) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`) |
| 1.9% |                 19 | `I18n::Backend::Fallbacks#translate` (`gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`) ← `Kernel#catch` ← `I18n::Backend::Fallbacks#translate` (`gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`) ← `Array#each` (`<internal:array>:219`) ← `I18n::Backend::Fallbacks#translate` (`gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:49`) ← `I18n::Base#translate_key` (`gem:i18n-1.15.2:lib/i18n.rb:422`) ← `Kernel#catch` ← `I18n::Base#translate_key` (`gem:i18n-1.15.2:lib/i18n.rb:422`) ← `I18n::Base#translate` (241) ← `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_converter.rb:155`) ← `ActiveSupport::NumberHelper::NumberConverter#format_options` (145) ← `ActiveSupport::NumberHelper::NumberConverter#options` (141) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#delimiter_pattern` (`gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_to_delimited_converter.rb:40`) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (17) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` (12) ← `ActiveSupport::NumberHelper::NumberConverter#execute` (`gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_converter.rb:130`) ← `ActiveSupport::NumberHelper::NumberConverter.convert` (120) ← `ActiveSupport::NumberHelper#number_to_delimited` (`gem:activesupport-8.1.3.1:lib/active_support/number_helper.rb:264`) ← `Kernel#public_send` ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (`gem:actionview-8.1.3.1:lib/action_view/helpers/number_helper.rb:130`) ← `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` (155) ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (130) ← `ActionView::Helpers::NumberHelper#number_with_delimiter` (83) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`)                                                                                                                                                                                                            |
| 1.9% |                 19 | `Nokogiri::HTML5::Node#write_to` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:39`) ← `Nokogiri::XML::Node#serialize` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:1417`) ← `Nokogiri::XML::Node#to_format` (1676) ← `Nokogiri::XML::Node#to_html` (1444) ← `Nokogiri::XML::NodeSet#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343`) ← `Enumerable#map` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Integer#upto` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Enumerable#map` ← `Nokogiri::XML::NodeSet#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343`) ← `Nokogiri::XML::DocumentFragment#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:138`) ← `Rails::HTML::Sanitizer#properly_encode` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:32`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` (191) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.3.1:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 1.9% |                 19 | `String#encode` ← `Nokogiri::HTML5::Node#write_to` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/node.rb:39`) ← `Nokogiri::XML::Node#serialize` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb:1417`) ← `Nokogiri::XML::Node#to_format` (1676) ← `Nokogiri::XML::Node#to_html` (1444) ← `Nokogiri::XML::NodeSet#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343`) ← `Enumerable#map` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Integer#upto` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Enumerable#map` ← `Nokogiri::XML::NodeSet#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343`) ← `Nokogiri::XML::DocumentFragment#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:138`) ← `Rails::HTML::Sanitizer#properly_encode` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:32`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` (191) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.3.1:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 1.9% |                 19 | `Module#extend_object` ← `Kernel#extend` ← `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`) ← `Array#each` (`<internal:array>:219`) ← `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`) ← `Hash#each` ← `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`) ← `Nokogiri::XML::Node#children` ← `Loofah::ScrubBehavior::Node#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:32`) ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.3.1:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 1.7% |                 17 | `Nokogiri::HTML5::DocumentFragment#initialize` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html5/document_fragment.rb:146`) ← `Nokogiri::XML::DocumentFragment.new` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:42`) ← `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:171`) ← `Loofah.html5_fragment` (`gem:loofah-2.25.3:lib/loofah.rb:102`) ← `Rails::HTML::Concern::Parser::HTML5#parse_fragment` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:55`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.3.1:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 1.6% |                 16 | `Module#extend_object` ← `Kernel#extend` ← `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`) ← `Array#each` (`<internal:array>:219`) ← `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`) ← `Hash#each` ← `Nokogiri::XML::Document#decorate` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document.rb:410`) ← `Nokogiri::XML::Node#attribute_nodes` ← `Rails::HTML::PermitScrubber#scrub_attributes` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112`) ← `Rails::HTML::PermitScrubber#scrub` (66) ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (`gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`) ← `Loofah::Scrubber#traverse` (80) ← `Loofah::ScrubBehavior::Node#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:32`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (52) ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Integer#upto` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:52`) ← `Loofah::ScrubBehavior::Node#scrub!` (32) ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.3.1:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 1.5% |                 15 | `Enumerable#detect` ← `I18n::Backend::Fallbacks#extract_non_symbol_default!` (`gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:97`) ← `I18n::Backend::Fallbacks#translate` (49) ← `I18n::Base#translate_key` (`gem:i18n-1.15.2:lib/i18n.rb:422`) ← `Kernel#catch` ← `I18n::Base#translate_key` (`gem:i18n-1.15.2:lib/i18n.rb:422`) ← `I18n::Base#translate` (241) ← `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_converter.rb:155`) ← `ActiveSupport::NumberHelper::NumberConverter#format_options` (145) ← `ActiveSupport::NumberHelper::NumberConverter#options` (141) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#delimiter_pattern` (`gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_to_delimited_converter.rb:40`) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (17) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` (12) ← `ActiveSupport::NumberHelper::NumberConverter#execute` (`gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_converter.rb:130`) ← `ActiveSupport::NumberHelper::NumberConverter.convert` (120) ← `ActiveSupport::NumberHelper#number_to_delimited` (`gem:activesupport-8.1.3.1:lib/active_support/number_helper.rb:264`) ← `Kernel#public_send` ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (`gem:actionview-8.1.3.1:lib/action_view/helpers/number_helper.rb:130`) ← `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` (155) ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (130) ← `ActionView::Helpers::NumberHelper#number_with_delimiter` (83) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`)                                                                                                                                                                                                                                                                                                                                                                         |
| 1.5% |                 15 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_converter.rb:155`) ← `ActiveSupport::NumberHelper::NumberConverter#format_options` (145) ← `ActiveSupport::NumberHelper::NumberConverter#options` (141) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#delimiter_pattern` (`gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_to_delimited_converter.rb:40`) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (17) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` (12) ← `ActiveSupport::NumberHelper::NumberConverter#execute` (`gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_converter.rb:130`) ← `ActiveSupport::NumberHelper::NumberConverter.convert` (120) ← `ActiveSupport::NumberHelper#number_to_delimited` (`gem:activesupport-8.1.3.1:lib/active_support/number_helper.rb:264`) ← `Kernel#public_send` ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (`gem:actionview-8.1.3.1:lib/action_view/helpers/number_helper.rb:130`) ← `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` (155) ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (130) ← `ActionView::Helpers::NumberHelper#number_with_delimiter` (83) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 1.4% |                 14 | `String#split` ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (`gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_to_delimited_converter.rb:17`) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` (12) ← `ActiveSupport::NumberHelper::NumberConverter#execute` (`gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_converter.rb:130`) ← `ActiveSupport::NumberHelper::NumberConverter.convert` (120) ← `ActiveSupport::NumberHelper#number_to_delimited` (`gem:activesupport-8.1.3.1:lib/active_support/number_helper.rb:264`) ← `Kernel#public_send` ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (`gem:actionview-8.1.3.1:lib/action_view/helpers/number_helper.rb:130`) ← `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` (155) ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (130) ← `ActionView::Helpers::NumberHelper#number_with_delimiter` (83) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 1.4% |                 14 | `String#split` ← `Loofah::HTML5::Scrub.allowed_uri?` (`gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:230`) ← `Loofah::HTML5::Scrub.scrub_uri_attribute` (285) ← `Loofah::HTML5::Scrub.scrub_attribute_value` (110) ← `Rails::HTML::PermitScrubber#scrub_attribute` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:162`) ← `Rails::HTML::PermitScrubber#scrub_attributes` (112) ← `Array#each` (`<internal:array>:219`) ← `Rails::HTML::PermitScrubber#scrub_attributes` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112`) ← `Rails::HTML::PermitScrubber#scrub` (66) ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (`gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`) ← `Loofah::Scrubber#traverse` (80) ← `Loofah::ScrubBehavior::Node#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:32`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (52) ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Integer#upto` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:52`) ← `Loofah::ScrubBehavior::Node#scrub!` (32) ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.3.1:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 1.3% |                 13 | `I18n::Backend::Fallbacks#extract_non_symbol_default!` (`gem:i18n-1.15.2:lib/i18n/backend/fallbacks.rb:97`) ← `I18n::Backend::Fallbacks#translate` (49) ← `I18n::Base#translate_key` (`gem:i18n-1.15.2:lib/i18n.rb:422`) ← `Kernel#catch` ← `I18n::Base#translate_key` (`gem:i18n-1.15.2:lib/i18n.rb:422`) ← `I18n::Base#translate` (241) ← `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_converter.rb:155`) ← `ActiveSupport::NumberHelper::NumberConverter#format_options` (145) ← `ActiveSupport::NumberHelper::NumberConverter#options` (141) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#delimiter_pattern` (`gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_to_delimited_converter.rb:40`) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (17) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` (12) ← `ActiveSupport::NumberHelper::NumberConverter#execute` (`gem:activesupport-8.1.3.1:lib/active_support/number_helper/number_converter.rb:130`) ← `ActiveSupport::NumberHelper::NumberConverter.convert` (120) ← `ActiveSupport::NumberHelper#number_to_delimited` (`gem:activesupport-8.1.3.1:lib/active_support/number_helper.rb:264`) ← `Kernel#public_send` ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (`gem:actionview-8.1.3.1:lib/action_view/helpers/number_helper.rb:130`) ← `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` (155) ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (130) ← `ActionView::Helpers::NumberHelper#number_with_delimiter` (83) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`)                                                                                                                                                                                                                                                                                                                                                                                               |
| 1.3% |                 13 | `Rails::HTML::PermitScrubber#scrub_attributes` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112`) ← `Array#each` (`<internal:array>:219`) ← `Rails::HTML::PermitScrubber#scrub_attributes` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112`) ← `Rails::HTML::PermitScrubber#scrub` (66) ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (`gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`) ← `Loofah::Scrubber#traverse` (80) ← `Loofah::ScrubBehavior::Node#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:32`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (52) ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Integer#upto` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:52`) ← `Loofah::ScrubBehavior::Node#scrub!` (32) ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.3.1:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 1.3% |                 13 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` (`gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:299`) ← `Array#each` (`<internal:array>:219`) ← `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` (`gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:299`) ← `Rails::HTML::PermitScrubber#scrub_attribute` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:162`) ← `Rails::HTML::PermitScrubber#scrub_attributes` (112) ← `Array#each` (`<internal:array>:219`) ← `Rails::HTML::PermitScrubber#scrub_attributes` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112`) ← `Rails::HTML::PermitScrubber#scrub` (66) ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (`gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`) ← `Loofah::Scrubber#traverse` (80) ← `Loofah::ScrubBehavior::Node#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:32`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (52) ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Integer#upto` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:52`) ← `Loofah::ScrubBehavior::Node#scrub!` (32) ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.3.1:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 1.2% |                 12 | `Nokogiri::HTML4::Document.new` ← `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:171`) ← `Loofah.html5_fragment` (`gem:loofah-2.25.3:lib/loofah.rb:102`) ← `Rails::HTML::Concern::Parser::HTML5#parse_fragment` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:55`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.3.1:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 1.2% |                 12 | `Nokogiri::XML::Node#node_name` ← `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` (`gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:299`) ← `Array#each` (`<internal:array>:219`) ← `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` (`gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:299`) ← `Rails::HTML::PermitScrubber#scrub_attribute` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:162`) ← `Rails::HTML::PermitScrubber#scrub_attributes` (112) ← `Array#each` (`<internal:array>:219`) ← `Rails::HTML::PermitScrubber#scrub_attributes` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112`) ← `Rails::HTML::PermitScrubber#scrub` (66) ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (`gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`) ← `Loofah::Scrubber#traverse` (80) ← `Loofah::ScrubBehavior::Node#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:32`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (52) ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Integer#upto` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:52`) ← `Loofah::ScrubBehavior::Node#scrub!` (32) ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.3.1:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 1.2% |                 12 | `Enumerable#map` ← `Nokogiri::XML::NodeSet#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:343`) ← `Nokogiri::XML::DocumentFragment#to_html` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/document_fragment.rb:138`) ← `Rails::HTML::Sanitizer#properly_encode` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:32`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` (191) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.3.1:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 1.2% |                 12 | `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (`gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`) ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (131) ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Integer#upto` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (`gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`) ← `Loofah::Scrubber#traverse` (80) ← `Loofah::ScrubBehavior::Node#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:32`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (52) ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Integer#upto` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:52`) ← `Loofah::ScrubBehavior::Node#scrub!` (32) ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.3.1:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 1.1% |                 11 | `Nokogiri::XML::Node#content` ← `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` (`gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:299`) ← `Array#each` (`<internal:array>:219`) ← `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` (`gem:loofah-2.25.3:lib/loofah/html5/scrub.rb:299`) ← `Rails::HTML::PermitScrubber#scrub_attribute` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:162`) ← `Rails::HTML::PermitScrubber#scrub_attributes` (112) ← `Array#each` (`<internal:array>:219`) ← `Rails::HTML::PermitScrubber#scrub_attributes` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/scrubbers.rb:112`) ← `Rails::HTML::PermitScrubber#scrub` (66) ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (`gem:loofah-2.25.3:lib/loofah/scrubber.rb:131`) ← `Loofah::Scrubber#traverse` (80) ← `Loofah::ScrubBehavior::Node#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:32`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (52) ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Integer#upto` ← `Nokogiri::XML::NodeSet#each` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node_set.rb:233`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`gem:loofah-2.25.3:lib/loofah/concerns.rb:52`) ← `Loofah::ScrubBehavior::Node#scrub!` (32) ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:160`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` (39) ← `ActionView::Helpers::SanitizeHelper#sanitize` (`gem:actionview-8.1.3.1:lib/action_view/helpers/sanitize_helper.rb:117`) ← `#<Class:0x0000ffff763953c0>#_app_views_statuses_index_html_erb__1578000808602169048_3128` (`app/views/statuses/index.html.erb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
