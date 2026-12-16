# CPU sample profile

Collected 3,005 samples.

| Category          |     % | CPU samples |
| ----------------- | ----: | ----------: |
| Native            | 40.4% |       1,214 |
| Third-party       | 34.6% |       1,041 |
| Garbage collector | 21.1% |         633 |
| Ours              |  2.0% |          60 |
| Standard library  |  1.9% |          57 |

Paths starting with `./` or `../` are relative to `/src/app/`.

The cost of recursive calls may be overcounted.

## Hottest functions

### Self CPU samples

Functions with the most samples collected within the function body, excluding callees.

|     % | CPU samples | Function                                                                                   | Location                                                                                    |
| ----: | ----------: | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 15.0% |         452 | `(sweeping)`                                                                               | `<unknown>`                                                                                 |
|  6.0% |         181 | `(marking)`                                                                                | `<unknown>`                                                                                 |
|  4.5% |         134 | `Nokogiri::Gumbo.fragment`                                                                 | `<unknown>`                                                                                 |
|  4.3% |         128 | `Module#extend_object`                                                                     | `<unknown>`                                                                                 |
|  3.5% |         106 | `Nokogiri::XML::Node#html_standard_serialize`                                              | `<unknown>`                                                                                 |
|  2.9% |          88 | `Digest::Base#<<`                                                                          | `<unknown>`                                                                                 |
|  2.8% |          85 | `Nokogiri::HTML4::Document.new`                                                            | `<unknown>`                                                                                 |
|  2.4% |          71 | `Nokogiri::XML::Document#decorate`                                                         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |
|  1.8% |          54 | `#<Class:0x0000ffff782e5478>#_app_views_statuses_index_html_erb__2665392679201754737_3136` | `./app/views/statuses/index.html.erb`                                                       |
|  1.5% |          44 | `Nokogiri::XML::Node#children`                                                             | `<unknown>`                                                                                 |
|  1.0% |          31 | `Class#new`                                                                                | `<unknown>`                                                                                 |
|  1.0% |          29 | `Nokogiri::XML::NodeSet#each`                                                              | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233` |
|  1.0% |          29 | `String#split`                                                                             | `<unknown>`                                                                                 |
|  0.9% |          27 | `String#gsub`                                                                              | `<unknown>`                                                                                 |
|  0.8% |          25 | `Regexp#match?`                                                                            | `<unknown>`                                                                                 |
|  0.8% |          24 | `Nokogiri::HTML5::Node#write_to`                                                           | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:39`    |
|  0.8% |          23 | `Array#each`                                                                               | `<internal:array>:219`                                                                      |
|  0.8% |          23 | `ActionView::OutputBuffer#<<`                                                              | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb:42`                     |
|  0.7% |          21 | `Hash#merge`                                                                               | `<unknown>`                                                                                 |
|  0.7% |          21 | `String#gsub!`                                                                             | `<unknown>`                                                                                 |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|    % | CPU samples | Function                                      | Location    |
| ---: | ----------: | --------------------------------------------- | ----------- |
| 4.5% |         134 | `Nokogiri::Gumbo.fragment`                    | `<unknown>` |
| 4.3% |         128 | `Module#extend_object`                        | `<unknown>` |
| 3.5% |         106 | `Nokogiri::XML::Node#html_standard_serialize` | `<unknown>` |
| 2.9% |          88 | `Digest::Base#<<`                             | `<unknown>` |
| 2.8% |          85 | `Nokogiri::HTML4::Document.new`               | `<unknown>` |
| 1.5% |          44 | `Nokogiri::XML::Node#children`                | `<unknown>` |
| 1.0% |          31 | `Class#new`                                   | `<unknown>` |
| 1.0% |          29 | `String#split`                                | `<unknown>` |
| 0.9% |          27 | `String#gsub`                                 | `<unknown>` |
| 0.8% |          25 | `Regexp#match?`                               | `<unknown>` |
| 0.7% |          21 | `Hash#merge`                                  | `<unknown>` |
| 0.7% |          21 | `String#gsub!`                                | `<unknown>` |
| 0.6% |          19 | `String.new`                                  | `<unknown>` |
| 0.6% |          19 | `Hash#each`                                   | `<unknown>` |
| 0.5% |          16 | `Nokogiri::XML::Attr#value=`                  | `<unknown>` |
| 0.5% |          15 | `Kernel#extend`                               | `<unknown>` |
| 0.5% |          15 | `Array#join`                                  | `<unknown>` |
| 0.5% |          14 | `Enumerable#map`                              | `<unknown>` |
| 0.5% |          14 | `Nokogiri::XML::Node#node_name`               | `<unknown>` |
| 0.5% |          14 | `Kernel#dup`                                  | `<unknown>` |

##### Third-party

|    % | CPU samples | Function                                                        | Location                                                                                                          |
| ---: | ----------: | --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| 2.4% |          71 | `Nokogiri::XML::Document#decorate`                              | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410`                       |
| 1.0% |          29 | `Nokogiri::XML::NodeSet#each`                                   | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233`                       |
| 0.8% |          24 | `Nokogiri::HTML5::Node#write_to`                                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:39`                          |
| 0.8% |          23 | `ActionView::OutputBuffer#<<`                                   | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb:42`                                           |
| 0.6% |          18 | `Nokogiri::HTML5::DocumentFragment#initialize`                  | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:146`            |
| 0.6% |          17 | `Nokogiri::XML::NodeSet#to_html`                                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:343`                       |
| 0.6% |          17 | `Loofah::Scrubber#traverse_conditionally_bottom_up`             | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb:131`                                                 |
| 0.6% |          17 | `Loofah::ScrubBehavior::Node#scrub!`                            | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:32`                                                  |
| 0.5% |          16 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb:15` |
| 0.5% |          15 | `I18n::Config#default_locale`                                   | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/config.rb:64`                                                        |
| 0.4% |          13 | `Nokogiri::XML::DocumentFragment#to_html`                       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb:138`              |
| 0.4% |          13 | `Rails::HTML::Sanitizer#properly_encode`                        | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:32`                                |
| 0.4% |          13 | `Nokogiri::XML::Node#cdata?`                                    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1267`                          |
| 0.4% |          12 | `I18n::Backend::Fallbacks#translate`                            | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`                                             |
| 0.4% |          12 | `Loofah::ScrubBehavior.resolve_scrubber`                        | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:59`                                                  |
| 0.4% |          12 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!`        | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:299`                                              |
| 0.4% |          12 | `Loofah::HTML5::Scrub.prefixed_attribute_name`                  | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:99`                                               |
| 0.4% |          11 | `I18n::Base#normalize_key`                                      | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:470`                                                              |
| 0.4% |          11 | `Rails::HTML::PermitScrubber#scrub_attributes`                  | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:112`                               |
| 0.3% |          10 | `Loofah::HTML5::Scrub.cdata_needs_escaping?`                    | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:320`                                              |

##### Garbage collector

|     % | CPU samples | Function     | Location    |
| ----: | ----------: | ------------ | ----------- |
| 15.0% |         452 | `(sweeping)` | `<unknown>` |
|  6.0% |         181 | `(marking)`  | `<unknown>` |

##### Ours

|     % | CPU samples | Function                                                                                         | Location                                     |
| ----: | ----------: | ------------------------------------------------------------------------------------------------ | -------------------------------------------- |
|  1.8% |          54 | `#<Class:0x0000ffff782e5478>#_app_views_statuses_index_html_erb__2665392679201754737_3136`       | `./app/views/statuses/index.html.erb`        |
|  0.1% |           3 | `#<Class:0x0000ffff782e5478>#_app_views_layouts_application_html_erb___1514709414407744634_3960` | `./app/views/layouts/application.html.erb`   |
|  0.1% |           2 | `StatusesController#index`                                                                       | `./app/controllers/statuses_controller.rb:4` |
| <0.1% |           1 | `<top (required)>`                                                                               | `./profile.rb`                               |

##### Standard library

|     % | CPU samples | Function                                    | Location                                            |
| ----: | ----------: | ------------------------------------------- | --------------------------------------------------- |
|  0.8% |          23 | `Array#each`                                | `<internal:array>:219`                              |
|  0.4% |          12 | `Set#include?`                              | `/usr/local/lib/ruby/3.4.0/set.rb:396`              |
|  0.2% |           5 | `Integer#times`                             | `<internal:numeric>:250`                            |
|  0.1% |           4 | `Gem::Version#<=>`                          | `/usr/local/lib/ruby/3.4.0/rubygems/version.rb:360` |
|  0.1% |           2 | `Kernel#tap`                                | `<internal:kernel>:89`                              |
|  0.1% |           2 | `Random::Formatter#urlsafe_base64`          | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:146` |
| <0.1% |           1 | `Array#map`                                 | `<internal:array>:237`                              |
| <0.1% |           1 | `Gem::BUNDLED_GEMS.warning?`                | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb:132`     |
| <0.1% |           1 | `block (3 levels) in <class:Digest>`        | `/usr/local/lib/ruby/3.4.0/openssl/digest.rb:31`    |
| <0.1% |           1 | `Random::Formatter#hex`                     | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:93`  |
| <0.1% |           1 | `String#unpack1`                            | `<internal:pack>:33`                                |
| <0.1% |           1 | `MonitorMixin::ConditionVariable#broadcast` | `/usr/local/lib/ruby/3.4.0/monitor.rb:139`          |
| <0.1% |           1 | `#<Class:0x0000ffff79cd6eb8>#__setobj__`    | `/usr/local/lib/ruby/3.4.0/delegate.rb:409`         |
| <0.1% |           1 | `Singleton::SingletonClassMethods#instance` | `/usr/local/lib/ruby/3.4.0/singleton.rb:126`        |
| <0.1% |           1 | `Gem::Version.new`                          | `/usr/local/lib/ruby/3.4.0/rubygems/version.rb:203` |

#### Lines

Lines with the largest contribution to each function's self samples.

##### `Nokogiri::XML::Document#decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410`)

|    % | CPU samples | Location                                                                                    |
| ---: | ----------: | ------------------------------------------------------------------------------------------- |
| 5.6% |           4 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:411` |
| 4.2% |           3 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:413` |

##### `#<Class:0x0000ffff782e5478>#_app_views_statuses_index_html_erb__2665392679201754737_3136` (`./app/views/statuses/index.html.erb`)

|    % | CPU samples | Location                                |
| ---: | ----------: | --------------------------------------- |
| 1.9% |           1 | `./app/views/statuses/index.html.erb:4` |

##### `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233`)

|    % | CPU samples | Location                                                                                    |
| ---: | ----------: | ------------------------------------------------------------------------------------------- |
| 3.4% |           1 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:234` |
| 3.4% |           1 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:237` |

##### `Array#each` (`<internal:array>:219`)

|    % | CPU samples | Location               |
| ---: | ----------: | ---------------------- |
| 4.3% |           1 | `<internal:array>:222` |

##### `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:32`)

|    % | CPU samples | Location                                                         |
| ---: | ----------: | ---------------------------------------------------------------- |
| 5.9% |           1 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:38` |

##### `Nokogiri::XML::DocumentFragment#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb:138`)

|     % | CPU samples | Location                                                                                             |
| ----: | ----------: | ---------------------------------------------------------------------------------------------------- |
| 15.4% |           2 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb:139` |

##### `Nokogiri::XML::Node#cdata?` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1267`)

|    % | CPU samples | Location                                                                                 |
| ---: | ----------: | ---------------------------------------------------------------------------------------- |
| 7.7% |           1 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1268` |

##### `I18n::Backend::Fallbacks#translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`)

|    % | CPU samples | Location                                                              |
| ---: | ----------: | --------------------------------------------------------------------- |
| 8.3% |           1 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:57` |

##### `Integer#times` (`<internal:numeric>:250`)

|     % | CPU samples | Location                 |
| ----: | ----------: | ------------------------ |
| 20.0% |           1 | `<internal:numeric>:252` |

##### `<top (required)>` (`./profile.rb`)

|      % | CPU samples | Location          |
| -----: | ----------: | ----------------- |
| 100.0% |           1 | `./profile.rb:13` |

##### `String#unpack1` (`<internal:pack>:33`)

|      % | CPU samples | Location             |
| -----: | ----------: | -------------------- |
| 100.0% |           1 | `<internal:pack>:34` |

##### `MonitorMixin::ConditionVariable#broadcast` (`/usr/local/lib/ruby/3.4.0/monitor.rb:139`)

|      % | CPU samples | Location                                   |
| -----: | ----------: | ------------------------------------------ |
| 100.0% |           1 | `/usr/local/lib/ruby/3.4.0/monitor.rb:140` |

### Total CPU samples

Functions with the most samples collected within the function and its callees.

|      % | CPU samples | Function                                 | Location                                                                                  |
| -----: | ----------: | ---------------------------------------- | ----------------------------------------------------------------------------------------- |
| 100.0% |       3,005 | `ActiveSupport::Callbacks#run_callbacks` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb:97`           |
|  79.0% |       2,373 | `<top (required)>`                       | `./profile.rb`                                                                            |
|  79.0% |       2,373 | `Kernel#load`                            | `<unknown>`                                                                               |
|  79.0% |       2,373 | `block in <main>`                        | `./stackprof.rb:17`                                                                       |
|  79.0% |       2,373 | `StackProf.run`                          | `<unknown>`                                                                               |
|  79.0% |       2,373 | `<main>`                                 | `./stackprof.rb`                                                                          |
|  78.5% |       2,360 | `Rails::Engine#call`                     | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb:532`                           |
|  78.4% |       2,357 | `ActionDispatch::AssumeSSL#call`         | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb:18` |
|  78.4% |       2,356 | `ActionDispatch::SSL#call`               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:88`        |
|  78.1% |       2,346 | `ActionDispatch::Static#call`            | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:26`     |
|  78.1% |       2,346 | `Rack::Sendfile#call`                    | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`                              |
|  77.8% |       2,337 | `ActionDispatch::Executor#call`          | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb:13`   |
|  77.4% |       2,326 | `Rack::Runtime#call`                     | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`                                |
|  77.3% |       2,322 | `Rack::MethodOverride#call`              | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19`                        |
|  77.2% |       2,320 | `ActionDispatch::RequestId#call`         | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:31` |
|  77.0% |       2,315 | `ActionDispatch::RemoteIp#call`          | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb:95`  |
|  77.0% |       2,314 | `Rails::Rack::SilenceRequest#call`       | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb:27`              |
|  77.0% |       2,313 | `Rails::Rack::Logger#call_app`           | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:33`                       |
|  76.9% |       2,312 | `Rails::Rack::Logger#call`               | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:20`                       |
|  76.6% |       2,303 | `ActionDispatch::Cookies#call`           | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:706`   |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|     % | CPU samples | Function                                      | Location    |
| ----: | ----------: | --------------------------------------------- | ----------- |
| 79.0% |       2,373 | `Kernel#load`                                 | `<unknown>` |
| 79.0% |       2,373 | `StackProf.run`                               | `<unknown>` |
| 64.1% |       1,926 | `Kernel#public_send`                          | `<unknown>` |
| 21.0% |         632 | `Integer#upto`                                | `<unknown>` |
|  8.4% |         253 | `Hash#each`                                   | `<unknown>` |
|  8.0% |         240 | `Enumerable#map`                              | `<unknown>` |
|  5.9% |         177 | `Nokogiri::XML::Node#children`                | `<unknown>` |
|  5.4% |         163 | `Nokogiri::Gumbo.fragment`                    | `<unknown>` |
|  4.9% |         147 | `Kernel#catch`                                | `<unknown>` |
|  4.8% |         144 | `Kernel#extend`                               | `<unknown>` |
|  4.3% |         128 | `Module#extend_object`                        | `<unknown>` |
|  3.5% |         106 | `Nokogiri::XML::Node#html_standard_serialize` | `<unknown>` |
|  3.4% |         102 | `Nokogiri::HTML4::Document.new`               | `<unknown>` |
|  3.0% |          91 | `Class#new`                                   | `<unknown>` |
|  2.9% |          88 | `Digest::Base#<<`                             | `<unknown>` |
|  1.8% |          55 | `Hash#fetch`                                  | `<unknown>` |
|  1.8% |          53 | `Nokogiri::XML::DocumentFragment.native_new`  | `<unknown>` |
|  1.4% |          43 | `Nokogiri::XML::Node#attribute_nodes`         | `<unknown>` |
|  1.0% |          30 | `String#gsub`                                 | `<unknown>` |
|  1.0% |          29 | `String#split`                                | `<unknown>` |

##### Third-party

|      % | CPU samples | Function                                     | Location                                                                                        |
| -----: | ----------: | -------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| 100.0% |       3,005 | `ActiveSupport::Callbacks#run_callbacks`     | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb:97`                 |
|  78.5% |       2,360 | `Rails::Engine#call`                         | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb:532`                                 |
|  78.4% |       2,357 | `ActionDispatch::AssumeSSL#call`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb:18`       |
|  78.4% |       2,356 | `ActionDispatch::SSL#call`                   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:88`              |
|  78.1% |       2,346 | `ActionDispatch::Static#call`                | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:26`           |
|  78.1% |       2,346 | `Rack::Sendfile#call`                        | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`                                    |
|  77.8% |       2,337 | `ActionDispatch::Executor#call`              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb:13`         |
|  77.4% |       2,326 | `Rack::Runtime#call`                         | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`                                      |
|  77.3% |       2,322 | `Rack::MethodOverride#call`                  | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19`                              |
|  77.2% |       2,320 | `ActionDispatch::RequestId#call`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:31`       |
|  77.0% |       2,315 | `ActionDispatch::RemoteIp#call`              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb:95`        |
|  77.0% |       2,314 | `Rails::Rack::SilenceRequest#call`           | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb:27`                    |
|  77.0% |       2,313 | `Rails::Rack::Logger#call_app`               | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:33`                             |
|  76.9% |       2,312 | `Rails::Rack::Logger#call`                   | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:20`                             |
|  76.6% |       2,303 | `ActionDispatch::Cookies#call`               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:706`         |
|  76.6% |       2,303 | `ActionDispatch::Callbacks#call`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb:28`        |
|  76.6% |       2,303 | `ActionDispatch::DebugExceptions#call`       | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb:30` |
|  76.6% |       2,303 | `ActionDispatch::ShowExceptions#call`        | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb:31`  |
|  76.0% |       2,284 | `Rack::Session::Abstract::Persisted#context` | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:271`                 |
|  76.0% |       2,284 | `Rack::Session::Abstract::Persisted#call`    | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267`                 |

##### Garbage collector

|     % | CPU samples | Function              | Location    |
| ----: | ----------: | --------------------- | ----------- |
| 21.1% |         633 | `(garbage collector)` | `<unknown>` |
| 15.0% |         452 | `(sweeping)`          | `<unknown>` |
|  6.0% |         181 | `(marking)`           | `<unknown>` |

##### Ours

|     % | CPU samples | Function                                                                                         | Location                                     |
| ----: | ----------: | ------------------------------------------------------------------------------------------------ | -------------------------------------------- |
| 79.0% |       2,373 | `<top (required)>`                                                                               | `./profile.rb`                               |
| 79.0% |       2,373 | `block in <main>`                                                                                | `./stackprof.rb:17`                          |
| 79.0% |       2,373 | `<main>`                                                                                         | `./stackprof.rb`                             |
| 60.9% |       1,829 | `#<Class:0x0000ffff782e5478>#_app_views_statuses_index_html_erb__2665392679201754737_3136`       | `./app/views/statuses/index.html.erb`        |
|  3.2% |          96 | `#<Class:0x0000ffff782e5478>#_app_views_layouts_application_html_erb___1514709414407744634_3960` | `./app/views/layouts/application.html.erb`   |
|  0.1% |           2 | `StatusesController#index`                                                                       | `./app/controllers/statuses_controller.rb:4` |

##### Standard library

|     % | CPU samples | Function                              | Location                                            |
| ----: | ----------: | ------------------------------------- | --------------------------------------------------- |
| 73.5% |       2,210 | `Array#each`                          | `<internal:array>:219`                              |
|  0.8% |          25 | `Array#map`                           | `<internal:array>:237`                              |
|  0.5% |          15 | `Kernel#tap`                          | `<internal:kernel>:89`                              |
|  0.4% |          12 | `Set#include?`                        | `/usr/local/lib/ruby/3.4.0/set.rb:396`              |
|  0.4% |          11 | `block (2 levels) in replace_require` | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb:73`      |
|  0.2% |           7 | `Integer#times`                       | `<internal:numeric>:250`                            |
|  0.2% |           5 | `MonitorMixin#mon_synchronize`        | `/usr/local/lib/ruby/3.4.0/monitor.rb:200`          |
|  0.1% |           4 | `Random::Formatter#urlsafe_base64`    | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:146` |
|  0.1% |           4 | `Gem::Version#<=>`                    | `/usr/local/lib/ruby/3.4.0/rubygems/version.rb:360` |
|  0.1% |           3 | `block (3 levels) in <class:Digest>`  | `/usr/local/lib/ruby/3.4.0/openssl/digest.rb:31`    |
|  0.1% |           3 | `OpenSSL::HMAC.digest`                | `/usr/local/lib/ruby/3.4.0/openssl/hmac.rb:35`      |
|  0.1% |           3 | `OpenSSL::Cipher#random_iv`           | `/usr/local/lib/ruby/3.4.0/openssl/cipher.rb:55`    |
|  0.1% |           2 | `OpenSSL::PKCS5.pbkdf2_hmac`          | `/usr/local/lib/ruby/3.4.0/openssl/pkcs5.rb:13`     |
|  0.1% |           2 | `Gem::BUNDLED_GEMS.warning?`          | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb:132`     |
|  0.1% |           2 | `Array#select`                        | `<internal:array>:262`                              |
| <0.1% |           1 | `Random::Formatter#random_bytes`      | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:72`  |
| <0.1% |           1 | `Random::Formatter#uuid`              | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:170` |
| <0.1% |           1 | `Set#each`                            | `/usr/local/lib/ruby/3.4.0/set.rb:502`              |
| <0.1% |           1 | `Random::Formatter#hex`               | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:93`  |
| <0.1% |           1 | `String#unpack1`                      | `<internal:pack>:33`                                |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise.

##### `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb:97`)

|     % | CPU samples | Caller                                         | Location                                                                                 |
| ----: | ----------: | ---------------------------------------------- | ---------------------------------------------------------------------------------------- |
| 76.6% |       2,303 | `ActionDispatch::Callbacks#call`               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb:28` |
| 67.8% |       2,037 | `AbstractController::Callbacks#process_action` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb:265`       |
|  0.2% |           6 | `ActiveSupport::ExecutionWrapper#complete`     | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb:141` |
|  0.1% |           2 | `ActiveSupport::ExecutionWrapper#run`          | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb:127` |

##### `<top (required)>` (`./profile.rb`)

|      % | CPU samples | Caller        | Location    |
| -----: | ----------: | ------------- | ----------- |
| 100.0% |       2,373 | `Kernel#load` | `<unknown>` |

##### `Kernel#load` (`<unknown>`)

|      % | CPU samples | Caller            | Location            |
| -----: | ----------: | ----------------- | ------------------- |
| 100.0% |       2,373 | `block in <main>` | `./stackprof.rb:17` |

##### `block in <main>` (`./stackprof.rb:17`)

|      % | CPU samples | Caller          | Location    |
| -----: | ----------: | --------------- | ----------- |
| 100.0% |       2,373 | `StackProf.run` | `<unknown>` |

##### `StackProf.run` (`<unknown>`)

|      % | CPU samples | Caller   | Location         |
| -----: | ----------: | -------- | ---------------- |
| 100.0% |       2,373 | `<main>` | `./stackprof.rb` |

##### `Rails::Engine#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb:532`)

|      % | CPU samples | Caller             | Location       |
| -----: | ----------: | ------------------ | -------------- |
| 100.0% |       2,360 | `<top (required)>` | `./profile.rb` |

##### `ActionDispatch::AssumeSSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb:18`)

|      % | CPU samples | Caller               | Location                                                        |
| -----: | ----------: | -------------------- | --------------------------------------------------------------- |
| 100.0% |       2,357 | `Rails::Engine#call` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb:532` |

##### `ActionDispatch::SSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:88`)

|      % | CPU samples | Caller                           | Location                                                                                  |
| -----: | ----------: | -------------------------------- | ----------------------------------------------------------------------------------------- |
| 100.0% |       2,356 | `ActionDispatch::AssumeSSL#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb:18` |
|   0.4% |           9 | `Kernel#tap`                     | `<internal:kernel>:89`                                                                    |

##### `ActionDispatch::Static#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:26`)

|      % | CPU samples | Caller                | Location                                                     |
| -----: | ----------: | --------------------- | ------------------------------------------------------------ |
| 100.0% |       2,346 | `Rack::Sendfile#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130` |

##### `Rack::Sendfile#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`)

|      % | CPU samples | Caller                     | Location                                                                           |
| -----: | ----------: | -------------------------- | ---------------------------------------------------------------------------------- |
| 100.0% |       2,346 | `ActionDispatch::SSL#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:88` |

##### `ActionDispatch::Executor#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb:13`)

|     % | CPU samples | Caller                        | Location                                                                              |
| ----: | ----------: | ----------------------------- | ------------------------------------------------------------------------------------- |
| 99.7% |       2,331 | `ActionDispatch::Static#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:26` |
|  0.3% |           6 | `Rack::BodyProxy#close`       | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb:28`                         |

##### `Rack::Runtime#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`)

|      % | CPU samples | Caller                          | Location                                                                                |
| -----: | ----------: | ------------------------------- | --------------------------------------------------------------------------------------- |
| 100.0% |       2,326 | `ActionDispatch::Executor#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb:13` |

##### `Rack::MethodOverride#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19`)

|      % | CPU samples | Caller               | Location                                                   |
| -----: | ----------: | -------------------- | ---------------------------------------------------------- |
| 100.0% |       2,322 | `Rack::Runtime#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22` |

##### `ActionDispatch::RequestId#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:31`)

|      % | CPU samples | Caller                      | Location                                                           |
| -----: | ----------: | --------------------------- | ------------------------------------------------------------------ |
| 100.0% |       2,320 | `Rack::MethodOverride#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19` |
|  <0.1% |           1 | `Kernel#tap`                | `<internal:kernel>:89`                                             |

##### `ActionDispatch::RemoteIp#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb:95`)

|      % | CPU samples | Caller                           | Location                                                                                  |
| -----: | ----------: | -------------------------------- | ----------------------------------------------------------------------------------------- |
| 100.0% |       2,315 | `ActionDispatch::RequestId#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:31` |

##### `Rails::Rack::SilenceRequest#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb:27`)

|      % | CPU samples | Caller                          | Location                                                                                 |
| -----: | ----------: | ------------------------------- | ---------------------------------------------------------------------------------------- |
| 100.0% |       2,314 | `ActionDispatch::RemoteIp#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb:95` |

##### `Rails::Rack::Logger#call_app` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:33`)

|     % | CPU samples | Caller                     | Location                                                            |
| ----: | ----------: | -------------------------- | ------------------------------------------------------------------- |
| 99.8% |       2,308 | `Rails::Rack::Logger#call` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:20` |
|  0.2% |           5 | `Rack::BodyProxy#close`    | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb:28`       |

##### `Rails::Rack::Logger#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:20`)

|      % | CPU samples | Caller                             | Location                                                                     |
| -----: | ----------: | ---------------------------------- | ---------------------------------------------------------------------------- |
| 100.0% |       2,312 | `Rails::Rack::SilenceRequest#call` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb:27` |

##### `ActionDispatch::Cookies#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:706`)

|      % | CPU samples | Caller                           | Location                                                                                 |
| -----: | ----------: | -------------------------------- | ---------------------------------------------------------------------------------------- |
| 100.0% |       2,303 | `ActionDispatch::Callbacks#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb:28` |

##### `ActionDispatch::Callbacks#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb:28`)

|      % | CPU samples | Caller                                   | Location                                                                                        |
| -----: | ----------: | ---------------------------------------- | ----------------------------------------------------------------------------------------------- |
| 100.0% |       2,303 | `ActiveSupport::Callbacks#run_callbacks` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb:97`                 |
| 100.0% |       2,303 | `ActionDispatch::DebugExceptions#call`   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb:30` |

##### `ActionDispatch::DebugExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb:30`)

|      % | CPU samples | Caller                                | Location                                                                                       |
| -----: | ----------: | ------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 100.0% |       2,303 | `ActionDispatch::ShowExceptions#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb:31` |

##### `ActionDispatch::ShowExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb:31`)

|      % | CPU samples | Caller                         | Location                                                            |
| -----: | ----------: | ------------------------------ | ------------------------------------------------------------------- |
| 100.0% |       2,303 | `Rails::Rack::Logger#call_app` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:33` |

##### `Rack::Session::Abstract::Persisted#context` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:271`)

|      % | CPU samples | Caller                                    | Location                                                                        |
| -----: | ----------: | ----------------------------------------- | ------------------------------------------------------------------------------- |
| 100.0% |       2,284 | `Rack::Session::Abstract::Persisted#call` | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267` |

##### `Rack::Session::Abstract::Persisted#call` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267`)

|      % | CPU samples | Caller                         | Location                                                                                |
| -----: | ----------: | ------------------------------ | --------------------------------------------------------------------------------------- |
| 100.0% |       2,284 | `ActionDispatch::Cookies#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:706` |

##### `Array#each` (`<internal:array>:219`)

|     % | CPU samples | Caller                                                                                     | Location                                                                                    |
| ----: | ----------: | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 95.4% |       2,108 | `ActionDispatch::Journey::Router#recognize`                                                | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb:43`          |
| 83.4% |       1,843 | `#<Class:0x0000ffff782e5478>#_app_views_statuses_index_html_erb__2665392679201754737_3136` | `./app/views/statuses/index.html.erb`                                                       |
|  7.4% |         163 | `Rails::HTML::PermitScrubber#scrub_attributes`                                             | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:112`         |
|  6.9% |         153 | `Nokogiri::XML::Document#decorate`                                                         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |
|  4.0% |          89 | `Rack::ETag#digest_body`                                                                   | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb:61`                                     |

##### `Kernel#public_send` (`<unknown>`)

|      % | CPU samples | Caller                                                            | Location                                                                               |
| -----: | ----------: | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 100.0% |       1,926 | `ActionView::Base#_run`                                           | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb:264`                  |
|  16.3% |         314 | `ActionView::Helpers::NumberHelper#delegate_number_helper_method` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb:130` |

##### `#<Class:0x0000ffff782e5478>#_app_views_statuses_index_html_erb__2665392679201754737_3136` (`./app/views/statuses/index.html.erb`)

|      % | CPU samples | Caller               | Location               |
| -----: | ----------: | -------------------- | ---------------------- |
| 100.7% |       1,842 | `Array#each`         | `<internal:array>:219` |
| 100.0% |       1,829 | `Kernel#public_send` | `<unknown>`            |

##### `(garbage collector)` (`<unknown>`)

|    % | CPU samples | Caller      | Location    |
| ---: | ----------: | ----------- | ----------- |
| 0.2% |           1 | `Hash#each` | `<unknown>` |

##### `Integer#upto` (`<unknown>`)

|      % | CPU samples | Caller                        | Location                                                                                    |
| -----: | ----------: | ----------------------------- | ------------------------------------------------------------------------------------------- |
| 108.2% |         684 | `Nokogiri::XML::NodeSet#each` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233` |

##### `(sweeping)` (`<unknown>`)

|      % | CPU samples | Caller                | Location    |
| -----: | ----------: | --------------------- | ----------- |
| 100.0% |         452 | `(garbage collector)` | `<unknown>` |

##### `Hash#each` (`<unknown>`)

|     % | CPU samples | Caller                                     | Location                                                                                    |
| ----: | ----------: | ------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 93.7% |         237 | `Nokogiri::XML::Document#decorate`         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |
|  4.3% |          11 | `ActionDispatch::Cookies::CookieJar#write` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:429`     |
|  0.8% |           2 | `ActiveSupport::ParameterFilter#call`      | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/parameter_filter.rb:125`     |
|  0.8% |           2 | `Rack::Response#initialize`                | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/response.rb:54`                                 |
|  0.4% |           1 | `ActionDispatch::Response#initialize`      | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/response.rb:198`          |

##### `Enumerable#map` (`<unknown>`)

|      % | CPU samples | Caller                           | Location                                                                                    |
| -----: | ----------: | -------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |         240 | `Nokogiri::XML::NodeSet#to_html` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:343` |
|  90.4% |         217 | `Nokogiri::XML::NodeSet#each`    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233` |

##### `(marking)` (`<unknown>`)

|      % | CPU samples | Caller                | Location    |
| -----: | ----------: | --------------------- | ----------- |
| 100.0% |         181 | `(garbage collector)` | `<unknown>` |

##### `Nokogiri::XML::Node#children` (`<unknown>`)

|     % | CPU samples | Caller                                              | Location                                                                                             |
| ----: | ----------: | --------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| 44.1% |          78 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb:131`                                    |
| 38.4% |          68 | `Loofah::ScrubBehavior::Node#scrub!`                | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:32`                                     |
| 17.5% |          31 | `Nokogiri::XML::DocumentFragment#to_html`           | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb:138` |

##### `Nokogiri::Gumbo.fragment` (`<unknown>`)

|      % | CPU samples | Caller                                         | Location                                                                                               |
| -----: | ----------: | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| 100.0% |         163 | `Nokogiri::HTML5::DocumentFragment#initialize` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:146` |

##### `Kernel#catch` (`<unknown>`)

|     % | CPU samples | Caller                                                            | Location                                                                         |
| ----: | ----------: | ----------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| 95.9% |         141 | `I18n::Base#translate_key`                                        | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:422`                             |
| 50.3% |          74 | `I18n::Backend::Fallbacks#translate`                              | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`            |
|  4.1% |           6 | `ActiveSupport::Callbacks::CallbackChain::DefaultTerminator#call` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb:666` |
|  1.4% |           2 | `I18n::Backend::Fallbacks#resolve_entry`                          | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:75`            |

##### `Kernel#extend` (`<unknown>`)

|      % | CPU samples | Caller                             | Location                                                                                    |
| -----: | ----------: | ---------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |         144 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |

##### `Module#extend_object` (`<unknown>`)

|      % | CPU samples | Caller          | Location    |
| -----: | ----------: | --------------- | ----------- |
| 100.0% |         128 | `Kernel#extend` | `<unknown>` |

##### `Nokogiri::XML::Node#html_standard_serialize` (`<unknown>`)

|      % | CPU samples | Caller                           | Location                                                                                 |
| -----: | ----------: | -------------------------------- | ---------------------------------------------------------------------------------------- |
| 100.0% |         106 | `Nokogiri::HTML5::Node#write_to` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:39` |

##### `Nokogiri::HTML4::Document.new` (`<unknown>`)

|      % | CPU samples | Caller                                             | Location                                                          |
| -----: | ----------: | -------------------------------------------------- | ----------------------------------------------------------------- |
| 100.0% |         102 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:171` |

##### `#<Class:0x0000ffff782e5478>#_app_views_layouts_application_html_erb___1514709414407744634_3960` (`./app/views/layouts/application.html.erb`)

|      % | CPU samples | Caller               | Location    |
| -----: | ----------: | -------------------- | ----------- |
| 100.0% |          96 | `Kernel#public_send` | `<unknown>` |

##### `Class#new` (`<unknown>`)

|     % | CPU samples | Caller                                                       | Location                                                                                                |
| ----: | ----------: | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| 23.1% |          21 | `ActionDispatch::Cookies::ChainedCookieJars#encrypted`       | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:274`                 |
|  7.7% |           7 | `ActionView::Rendering#view_context`                         | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb:109`                              |
|  6.6% |           6 | `Rails::HTML::Concern::Scrubber::SafeList#scrub`             | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:160`                     |
|  6.6% |           6 | `ActionController::RequestForgeryProtection#csrf_token_hmac` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb:594` |
|  5.5% |           5 | `ActionDispatch::Response.create`                            | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/response.rb:186`                      |

##### `Digest::Base#<<` (`<unknown>`)

|      % | CPU samples | Caller                   | Location                                                |
| -----: | ----------: | ------------------------ | ------------------------------------------------------- |
| 100.0% |          88 | `Rack::ETag#digest_body` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb:61` |

##### `Hash#fetch` (`<unknown>`)

|     % | CPU samples | Caller                                                       | Location                                                                                                           |
| ----: | ----------: | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| 78.2% |          43 | `Rack::Request::Env#fetch_header`                            | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/request.rb:111`                                                        |
| 61.8% |          34 | `ActionController::RequestForgeryProtection#real_csrf_token` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb:575`            |
| 49.1% |          27 | `ActionDispatch::Request::Session::Options#id`               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/request/session.rb:65`                                |
|  9.1% |           5 | `I18n::Backend::Fallbacks#translate`                         | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`                                              |
|  1.8% |           1 | `Concurrent::Collection::MriMapBackend#compute_if_absent`    | `/usr/local/bundle/gems/concurrent-ruby-1.3.8/lib/concurrent-ruby/concurrent/collection/map/mri_map_backend.rb:21` |

##### `Nokogiri::XML::DocumentFragment.native_new` (`<unknown>`)

|      % | CPU samples | Caller                                | Location                                                                                            |
| -----: | ----------: | ------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 100.0% |          53 | `Nokogiri::XML::DocumentFragment.new` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb:42` |

##### `Nokogiri::XML::Node#attribute_nodes` (`<unknown>`)

|     % | CPU samples | Caller                                                   | Location                                                                            |
| ----: | ----------: | -------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| 95.3% |          41 | `Rails::HTML::PermitScrubber#scrub_attributes`           | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:112` |
|  4.7% |           2 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:299`                |

##### `String#gsub` (`<unknown>`)

|     % | CPU samples | Caller                                                      | Location                                                                                 |
| ----: | ----------: | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| 63.3% |          19 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb:72` |
| 23.3% |           7 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!`    | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:299`                     |
| 13.3% |           4 | `Loofah::HTML5::Scrub.decode_numeric_character_references`  | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:265`                     |

##### `String#split` (`<unknown>`)

|     % | CPU samples | Caller                                                          | Location                                                                                                          |
| ----: | ----------: | --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| 51.7% |          15 | `Loofah::HTML5::Scrub.allowed_uri?`                             | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:230`                                              |
| 48.3% |          14 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb:15` |

##### `Array#map` (`<internal:array>:237`)

|     % | CPU samples | Caller                                                       | Location                                                                                  |
| ----: | ----------: | ------------------------------------------------------------ | ----------------------------------------------------------------------------------------- |
| 56.0% |          14 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag`    | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb:207` |
| 24.0% |           6 | `Rack::Utils.set_cookie_header`                              | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/utils.rb:376`                                 |
| 12.0% |           3 | `ActionView::FileSystemResolver#_find_all`                   | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template/resolver.rb:131`        |
|  4.0% |           1 | `ActionView::FileSystemResolver#unbound_templates_from_path` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template/resolver.rb:163`        |
|  4.0% |           1 | `ActiveSupport::BroadcastLogger#dispatch`                    | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/broadcast_logger.rb:202`   |

##### `Kernel#tap` (`<internal:kernel>:89`)

|     % | CPU samples | Caller                                 | Location                                                                                  |
| ----: | ----------: | -------------------------------------- | ----------------------------------------------------------------------------------------- |
| 66.7% |          10 | `ActionDispatch::SSL#call`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:88`        |
| 20.0% |           3 | `ActiveSupport::ExecutionWrapper.run!` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb:66`   |
| 13.3% |           2 | `ActionDispatch::RequestId#call`       | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:31` |

##### `Set#include?` (`/usr/local/lib/ruby/3.4.0/set.rb:396`)

|     % | CPU samples | Caller                                                   | Location                                                             |
| ----: | ----------: | -------------------------------------------------------- | -------------------------------------------------------------------- |
| 58.3% |           7 | `Loofah::HTML5::Scrub.scrub_attribute_value`             | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:110` |
| 25.0% |           3 | `Loofah::HTML5::Scrub.allowed_uri?`                      | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:230` |
|  8.3% |           1 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:299` |
|  8.3% |           1 | `I18n::Base#locale_available?`                           | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:405`                 |

##### `block (2 levels) in replace_require` (`/usr/local/lib/ruby/3.4.0/bundled_gems.rb:73`)

|      % | CPU samples | Caller           | Location                                                                   |
| -----: | ----------: | ---------------- | -------------------------------------------------------------------------- |
| 218.2% |          24 | `Kernel#require` | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/core_ext/kernel.rb:23` |

##### `Integer#times` (`<internal:numeric>:250`)

|     % | CPU samples | Caller                                                                                                     | Location                                                                                                          |
| ----: | ----------: | ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| 57.1% |           4 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`                                            | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb:15` |
| 42.9% |           3 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#parameterize_args` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:247`                            |

##### `MonitorMixin#mon_synchronize` (`/usr/local/lib/ruby/3.4.0/monitor.rb:200`)

|     % | CPU samples | Caller                             | Location                                                                           |
| ----: | ----------: | ---------------------------------- | ---------------------------------------------------------------------------------- |
| 80.0% |           4 | `ActionDispatch::Response#commit!` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/response.rb:234` |
| 20.0% |           1 | `ActionDispatch::Response#body=`   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/response.rb:385` |

##### `Random::Formatter#urlsafe_base64` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb:146`)

|      % | CPU samples | Caller                                                           | Location                                                                                                |
| -----: | ----------: | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 100.0% |           4 | `ActionController::RequestForgeryProtection#generate_csrf_token` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb:665` |

##### `Gem::Version#<=>` (`/usr/local/lib/ruby/3.4.0/rubygems/version.rb:360`)

|      % | CPU samples | Caller         | Location    |
| -----: | ----------: | -------------- | ----------- |
| 100.0% |           4 | `Comparable#<` | `<unknown>` |

##### `block (3 levels) in <class:Digest>` (`/usr/local/lib/ruby/3.4.0/openssl/digest.rb:31`)

|      % | CPU samples | Caller      | Location    |
| -----: | ----------: | ----------- | ----------- |
| 100.0% |           3 | `Class#new` | `<unknown>` |

##### `OpenSSL::HMAC.digest` (`/usr/local/lib/ruby/3.4.0/openssl/hmac.rb:35`)

|      % | CPU samples | Caller                                                       | Location                                                                                                |
| -----: | ----------: | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| 100.0% |           3 | `ActionController::RequestForgeryProtection#csrf_token_hmac` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb:594` |

##### `OpenSSL::Cipher#random_iv` (`/usr/local/lib/ruby/3.4.0/openssl/cipher.rb:55`)

|      % | CPU samples | Caller                                    | Location                                                                                 |
| -----: | ----------: | ----------------------------------------- | ---------------------------------------------------------------------------------------- |
| 100.0% |           3 | `ActiveSupport::MessageEncryptor#encrypt` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/message_encryptor.rb:277` |

##### `StatusesController#index` (`./app/controllers/statuses_controller.rb:4`)

|      % | CPU samples | Caller                                              | Location                                                                                         |
| -----: | ----------: | --------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |           2 | `ActionController::BasicImplicitRender#send_action` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb:7` |

##### `OpenSSL::PKCS5.pbkdf2_hmac` (`/usr/local/lib/ruby/3.4.0/openssl/pkcs5.rb:13`)

|      % | CPU samples | Caller                                     | Location                                                                            |
| -----: | ----------: | ------------------------------------------ | ----------------------------------------------------------------------------------- |
| 100.0% |           2 | `ActiveSupport::KeyGenerator#generate_key` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/key_generator.rb:41` |

##### `Gem::BUNDLED_GEMS.warning?` (`/usr/local/lib/ruby/3.4.0/bundled_gems.rb:132`)

|      % | CPU samples | Caller                                | Location                                       |
| -----: | ----------: | ------------------------------------- | ---------------------------------------------- |
| 100.0% |           2 | `block (2 levels) in replace_require` | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb:73` |

##### `Array#select` (`<internal:array>:262`)

|      % | CPU samples | Caller                                                      | Location                                                                           |
| -----: | ----------: | ----------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 100.0% |           2 | `ActionView::FileSystemResolver#filter_and_sort_by_details` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template/resolver.rb:180` |

##### `Random::Formatter#random_bytes` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb:72`)

|      % | CPU samples | Caller                   | Location                                            |
| -----: | ----------: | ------------------------ | --------------------------------------------------- |
| 100.0% |           1 | `Random::Formatter#uuid` | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:170` |

##### `Random::Formatter#uuid` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb:170`)

|      % | CPU samples | Caller                                          | Location                                                                                  |
| -----: | ----------: | ----------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 100.0% |           1 | `ActionDispatch::RequestId#internal_request_id` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:46` |

##### `Set#each` (`/usr/local/lib/ruby/3.4.0/set.rb:502`)

|      % | CPU samples | Caller                                                      | Location                                                                               |
| -----: | ----------: | ----------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 100.0% |           1 | `ActionController::Renderers#_render_to_body_with_renderer` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb:158` |

##### `Random::Formatter#hex` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb:93`)

|      % | CPU samples | Caller                                                | Location                                                                                              |
| -----: | ----------: | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 100.0% |           1 | `ActionDispatch::Session::Compatibility#generate_sid` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/session/abstract_store.rb:28` |

##### `String#unpack1` (`<internal:pack>:33`)

|      % | CPU samples | Caller                   | Location                                                |
| -----: | ----------: | ------------------------ | ------------------------------------------------------- |
| 100.0% |           1 | `Base64.strict_decode64` | `/usr/local/bundle/gems/base64-0.3.0/lib/base64.rb:309` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise.

##### `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb:97`)

|     % | CPU samples | Callee                                                     | Location                                                                                 |
| ----: | ----------: | ---------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| 76.6% |       2,303 | `ActionDispatch::Callbacks#call`                           | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb:28` |
| 67.1% |       2,015 | `AbstractController::Callbacks#process_action`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb:265`       |
|  0.8% |          24 | `ActiveSupport::Callbacks::CallbackSequence#invoke_before` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb:559`         |
|  0.1% |           4 | `ActiveSupport::Callbacks::CallbackSequence#invoke_after`  | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb:563`         |

##### `<top (required)>` (`./profile.rb`)

|     % | CPU samples | Callee                  | Location                                                        |
| ----: | ----------: | ----------------------- | --------------------------------------------------------------- |
| 99.5% |       2,360 | `Rails::Engine#call`    | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb:532` |
|  0.5% |          11 | `Rack::BodyProxy#close` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb:28`   |
| <0.1% |           1 | `Comparable#<`          | `<unknown>`                                                     |

##### `Kernel#load` (`<unknown>`)

|      % | CPU samples | Callee             | Location       |
| -----: | ----------: | ------------------ | -------------- |
| 100.0% |       2,373 | `<top (required)>` | `./profile.rb` |

##### `block in <main>` (`./stackprof.rb:17`)

|      % | CPU samples | Callee        | Location    |
| -----: | ----------: | ------------- | ----------- |
| 100.0% |       2,373 | `Kernel#load` | `<unknown>` |

##### `StackProf.run` (`<unknown>`)

|      % | CPU samples | Callee            | Location            |
| -----: | ----------: | ----------------- | ------------------- |
| 100.0% |       2,373 | `block in <main>` | `./stackprof.rb:17` |

##### `<main>` (`./stackprof.rb`)

|      % | CPU samples | Callee          | Location    |
| -----: | ----------: | --------------- | ----------- |
| 100.0% |       2,373 | `StackProf.run` | `<unknown>` |

##### `Rails::Engine#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb:532`)

|     % | CPU samples | Callee                             | Location                                                                                  |
| ----: | ----------: | ---------------------------------- | ----------------------------------------------------------------------------------------- |
| 99.9% |       2,357 | `ActionDispatch::AssumeSSL#call`   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb:18` |
|  0.1% |           2 | `Rails::Application#build_request` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/application.rb:635`                      |

##### `ActionDispatch::AssumeSSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb:18`)

|      % | CPU samples | Callee                     | Location                                                                           |
| -----: | ----------: | -------------------------- | ---------------------------------------------------------------------------------- |
| 100.0% |       2,356 | `ActionDispatch::SSL#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:88` |

##### `ActionDispatch::SSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:88`)

|     % | CPU samples | Callee                                        | Location                                                                            |
| ----: | ----------: | --------------------------------------------- | ----------------------------------------------------------------------------------- |
| 99.6% |       2,346 | `Rack::Sendfile#call`                         | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`                        |
|  0.4% |          10 | `Kernel#tap`                                  | `<internal:kernel>:89`                                                              |
|  0.3% |           6 | `ActionDispatch::SSL#flag_cookies_as_secure!` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:129` |
|  0.1% |           2 | `ActionDispatch::SSL#set_hsts_header!`        | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:103` |

##### `ActionDispatch::Static#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:26`)

|     % | CPU samples | Callee                                | Location                                                                                |
| ----: | ----------: | ------------------------------------- | --------------------------------------------------------------------------------------- |
| 99.4% |       2,331 | `ActionDispatch::Executor#call`       | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb:13` |
|  0.6% |          15 | `ActionDispatch::FileHandler#attempt` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:69`   |

##### `Rack::Sendfile#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`)

|      % | CPU samples | Callee                        | Location                                                                              |
| -----: | ----------: | ----------------------------- | ------------------------------------------------------------------------------------- |
| 100.0% |       2,346 | `ActionDispatch::Static#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:26` |

##### `ActionDispatch::Executor#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb:13`)

|     % | CPU samples | Callee                                      | Location                                                                                 |
| ----: | ----------: | ------------------------------------------- | ---------------------------------------------------------------------------------------- |
| 99.5% |       2,326 | `Rack::Runtime#call`                        | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`                               |
|  0.3% |           6 | `ActiveSupport::ExecutionWrapper#complete!` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb:135` |
|  0.2% |           4 | `ActiveSupport::ExecutionWrapper.run!`      | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb:66`  |

##### `Rack::Runtime#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`)

|     % | CPU samples | Callee                      | Location                                                           |
| ----: | ----------: | --------------------------- | ------------------------------------------------------------------ |
| 99.8% |       2,322 | `Rack::MethodOverride#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19` |
| <0.1% |           1 | `String#%`                  | `<unknown>`                                                        |

##### `Rack::MethodOverride#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19`)

|     % | CPU samples | Callee                           | Location                                                                                  |
| ----: | ----------: | -------------------------------- | ----------------------------------------------------------------------------------------- |
| 99.9% |       2,320 | `ActionDispatch::RequestId#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:31` |

##### `ActionDispatch::RequestId#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:31`)

|     % | CPU samples | Callee                                      | Location                                                                                  |
| ----: | ----------: | ------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 99.8% |       2,315 | `ActionDispatch::RemoteIp#call`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb:95`  |
|  0.1% |           2 | `Kernel#tap`                                | `<internal:kernel>:89`                                                                    |
| <0.1% |           1 | `Class#new`                                 | `<unknown>`                                                                               |
| <0.1% |           1 | `ActionDispatch::RequestId#make_request_id` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:38` |
| <0.1% |           1 | `ActionDispatch::Request#request_id=`       | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/request.rb:340`         |

##### `ActionDispatch::RemoteIp#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb:95`)

|      % | CPU samples | Callee                             | Location                                                                     |
| -----: | ----------: | ---------------------------------- | ---------------------------------------------------------------------------- |
| 100.0% |       2,314 | `Rails::Rack::SilenceRequest#call` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb:27` |
|  <0.1% |           1 | `Class#new`                        | `<unknown>`                                                                  |

##### `Rails::Rack::SilenceRequest#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb:27`)

|     % | CPU samples | Callee                     | Location                                                            |
| ----: | ----------: | -------------------------- | ------------------------------------------------------------------- |
| 99.9% |       2,312 | `Rails::Rack::Logger#call` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:20` |

##### `Rails::Rack::Logger#call_app` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:33`)

|     % | CPU samples | Callee                                                    | Location                                                                                         |
| ----: | ----------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 99.6% |       2,303 | `ActionDispatch::ShowExceptions#call`                     | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb:31`   |
|  0.2% |           5 | `Rails::Rack::Logger#finish_request_instrumentation`      | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:81`                              |
|  0.1% |           3 | `ActiveSupport::BroadcastLogger#info`                     | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/broadcast_logger.rb:128`          |
| <0.1% |           1 | `Class#new`                                               | `<unknown>`                                                                                      |
| <0.1% |           1 | `ActiveSupport::Notifications::Instrumenter#build_handle` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb:78` |

##### `Rails::Rack::Logger#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:20`)

|     % | CPU samples | Callee                                          | Location                                                                                |
| ----: | ----------: | ----------------------------------------------- | --------------------------------------------------------------------------------------- |
| 99.8% |       2,308 | `Rails::Rack::Logger#call_app`                  | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:33`                     |
|  0.1% |           2 | `ActiveSupport::BroadcastLogger#method_missing` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/broadcast_logger.rb:222` |

##### `ActionDispatch::Cookies#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:706`)

|     % | CPU samples | Callee                                     | Location                                                                                |
| ----: | ----------: | ------------------------------------------ | --------------------------------------------------------------------------------------- |
| 99.2% |       2,284 | `Rack::Session::Abstract::Persisted#call`  | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267`         |
|  0.5% |          11 | `ActionDispatch::Cookies::CookieJar#write` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:429` |
|  0.2% |           5 | `Rack::Response.[]`                        | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/response.rb:24`                             |

##### `ActionDispatch::Callbacks#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb:28`)

|      % | CPU samples | Callee                                   | Location                                                                                |
| -----: | ----------: | ---------------------------------------- | --------------------------------------------------------------------------------------- |
| 100.0% |       2,303 | `ActionDispatch::Cookies#call`           | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:706` |
| 100.0% |       2,303 | `ActiveSupport::Callbacks#run_callbacks` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb:97`         |

##### `ActionDispatch::DebugExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb:30`)

|      % | CPU samples | Callee                           | Location                                                                                 |
| -----: | ----------: | -------------------------------- | ---------------------------------------------------------------------------------------- |
| 100.0% |       2,303 | `ActionDispatch::Callbacks#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb:28` |

##### `ActionDispatch::ShowExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb:31`)

|      % | CPU samples | Callee                                 | Location                                                                                        |
| -----: | ----------: | -------------------------------------- | ----------------------------------------------------------------------------------------------- |
| 100.0% |       2,303 | `ActionDispatch::DebugExceptions#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb:30` |

##### `Rack::Session::Abstract::Persisted#context` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:271`)

|     % | CPU samples | Callee                                                   | Location                                                                                              |
| ----: | ----------: | -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 97.6% |       2,229 | `ActionDispatch::ContentSecurityPolicy::Middleware#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/content_security_policy.rb:37`      |
|  2.1% |          48 | `ActionDispatch::Session::SessionObject#commit_session`  | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/session/abstract_store.rb:72` |
|  0.1% |           3 | `ActionDispatch::Session::SessionObject#prepare_session` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/session/abstract_store.rb:77` |
| <0.1% |           1 | `Class#new`                                              | `<unknown>`                                                                                           |

##### `Rack::Session::Abstract::Persisted#call` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267`)

|      % | CPU samples | Callee                                       | Location                                                                        |
| -----: | ----------: | -------------------------------------------- | ------------------------------------------------------------------------------- |
| 100.0% |       2,284 | `Rack::Session::Abstract::Persisted#context` | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:271` |

##### `Array#each` (`<internal:array>:219`)

|     % | CPU samples | Callee                                                                                     | Location                                                                                    |
| ----: | ----------: | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 95.3% |       2,107 | `ActionDispatch::Journey::Router#recognize`                                                | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb:43`          |
| 83.3% |       1,842 | `#<Class:0x0000ffff782e5478>#_app_views_statuses_index_html_erb__2665392679201754737_3136` | `./app/views/statuses/index.html.erb`                                                       |
|  7.3% |         161 | `Rails::HTML::PermitScrubber#scrub_attributes`                                             | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:112`         |
|  6.7% |         147 | `Nokogiri::XML::Document#decorate`                                                         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |
|  4.0% |          89 | `Rack::ETag#digest_body`                                                                   | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb:61`                                     |

##### `Kernel#public_send` (`<unknown>`)

|     % | CPU samples | Callee                                                                                           | Location                                                                             |
| ----: | ----------: | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| 95.0% |       1,829 | `#<Class:0x0000ffff782e5478>#_app_views_statuses_index_html_erb__2665392679201754737_3136`       | `./app/views/statuses/index.html.erb`                                                |
| 16.0% |         309 | `ActiveSupport::NumberHelper#number_to_delimited`                                                | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper.rb:264` |
|  5.0% |          96 | `#<Class:0x0000ffff782e5478>#_app_views_layouts_application_html_erb___1514709414407744634_3960` | `./app/views/layouts/application.html.erb`                                           |

##### `#<Class:0x0000ffff782e5478>#_app_views_statuses_index_html_erb__2665392679201754737_3136` (`./app/views/statuses/index.html.erb`)

|      % | CPU samples | Callee                                                    | Location                                                                                 |
| -----: | ----------: | --------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| 100.8% |       1,843 | `Array#each`                                              | `<internal:array>:219`                                                                   |
|  67.4% |       1,233 | `ActionView::Helpers::SanitizeHelper#sanitize`            | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb:117` |
|  18.4% |         337 | `ActionView::Helpers::NumberHelper#number_with_delimiter` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb:83`    |
|   5.0% |          91 | `block in define_url_helper`                              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:334`   |
|   3.1% |          56 | `ActionView::Helpers::UrlHelper#link_to`                  | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb:198`      |

##### `(garbage collector)` (`<unknown>`)

|     % | CPU samples | Callee       | Location    |
| ----: | ----------: | ------------ | ----------- |
| 71.4% |         452 | `(sweeping)` | `<unknown>` |
| 28.6% |         181 | `(marking)`  | `<unknown>` |

##### `Integer#upto` (`<unknown>`)

|      % | CPU samples | Callee                        | Location                                                                                    |
| -----: | ----------: | ----------------------------- | ------------------------------------------------------------------------------------------- |
| 108.1% |         683 | `Nokogiri::XML::NodeSet#each` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233` |

##### `Hash#each` (`<unknown>`)

|     % | CPU samples | Callee                                     | Location                                                                                    |
| ----: | ----------: | ------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 85.8% |         217 | `Nokogiri::XML::Document#decorate`         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |
|  4.3% |          11 | `ActionDispatch::Cookies::CookieJar#write` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:429`     |
|  0.8% |           2 | `ActiveSupport::ParameterFilter#call`      | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/parameter_filter.rb:125`     |
|  0.8% |           2 | `Rack::Response#initialize`                | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/response.rb:54`                                 |
|  0.4% |           1 | `(garbage collector)`                      | `<unknown>`                                                                                 |

##### `Enumerable#map` (`<unknown>`)

|     % | CPU samples | Callee                           | Location                                                                                    |
| ----: | ----------: | -------------------------------- | ------------------------------------------------------------------------------------------- |
| 95.8% |         230 | `Nokogiri::XML::NodeSet#each`    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233` |
| 88.8% |         213 | `Nokogiri::XML::NodeSet#to_html` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:343` |

##### `Nokogiri::XML::Node#children` (`<unknown>`)

|     % | CPU samples | Callee                             | Location                                                                                    |
| ----: | ----------: | ---------------------------------- | ------------------------------------------------------------------------------------------- |
| 75.1% |         133 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |

##### `Nokogiri::Gumbo.fragment` (`<unknown>`)

|     % | CPU samples | Callee                                | Location    |
| ----: | ----------: | ------------------------------------- | ----------- |
| 17.8% |          29 | `Nokogiri::XML::Node#internal_subset` | `<unknown>` |

##### `Kernel#catch` (`<unknown>`)

|     % | CPU samples | Callee                                                            | Location                                                                         |
| ----: | ----------: | ----------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| 91.8% |         135 | `I18n::Base#translate_key`                                        | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:422`                             |
| 49.0% |          72 | `I18n::Backend::Fallbacks#translate`                              | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`            |
|  3.4% |           5 | `ActiveSupport::Callbacks::CallbackChain::DefaultTerminator#call` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb:666` |
|  0.7% |           1 | `I18n::Backend::Fallbacks#resolve_entry`                          | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:75`            |

##### `Kernel#extend` (`<unknown>`)

|     % | CPU samples | Callee                 | Location    |
| ----: | ----------: | ---------------------- | ----------- |
| 88.9% |         128 | `Module#extend_object` | `<unknown>` |
|  0.7% |           1 | `Module#extended`      | `<unknown>` |

##### `Nokogiri::HTML4::Document.new` (`<unknown>`)

|     % | CPU samples | Callee                                 | Location                                                          |
| ----: | ----------: | -------------------------------------- | ----------------------------------------------------------------- |
| 16.7% |          17 | `Loofah::DocumentDecorator#initialize` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:126` |

##### `#<Class:0x0000ffff782e5478>#_app_views_layouts_application_html_erb___1514709414407744634_3960` (`./app/views/layouts/application.html.erb`)

|     % | CPU samples | Callee                                                    | Location                                                                                   |
| ----: | ----------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 64.6% |          62 | `ActionView::Helpers::CsrfHelper#csrf_meta_tags`          | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/csrf_helper.rb:22`        |
| 20.8% |          20 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb:207`  |
|  5.2% |           5 | `ActionView::OutputBuffer#<<`                             | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb:42`                    |
|  3.1% |           3 | `ActionView::TemplateRenderer#render_with_layout`         | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb:71` |
|  2.1% |           2 | `ActionView::Helpers::CaptureHelper#content_for`          | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/capture_helper.rb:172`    |

##### `Class#new` (`<unknown>`)

|     % | CPU samples | Callee                                                              | Location                                                                                |
| ----: | ----------: | ------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 23.1% |          21 | `ActionDispatch::Cookies::EncryptedKeyRotatingCookieJar#initialize` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:653` |
|  7.7% |           7 | `ActionDispatch::Routing::UrlFor#initialize`                        | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/url_for.rb:111`    |
|  5.5% |           5 | `ActionDispatch::Response#initialize`                               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/response.rb:198`      |
|  5.5% |           5 | `ActiveSupport::Messages::Rotator#initialize`                       | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/messages/rotator.rb:6`   |
|  5.5% |           5 | `Rack::Response#initialize`                                         | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/response.rb:54`                             |

##### `Hash#fetch` (`<unknown>`)

|     % | CPU samples | Callee                                                       | Location                                                                                                |
| ----: | ----------: | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| 61.8% |          34 | `ActionController::RequestForgeryProtection#real_csrf_token` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb:575` |
| 49.1% |          27 | `ActionDispatch::Request::Session::Options#id`               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/request/session.rb:65`                     |
| 47.3% |          26 | `ActionDispatch::Session::CookieStore#unpacked_cookie_data`  | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/session/cookie_store.rb:93`     |
| 14.5% |           8 | `ActionDispatch::Request#POST`                               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/request.rb:413`                       |
|  5.5% |           3 | `ActionDispatch::Request#GET`                                | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/request.rb:400`                       |

##### `Nokogiri::XML::DocumentFragment.native_new` (`<unknown>`)

|     % | CPU samples | Callee                             | Location                                                                                    |
| ----: | ----------: | ---------------------------------- | ------------------------------------------------------------------------------------------- |
| 94.3% |          50 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |

##### `Nokogiri::XML::Node#attribute_nodes` (`<unknown>`)

|     % | CPU samples | Callee                             | Location                                                                                    |
| ----: | ----------: | ---------------------------------- | ------------------------------------------------------------------------------------------- |
| 88.4% |          38 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |

##### `String#gsub` (`<unknown>`)

|     % | CPU samples | Callee                                                      | Location                                                                                 |
| ----: | ----------: | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| 10.0% |           3 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb:72` |

##### `Array#map` (`<internal:array>:237`)

|     % | CPU samples | Callee                                                       | Location                                                                                  |
| ----: | ----------: | ------------------------------------------------------------ | ----------------------------------------------------------------------------------------- |
| 56.0% |          14 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag`    | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb:207` |
| 20.0% |           5 | `Rack::Utils.set_cookie_header`                              | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/utils.rb:376`                                 |
| 12.0% |           3 | `ActionView::FileSystemResolver#_find_all`                   | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template/resolver.rb:131`        |
|  4.0% |           1 | `ActionView::FileSystemResolver#unbound_templates_from_path` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template/resolver.rb:163`        |
|  4.0% |           1 | `ActiveSupport::BroadcastLogger#dispatch`                    | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/broadcast_logger.rb:202`   |

##### `Kernel#tap` (`<internal:kernel>:89`)

|     % | CPU samples | Callee                                 | Location                                                                                  |
| ----: | ----------: | -------------------------------------- | ----------------------------------------------------------------------------------------- |
| 60.0% |           9 | `ActionDispatch::SSL#call`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:88`        |
| 20.0% |           3 | `ActiveSupport::ExecutionWrapper.run!` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb:66`   |
|  6.7% |           1 | `ActionDispatch::RequestId#call`       | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:31` |

##### `block (2 levels) in replace_require` (`/usr/local/lib/ruby/3.4.0/bundled_gems.rb:73`)

|      % | CPU samples | Callee                       | Location                                        |
| -----: | ----------: | ---------------------------- | ----------------------------------------------- |
| 200.0% |          22 | `Kernel.require`             | `<unknown>`                                     |
|  18.2% |           2 | `Gem::BUNDLED_GEMS.warning?` | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb:132` |

##### `Integer#times` (`<internal:numeric>:250`)

|     % | CPU samples | Callee                                                                                                     | Location                                                                               |
| ----: | ----------: | ---------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 28.6% |           2 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#parameterize_args` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:247` |

##### `MonitorMixin#mon_synchronize` (`/usr/local/lib/ruby/3.4.0/monitor.rb:200`)

|      % | CPU samples | Callee                | Location    |
| -----: | ----------: | --------------------- | ----------- |
| 100.0% |           5 | `Monitor#synchronize` | `<unknown>` |

##### `Random::Formatter#urlsafe_base64` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb:146`)

|     % | CPU samples | Callee       | Location    |
| ----: | ----------: | ------------ | ----------- |
| 50.0% |           2 | `String#tr!` | `<unknown>` |

##### `block (3 levels) in <class:Digest>` (`/usr/local/lib/ruby/3.4.0/openssl/digest.rb:31`)

|     % | CPU samples | Callee                       | Location    |
| ----: | ----------: | ---------------------------- | ----------- |
| 66.7% |           2 | `OpenSSL::Digest#initialize` | `<unknown>` |

##### `OpenSSL::HMAC.digest` (`/usr/local/lib/ruby/3.4.0/openssl/hmac.rb:35`)

|      % | CPU samples | Callee      | Location    |
| -----: | ----------: | ----------- | ----------- |
| 100.0% |           3 | `Class#new` | `<unknown>` |

##### `OpenSSL::Cipher#random_iv` (`/usr/local/lib/ruby/3.4.0/openssl/cipher.rb:55`)

|      % | CPU samples | Callee                         | Location    |
| -----: | ----------: | ------------------------------ | ----------- |
| 100.0% |           3 | `OpenSSL::Random.random_bytes` | `<unknown>` |

##### `OpenSSL::PKCS5.pbkdf2_hmac` (`/usr/local/lib/ruby/3.4.0/openssl/pkcs5.rb:13`)

|      % | CPU samples | Callee                     | Location    |
| -----: | ----------: | -------------------------- | ----------- |
| 100.0% |           2 | `OpenSSL::KDF.pbkdf2_hmac` | `<unknown>` |

##### `Gem::BUNDLED_GEMS.warning?` (`/usr/local/lib/ruby/3.4.0/bundled_gems.rb:132`)

|     % | CPU samples | Callee       | Location    |
| ----: | ----------: | ------------ | ----------- |
| 50.0% |           1 | `String#sub` | `<unknown>` |

##### `Array#select` (`<internal:array>:262`)

|      % | CPU samples | Callee                                                      | Location                                                                           |
| -----: | ----------: | ----------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 100.0% |           2 | `ActionView::FileSystemResolver#filter_and_sort_by_details` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template/resolver.rb:180` |

##### `Random::Formatter#random_bytes` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb:72`)

|      % | CPU samples | Callee                            | Location                                                           |
| -----: | ----------: | --------------------------------- | ------------------------------------------------------------------ |
| 100.0% |           1 | `SecureRandom.gen_random_urandom` | `/usr/local/bundle/gems/securerandom-0.4.1/lib/securerandom.rb:70` |

##### `Random::Formatter#uuid` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb:170`)

|      % | CPU samples | Callee                           | Location                                           |
| -----: | ----------: | -------------------------------- | -------------------------------------------------- |
| 100.0% |           1 | `Random::Formatter#random_bytes` | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:72` |

##### `Set#each` (`/usr/local/lib/ruby/3.4.0/set.rb:502`)

|      % | CPU samples | Callee          | Location    |
| -----: | ----------: | --------------- | ----------- |
| 100.0% |           1 | `Hash#each_key` | `<unknown>` |
