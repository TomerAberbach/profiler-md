# CPU sample profile

Collected 2,903 samples.

| Category          |     % | CPU samples |
| ----------------- | ----: | ----------: |
| Native            | 34.7% |       1,008 |
| Third-party       | 33.3% |         967 |
| Garbage collector | 27.3% |         793 |
| Ours              |  2.2% |          65 |
| Standard library  |  2.2% |          63 |
| Unknown           |  0.2% |           7 |

Paths starting with `./` or `../` are relative to `/src/app/`.

The cost of recursive calls may be overcounted.

## Hottest functions

### Self CPU samples

Functions with the most samples collected within the function body, excluding callees.

|     % | CPU samples | Function                                                                                   | Location                                                                                               |
| ----: | ----------: | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| 16.4% |         477 | `(sweeping)`                                                                               | `<unknown>`                                                                                            |
| 10.9% |         315 | `(marking)`                                                                                | `<unknown>`                                                                                            |
|  4.3% |         126 | `Nokogiri::Gumbo.fragment`                                                                 | `<unknown>`                                                                                            |
|  4.2% |         123 | `Module#extend_object`                                                                     | `<unknown>`                                                                                            |
|  2.7% |          79 | `Digest::Base#<<`                                                                          | `<unknown>`                                                                                            |
|  2.3% |          66 | `Nokogiri::XML::Document#decorate`                                                         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410`            |
|  2.3% |          66 | `Nokogiri::XML::Node#html_standard_serialize`                                              | `<unknown>`                                                                                            |
|  2.2% |          63 | `#<Class:0x0000ffff8642d340>#_app_views_statuses_index_html_erb__4329535510836486890_3120` | `./app/views/statuses/index.html.erb`                                                                  |
|  2.0% |          57 | `Nokogiri::HTML4::Document.new`                                                            | `<unknown>`                                                                                            |
|  1.4% |          41 | `Nokogiri::XML::Node#children`                                                             | `<unknown>`                                                                                            |
|  1.4% |          41 | `Nokogiri::XML::NodeSet#each`                                                              | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233`            |
|  1.3% |          39 | `String#gsub!`                                                                             | `<unknown>`                                                                                            |
|  1.1% |          32 | `Array#each`                                                                               | `<internal:array>:219`                                                                                 |
|  1.0% |          28 | `Nokogiri::HTML5::DocumentFragment#initialize`                                             | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:146` |
|  1.0% |          28 | `String#gsub`                                                                              | `<unknown>`                                                                                            |
|  0.9% |          26 | `String#encode`                                                                            | `<unknown>`                                                                                            |
|  0.7% |          21 | `ActionView::OutputBuffer#<<`                                                              | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/buffers.rb:42`                              |
|  0.7% |          21 | `Nokogiri::XML::Document#decorators`                                                       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:369`            |
|  0.7% |          20 | `Hash#each`                                                                                | `<unknown>`                                                                                            |
|  0.7% |          20 | `Regexp#match?`                                                                            | `<unknown>`                                                                                            |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|    % | CPU samples | Function                                      | Location    |
| ---: | ----------: | --------------------------------------------- | ----------- |
| 4.3% |         126 | `Nokogiri::Gumbo.fragment`                    | `<unknown>` |
| 4.2% |         123 | `Module#extend_object`                        | `<unknown>` |
| 2.7% |          79 | `Digest::Base#<<`                             | `<unknown>` |
| 2.3% |          66 | `Nokogiri::XML::Node#html_standard_serialize` | `<unknown>` |
| 2.0% |          57 | `Nokogiri::HTML4::Document.new`               | `<unknown>` |
| 1.4% |          41 | `Nokogiri::XML::Node#children`                | `<unknown>` |
| 1.3% |          39 | `String#gsub!`                                | `<unknown>` |
| 1.0% |          28 | `String#gsub`                                 | `<unknown>` |
| 0.9% |          26 | `String#encode`                               | `<unknown>` |
| 0.7% |          20 | `Hash#each`                                   | `<unknown>` |
| 0.7% |          20 | `Regexp#match?`                               | `<unknown>` |
| 0.6% |          17 | `Class#new`                                   | `<unknown>` |
| 0.6% |          17 | `String#split`                                | `<unknown>` |
| 0.5% |          15 | `Nokogiri::XML::Node#node_name`               | `<unknown>` |
| 0.4% |          13 | `Enumerable#detect`                           | `<unknown>` |
| 0.4% |          13 | `Kernel#dup`                                  | `<unknown>` |
| 0.4% |          12 | `Enumerable#map`                              | `<unknown>` |
| 0.4% |          12 | `Nokogiri::XML::Attr#value=`                  | `<unknown>` |
| 0.4% |          11 | `Hash#merge`                                  | `<unknown>` |
| 0.3% |          10 | `Hash#except`                                 | `<unknown>` |

##### Third-party

|    % | CPU samples | Function                                                  | Location                                                                                               |
| ---: | ----------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| 2.3% |          66 | `Nokogiri::XML::Document#decorate`                        | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410`            |
| 1.4% |          41 | `Nokogiri::XML::NodeSet#each`                             | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233`            |
| 1.0% |          28 | `Nokogiri::HTML5::DocumentFragment#initialize`            | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:146` |
| 0.7% |          21 | `ActionView::OutputBuffer#<<`                             | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/buffers.rb:42`                              |
| 0.7% |          21 | `Nokogiri::XML::Document#decorators`                      | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:369`            |
| 0.6% |          18 | `Nokogiri::HTML5::Node#write_to`                          | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:39`               |
| 0.6% |          16 | `Loofah::ScrubBehavior::Node#scrub!`                      | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:32`                                       |
| 0.5% |          14 | `ActionDispatch::Journey::Format#evaluate`                | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/visitors.rb:39`                 |
| 0.5% |          14 | `Loofah::Scrubber#traverse_conditionally_bottom_up`       | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb:131`                                      |
| 0.5% |          14 | `Nokogiri::XML::DocumentFragment.new`                     | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb:42`    |
| 0.5% |          14 | `Rails::HTML::PermitScrubber#scrub`                       | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:66`                     |
| 0.4% |          13 | `Nokogiri::XML::NodeSet#to_html`                          | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:343`            |
| 0.4% |          11 | `I18n::Config#default_locale`                             | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/config.rb:64`                                             |
| 0.3% |          10 | `Nokogiri::XML::Node#cdata?`                              | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1267`               |
| 0.3% |          10 | `Nokogiri::XML::Node#serialize`                           | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1417`               |
| 0.3% |           9 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/asset_tag_helper.rb:207`            |
| 0.3% |           9 | `ActionView::Helpers::TagHelper::TagBuilder#tag_options`  | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/tag_helper.rb:235`                  |
| 0.3% |           9 | `I18n::Backend::Fallbacks#translate`                      | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`                                  |
| 0.3% |           8 | `I18n.fallbacks`                                          | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:17`                                  |
| 0.3% |           8 | `Loofah::HTML5::Scrub.prefixed_attribute_name`            | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:99`                                    |

##### Garbage collector

|     % | CPU samples | Function              | Location    |
| ----: | ----------: | --------------------- | ----------- |
| 16.4% |         477 | `(sweeping)`          | `<unknown>` |
| 10.9% |         315 | `(marking)`           | `<unknown>` |
| <0.1% |           1 | `(garbage collector)` | `<unknown>` |

##### Ours

|     % | CPU samples | Function                                                                                         | Location                                   |
| ----: | ----------: | ------------------------------------------------------------------------------------------------ | ------------------------------------------ |
|  2.2% |          63 | `#<Class:0x0000ffff8642d340>#_app_views_statuses_index_html_erb__4329535510836486890_3120`       | `./app/views/statuses/index.html.erb`      |
| <0.1% |           1 | `#<Class:0x0000ffff8642d340>#_app_views_layouts_application_html_erb___3361423370868596681_3944` | `./app/views/layouts/application.html.erb` |
| <0.1% |           1 | `<top (required)>`                                                                               | `./profile.rb`                             |

##### Standard library

|     % | CPU samples | Function                                    | Location                                            |
| ----: | ----------: | ------------------------------------------- | --------------------------------------------------- |
|  1.1% |          32 | `Array#each`                                | `<internal:array>:219`                              |
|  0.2% |           5 | `Set#include?`                              | `/usr/local/lib/ruby/3.4.0/set.rb:396`              |
|  0.2% |           5 | `Singleton::SingletonClassMethods#instance` | `/usr/local/lib/ruby/3.4.0/singleton.rb:126`        |
|  0.1% |           4 | `Kernel#tap`                                | `<internal:kernel>:89`                              |
|  0.1% |           2 | `Array#select`                              | `<internal:array>:262`                              |
|  0.1% |           2 | `Gem::Version.new`                          | `/usr/local/lib/ruby/3.4.0/rubygems/version.rb:203` |
|  0.1% |           2 | `String#unpack1`                            | `<internal:pack>:33`                                |
|  0.1% |           2 | `Time.now`                                  | `<internal:timev>:264`                              |
|  0.1% |           2 | `block (3 levels) in <class:Digest>`        | `/usr/local/lib/ruby/3.4.0/openssl/digest.rb:31`    |
| <0.1% |           1 | `#<Class:0x0000ffff868171e0>#__setobj__`    | `/usr/local/lib/ruby/3.4.0/delegate.rb:409`         |
| <0.1% |           1 | `Array#map`                                 | `<internal:array>:237`                              |
| <0.1% |           1 | `Gem::Version#<=>`                          | `/usr/local/lib/ruby/3.4.0/rubygems/version.rb:360` |
| <0.1% |           1 | `Integer#times`                             | `<internal:numeric>:250`                            |
| <0.1% |           1 | `OpenSSL::Cipher#random_iv`                 | `/usr/local/lib/ruby/3.4.0/openssl/cipher.rb:55`    |
| <0.1% |           1 | `String#unpack`                             | `<internal:pack>:23`                                |
| <0.1% |           1 | `Symbol#to_sym`                             | `<internal:symbol>:37`                              |

#### Lines

Lines with the largest contribution to each function's self samples.

##### `Nokogiri::XML::Document#decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410`)

|    % | CPU samples | Location                                                                                    |
| ---: | ----------: | ------------------------------------------------------------------------------------------- |
| 9.1% |           6 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:413` |

##### `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233`)

|    % | CPU samples | Location                                                                                    |
| ---: | ----------: | ------------------------------------------------------------------------------------------- |
| 2.4% |           1 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:234` |

##### `Array#each` (`<internal:array>:219`)

|    % | CPU samples | Location               |
| ---: | ----------: | ---------------------- |
| 9.4% |           3 | `<internal:array>:222` |

##### `Nokogiri::HTML5::Node#write_to` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:39`)

|    % | CPU samples | Location                                                                                 |
| ---: | ----------: | ---------------------------------------------------------------------------------------- |
| 5.6% |           1 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:40` |

##### `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:32`)

|     % | CPU samples | Location                                                         |
| ----: | ----------: | ---------------------------------------------------------------- |
| 12.5% |           2 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:38` |

##### `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/asset_tag_helper.rb:207`)

|     % | CPU samples | Location                                                                                    |
| ----: | ----------: | ------------------------------------------------------------------------------------------- |
| 11.1% |           1 | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/asset_tag_helper.rb:217` |
| 11.1% |           1 | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/asset_tag_helper.rb:227` |

##### `Kernel#tap` (`<internal:kernel>:89`)

|     % | CPU samples | Location               |
| ----: | ----------: | ---------------------- |
| 25.0% |           1 | `<internal:kernel>:91` |

##### `Array#select` (`<internal:array>:262`)

|     % | CPU samples | Location               |
| ----: | ----------: | ---------------------- |
| 50.0% |           1 | `<internal:array>:273` |

##### `Time.now` (`<internal:timev>:264`)

|     % | CPU samples | Location               |
| ----: | ----------: | ---------------------- |
| 50.0% |           1 | `<internal:timev>:265` |

##### `block (3 levels) in <class:Digest>` (`/usr/local/lib/ruby/3.4.0/openssl/digest.rb:31`)

|     % | CPU samples | Location                                         |
| ----: | ----------: | ------------------------------------------------ |
| 50.0% |           1 | `/usr/local/lib/ruby/3.4.0/openssl/digest.rb:31` |

##### `<top (required)>` (`./profile.rb`)

|      % | CPU samples | Location          |
| -----: | ----------: | ----------------- |
| 100.0% |           1 | `./profile.rb:14` |

##### `Symbol#to_sym` (`<internal:symbol>:37`)

|      % | CPU samples | Location               |
| -----: | ----------: | ---------------------- |
| 100.0% |           1 | `<internal:symbol>:38` |

### Total CPU samples

Functions with the most samples collected within the function and its callees.

|      % | CPU samples | Function                                 | Location                                                                                          |
| -----: | ----------: | ---------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 100.0% |       2,903 | `ActiveSupport::Callbacks#run_callbacks` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb:97`                 |
|  72.4% |       2,102 | `<main>`                                 | `./stackprof.rb`                                                                                  |
|  72.4% |       2,102 | `<top (required)>`                       | `./profile.rb`                                                                                    |
|  72.4% |       2,102 | `Kernel#load`                            | `<unknown>`                                                                                       |
|  72.4% |       2,102 | `StackProf.run`                          | `<unknown>`                                                                                       |
|  72.4% |       2,102 | `block in <main>`                        | `./stackprof.rb:17`                                                                               |
|  71.7% |       2,082 | `Rails::Engine#call`                     | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/engine.rb:532`                                 |
|  71.5% |       2,077 | `ActionDispatch::AssumeSSL#call`         | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/assume_ssl.rb:18`       |
|  71.5% |       2,077 | `ActionDispatch::SSL#call`               | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb:88`              |
|  71.2% |       2,068 | `Rack::Sendfile#call`                    | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`                                      |
|  71.2% |       2,066 | `ActionDispatch::Static#call`            | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb:26`           |
|  70.9% |       2,058 | `ActionDispatch::Executor#call`          | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/executor.rb:13`         |
|  70.4% |       2,043 | `Rack::Runtime#call`                     | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`                                        |
|  70.3% |       2,042 | `ActionDispatch::RequestId#call`         | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb:31`       |
|  70.3% |       2,042 | `Rack::MethodOverride#call`              | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19`                                |
|  70.2% |       2,038 | `Rails::Rack::Logger#call_app`           | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:33`                             |
|  70.2% |       2,037 | `ActionDispatch::RemoteIp#call`          | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/remote_ip.rb:95`        |
|  70.1% |       2,036 | `Rails::Rack::Logger#call`               | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:20`                             |
|  70.1% |       2,036 | `Rails::Rack::SilenceRequest#call`       | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/silence_request.rb:27`                    |
|  70.0% |       2,031 | `ActionDispatch::DebugExceptions#call`   | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/debug_exceptions.rb:30` |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|     % | CPU samples | Function                                      | Location    |
| ----: | ----------: | --------------------------------------------- | ----------- |
| 72.4% |       2,102 | `Kernel#load`                                 | `<unknown>` |
| 72.4% |       2,102 | `StackProf.run`                               | `<unknown>` |
| 59.1% |       1,716 | `Kernel#public_send`                          | `<unknown>` |
| 18.7% |         543 | `Integer#upto`                                | `<unknown>` |
|  8.2% |         239 | `Hash#each`                                   | `<unknown>` |
|  6.6% |         193 | `Enumerable#map`                              | `<unknown>` |
|  5.5% |         161 | `Nokogiri::XML::Node#children`                | `<unknown>` |
|  5.5% |         159 | `Nokogiri::Gumbo.fragment`                    | `<unknown>` |
|  4.5% |         132 | `Kernel#extend`                               | `<unknown>` |
|  4.4% |         127 | `Kernel#catch`                                | `<unknown>` |
|  4.2% |         123 | `Module#extend_object`                        | `<unknown>` |
|  3.1% |          90 | `Nokogiri::HTML4::Document.new`               | `<unknown>` |
|  2.7% |          79 | `Digest::Base#<<`                             | `<unknown>` |
|  2.5% |          74 | `Class#new`                                   | `<unknown>` |
|  2.3% |          66 | `Nokogiri::XML::Node#html_standard_serialize` | `<unknown>` |
|  1.8% |          51 | `Nokogiri::XML::Node#attribute_nodes`         | `<unknown>` |
|  1.4% |          41 | `Nokogiri::XML::DocumentFragment.native_new`  | `<unknown>` |
|  1.3% |          39 | `String#gsub!`                                | `<unknown>` |
|  1.3% |          37 | `Hash#each_pair`                              | `<unknown>` |
|  1.3% |          37 | `Hash#fetch`                                  | `<unknown>` |

##### Third-party

|      % | CPU samples | Function                                     | Location                                                                                          |
| -----: | ----------: | -------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 100.0% |       2,903 | `ActiveSupport::Callbacks#run_callbacks`     | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb:97`                 |
|  71.7% |       2,082 | `Rails::Engine#call`                         | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/engine.rb:532`                                 |
|  71.5% |       2,077 | `ActionDispatch::AssumeSSL#call`             | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/assume_ssl.rb:18`       |
|  71.5% |       2,077 | `ActionDispatch::SSL#call`                   | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb:88`              |
|  71.2% |       2,068 | `Rack::Sendfile#call`                        | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`                                      |
|  71.2% |       2,066 | `ActionDispatch::Static#call`                | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb:26`           |
|  70.9% |       2,058 | `ActionDispatch::Executor#call`              | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/executor.rb:13`         |
|  70.4% |       2,043 | `Rack::Runtime#call`                         | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`                                        |
|  70.3% |       2,042 | `ActionDispatch::RequestId#call`             | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb:31`       |
|  70.3% |       2,042 | `Rack::MethodOverride#call`                  | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19`                                |
|  70.2% |       2,038 | `Rails::Rack::Logger#call_app`               | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:33`                             |
|  70.2% |       2,037 | `ActionDispatch::RemoteIp#call`              | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/remote_ip.rb:95`        |
|  70.1% |       2,036 | `Rails::Rack::Logger#call`                   | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:20`                             |
|  70.1% |       2,036 | `Rails::Rack::SilenceRequest#call`           | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/silence_request.rb:27`                    |
|  70.0% |       2,031 | `ActionDispatch::DebugExceptions#call`       | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/debug_exceptions.rb:30` |
|  70.0% |       2,031 | `ActionDispatch::ShowExceptions#call`        | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/show_exceptions.rb:31`  |
|  69.9% |       2,029 | `ActionDispatch::Callbacks#call`             | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/callbacks.rb:28`        |
|  69.8% |       2,027 | `ActionDispatch::Cookies#call`               | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb:706`         |
|  69.3% |       2,013 | `Rack::Session::Abstract::Persisted#call`    | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267`                   |
|  69.3% |       2,013 | `Rack::Session::Abstract::Persisted#context` | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:271`                   |

##### Garbage collector

|     % | CPU samples | Function              | Location    |
| ----: | ----------: | --------------------- | ----------- |
| 27.3% |         793 | `(garbage collector)` | `<unknown>` |
| 16.4% |         477 | `(sweeping)`          | `<unknown>` |
| 10.9% |         315 | `(marking)`           | `<unknown>` |

##### Ours

|     % | CPU samples | Function                                                                                         | Location                                   |
| ----: | ----------: | ------------------------------------------------------------------------------------------------ | ------------------------------------------ |
| 72.4% |       2,102 | `<main>`                                                                                         | `./stackprof.rb`                           |
| 72.4% |       2,102 | `<top (required)>`                                                                               | `./profile.rb`                             |
| 72.4% |       2,102 | `block in <main>`                                                                                | `./stackprof.rb:17`                        |
| 56.1% |       1,628 | `#<Class:0x0000ffff8642d340>#_app_views_statuses_index_html_erb__4329535510836486890_3120`       | `./app/views/statuses/index.html.erb`      |
|  3.0% |          86 | `#<Class:0x0000ffff8642d340>#_app_views_layouts_application_html_erb___3361423370868596681_3944` | `./app/views/layouts/application.html.erb` |

##### Standard library

|     % | CPU samples | Function                                    | Location                                            |
| ----: | ----------: | ------------------------------------------- | --------------------------------------------------- |
| 67.6% |       1,961 | `Array#each`                                | `<internal:array>:219`                              |
|  0.8% |          23 | `Array#map`                                 | `<internal:array>:237`                              |
|  0.6% |          16 | `Kernel#tap`                                | `<internal:kernel>:89`                              |
|  0.3% |           9 | `block (2 levels) in replace_require`       | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb:73`      |
|  0.2% |           5 | `MonitorMixin#mon_synchronize`              | `/usr/local/lib/ruby/3.4.0/monitor.rb:200`          |
|  0.2% |           5 | `OpenSSL::HMAC.digest`                      | `/usr/local/lib/ruby/3.4.0/openssl/hmac.rb:35`      |
|  0.2% |           5 | `Set#include?`                              | `/usr/local/lib/ruby/3.4.0/set.rb:396`              |
|  0.2% |           5 | `Singleton::SingletonClassMethods#instance` | `/usr/local/lib/ruby/3.4.0/singleton.rb:126`        |
|  0.1% |           4 | `OpenSSL::Cipher#random_iv`                 | `/usr/local/lib/ruby/3.4.0/openssl/cipher.rb:55`    |
|  0.1% |           4 | `block (3 levels) in <class:Digest>`        | `/usr/local/lib/ruby/3.4.0/openssl/digest.rb:31`    |
|  0.1% |           3 | `Array#select`                              | `<internal:array>:262`                              |
|  0.1% |           2 | `Gem::Version.new`                          | `/usr/local/lib/ruby/3.4.0/rubygems/version.rb:203` |
|  0.1% |           2 | `OpenSSL::PKCS5.pbkdf2_hmac`                | `/usr/local/lib/ruby/3.4.0/openssl/pkcs5.rb:13`     |
|  0.1% |           2 | `Random::Formatter#random_bytes`            | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:72`  |
|  0.1% |           2 | `Random::Formatter#uuid`                    | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:170` |
|  0.1% |           2 | `String#unpack1`                            | `<internal:pack>:33`                                |
|  0.1% |           2 | `Time.now`                                  | `<internal:timev>:264`                              |
| <0.1% |           1 | `#<Class:0x0000ffff868171e0>#__setobj__`    | `/usr/local/lib/ruby/3.4.0/delegate.rb:409`         |
| <0.1% |           1 | `Delegator#initialize`                      | `/usr/local/lib/ruby/3.4.0/delegate.rb:75`          |
| <0.1% |           1 | `Gem::Version#<=>`                          | `/usr/local/lib/ruby/3.4.0/rubygems/version.rb:360` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise.

##### `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb:97`)

|     % | CPU samples | Caller                                         | Location                                                                                   |
| ----: | ----------: | ---------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 69.9% |       2,029 | `ActionDispatch::Callbacks#call`               | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/callbacks.rb:28` |
| 61.9% |       1,798 | `AbstractController::Callbacks#process_action` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb:265`       |
|  0.3% |           9 | `ActiveSupport::ExecutionWrapper#complete`     | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/execution_wrapper.rb:141` |
|  0.1% |           2 | `ActiveSupport::ExecutionWrapper#run`          | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/execution_wrapper.rb:127` |

##### `<top (required)>` (`./profile.rb`)

|      % | CPU samples | Caller        | Location    |
| -----: | ----------: | ------------- | ----------- |
| 100.0% |       2,102 | `Kernel#load` | `<unknown>` |

##### `Kernel#load` (`<unknown>`)

|      % | CPU samples | Caller            | Location            |
| -----: | ----------: | ----------------- | ------------------- |
| 100.0% |       2,102 | `block in <main>` | `./stackprof.rb:17` |

##### `StackProf.run` (`<unknown>`)

|      % | CPU samples | Caller   | Location         |
| -----: | ----------: | -------- | ---------------- |
| 100.0% |       2,102 | `<main>` | `./stackprof.rb` |

##### `block in <main>` (`./stackprof.rb:17`)

|      % | CPU samples | Caller          | Location    |
| -----: | ----------: | --------------- | ----------- |
| 100.0% |       2,102 | `StackProf.run` | `<unknown>` |

##### `Rails::Engine#call` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/engine.rb:532`)

|      % | CPU samples | Caller             | Location       |
| -----: | ----------: | ------------------ | -------------- |
| 100.0% |       2,082 | `<top (required)>` | `./profile.rb` |

##### `ActionDispatch::AssumeSSL#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/assume_ssl.rb:18`)

|      % | CPU samples | Caller               | Location                                                          |
| -----: | ----------: | -------------------- | ----------------------------------------------------------------- |
| 100.0% |       2,077 | `Rails::Engine#call` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/engine.rb:532` |

##### `ActionDispatch::SSL#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb:88`)

|      % | CPU samples | Caller                           | Location                                                                                    |
| -----: | ----------: | -------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |       2,077 | `ActionDispatch::AssumeSSL#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/assume_ssl.rb:18` |
|   0.3% |           7 | `Kernel#tap`                     | `<internal:kernel>:89`                                                                      |

##### `Rack::Sendfile#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`)

|      % | CPU samples | Caller                     | Location                                                                             |
| -----: | ----------: | -------------------------- | ------------------------------------------------------------------------------------ |
| 100.0% |       2,068 | `ActionDispatch::SSL#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb:88` |

##### `ActionDispatch::Static#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb:26`)

|      % | CPU samples | Caller                | Location                                                     |
| -----: | ----------: | --------------------- | ------------------------------------------------------------ |
| 100.0% |       2,066 | `Rack::Sendfile#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130` |

##### `ActionDispatch::Executor#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/executor.rb:13`)

|     % | CPU samples | Caller                        | Location                                                                                |
| ----: | ----------: | ----------------------------- | --------------------------------------------------------------------------------------- |
| 99.5% |       2,048 | `ActionDispatch::Static#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb:26` |
|  0.5% |          10 | `Rack::BodyProxy#close`       | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb:28`                           |

##### `Rack::Runtime#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`)

|      % | CPU samples | Caller                          | Location                                                                                  |
| -----: | ----------: | ------------------------------- | ----------------------------------------------------------------------------------------- |
| 100.0% |       2,043 | `ActionDispatch::Executor#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/executor.rb:13` |

##### `ActionDispatch::RequestId#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb:31`)

|      % | CPU samples | Caller                      | Location                                                           |
| -----: | ----------: | --------------------------- | ------------------------------------------------------------------ |
| 100.0% |       2,042 | `Rack::MethodOverride#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19` |
|  <0.1% |           1 | `Kernel#tap`                | `<internal:kernel>:89`                                             |

##### `Rack::MethodOverride#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19`)

|      % | CPU samples | Caller               | Location                                                   |
| -----: | ----------: | -------------------- | ---------------------------------------------------------- |
| 100.0% |       2,042 | `Rack::Runtime#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22` |

##### `Rails::Rack::Logger#call_app` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:33`)

|     % | CPU samples | Caller                     | Location                                                              |
| ----: | ----------: | -------------------------- | --------------------------------------------------------------------- |
| 99.7% |       2,032 | `Rails::Rack::Logger#call` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:20` |
|  0.3% |           6 | `Rack::BodyProxy#close`    | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb:28`         |

##### `ActionDispatch::RemoteIp#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/remote_ip.rb:95`)

|      % | CPU samples | Caller                           | Location                                                                                    |
| -----: | ----------: | -------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |       2,037 | `ActionDispatch::RequestId#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb:31` |

##### `Rails::Rack::Logger#call` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:20`)

|      % | CPU samples | Caller                             | Location                                                                       |
| -----: | ----------: | ---------------------------------- | ------------------------------------------------------------------------------ |
| 100.0% |       2,036 | `Rails::Rack::SilenceRequest#call` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/silence_request.rb:27` |

##### `Rails::Rack::SilenceRequest#call` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/silence_request.rb:27`)

|      % | CPU samples | Caller                          | Location                                                                                   |
| -----: | ----------: | ------------------------------- | ------------------------------------------------------------------------------------------ |
| 100.0% |       2,036 | `ActionDispatch::RemoteIp#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/remote_ip.rb:95` |

##### `ActionDispatch::DebugExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/debug_exceptions.rb:30`)

|      % | CPU samples | Caller                                | Location                                                                                         |
| -----: | ----------: | ------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |       2,031 | `ActionDispatch::ShowExceptions#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/show_exceptions.rb:31` |

##### `ActionDispatch::ShowExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/show_exceptions.rb:31`)

|      % | CPU samples | Caller                         | Location                                                              |
| -----: | ----------: | ------------------------------ | --------------------------------------------------------------------- |
| 100.0% |       2,031 | `Rails::Rack::Logger#call_app` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:33` |

##### `ActionDispatch::Callbacks#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/callbacks.rb:28`)

|      % | CPU samples | Caller                                   | Location                                                                                          |
| -----: | ----------: | ---------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 100.0% |       2,029 | `ActionDispatch::DebugExceptions#call`   | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/debug_exceptions.rb:30` |
|  99.9% |       2,027 | `ActiveSupport::Callbacks#run_callbacks` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb:97`                 |

##### `ActionDispatch::Cookies#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb:706`)

|      % | CPU samples | Caller                           | Location                                                                                   |
| -----: | ----------: | -------------------------------- | ------------------------------------------------------------------------------------------ |
| 100.0% |       2,027 | `ActionDispatch::Callbacks#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/callbacks.rb:28` |

##### `Rack::Session::Abstract::Persisted#call` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267`)

|      % | CPU samples | Caller                         | Location                                                                                  |
| -----: | ----------: | ------------------------------ | ----------------------------------------------------------------------------------------- |
| 100.0% |       2,013 | `ActionDispatch::Cookies#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb:706` |

##### `Rack::Session::Abstract::Persisted#context` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:271`)

|      % | CPU samples | Caller                                    | Location                                                                        |
| -----: | ----------: | ----------------------------------------- | ------------------------------------------------------------------------------- |
| 100.0% |       2,013 | `Rack::Session::Abstract::Persisted#call` | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267` |

##### `Array#each` (`<internal:array>:219`)

|     % | CPU samples | Caller                                                                                     | Location                                                                                    |
| ----: | ----------: | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 95.0% |       1,863 | `ActionDispatch::Journey::Router#recognize`                                                | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb:43`        |
| 83.2% |       1,632 | `#<Class:0x0000ffff8642d340>#_app_views_statuses_index_html_erb__4329535510836486890_3120` | `./app/views/statuses/index.html.erb`                                                       |
|  7.4% |         146 | `Nokogiri::XML::Document#decorate`                                                         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |
|  6.4% |         126 | `Rails::HTML::PermitScrubber#scrub_attributes`                                             | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:112`         |
|  4.1% |          80 | `Rack::ETag#digest_body`                                                                   | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb:61`                                     |

##### `Kernel#public_send` (`<unknown>`)

|      % | CPU samples | Caller                                                            | Location                                                                                 |
| -----: | ----------: | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| 100.0% |       1,716 | `ActionView::Base#_run`                                           | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb:264`                  |
|  14.9% |         256 | `ActionView::Helpers::NumberHelper#delegate_number_helper_method` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/number_helper.rb:130` |

##### `#<Class:0x0000ffff8642d340>#_app_views_statuses_index_html_erb__4329535510836486890_3120` (`./app/views/statuses/index.html.erb`)

|      % | CPU samples | Caller               | Location               |
| -----: | ----------: | -------------------- | ---------------------- |
| 100.2% |       1,631 | `Array#each`         | `<internal:array>:219` |
| 100.0% |       1,628 | `Kernel#public_send` | `<unknown>`            |

##### `(garbage collector)` (`<unknown>`)

|    % | CPU samples | Caller      | Location    |
| ---: | ----------: | ----------- | ----------- |
| 0.1% |           1 | `Class#new` | `<unknown>` |

##### `Integer#upto` (`<unknown>`)

|      % | CPU samples | Caller                        | Location                                                                                    |
| -----: | ----------: | ----------------------------- | ------------------------------------------------------------------------------------------- |
| 111.2% |         604 | `Nokogiri::XML::NodeSet#each` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233` |

##### `(sweeping)` (`<unknown>`)

|      % | CPU samples | Caller                | Location    |
| -----: | ----------: | --------------------- | ----------- |
| 100.0% |         477 | `(garbage collector)` | `<unknown>` |

##### `(marking)` (`<unknown>`)

|      % | CPU samples | Caller                | Location    |
| -----: | ----------: | --------------------- | ----------- |
| 100.0% |         315 | `(garbage collector)` | `<unknown>` |

##### `Hash#each` (`<unknown>`)

|     % | CPU samples | Caller                                            | Location                                                                                      |
| ----: | ----------: | ------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 93.7% |         224 | `Nokogiri::XML::Document#decorate`                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410`   |
|  5.0% |          12 | `ActionDispatch::Cookies::CookieJar#write`        | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb:429`     |
|  0.8% |           2 | `ActiveSupport::Notifications::Fanout#groups_for` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/fanout.rb:196` |
|  0.4% |           1 | `ActiveSupport::ParameterFilter#call`             | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/parameter_filter.rb:125`     |

##### `Enumerable#map` (`<unknown>`)

|      % | CPU samples | Caller                           | Location                                                                                    |
| -----: | ----------: | -------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |         193 | `Nokogiri::XML::NodeSet#to_html` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:343` |
|  87.0% |         168 | `Nokogiri::XML::NodeSet#each`    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233` |

##### `Nokogiri::XML::Node#children` (`<unknown>`)

|     % | CPU samples | Caller                                              | Location                                                                                             |
| ----: | ----------: | --------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| 46.0% |          74 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb:131`                                    |
| 34.2% |          55 | `Loofah::ScrubBehavior::Node#scrub!`                | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:32`                                     |
| 19.9% |          32 | `Nokogiri::XML::DocumentFragment#to_html`           | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb:138` |

##### `Nokogiri::Gumbo.fragment` (`<unknown>`)

|      % | CPU samples | Caller                                         | Location                                                                                               |
| -----: | ----------: | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| 100.0% |         159 | `Nokogiri::HTML5::DocumentFragment#initialize` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:146` |

##### `Kernel#extend` (`<unknown>`)

|      % | CPU samples | Caller                             | Location                                                                                    |
| -----: | ----------: | ---------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |         132 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |

##### `Kernel#catch` (`<unknown>`)

|     % | CPU samples | Caller                                                            | Location                                                                           |
| ----: | ----------: | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 95.3% |         121 | `I18n::Base#translate_key`                                        | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:422`                               |
| 53.5% |          68 | `I18n::Backend::Fallbacks#translate`                              | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`              |
|  3.9% |           5 | `ActiveSupport::Callbacks::CallbackChain::DefaultTerminator#call` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb:666` |
|  3.1% |           4 | `I18n::Backend::Fallbacks#resolve_entry`                          | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:75`              |

##### `Module#extend_object` (`<unknown>`)

|      % | CPU samples | Caller          | Location    |
| -----: | ----------: | --------------- | ----------- |
| 100.0% |         123 | `Kernel#extend` | `<unknown>` |

##### `Nokogiri::HTML4::Document.new` (`<unknown>`)

|      % | CPU samples | Caller                                             | Location                                                          |
| -----: | ----------: | -------------------------------------------------- | ----------------------------------------------------------------- |
| 100.0% |          90 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:171` |

##### `#<Class:0x0000ffff8642d340>#_app_views_layouts_application_html_erb___3361423370868596681_3944` (`./app/views/layouts/application.html.erb`)

|      % | CPU samples | Caller               | Location    |
| -----: | ----------: | -------------------- | ----------- |
| 100.0% |          86 | `Kernel#public_send` | `<unknown>` |

##### `Digest::Base#<<` (`<unknown>`)

|      % | CPU samples | Caller                   | Location                                                |
| -----: | ----------: | ------------------------ | ------------------------------------------------------- |
| 100.0% |          79 | `Rack::ETag#digest_body` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb:61` |

##### `Class#new` (`<unknown>`)

|     % | CPU samples | Caller                                                       | Location                                                                                                  |
| ----: | ----------: | ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| 16.2% |          12 | `ActionDispatch::Cookies::ChainedCookieJars#encrypted`       | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb:274`                 |
| 10.8% |           8 | `ActiveSupport::NumberHelper::NumberConverter.convert`       | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb:120`   |
|  9.5% |           7 | `Nokogiri::HTML5::Node#write_to`                             | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:39`                  |
|  8.1% |           6 | `Rails::HTML::Concern::Scrubber::SafeList#scrub`             | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:160`                       |
|  6.8% |           5 | `ActionController::RequestForgeryProtection#csrf_token_hmac` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/request_forgery_protection.rb:594` |

##### `Nokogiri::XML::Node#html_standard_serialize` (`<unknown>`)

|      % | CPU samples | Caller                           | Location                                                                                 |
| -----: | ----------: | -------------------------------- | ---------------------------------------------------------------------------------------- |
| 100.0% |          66 | `Nokogiri::HTML5::Node#write_to` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:39` |

##### `Nokogiri::XML::Node#attribute_nodes` (`<unknown>`)

|     % | CPU samples | Caller                                                   | Location                                                                                |
| ----: | ----------: | -------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 96.1% |          49 | `Rails::HTML::PermitScrubber#scrub_attributes`           | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:112`     |
|  2.0% |           1 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:299`                    |
|  2.0% |           1 | `Nokogiri::XML::Node#attributes`                         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:737` |

##### `Nokogiri::XML::DocumentFragment.native_new` (`<unknown>`)

|      % | CPU samples | Caller                                | Location                                                                                            |
| -----: | ----------: | ------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 100.0% |          41 | `Nokogiri::XML::DocumentFragment.new` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb:42` |

##### `String#gsub!` (`<unknown>`)

|     % | CPU samples | Caller                                                          | Location                                                                                                            |
| ----: | ----------: | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| 51.3% |          20 | `Loofah::HTML5::Scrub.allowed_uri?`                             | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:230`                                                |
| 43.6% |          17 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_to_delimited_converter.rb:17` |
|  5.1% |           2 | `URI._encode_uri_component`                                     | `/usr/local/bundle/gems/uri-1.1.3/lib/uri/common.rb:447`                                                            |

##### `Hash#each_pair` (`<unknown>`)

|      % | CPU samples | Caller                                                   | Location                                                                              |
| -----: | ----------: | -------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| 100.0% |          37 | `ActionView::Helpers::TagHelper::TagBuilder#tag_options` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/tag_helper.rb:235` |

##### `Hash#fetch` (`<unknown>`)

|     % | CPU samples | Caller                                                                      | Location                                                                                                                       |
| ----: | ----------: | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| 97.3% |          36 | `Rack::Request::Env#fetch_header`                                           | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/request.rb:111`                                                                    |
| 54.1% |          20 | `ActionController::RequestForgeryProtection#real_csrf_token`                | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/request_forgery_protection.rb:575`                      |
| 51.4% |          19 | `ActionDispatch::Request::Session::Options#id`                              | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/request/session.rb:65`                                          |
|  2.7% |           1 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#delimiter_pattern` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_to_delimited_converter.rb:40`            |
|  2.7% |           1 | `Concurrent::Collection::NonConcurrentMapBackend#get_or_default`            | `/usr/local/bundle/gems/concurrent-ruby-1.3.8/lib/concurrent-ruby/concurrent/collection/map/non_concurrent_map_backend.rb:110` |

##### `Array#map` (`<internal:array>:237`)

|     % | CPU samples | Caller                                                       | Location                                                                                    |
| ----: | ----------: | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 73.9% |          17 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag`    | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/asset_tag_helper.rb:207` |
| 17.4% |           4 | `Rack::Utils.set_cookie_header`                              | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/utils.rb:376`                                   |
|  4.3% |           1 | `ActionView::FileSystemResolver#_find_all`                   | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template/resolver.rb:131`        |
|  4.3% |           1 | `ActionView::FileSystemResolver#unbound_templates_from_path` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template/resolver.rb:163`        |

##### `Kernel#tap` (`<internal:kernel>:89`)

|     % | CPU samples | Caller                                                       | Location                                                                                    |
| ----: | ----------: | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 56.3% |           9 | `ActionDispatch::SSL#call`                                   | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb:88`        |
| 18.8% |           3 | `ActionDispatch::Cookies::AbstractCookieJar#cookie_metadata` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb:548`   |
| 18.8% |           3 | `ActiveSupport::ExecutionWrapper.run!`                       | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/execution_wrapper.rb:66`   |
|  6.3% |           1 | `ActionDispatch::RequestId#call`                             | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb:31` |

##### `block (2 levels) in replace_require` (`/usr/local/lib/ruby/3.4.0/bundled_gems.rb:73`)

|      % | CPU samples | Caller           | Location                                                                   |
| -----: | ----------: | ---------------- | -------------------------------------------------------------------------- |
| 311.1% |          28 | `Kernel#require` | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/core_ext/kernel.rb:23` |

##### `MonitorMixin#mon_synchronize` (`/usr/local/lib/ruby/3.4.0/monitor.rb:200`)

|     % | CPU samples | Caller                             | Location                                                                             |
| ----: | ----------: | ---------------------------------- | ------------------------------------------------------------------------------------ |
| 80.0% |           4 | `ActionDispatch::Response#commit!` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/response.rb:233` |
| 20.0% |           1 | `ActionDispatch::Response#body=`   | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/response.rb:384` |

##### `OpenSSL::HMAC.digest` (`/usr/local/lib/ruby/3.4.0/openssl/hmac.rb:35`)

|      % | CPU samples | Caller                                                       | Location                                                                                                  |
| -----: | ----------: | ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| 100.0% |           5 | `ActionController::RequestForgeryProtection#csrf_token_hmac` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/request_forgery_protection.rb:594` |

##### `Set#include?` (`/usr/local/lib/ruby/3.4.0/set.rb:396`)

|     % | CPU samples | Caller                                       | Location                                                             |
| ----: | ----------: | -------------------------------------------- | -------------------------------------------------------------------- |
| 80.0% |           4 | `Loofah::HTML5::Scrub.allowed_uri?`          | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:230` |
| 20.0% |           1 | `Loofah::HTML5::Scrub.scrub_attribute_value` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:110` |

##### `Singleton::SingletonClassMethods#instance` (`/usr/local/lib/ruby/3.4.0/singleton.rb:126`)

|      % | CPU samples | Caller            | Location                                                                                    |
| -----: | ----------: | ----------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |           5 | `Nokogiri.jruby?` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/version/info.rb:216` |

##### `OpenSSL::Cipher#random_iv` (`/usr/local/lib/ruby/3.4.0/openssl/cipher.rb:55`)

|      % | CPU samples | Caller                                    | Location                                                                                   |
| -----: | ----------: | ----------------------------------------- | ------------------------------------------------------------------------------------------ |
| 100.0% |           4 | `ActiveSupport::MessageEncryptor#encrypt` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/message_encryptor.rb:277` |

##### `block (3 levels) in <class:Digest>` (`/usr/local/lib/ruby/3.4.0/openssl/digest.rb:31`)

|      % | CPU samples | Caller      | Location    |
| -----: | ----------: | ----------- | ----------- |
| 100.0% |           4 | `Class#new` | `<unknown>` |

##### `Array#select` (`<internal:array>:262`)

|     % | CPU samples | Caller                                                      | Location                                                                                  |
| ----: | ----------: | ----------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 66.7% |           2 | `ActionView::FileSystemResolver#filter_and_sort_by_details` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template/resolver.rb:180`      |
| 33.3% |           1 | `ActiveSupport::BroadcastLogger#method_missing`             | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/broadcast_logger.rb:222` |

##### `Gem::Version.new` (`/usr/local/lib/ruby/3.4.0/rubygems/version.rb:203`)

|      % | CPU samples | Caller                                        | Location                                                                              |
| -----: | ----------: | --------------------------------------------- | ------------------------------------------------------------------------------------- |
| 100.0% |           2 | `ActionDispatch::SSL#flag_cookies_as_secure!` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb:129` |

##### `OpenSSL::PKCS5.pbkdf2_hmac` (`/usr/local/lib/ruby/3.4.0/openssl/pkcs5.rb:13`)

|      % | CPU samples | Caller                                     | Location                                                                              |
| -----: | ----------: | ------------------------------------------ | ------------------------------------------------------------------------------------- |
| 100.0% |           2 | `ActiveSupport::KeyGenerator#generate_key` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/key_generator.rb:41` |

##### `Random::Formatter#random_bytes` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb:72`)

|     % | CPU samples | Caller                   | Location                                            |
| ----: | ----------: | ------------------------ | --------------------------------------------------- |
| 50.0% |           1 | `Random::Formatter#hex`  | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:93`  |
| 50.0% |           1 | `Random::Formatter#uuid` | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:170` |

##### `Random::Formatter#uuid` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb:170`)

|      % | CPU samples | Caller                                          | Location                                                                                    |
| -----: | ----------: | ----------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |           2 | `ActionDispatch::RequestId#internal_request_id` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb:46` |

##### `String#unpack1` (`<internal:pack>:33`)

|      % | CPU samples | Caller                   | Location                                                |
| -----: | ----------: | ------------------------ | ------------------------------------------------------- |
| 100.0% |           2 | `Base64.strict_decode64` | `/usr/local/bundle/gems/base64-0.3.0/lib/base64.rb:309` |

##### `Time.now` (`<internal:timev>:264`)

|      % | CPU samples | Caller             | Location       |
| -----: | ----------: | ------------------ | -------------- |
| 100.0% |           2 | `<top (required)>` | `./profile.rb` |

##### `#<Class:0x0000ffff868171e0>#__setobj__` (`/usr/local/lib/ruby/3.4.0/delegate.rb:409`)

|      % | CPU samples | Caller                 | Location                                   |
| -----: | ----------: | ---------------------- | ------------------------------------------ |
| 100.0% |           1 | `Delegator#initialize` | `/usr/local/lib/ruby/3.4.0/delegate.rb:75` |

##### `Delegator#initialize` (`/usr/local/lib/ruby/3.4.0/delegate.rb:75`)

|      % | CPU samples | Caller                                                       | Location                                                                                              |
| -----: | ----------: | ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------- |
| 100.0% |           1 | `ActionDispatch::Session::CookieStore::SessionId#initialize` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/session/cookie_store.rb:56` |

##### `Gem::Version#<=>` (`/usr/local/lib/ruby/3.4.0/rubygems/version.rb:360`)

|      % | CPU samples | Caller         | Location    |
| -----: | ----------: | -------------- | ----------- |
| 100.0% |           1 | `Comparable#<` | `<unknown>` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise.

##### `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb:97`)

|     % | CPU samples | Callee                                                     | Location                                                                                   |
| ----: | ----------: | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 69.8% |       2,027 | `ActionDispatch::Callbacks#call`                           | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/callbacks.rb:28` |
| 61.3% |       1,780 | `AbstractController::Callbacks#process_action`             | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb:265`       |
|  0.8% |          22 | `ActiveSupport::Callbacks::CallbackSequence#invoke_before` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb:559`         |
|  0.1% |           4 | `ActiveSupport::Callbacks::CallbackSequence#invoke_after`  | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb:563`         |
| <0.1% |           1 | `ActiveSupport::Callbacks::CallbackChain#compile`          | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb:615`         |

##### `<main>` (`./stackprof.rb`)

|      % | CPU samples | Callee          | Location    |
| -----: | ----------: | --------------- | ----------- |
| 100.0% |       2,102 | `StackProf.run` | `<unknown>` |

##### `<top (required)>` (`./profile.rb`)

|     % | CPU samples | Callee                  | Location                                                          |
| ----: | ----------: | ----------------------- | ----------------------------------------------------------------- |
| 99.0% |       2,082 | `Rails::Engine#call`    | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/engine.rb:532` |
|  0.8% |          16 | `Rack::BodyProxy#close` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb:28`     |
|  0.1% |           2 | `Time.now`              | `<internal:timev>:264`                                            |
| <0.1% |           1 | `Comparable#<`          | `<unknown>`                                                       |

##### `Kernel#load` (`<unknown>`)

|      % | CPU samples | Callee             | Location       |
| -----: | ----------: | ------------------ | -------------- |
| 100.0% |       2,102 | `<top (required)>` | `./profile.rb` |

##### `StackProf.run` (`<unknown>`)

|      % | CPU samples | Callee            | Location            |
| -----: | ----------: | ----------------- | ------------------- |
| 100.0% |       2,102 | `block in <main>` | `./stackprof.rb:17` |

##### `block in <main>` (`./stackprof.rb:17`)

|      % | CPU samples | Callee        | Location    |
| -----: | ----------: | ------------- | ----------- |
| 100.0% |       2,102 | `Kernel#load` | `<unknown>` |

##### `Rails::Engine#call` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/engine.rb:532`)

|     % | CPU samples | Callee                             | Location                                                                                    |
| ----: | ----------: | ---------------------------------- | ------------------------------------------------------------------------------------------- |
| 99.8% |       2,077 | `ActionDispatch::AssumeSSL#call`   | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/assume_ssl.rb:18` |
|  0.2% |           5 | `Rails::Application#build_request` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/application.rb:639`                      |

##### `ActionDispatch::AssumeSSL#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/assume_ssl.rb:18`)

|      % | CPU samples | Callee                     | Location                                                                             |
| -----: | ----------: | -------------------------- | ------------------------------------------------------------------------------------ |
| 100.0% |       2,077 | `ActionDispatch::SSL#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb:88` |

##### `ActionDispatch::SSL#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb:88`)

|     % | CPU samples | Callee                                        | Location                                                                              |
| ----: | ----------: | --------------------------------------------- | ------------------------------------------------------------------------------------- |
| 99.6% |       2,068 | `Rack::Sendfile#call`                         | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`                          |
|  0.4% |           9 | `Kernel#tap`                                  | `<internal:kernel>:89`                                                                |
|  0.3% |           6 | `ActionDispatch::SSL#flag_cookies_as_secure!` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb:129` |

##### `Rack::Sendfile#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`)

|     % | CPU samples | Callee                        | Location                                                                                |
| ----: | ----------: | ----------------------------- | --------------------------------------------------------------------------------------- |
| 99.9% |       2,066 | `ActionDispatch::Static#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb:26` |

##### `ActionDispatch::Static#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb:26`)

|     % | CPU samples | Callee                                | Location                                                                                  |
| ----: | ----------: | ------------------------------------- | ----------------------------------------------------------------------------------------- |
| 99.1% |       2,048 | `ActionDispatch::Executor#call`       | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/executor.rb:13` |
|  0.9% |          18 | `ActionDispatch::FileHandler#attempt` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb:69`   |

##### `ActionDispatch::Executor#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/executor.rb:13`)

|     % | CPU samples | Callee                                      | Location                                                                                   |
| ----: | ----------: | ------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 99.3% |       2,043 | `Rack::Runtime#call`                        | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`                                 |
|  0.5% |          10 | `ActiveSupport::ExecutionWrapper#complete!` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/execution_wrapper.rb:135` |
|  0.1% |           3 | `ActiveSupport::ExecutionWrapper.run!`      | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/execution_wrapper.rb:66`  |
| <0.1% |           1 | `Class#new`                                 | `<unknown>`                                                                                |

##### `Rack::Runtime#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`)

|      % | CPU samples | Callee                      | Location                                                           |
| -----: | ----------: | --------------------------- | ------------------------------------------------------------------ |
| 100.0% |       2,042 | `Rack::MethodOverride#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19` |
|  <0.1% |           1 | `String#%`                  | `<unknown>`                                                        |

##### `ActionDispatch::RequestId#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb:31`)

|     % | CPU samples | Callee                                      | Location                                                                                    |
| ----: | ----------: | ------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 99.8% |       2,037 | `ActionDispatch::RemoteIp#call`             | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/remote_ip.rb:95`  |
|  0.1% |           2 | `ActionDispatch::RequestId#make_request_id` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb:38` |
| <0.1% |           1 | `ActionDispatch::Request#request_id`        | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/request.rb:336`         |
| <0.1% |           1 | `Kernel#tap`                                | `<internal:kernel>:89`                                                                      |

##### `Rack::MethodOverride#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19`)

|      % | CPU samples | Callee                           | Location                                                                                    |
| -----: | ----------: | -------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |       2,042 | `ActionDispatch::RequestId#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb:31` |

##### `Rails::Rack::Logger#call_app` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:33`)

|     % | CPU samples | Callee                                               | Location                                                                                         |
| ----: | ----------: | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 99.7% |       2,031 | `ActionDispatch::ShowExceptions#call`                | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/show_exceptions.rb:31` |
|  0.2% |           5 | `Rails::Rack::Logger#finish_request_instrumentation` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:81`                            |
| <0.1% |           1 | `ActiveSupport::BroadcastLogger#info`                | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/broadcast_logger.rb:128`        |

##### `ActionDispatch::RemoteIp#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/remote_ip.rb:95`)

|      % | CPU samples | Callee                             | Location                                                                       |
| -----: | ----------: | ---------------------------------- | ------------------------------------------------------------------------------ |
| 100.0% |       2,036 | `Rails::Rack::SilenceRequest#call` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/silence_request.rb:27` |

##### `Rails::Rack::Logger#call` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:20`)

|     % | CPU samples | Callee                                          | Location                                                                                  |
| ----: | ----------: | ----------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 99.8% |       2,032 | `Rails::Rack::Logger#call_app`                  | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:33`                     |
|  0.1% |           2 | `ActiveSupport::BroadcastLogger#method_missing` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/broadcast_logger.rb:222` |

##### `Rails::Rack::SilenceRequest#call` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/silence_request.rb:27`)

|      % | CPU samples | Callee                     | Location                                                              |
| -----: | ----------: | -------------------------- | --------------------------------------------------------------------- |
| 100.0% |       2,036 | `Rails::Rack::Logger#call` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:20` |

##### `ActionDispatch::DebugExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/debug_exceptions.rb:30`)

|     % | CPU samples | Callee                           | Location                                                                                   |
| ----: | ----------: | -------------------------------- | ------------------------------------------------------------------------------------------ |
| 99.9% |       2,029 | `ActionDispatch::Callbacks#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/callbacks.rb:28` |

##### `ActionDispatch::ShowExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/show_exceptions.rb:31`)

|      % | CPU samples | Callee                                 | Location                                                                                          |
| -----: | ----------: | -------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 100.0% |       2,031 | `ActionDispatch::DebugExceptions#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/debug_exceptions.rb:30` |

##### `ActionDispatch::Callbacks#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/callbacks.rb:28`)

|      % | CPU samples | Callee                                   | Location                                                                                  |
| -----: | ----------: | ---------------------------------------- | ----------------------------------------------------------------------------------------- |
| 100.0% |       2,029 | `ActiveSupport::Callbacks#run_callbacks` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb:97`         |
|  99.9% |       2,027 | `ActionDispatch::Cookies#call`           | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb:706` |

##### `ActionDispatch::Cookies#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb:706`)

|     % | CPU samples | Callee                                     | Location                                                                                  |
| ----: | ----------: | ------------------------------------------ | ----------------------------------------------------------------------------------------- |
| 99.3% |       2,013 | `Rack::Session::Abstract::Persisted#call`  | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267`           |
|  0.6% |          12 | `ActionDispatch::Cookies::CookieJar#write` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb:429` |
| <0.1% |           1 | `Rack::Response#finish`                    | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/response.rb:107`                              |
| <0.1% |           1 | `Rack::Response.[]`                        | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/response.rb:24`                               |

##### `Rack::Session::Abstract::Persisted#call` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267`)

|      % | CPU samples | Callee                                       | Location                                                                        |
| -----: | ----------: | -------------------------------------------- | ------------------------------------------------------------------------------- |
| 100.0% |       2,013 | `Rack::Session::Abstract::Persisted#context` | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:271` |

##### `Rack::Session::Abstract::Persisted#context` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:271`)

|     % | CPU samples | Callee                                                   | Location                                                                                                |
| ----: | ----------: | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 97.6% |       1,965 | `ActionDispatch::ContentSecurityPolicy::Middleware#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/content_security_policy.rb:37`      |
|  2.1% |          43 | `ActionDispatch::Session::SessionObject#commit_session`  | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/session/abstract_store.rb:72` |
|  0.1% |           2 | `ActionDispatch::Session::SessionObject#prepare_session` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/session/abstract_store.rb:77` |
| <0.1% |           1 | `Class#new`                                              | `<unknown>`                                                                                             |

##### `Array#each` (`<internal:array>:219`)

|     % | CPU samples | Callee                                                                                     | Location                                                                                    |
| ----: | ----------: | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 95.0% |       1,863 | `ActionDispatch::Journey::Router#recognize`                                                | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb:43`        |
| 83.2% |       1,631 | `#<Class:0x0000ffff8642d340>#_app_views_statuses_index_html_erb__4329535510836486890_3120` | `./app/views/statuses/index.html.erb`                                                       |
|  7.0% |         137 | `Nokogiri::XML::Document#decorate`                                                         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |
|  6.4% |         125 | `Rails::HTML::PermitScrubber#scrub_attributes`                                             | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:112`         |
|  4.0% |          79 | `Rack::ETag#digest_body`                                                                   | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb:61`                                     |

##### `Kernel#public_send` (`<unknown>`)

|     % | CPU samples | Callee                                                                                           | Location                                                                               |
| ----: | ----------: | ------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| 94.9% |       1,628 | `#<Class:0x0000ffff8642d340>#_app_views_statuses_index_html_erb__4329535510836486890_3120`       | `./app/views/statuses/index.html.erb`                                                  |
| 14.8% |         254 | `ActiveSupport::NumberHelper#number_to_delimited`                                                | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper.rb:264` |
|  5.0% |          86 | `#<Class:0x0000ffff8642d340>#_app_views_layouts_application_html_erb___3361423370868596681_3944` | `./app/views/layouts/application.html.erb`                                             |

##### `#<Class:0x0000ffff8642d340>#_app_views_statuses_index_html_erb__4329535510836486890_3120` (`./app/views/statuses/index.html.erb`)

|      % | CPU samples | Callee                                                    | Location                                                                                   |
| -----: | ----------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 100.2% |       1,632 | `Array#each`                                              | `<internal:array>:219`                                                                     |
|  67.9% |       1,105 | `ActionView::Helpers::SanitizeHelper#sanitize`            | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/sanitize_helper.rb:117` |
|  16.8% |         274 | `ActionView::Helpers::NumberHelper#number_with_delimiter` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/number_helper.rb:83`    |
|   5.0% |          82 | `block in define_url_helper`                              | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb:334`   |
|   3.7% |          61 | `ActionView::Helpers::UrlHelper#link_to`                  | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/url_helper.rb:198`      |

##### `(garbage collector)` (`<unknown>`)

|     % | CPU samples | Callee       | Location    |
| ----: | ----------: | ------------ | ----------- |
| 60.2% |         477 | `(sweeping)` | `<unknown>` |
| 39.7% |         315 | `(marking)`  | `<unknown>` |

##### `Integer#upto` (`<unknown>`)

|      % | CPU samples | Callee                        | Location                                                                                    |
| -----: | ----------: | ----------------------------- | ------------------------------------------------------------------------------------------- |
| 110.9% |         602 | `Nokogiri::XML::NodeSet#each` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233` |

##### `Hash#each` (`<unknown>`)

|     % | CPU samples | Callee                                            | Location                                                                                      |
| ----: | ----------: | ------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 86.2% |         206 | `Nokogiri::XML::Document#decorate`                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410`   |
|  4.6% |          11 | `ActionDispatch::Cookies::CookieJar#write`        | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb:429`     |
|  0.4% |           1 | `ActiveSupport::Notifications::Fanout#groups_for` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/fanout.rb:196` |
|  0.4% |           1 | `ActiveSupport::ParameterFilter#call`             | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/parameter_filter.rb:125`     |

##### `Enumerable#map` (`<unknown>`)

|     % | CPU samples | Callee                           | Location                                                                                    |
| ----: | ----------: | -------------------------------- | ------------------------------------------------------------------------------------------- |
| 95.3% |         184 | `Nokogiri::XML::NodeSet#each`    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233` |
| 85.5% |         165 | `Nokogiri::XML::NodeSet#to_html` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:343` |

##### `Nokogiri::XML::Node#children` (`<unknown>`)

|     % | CPU samples | Callee                             | Location                                                                                    |
| ----: | ----------: | ---------------------------------- | ------------------------------------------------------------------------------------------- |
| 74.5% |         120 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |

##### `Nokogiri::Gumbo.fragment` (`<unknown>`)

|     % | CPU samples | Callee                                | Location    |
| ----: | ----------: | ------------------------------------- | ----------- |
| 20.8% |          33 | `Nokogiri::XML::Node#internal_subset` | `<unknown>` |

##### `Kernel#extend` (`<unknown>`)

|     % | CPU samples | Callee                 | Location    |
| ----: | ----------: | ---------------------- | ----------- |
| 93.2% |         123 | `Module#extend_object` | `<unknown>` |
|  0.8% |           1 | `Module#extended`      | `<unknown>` |

##### `Kernel#catch` (`<unknown>`)

|     % | CPU samples | Callee                                                            | Location                                                                           |
| ----: | ----------: | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 93.7% |         119 | `I18n::Base#translate_key`                                        | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:422`                               |
| 51.2% |          65 | `I18n::Backend::Fallbacks#translate`                              | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`              |
|  3.9% |           5 | `ActiveSupport::Callbacks::CallbackChain::DefaultTerminator#call` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb:666` |
|  1.6% |           2 | `I18n::Backend::Fallbacks#resolve_entry`                          | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:75`              |

##### `Nokogiri::HTML4::Document.new` (`<unknown>`)

|     % | CPU samples | Callee                                 | Location                                                          |
| ----: | ----------: | -------------------------------------- | ----------------------------------------------------------------- |
| 36.7% |          33 | `Loofah::DocumentDecorator#initialize` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:126` |

##### `#<Class:0x0000ffff8642d340>#_app_views_layouts_application_html_erb___3361423370868596681_3944` (`./app/views/layouts/application.html.erb`)

|     % | CPU samples | Callee                                                    | Location                                                                                     |
| ----: | ----------: | --------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| 59.3% |          51 | `ActionView::Helpers::CsrfHelper#csrf_meta_tags`          | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/csrf_helper.rb:22`        |
| 31.4% |          27 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/asset_tag_helper.rb:207`  |
|  3.5% |           3 | `ActionView::OutputBuffer#<<`                             | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/buffers.rb:42`                    |
|  2.3% |           2 | `ActionView::TemplateRenderer#render_with_layout`         | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb:71` |
|  1.2% |           1 | `ActionView::Helpers::CaptureHelper#content_for`          | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/capture_helper.rb:172`    |

##### `Class#new` (`<unknown>`)

|     % | CPU samples | Callee                                                              | Location                                                                                                |
| ----: | ----------: | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 16.2% |          12 | `ActionDispatch::Cookies::EncryptedKeyRotatingCookieJar#initialize` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb:653`               |
|  8.1% |           6 | `ActiveSupport::NumberHelper::NumberConverter#initialize`           | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb:124` |
|  6.8% |           5 | `Nokogiri::XML::Node::SaveOptions#initialize`                       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node/save_options.rb:47`     |
|  6.8% |           5 | `OpenSSL::HMAC#initialize`                                          | `<unknown>`                                                                                             |
|  5.4% |           4 | `ActiveSupport::Messages::Rotator#initialize`                       | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/messages/rotator.rb:6`                 |

##### `Nokogiri::XML::Node#attribute_nodes` (`<unknown>`)

|     % | CPU samples | Callee                             | Location                                                                                    |
| ----: | ----------: | ---------------------------------- | ------------------------------------------------------------------------------------------- |
| 84.3% |          43 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |

##### `Nokogiri::XML::DocumentFragment.native_new` (`<unknown>`)

|     % | CPU samples | Callee                             | Location                                                                                    |
| ----: | ----------: | ---------------------------------- | ------------------------------------------------------------------------------------------- |
| 87.8% |          36 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |

##### `Hash#each_pair` (`<unknown>`)

|     % | CPU samples | Callee                                                   | Location                                                                              |
| ----: | ----------: | -------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| 86.5% |          32 | `ActionView::Helpers::TagHelper::TagBuilder#tag_options` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/tag_helper.rb:235` |

##### `Hash#fetch` (`<unknown>`)

|     % | CPU samples | Callee                                                       | Location                                                                                                  |
| ----: | ----------: | ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| 54.1% |          20 | `ActionController::RequestForgeryProtection#real_csrf_token` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/request_forgery_protection.rb:575` |
| 51.4% |          19 | `ActionDispatch::Request::Session::Options#id`               | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/request/session.rb:65`                     |
| 51.4% |          19 | `ActionDispatch::Session::CookieStore#unpacked_cookie_data`  | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/session/cookie_store.rb:93`     |
| 16.2% |           6 | `ActionDispatch::Request#GET`                                | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/request.rb:400`                       |
| 13.5% |           5 | `ActionDispatch::Request#POST`                               | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/request.rb:413`                       |

##### `Array#map` (`<internal:array>:237`)

|     % | CPU samples | Callee                                                       | Location                                                                                    |
| ----: | ----------: | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 73.9% |          17 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag`    | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/asset_tag_helper.rb:207` |
| 17.4% |           4 | `Rack::Utils.set_cookie_header`                              | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/utils.rb:376`                                   |
|  4.3% |           1 | `ActionView::FileSystemResolver#unbound_templates_from_path` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template/resolver.rb:163`        |

##### `Kernel#tap` (`<internal:kernel>:89`)

|     % | CPU samples | Callee                                                       | Location                                                                                    |
| ----: | ----------: | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 43.8% |           7 | `ActionDispatch::SSL#call`                                   | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb:88`        |
| 18.8% |           3 | `ActiveSupport::ExecutionWrapper.run!`                       | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/execution_wrapper.rb:66`   |
|  6.3% |           1 | `ActionDispatch::Cookies::AbstractCookieJar#cookie_metadata` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb:548`   |
|  6.3% |           1 | `ActionDispatch::RequestId#call`                             | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb:31` |

##### `block (2 levels) in replace_require` (`/usr/local/lib/ruby/3.4.0/bundled_gems.rb:73`)

|      % | CPU samples | Callee           | Location    |
| -----: | ----------: | ---------------- | ----------- |
| 311.1% |          28 | `Kernel.require` | `<unknown>` |

##### `MonitorMixin#mon_synchronize` (`/usr/local/lib/ruby/3.4.0/monitor.rb:200`)

|      % | CPU samples | Callee                | Location    |
| -----: | ----------: | --------------------- | ----------- |
| 100.0% |           5 | `Monitor#synchronize` | `<unknown>` |

##### `OpenSSL::HMAC.digest` (`/usr/local/lib/ruby/3.4.0/openssl/hmac.rb:35`)

|      % | CPU samples | Callee      | Location    |
| -----: | ----------: | ----------- | ----------- |
| 100.0% |           5 | `Class#new` | `<unknown>` |

##### `OpenSSL::Cipher#random_iv` (`/usr/local/lib/ruby/3.4.0/openssl/cipher.rb:55`)

|     % | CPU samples | Callee                         | Location    |
| ----: | ----------: | ------------------------------ | ----------- |
| 50.0% |           2 | `OpenSSL::Random.random_bytes` | `<unknown>` |
| 25.0% |           1 | `OpenSSL::Cipher#iv=`          | `<unknown>` |

##### `block (3 levels) in <class:Digest>` (`/usr/local/lib/ruby/3.4.0/openssl/digest.rb:31`)

|     % | CPU samples | Callee                       | Location    |
| ----: | ----------: | ---------------------------- | ----------- |
| 50.0% |           2 | `OpenSSL::Digest#initialize` | `<unknown>` |

##### `Array#select` (`<internal:array>:262`)

|     % | CPU samples | Callee                                                      | Location                                                                             |
| ----: | ----------: | ----------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| 33.3% |           1 | `ActionView::FileSystemResolver#filter_and_sort_by_details` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template/resolver.rb:180` |

##### `OpenSSL::PKCS5.pbkdf2_hmac` (`/usr/local/lib/ruby/3.4.0/openssl/pkcs5.rb:13`)

|      % | CPU samples | Callee                     | Location    |
| -----: | ----------: | -------------------------- | ----------- |
| 100.0% |           2 | `OpenSSL::KDF.pbkdf2_hmac` | `<unknown>` |

##### `Random::Formatter#random_bytes` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb:72`)

|      % | CPU samples | Callee                            | Location                                                           |
| -----: | ----------: | --------------------------------- | ------------------------------------------------------------------ |
| 100.0% |           2 | `SecureRandom.gen_random_urandom` | `/usr/local/bundle/gems/securerandom-0.4.1/lib/securerandom.rb:70` |

##### `Random::Formatter#uuid` (`/usr/local/lib/ruby/3.4.0/random/formatter.rb:170`)

|     % | CPU samples | Callee                           | Location                                           |
| ----: | ----------: | -------------------------------- | -------------------------------------------------- |
| 50.0% |           1 | `Random::Formatter#random_bytes` | `/usr/local/lib/ruby/3.4.0/random/formatter.rb:72` |
| 50.0% |           1 | `String#unpack`                  | `<internal:pack>:23`                               |

##### `Delegator#initialize` (`/usr/local/lib/ruby/3.4.0/delegate.rb:75`)

|      % | CPU samples | Callee                                   | Location                                    |
| -----: | ----------: | ---------------------------------------- | ------------------------------------------- |
| 100.0% |           1 | `#<Class:0x0000ffff868171e0>#__setobj__` | `/usr/local/lib/ruby/3.4.0/delegate.rb:409` |
