# CPU sample profile

Collected 5,931 samples.

| Category          |     % | CPU samples |
| ----------------- | ----: | ----------: |
| Native            | 37.4% |       2,217 |
| Third-party       | 35.8% |       2,125 |
| Garbage collector | 20.1% |       1,195 |
| Standard library  |  2.3% |         139 |
| Unknown           |  2.3% |         137 |
| Ours              |  2.0% |         118 |

Paths starting with `./` or `../` are relative to `/src/app/`.

The cost of recursive calls may be overcounted.

## Hottest functions

### Self CPU samples

Functions with the most samples collected within the function body, excluding callees.

|     % | CPU samples | Function                                                                                    | Location                                                                                               |
| ----: | ----------: | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| 13.9% |         825 | `(sweeping)`                                                                                | `<unknown>`                                                                                            |
|  6.2% |         370 | `(marking)`                                                                                 | `<unknown>`                                                                                            |
|  4.0% |         238 | `Nokogiri::Gumbo.fragment`                                                                  | `<unknown>`                                                                                            |
|  3.5% |         208 | `Module#extend_object`                                                                      | `<unknown>`                                                                                            |
|  3.5% |         208 | `Nokogiri::XML::Node#html_standard_serialize`                                               | `<unknown>`                                                                                            |
|  3.0% |         179 | `Nokogiri::HTML4::Document.new`                                                             | `<unknown>`                                                                                            |
|  2.7% |         160 | `Digest::Base#<<`                                                                           | `<unknown>`                                                                                            |
|  2.4% |         144 | `Nokogiri::XML::Document#decorate`                                                          | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410`            |
|  2.3% |         137 | `(no call stack)`                                                                           | `<unknown>`                                                                                            |
|  1.4% |          83 | `Nokogiri::XML::Node#children`                                                              | `<unknown>`                                                                                            |
|  1.4% |          81 | `Nokogiri::XML::NodeSet#each`                                                               | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233`            |
|  1.0% |          62 | `Array#each`                                                                                | `<internal:array>:219`                                                                                 |
|  1.0% |          57 | `#<Class:0x0000ffff722f5478>#_app_views_statuses_index_html_erb___3348284371424984921_3136` | `./app/views/statuses/index.html.erb`                                                                  |
|  0.9% |          56 | `String#gsub`                                                                               | `<unknown>`                                                                                            |
|  0.9% |          55 | `Nokogiri::HTML5::Node#write_to`                                                            | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:39`               |
|  0.9% |          55 | `String#gsub!`                                                                              | `<unknown>`                                                                                            |
|  0.9% |          52 | `ActionView::OutputBuffer#<<`                                                               | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb:42`                                |
|  0.9% |          51 | `#<Class:0x0000ffff8b715008>#_app_views_statuses_index_html_erb___219685939549201912_3136`  | `./app/views/statuses/index.html.erb`                                                                  |
|  0.8% |          50 | `Nokogiri::HTML5::DocumentFragment#initialize`                                              | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:146` |
|  0.7% |          44 | `String#split`                                                                              | `<unknown>`                                                                                            |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|    % | CPU samples | Function                                      | Location    |
| ---: | ----------: | --------------------------------------------- | ----------- |
| 4.0% |         238 | `Nokogiri::Gumbo.fragment`                    | `<unknown>` |
| 3.5% |         208 | `Module#extend_object`                        | `<unknown>` |
| 3.5% |         208 | `Nokogiri::XML::Node#html_standard_serialize` | `<unknown>` |
| 3.0% |         179 | `Nokogiri::HTML4::Document.new`               | `<unknown>` |
| 2.7% |         160 | `Digest::Base#<<`                             | `<unknown>` |
| 1.4% |          83 | `Nokogiri::XML::Node#children`                | `<unknown>` |
| 0.9% |          56 | `String#gsub`                                 | `<unknown>` |
| 0.9% |          55 | `String#gsub!`                                | `<unknown>` |
| 0.7% |          44 | `String#split`                                | `<unknown>` |
| 0.7% |          43 | `Class#new`                                   | `<unknown>` |
| 0.7% |          40 | `Regexp#match?`                               | `<unknown>` |
| 0.7% |          39 | `Array#join`                                  | `<unknown>` |
| 0.6% |          37 | `Kernel#lambda`                               | `<unknown>` |
| 0.6% |          33 | `Hash#each`                                   | `<unknown>` |
| 0.5% |          32 | `String#encode`                               | `<unknown>` |
| 0.5% |          32 | `String.new`                                  | `<unknown>` |
| 0.5% |          28 | `Hash#merge`                                  | `<unknown>` |
| 0.5% |          28 | `Kernel#dup`                                  | `<unknown>` |
| 0.4% |          26 | `Kernel.require`                              | `<unknown>` |
| 0.4% |          25 | `Nokogiri::XML::Attr#value=`                  | `<unknown>` |

##### Third-party

|    % | CPU samples | Function                                                        | Location                                                                                                          |
| ---: | ----------: | --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| 2.4% |         144 | `Nokogiri::XML::Document#decorate`                              | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410`                       |
| 1.4% |          81 | `Nokogiri::XML::NodeSet#each`                                   | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233`                       |
| 0.9% |          55 | `Nokogiri::HTML5::Node#write_to`                                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:39`                          |
| 0.9% |          52 | `ActionView::OutputBuffer#<<`                                   | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb:42`                                           |
| 0.8% |          50 | `Nokogiri::HTML5::DocumentFragment#initialize`                  | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:146`            |
| 0.6% |          35 | `Rails::HTML::PermitScrubber#scrub_attributes`                  | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:112`                               |
| 0.6% |          33 | `Loofah::Scrubber#traverse_conditionally_bottom_up`             | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb:131`                                                 |
| 0.5% |          32 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb:15` |
| 0.5% |          32 | `Nokogiri::XML::NodeSet#to_html`                                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:343`                       |
| 0.5% |          30 | `I18n::Backend::Fallbacks#translate`                            | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`                                             |
| 0.5% |          28 | `ActionView::OutputBuffer#safe_concat`                          | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb:56`                                           |
| 0.4% |          25 | `Loofah::HTML5::Scrub.cdata_needs_escaping?`                    | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:320`                                              |
| 0.4% |          25 | `Nokogiri::XML::Document#decorators`                            | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:369`                       |
| 0.4% |          24 | `I18n::Backend::Base#translate`                                 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb:28`                                                  |
| 0.4% |          23 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!`        | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:299`                                              |
| 0.4% |          21 | `Nokogiri::XML::DocumentFragment.new`                           | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb:42`               |
| 0.4% |          21 | `Nokogiri::XML::Node#to_html`                                   | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1444`                          |
| 0.3% |          20 | `Nokogiri::XML::Node#attributes`                                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:737`                           |
| 0.3% |          20 | `Rails::HTML::Concern::Scrubber::SafeList#scrub`                | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:160`                               |
| 0.3% |          18 | `ActionDispatch::Journey::Format#evaluate`                      | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb:39`                              |

##### Garbage collector

|     % | CPU samples | Function     | Location    |
| ----: | ----------: | ------------ | ----------- |
| 13.9% |         825 | `(sweeping)` | `<unknown>` |
|  6.2% |         370 | `(marking)`  | `<unknown>` |

##### Standard library

|     % | CPU samples | Function                                    | Location                                            |
| ----: | ----------: | ------------------------------------------- | --------------------------------------------------- |
|  1.0% |          62 | `Array#each`                                | `<internal:array>:219`                              |
|  0.4% |          21 | `Set#include?`                              | `/usr/local/lib/ruby/3.4.0/set.rb:396`              |
|  0.1% |           7 | `Gem::Version#<=>`                          | `/usr/local/lib/ruby/3.4.0/rubygems/version.rb:360` |
|  0.1% |           6 | `Singleton::SingletonClassMethods#instance` | `/usr/local/lib/ruby/3.4.0/singleton.rb:126`        |
|  0.1% |           5 | `Integer#times`                             | `<internal:numeric>:250`                            |
|  0.1% |           4 | `Kernel#Float`                              | `<internal:kernel>:193`                             |
|  0.1% |           4 | `Kernel#tap`                                | `<internal:kernel>:89`                              |
| <0.1% |           2 | `Array#map`                                 | `<internal:array>:237`                              |
| <0.1% |           2 | `Array#select`                              | `<internal:array>:262`                              |
| <0.1% |           2 | `Gem::BUNDLED_GEMS.warning?`                | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb:132`     |
| <0.1% |           2 | `Gem::Version#canonical_segments`           | `/usr/local/lib/ruby/3.4.0/rubygems/version.rb:409` |
| <0.1% |           2 | `Gem::Version.new`                          | `/usr/local/lib/ruby/3.4.0/rubygems/version.rb:203` |
| <0.1% |           2 | `MonitorMixin#mon_initialize`               | `/usr/local/lib/ruby/3.4.0/monitor.rb:229`          |
| <0.1% |           2 | `OpenSSL::Cipher#random_iv`                 | `/usr/local/lib/ruby/3.4.0/openssl/cipher.rb:55`    |
| <0.1% |           2 | `Random::Formatter#random_bytes`            | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:72`  |
| <0.1% |           2 | `Random::Formatter#uuid`                    | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:170` |
| <0.1% |           2 | `block (2 levels) in replace_require`       | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb:73`      |
| <0.1% |           2 | `block (3 levels) in <class:Digest>`        | `/usr/local/lib/ruby/3.4.0/openssl/digest.rb:31`    |
| <0.1% |           1 | `#<Class:0x0000ffff8d116880>#__getobj__`    | `/usr/local/lib/ruby/3.4.0/delegate.rb:402`         |
| <0.1% |           1 | `Dir.glob`                                  | `<internal:dir>:410`                                |

##### Unknown

|    % | CPU samples | Function          | Location    |
| ---: | ----------: | ----------------- | ----------- |
| 2.3% |         137 | `(no call stack)` | `<unknown>` |

##### Ours

|     % | CPU samples | Function                                                                                         | Location                                     |
| ----: | ----------: | ------------------------------------------------------------------------------------------------ | -------------------------------------------- |
|  1.0% |          57 | `#<Class:0x0000ffff722f5478>#_app_views_statuses_index_html_erb___3348284371424984921_3136`      | `./app/views/statuses/index.html.erb`        |
|  0.9% |          51 | `#<Class:0x0000ffff8b715008>#_app_views_statuses_index_html_erb___219685939549201912_3136`       | `./app/views/statuses/index.html.erb`        |
|  0.1% |           4 | `#<Class:0x0000ffff722f5478>#_app_views_layouts_application_html_erb___2549950913700509291_3960` | `./app/views/layouts/application.html.erb`   |
|  0.1% |           3 | `#<Class:0x0000ffff8b715008>#_app_views_layouts_application_html_erb__613115042144648168_3960`   | `./app/views/layouts/application.html.erb`   |
| <0.1% |           2 | `StatusesController#index`                                                                       | `./app/controllers/statuses_controller.rb:4` |
| <0.1% |           1 | `<top (required)>`                                                                               | `./profile.rb`                               |

#### Lines

Lines with the largest contribution to each function's self samples.

##### `Nokogiri::XML::Document#decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410`)

|    % | CPU samples | Location                                                                                    |
| ---: | ----------: | ------------------------------------------------------------------------------------------- |
| 4.9% |           7 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:411` |
| 4.2% |           6 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:413` |

##### `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233`)

|    % | CPU samples | Location                                                                                    |
| ---: | ----------: | ------------------------------------------------------------------------------------------- |
| 3.7% |           3 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:234` |
| 1.2% |           1 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:237` |

##### `Array#each` (`<internal:array>:219`)

|    % | CPU samples | Location               |
| ---: | ----------: | ---------------------- |
| 1.6% |           1 | `<internal:array>:222` |

##### `Nokogiri::HTML5::Node#write_to` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:39`)

|    % | CPU samples | Location                                                                                 |
| ---: | ----------: | ---------------------------------------------------------------------------------------- |
| 1.8% |           1 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:66` |

##### `ActionView::OutputBuffer#safe_concat` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb:56`)

|    % | CPU samples | Location                                                                |
| ---: | ----------: | ----------------------------------------------------------------------- |
| 7.1% |           2 | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb:57` |

##### `I18n::Backend::Base#translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb:28`)

|    % | CPU samples | Location                                                         |
| ---: | ----------: | ---------------------------------------------------------------- |
| 4.2% |           1 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb:33` |

##### `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:299`)

|    % | CPU samples | Location                                                             |
| ---: | ----------: | -------------------------------------------------------------------- |
| 4.3% |           1 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:300` |

##### `Nokogiri::XML::Node#attributes` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:737`)

|    % | CPU samples | Location                                                                                |
| ---: | ----------: | --------------------------------------------------------------------------------------- |
| 5.0% |           1 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:738` |
| 5.0% |           1 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:739` |

##### `Singleton::SingletonClassMethods#instance` (`/usr/local/lib/ruby/3.4.0/singleton.rb:126`)

|     % | CPU samples | Location                                     |
| ----: | ----------: | -------------------------------------------- |
| 16.7% |           1 | `/usr/local/lib/ruby/3.4.0/singleton.rb:127` |

##### `Gem::Version#canonical_segments` (`/usr/local/lib/ruby/3.4.0/rubygems/version.rb:409`)

|      % | CPU samples | Location                                            |
| -----: | ----------: | --------------------------------------------------- |
| 100.0% |           2 | `/usr/local/lib/ruby/3.4.0/rubygems/version.rb:410` |

##### `OpenSSL::Cipher#random_iv` (`/usr/local/lib/ruby/3.4.0/openssl/cipher.rb:55`)

|     % | CPU samples | Location                                         |
| ----: | ----------: | ------------------------------------------------ |
| 50.0% |           1 | `/usr/local/lib/ruby/3.4.0/openssl/cipher.rb:56` |

##### `Random::Formatter#uuid` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb:170`)

|     % | CPU samples | Location                                            |
| ----: | ----------: | --------------------------------------------------- |
| 50.0% |           1 | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:171` |

##### `StatusesController#index` (`./app/controllers/statuses_controller.rb:4`)

|     % | CPU samples | Location                                     |
| ----: | ----------: | -------------------------------------------- |
| 50.0% |           1 | `./app/controllers/statuses_controller.rb:5` |

##### `Dir.glob` (`<internal:dir>:410`)

|      % | CPU samples | Location             |
| -----: | ----------: | -------------------- |
| 100.0% |           1 | `<internal:dir>:412` |

##### `<top (required)>` (`./profile.rb`)

|      % | CPU samples | Location          |
| -----: | ----------: | ----------------- |
| 100.0% |           1 | `./profile.rb:13` |

### Total CPU samples

Functions with the most samples collected within the function and its callees.

|     % | CPU samples | Function                               | Location                                                                                        |
| ----: | ----------: | -------------------------------------- | ----------------------------------------------------------------------------------------------- |
| 79.6% |       4,723 | `<main>`                               | `./stackprof.rb`                                                                                |
| 79.6% |       4,723 | `<top (required)>`                     | `./profile.rb`                                                                                  |
| 79.6% |       4,723 | `Kernel#load`                          | `<unknown>`                                                                                     |
| 79.6% |       4,723 | `StackProf.run`                        | `<unknown>`                                                                                     |
| 79.6% |       4,723 | `block in <main>`                      | `./stackprof.rb:17`                                                                             |
| 79.1% |       4,693 | `Rails::Engine#call`                   | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb:532`                                 |
| 78.9% |       4,679 | `ActionDispatch::AssumeSSL#call`       | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb:18`       |
| 78.9% |       4,678 | `ActionDispatch::SSL#call`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:88`              |
| 78.5% |       4,658 | `Rack::Sendfile#call`                  | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`                                    |
| 78.5% |       4,654 | `ActionDispatch::Static#call`          | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:26`           |
| 78.0% |       4,624 | `ActionDispatch::Executor#call`        | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb:13`         |
| 77.5% |       4,594 | `Rack::Runtime#call`                   | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`                                      |
| 77.4% |       4,591 | `Rack::MethodOverride#call`            | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19`                              |
| 77.4% |       4,590 | `ActionDispatch::RequestId#call`       | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:31`       |
| 77.2% |       4,581 | `Rails::Rack::Logger#call_app`         | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:33`                             |
| 77.2% |       4,578 | `ActionDispatch::RemoteIp#call`        | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb:95`        |
| 77.1% |       4,575 | `Rails::Rack::Logger#call`             | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:20`                             |
| 77.1% |       4,575 | `Rails::Rack::SilenceRequest#call`     | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb:27`                    |
| 76.9% |       4,561 | `ActionDispatch::ShowExceptions#call`  | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb:31`  |
| 76.9% |       4,558 | `ActionDispatch::DebugExceptions#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb:30` |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|     % | CPU samples | Function                                      | Location    |
| ----: | ----------: | --------------------------------------------- | ----------- |
| 79.6% |       4,723 | `Kernel#load`                                 | `<unknown>` |
| 79.6% |       4,723 | `StackProf.run`                               | `<unknown>` |
| 64.3% |       3,811 | `Kernel#public_send`                          | `<unknown>` |
| 21.7% |       1,285 | `Integer#upto`                                | `<unknown>` |
|  7.2% |         425 | `Hash#each`                                   | `<unknown>` |
|  5.0% |         298 | `Nokogiri::XML::Node#children`                | `<unknown>` |
|  4.9% |         292 | `Nokogiri::Gumbo.fragment`                    | `<unknown>` |
|  4.8% |         287 | `Kernel#catch`                                | `<unknown>` |
|  3.8% |         228 | `Kernel#extend`                               | `<unknown>` |
|  3.8% |         223 | `Nokogiri::HTML4::Document.new`               | `<unknown>` |
|  3.5% |         208 | `Module#extend_object`                        | `<unknown>` |
|  3.5% |         208 | `Nokogiri::XML::Node#html_standard_serialize` | `<unknown>` |
|  3.2% |         190 | `Class#new`                                   | `<unknown>` |
|  2.7% |         160 | `Digest::Base#<<`                             | `<unknown>` |
|  1.8% |         108 | `Hash#fetch`                                  | `<unknown>` |
|  1.7% |         100 | `Nokogiri::XML::DocumentFragment.native_new`  | `<unknown>` |
|  1.6% |          94 | `Nokogiri::XML::Node#attribute_nodes`         | `<unknown>` |
|  1.1% |          66 | `String#gsub`                                 | `<unknown>` |
|  0.9% |          55 | `Kernel#dup`                                  | `<unknown>` |
|  0.9% |          55 | `String#gsub!`                                | `<unknown>` |

##### Third-party

|     % | CPU samples | Function                                                 | Location                                                                                         |
| ----: | ----------: | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 79.1% |       4,693 | `Rails::Engine#call`                                     | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb:532`                                  |
| 78.9% |       4,679 | `ActionDispatch::AssumeSSL#call`                         | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb:18`        |
| 78.9% |       4,678 | `ActionDispatch::SSL#call`                               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:88`               |
| 78.5% |       4,658 | `Rack::Sendfile#call`                                    | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`                                     |
| 78.5% |       4,654 | `ActionDispatch::Static#call`                            | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:26`            |
| 78.0% |       4,624 | `ActionDispatch::Executor#call`                          | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb:13`          |
| 77.5% |       4,594 | `Rack::Runtime#call`                                     | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`                                       |
| 77.4% |       4,591 | `Rack::MethodOverride#call`                              | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19`                               |
| 77.4% |       4,590 | `ActionDispatch::RequestId#call`                         | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:31`        |
| 77.2% |       4,581 | `Rails::Rack::Logger#call_app`                           | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:33`                              |
| 77.2% |       4,578 | `ActionDispatch::RemoteIp#call`                          | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb:95`         |
| 77.1% |       4,575 | `Rails::Rack::Logger#call`                               | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:20`                              |
| 77.1% |       4,575 | `Rails::Rack::SilenceRequest#call`                       | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb:27`                     |
| 76.9% |       4,561 | `ActionDispatch::ShowExceptions#call`                    | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb:31`   |
| 76.9% |       4,558 | `ActionDispatch::DebugExceptions#call`                   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb:30`  |
| 76.8% |       4,555 | `ActionDispatch::Callbacks#call`                         | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb:28`         |
| 76.7% |       4,552 | `ActionDispatch::Cookies#call`                           | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:706`          |
| 76.2% |       4,518 | `Rack::Session::Abstract::Persisted#call`                | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267`                  |
| 76.1% |       4,516 | `Rack::Session::Abstract::Persisted#context`             | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:271`                  |
| 74.3% |       4,407 | `ActionDispatch::ContentSecurityPolicy::Middleware#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/content_security_policy.rb:37` |

##### Garbage collector

|     % | CPU samples | Function              | Location    |
| ----: | ----------: | --------------------- | ----------- |
| 20.1% |       1,195 | `(garbage collector)` | `<unknown>` |
| 13.9% |         825 | `(sweeping)`          | `<unknown>` |
|  6.2% |         370 | `(marking)`           | `<unknown>` |

##### Standard library

|     % | CPU samples | Function                                    | Location                                            |
| ----: | ----------: | ------------------------------------------- | --------------------------------------------------- |
| 73.8% |       4,375 | `Array#each`                                | `<internal:array>:219`                              |
|  0.6% |          37 | `block (2 levels) in replace_require`       | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb:73`      |
|  0.5% |          31 | `Kernel#tap`                                | `<internal:kernel>:89`                              |
|  0.4% |          21 | `Set#include?`                              | `/usr/local/lib/ruby/3.4.0/set.rb:396`              |
|  0.3% |          16 | `OpenSSL::HMAC.digest`                      | `/usr/local/lib/ruby/3.4.0/openssl/hmac.rb:35`      |
|  0.2% |          14 | `MonitorMixin#mon_synchronize`              | `/usr/local/lib/ruby/3.4.0/monitor.rb:200`          |
|  0.2% |          11 | `block (3 levels) in <class:Digest>`        | `/usr/local/lib/ruby/3.4.0/openssl/digest.rb:31`    |
|  0.2% |           9 | `Gem::Version#<=>`                          | `/usr/local/lib/ruby/3.4.0/rubygems/version.rb:360` |
|  0.2% |           9 | `Integer#times`                             | `<internal:numeric>:250`                            |
|  0.1% |           6 | `Singleton::SingletonClassMethods#instance` | `/usr/local/lib/ruby/3.4.0/singleton.rb:126`        |
|  0.1% |           5 | `OpenSSL::Cipher#random_iv`                 | `/usr/local/lib/ruby/3.4.0/openssl/cipher.rb:55`    |
|  0.1% |           5 | `Random::Formatter#random_bytes`            | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:72`  |
|  0.1% |           5 | `Random::Formatter#uuid`                    | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:170` |
|  0.1% |           4 | `Array#select`                              | `<internal:array>:262`                              |
|  0.1% |           4 | `Gem::BUNDLED_GEMS.warning?`                | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb:132`     |
|  0.1% |           4 | `Kernel#Float`                              | `<internal:kernel>:193`                             |
|  0.1% |           4 | `OpenSSL::PKCS5.pbkdf2_hmac`                | `/usr/local/lib/ruby/3.4.0/openssl/pkcs5.rb:13`     |
|  0.1% |           3 | `MonitorMixin#initialize`                   | `/usr/local/lib/ruby/3.4.0/monitor.rb:222`          |
|  0.1% |           3 | `MonitorMixin#mon_initialize`               | `/usr/local/lib/ruby/3.4.0/monitor.rb:229`          |
| <0.1% |           2 | `Array#map`                                 | `<internal:array>:237`                              |

##### Unknown

|    % | CPU samples | Function          | Location    |
| ---: | ----------: | ----------------- | ----------- |
| 2.3% |         137 | `(no call stack)` | `<unknown>` |

##### Ours

|     % | CPU samples | Function                                                                                         | Location                                     |
| ----: | ----------: | ------------------------------------------------------------------------------------------------ | -------------------------------------------- |
| 79.6% |       4,723 | `<main>`                                                                                         | `./stackprof.rb`                             |
| 79.6% |       4,723 | `<top (required)>`                                                                               | `./profile.rb`                               |
| 79.6% |       4,723 | `block in <main>`                                                                                | `./stackprof.rb:17`                          |
| 30.9% |       1,835 | `#<Class:0x0000ffff722f5478>#_app_views_statuses_index_html_erb___3348284371424984921_3136`      | `./app/views/statuses/index.html.erb`        |
| 29.9% |       1,771 | `#<Class:0x0000ffff8b715008>#_app_views_statuses_index_html_erb___219685939549201912_3136`       | `./app/views/statuses/index.html.erb`        |
|  1.8% |         104 | `#<Class:0x0000ffff8b715008>#_app_views_layouts_application_html_erb__613115042144648168_3960`   | `./app/views/layouts/application.html.erb`   |
|  1.7% |         101 | `#<Class:0x0000ffff722f5478>#_app_views_layouts_application_html_erb___2549950913700509291_3960` | `./app/views/layouts/application.html.erb`   |
|  0.1% |           3 | `StatusesController#index`                                                                       | `./app/controllers/statuses_controller.rb:4` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise.

##### `<top (required)>` (`./profile.rb`)

|      % | CPU samples | Caller        | Location    |
| -----: | ----------: | ------------- | ----------- |
| 100.0% |       4,723 | `Kernel#load` | `<unknown>` |

##### `Kernel#load` (`<unknown>`)

|      % | CPU samples | Caller            | Location            |
| -----: | ----------: | ----------------- | ------------------- |
| 100.0% |       4,723 | `block in <main>` | `./stackprof.rb:17` |

##### `StackProf.run` (`<unknown>`)

|      % | CPU samples | Caller   | Location         |
| -----: | ----------: | -------- | ---------------- |
| 100.0% |       4,723 | `<main>` | `./stackprof.rb` |

##### `block in <main>` (`./stackprof.rb:17`)

|      % | CPU samples | Caller          | Location    |
| -----: | ----------: | --------------- | ----------- |
| 100.0% |       4,723 | `StackProf.run` | `<unknown>` |

##### `Rails::Engine#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb:532`)

|      % | CPU samples | Caller             | Location       |
| -----: | ----------: | ------------------ | -------------- |
| 100.0% |       4,693 | `<top (required)>` | `./profile.rb` |

##### `ActionDispatch::AssumeSSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb:18`)

|      % | CPU samples | Caller               | Location                                                        |
| -----: | ----------: | -------------------- | --------------------------------------------------------------- |
| 100.0% |       4,679 | `Rails::Engine#call` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb:532` |

##### `ActionDispatch::SSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:88`)

|      % | CPU samples | Caller                           | Location                                                                                  |
| -----: | ----------: | -------------------------------- | ----------------------------------------------------------------------------------------- |
| 100.0% |       4,678 | `ActionDispatch::AssumeSSL#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb:18` |
|   0.4% |          18 | `Kernel#tap`                     | `<internal:kernel>:89`                                                                    |

##### `Rack::Sendfile#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`)

|      % | CPU samples | Caller                     | Location                                                                           |
| -----: | ----------: | -------------------------- | ---------------------------------------------------------------------------------- |
| 100.0% |       4,658 | `ActionDispatch::SSL#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:88` |

##### `ActionDispatch::Static#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:26`)

|      % | CPU samples | Caller                | Location                                                     |
| -----: | ----------: | --------------------- | ------------------------------------------------------------ |
| 100.0% |       4,654 | `Rack::Sendfile#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130` |

##### `ActionDispatch::Executor#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb:13`)

|     % | CPU samples | Caller                        | Location                                                                              |
| ----: | ----------: | ----------------------------- | ------------------------------------------------------------------------------------- |
| 99.7% |       4,610 | `ActionDispatch::Static#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:26` |
|  0.3% |          14 | `Rack::BodyProxy#close`       | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb:28`                         |

##### `Rack::Runtime#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`)

|      % | CPU samples | Caller                          | Location                                                                                |
| -----: | ----------: | ------------------------------- | --------------------------------------------------------------------------------------- |
| 100.0% |       4,594 | `ActionDispatch::Executor#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb:13` |

##### `Rack::MethodOverride#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19`)

|      % | CPU samples | Caller               | Location                                                   |
| -----: | ----------: | -------------------- | ---------------------------------------------------------- |
| 100.0% |       4,591 | `Rack::Runtime#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22` |

##### `ActionDispatch::RequestId#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:31`)

|      % | CPU samples | Caller                      | Location                                                           |
| -----: | ----------: | --------------------------- | ------------------------------------------------------------------ |
| 100.0% |       4,590 | `Rack::MethodOverride#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19` |

##### `Rails::Rack::Logger#call_app` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:33`)

|     % | CPU samples | Caller                     | Location                                                            |
| ----: | ----------: | -------------------------- | ------------------------------------------------------------------- |
| 99.7% |       4,569 | `Rails::Rack::Logger#call` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:20` |
|  0.3% |          12 | `Rack::BodyProxy#close`    | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb:28`       |

##### `ActionDispatch::RemoteIp#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb:95`)

|      % | CPU samples | Caller                           | Location                                                                                  |
| -----: | ----------: | -------------------------------- | ----------------------------------------------------------------------------------------- |
| 100.0% |       4,578 | `ActionDispatch::RequestId#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:31` |

##### `Rails::Rack::Logger#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:20`)

|      % | CPU samples | Caller                             | Location                                                                     |
| -----: | ----------: | ---------------------------------- | ---------------------------------------------------------------------------- |
| 100.0% |       4,575 | `Rails::Rack::SilenceRequest#call` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb:27` |

##### `Rails::Rack::SilenceRequest#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb:27`)

|      % | CPU samples | Caller                          | Location                                                                                 |
| -----: | ----------: | ------------------------------- | ---------------------------------------------------------------------------------------- |
| 100.0% |       4,575 | `ActionDispatch::RemoteIp#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb:95` |

##### `ActionDispatch::ShowExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb:31`)

|      % | CPU samples | Caller                         | Location                                                            |
| -----: | ----------: | ------------------------------ | ------------------------------------------------------------------- |
| 100.0% |       4,561 | `Rails::Rack::Logger#call_app` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:33` |

##### `ActionDispatch::DebugExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb:30`)

|      % | CPU samples | Caller                                | Location                                                                                       |
| -----: | ----------: | ------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 100.0% |       4,558 | `ActionDispatch::ShowExceptions#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb:31` |

##### `ActionDispatch::Callbacks#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb:28`)

|      % | CPU samples | Caller                                 | Location                                                                                        |
| -----: | ----------: | -------------------------------------- | ----------------------------------------------------------------------------------------------- |
| 100.0% |       4,555 | `ActionDispatch::DebugExceptions#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb:30` |

##### `ActionDispatch::Cookies#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:706`)

|      % | CPU samples | Caller                           | Location                                                                                 |
| -----: | ----------: | -------------------------------- | ---------------------------------------------------------------------------------------- |
| 100.0% |       4,552 | `ActionDispatch::Callbacks#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb:28` |

##### `Rack::Session::Abstract::Persisted#call` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267`)

|      % | CPU samples | Caller                         | Location                                                                                |
| -----: | ----------: | ------------------------------ | --------------------------------------------------------------------------------------- |
| 100.0% |       4,518 | `ActionDispatch::Cookies#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:706` |

##### `Rack::Session::Abstract::Persisted#context` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:271`)

|      % | CPU samples | Caller                                    | Location                                                                        |
| -----: | ----------: | ----------------------------------------- | ------------------------------------------------------------------------------- |
| 100.0% |       4,516 | `Rack::Session::Abstract::Persisted#call` | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267` |

##### `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/content_security_policy.rb:37`)

|      % | CPU samples | Caller                                       | Location                                                                        |
| -----: | ----------: | -------------------------------------------- | ------------------------------------------------------------------------------- |
| 100.0% |       4,407 | `Rack::Session::Abstract::Persisted#context` | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:271` |

##### `Array#each` (`<internal:array>:219`)

|     % | CPU samples | Caller                                                                                      | Location                                                                                    |
| ----: | ----------: | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 95.7% |       4,185 | `ActionDispatch::Journey::Router#recognize`                                                 | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb:43`          |
| 42.1% |       1,843 | `#<Class:0x0000ffff722f5478>#_app_views_statuses_index_html_erb___3348284371424984921_3136` | `./app/views/statuses/index.html.erb`                                                       |
| 40.5% |       1,770 | `#<Class:0x0000ffff8b715008>#_app_views_statuses_index_html_erb___219685939549201912_3136`  | `./app/views/statuses/index.html.erb`                                                       |
|  7.1% |         312 | `Rails::HTML::PermitScrubber#scrub_attributes`                                              | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:112`         |
|  5.6% |         244 | `Nokogiri::XML::Document#decorate`                                                          | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |

##### `Kernel#public_send` (`<unknown>`)

|      % | CPU samples | Caller                                                            | Location                                                                               |
| -----: | ----------: | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 100.0% |       3,811 | `ActionView::Base#_run`                                           | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb:264`                  |
|  15.4% |         588 | `ActionView::Helpers::NumberHelper#delegate_number_helper_method` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb:130` |

##### `#<Class:0x0000ffff722f5478>#_app_views_statuses_index_html_erb___3348284371424984921_3136` (`./app/views/statuses/index.html.erb`)

|      % | CPU samples | Caller               | Location               |
| -----: | ----------: | -------------------- | ---------------------- |
| 100.1% |       1,837 | `Array#each`         | `<internal:array>:219` |
| 100.0% |       1,835 | `Kernel#public_send` | `<unknown>`            |

##### `#<Class:0x0000ffff8b715008>#_app_views_statuses_index_html_erb___219685939549201912_3136` (`./app/views/statuses/index.html.erb`)

|      % | CPU samples | Caller               | Location               |
| -----: | ----------: | -------------------- | ---------------------- |
| 100.0% |       1,771 | `Kernel#public_send` | `<unknown>`            |
|  99.8% |       1,767 | `Array#each`         | `<internal:array>:219` |

##### `Integer#upto` (`<unknown>`)

|      % | CPU samples | Caller                        | Location                                                                                    |
| -----: | ----------: | ----------------------------- | ------------------------------------------------------------------------------------------- |
| 109.9% |       1,412 | `Nokogiri::XML::NodeSet#each` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233` |

##### `(sweeping)` (`<unknown>`)

|      % | CPU samples | Caller                | Location    |
| -----: | ----------: | --------------------- | ----------- |
| 100.0% |         825 | `(garbage collector)` | `<unknown>` |

##### `Hash#each` (`<unknown>`)

|     % | CPU samples | Caller                                     | Location                                                                                    |
| ----: | ----------: | ------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 92.9% |         395 | `Nokogiri::XML::Document#decorate`         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |
|  5.6% |          24 | `ActionDispatch::Cookies::CookieJar#write` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:429`     |
|  0.7% |           3 | `ActiveSupport::ParameterFilter#call`      | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/parameter_filter.rb:125`     |
|  0.2% |           1 | `ActionDispatch::Response#initialize`      | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/response.rb:198`          |
|  0.2% |           1 | `Enumerable#map`                           | `<unknown>`                                                                                 |

##### `(marking)` (`<unknown>`)

|      % | CPU samples | Caller                | Location    |
| -----: | ----------: | --------------------- | ----------- |
| 100.0% |         370 | `(garbage collector)` | `<unknown>` |

##### `Nokogiri::XML::Node#children` (`<unknown>`)

|     % | CPU samples | Caller                                              | Location                                                                                             |
| ----: | ----------: | --------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| 51.3% |         153 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb:131`                                    |
| 17.4% |          52 | `Nokogiri::XML::DocumentFragment#to_html`           | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb:138` |

##### `Nokogiri::Gumbo.fragment` (`<unknown>`)

|      % | CPU samples | Caller                                         | Location                                                                                               |
| -----: | ----------: | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| 100.0% |         292 | `Nokogiri::HTML5::DocumentFragment#initialize` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:146` |

##### `Kernel#catch` (`<unknown>`)

|     % | CPU samples | Caller                                                            | Location                                                                         |
| ----: | ----------: | ----------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| 95.5% |         274 | `I18n::Base#translate_key`                                        | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:422`                             |
| 51.9% |         149 | `I18n::Backend::Fallbacks#translate`                              | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`            |
|  4.5% |          13 | `ActiveSupport::Callbacks::CallbackChain::DefaultTerminator#call` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb:666` |
|  3.1% |           9 | `I18n::Backend::Fallbacks#resolve_entry`                          | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:75`            |

##### `Kernel#extend` (`<unknown>`)

|      % | CPU samples | Caller                             | Location                                                                                    |
| -----: | ----------: | ---------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |         228 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |

##### `Nokogiri::HTML4::Document.new` (`<unknown>`)

|      % | CPU samples | Caller                                             | Location                                                          |
| -----: | ----------: | -------------------------------------------------- | ----------------------------------------------------------------- |
| 100.0% |         223 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:171` |

##### `Module#extend_object` (`<unknown>`)

|      % | CPU samples | Caller          | Location    |
| -----: | ----------: | --------------- | ----------- |
| 100.0% |         208 | `Kernel#extend` | `<unknown>` |

##### `Nokogiri::XML::Node#html_standard_serialize` (`<unknown>`)

|      % | CPU samples | Caller                           | Location                                                                                 |
| -----: | ----------: | -------------------------------- | ---------------------------------------------------------------------------------------- |
| 100.0% |         208 | `Nokogiri::HTML5::Node#write_to` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:39` |

##### `Class#new` (`<unknown>`)

|     % | CPU samples | Caller                                                       | Location                                                                                                |
| ----: | ----------: | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| 23.7% |          45 | `ActionDispatch::Cookies::ChainedCookieJars#encrypted`       | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:274`                 |
| 10.5% |          20 | `Rails::HTML::Concern::Scrubber::SafeList#scrub`             | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:160`                     |
|  7.4% |          14 | `OpenSSL::HMAC.digest`                                       | `/usr/local/lib/ruby/3.4.0/openssl/hmac.rb:35`                                                          |
|  6.8% |          13 | `ActiveSupport::NumberHelper::NumberConverter.convert`       | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb:123`   |
|  5.8% |          11 | `ActionController::RequestForgeryProtection#csrf_token_hmac` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb:594` |

##### `Digest::Base#<<` (`<unknown>`)

|      % | CPU samples | Caller                   | Location                                                |
| -----: | ----------: | ------------------------ | ------------------------------------------------------- |
| 100.0% |         160 | `Rack::ETag#digest_body` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb:61` |

##### `Hash#fetch` (`<unknown>`)

|     % | CPU samples | Caller                                                       | Location                                                                                                |
| ----: | ----------: | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| 88.9% |          96 | `Rack::Request::Env#fetch_header`                            | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/request.rb:111`                                             |
| 63.9% |          69 | `ActionController::RequestForgeryProtection#real_csrf_token` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb:575` |
| 59.3% |          64 | `ActionDispatch::Request::Session::Options#id`               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/request/session.rb:65`                     |
|  5.6% |           6 | `I18n::Backend::Fallbacks#translate`                         | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`                                   |
|  1.9% |           2 | `Nokogiri::HTML5::DocumentFragment#noscript_parsing_mode`    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:173`  |

##### `#<Class:0x0000ffff8b715008>#_app_views_layouts_application_html_erb__613115042144648168_3960` (`./app/views/layouts/application.html.erb`)

|      % | CPU samples | Caller               | Location    |
| -----: | ----------: | -------------------- | ----------- |
| 100.0% |         104 | `Kernel#public_send` | `<unknown>` |

##### `#<Class:0x0000ffff722f5478>#_app_views_layouts_application_html_erb___2549950913700509291_3960` (`./app/views/layouts/application.html.erb`)

|      % | CPU samples | Caller               | Location    |
| -----: | ----------: | -------------------- | ----------- |
| 100.0% |         101 | `Kernel#public_send` | `<unknown>` |

##### `Nokogiri::XML::DocumentFragment.native_new` (`<unknown>`)

|      % | CPU samples | Caller                                | Location                                                                                            |
| -----: | ----------: | ------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 100.0% |         100 | `Nokogiri::XML::DocumentFragment.new` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb:42` |

##### `Nokogiri::XML::Node#attribute_nodes` (`<unknown>`)

|     % | CPU samples | Caller                                                   | Location                                                                                |
| ----: | ----------: | -------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 90.4% |          85 | `Rails::HTML::PermitScrubber#scrub_attributes`           | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:112`     |
|  6.4% |           6 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:299`                    |
|  3.2% |           3 | `Nokogiri::XML::Node#attributes`                         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:737` |

##### `String#gsub` (`<unknown>`)

|     % | CPU samples | Caller                                                      | Location                                                                                 |
| ----: | ----------: | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| 59.1% |          39 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb:72` |
| 22.7% |          15 | `Loofah::HTML5::Scrub.decode_numeric_character_references`  | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:265`                     |
| 15.2% |          10 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!`    | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:299`                     |
|  3.0% |           2 | `URI::RFC2396_Parser#unescape`                              | `/usr/local/bundle/gems/uri-1.1.3/lib/uri/rfc2396_parser.rb:317`                         |

##### `Kernel#dup` (`<unknown>`)

|     % | CPU samples | Caller                                                                | Location                                                                                              |
| ----: | ----------: | --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 23.6% |          13 | `ActionController::UrlFor#url_options`                                | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/url_for.rb:37`                   |
| 23.6% |          13 | `ActiveSupport::NumberHelper::NumberConverter#default_format_options` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb:152` |
| 21.8% |          12 | `ActionDispatch::Journey::Format#evaluate`                            | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb:39`                  |
| 16.4% |           9 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options`    | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb:158` |
|  5.5% |           3 | `Rails::HTML::PermitScrubber#attributes=`                             | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:62`                    |

##### `String#gsub!` (`<unknown>`)

|     % | CPU samples | Caller                                                      | Location                                                                             |
| ----: | ----------: | ----------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| 81.8% |          45 | `Loofah::HTML5::Scrub.allowed_uri?`                         | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:230`                 |
| 14.5% |           8 | `URI._encode_uri_component`                                 | `/usr/local/bundle/gems/uri-1.1.3/lib/uri/common.rb:447`                             |
|  3.6% |           2 | `ActiveSupport::JSON::Encoding::JSONGemCoderEncoder#encode` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/json/encoding.rb:195` |

##### `block (2 levels) in replace_require` (`/usr/local/lib/ruby/3.4.0/bundled_gems.rb:73`)

|      % | CPU samples | Caller           | Location                                                                   |
| -----: | ----------: | ---------------- | -------------------------------------------------------------------------- |
| 262.2% |          97 | `Kernel#require` | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/core_ext/kernel.rb:23` |

##### `Kernel#tap` (`<internal:kernel>:89`)

|     % | CPU samples | Caller                                                       | Location                                                                                  |
| ----: | ----------: | ------------------------------------------------------------ | ----------------------------------------------------------------------------------------- |
| 61.3% |          19 | `ActionDispatch::SSL#call`                                   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:88`        |
| 22.6% |           7 | `ActiveSupport::ExecutionWrapper.run!`                       | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb:66`   |
| 12.9% |           4 | `ActionDispatch::Cookies::AbstractCookieJar#cookie_metadata` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:548`   |
|  3.2% |           1 | `ActionDispatch::RequestId#call`                             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:31` |

##### `Set#include?` (`/usr/local/lib/ruby/3.4.0/set.rb:396`)

|     % | CPU samples | Caller                                                   | Location                                                             |
| ----: | ----------: | -------------------------------------------------------- | -------------------------------------------------------------------- |
| 33.3% |           7 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:299` |
| 33.3% |           7 | `Loofah::HTML5::Scrub.scrub_attribute_value`             | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:110` |
| 23.8% |           5 | `Loofah::HTML5::Scrub.allowed_uri?`                      | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:230` |
|  9.5% |           2 | `I18n::Base#locale_available?`                           | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:405`                 |

##### `OpenSSL::HMAC.digest` (`/usr/local/lib/ruby/3.4.0/openssl/hmac.rb:35`)

|      % | CPU samples | Caller                                                       | Location                                                                                                |
| -----: | ----------: | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| 100.0% |          16 | `ActionController::RequestForgeryProtection#csrf_token_hmac` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb:594` |

##### `MonitorMixin#mon_synchronize` (`/usr/local/lib/ruby/3.4.0/monitor.rb:200`)

|     % | CPU samples | Caller                                | Location                                                                           |
| ----: | ----------: | ------------------------------------- | ---------------------------------------------------------------------------------- |
| 57.1% |           8 | `ActionDispatch::Response#commit!`    | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/response.rb:234` |
| 28.6% |           4 | `ActionDispatch::Response#sending?`   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/response.rb:257` |
| 14.3% |           2 | `ActionDispatch::Response#committed?` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/response.rb:258` |
|  7.1% |           1 | `ActionDispatch::Response#body=`      | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/response.rb:385` |

##### `block (3 levels) in <class:Digest>` (`/usr/local/lib/ruby/3.4.0/openssl/digest.rb:31`)

|      % | CPU samples | Caller      | Location    |
| -----: | ----------: | ----------- | ----------- |
| 100.0% |          11 | `Class#new` | `<unknown>` |

##### `Integer#times` (`<internal:numeric>:250`)

|     % | CPU samples | Caller                                                                                                     | Location                                                                                                          |
| ----: | ----------: | ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| 77.8% |           7 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#parameterize_args` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:247`                            |
| 22.2% |           2 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`                                            | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb:15` |

##### `Singleton::SingletonClassMethods#instance` (`/usr/local/lib/ruby/3.4.0/singleton.rb:126`)

|      % | CPU samples | Caller            | Location                                                                                    |
| -----: | ----------: | ----------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |           6 | `Nokogiri.jruby?` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/version/info.rb:216` |

##### `OpenSSL::Cipher#random_iv` (`/usr/local/lib/ruby/3.4.0/openssl/cipher.rb:55`)

|      % | CPU samples | Caller                                    | Location                                                                                 |
| -----: | ----------: | ----------------------------------------- | ---------------------------------------------------------------------------------------- |
| 100.0% |           5 | `ActiveSupport::MessageEncryptor#encrypt` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/message_encryptor.rb:277` |

##### `Random::Formatter#random_bytes` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb:72`)

|     % | CPU samples | Caller                             | Location                                            |
| ----: | ----------: | ---------------------------------- | --------------------------------------------------- |
| 40.0% |           2 | `Random::Formatter#urlsafe_base64` | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:146` |
| 40.0% |           2 | `Random::Formatter#uuid`           | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:170` |
| 20.0% |           1 | `Random::Formatter#hex`            | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:93`  |

##### `Random::Formatter#uuid` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb:170`)

|      % | CPU samples | Caller                                          | Location                                                                                  |
| -----: | ----------: | ----------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 100.0% |           5 | `ActionDispatch::RequestId#internal_request_id` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:46` |

##### `Array#select` (`<internal:array>:262`)

|     % | CPU samples | Caller                                                      | Location                                                                                |
| ----: | ----------: | ----------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 75.0% |           3 | `ActionView::FileSystemResolver#filter_and_sort_by_details` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template/resolver.rb:180`      |
| 25.0% |           1 | `ActiveSupport::BroadcastLogger#method_missing`             | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/broadcast_logger.rb:222` |

##### `Gem::BUNDLED_GEMS.warning?` (`/usr/local/lib/ruby/3.4.0/bundled_gems.rb:132`)

|      % | CPU samples | Caller                                | Location                                       |
| -----: | ----------: | ------------------------------------- | ---------------------------------------------- |
| 100.0% |           4 | `block (2 levels) in replace_require` | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb:73` |

##### `Kernel#Float` (`<internal:kernel>:193`)

|      % | CPU samples | Caller                                          | Location                                                                               |
| -----: | ----------: | ----------------------------------------------- | -------------------------------------------------------------------------------------- |
| 100.0% |           4 | `ActionView::Helpers::NumberHelper#parse_float` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb:172` |

##### `OpenSSL::PKCS5.pbkdf2_hmac` (`/usr/local/lib/ruby/3.4.0/openssl/pkcs5.rb:13`)

|      % | CPU samples | Caller                                     | Location                                                                            |
| -----: | ----------: | ------------------------------------------ | ----------------------------------------------------------------------------------- |
| 100.0% |           4 | `ActiveSupport::KeyGenerator#generate_key` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/key_generator.rb:41` |

##### `MonitorMixin#initialize` (`/usr/local/lib/ruby/3.4.0/monitor.rb:222`)

|      % | CPU samples | Caller                                | Location                                                                           |
| -----: | ----------: | ------------------------------------- | ---------------------------------------------------------------------------------- |
| 100.0% |           3 | `ActionDispatch::Response#initialize` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/response.rb:198` |

##### `MonitorMixin#mon_initialize` (`/usr/local/lib/ruby/3.4.0/monitor.rb:229`)

|      % | CPU samples | Caller                    | Location                                   |
| -----: | ----------: | ------------------------- | ------------------------------------------ |
| 100.0% |           3 | `MonitorMixin#initialize` | `/usr/local/lib/ruby/3.4.0/monitor.rb:222` |

##### `StatusesController#index` (`./app/controllers/statuses_controller.rb:4`)

|      % | CPU samples | Caller                                              | Location                                                                                         |
| -----: | ----------: | --------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |           3 | `ActionController::BasicImplicitRender#send_action` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb:7` |

##### `Array#map` (`<internal:array>:237`)

|       % | CPU samples | Caller                                                    | Location                                                                                  |
| ------: | ----------: | --------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 1300.0% |          26 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb:207` |
|  700.0% |          14 | `Rack::Utils.set_cookie_header`                           | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/utils.rb:376`                                 |
|  100.0% |           2 | `ActionDispatch::SSL#flag_cookies_as_secure!`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:129`       |
|  100.0% |           2 | `ActionView::FileSystemResolver#_find_all`                | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template/resolver.rb:131`        |
|  100.0% |           2 | `Rails::Rack::Logger#compute_tags`                        | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:64`                       |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise.

##### `<main>` (`./stackprof.rb`)

|      % | CPU samples | Callee          | Location    |
| -----: | ----------: | --------------- | ----------- |
| 100.0% |       4,723 | `StackProf.run` | `<unknown>` |

##### `<top (required)>` (`./profile.rb`)

|     % | CPU samples | Callee                  | Location                                                        |
| ----: | ----------: | ----------------------- | --------------------------------------------------------------- |
| 99.4% |       4,693 | `Rails::Engine#call`    | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb:532` |
|  0.6% |          27 | `Rack::BodyProxy#close` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb:28`   |
| <0.1% |           2 | `Comparable#<`          | `<unknown>`                                                     |

##### `Kernel#load` (`<unknown>`)

|      % | CPU samples | Callee             | Location       |
| -----: | ----------: | ------------------ | -------------- |
| 100.0% |       4,723 | `<top (required)>` | `./profile.rb` |

##### `StackProf.run` (`<unknown>`)

|      % | CPU samples | Callee            | Location            |
| -----: | ----------: | ----------------- | ------------------- |
| 100.0% |       4,723 | `block in <main>` | `./stackprof.rb:17` |

##### `block in <main>` (`./stackprof.rb:17`)

|      % | CPU samples | Callee        | Location    |
| -----: | ----------: | ------------- | ----------- |
| 100.0% |       4,723 | `Kernel#load` | `<unknown>` |

##### `Rails::Engine#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb:532`)

|     % | CPU samples | Callee                             | Location                                                                                  |
| ----: | ----------: | ---------------------------------- | ----------------------------------------------------------------------------------------- |
| 99.7% |       4,679 | `ActionDispatch::AssumeSSL#call`   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb:18` |
|  0.3% |          12 | `Rails::Application#build_request` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/application.rb:635`                      |

##### `ActionDispatch::AssumeSSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb:18`)

|      % | CPU samples | Callee                     | Location                                                                           |
| -----: | ----------: | -------------------------- | ---------------------------------------------------------------------------------- |
| 100.0% |       4,678 | `ActionDispatch::SSL#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:88` |

##### `ActionDispatch::SSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:88`)

|     % | CPU samples | Callee                                        | Location                                                                            |
| ----: | ----------: | --------------------------------------------- | ----------------------------------------------------------------------------------- |
| 99.6% |       4,658 | `Rack::Sendfile#call`                         | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`                        |
|  0.4% |          19 | `Kernel#tap`                                  | `<internal:kernel>:89`                                                              |
|  0.3% |          14 | `ActionDispatch::SSL#flag_cookies_as_secure!` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:129` |
|  0.1% |           3 | `ActionDispatch::SSL#set_hsts_header!`        | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:103` |
| <0.1% |           1 | `ActionDispatch::SSL#initialize`              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:76`  |

##### `Rack::Sendfile#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`)

|     % | CPU samples | Callee                        | Location                                                                              |
| ----: | ----------: | ----------------------------- | ------------------------------------------------------------------------------------- |
| 99.9% |       4,654 | `ActionDispatch::Static#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:26` |
| <0.1% |           2 | `Kernel#respond_to?`          | `<unknown>`                                                                           |

##### `ActionDispatch::Static#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:26`)

|     % | CPU samples | Callee                                | Location                                                                                |
| ----: | ----------: | ------------------------------------- | --------------------------------------------------------------------------------------- |
| 99.1% |       4,610 | `ActionDispatch::Executor#call`       | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb:13` |
|  0.9% |          43 | `ActionDispatch::FileHandler#attempt` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:69`   |

##### `ActionDispatch::Executor#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb:13`)

|     % | CPU samples | Callee                                      | Location                                                                                 |
| ----: | ----------: | ------------------------------------------- | ---------------------------------------------------------------------------------------- |
| 99.4% |       4,594 | `Rack::Runtime#call`                        | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`                               |
|  0.3% |          14 | `ActiveSupport::ExecutionWrapper#complete!` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb:135` |
|  0.2% |           8 | `ActiveSupport::ExecutionWrapper.run!`      | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb:66`  |
| <0.1% |           2 | `Class#new`                                 | `<unknown>`                                                                              |

##### `Rack::Runtime#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`)

|     % | CPU samples | Callee                      | Location                                                           |
| ----: | ----------: | --------------------------- | ------------------------------------------------------------------ |
| 99.9% |       4,591 | `Rack::MethodOverride#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19` |

##### `Rack::MethodOverride#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19`)

|      % | CPU samples | Callee                           | Location                                                                                  |
| -----: | ----------: | -------------------------------- | ----------------------------------------------------------------------------------------- |
| 100.0% |       4,590 | `ActionDispatch::RequestId#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:31` |

##### `ActionDispatch::RequestId#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:31`)

|     % | CPU samples | Callee                                      | Location                                                                                  |
| ----: | ----------: | ------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 99.7% |       4,578 | `ActionDispatch::RemoteIp#call`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb:95`  |
|  0.1% |           6 | `ActionDispatch::RequestId#make_request_id` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:38` |
| <0.1% |           2 | `Class#new`                                 | `<unknown>`                                                                               |
| <0.1% |           1 | `Kernel#tap`                                | `<internal:kernel>:89`                                                                    |

##### `Rails::Rack::Logger#call_app` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:33`)

|     % | CPU samples | Callee                                                    | Location                                                                                         |
| ----: | ----------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 99.6% |       4,561 | `ActionDispatch::ShowExceptions#call`                     | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb:31`   |
|  0.3% |          12 | `Rails::Rack::Logger#finish_request_instrumentation`      | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:81`                              |
|  0.1% |           3 | `ActiveSupport::BroadcastLogger#info`                     | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/broadcast_logger.rb:128`          |
| <0.1% |           1 | `ActiveSupport::Notifications.instrumenter`               | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb:269`             |
| <0.1% |           1 | `ActiveSupport::Notifications::Instrumenter#build_handle` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb:78` |

##### `ActionDispatch::RemoteIp#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb:95`)

|     % | CPU samples | Callee                             | Location                                                                     |
| ----: | ----------: | ---------------------------------- | ---------------------------------------------------------------------------- |
| 99.9% |       4,575 | `Rails::Rack::SilenceRequest#call` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb:27` |
| <0.1% |           1 | `Class#new`                        | `<unknown>`                                                                  |

##### `Rails::Rack::Logger#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:20`)

|     % | CPU samples | Callee                                          | Location                                                                                |
| ----: | ----------: | ----------------------------------------------- | --------------------------------------------------------------------------------------- |
| 99.9% |       4,569 | `Rails::Rack::Logger#call_app`                  | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:33`                     |
|  0.1% |           3 | `Rails::Rack::Logger#compute_tags`              | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:64`                     |
| <0.1% |           2 | `ActiveSupport::BroadcastLogger#method_missing` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/broadcast_logger.rb:222` |

##### `Rails::Rack::SilenceRequest#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb:27`)

|      % | CPU samples | Callee                     | Location                                                            |
| -----: | ----------: | -------------------------- | ------------------------------------------------------------------- |
| 100.0% |       4,575 | `Rails::Rack::Logger#call` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:20` |

##### `ActionDispatch::ShowExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb:31`)

|     % | CPU samples | Callee                                 | Location                                                                                        |
| ----: | ----------: | -------------------------------------- | ----------------------------------------------------------------------------------------------- |
| 99.9% |       4,558 | `ActionDispatch::DebugExceptions#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb:30` |

##### `ActionDispatch::DebugExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb:30`)

|     % | CPU samples | Callee                           | Location                                                                                 |
| ----: | ----------: | -------------------------------- | ---------------------------------------------------------------------------------------- |
| 99.9% |       4,555 | `ActionDispatch::Callbacks#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb:28` |

##### `ActionDispatch::Callbacks#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb:28`)

|      % | CPU samples | Callee                                   | Location                                                                                |
| -----: | ----------: | ---------------------------------------- | --------------------------------------------------------------------------------------- |
| 100.0% |       4,554 | `ActiveSupport::Callbacks#run_callbacks` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb:97`         |
|  99.9% |       4,552 | `ActionDispatch::Cookies#call`           | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:706` |

##### `ActionDispatch::Cookies#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:706`)

|     % | CPU samples | Callee                                            | Location                                                                                |
| ----: | ----------: | ------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 99.3% |       4,518 | `Rack::Session::Abstract::Persisted#call`         | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267`         |
|  0.5% |          24 | `ActionDispatch::Cookies::CookieJar#write`        | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:429` |
|  0.1% |           3 | `Rack::Response.[]`                               | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/response.rb:24`                             |
| <0.1% |           1 | `ActionDispatch::RequestCookieMethods#cookie_jar` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:13`  |

##### `Rack::Session::Abstract::Persisted#call` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267`)

|      % | CPU samples | Callee                                       | Location                                                                        |
| -----: | ----------: | -------------------------------------------- | ------------------------------------------------------------------------------- |
| 100.0% |       4,516 | `Rack::Session::Abstract::Persisted#context` | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:271` |

##### `Rack::Session::Abstract::Persisted#context` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:271`)

|     % | CPU samples | Callee                                                   | Location                                                                                              |
| ----: | ----------: | -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 97.6% |       4,407 | `ActionDispatch::ContentSecurityPolicy::Middleware#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/content_security_policy.rb:37`      |
|  2.1% |          95 | `ActionDispatch::Session::SessionObject#commit_session`  | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/session/abstract_store.rb:72` |
|  0.1% |           6 | `ActionDispatch::Session::SessionObject#prepare_session` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/session/abstract_store.rb:77` |
| <0.1% |           1 | `Class#new`                                              | `<unknown>`                                                                                           |

##### `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/content_security_policy.rb:37`)

|     % | CPU samples | Callee            | Location                                                |
| ----: | ----------: | ----------------- | ------------------------------------------------------- |
| 99.9% |       4,401 | `Rack::Head#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/head.rb:14` |
|  0.1% |           3 | `Class#new`       | `<unknown>`                                             |

##### `Array#each` (`<internal:array>:219`)

|     % | CPU samples | Callee                                                                                      | Location                                                                                    |
| ----: | ----------: | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 95.7% |       4,185 | `ActionDispatch::Journey::Router#recognize`                                                 | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb:43`          |
| 42.0% |       1,837 | `#<Class:0x0000ffff722f5478>#_app_views_statuses_index_html_erb___3348284371424984921_3136` | `./app/views/statuses/index.html.erb`                                                       |
| 40.4% |       1,767 | `#<Class:0x0000ffff8b715008>#_app_views_statuses_index_html_erb___219685939549201912_3136`  | `./app/views/statuses/index.html.erb`                                                       |
|  7.1% |         311 | `Rails::HTML::PermitScrubber#scrub_attributes`                                              | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:112`         |
|  5.3% |         234 | `Nokogiri::XML::Document#decorate`                                                          | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |

##### `Kernel#public_send` (`<unknown>`)

|     % | CPU samples | Callee                                                                                           | Location                                                                             |
| ----: | ----------: | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| 48.2% |       1,835 | `#<Class:0x0000ffff722f5478>#_app_views_statuses_index_html_erb___3348284371424984921_3136`      | `./app/views/statuses/index.html.erb`                                                |
| 46.5% |       1,771 | `#<Class:0x0000ffff8b715008>#_app_views_statuses_index_html_erb___219685939549201912_3136`       | `./app/views/statuses/index.html.erb`                                                |
| 15.1% |         576 | `ActiveSupport::NumberHelper#number_to_delimited`                                                | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper.rb:264` |
|  2.7% |         104 | `#<Class:0x0000ffff8b715008>#_app_views_layouts_application_html_erb__613115042144648168_3960`   | `./app/views/layouts/application.html.erb`                                           |
|  2.7% |         101 | `#<Class:0x0000ffff722f5478>#_app_views_layouts_application_html_erb___2549950913700509291_3960` | `./app/views/layouts/application.html.erb`                                           |

##### `#<Class:0x0000ffff722f5478>#_app_views_statuses_index_html_erb___3348284371424984921_3136` (`./app/views/statuses/index.html.erb`)

|      % | CPU samples | Callee                                                    | Location                                                                                 |
| -----: | ----------: | --------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| 100.4% |       1,843 | `Array#each`                                              | `<internal:array>:219`                                                                   |
|  68.2% |       1,251 | `ActionView::Helpers::SanitizeHelper#sanitize`            | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb:117` |
|  16.8% |         308 | `ActionView::Helpers::NumberHelper#number_with_delimiter` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb:83`    |
|   5.8% |         106 | `block in define_url_helper`                              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:334`   |
|   2.7% |          50 | `ActionView::Helpers::UrlHelper#link_to`                  | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb:198`      |

##### `#<Class:0x0000ffff8b715008>#_app_views_statuses_index_html_erb___219685939549201912_3136` (`./app/views/statuses/index.html.erb`)

|     % | CPU samples | Callee                                                    | Location                                                                                 |
| ----: | ----------: | --------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| 99.9% |       1,770 | `Array#each`                                              | `<internal:array>:219`                                                                   |
| 67.3% |       1,192 | `ActionView::Helpers::SanitizeHelper#sanitize`            | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb:117` |
| 18.4% |         326 | `ActionView::Helpers::NumberHelper#number_with_delimiter` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb:83`    |
|  5.4% |          95 | `block in define_url_helper`                              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:334`   |
|  2.7% |          47 | `ActionView::Helpers::UrlHelper#link_to`                  | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb:198`      |

##### `Integer#upto` (`<unknown>`)

|      % | CPU samples | Callee                        | Location                                                                                    |
| -----: | ----------: | ----------------------------- | ------------------------------------------------------------------------------------------- |
| 109.5% |       1,407 | `Nokogiri::XML::NodeSet#each` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233` |

##### `(garbage collector)` (`<unknown>`)

|     % | CPU samples | Callee       | Location    |
| ----: | ----------: | ------------ | ----------- |
| 69.0% |         825 | `(sweeping)` | `<unknown>` |
| 31.0% |         370 | `(marking)`  | `<unknown>` |

##### `Hash#each` (`<unknown>`)

|     % | CPU samples | Callee                                     | Location                                                                                    |
| ----: | ----------: | ------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 85.2% |         362 | `Nokogiri::XML::Document#decorate`         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |
|  5.6% |          24 | `ActionDispatch::Cookies::CookieJar#write` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:429`     |
|  0.7% |           3 | `ActiveSupport::ParameterFilter#call`      | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/parameter_filter.rb:125`     |
|  0.2% |           1 | `ActionDispatch::Response#initialize`      | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/response.rb:198`          |
|  0.2% |           1 | `Enumerable#map`                           | `<unknown>`                                                                                 |

##### `Nokogiri::XML::Node#children` (`<unknown>`)

|     % | CPU samples | Callee                             | Location                                                                                    |
| ----: | ----------: | ---------------------------------- | ------------------------------------------------------------------------------------------- |
| 72.1% |         215 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |

##### `Nokogiri::Gumbo.fragment` (`<unknown>`)

|     % | CPU samples | Callee                                | Location    |
| ----: | ----------: | ------------------------------------- | ----------- |
| 18.5% |          54 | `Nokogiri::XML::Node#internal_subset` | `<unknown>` |

##### `Kernel#catch` (`<unknown>`)

|     % | CPU samples | Callee                                                            | Location                                                                         |
| ----: | ----------: | ----------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| 91.6% |         263 | `I18n::Base#translate_key`                                        | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:422`                             |
| 50.9% |         146 | `I18n::Backend::Fallbacks#translate`                              | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`            |
|  4.5% |          13 | `ActiveSupport::Callbacks::CallbackChain::DefaultTerminator#call` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb:666` |
|  2.8% |           8 | `I18n::Backend::Fallbacks#resolve_entry`                          | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:75`            |

##### `Kernel#extend` (`<unknown>`)

|     % | CPU samples | Callee                 | Location    |
| ----: | ----------: | ---------------------- | ----------- |
| 91.2% |         208 | `Module#extend_object` | `<unknown>` |
|  0.9% |           2 | `Module#extended`      | `<unknown>` |

##### `Nokogiri::HTML4::Document.new` (`<unknown>`)

|     % | CPU samples | Callee                                 | Location                                                          |
| ----: | ----------: | -------------------------------------- | ----------------------------------------------------------------- |
| 19.7% |          44 | `Loofah::DocumentDecorator#initialize` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:126` |

##### `Class#new` (`<unknown>`)

|     % | CPU samples | Callee                                                              | Location                                                                                |
| ----: | ----------: | ------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 23.2% |          44 | `ActionDispatch::Cookies::EncryptedKeyRotatingCookieJar#initialize` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:653` |
|  7.4% |          14 | `OpenSSL::HMAC#initialize`                                          | `<unknown>`                                                                             |
|  5.8% |          11 | `ActionView::LookupContext#initialize`                              | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/lookup_context.rb:232`         |
|  5.8% |          11 | `block (3 levels) in <class:Digest>`                                | `/usr/local/lib/ruby/3.4.0/openssl/digest.rb:31`                                        |
|  5.3% |          10 | `ActionDispatch::Response#initialize`                               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/response.rb:198`      |

##### `Hash#fetch` (`<unknown>`)

|     % | CPU samples | Callee                                                       | Location                                                                                                |
| ----: | ----------: | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| 63.9% |          69 | `ActionController::RequestForgeryProtection#real_csrf_token` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb:575` |
| 59.3% |          64 | `ActionDispatch::Request::Session::Options#id`               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/request/session.rb:65`                     |
| 57.4% |          62 | `ActionDispatch::Session::CookieStore#unpacked_cookie_data`  | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/session/cookie_store.rb:93`     |
| 10.2% |          11 | `ActionDispatch::Request#POST`                               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/request.rb:413`                       |
|  8.3% |           9 | `ActionDispatch::Request#GET`                                | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/request.rb:400`                       |

##### `#<Class:0x0000ffff8b715008>#_app_views_layouts_application_html_erb__613115042144648168_3960` (`./app/views/layouts/application.html.erb`)

|     % | CPU samples | Callee                                                    | Location                                                                                   |
| ----: | ----------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 72.1% |          75 | `ActionView::Helpers::CsrfHelper#csrf_meta_tags`          | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/csrf_helper.rb:22`        |
| 20.2% |          21 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb:207`  |
|  2.9% |           3 | `ActionView::OutputBuffer#<<`                             | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb:42`                    |
|  1.0% |           1 | `ActionView::OutputBuffer#safe_concat`                    | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb:56`                    |
|  1.0% |           1 | `ActionView::TemplateRenderer#render_with_layout`         | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb:71` |

##### `#<Class:0x0000ffff722f5478>#_app_views_layouts_application_html_erb___2549950913700509291_3960` (`./app/views/layouts/application.html.erb`)

|     % | CPU samples | Callee                                                    | Location                                                                                  |
| ----: | ----------: | --------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 62.4% |          63 | `ActionView::Helpers::CsrfHelper#csrf_meta_tags`          | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/csrf_helper.rb:22`       |
| 21.8% |          22 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb:207` |
|  7.9% |           8 | `ActionView::OutputBuffer#<<`                             | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb:42`                   |
|  1.0% |           1 | `ActionView::Helpers::CaptureHelper#content_for`          | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/capture_helper.rb:172`   |
|  1.0% |           1 | `ActionView::Helpers::CspHelper#csp_meta_tag`             | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/csp_helper.rb:17`        |

##### `Nokogiri::XML::DocumentFragment.native_new` (`<unknown>`)

|     % | CPU samples | Callee                             | Location                                                                                    |
| ----: | ----------: | ---------------------------------- | ------------------------------------------------------------------------------------------- |
| 86.0% |          86 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |

##### `Nokogiri::XML::Node#attribute_nodes` (`<unknown>`)

|     % | CPU samples | Callee                             | Location                                                                                    |
| ----: | ----------: | ---------------------------------- | ------------------------------------------------------------------------------------------- |
| 79.8% |          75 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |

##### `String#gsub` (`<unknown>`)

|     % | CPU samples | Callee                                                      | Location                                                                                 |
| ----: | ----------: | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| 15.2% |          10 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb:72` |

##### `Kernel#dup` (`<unknown>`)

|     % | CPU samples | Callee                  | Location    |
| ----: | ----------: | ----------------------- | ----------- |
| 49.1% |          27 | `Kernel#initialize_dup` | `<unknown>` |

##### `block (2 levels) in replace_require` (`/usr/local/lib/ruby/3.4.0/bundled_gems.rb:73`)

|      % | CPU samples | Callee                       | Location                                        |
| -----: | ----------: | ---------------------------- | ----------------------------------------------- |
| 245.9% |          91 | `Kernel.require`             | `<unknown>`                                     |
|  10.8% |           4 | `Gem::BUNDLED_GEMS.warning?` | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb:132` |

##### `Kernel#tap` (`<internal:kernel>:89`)

|     % | CPU samples | Callee                                                       | Location                                                                                |
| ----: | ----------: | ------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| 58.1% |          18 | `ActionDispatch::SSL#call`                                   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:88`      |
| 22.6% |           7 | `ActiveSupport::ExecutionWrapper.run!`                       | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb:66` |
|  6.5% |           2 | `ActionDispatch::Cookies::AbstractCookieJar#cookie_metadata` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:548` |

##### `OpenSSL::HMAC.digest` (`/usr/local/lib/ruby/3.4.0/openssl/hmac.rb:35`)

|     % | CPU samples | Callee                 | Location    |
| ----: | ----------: | ---------------------- | ----------- |
| 87.5% |          14 | `Class#new`            | `<unknown>` |
|  6.3% |           1 | `OpenSSL::HMAC#digest` | `<unknown>` |

##### `MonitorMixin#mon_synchronize` (`/usr/local/lib/ruby/3.4.0/monitor.rb:200`)

|      % | CPU samples | Callee                | Location    |
| -----: | ----------: | --------------------- | ----------- |
| 107.1% |          15 | `Monitor#synchronize` | `<unknown>` |

##### `block (3 levels) in <class:Digest>` (`/usr/local/lib/ruby/3.4.0/openssl/digest.rb:31`)

|     % | CPU samples | Callee                       | Location    |
| ----: | ----------: | ---------------------------- | ----------- |
| 81.8% |           9 | `OpenSSL::Digest#initialize` | `<unknown>` |

##### `Gem::Version#<=>` (`/usr/local/lib/ruby/3.4.0/rubygems/version.rb:360`)

|     % | CPU samples | Callee                            | Location                                            |
| ----: | ----------: | --------------------------------- | --------------------------------------------------- |
| 22.2% |           2 | `Gem::Version#canonical_segments` | `/usr/local/lib/ruby/3.4.0/rubygems/version.rb:409` |

##### `Integer#times` (`<internal:numeric>:250`)

|     % | CPU samples | Callee                                                                                                     | Location                                                                               |
| ----: | ----------: | ---------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 44.4% |           4 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#parameterize_args` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:247` |

##### `OpenSSL::Cipher#random_iv` (`/usr/local/lib/ruby/3.4.0/openssl/cipher.rb:55`)

|     % | CPU samples | Callee                         | Location    |
| ----: | ----------: | ------------------------------ | ----------- |
| 60.0% |           3 | `OpenSSL::Random.random_bytes` | `<unknown>` |

##### `Random::Formatter#random_bytes` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb:72`)

|     % | CPU samples | Callee                            | Location                                                           |
| ----: | ----------: | --------------------------------- | ------------------------------------------------------------------ |
| 60.0% |           3 | `SecureRandom.gen_random_urandom` | `/usr/local/bundle/gems/securerandom-0.4.1/lib/securerandom.rb:70` |

##### `Random::Formatter#uuid` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb:170`)

|     % | CPU samples | Callee                           | Location                                           |
| ----: | ----------: | -------------------------------- | -------------------------------------------------- |
| 40.0% |           2 | `Random::Formatter#random_bytes` | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:72` |
| 20.0% |           1 | `String#unpack`                  | `<internal:pack>:23`                               |

##### `Array#select` (`<internal:array>:262`)

|     % | CPU samples | Callee                                                      | Location                                                                           |
| ----: | ----------: | ----------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 50.0% |           2 | `ActionView::FileSystemResolver#filter_and_sort_by_details` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template/resolver.rb:180` |

##### `Gem::BUNDLED_GEMS.warning?` (`/usr/local/lib/ruby/3.4.0/bundled_gems.rb:132`)

|     % | CPU samples | Callee       | Location    |
| ----: | ----------: | ------------ | ----------- |
| 50.0% |           2 | `String#sub` | `<unknown>` |

##### `OpenSSL::PKCS5.pbkdf2_hmac` (`/usr/local/lib/ruby/3.4.0/openssl/pkcs5.rb:13`)

|      % | CPU samples | Callee                     | Location    |
| -----: | ----------: | -------------------------- | ----------- |
| 100.0% |           4 | `OpenSSL::KDF.pbkdf2_hmac` | `<unknown>` |

##### `MonitorMixin#initialize` (`/usr/local/lib/ruby/3.4.0/monitor.rb:222`)

|      % | CPU samples | Callee                        | Location                                   |
| -----: | ----------: | ----------------------------- | ------------------------------------------ |
| 100.0% |           3 | `MonitorMixin#mon_initialize` | `/usr/local/lib/ruby/3.4.0/monitor.rb:229` |

##### `MonitorMixin#mon_initialize` (`/usr/local/lib/ruby/3.4.0/monitor.rb:229`)

|     % | CPU samples | Callee      | Location    |
| ----: | ----------: | ----------- | ----------- |
| 33.3% |           1 | `Class#new` | `<unknown>` |

##### `StatusesController#index` (`./app/controllers/statuses_controller.rb:4`)

|     % | CPU samples | Callee                                                     | Location                                                                           |
| ----: | ----------: | ---------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 33.3% |           1 | `Rails::Application::Configuration::Custom#method_missing` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/application/configuration.rb:625` |
