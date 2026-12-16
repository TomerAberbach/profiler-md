# CPU sample profile

Collected 5,802 samples.

| Category          |     % | CPU samples |
| ----------------- | ----: | ----------: |
| Third-party       | 36.1% |       2,092 |
| Native            | 33.5% |       1,944 |
| Garbage collector | 24.7% |       1,434 |
| Unknown           |  2.3% |         132 |
| Standard library  |  1.8% |         107 |
| Ours              |  1.6% |          93 |

Paths starting with `./` or `../` are relative to `/src/app/`.

The cost of recursive calls may be overcounted.

## Hottest functions

### Self CPU samples

Functions with the most samples collected within the function body, excluding callees.

|     % | CPU samples | Function                                                                                   | Location                                                                                               |
| ----: | ----------: | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| 13.1% |         761 | `(sweeping)`                                                                               | `<unknown>`                                                                                            |
| 11.6% |         672 | `(marking)`                                                                                | `<unknown>`                                                                                            |
|  3.8% |         218 | `Nokogiri::Gumbo.fragment`                                                                 | `<unknown>`                                                                                            |
|  3.3% |         192 | `Module#extend_object`                                                                     | `<unknown>`                                                                                            |
|  2.6% |         148 | `Nokogiri::HTML4::Document.new`                                                            | `<unknown>`                                                                                            |
|  2.3% |         132 | `(no call stack)`                                                                          | `<unknown>`                                                                                            |
|  2.1% |         123 | `Nokogiri::XML::Node#html_standard_serialize`                                              | `<unknown>`                                                                                            |
|  2.0% |         114 | `Digest::Base#<<`                                                                          | `<unknown>`                                                                                            |
|  1.8% |         107 | `Nokogiri::XML::Document#decorate`                                                         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410`            |
|  1.3% |          78 | `Nokogiri::XML::Node#children`                                                             | `<unknown>`                                                                                            |
|  1.2% |          72 | `Nokogiri::XML::NodeSet#each`                                                              | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233`            |
|  1.2% |          67 | `String#gsub!`                                                                             | `<unknown>`                                                                                            |
|  1.0% |          59 | `Regexp#match?`                                                                            | `<unknown>`                                                                                            |
|  0.9% |          55 | `String#gsub`                                                                              | `<unknown>`                                                                                            |
|  0.9% |          54 | `Nokogiri::HTML5::Node#write_to`                                                           | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:39`               |
|  0.8% |          49 | `Array#each`                                                                               | `<internal:array>:219`                                                                                 |
|  0.8% |          49 | `ActionView::OutputBuffer#<<`                                                              | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/buffers.rb:42`                              |
|  0.8% |          46 | `Class#new`                                                                                | `<unknown>`                                                                                            |
|  0.8% |          46 | `Nokogiri::HTML5::DocumentFragment#initialize`                                             | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:146` |
|  0.8% |          46 | `#<Class:0x0000ffff703cd168>#_app_views_statuses_index_html_erb__2484631594088446605_3120` | `./app/views/statuses/index.html.erb`                                                                  |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Third-party

|    % | CPU samples | Function                                                           | Location                                                                                                |
| ---: | ----------: | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| 1.8% |         107 | `Nokogiri::XML::Document#decorate`                                 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410`             |
| 1.2% |          72 | `Nokogiri::XML::NodeSet#each`                                      | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233`             |
| 0.9% |          54 | `Nokogiri::HTML5::Node#write_to`                                   | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:39`                |
| 0.8% |          49 | `ActionView::OutputBuffer#<<`                                      | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/buffers.rb:42`                               |
| 0.8% |          46 | `Nokogiri::HTML5::DocumentFragment#initialize`                     | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:146`  |
| 0.7% |          38 | `I18n::Backend::Fallbacks#translate`                               | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`                                   |
| 0.5% |          31 | `Nokogiri::XML::Document#decorators`                               | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:369`             |
| 0.5% |          31 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!`           | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:299`                                    |
| 0.5% |          30 | `Nokogiri::XML::NodeSet#to_html`                                   | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:343`             |
| 0.5% |          28 | `Nokogiri::XML::Node#attributes`                                   | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:737`                 |
| 0.4% |          26 | `Loofah::Scrubber#traverse_conditionally_bottom_up`                | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb:131`                                       |
| 0.4% |          25 | `Rails::HTML::Sanitizer#properly_encode`                           | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:32`                      |
| 0.4% |          21 | `Loofah::ScrubBehavior.resolve_scrubber`                           | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:59`                                        |
| 0.4% |          21 | `Loofah::HTML5::Scrub.cdata_needs_escaping?`                       | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:320`                                    |
| 0.3% |          20 | `Nokogiri::XML::DocumentFragment.new`                              | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb:42`     |
| 0.3% |          19 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb:155` |
| 0.3% |          19 | `ActionDispatch::Journey::Format#evaluate`                         | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/visitors.rb:39`                  |
| 0.3% |          19 | `I18n::Config#default_locale`                                      | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/config.rb:64`                                              |
| 0.3% |          18 | `Rails::HTML::PermitScrubber#scrub_attributes`                     | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:112`                     |
| 0.3% |          18 | `ActionView::Helpers::TagHelper::TagBuilder#tag_options`           | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/tag_helper.rb:235`                   |

##### Native

|    % | CPU samples | Function                                      | Location    |
| ---: | ----------: | --------------------------------------------- | ----------- |
| 3.8% |         218 | `Nokogiri::Gumbo.fragment`                    | `<unknown>` |
| 3.3% |         192 | `Module#extend_object`                        | `<unknown>` |
| 2.6% |         148 | `Nokogiri::HTML4::Document.new`               | `<unknown>` |
| 2.1% |         123 | `Nokogiri::XML::Node#html_standard_serialize` | `<unknown>` |
| 2.0% |         114 | `Digest::Base#<<`                             | `<unknown>` |
| 1.3% |          78 | `Nokogiri::XML::Node#children`                | `<unknown>` |
| 1.2% |          67 | `String#gsub!`                                | `<unknown>` |
| 1.0% |          59 | `Regexp#match?`                               | `<unknown>` |
| 0.9% |          55 | `String#gsub`                                 | `<unknown>` |
| 0.8% |          46 | `Class#new`                                   | `<unknown>` |
| 0.8% |          45 | `String#split`                                | `<unknown>` |
| 0.8% |          44 | `Hash#each`                                   | `<unknown>` |
| 0.6% |          34 | `String.new`                                  | `<unknown>` |
| 0.5% |          31 | `Kernel#dup`                                  | `<unknown>` |
| 0.5% |          31 | `Hash#merge`                                  | `<unknown>` |
| 0.5% |          29 | `String#encode`                               | `<unknown>` |
| 0.5% |          27 | `Array#join`                                  | `<unknown>` |
| 0.4% |          22 | `Kernel.require`                              | `<unknown>` |
| 0.3% |          20 | `String#initialize`                           | `<unknown>` |
| 0.3% |          19 | `Kernel#extend`                               | `<unknown>` |

##### Garbage collector

|     % | CPU samples | Function              | Location    |
| ----: | ----------: | --------------------- | ----------- |
| 13.1% |         761 | `(sweeping)`          | `<unknown>` |
| 11.6% |         672 | `(marking)`           | `<unknown>` |
| <0.1% |           1 | `(garbage collector)` | `<unknown>` |

##### Unknown

|    % | CPU samples | Function          | Location    |
| ---: | ----------: | ----------------- | ----------- |
| 2.3% |         132 | `(no call stack)` | `<unknown>` |

##### Standard library

|     % | CPU samples | Function                                     | Location                                            |
| ----: | ----------: | -------------------------------------------- | --------------------------------------------------- |
|  0.8% |          49 | `Array#each`                                 | `<internal:array>:219`                              |
|  0.3% |          18 | `Set#include?`                               | `/usr/local/lib/ruby/3.4.0/set.rb:396`              |
|  0.1% |           6 | `Gem::Version#<=>`                           | `/usr/local/lib/ruby/3.4.0/rubygems/version.rb:360` |
|  0.1% |           4 | `Array#select`                               | `<internal:array>:262`                              |
|  0.1% |           4 | `Singleton::SingletonClassMethods#instance`  | `/usr/local/lib/ruby/3.4.0/singleton.rb:126`        |
|  0.1% |           3 | `Kernel#tap`                                 | `<internal:kernel>:89`                              |
|  0.1% |           3 | `Gem::Version.new`                           | `/usr/local/lib/ruby/3.4.0/rubygems/version.rb:203` |
| <0.1% |           2 | `Random::Formatter#urlsafe_base64`           | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:146` |
| <0.1% |           2 | `MonitorMixin::ConditionVariable#broadcast`  | `/usr/local/lib/ruby/3.4.0/monitor.rb:139`          |
| <0.1% |           2 | `Delegator#!`                                | `/usr/local/lib/ruby/3.4.0/delegate.rb:180`         |
| <0.1% |           2 | `Kernel#Float`                               | `<internal:kernel>:193`                             |
| <0.1% |           1 | `Array#map`                                  | `<internal:array>:237`                              |
| <0.1% |           1 | `block (2 levels) in replace_require`        | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb:73`      |
| <0.1% |           1 | `Gem::BUNDLED_GEMS.warning?`                 | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb:132`     |
| <0.1% |           1 | `MonitorMixin#mon_synchronize`               | `/usr/local/lib/ruby/3.4.0/monitor.rb:200`          |
| <0.1% |           1 | `Random::Formatter#uuid`                     | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:170` |
| <0.1% |           1 | `block (3 levels) in <class:Digest>`         | `/usr/local/lib/ruby/3.4.0/openssl/digest.rb:31`    |
| <0.1% |           1 | `MonitorMixin#mon_initialize`                | `/usr/local/lib/ruby/3.4.0/monitor.rb:229`          |
| <0.1% |           1 | `MonitorMixin#initialize`                    | `/usr/local/lib/ruby/3.4.0/monitor.rb:222`          |
| <0.1% |           1 | `MonitorMixin::ConditionVariable#initialize` | `/usr/local/lib/ruby/3.4.0/monitor.rb:146`          |

##### Ours

|     % | CPU samples | Function                                                                                         | Location                                     |
| ----: | ----------: | ------------------------------------------------------------------------------------------------ | -------------------------------------------- |
|  0.8% |          46 | `#<Class:0x0000ffff703cd168>#_app_views_statuses_index_html_erb__2484631594088446605_3120`       | `./app/views/statuses/index.html.erb`        |
|  0.6% |          37 | `#<Class:0x0000ffff9b4bd340>#_app_views_statuses_index_html_erb__167343027167617722_3120`        | `./app/views/statuses/index.html.erb`        |
|  0.1% |           5 | `#<Class:0x0000ffff703cd168>#_app_views_layouts_application_html_erb___3607548420806307437_3944` | `./app/views/layouts/application.html.erb`   |
|  0.1% |           4 | `#<Class:0x0000ffff9b4bd340>#_app_views_layouts_application_html_erb___4478112456313928940_3944` | `./app/views/layouts/application.html.erb`   |
| <0.1% |           1 | `StatusesController#index`                                                                       | `./app/controllers/statuses_controller.rb:4` |

#### Lines

Lines with the largest contribution to each function's self samples.

##### `Nokogiri::XML::Document#decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410`)

|    % | CPU samples | Location                                                                                    |
| ---: | ----------: | ------------------------------------------------------------------------------------------- |
| 4.7% |           5 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:413` |
| 1.9% |           2 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:411` |
| 0.9% |           1 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:416` |

##### `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233`)

|    % | CPU samples | Location                                                                                    |
| ---: | ----------: | ------------------------------------------------------------------------------------------- |
| 6.9% |           5 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:234` |
| 1.4% |           1 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:237` |

##### `Nokogiri::HTML5::Node#write_to` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:39`)

|    % | CPU samples | Location                                                                                 |
| ---: | ----------: | ---------------------------------------------------------------------------------------- |
| 1.9% |           1 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:44` |

##### `Array#each` (`<internal:array>:219`)

|    % | CPU samples | Location               |
| ---: | ----------: | ---------------------- |
| 4.1% |           2 | `<internal:array>:228` |
| 2.0% |           1 | `<internal:array>:222` |

##### `Nokogiri::HTML5::DocumentFragment#initialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:146`)

|    % | CPU samples | Location                                                                                               |
| ---: | ----------: | ------------------------------------------------------------------------------------------------------ |
| 2.2% |           1 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:147` |

##### `I18n::Backend::Fallbacks#translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`)

|    % | CPU samples | Location                                                              |
| ---: | ----------: | --------------------------------------------------------------------- |
| 5.3% |           2 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:57` |
| 2.6% |           1 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:54` |

##### `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:299`)

|    % | CPU samples | Location                                                             |
| ---: | ----------: | -------------------------------------------------------------------- |
| 3.2% |           1 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:302` |
| 3.2% |           1 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:303` |

##### `Nokogiri::XML::NodeSet#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:343`)

|    % | CPU samples | Location                                                                                    |
| ---: | ----------: | ------------------------------------------------------------------------------------------- |
| 6.7% |           2 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:344` |

##### `Nokogiri::XML::Node#attributes` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:737`)

|    % | CPU samples | Location                                                                                |
| ---: | ----------: | --------------------------------------------------------------------------------------- |
| 7.1% |           2 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:738` |

##### `Rails::HTML::Sanitizer#properly_encode` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:32`)

|    % | CPU samples | Location                                                                           |
| ---: | ----------: | ---------------------------------------------------------------------------------- |
| 4.0% |           1 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:33` |

##### `Loofah::HTML5::Scrub.cdata_needs_escaping?` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:320`)

|    % | CPU samples | Location                                                             |
| ---: | ----------: | -------------------------------------------------------------------- |
| 4.8% |           1 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:322` |

##### `ActionDispatch::Journey::Format#evaluate` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/visitors.rb:39`)

|     % | CPU samples | Location                                                                               |
| ----: | ----------: | -------------------------------------------------------------------------------------- |
| 10.5% |           2 | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/visitors.rb:46` |

##### `Rails::HTML::PermitScrubber#scrub_attributes` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:112`)

|    % | CPU samples | Location                                                                            |
| ---: | ----------: | ----------------------------------------------------------------------------------- |
| 5.6% |           1 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:114` |

##### `ActionView::Helpers::TagHelper::TagBuilder#tag_options` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/tag_helper.rb:235`)

|    % | CPU samples | Location                                                                              |
| ---: | ----------: | ------------------------------------------------------------------------------------- |
| 5.6% |           1 | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/tag_helper.rb:239` |

##### `#<Class:0x0000ffff703cd168>#_app_views_layouts_application_html_erb___3607548420806307437_3944` (`./app/views/layouts/application.html.erb`)

|     % | CPU samples | Location                                     |
| ----: | ----------: | -------------------------------------------- |
| 20.0% |           1 | `./app/views/layouts/application.html.erb:1` |

##### `Array#select` (`<internal:array>:262`)

|     % | CPU samples | Location               |
| ----: | ----------: | ---------------------- |
| 25.0% |           1 | `<internal:array>:271` |

##### `Kernel#tap` (`<internal:kernel>:89`)

|     % | CPU samples | Location               |
| ----: | ----------: | ---------------------- |
| 33.3% |           1 | `<internal:kernel>:91` |

##### `Random::Formatter#urlsafe_base64` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb:146`)

|     % | CPU samples | Location                                            |
| ----: | ----------: | --------------------------------------------------- |
| 50.0% |           1 | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:148` |

##### `MonitorMixin::ConditionVariable#broadcast` (`/usr/local/lib/ruby/3.4.0/monitor.rb:139`)

|     % | CPU samples | Location                                   |
| ----: | ----------: | ------------------------------------------ |
| 50.0% |           1 | `/usr/local/lib/ruby/3.4.0/monitor.rb:140` |
| 50.0% |           1 | `/usr/local/lib/ruby/3.4.0/monitor.rb:141` |

##### `block (2 levels) in replace_require` (`/usr/local/lib/ruby/3.4.0/bundled_gems.rb:73`)

|      % | CPU samples | Location                                       |
| -----: | ----------: | ---------------------------------------------- |
| 100.0% |           1 | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb:74` |

##### `MonitorMixin#mon_synchronize` (`/usr/local/lib/ruby/3.4.0/monitor.rb:200`)

|      % | CPU samples | Location                                   |
| -----: | ----------: | ------------------------------------------ |
| 100.0% |           1 | `/usr/local/lib/ruby/3.4.0/monitor.rb:201` |

### Total CPU samples

Functions with the most samples collected within the function and its callees.

|     % | CPU samples | Function                               | Location                                                                                          |
| ----: | ----------: | -------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 74.8% |       4,341 | `<top (required)>`                     | `./profile.rb`                                                                                    |
| 74.8% |       4,341 | `Kernel#load`                          | `<unknown>`                                                                                       |
| 74.8% |       4,341 | `block in <main>`                      | `./stackprof.rb:17`                                                                               |
| 74.8% |       4,341 | `StackProf.run`                        | `<unknown>`                                                                                       |
| 74.8% |       4,341 | `<main>`                               | `./stackprof.rb`                                                                                  |
| 74.4% |       4,317 | `Rails::Engine#call`                   | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/engine.rb:532`                                 |
| 74.3% |       4,309 | `ActionDispatch::AssumeSSL#call`       | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/assume_ssl.rb:18`       |
| 74.2% |       4,307 | `ActionDispatch::SSL#call`             | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb:88`              |
| 74.0% |       4,291 | `Rack::Sendfile#call`                  | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`                                      |
| 73.9% |       4,288 | `ActionDispatch::Static#call`          | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb:26`           |
| 73.6% |       4,270 | `ActionDispatch::Executor#call`        | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/executor.rb:13`         |
| 73.2% |       4,248 | `Rack::Runtime#call`                   | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`                                        |
| 73.2% |       4,247 | `Rack::MethodOverride#call`            | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19`                                |
| 73.2% |       4,246 | `ActionDispatch::RequestId#call`       | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb:31`       |
| 73.0% |       4,235 | `ActionDispatch::RemoteIp#call`        | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/remote_ip.rb:95`        |
| 73.0% |       4,233 | `Rails::Rack::Logger#call_app`         | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:33`                             |
| 72.9% |       4,232 | `Rails::Rack::Logger#call`             | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:20`                             |
| 72.9% |       4,232 | `Rails::Rack::SilenceRequest#call`     | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/silence_request.rb:27`                    |
| 72.5% |       4,205 | `ActionDispatch::ShowExceptions#call`  | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/show_exceptions.rb:31`  |
| 72.5% |       4,204 | `ActionDispatch::DebugExceptions#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/debug_exceptions.rb:30` |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Third-party

|     % | CPU samples | Function                                                 | Location                                                                                           |
| ----: | ----------: | -------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 74.4% |       4,317 | `Rails::Engine#call`                                     | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/engine.rb:532`                                  |
| 74.3% |       4,309 | `ActionDispatch::AssumeSSL#call`                         | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/assume_ssl.rb:18`        |
| 74.2% |       4,307 | `ActionDispatch::SSL#call`                               | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb:88`               |
| 74.0% |       4,291 | `Rack::Sendfile#call`                                    | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`                                       |
| 73.9% |       4,288 | `ActionDispatch::Static#call`                            | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb:26`            |
| 73.6% |       4,270 | `ActionDispatch::Executor#call`                          | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/executor.rb:13`          |
| 73.2% |       4,248 | `Rack::Runtime#call`                                     | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`                                         |
| 73.2% |       4,247 | `Rack::MethodOverride#call`                              | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19`                                 |
| 73.2% |       4,246 | `ActionDispatch::RequestId#call`                         | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb:31`        |
| 73.0% |       4,235 | `ActionDispatch::RemoteIp#call`                          | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/remote_ip.rb:95`         |
| 73.0% |       4,233 | `Rails::Rack::Logger#call_app`                           | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:33`                              |
| 72.9% |       4,232 | `Rails::Rack::Logger#call`                               | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:20`                              |
| 72.9% |       4,232 | `Rails::Rack::SilenceRequest#call`                       | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/silence_request.rb:27`                     |
| 72.5% |       4,205 | `ActionDispatch::ShowExceptions#call`                    | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/show_exceptions.rb:31`   |
| 72.5% |       4,204 | `ActionDispatch::DebugExceptions#call`                   | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/debug_exceptions.rb:30`  |
| 72.4% |       4,202 | `ActionDispatch::Callbacks#call`                         | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/callbacks.rb:28`         |
| 72.3% |       4,197 | `ActionDispatch::Cookies#call`                           | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb:706`          |
| 71.8% |       4,168 | `Rack::Session::Abstract::Persisted#call`                | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267`                    |
| 71.8% |       4,167 | `Rack::Session::Abstract::Persisted#context`             | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:271`                    |
| 70.1% |       4,068 | `ActionDispatch::ContentSecurityPolicy::Middleware#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/content_security_policy.rb:37` |

##### Native

|     % | CPU samples | Function                                      | Location    |
| ----: | ----------: | --------------------------------------------- | ----------- |
| 74.8% |       4,341 | `Kernel#load`                                 | `<unknown>` |
| 74.8% |       4,341 | `StackProf.run`                               | `<unknown>` |
| 59.7% |       3,466 | `Kernel#public_send`                          | `<unknown>` |
| 18.4% |       1,066 | `Integer#upto`                                | `<unknown>` |
|  6.7% |         390 | `Hash#each`                                   | `<unknown>` |
|  4.7% |         273 | `Nokogiri::XML::Node#children`                | `<unknown>` |
|  4.6% |         269 | `Nokogiri::Gumbo.fragment`                    | `<unknown>` |
|  4.4% |         253 | `Kernel#catch`                                | `<unknown>` |
|  3.7% |         214 | `Kernel#extend`                               | `<unknown>` |
|  3.4% |         196 | `Nokogiri::HTML4::Document.new`               | `<unknown>` |
|  3.3% |         192 | `Module#extend_object`                        | `<unknown>` |
|  3.2% |         184 | `Class#new`                                   | `<unknown>` |
|  2.1% |         123 | `Nokogiri::XML::Node#html_standard_serialize` | `<unknown>` |
|  2.0% |         116 | `Hash#fetch`                                  | `<unknown>` |
|  2.0% |         114 | `Digest::Base#<<`                             | `<unknown>` |
|  1.5% |          87 | `Nokogiri::XML::Node#attribute_nodes`         | `<unknown>` |
|  1.4% |          84 | `Nokogiri::XML::DocumentFragment.native_new`  | `<unknown>` |
|  1.2% |          72 | `Hash#each_pair`                              | `<unknown>` |
|  1.2% |          68 | `String#gsub!`                                | `<unknown>` |
|  1.1% |          61 | `String#gsub`                                 | `<unknown>` |

##### Garbage collector

|     % | CPU samples | Function              | Location    |
| ----: | ----------: | --------------------- | ----------- |
| 24.7% |       1,432 | `(garbage collector)` | `<unknown>` |
| 13.1% |         761 | `(sweeping)`          | `<unknown>` |
| 11.6% |         672 | `(marking)`           | `<unknown>` |

##### Unknown

|    % | CPU samples | Function          | Location    |
| ---: | ----------: | ----------------- | ----------- |
| 2.3% |         132 | `(no call stack)` | `<unknown>` |

##### Standard library

|     % | CPU samples | Function                                    | Location                                            |
| ----: | ----------: | ------------------------------------------- | --------------------------------------------------- |
| 69.4% |       4,025 | `Array#each`                                | `<internal:array>:219`                              |
|  0.5% |          30 | `block (2 levels) in replace_require`       | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb:73`      |
|  0.4% |          24 | `Kernel#tap`                                | `<internal:kernel>:89`                              |
|  0.3% |          18 | `Set#include?`                              | `/usr/local/lib/ruby/3.4.0/set.rb:396`              |
|  0.3% |          17 | `OpenSSL::HMAC.digest`                      | `/usr/local/lib/ruby/3.4.0/openssl/hmac.rb:35`      |
|  0.3% |          16 | `MonitorMixin#mon_synchronize`              | `/usr/local/lib/ruby/3.4.0/monitor.rb:200`          |
|  0.1% |           8 | `Integer#times`                             | `<internal:numeric>:250`                            |
|  0.1% |           6 | `block (3 levels) in <class:Digest>`        | `/usr/local/lib/ruby/3.4.0/openssl/digest.rb:31`    |
|  0.1% |           6 | `Gem::Version#<=>`                          | `/usr/local/lib/ruby/3.4.0/rubygems/version.rb:360` |
|  0.1% |           5 | `Array#select`                              | `<internal:array>:262`                              |
|  0.1% |           5 | `Random::Formatter#random_bytes`            | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:72`  |
|  0.1% |           4 | `Random::Formatter#urlsafe_base64`          | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:146` |
|  0.1% |           4 | `Singleton::SingletonClassMethods#instance` | `/usr/local/lib/ruby/3.4.0/singleton.rb:126`        |
|  0.1% |           3 | `Gem::Version.new`                          | `/usr/local/lib/ruby/3.4.0/rubygems/version.rb:203` |
| <0.1% |           2 | `Array#map`                                 | `<internal:array>:237`                              |
| <0.1% |           2 | `OpenSSL::PKCS5.pbkdf2_hmac`                | `/usr/local/lib/ruby/3.4.0/openssl/pkcs5.rb:13`     |
| <0.1% |           2 | `Gem::BUNDLED_GEMS.warning?`                | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb:132`     |
| <0.1% |           2 | `Random::Formatter#uuid`                    | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:170` |
| <0.1% |           2 | `MonitorMixin#initialize`                   | `/usr/local/lib/ruby/3.4.0/monitor.rb:222`          |
| <0.1% |           2 | `MonitorMixin#new_cond`                     | `/usr/local/lib/ruby/3.4.0/monitor.rb:209`          |

##### Ours

|     % | CPU samples | Function                                                                                         | Location                                     |
| ----: | ----------: | ------------------------------------------------------------------------------------------------ | -------------------------------------------- |
| 74.8% |       4,341 | `<top (required)>`                                                                               | `./profile.rb`                               |
| 74.8% |       4,341 | `block in <main>`                                                                                | `./stackprof.rb:17`                          |
| 74.8% |       4,341 | `<main>`                                                                                         | `./stackprof.rb`                             |
| 28.6% |       1,660 | `#<Class:0x0000ffff703cd168>#_app_views_statuses_index_html_erb__2484631594088446605_3120`       | `./app/views/statuses/index.html.erb`        |
| 27.8% |       1,613 | `#<Class:0x0000ffff9b4bd340>#_app_views_statuses_index_html_erb__167343027167617722_3120`        | `./app/views/statuses/index.html.erb`        |
|  1.7% |          97 | `#<Class:0x0000ffff703cd168>#_app_views_layouts_application_html_erb___3607548420806307437_3944` | `./app/views/layouts/application.html.erb`   |
|  1.7% |          96 | `#<Class:0x0000ffff9b4bd340>#_app_views_layouts_application_html_erb___4478112456313928940_3944` | `./app/views/layouts/application.html.erb`   |
| <0.1% |           2 | `StatusesController#index`                                                                       | `./app/controllers/statuses_controller.rb:4` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise.

##### `<top (required)>` (`./profile.rb`)

|      % | CPU samples | Caller        | Location    |
| -----: | ----------: | ------------- | ----------- |
| 100.0% |       4,341 | `Kernel#load` | `<unknown>` |

##### `Kernel#load` (`<unknown>`)

|      % | CPU samples | Caller            | Location            |
| -----: | ----------: | ----------------- | ------------------- |
| 100.0% |       4,341 | `block in <main>` | `./stackprof.rb:17` |

##### `block in <main>` (`./stackprof.rb:17`)

|      % | CPU samples | Caller          | Location    |
| -----: | ----------: | --------------- | ----------- |
| 100.0% |       4,341 | `StackProf.run` | `<unknown>` |

##### `StackProf.run` (`<unknown>`)

|      % | CPU samples | Caller   | Location         |
| -----: | ----------: | -------- | ---------------- |
| 100.0% |       4,341 | `<main>` | `./stackprof.rb` |

##### `Rails::Engine#call` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/engine.rb:532`)

|      % | CPU samples | Caller             | Location       |
| -----: | ----------: | ------------------ | -------------- |
| 100.0% |       4,317 | `<top (required)>` | `./profile.rb` |

##### `ActionDispatch::AssumeSSL#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/assume_ssl.rb:18`)

|      % | CPU samples | Caller               | Location                                                          |
| -----: | ----------: | -------------------- | ----------------------------------------------------------------- |
| 100.0% |       4,309 | `Rails::Engine#call` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/engine.rb:532` |

##### `ActionDispatch::SSL#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb:88`)

|      % | CPU samples | Caller                           | Location                                                                                    |
| -----: | ----------: | -------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |       4,307 | `ActionDispatch::AssumeSSL#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/assume_ssl.rb:18` |
|   0.3% |          13 | `Kernel#tap`                     | `<internal:kernel>:89`                                                                      |

##### `Rack::Sendfile#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`)

|      % | CPU samples | Caller                     | Location                                                                             |
| -----: | ----------: | -------------------------- | ------------------------------------------------------------------------------------ |
| 100.0% |       4,291 | `ActionDispatch::SSL#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb:88` |

##### `ActionDispatch::Static#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb:26`)

|      % | CPU samples | Caller                | Location                                                     |
| -----: | ----------: | --------------------- | ------------------------------------------------------------ |
| 100.0% |       4,288 | `Rack::Sendfile#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130` |

##### `ActionDispatch::Executor#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/executor.rb:13`)

|     % | CPU samples | Caller                        | Location                                                                                |
| ----: | ----------: | ----------------------------- | --------------------------------------------------------------------------------------- |
| 99.7% |       4,258 | `ActionDispatch::Static#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb:26` |
|  0.3% |          12 | `Rack::BodyProxy#close`       | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb:28`                           |

##### `Rack::Runtime#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`)

|      % | CPU samples | Caller                          | Location                                                                                  |
| -----: | ----------: | ------------------------------- | ----------------------------------------------------------------------------------------- |
| 100.0% |       4,248 | `ActionDispatch::Executor#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/executor.rb:13` |

##### `Rack::MethodOverride#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19`)

|      % | CPU samples | Caller               | Location                                                   |
| -----: | ----------: | -------------------- | ---------------------------------------------------------- |
| 100.0% |       4,247 | `Rack::Runtime#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22` |

##### `ActionDispatch::RequestId#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb:31`)

|      % | CPU samples | Caller                      | Location                                                           |
| -----: | ----------: | --------------------------- | ------------------------------------------------------------------ |
| 100.0% |       4,246 | `Rack::MethodOverride#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19` |
|  <0.1% |           1 | `Kernel#tap`                | `<internal:kernel>:89`                                             |

##### `ActionDispatch::RemoteIp#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/remote_ip.rb:95`)

|      % | CPU samples | Caller                           | Location                                                                                    |
| -----: | ----------: | -------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |       4,235 | `ActionDispatch::RequestId#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb:31` |

##### `Rails::Rack::Logger#call_app` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:33`)

|     % | CPU samples | Caller                     | Location                                                              |
| ----: | ----------: | -------------------------- | --------------------------------------------------------------------- |
| 99.8% |       4,224 | `Rails::Rack::Logger#call` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:20` |
|  0.2% |           9 | `Rack::BodyProxy#close`    | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb:28`         |

##### `Rails::Rack::Logger#call` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:20`)

|      % | CPU samples | Caller                             | Location                                                                       |
| -----: | ----------: | ---------------------------------- | ------------------------------------------------------------------------------ |
| 100.0% |       4,232 | `Rails::Rack::SilenceRequest#call` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/silence_request.rb:27` |

##### `Rails::Rack::SilenceRequest#call` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/silence_request.rb:27`)

|      % | CPU samples | Caller                          | Location                                                                                   |
| -----: | ----------: | ------------------------------- | ------------------------------------------------------------------------------------------ |
| 100.0% |       4,232 | `ActionDispatch::RemoteIp#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/remote_ip.rb:95` |

##### `ActionDispatch::ShowExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/show_exceptions.rb:31`)

|      % | CPU samples | Caller                         | Location                                                              |
| -----: | ----------: | ------------------------------ | --------------------------------------------------------------------- |
| 100.0% |       4,205 | `Rails::Rack::Logger#call_app` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:33` |

##### `ActionDispatch::DebugExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/debug_exceptions.rb:30`)

|      % | CPU samples | Caller                                | Location                                                                                         |
| -----: | ----------: | ------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |       4,204 | `ActionDispatch::ShowExceptions#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/show_exceptions.rb:31` |

##### `ActionDispatch::Callbacks#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/callbacks.rb:28`)

|      % | CPU samples | Caller                                 | Location                                                                                          |
| -----: | ----------: | -------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 100.0% |       4,202 | `ActionDispatch::DebugExceptions#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/debug_exceptions.rb:30` |

##### `ActionDispatch::Cookies#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb:706`)

|      % | CPU samples | Caller                           | Location                                                                                   |
| -----: | ----------: | -------------------------------- | ------------------------------------------------------------------------------------------ |
| 100.0% |       4,197 | `ActionDispatch::Callbacks#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/callbacks.rb:28` |

##### `Rack::Session::Abstract::Persisted#call` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267`)

|      % | CPU samples | Caller                         | Location                                                                                  |
| -----: | ----------: | ------------------------------ | ----------------------------------------------------------------------------------------- |
| 100.0% |       4,168 | `ActionDispatch::Cookies#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb:706` |

##### `Rack::Session::Abstract::Persisted#context` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:271`)

|      % | CPU samples | Caller                                    | Location                                                                        |
| -----: | ----------: | ----------------------------------------- | ------------------------------------------------------------------------------- |
| 100.0% |       4,167 | `Rack::Session::Abstract::Persisted#call` | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267` |

##### `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/content_security_policy.rb:37`)

|      % | CPU samples | Caller                                       | Location                                                                        |
| -----: | ----------: | -------------------------------------------- | ------------------------------------------------------------------------------- |
| 100.0% |       4,068 | `Rack::Session::Abstract::Persisted#context` | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:271` |

##### `Array#each` (`<internal:array>:219`)

|     % | CPU samples | Caller                                                                                     | Location                                                                                    |
| ----: | ----------: | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 96.6% |       3,890 | `ActionDispatch::Journey::Router#recognize`                                                | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb:43`        |
| 41.5% |       1,670 | `#<Class:0x0000ffff703cd168>#_app_views_statuses_index_html_erb__2484631594088446605_3120` | `./app/views/statuses/index.html.erb`                                                       |
| 39.9% |       1,607 | `#<Class:0x0000ffff9b4bd340>#_app_views_statuses_index_html_erb__167343027167617722_3120`  | `./app/views/statuses/index.html.erb`                                                       |
|  6.7% |         269 | `Rails::HTML::PermitScrubber#scrub_attributes`                                             | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:112`         |
|  5.6% |         227 | `Nokogiri::XML::Document#decorate`                                                         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |

##### `Kernel#public_send` (`<unknown>`)

|      % | CPU samples | Caller                                                            | Location                                                                                 |
| -----: | ----------: | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| 100.0% |       3,466 | `ActionView::Base#_run`                                           | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb:264`                  |
|  16.0% |         553 | `ActionView::Helpers::NumberHelper#delegate_number_helper_method` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/number_helper.rb:130` |

##### `#<Class:0x0000ffff703cd168>#_app_views_statuses_index_html_erb__2484631594088446605_3120` (`./app/views/statuses/index.html.erb`)

|      % | CPU samples | Caller               | Location               |
| -----: | ----------: | -------------------- | ---------------------- |
| 100.2% |       1,664 | `Array#each`         | `<internal:array>:219` |
| 100.0% |       1,660 | `Kernel#public_send` | `<unknown>`            |

##### `#<Class:0x0000ffff9b4bd340>#_app_views_statuses_index_html_erb__167343027167617722_3120` (`./app/views/statuses/index.html.erb`)

|      % | CPU samples | Caller               | Location               |
| -----: | ----------: | -------------------- | ---------------------- |
| 100.0% |       1,613 | `Kernel#public_send` | `<unknown>`            |
|  99.4% |       1,603 | `Array#each`         | `<internal:array>:219` |

##### `(garbage collector)` (`<unknown>`)

|    % | CPU samples | Caller                                                  | Location                                                                           |
| ---: | ----------: | ------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 0.1% |           1 | `ActionView::RoutingUrlFor#optimize_routes_generation?` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/routing_url_for.rb:134` |

##### `Integer#upto` (`<unknown>`)

|      % | CPU samples | Caller                        | Location                                                                                    |
| -----: | ----------: | ----------------------------- | ------------------------------------------------------------------------------------------- |
| 109.7% |       1,169 | `Nokogiri::XML::NodeSet#each` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233` |

##### `(sweeping)` (`<unknown>`)

|     % | CPU samples | Caller                                                        | Location                                                                                   |
| ----: | ----------: | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 99.7% |         759 | `(garbage collector)`                                         | `<unknown>`                                                                                |
|  0.1% |           1 | `ActionDispatch::Routing::UrlFor#optimize_routes_generation?` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/url_for.rb:227`     |
|  0.1% |           1 | `Hash#symbolize_keys`                                         | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/core_ext/hash/keys.rb:27` |

##### `(marking)` (`<unknown>`)

|      % | CPU samples | Caller                | Location    |
| -----: | ----------: | --------------------- | ----------- |
| 100.0% |         672 | `(garbage collector)` | `<unknown>` |

##### `Hash#each` (`<unknown>`)

|     % | CPU samples | Caller                                            | Location                                                                                      |
| ----: | ----------: | ------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 92.3% |         360 | `Nokogiri::XML::Document#decorate`                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410`   |
|  4.9% |          19 | `ActionDispatch::Cookies::CookieJar#write`        | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb:429`     |
|  1.3% |           5 | `ActiveSupport::Notifications::Fanout#groups_for` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/fanout.rb:196` |
|  1.0% |           4 | `ActiveSupport::ParameterFilter#call`             | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/parameter_filter.rb:125`     |
|  0.3% |           1 | `Enumerable#map`                                  | `<unknown>`                                                                                   |

##### `Nokogiri::XML::Node#children` (`<unknown>`)

|     % | CPU samples | Caller                                              | Location                                                                                             |
| ----: | ----------: | --------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| 42.1% |         115 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb:131`                                    |
| 17.6% |          48 | `Nokogiri::XML::DocumentFragment#to_html`           | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb:138` |

##### `Nokogiri::Gumbo.fragment` (`<unknown>`)

|      % | CPU samples | Caller                                         | Location                                                                                               |
| -----: | ----------: | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| 100.0% |         269 | `Nokogiri::HTML5::DocumentFragment#initialize` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:146` |

##### `Kernel#catch` (`<unknown>`)

|     % | CPU samples | Caller                                                            | Location                                                                           |
| ----: | ----------: | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 96.0% |         243 | `I18n::Base#translate_key`                                        | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:422`                               |
| 57.7% |         146 | `I18n::Backend::Fallbacks#translate`                              | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`              |
|  4.0% |          10 | `ActiveSupport::Callbacks::CallbackChain::DefaultTerminator#call` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb:666` |
|  3.2% |           8 | `I18n::Backend::Fallbacks#resolve_entry`                          | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:75`              |

##### `Kernel#extend` (`<unknown>`)

|      % | CPU samples | Caller                             | Location                                                                                    |
| -----: | ----------: | ---------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |         214 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |

##### `Nokogiri::HTML4::Document.new` (`<unknown>`)

|      % | CPU samples | Caller                                             | Location                                                          |
| -----: | ----------: | -------------------------------------------------- | ----------------------------------------------------------------- |
| 100.0% |         196 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:171` |

##### `Module#extend_object` (`<unknown>`)

|      % | CPU samples | Caller          | Location    |
| -----: | ----------: | --------------- | ----------- |
| 100.0% |         192 | `Kernel#extend` | `<unknown>` |

##### `Class#new` (`<unknown>`)

|     % | CPU samples | Caller                                                 | Location                                                                                                |
| ----: | ----------: | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| 24.5% |          45 | `ActionDispatch::Cookies::ChainedCookieJars#encrypted` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb:274`               |
|  7.6% |          14 | `ActiveSupport::NumberHelper::NumberConverter.convert` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb:120` |
|  7.6% |          14 | `OpenSSL::HMAC.digest`                                 | `/usr/local/lib/ruby/3.4.0/openssl/hmac.rb:35`                                                          |
|  5.4% |          10 | `Rails::HTML::Concern::Scrubber::SafeList#scrub`       | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:160`                     |
|  5.4% |          10 | `ActionView::ViewPaths#lookup_context`                 | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/view_paths.rb:88`                            |

##### `Nokogiri::XML::Node#html_standard_serialize` (`<unknown>`)

|      % | CPU samples | Caller                           | Location                                                                                 |
| -----: | ----------: | -------------------------------- | ---------------------------------------------------------------------------------------- |
| 100.0% |         123 | `Nokogiri::HTML5::Node#write_to` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:39` |

##### `Hash#fetch` (`<unknown>`)

|     % | CPU samples | Caller                                                                      | Location                                                                                                                       |
| ----: | ----------: | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| 88.8% |         103 | `Rack::Request::Env#fetch_header`                                           | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/request.rb:111`                                                                    |
| 60.3% |          70 | `ActionController::RequestForgeryProtection#real_csrf_token`                | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/request_forgery_protection.rb:575`                      |
| 52.6% |          61 | `ActionDispatch::Request::Session::Options#id`                              | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/request/session.rb:65`                                          |
|  2.6% |           3 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#delimiter_pattern` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_to_delimited_converter.rb:40`            |
|  1.7% |           2 | `Concurrent::Collection::NonConcurrentMapBackend#get_or_default`            | `/usr/local/bundle/gems/concurrent-ruby-1.3.8/lib/concurrent-ruby/concurrent/collection/map/non_concurrent_map_backend.rb:110` |

##### `Digest::Base#<<` (`<unknown>`)

|      % | CPU samples | Caller                   | Location                                                |
| -----: | ----------: | ------------------------ | ------------------------------------------------------- |
| 100.0% |         114 | `Rack::ETag#digest_body` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb:61` |

##### `#<Class:0x0000ffff703cd168>#_app_views_layouts_application_html_erb___3607548420806307437_3944` (`./app/views/layouts/application.html.erb`)

|      % | CPU samples | Caller               | Location    |
| -----: | ----------: | -------------------- | ----------- |
| 100.0% |          97 | `Kernel#public_send` | `<unknown>` |

##### `#<Class:0x0000ffff9b4bd340>#_app_views_layouts_application_html_erb___4478112456313928940_3944` (`./app/views/layouts/application.html.erb`)

|      % | CPU samples | Caller               | Location    |
| -----: | ----------: | -------------------- | ----------- |
| 100.0% |          96 | `Kernel#public_send` | `<unknown>` |

##### `Nokogiri::XML::Node#attribute_nodes` (`<unknown>`)

|     % | CPU samples | Caller                                                   | Location                                                                                |
| ----: | ----------: | -------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 94.3% |          82 | `Rails::HTML::PermitScrubber#scrub_attributes`           | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:112`     |
|  3.4% |           3 | `Nokogiri::XML::Node#attributes`                         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:737` |
|  2.3% |           2 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:299`                    |

##### `Nokogiri::XML::DocumentFragment.native_new` (`<unknown>`)

|      % | CPU samples | Caller                                | Location                                                                                            |
| -----: | ----------: | ------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 100.0% |          84 | `Nokogiri::XML::DocumentFragment.new` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb:42` |

##### `Hash#each_pair` (`<unknown>`)

|     % | CPU samples | Caller                                                                 | Location                                                                                              |
| ----: | ----------: | ---------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 98.6% |          71 | `ActionView::Helpers::TagHelper::TagBuilder#tag_options`               | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/tag_helper.rb:235`                 |
|  1.4% |           1 | `ActiveSupport::HashWithIndifferentAccess#update_with_single_argument` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/hash_with_indifferent_access.rb:447` |

##### `String#gsub!` (`<unknown>`)

|     % | CPU samples | Caller                                                          | Location                                                                                                            |
| ----: | ----------: | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| 48.5% |          33 | `Loofah::HTML5::Scrub.allowed_uri?`                             | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:230`                                                |
| 45.6% |          31 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_to_delimited_converter.rb:17` |
|  5.9% |           4 | `URI._encode_uri_component`                                     | `/usr/local/bundle/gems/uri-1.1.3/lib/uri/common.rb:447`                                                            |

##### `String#gsub` (`<unknown>`)

|     % | CPU samples | Caller                                                      | Location                                                                                   |
| ----: | ----------: | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 67.2% |          41 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router/utils.rb:72` |
| 21.3% |          13 | `Loofah::HTML5::Scrub.decode_numeric_character_references`  | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:265`                       |
| 11.5% |           7 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!`    | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:299`                       |

##### `block (2 levels) in replace_require` (`/usr/local/lib/ruby/3.4.0/bundled_gems.rb:73`)

|      % | CPU samples | Caller           | Location                                                                   |
| -----: | ----------: | ---------------- | -------------------------------------------------------------------------- |
| 293.3% |          88 | `Kernel#require` | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/core_ext/kernel.rb:23` |

##### `Kernel#tap` (`<internal:kernel>:89`)

|     % | CPU samples | Caller                                                          | Location                                                                                      |
| ----: | ----------: | --------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 58.3% |          14 | `ActionDispatch::SSL#call`                                      | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb:88`          |
| 20.8% |           5 | `ActiveSupport::ExecutionWrapper.run!`                          | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/execution_wrapper.rb:66`     |
|  8.3% |           2 | `ActionDispatch::RequestId#call`                                | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb:31`   |
|  8.3% |           2 | `ActionDispatch::Cookies::AbstractCookieJar#cookie_metadata`    | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb:548`     |
|  4.2% |           1 | `ActionController::DefaultHeaders::ClassMethods#make_response!` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/default_headers.rb:14` |

##### `Set#include?` (`/usr/local/lib/ruby/3.4.0/set.rb:396`)

|     % | CPU samples | Caller                                                   | Location                                                                           |
| ----: | ----------: | -------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 38.9% |           7 | `Loofah::HTML5::Scrub.scrub_attribute_value`             | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:110`               |
| 27.8% |           5 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:299`               |
| 16.7% |           3 | `Loofah::HTML5::Scrub.allowed_uri?`                      | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:230`               |
| 11.1% |           2 | `I18n::Base#locale_available?`                           | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:405`                               |
|  5.6% |           1 | `ActiveSupport::Delegation.generate`                     | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/delegation.rb:21` |

##### `OpenSSL::HMAC.digest` (`/usr/local/lib/ruby/3.4.0/openssl/hmac.rb:35`)

|      % | CPU samples | Caller                                                       | Location                                                                                                  |
| -----: | ----------: | ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| 100.0% |          17 | `ActionController::RequestForgeryProtection#csrf_token_hmac` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/request_forgery_protection.rb:594` |

##### `MonitorMixin#mon_synchronize` (`/usr/local/lib/ruby/3.4.0/monitor.rb:200`)

|     % | CPU samples | Caller                             | Location                                                                             |
| ----: | ----------: | ---------------------------------- | ------------------------------------------------------------------------------------ |
| 75.0% |          12 | `ActionDispatch::Response#commit!` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/response.rb:233` |
| 25.0% |           4 | `ActionDispatch::Response#body=`   | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/response.rb:384` |

##### `Integer#times` (`<internal:numeric>:250`)

|      % | CPU samples | Caller                                                                                                     | Location                                                                                 |
| -----: | ----------: | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| 100.0% |           8 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#parameterize_args` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb:247` |

##### `block (3 levels) in <class:Digest>` (`/usr/local/lib/ruby/3.4.0/openssl/digest.rb:31`)

|      % | CPU samples | Caller      | Location    |
| -----: | ----------: | ----------- | ----------- |
| 100.0% |           6 | `Class#new` | `<unknown>` |

##### `Gem::Version#<=>` (`/usr/local/lib/ruby/3.4.0/rubygems/version.rb:360`)

|      % | CPU samples | Caller         | Location    |
| -----: | ----------: | -------------- | ----------- |
| 100.0% |           6 | `Comparable#<` | `<unknown>` |

##### `Array#select` (`<internal:array>:262`)

|     % | CPU samples | Caller                                                      | Location                                                                                  |
| ----: | ----------: | ----------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 80.0% |           4 | `ActionView::FileSystemResolver#filter_and_sort_by_details` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template/resolver.rb:180`      |
| 20.0% |           1 | `ActiveSupport::BroadcastLogger#method_missing`             | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/broadcast_logger.rb:222` |

##### `Random::Formatter#random_bytes` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb:72`)

|     % | CPU samples | Caller                                                  | Location                                                                                                  |
| ----: | ----------: | ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 40.0% |           2 | `Random::Formatter#urlsafe_base64`                      | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:146`                                                       |
| 20.0% |           1 | `ActionController::RequestForgeryProtection#mask_token` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/request_forgery_protection.rb:546` |
| 20.0% |           1 | `Random::Formatter#uuid`                                | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:170`                                                       |
| 20.0% |           1 | `Random::Formatter#hex`                                 | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:93`                                                        |

##### `Random::Formatter#urlsafe_base64` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb:146`)

|      % | CPU samples | Caller                                                           | Location                                                                                                  |
| -----: | ----------: | ---------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 100.0% |           4 | `ActionController::RequestForgeryProtection#generate_csrf_token` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/request_forgery_protection.rb:665` |

##### `Singleton::SingletonClassMethods#instance` (`/usr/local/lib/ruby/3.4.0/singleton.rb:126`)

|      % | CPU samples | Caller            | Location                                                                                    |
| -----: | ----------: | ----------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |           4 | `Nokogiri.jruby?` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/version/info.rb:216` |

##### `Gem::Version.new` (`/usr/local/lib/ruby/3.4.0/rubygems/version.rb:203`)

|      % | CPU samples | Caller                                        | Location                                                                              |
| -----: | ----------: | --------------------------------------------- | ------------------------------------------------------------------------------------- |
| 100.0% |           3 | `ActionDispatch::SSL#flag_cookies_as_secure!` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb:129` |

##### `Array#map` (`<internal:array>:237`)

|       % | CPU samples | Caller                                                    | Location                                                                                    |
| ------: | ----------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 1000.0% |          20 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/asset_tag_helper.rb:207` |
|  450.0% |           9 | `Rack::Utils.set_cookie_header`                           | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/utils.rb:376`                                   |
|  350.0% |           7 | `ActiveSupport::BroadcastLogger#dispatch`                 | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/broadcast_logger.rb:202`   |
|  100.0% |           2 | `ActionView::FileSystemResolver#_find_all`                | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template/resolver.rb:131`        |
|  100.0% |           2 | `Rails::Rack::Logger#compute_tags`                        | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:64`                       |

##### `OpenSSL::PKCS5.pbkdf2_hmac` (`/usr/local/lib/ruby/3.4.0/openssl/pkcs5.rb:13`)

|      % | CPU samples | Caller                                     | Location                                                                              |
| -----: | ----------: | ------------------------------------------ | ------------------------------------------------------------------------------------- |
| 100.0% |           2 | `ActiveSupport::KeyGenerator#generate_key` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/key_generator.rb:41` |

##### `Gem::BUNDLED_GEMS.warning?` (`/usr/local/lib/ruby/3.4.0/bundled_gems.rb:132`)

|      % | CPU samples | Caller                                | Location                                       |
| -----: | ----------: | ------------------------------------- | ---------------------------------------------- |
| 100.0% |           2 | `block (2 levels) in replace_require` | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb:73` |

##### `Random::Formatter#uuid` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb:170`)

|      % | CPU samples | Caller                                          | Location                                                                                    |
| -----: | ----------: | ----------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |           2 | `ActionDispatch::RequestId#internal_request_id` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb:46` |

##### `MonitorMixin#initialize` (`/usr/local/lib/ruby/3.4.0/monitor.rb:222`)

|      % | CPU samples | Caller                                | Location                                                                             |
| -----: | ----------: | ------------------------------------- | ------------------------------------------------------------------------------------ |
| 100.0% |           2 | `ActionDispatch::Response#initialize` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/response.rb:197` |

##### `MonitorMixin#new_cond` (`/usr/local/lib/ruby/3.4.0/monitor.rb:209`)

|      % | CPU samples | Caller                                | Location                                                                             |
| -----: | ----------: | ------------------------------------- | ------------------------------------------------------------------------------------ |
| 100.0% |           2 | `ActionDispatch::Response#initialize` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/response.rb:197` |

##### `StatusesController#index` (`./app/controllers/statuses_controller.rb:4`)

|      % | CPU samples | Caller                                              | Location                                                                                           |
| -----: | ----------: | --------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% |           2 | `ActionController::BasicImplicitRender#send_action` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/basic_implicit_render.rb:7` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise.

##### `<top (required)>` (`./profile.rb`)

|     % | CPU samples | Callee                  | Location                                                          |
| ----: | ----------: | ----------------------- | ----------------------------------------------------------------- |
| 99.4% |       4,317 | `Rails::Engine#call`    | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/engine.rb:532` |
|  0.5% |          22 | `Rack::BodyProxy#close` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb:28`     |
| <0.1% |           2 | `Comparable#<`          | `<unknown>`                                                       |

##### `Kernel#load` (`<unknown>`)

|      % | CPU samples | Callee             | Location       |
| -----: | ----------: | ------------------ | -------------- |
| 100.0% |       4,341 | `<top (required)>` | `./profile.rb` |

##### `block in <main>` (`./stackprof.rb:17`)

|      % | CPU samples | Callee        | Location    |
| -----: | ----------: | ------------- | ----------- |
| 100.0% |       4,341 | `Kernel#load` | `<unknown>` |

##### `StackProf.run` (`<unknown>`)

|      % | CPU samples | Callee            | Location            |
| -----: | ----------: | ----------------- | ------------------- |
| 100.0% |       4,341 | `block in <main>` | `./stackprof.rb:17` |

##### `<main>` (`./stackprof.rb`)

|      % | CPU samples | Callee          | Location    |
| -----: | ----------: | --------------- | ----------- |
| 100.0% |       4,341 | `StackProf.run` | `<unknown>` |

##### `Rails::Engine#call` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/engine.rb:532`)

|     % | CPU samples | Callee                             | Location                                                                                    |
| ----: | ----------: | ---------------------------------- | ------------------------------------------------------------------------------------------- |
| 99.8% |       4,309 | `ActionDispatch::AssumeSSL#call`   | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/assume_ssl.rb:18` |
|  0.2% |           7 | `Rails::Application#build_request` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/application.rb:639`                      |

##### `ActionDispatch::AssumeSSL#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/assume_ssl.rb:18`)

|      % | CPU samples | Callee                     | Location                                                                             |
| -----: | ----------: | -------------------------- | ------------------------------------------------------------------------------------ |
| 100.0% |       4,307 | `ActionDispatch::SSL#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb:88` |

##### `ActionDispatch::SSL#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb:88`)

|     % | CPU samples | Callee                                        | Location                                                                              |
| ----: | ----------: | --------------------------------------------- | ------------------------------------------------------------------------------------- |
| 99.6% |       4,291 | `Rack::Sendfile#call`                         | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`                          |
|  0.3% |          14 | `Kernel#tap`                                  | `<internal:kernel>:89`                                                                |
|  0.3% |          11 | `ActionDispatch::SSL#flag_cookies_as_secure!` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb:129` |
| <0.1% |           1 | `Class#new`                                   | `<unknown>`                                                                           |

##### `Rack::Sendfile#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`)

|     % | CPU samples | Callee                        | Location                                                                                |
| ----: | ----------: | ----------------------------- | --------------------------------------------------------------------------------------- |
| 99.9% |       4,288 | `ActionDispatch::Static#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb:26` |
| <0.1% |           1 | `Kernel#respond_to?`          | `<unknown>`                                                                             |

##### `ActionDispatch::Static#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb:26`)

|     % | CPU samples | Callee                                | Location                                                                                  |
| ----: | ----------: | ------------------------------------- | ----------------------------------------------------------------------------------------- |
| 99.3% |       4,258 | `ActionDispatch::Executor#call`       | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/executor.rb:13` |
|  0.7% |          30 | `ActionDispatch::FileHandler#attempt` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb:69`   |

##### `ActionDispatch::Executor#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/executor.rb:13`)

|     % | CPU samples | Callee                                      | Location                                                                                   |
| ----: | ----------: | ------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 99.5% |       4,248 | `Rack::Runtime#call`                        | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`                                 |
|  0.3% |          12 | `ActiveSupport::ExecutionWrapper#complete!` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/execution_wrapper.rb:135` |
|  0.1% |           6 | `ActiveSupport::ExecutionWrapper.run!`      | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/execution_wrapper.rb:66`  |

##### `Rack::Runtime#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`)

|      % | CPU samples | Callee                      | Location                                                           |
| -----: | ----------: | --------------------------- | ------------------------------------------------------------------ |
| 100.0% |       4,247 | `Rack::MethodOverride#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19` |
|  <0.1% |           1 | `String#%`                  | `<unknown>`                                                        |

##### `Rack::MethodOverride#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19`)

|      % | CPU samples | Callee                           | Location                                                                                    |
| -----: | ----------: | -------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |       4,246 | `ActionDispatch::RequestId#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb:31` |

##### `ActionDispatch::RequestId#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb:31`)

|     % | CPU samples | Callee                                      | Location                                                                                    |
| ----: | ----------: | ------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 99.7% |       4,235 | `ActionDispatch::RemoteIp#call`             | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/remote_ip.rb:95`  |
|  0.1% |           4 | `ActionDispatch::RequestId#make_request_id` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb:38` |
| <0.1% |           2 | `Class#new`                                 | `<unknown>`                                                                                 |
| <0.1% |           2 | `Kernel#tap`                                | `<internal:kernel>:89`                                                                      |

##### `ActionDispatch::RemoteIp#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/remote_ip.rb:95`)

|     % | CPU samples | Callee                               | Location                                                                            |
| ----: | ----------: | ------------------------------------ | ----------------------------------------------------------------------------------- |
| 99.9% |       4,232 | `Rails::Rack::SilenceRequest#call`   | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/silence_request.rb:27`      |
| <0.1% |           1 | `ActionDispatch::Request#remote_ip=` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/request.rb:321` |

##### `Rails::Rack::Logger#call_app` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:33`)

|     % | CPU samples | Callee                                                    | Location                                                                                           |
| ----: | ----------: | --------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 99.3% |       4,205 | `ActionDispatch::ShowExceptions#call`                     | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/show_exceptions.rb:31`   |
|  0.2% |           9 | `Rails::Rack::Logger#finish_request_instrumentation`      | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:81`                              |
|  0.2% |           8 | `ActiveSupport::BroadcastLogger#info`                     | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/broadcast_logger.rb:128`          |
|  0.1% |           5 | `ActiveSupport::Notifications::Instrumenter#build_handle` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb:78` |
| <0.1% |           1 | `Class#new`                                               | `<unknown>`                                                                                        |

##### `Rails::Rack::Logger#call` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:20`)

|     % | CPU samples | Callee                                          | Location                                                                                  |
| ----: | ----------: | ----------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 99.8% |       4,224 | `Rails::Rack::Logger#call_app`                  | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:33`                     |
| <0.1% |           2 | `ActiveSupport::BroadcastLogger#method_missing` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/broadcast_logger.rb:222` |
| <0.1% |           2 | `Rails::Rack::Logger#compute_tags`              | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:64`                     |

##### `Rails::Rack::SilenceRequest#call` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/silence_request.rb:27`)

|      % | CPU samples | Callee                     | Location                                                              |
| -----: | ----------: | -------------------------- | --------------------------------------------------------------------- |
| 100.0% |       4,232 | `Rails::Rack::Logger#call` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:20` |

##### `ActionDispatch::ShowExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/show_exceptions.rb:31`)

|      % | CPU samples | Callee                                 | Location                                                                                          |
| -----: | ----------: | -------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 100.0% |       4,204 | `ActionDispatch::DebugExceptions#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/debug_exceptions.rb:30` |

##### `ActionDispatch::DebugExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/debug_exceptions.rb:30`)

|      % | CPU samples | Callee                           | Location                                                                                   |
| -----: | ----------: | -------------------------------- | ------------------------------------------------------------------------------------------ |
| 100.0% |       4,202 | `ActionDispatch::Callbacks#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/callbacks.rb:28` |
|  <0.1% |           1 | `Rack::Headers#[]`               | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/headers.rb:110`                                |

##### `ActionDispatch::Callbacks#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/callbacks.rb:28`)

|      % | CPU samples | Callee                                   | Location                                                                                  |
| -----: | ----------: | ---------------------------------------- | ----------------------------------------------------------------------------------------- |
| 100.0% |       4,200 | `ActiveSupport::Callbacks#run_callbacks` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb:97`         |
|  99.9% |       4,197 | `ActionDispatch::Cookies#call`           | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb:706` |

##### `ActionDispatch::Cookies#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb:706`)

|     % | CPU samples | Callee                                          | Location                                                                                  |
| ----: | ----------: | ----------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 99.3% |       4,168 | `Rack::Session::Abstract::Persisted#call`       | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267`           |
|  0.5% |          19 | `ActionDispatch::Cookies::CookieJar#write`      | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb:429` |
|  0.1% |           5 | `Rack::Response.[]`                             | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/response.rb:24`                               |
| <0.1% |           1 | `ActionDispatch::Cookies::CookieJar#committed?` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb:332` |
| <0.1% |           1 | `Rack::Response#finish`                         | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/response.rb:107`                              |

##### `Rack::Session::Abstract::Persisted#call` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267`)

|      % | CPU samples | Callee                                       | Location                                                                        |
| -----: | ----------: | -------------------------------------------- | ------------------------------------------------------------------------------- |
| 100.0% |       4,167 | `Rack::Session::Abstract::Persisted#context` | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:271` |

##### `Rack::Session::Abstract::Persisted#context` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:271`)

|     % | CPU samples | Callee                                                   | Location                                                                                                |
| ----: | ----------: | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 97.6% |       4,068 | `ActionDispatch::ContentSecurityPolicy::Middleware#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/content_security_policy.rb:37`      |
|  2.0% |          85 | `ActionDispatch::Session::SessionObject#commit_session`  | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/session/abstract_store.rb:72` |
|  0.2% |           7 | `ActionDispatch::Session::SessionObject#prepare_session` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/session/abstract_store.rb:77` |
| <0.1% |           1 | `ActionDispatch::Session::Compatibility#make_request`    | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/session/abstract_store.rb:40` |
| <0.1% |           1 | `Class#new`                                              | `<unknown>`                                                                                             |

##### `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/content_security_policy.rb:37`)

|     % | CPU samples | Callee                                                              | Location                                                                                           |
| ----: | ----------: | ------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 99.8% |       4,058 | `Rack::Head#call`                                                   | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/head.rb:14`                                            |
| <0.1% |           2 | `Class#new`                                                         | `<unknown>`                                                                                        |
| <0.1% |           1 | `ActionDispatch::ContentSecurityPolicy::Middleware#policy_present?` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/content_security_policy.rb:67` |

##### `Array#each` (`<internal:array>:219`)

|     % | CPU samples | Callee                                                                                     | Location                                                                                    |
| ----: | ----------: | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 96.6% |       3,890 | `ActionDispatch::Journey::Router#recognize`                                                | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb:43`        |
| 41.3% |       1,664 | `#<Class:0x0000ffff703cd168>#_app_views_statuses_index_html_erb__2484631594088446605_3120` | `./app/views/statuses/index.html.erb`                                                       |
| 39.8% |       1,603 | `#<Class:0x0000ffff9b4bd340>#_app_views_statuses_index_html_erb__167343027167617722_3120`  | `./app/views/statuses/index.html.erb`                                                       |
|  6.7% |         268 | `Rails::HTML::PermitScrubber#scrub_attributes`                                             | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:112`         |
|  5.4% |         219 | `Nokogiri::XML::Document#decorate`                                                         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |

##### `Kernel#public_send` (`<unknown>`)

|     % | CPU samples | Callee                                                                                           | Location                                                                               |
| ----: | ----------: | ------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| 47.9% |       1,660 | `#<Class:0x0000ffff703cd168>#_app_views_statuses_index_html_erb__2484631594088446605_3120`       | `./app/views/statuses/index.html.erb`                                                  |
| 46.5% |       1,613 | `#<Class:0x0000ffff9b4bd340>#_app_views_statuses_index_html_erb__167343027167617722_3120`        | `./app/views/statuses/index.html.erb`                                                  |
| 15.7% |         545 | `ActiveSupport::NumberHelper#number_to_delimited`                                                | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper.rb:264` |
|  2.8% |          97 | `#<Class:0x0000ffff703cd168>#_app_views_layouts_application_html_erb___3607548420806307437_3944` | `./app/views/layouts/application.html.erb`                                             |
|  2.8% |          96 | `#<Class:0x0000ffff9b4bd340>#_app_views_layouts_application_html_erb___4478112456313928940_3944` | `./app/views/layouts/application.html.erb`                                             |

##### `#<Class:0x0000ffff703cd168>#_app_views_statuses_index_html_erb__2484631594088446605_3120` (`./app/views/statuses/index.html.erb`)

|      % | CPU samples | Callee                                                    | Location                                                                                   |
| -----: | ----------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 100.6% |       1,670 | `Array#each`                                              | `<internal:array>:219`                                                                     |
|  63.6% |       1,056 | `ActionView::Helpers::SanitizeHelper#sanitize`            | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/sanitize_helper.rb:117` |
|  18.1% |         301 | `ActionView::Helpers::NumberHelper#number_with_delimiter` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/number_helper.rb:83`    |
|   7.7% |         127 | `block in define_url_helper`                              | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb:334`   |
|   4.5% |          74 | `ActionView::Helpers::UrlHelper#link_to`                  | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/url_helper.rb:198`      |

##### `#<Class:0x0000ffff9b4bd340>#_app_views_statuses_index_html_erb__167343027167617722_3120` (`./app/views/statuses/index.html.erb`)

|     % | CPU samples | Callee                                                    | Location                                                                                   |
| ----: | ----------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 99.6% |       1,607 | `Array#each`                                              | `<internal:array>:219`                                                                     |
| 65.6% |       1,058 | `ActionView::Helpers::SanitizeHelper#sanitize`            | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/sanitize_helper.rb:117` |
| 18.2% |         293 | `ActionView::Helpers::NumberHelper#number_with_delimiter` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/number_helper.rb:83`    |
|  5.3% |          85 | `block in define_url_helper`                              | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb:334`   |
|  4.5% |          73 | `ActionView::Helpers::UrlHelper#link_to`                  | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/url_helper.rb:198`      |

##### `(garbage collector)` (`<unknown>`)

|     % | CPU samples | Callee       | Location    |
| ----: | ----------: | ------------ | ----------- |
| 53.0% |         759 | `(sweeping)` | `<unknown>` |
| 46.9% |         672 | `(marking)`  | `<unknown>` |

##### `Integer#upto` (`<unknown>`)

|      % | CPU samples | Callee                        | Location                                                                                    |
| -----: | ----------: | ----------------------------- | ------------------------------------------------------------------------------------------- |
| 109.1% |       1,163 | `Nokogiri::XML::NodeSet#each` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233` |

##### `Hash#each` (`<unknown>`)

|     % | CPU samples | Callee                                            | Location                                                                                      |
| ----: | ----------: | ------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 81.5% |         318 | `Nokogiri::XML::Document#decorate`                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410`   |
|  4.9% |          19 | `ActionDispatch::Cookies::CookieJar#write`        | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb:429`     |
|  1.0% |           4 | `ActiveSupport::ParameterFilter#call`             | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/parameter_filter.rb:125`     |
|  0.8% |           3 | `ActiveSupport::Notifications::Fanout#groups_for` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/fanout.rb:196` |
|  0.3% |           1 | `Enumerable#map`                                  | `<unknown>`                                                                                   |

##### `Nokogiri::XML::Node#children` (`<unknown>`)

|     % | CPU samples | Callee                             | Location                                                                                    |
| ----: | ----------: | ---------------------------------- | ------------------------------------------------------------------------------------------- |
| 71.4% |         195 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |

##### `Nokogiri::Gumbo.fragment` (`<unknown>`)

|     % | CPU samples | Callee                                | Location    |
| ----: | ----------: | ------------------------------------- | ----------- |
| 19.0% |          51 | `Nokogiri::XML::Node#internal_subset` | `<unknown>` |

##### `Kernel#catch` (`<unknown>`)

|     % | CPU samples | Callee                                                            | Location                                                                           |
| ----: | ----------: | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 93.3% |         236 | `I18n::Base#translate_key`                                        | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:422`                               |
| 55.3% |         140 | `I18n::Backend::Fallbacks#translate`                              | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`              |
|  4.0% |          10 | `ActiveSupport::Callbacks::CallbackChain::DefaultTerminator#call` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb:666` |
|  2.8% |           7 | `I18n::Backend::Fallbacks#resolve_entry`                          | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:75`              |

##### `Kernel#extend` (`<unknown>`)

|     % | CPU samples | Callee                 | Location    |
| ----: | ----------: | ---------------------- | ----------- |
| 89.7% |         192 | `Module#extend_object` | `<unknown>` |
|  1.4% |           3 | `Module#extended`      | `<unknown>` |

##### `Nokogiri::HTML4::Document.new` (`<unknown>`)

|     % | CPU samples | Callee                                 | Location                                                          |
| ----: | ----------: | -------------------------------------- | ----------------------------------------------------------------- |
| 24.5% |          48 | `Loofah::DocumentDecorator#initialize` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:126` |

##### `Class#new` (`<unknown>`)

|     % | CPU samples | Callee                                                              | Location                                                                                  |
| ----: | ----------: | ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 23.9% |          44 | `ActionDispatch::Cookies::EncryptedKeyRotatingCookieJar#initialize` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb:653` |
|  7.6% |          14 | `OpenSSL::HMAC#initialize`                                          | `<unknown>`                                                                               |
|  5.4% |          10 | `OpenSSL::Cipher#initialize`                                        | `<unknown>`                                                                               |
|  5.4% |          10 | `ActionView::LookupContext#initialize`                              | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/lookup_context.rb:232`         |
|  4.9% |           9 | `ActionDispatch::Response#initialize`                               | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/response.rb:197`      |

##### `Hash#fetch` (`<unknown>`)

|     % | CPU samples | Callee                                                       | Location                                                                                                  |
| ----: | ----------: | ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| 60.3% |          70 | `ActionController::RequestForgeryProtection#real_csrf_token` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/request_forgery_protection.rb:575` |
| 52.6% |          61 | `ActionDispatch::Request::Session::Options#id`               | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/request/session.rb:65`                     |
| 50.9% |          59 | `ActionDispatch::Session::CookieStore#unpacked_cookie_data`  | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/session/cookie_store.rb:93`     |
| 18.1% |          21 | `ActionDispatch::Request#POST`                               | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/request.rb:413`                       |
|  8.6% |          10 | `ActionDispatch::Request#GET`                                | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/request.rb:400`                       |

##### `#<Class:0x0000ffff703cd168>#_app_views_layouts_application_html_erb___3607548420806307437_3944` (`./app/views/layouts/application.html.erb`)

|     % | CPU samples | Callee                                                    | Location                                                                                     |
| ----: | ----------: | --------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| 71.1% |          69 | `ActionView::Helpers::CsrfHelper#csrf_meta_tags`          | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/csrf_helper.rb:22`        |
| 18.6% |          18 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/asset_tag_helper.rb:207`  |
|  2.1% |           2 | `ActionView::TemplateRenderer#render_with_layout`         | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb:71` |
|  2.1% |           2 | `ActionView::OutputBuffer#safe_concat`                    | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/buffers.rb:56`                    |
|  1.0% |           1 | `ActionView::Helpers::CspHelper#csp_meta_tag`             | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/csp_helper.rb:17`         |

##### `#<Class:0x0000ffff9b4bd340>#_app_views_layouts_application_html_erb___4478112456313928940_3944` (`./app/views/layouts/application.html.erb`)

|     % | CPU samples | Callee                                                    | Location                                                                                     |
| ----: | ----------: | --------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| 68.8% |          66 | `ActionView::Helpers::CsrfHelper#csrf_meta_tags`          | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/csrf_helper.rb:22`        |
| 16.7% |          16 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/asset_tag_helper.rb:207`  |
|  6.3% |           6 | `ActionView::OutputBuffer#<<`                             | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/buffers.rb:42`                    |
|  3.1% |           3 | `ActionView::TemplateRenderer#render_with_layout`         | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb:71` |
|  1.0% |           1 | `ActionView::Helpers::CaptureHelper#content_for`          | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/capture_helper.rb:172`    |

##### `Nokogiri::XML::Node#attribute_nodes` (`<unknown>`)

|     % | CPU samples | Callee                             | Location                                                                                    |
| ----: | ----------: | ---------------------------------- | ------------------------------------------------------------------------------------------- |
| 80.5% |          70 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |

##### `Nokogiri::XML::DocumentFragment.native_new` (`<unknown>`)

|     % | CPU samples | Callee                             | Location                                                                                    |
| ----: | ----------: | ---------------------------------- | ------------------------------------------------------------------------------------------- |
| 85.7% |          72 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |

##### `Hash#each_pair` (`<unknown>`)

|     % | CPU samples | Callee                                                                 | Location                                                                                              |
| ----: | ----------: | ---------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 95.8% |          69 | `ActionView::Helpers::TagHelper::TagBuilder#tag_options`               | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/tag_helper.rb:235`                 |
|  1.4% |           1 | `ActiveSupport::HashWithIndifferentAccess#update_with_single_argument` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/hash_with_indifferent_access.rb:447` |

##### `String#gsub!` (`<unknown>`)

|    % | CPU samples | Callee                                                          | Location                                                                                                            |
| ---: | ----------: | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| 1.5% |           1 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_to_delimited_converter.rb:17` |

##### `String#gsub` (`<unknown>`)

|    % | CPU samples | Callee                                                      | Location                                                                                   |
| ---: | ----------: | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 9.8% |           6 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router/utils.rb:72` |

##### `block (2 levels) in replace_require` (`/usr/local/lib/ruby/3.4.0/bundled_gems.rb:73`)

|      % | CPU samples | Callee                       | Location                                        |
| -----: | ----------: | ---------------------------- | ----------------------------------------------- |
| 283.3% |          85 | `Kernel.require`             | `<unknown>`                                     |
|   6.7% |           2 | `Gem::BUNDLED_GEMS.warning?` | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb:132` |

##### `Kernel#tap` (`<internal:kernel>:89`)

|     % | CPU samples | Callee                                                       | Location                                                                                    |
| ----: | ----------: | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 54.2% |          13 | `ActionDispatch::SSL#call`                                   | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb:88`        |
| 20.8% |           5 | `ActiveSupport::ExecutionWrapper.run!`                       | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/execution_wrapper.rb:66`   |
|  8.3% |           2 | `ActionDispatch::Cookies::AbstractCookieJar#cookie_metadata` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb:548`   |
|  4.2% |           1 | `ActionDispatch::RequestId#call`                             | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb:31` |

##### `OpenSSL::HMAC.digest` (`/usr/local/lib/ruby/3.4.0/openssl/hmac.rb:35`)

|     % | CPU samples | Callee                 | Location    |
| ----: | ----------: | ---------------------- | ----------- |
| 82.4% |          14 | `Class#new`            | `<unknown>` |
| 17.6% |           3 | `OpenSSL::HMAC#digest` | `<unknown>` |

##### `MonitorMixin#mon_synchronize` (`/usr/local/lib/ruby/3.4.0/monitor.rb:200`)

|     % | CPU samples | Callee                | Location    |
| ----: | ----------: | --------------------- | ----------- |
| 93.8% |          15 | `Monitor#synchronize` | `<unknown>` |

##### `Integer#times` (`<internal:numeric>:250`)

|      % | CPU samples | Callee                                                                                                     | Location                                                                                 |
| -----: | ----------: | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| 100.0% |           8 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#parameterize_args` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb:247` |

##### `block (3 levels) in <class:Digest>` (`/usr/local/lib/ruby/3.4.0/openssl/digest.rb:31`)

|     % | CPU samples | Callee                       | Location    |
| ----: | ----------: | ---------------------------- | ----------- |
| 83.3% |           5 | `OpenSSL::Digest#initialize` | `<unknown>` |

##### `Array#select` (`<internal:array>:262`)

|     % | CPU samples | Callee                                                      | Location                                                                             |
| ----: | ----------: | ----------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| 20.0% |           1 | `ActionView::FileSystemResolver#filter_and_sort_by_details` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template/resolver.rb:180` |

##### `Random::Formatter#random_bytes` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb:72`)

|      % | CPU samples | Callee                            | Location                                                           |
| -----: | ----------: | --------------------------------- | ------------------------------------------------------------------ |
| 100.0% |           5 | `SecureRandom.gen_random_urandom` | `/usr/local/bundle/gems/securerandom-0.4.1/lib/securerandom.rb:70` |

##### `Random::Formatter#urlsafe_base64` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb:146`)

|     % | CPU samples | Callee                           | Location                                           |
| ----: | ----------: | -------------------------------- | -------------------------------------------------- |
| 50.0% |           2 | `Random::Formatter#random_bytes` | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:72` |

##### `Array#map` (`<internal:array>:237`)

|     % | CPU samples | Callee                             | Location                                                              |
| ----: | ----------: | ---------------------------------- | --------------------------------------------------------------------- |
| 50.0% |           1 | `Rails::Rack::Logger#compute_tags` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:64` |

##### `OpenSSL::PKCS5.pbkdf2_hmac` (`/usr/local/lib/ruby/3.4.0/openssl/pkcs5.rb:13`)

|      % | CPU samples | Callee                     | Location    |
| -----: | ----------: | -------------------------- | ----------- |
| 100.0% |           2 | `OpenSSL::KDF.pbkdf2_hmac` | `<unknown>` |

##### `Gem::BUNDLED_GEMS.warning?` (`/usr/local/lib/ruby/3.4.0/bundled_gems.rb:132`)

|     % | CPU samples | Callee      | Location    |
| ----: | ----------: | ----------- | ----------- |
| 50.0% |           1 | `File.path` | `<unknown>` |

##### `Random::Formatter#uuid` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb:170`)

|     % | CPU samples | Callee                           | Location                                           |
| ----: | ----------: | -------------------------------- | -------------------------------------------------- |
| 50.0% |           1 | `Random::Formatter#random_bytes` | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:72` |

##### `MonitorMixin#initialize` (`/usr/local/lib/ruby/3.4.0/monitor.rb:222`)

|     % | CPU samples | Callee                        | Location                                   |
| ----: | ----------: | ----------------------------- | ------------------------------------------ |
| 50.0% |           1 | `MonitorMixin#mon_initialize` | `/usr/local/lib/ruby/3.4.0/monitor.rb:229` |

##### `MonitorMixin#new_cond` (`/usr/local/lib/ruby/3.4.0/monitor.rb:209`)

|     % | CPU samples | Callee      | Location    |
| ----: | ----------: | ----------- | ----------- |
| 50.0% |           1 | `Class#new` | `<unknown>` |

##### `StatusesController#index` (`./app/controllers/statuses_controller.rb:4`)

|     % | CPU samples | Callee                                                     | Location                                                                             |
| ----: | ----------: | ---------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| 50.0% |           1 | `Rails::Application::Configuration::Custom#method_missing` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/application/configuration.rb:625` |
