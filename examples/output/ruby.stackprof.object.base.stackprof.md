# Allocated object profile

Recorded 549,426 allocated objects.

| Category         |     % | Allocated objects |
| ---------------- | ----: | ----------------: |
| Native           | 56.1% |           308,462 |
| Third-party      | 40.7% |           223,616 |
| Ours             |  3.0% |            16,557 |
| Standard library |  0.1% |               791 |

Paths starting with `./` or `../` are relative to `/src/app/`.

The cost of recursive calls may be overcounted.

## Hottest functions

### Self allocated objects

Functions with the most allocated objects recorded within the function body, excluding callees.

|    % | Allocated objects | Function                                                                                    | Location                                                                                    |
| ---: | ----------------: | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 7.3% |            40,003 | `Module#extend_object`                                                                      | `<unknown>`                                                                                 |
| 3.6% |            20,054 | `String#split`                                                                              | `<unknown>`                                                                                 |
| 3.6% |            20,001 | `Nokogiri::XML::NodeSet#each`                                                               | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233` |
| 3.4% |            18,646 | `Kernel#dup`                                                                                | `<unknown>`                                                                                 |
| 3.3% |            18,000 | `Nokogiri::XML::Node#node_name`                                                             | `<unknown>`                                                                                 |
| 3.0% |            16,375 | `#<Class:0x0000ffff8d4ed490>#_app_views_statuses_index_html_erb___4529896367266747488_3120` | `./app/views/statuses/index.html.erb`                                                       |
| 2.8% |            15,232 | `String#gsub`                                                                               | `<unknown>`                                                                                 |
| 2.6% |            14,434 | `String.new`                                                                                | `<unknown>`                                                                                 |
| 2.6% |            14,232 | `Hash#merge`                                                                                | `<unknown>`                                                                                 |
| 2.2% |            12,036 | `I18n::Backend::Fallbacks#translate`                                                        | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`                       |
| 2.2% |            12,012 | `Nokogiri::XML::Document#decorate`                                                          | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |
| 2.2% |            12,000 | `Enumerable#detect`                                                                         | `<unknown>`                                                                                 |
| 2.2% |            12,000 | `Nokogiri::XML::Node#children`                                                              | `<unknown>`                                                                                 |
| 2.2% |            11,971 | `String#encode`                                                                             | `<unknown>`                                                                                 |
| 2.2% |            11,911 | `Class#new`                                                                                 | `<unknown>`                                                                                 |
| 1.8% |            10,000 | `Nokogiri::XML::Node#attribute_nodes`                                                       | `<unknown>`                                                                                 |
| 1.5% |             8,394 | `Array#join`                                                                                | `<unknown>`                                                                                 |
| 1.5% |             8,080 | `Hash#transform_keys`                                                                       | `<unknown>`                                                                                 |
| 1.5% |             8,042 | `Nokogiri::HTML5::Node#write_to`                                                            | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:39`    |
| 1.5% |             8,013 | `Enumerable#inject`                                                                         | `<unknown>`                                                                                 |

#### Categories

Categories accounting for at least 1.0% of self allocated objects.

##### Native

|    % | Allocated objects | Function                              | Location    |
| ---: | ----------------: | ------------------------------------- | ----------- |
| 7.3% |            40,003 | `Module#extend_object`                | `<unknown>` |
| 3.6% |            20,054 | `String#split`                        | `<unknown>` |
| 3.4% |            18,646 | `Kernel#dup`                          | `<unknown>` |
| 3.3% |            18,000 | `Nokogiri::XML::Node#node_name`       | `<unknown>` |
| 2.8% |            15,232 | `String#gsub`                         | `<unknown>` |
| 2.6% |            14,434 | `String.new`                          | `<unknown>` |
| 2.6% |            14,232 | `Hash#merge`                          | `<unknown>` |
| 2.2% |            12,000 | `Enumerable#detect`                   | `<unknown>` |
| 2.2% |            12,000 | `Nokogiri::XML::Node#children`        | `<unknown>` |
| 2.2% |            11,971 | `String#encode`                       | `<unknown>` |
| 2.2% |            11,911 | `Class#new`                           | `<unknown>` |
| 1.8% |            10,000 | `Nokogiri::XML::Node#attribute_nodes` | `<unknown>` |
| 1.5% |             8,394 | `Array#join`                          | `<unknown>` |
| 1.5% |             8,080 | `Hash#transform_keys`                 | `<unknown>` |
| 1.5% |             8,013 | `Enumerable#inject`                   | `<unknown>` |
| 1.5% |             8,003 | `Nokogiri::HTML4::Document.new`       | `<unknown>` |
| 1.3% |             6,933 | `String#gsub!`                        | `<unknown>` |
| 1.1% |             6,120 | `Enumerable#map`                      | `<unknown>` |
| 1.1% |             6,001 | `Nokogiri::Gumbo.fragment`            | `<unknown>` |
| 1.1% |             6,000 | `Nokogiri::XML::Node#content`         | `<unknown>` |

##### Third-party

|    % | Allocated objects | Function                                                           | Location                                                                                                            |
| ---: | ----------------: | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| 3.6% |            20,001 | `Nokogiri::XML::NodeSet#each`                                      | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233`                         |
| 2.2% |            12,036 | `I18n::Backend::Fallbacks#translate`                               | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`                                               |
| 2.2% |            12,012 | `Nokogiri::XML::Document#decorate`                                 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410`                         |
| 1.5% |             8,042 | `Nokogiri::HTML5::Node#write_to`                                   | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:39`                            |
| 1.5% |             8,004 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb:155`             |
| 1.5% |             8,002 | `Loofah::Scrubber#traverse_conditionally_bottom_up`                | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb:131`                                                   |
| 1.1% |             6,008 | `Nokogiri::HTML5::DocumentFragment#initialize`                     | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:146`              |
| 1.1% |             6,007 | `Loofah::ScrubBehavior::Node#scrub!`                               | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:32`                                                    |
| 1.1% |             6,003 | `Rails::HTML::PermitScrubber#scrub_attributes`                     | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:112`                                 |
| 1.1% |             6,002 | `Nokogiri::XML::NodeSet#to_html`                                   | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:343`                         |
| 1.1% |             6,000 | `Loofah::ScrubBehavior::NodeSet#scrub!`                            | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:52`                                                    |
| 1.1% |             6,000 | `Nokogiri::XML::Document#decorators`                               | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:369`                         |
| 1.1% |             6,000 | `Rails::HTML::Sanitizer#properly_encode`                           | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:32`                                  |
| 0.7% |             4,038 | `Nokogiri::XML::Node#serialize`                                    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1417`                            |
| 0.7% |             4,037 | `Rails::HTML::Concern::Scrubber::SafeList#scrub`                   | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:160`                                 |
| 0.7% |             4,021 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`    | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_to_delimited_converter.rb:17` |
| 0.7% |             4,011 | `I18n::Backend::Base#translate`                                    | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb:28`                                                    |
| 0.7% |             4,005 | `I18n::Base#normalize_keys`                                        | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:393`                                                                |
| 0.7% |             4,003 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!`           | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:299`                                                |
| 0.7% |             4,002 | `ActionView::Helpers::NumberHelper#number_with_delimiter`          | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/number_helper.rb:83`                             |

##### Ours

|     % | Allocated objects | Function                                                                                         | Location                                     |
| ----: | ----------------: | ------------------------------------------------------------------------------------------------ | -------------------------------------------- |
|  3.0% |            16,375 | `#<Class:0x0000ffff8d4ed490>#_app_views_statuses_index_html_erb___4529896367266747488_3120`      | `./app/views/statuses/index.html.erb`        |
| <0.1% |               148 | `#<Class:0x0000ffff8d4ed490>#_app_views_layouts_application_html_erb___1574949346137225440_3944` | `./app/views/layouts/application.html.erb`   |
| <0.1% |                22 | `StatusesController#index`                                                                       | `./app/controllers/statuses_controller.rb:4` |
| <0.1% |                11 | `<top (required)>`                                                                               | `./profile.rb`                               |
| <0.1% |                 1 | `block in <main>`                                                                                | `./stackprof.rb:17`                          |

#### Lines

Lines with the largest contribution to each function's self allocated objects.

##### `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233`)

|    % | Allocated objects | Location                                                                                    |
| ---: | ----------------: | ------------------------------------------------------------------------------------------- |
| 0.1% |                29 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:234` |
| 0.1% |                29 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:237` |
| 0.1% |                23 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:236` |

##### `#<Class:0x0000ffff8d4ed490>#_app_views_statuses_index_html_erb___4529896367266747488_3120` (`./app/views/statuses/index.html.erb`)

|    % | Allocated objects | Location                                 |
| ---: | ----------------: | ---------------------------------------- |
| 0.9% |               147 | `./app/views/statuses/index.html.erb:25` |
| 0.4% |                59 | `./app/views/statuses/index.html.erb:14` |
| 0.2% |                33 | `./app/views/statuses/index.html.erb:9`  |
| 0.1% |                23 | `./app/views/statuses/index.html.erb:2`  |
| 0.1% |                21 | `./app/views/statuses/index.html.erb:1`  |

##### `I18n::Backend::Fallbacks#translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`)

|     % | Allocated objects | Location                                                              |
| ----: | ----------------: | --------------------------------------------------------------------- |
|  0.5% |                58 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:60` |
|  0.2% |                30 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:54` |
|  0.2% |                29 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:61` |
| <0.1% |                 2 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:52` |
| <0.1% |                 2 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:58` |

##### `Nokogiri::XML::Document#decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410`)

|     % | Allocated objects | Location                                                                                    |
| ----: | ----------------: | ------------------------------------------------------------------------------------------- |
|  0.1% |                15 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:414` |
| <0.1% |                 6 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:416` |

##### `Nokogiri::HTML5::Node#write_to` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:39`)

|     % | Allocated objects | Location                                                                                 |
| ----: | ----------------: | ---------------------------------------------------------------------------------------- |
|  0.8% |                61 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:66` |
|  0.4% |                31 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:40` |
|  0.4% |                29 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:54` |
|  0.4% |                29 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:64` |
| <0.1% |                 2 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:53` |

##### `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb:155`)

|     % | Allocated objects | Location                                                                                                |
| ----: | ----------------: | ------------------------------------------------------------------------------------------------------- |
|  0.3% |                25 | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb:157` |
| <0.1% |                 1 | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb:156` |

##### `Loofah::Scrubber#traverse_conditionally_bottom_up` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb:131`)

|     % | Allocated objects | Location                                                          |
| ----: | ----------------: | ----------------------------------------------------------------- |
|  0.6% |                48 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb:132` |
| <0.1% |                 1 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb:133` |
| <0.1% |                 1 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb:136` |

##### `Nokogiri::HTML5::DocumentFragment#initialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:146`)

|     % | Allocated objects | Location                                                                                               |
| ----: | ----------------: | ------------------------------------------------------------------------------------------------------ |
|  0.5% |                31 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:169` |
|  0.5% |                29 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:157` |
|  0.5% |                29 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:167` |
| <0.1% |                 2 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:160` |
| <0.1% |                 1 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:164` |

##### `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:32`)

|     % | Allocated objects | Location                                                         |
| ----: | ----------------: | ---------------------------------------------------------------- |
|  0.7% |                45 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:43` |
| <0.1% |                 2 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:38` |
| <0.1% |                 2 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:40` |
| <0.1% |                 2 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:42` |
| <0.1% |                 1 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:45` |

##### `Rails::HTML::PermitScrubber#scrub_attributes` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:112`)

|     % | Allocated objects | Location                                                                            |
| ----: | ----------------: | ----------------------------------------------------------------------------------- |
|  0.2% |                15 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:115` |
|  0.2% |                14 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:114` |
|  0.2% |                14 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:116` |
| <0.1% |                 1 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:118` |
| <0.1% |                 1 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:122` |

##### `Nokogiri::XML::NodeSet#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:343`)

|     % | Allocated objects | Location                                                                                    |
| ----: | ----------------: | ------------------------------------------------------------------------------------------- |
|  1.0% |                59 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:354` |
|  0.5% |                29 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:349` |
| <0.1% |                 1 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:344` |

##### `Loofah::ScrubBehavior::NodeSet#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:52`)

|    % | Allocated objects | Location                                                         |
| ---: | ----------------: | ---------------------------------------------------------------- |
| 0.8% |                49 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:53` |

##### `Nokogiri::XML::Document#decorators` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:369`)

|    % | Allocated objects | Location                                                                                    |
| ---: | ----------------: | ------------------------------------------------------------------------------------------- |
| 0.5% |                29 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:371` |
| 0.3% |                15 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:370` |

##### `Rails::HTML::Sanitizer#properly_encode` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:32`)

|    % | Allocated objects | Location                                                                           |
| ---: | ----------------: | ---------------------------------------------------------------------------------- |
| 1.4% |                87 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:33` |

##### `Nokogiri::XML::Node#serialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1417`)

|     % | Allocated objects | Location                                                                                 |
| ----: | ----------------: | ---------------------------------------------------------------------------------------- |
|  1.5% |                59 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1433` |
|  0.8% |                33 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1431` |
| <0.1% |                 2 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1429` |
| <0.1% |                 1 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1419` |
| <0.1% |                 1 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1434` |

##### `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:160`)

|     % | Allocated objects | Location                                                                            |
| ----: | ----------------: | ----------------------------------------------------------------------------------- |
|  1.4% |                58 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:168` |
|  0.8% |                31 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:165` |
|  0.1% |                 3 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:167` |
| <0.1% |                 2 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:164` |
| <0.1% |                 1 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:166` |

##### `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_to_delimited_converter.rb:17`)

|     % | Allocated objects | Location                                                                                                            |
| ----: | ----------------: | ------------------------------------------------------------------------------------------------------------------- |
|  0.7% |                29 | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_to_delimited_converter.rb:37` |
|  0.5% |                20 | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_to_delimited_converter.rb:21` |
| <0.1% |                 1 | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_to_delimited_converter.rb:19` |

##### `I18n::Backend::Base#translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb:28`)

|     % | Allocated objects | Location                                                         |
| ----: | ----------------: | ---------------------------------------------------------------- |
|  0.8% |                32 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb:58` |
| <0.1% |                 2 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb:29` |
| <0.1% |                 2 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb:33` |
| <0.1% |                 2 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb:38` |
| <0.1% |                 1 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb:49` |

##### `I18n::Base#normalize_keys` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:393`)

|     % | Allocated objects | Location                                             |
| ----: | ----------------: | ---------------------------------------------------- |
|  0.7% |                29 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:396` |
|  0.1% |                 3 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:394` |
| <0.1% |                 2 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:397` |

##### `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:299`)

|     % | Allocated objects | Location                                                             |
| ----: | ----------------: | -------------------------------------------------------------------- |
|  0.4% |                15 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:303` |
|  0.3% |                14 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:314` |
| <0.1% |                 1 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:300` |
| <0.1% |                 1 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:305` |

##### `ActionView::Helpers::NumberHelper#number_with_delimiter` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/number_helper.rb:83`)

|     % | Allocated objects | Location                                                                                |
| ----: | ----------------: | --------------------------------------------------------------------------------------- |
|  0.7% |                29 | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/number_helper.rb:83` |
| <0.1% |                 2 | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/number_helper.rb:84` |

##### `#<Class:0x0000ffff8d4ed490>#_app_views_layouts_application_html_erb___1574949346137225440_3944` (`./app/views/layouts/application.html.erb`)

|     % | Allocated objects | Location                                      |
| ----: | ----------------: | --------------------------------------------- |
| 28.4% |                42 | `./app/views/layouts/application.html.erb:22` |
| 14.9% |                22 | `./app/views/layouts/application.html.erb:4`  |
| 14.9% |                22 | `./app/views/layouts/application.html.erb:10` |
| 13.5% |                20 | `./app/views/layouts/application.html.erb:1`  |
| 13.5% |                20 | `./app/views/layouts/application.html.erb:12` |

##### `StatusesController#index` (`./app/controllers/statuses_controller.rb:4`)

|      % | Allocated objects | Location                                     |
| -----: | ----------------: | -------------------------------------------- |
| 100.0% |                22 | `./app/controllers/statuses_controller.rb:5` |

##### `<top (required)>` (`./profile.rb`)

|     % | Allocated objects | Location          |
| ----: | ----------------: | ----------------- |
| 27.3% |                 3 | `./profile.rb:9`  |
| 27.3% |                 3 | `./profile.rb:13` |
| 18.2% |                 2 | `./profile.rb:10` |
| 18.2% |                 2 | `./profile.rb:14` |
|  9.1% |                 1 | `./profile.rb:15` |

##### `block in <main>` (`./stackprof.rb:17`)

|      % | Allocated objects | Location            |
| -----: | ----------------: | ------------------- |
| 100.0% |                 1 | `./stackprof.rb:17` |

### Total allocated objects

Functions with the most allocated objects recorded within the function and its callees.

|      % | Allocated objects | Function                                 | Location                                                                                         |
| -----: | ----------------: | ---------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |           549,426 | `<main>`                                 | `./stackprof.rb`                                                                                 |
| 100.0% |           549,426 | `ActiveSupport::Callbacks#run_callbacks` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb:97`                |
| 100.0% |           549,426 | `StackProf.run`                          | `<unknown>`                                                                                      |
| 100.0% |           549,426 | `block in <main>`                        | `./stackprof.rb:17`                                                                              |
| 100.0% |           549,425 | `Kernel#load`                            | `<unknown>`                                                                                      |
| 100.0% |           549,406 | `<top (required)>`                       | `./profile.rb`                                                                                   |
|  99.8% |           548,489 | `Rails::Engine#call`                     | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/engine.rb:532`                                |
|  99.8% |           548,168 | `ActionDispatch::AssumeSSL#call`         | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/assume_ssl.rb:18`      |
|  99.8% |           548,167 | `ActionDispatch::SSL#call`               | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb:88`             |
|  99.8% |           548,065 | `Rack::Sendfile#call`                    | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`                                     |
|  99.8% |           548,062 | `ActionDispatch::Static#call`            | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb:26`          |
|  99.6% |           547,371 | `ActionDispatch::Executor#call`          | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/executor.rb:13`        |
|  99.5% |           546,501 | `Rack::Runtime#call`                     | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`                                       |
|  99.5% |           546,472 | `Rack::MethodOverride#call`              | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19`                               |
|  99.5% |           546,468 | `ActionDispatch::RequestId#call`         | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb:31`      |
|  99.4% |           546,252 | `ActionDispatch::RemoteIp#call`          | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/remote_ip.rb:95`       |
|  99.4% |           546,184 | `Rails::Rack::SilenceRequest#call`       | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/silence_request.rb:27`                   |
|  99.4% |           546,183 | `Rails::Rack::Logger#call`               | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:20`                            |
|  99.4% |           546,150 | `Rails::Rack::Logger#call_app`           | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:33`                            |
|  99.3% |           545,729 | `ActionDispatch::ShowExceptions#call`    | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/show_exceptions.rb:31` |

#### Categories

Categories accounting for at least 1.0% of self allocated objects.

##### Native

|      % | Allocated objects | Function                              | Location    |
| -----: | ----------------: | ------------------------------------- | ----------- |
| 100.0% |           549,426 | `StackProf.run`                       | `<unknown>` |
| 100.0% |           549,425 | `Kernel#load`                         | `<unknown>` |
|  97.2% |           534,199 | `Kernel#public_send`                  | `<unknown>` |
|  37.5% |           205,926 | `Integer#upto`                        | `<unknown>` |
|  11.8% |            64,660 | `Kernel#catch`                        | `<unknown>` |
|  10.6% |            58,187 | `Enumerable#map`                      | `<unknown>` |
|   9.7% |            53,166 | `Hash#each`                           | `<unknown>` |
|   7.3% |            40,006 | `Nokogiri::XML::Node#children`        | `<unknown>` |
|   7.3% |            40,003 | `Kernel#extend`                       | `<unknown>` |
|   7.3% |            40,003 | `Module#extend_object`                | `<unknown>` |
|   4.0% |            22,002 | `Nokogiri::XML::Node#attribute_nodes` | `<unknown>` |
|   3.6% |            20,054 | `String#split`                        | `<unknown>` |
|   3.6% |            20,010 | `Nokogiri::HTML4::Document.new`       | `<unknown>` |
|   3.6% |            19,825 | `Class#new`                           | `<unknown>` |
|   3.4% |            18,734 | `String.new`                          | `<unknown>` |
|   3.4% |            18,647 | `Kernel#dup`                          | `<unknown>` |
|   3.3% |            18,000 | `Nokogiri::XML::Node#node_name`       | `<unknown>` |
|   2.9% |            16,077 | `String#gsub`                         | `<unknown>` |
|   2.6% |            14,232 | `Hash#merge`                          | `<unknown>` |
|   2.5% |            14,003 | `Nokogiri::Gumbo.fragment`            | `<unknown>` |

##### Third-party

|      % | Allocated objects | Function                                     | Location                                                                                          |
| -----: | ----------------: | -------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 100.0% |           549,426 | `ActiveSupport::Callbacks#run_callbacks`     | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb:97`                 |
|  99.8% |           548,489 | `Rails::Engine#call`                         | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/engine.rb:532`                                 |
|  99.8% |           548,168 | `ActionDispatch::AssumeSSL#call`             | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/assume_ssl.rb:18`       |
|  99.8% |           548,167 | `ActionDispatch::SSL#call`                   | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb:88`              |
|  99.8% |           548,065 | `Rack::Sendfile#call`                        | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`                                      |
|  99.8% |           548,062 | `ActionDispatch::Static#call`                | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb:26`           |
|  99.6% |           547,371 | `ActionDispatch::Executor#call`              | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/executor.rb:13`         |
|  99.5% |           546,501 | `Rack::Runtime#call`                         | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`                                        |
|  99.5% |           546,472 | `Rack::MethodOverride#call`                  | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19`                                |
|  99.5% |           546,468 | `ActionDispatch::RequestId#call`             | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb:31`       |
|  99.4% |           546,252 | `ActionDispatch::RemoteIp#call`              | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/remote_ip.rb:95`        |
|  99.4% |           546,184 | `Rails::Rack::SilenceRequest#call`           | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/silence_request.rb:27`                    |
|  99.4% |           546,183 | `Rails::Rack::Logger#call`                   | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:20`                             |
|  99.4% |           546,150 | `Rails::Rack::Logger#call_app`               | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:33`                             |
|  99.3% |           545,729 | `ActionDispatch::ShowExceptions#call`        | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/show_exceptions.rb:31`  |
|  99.3% |           545,728 | `ActionDispatch::DebugExceptions#call`       | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/debug_exceptions.rb:30` |
|  99.3% |           545,726 | `ActionDispatch::Callbacks#call`             | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/callbacks.rb:28`        |
|  99.3% |           545,719 | `ActionDispatch::Cookies#call`               | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb:706`         |
|  99.1% |           544,579 | `Rack::Session::Abstract::Persisted#call`    | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267`                   |
|  99.1% |           544,578 | `Rack::Session::Abstract::Persisted#context` | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:271`                   |

##### Ours

|      % | Allocated objects | Function                                                                                         | Location                                     |
| -----: | ----------------: | ------------------------------------------------------------------------------------------------ | -------------------------------------------- |
| 100.0% |           549,426 | `<main>`                                                                                         | `./stackprof.rb`                             |
| 100.0% |           549,426 | `block in <main>`                                                                                | `./stackprof.rb:17`                          |
| 100.0% |           549,406 | `<top (required)>`                                                                               | `./profile.rb`                               |
|  96.7% |           531,114 | `#<Class:0x0000ffff8d4ed490>#_app_views_statuses_index_html_erb___4529896367266747488_3120`      | `./app/views/statuses/index.html.erb`        |
|   0.6% |             3,082 | `#<Class:0x0000ffff8d4ed490>#_app_views_layouts_application_html_erb___1574949346137225440_3944` | `./app/views/layouts/application.html.erb`   |
|  <0.1% |                23 | `StatusesController#index`                                                                       | `./app/controllers/statuses_controller.rb:4` |

#### Callers

Callers with the largest contribution to each function's total allocated objects. Inlining can make caller attribution imprecise.

##### `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb:97`)

|     % | Allocated objects | Caller                                         | Location                                                                                   |
| ----: | ----------------: | ---------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 99.3% |           545,724 | `ActionDispatch::Callbacks#call`               | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/callbacks.rb:28` |
| 98.4% |           540,823 | `AbstractController::Callbacks#process_action` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb:265`       |
|  0.1% |               645 | `ActiveSupport::ExecutionWrapper#complete`     | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/execution_wrapper.rb:141` |
| <0.1% |               119 | `ActiveSupport::ExecutionWrapper#run`          | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/execution_wrapper.rb:127` |

##### `StackProf.run` (`<unknown>`)

|      % | Allocated objects | Caller   | Location         |
| -----: | ----------------: | -------- | ---------------- |
| 100.0% |           549,426 | `<main>` | `./stackprof.rb` |

##### `block in <main>` (`./stackprof.rb:17`)

|      % | Allocated objects | Caller          | Location    |
| -----: | ----------------: | --------------- | ----------- |
| 100.0% |           549,426 | `StackProf.run` | `<unknown>` |

##### `Kernel#load` (`<unknown>`)

|      % | Allocated objects | Caller            | Location            |
| -----: | ----------------: | ----------------- | ------------------- |
| 100.0% |           549,425 | `block in <main>` | `./stackprof.rb:17` |

##### `<top (required)>` (`./profile.rb`)

|      % | Allocated objects | Caller        | Location    |
| -----: | ----------------: | ------------- | ----------- |
| 100.0% |           549,406 | `Kernel#load` | `<unknown>` |

##### `Rails::Engine#call` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/engine.rb:532`)

|      % | Allocated objects | Caller             | Location       |
| -----: | ----------------: | ------------------ | -------------- |
| 100.0% |           548,489 | `<top (required)>` | `./profile.rb` |

##### `ActionDispatch::AssumeSSL#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/assume_ssl.rb:18`)

|      % | Allocated objects | Caller               | Location                                                          |
| -----: | ----------------: | -------------------- | ----------------------------------------------------------------- |
| 100.0% |           548,168 | `Rails::Engine#call` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/engine.rb:532` |

##### `ActionDispatch::SSL#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb:88`)

|      % | Allocated objects | Caller                           | Location                                                                                    |
| -----: | ----------------: | -------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |           548,167 | `ActionDispatch::AssumeSSL#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/assume_ssl.rb:18` |
|  <0.1% |                55 | `Kernel#tap`                     | `<internal:kernel>:89`                                                                      |

##### `Rack::Sendfile#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`)

|      % | Allocated objects | Caller                     | Location                                                                             |
| -----: | ----------------: | -------------------------- | ------------------------------------------------------------------------------------ |
| 100.0% |           548,065 | `ActionDispatch::SSL#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb:88` |

##### `ActionDispatch::Static#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb:26`)

|      % | Allocated objects | Caller                | Location                                                     |
| -----: | ----------------: | --------------------- | ------------------------------------------------------------ |
| 100.0% |           548,062 | `Rack::Sendfile#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130` |

##### `ActionDispatch::Executor#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/executor.rb:13`)

|     % | Allocated objects | Caller                        | Location                                                                                |
| ----: | ----------------: | ----------------------------- | --------------------------------------------------------------------------------------- |
| 99.9% |           546,723 | `ActionDispatch::Static#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb:26` |
|  0.1% |               648 | `Rack::BodyProxy#close`       | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb:28`                           |

##### `Rack::Runtime#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`)

|      % | Allocated objects | Caller                          | Location                                                                                  |
| -----: | ----------------: | ------------------------------- | ----------------------------------------------------------------------------------------- |
| 100.0% |           546,501 | `ActionDispatch::Executor#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/executor.rb:13` |

##### `Rack::MethodOverride#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19`)

|      % | Allocated objects | Caller               | Location                                                   |
| -----: | ----------------: | -------------------- | ---------------------------------------------------------- |
| 100.0% |           546,472 | `Rack::Runtime#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22` |

##### `ActionDispatch::RequestId#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb:31`)

|      % | Allocated objects | Caller                      | Location                                                           |
| -----: | ----------------: | --------------------------- | ------------------------------------------------------------------ |
| 100.0% |           546,468 | `Rack::MethodOverride#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19` |
|  <0.1% |                 1 | `Kernel#tap`                | `<internal:kernel>:89`                                             |

##### `ActionDispatch::RemoteIp#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/remote_ip.rb:95`)

|      % | Allocated objects | Caller                           | Location                                                                                    |
| -----: | ----------------: | -------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |           546,252 | `ActionDispatch::RequestId#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb:31` |

##### `Rails::Rack::SilenceRequest#call` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/silence_request.rb:27`)

|      % | Allocated objects | Caller                          | Location                                                                                   |
| -----: | ----------------: | ------------------------------- | ------------------------------------------------------------------------------------------ |
| 100.0% |           546,184 | `ActionDispatch::RemoteIp#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/remote_ip.rb:95` |

##### `Rails::Rack::Logger#call` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:20`)

|      % | Allocated objects | Caller                             | Location                                                                       |
| -----: | ----------------: | ---------------------------------- | ------------------------------------------------------------------------------ |
| 100.0% |           546,183 | `Rails::Rack::SilenceRequest#call` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/silence_request.rb:27` |

##### `Rails::Rack::Logger#call_app` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:33`)

|      % | Allocated objects | Caller                     | Location                                                              |
| -----: | ----------------: | -------------------------- | --------------------------------------------------------------------- |
| 100.0% |           546,028 | `Rails::Rack::Logger#call` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:20` |
|  <0.1% |               122 | `Rack::BodyProxy#close`    | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb:28`         |

##### `ActionDispatch::ShowExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/show_exceptions.rb:31`)

|      % | Allocated objects | Caller                         | Location                                                              |
| -----: | ----------------: | ------------------------------ | --------------------------------------------------------------------- |
| 100.0% |           545,729 | `Rails::Rack::Logger#call_app` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:33` |

##### `ActionDispatch::DebugExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/debug_exceptions.rb:30`)

|      % | Allocated objects | Caller                                | Location                                                                                         |
| -----: | ----------------: | ------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |           545,728 | `ActionDispatch::ShowExceptions#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/show_exceptions.rb:31` |

##### `ActionDispatch::Callbacks#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/callbacks.rb:28`)

|      % | Allocated objects | Caller                                   | Location                                                                                          |
| -----: | ----------------: | ---------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 100.0% |           545,726 | `ActionDispatch::DebugExceptions#call`   | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/debug_exceptions.rb:30` |
| 100.0% |           545,720 | `ActiveSupport::Callbacks#run_callbacks` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb:97`                 |

##### `ActionDispatch::Cookies#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb:706`)

|      % | Allocated objects | Caller                           | Location                                                                                   |
| -----: | ----------------: | -------------------------------- | ------------------------------------------------------------------------------------------ |
| 100.0% |           545,719 | `ActionDispatch::Callbacks#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/callbacks.rb:28` |

##### `Rack::Session::Abstract::Persisted#call` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267`)

|      % | Allocated objects | Caller                         | Location                                                                                  |
| -----: | ----------------: | ------------------------------ | ----------------------------------------------------------------------------------------- |
| 100.0% |           544,579 | `ActionDispatch::Cookies#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb:706` |

##### `Rack::Session::Abstract::Persisted#context` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:271`)

|      % | Allocated objects | Caller                                    | Location                                                                        |
| -----: | ----------------: | ----------------------------------------- | ------------------------------------------------------------------------------- |
| 100.0% |           544,578 | `Rack::Session::Abstract::Persisted#call` | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267` |

##### `Kernel#public_send` (`<unknown>`)

|      % | Allocated objects | Caller                                                            | Location                                                                                   |
| -----: | ----------------: | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 100.0% |           534,198 | `ActionView::Base#_run`                                           | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb:264`                    |
|  22.8% |           121,719 | `ActionView::Helpers::NumberHelper#delegate_number_helper_method` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/number_helper.rb:130`   |
|  <0.1% |                 1 | `ActiveSupport::Tryable#try`                                      | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/core_ext/object/try.rb:7` |

##### `#<Class:0x0000ffff8d4ed490>#_app_views_statuses_index_html_erb___4529896367266747488_3120` (`./app/views/statuses/index.html.erb`)

|      % | Allocated objects | Caller               | Location               |
| -----: | ----------------: | -------------------- | ---------------------- |
| 101.2% |           537,278 | `Array#each`         | `<internal:array>:219` |
| 100.0% |           531,114 | `Kernel#public_send` | `<unknown>`            |

##### `Integer#upto` (`<unknown>`)

|      % | Allocated objects | Caller                        | Location                                                                                    |
| -----: | ----------------: | ----------------------------- | ------------------------------------------------------------------------------------------- |
| 110.7% |           227,936 | `Nokogiri::XML::NodeSet#each` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233` |

##### `Kernel#catch` (`<unknown>`)

|     % | Allocated objects | Caller                                                            | Location                                                                           |
| ----: | ----------------: | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 99.1% |            64,054 | `I18n::Base#translate_key`                                        | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:422`                               |
| 49.6% |            32,045 | `I18n::Backend::Fallbacks#translate`                              | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`              |
|  0.9% |               606 | `ActiveSupport::Callbacks::CallbackChain::DefaultTerminator#call` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb:666` |
| <0.1% |                 2 | `I18n::Backend::Fallbacks#resolve_entry`                          | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:75`              |

##### `Enumerable#map` (`<unknown>`)

|     % | Allocated objects | Caller                                              | Location                                                                                      |
| ----: | ----------------: | --------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 99.7% |            58,025 | `Nokogiri::XML::NodeSet#to_html`                    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:343`   |
| 82.5% |            48,025 | `Nokogiri::XML::NodeSet#each`                       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233`   |
|  0.3% |               162 | `ActiveSupport::Notifications::Fanout#build_handle` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/fanout.rb:286` |
|  0.1% |                42 | `Hash#each`                                         | `<unknown>`                                                                                   |

##### `Hash#each` (`<unknown>`)

|     % | Allocated objects | Caller                                            | Location                                                                                      |
| ----: | ----------------: | ------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 97.8% |            52,012 | `Nokogiri::XML::Document#decorate`                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410`   |
|  1.9% |             1,000 | `ActionDispatch::Cookies::CookieJar#write`        | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb:429`     |
|  0.2% |                81 | `ActiveSupport::Notifications::Fanout#groups_for` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/fanout.rb:196` |
|  0.1% |                42 | `Enumerable#map`                                  | `<unknown>`                                                                                   |
| <0.1% |                21 | `ActionView::Base#assign`                         | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb:228`                       |

##### `Nokogiri::XML::Node#children` (`<unknown>`)

|     % | Allocated objects | Caller                                              | Location                                                                                             |
| ----: | ----------------: | --------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| 50.0% |            20,002 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb:131`                                    |
| 35.0% |            14,004 | `Loofah::ScrubBehavior::Node#scrub!`                | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:32`                                     |
| 15.0% |             6,000 | `Nokogiri::XML::DocumentFragment#to_html`           | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb:138` |

##### `Kernel#extend` (`<unknown>`)

|      % | Allocated objects | Caller                                   | Location                                                                                    |
| -----: | ----------------: | ---------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |            40,000 | `Nokogiri::XML::Document#decorate`       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |
|  <0.1% |                 2 | `ActiveSupport::Concern#append_features` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/concern.rb:129`            |
|  <0.1% |                 1 | `block in <module:Callbacks>`            | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb:68`           |

##### `Module#extend_object` (`<unknown>`)

|      % | Allocated objects | Caller          | Location    |
| -----: | ----------------: | --------------- | ----------- |
| 100.0% |            40,003 | `Kernel#extend` | `<unknown>` |

##### `Nokogiri::XML::Node#attribute_nodes` (`<unknown>`)

|     % | Allocated objects | Caller                                                   | Location                                                                                |
| ----: | ----------------: | -------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 81.8% |            18,002 | `Rails::HTML::PermitScrubber#scrub_attributes`           | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:112`     |
|  9.1% |             2,000 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:299`                    |
|  9.1% |             2,000 | `Nokogiri::XML::Node#attributes`                         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:737` |

##### `String#split` (`<unknown>`)

|     % | Allocated objects | Caller                                                          | Location                                                                                                            |
| ----: | ----------------: | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| 59.0% |            11,840 | `Loofah::HTML5::Scrub.allowed_uri?`                             | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:230`                                                |
| 39.9% |             8,000 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_to_delimited_converter.rb:17` |
|  0.5% |               106 | `Gem::BUNDLED_GEMS.warning?`                                    | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb:132`                                                                     |
|  0.2% |                40 | `ActionDispatch::QueryParser.each_pair`                         | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/query_parser.rb:29`                             |
|  0.2% |                40 | `Rack::Utils.clean_path_info`                                   | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/utils.rb:692`                                                           |

##### `Nokogiri::HTML4::Document.new` (`<unknown>`)

|      % | Allocated objects | Caller                                             | Location                                                          |
| -----: | ----------------: | -------------------------------------------------- | ----------------------------------------------------------------- |
| 100.0% |            20,010 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:171` |

##### `Class#new` (`<unknown>`)

|     % | Allocated objects | Caller                                                 | Location                                                                                                |
| ----: | ----------------: | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| 40.4% |             8,001 | `ActiveSupport::NumberHelper::NumberConverter.convert` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb:120` |
| 30.1% |             5,972 | `Rails::HTML::Concern::Scrubber::SafeList#scrub`       | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:160`                     |
| 10.1% |             2,001 | `Nokogiri::HTML5::Node#write_to`                       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:39`                |
|  4.5% |               899 | `ActionDispatch::Cookies::ChainedCookieJars#encrypted` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb:274`               |
|  1.7% |               335 | `ActionView::Template::Handlers::ERB#call`             | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template/handlers/erb.rb:65`                 |

##### `String.new` (`<unknown>`)

|     % | Allocated objects | Caller                                | Location                                                                                               |
| ----: | ----------------: | ------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| 67.5% |            12,640 | `String#html_safe`                    | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/core_ext/string/output_safety.rb:241` |
| 31.9% |             5,971 | `Nokogiri::XML::Node#serialize`       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1417`               |
|  0.3% |                61 | `ActionView::OutputBuffer#initialize` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/buffers.rb:22`                              |
|  0.2% |                40 | `ActionView::OutputFlow#initialize`   | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/flows.rb:9`                                 |
|  0.1% |                20 | `ActionView::OutputFlow#set`          | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/flows.rb:19`                                |

##### `Kernel#dup` (`<unknown>`)

|     % | Allocated objects | Caller                                                                | Location                                                                                                |
| ----: | ----------------: | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 23.2% |             4,320 | `ActionDispatch::Journey::Format#evaluate`                            | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/visitors.rb:39`                  |
| 21.5% |             4,000 | `ActiveSupport::NumberHelper::NumberConverter#default_format_options` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb:149` |
| 21.5% |             4,000 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options`    | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb:155` |
| 11.6% |             2,160 | `ActionController::UrlFor#url_options`                                | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/url_for.rb:37`                   |
| 10.7% |             2,000 | `Rails::HTML::PermitScrubber#attributes=`                             | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:62`                      |

##### `Nokogiri::XML::Node#node_name` (`<unknown>`)

|     % | Allocated objects | Caller                                                   | Location                                                                                |
| ----: | ----------------: | -------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 33.3% |             6,000 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:299`                    |
| 22.2% |             4,000 | `Rails::HTML::PermitScrubber#scrub_attributes`           | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:112`     |
| 11.1% |             2,000 | `Loofah::HTML5::Scrub.prefixed_attribute_name`           | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:99`                     |
| 11.1% |             2,000 | `Loofah::HTML5::Scrub.scrub_attribute_value`             | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:110`                    |
| 11.1% |             2,000 | `Nokogiri::XML::Node#attributes`                         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:737` |

##### `String#gsub` (`<unknown>`)

|     % | Allocated objects | Caller                                                      | Location                                                                                      |
| ----: | ----------------: | ----------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 49.5% |             7,966 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router/utils.rb:72`    |
| 24.9% |             4,000 | `Loofah::HTML5::Scrub.decode_numeric_character_references`  | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:265`                          |
| 24.9% |             4,000 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!`    | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:299`                          |
|  0.3% |                52 | `ActionView::Template::Handlers::ERB::Erubi#add_text`       | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template/handlers/erb/erubi.rb:30` |
|  0.2% |                40 | `URI::RFC2396_Parser#unescape`                              | `/usr/local/bundle/gems/uri-1.1.3/lib/uri/rfc2396_parser.rb:317`                              |

##### `Hash#merge` (`<unknown>`)

|     % | Allocated objects | Caller                                                                                        | Location                                                                                                |
| ----: | ----------------: | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 56.0% |             7,971 | `I18n::Backend::Fallbacks#translate`                                                          | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`                                   |
| 28.1% |             4,000 | `ActiveSupport::NumberHelper::NumberConverter#options`                                        | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb:141` |
| 15.2% |             2,160 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb:212`                |
|  0.4% |                60 | `ActionView::LookupContext::ViewPaths#detail_args_for`                                        | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/lookup_context.rb:175`                       |
|  0.1% |                20 | `ActionDispatch::Journey::Router#recognize`                                                   | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router.rb:43`                    |

##### `Nokogiri::Gumbo.fragment` (`<unknown>`)

|      % | Allocated objects | Caller                                         | Location                                                                                               |
| -----: | ----------------: | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| 100.0% |            14,003 | `Nokogiri::HTML5::DocumentFragment#initialize` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:146` |

##### `#<Class:0x0000ffff8d4ed490>#_app_views_layouts_application_html_erb___1574949346137225440_3944` (`./app/views/layouts/application.html.erb`)

|      % | Allocated objects | Caller               | Location    |
| -----: | ----------------: | -------------------- | ----------- |
| 100.0% |             3,082 | `Kernel#public_send` | `<unknown>` |

##### `StatusesController#index` (`./app/controllers/statuses_controller.rb:4`)

|      % | Allocated objects | Caller                                              | Location                                                                                           |
| -----: | ----------------: | --------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% |                23 | `ActionController::BasicImplicitRender#send_action` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/basic_implicit_render.rb:7` |

#### Callees

Callees with the largest contribution to each function's total allocated objects. Inlining can make callee attribution imprecise.

##### `<main>` (`./stackprof.rb`)

|      % | Allocated objects | Callee          | Location    |
| -----: | ----------------: | --------------- | ----------- |
| 100.0% |           549,426 | `StackProf.run` | `<unknown>` |

##### `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb:97`)

|     % | Allocated objects | Callee                                                     | Location                                                                                   |
| ----: | ----------------: | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 99.3% |           545,720 | `ActionDispatch::Callbacks#call`                           | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/callbacks.rb:28` |
| 98.0% |           538,422 | `AbstractController::Callbacks#process_action`             | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/abstract_controller/callbacks.rb:265`       |
|  0.5% |             2,935 | `ActiveSupport::Callbacks::CallbackSequence#invoke_before` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb:559`         |
| <0.1% |               130 | `ActiveSupport::Callbacks::CallbackSequence#invoke_after`  | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb:563`         |
| <0.1% |                61 | `ActiveSupport::Callbacks::Filters::Environment.new`       | `<unknown>`                                                                                |

##### `StackProf.run` (`<unknown>`)

|      % | Allocated objects | Callee            | Location            |
| -----: | ----------------: | ----------------- | ------------------- |
| 100.0% |           549,426 | `block in <main>` | `./stackprof.rb:17` |

##### `block in <main>` (`./stackprof.rb:17`)

|      % | Allocated objects | Callee        | Location    |
| -----: | ----------------: | ------------- | ----------- |
| 100.0% |           549,425 | `Kernel#load` | `<unknown>` |

##### `Kernel#load` (`<unknown>`)

|      % | Allocated objects | Callee             | Location       |
| -----: | ----------------: | ------------------ | -------------- |
| 100.0% |           549,406 | `<top (required)>` | `./profile.rb` |

##### `<top (required)>` (`./profile.rb`)

|     % | Allocated objects | Callee                      | Location                                                          |
| ----: | ----------------: | --------------------------- | ----------------------------------------------------------------- |
| 99.8% |           548,489 | `Rails::Engine#call`        | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/engine.rb:532` |
|  0.1% |               771 | `Rack::BodyProxy#close`     | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb:28`     |
| <0.1% |                84 | `Rack::MockRequest.env_for` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/mock_request.rb:98`   |
| <0.1% |                22 | `Time.now`                  | `<internal:timev>:264`                                            |
| <0.1% |                20 | `Kernel#dup`                | `<unknown>`                                                       |

##### `Rails::Engine#call` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/engine.rb:532`)

|     % | Allocated objects | Callee                             | Location                                                                                    |
| ----: | ----------------: | ---------------------------------- | ------------------------------------------------------------------------------------------- |
| 99.9% |           548,168 | `ActionDispatch::AssumeSSL#call`   | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/assume_ssl.rb:18` |
|  0.1% |               316 | `Rails::Application#build_request` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/application.rb:639`                      |

##### `ActionDispatch::AssumeSSL#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/assume_ssl.rb:18`)

|      % | Allocated objects | Callee                     | Location                                                                             |
| -----: | ----------------: | -------------------------- | ------------------------------------------------------------------------------------ |
| 100.0% |           548,167 | `ActionDispatch::SSL#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb:88` |

##### `ActionDispatch::SSL#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb:88`)

|      % | Allocated objects | Callee                                        | Location                                                                              |
| -----: | ----------------: | --------------------------------------------- | ------------------------------------------------------------------------------------- |
| 100.0% |           548,065 | `Rack::Sendfile#call`                         | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`                          |
|  <0.1% |                55 | `Kernel#tap`                                  | `<internal:kernel>:89`                                                                |
|  <0.1% |                50 | `ActionDispatch::SSL#flag_cookies_as_secure!` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/ssl.rb:129` |
|  <0.1% |                40 | `Class#new`                                   | `<unknown>`                                                                           |
|  <0.1% |                 3 | `Rack::Request::Helpers#ssl?`                 | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/request.rb:417`                           |

##### `Rack::Sendfile#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`)

|      % | Allocated objects | Callee                        | Location                                                                                |
| -----: | ----------------: | ----------------------------- | --------------------------------------------------------------------------------------- |
| 100.0% |           548,062 | `ActionDispatch::Static#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb:26` |
|  <0.1% |                 2 | `Kernel#respond_to?`          | `<unknown>`                                                                             |

##### `ActionDispatch::Static#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb:26`)

|     % | Allocated objects | Callee                                | Location                                                                                  |
| ----: | ----------------: | ------------------------------------- | ----------------------------------------------------------------------------------------- |
| 99.8% |           546,723 | `ActionDispatch::Executor#call`       | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/executor.rb:13` |
|  0.2% |             1,337 | `ActionDispatch::FileHandler#attempt` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb:69`   |

##### `ActionDispatch::Executor#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/executor.rb:13`)

|     % | Allocated objects | Callee                                      | Location                                                                                   |
| ----: | ----------------: | ------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 99.8% |           546,501 | `Rack::Runtime#call`                        | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`                                 |
|  0.1% |               647 | `ActiveSupport::ExecutionWrapper#complete!` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/execution_wrapper.rb:135` |
| <0.1% |               159 | `ActiveSupport::ExecutionWrapper.run!`      | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/execution_wrapper.rb:66`  |
| <0.1% |                60 | `Class#new`                                 | `<unknown>`                                                                                |

##### `Rack::Runtime#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`)

|      % | Allocated objects | Callee                      | Location                                                           |
| -----: | ----------------: | --------------------------- | ------------------------------------------------------------------ |
| 100.0% |           546,472 | `Rack::MethodOverride#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19` |
|  <0.1% |                20 | `String#%`                  | `<unknown>`                                                        |
|  <0.1% |                 3 | `Rack::Utils.clock_time`    | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/utils.rb:91`           |

##### `Rack::MethodOverride#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19`)

|      % | Allocated objects | Callee                                 | Location                                                                                    |
| -----: | ----------------: | -------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |           546,468 | `ActionDispatch::RequestId#call`       | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb:31` |
|  <0.1% |                 1 | `Rack::MethodOverride#allowed_methods` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:44`                          |

##### `ActionDispatch::RequestId#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb:31`)

|      % | Allocated objects | Callee                                      | Location                                                                                    |
| -----: | ----------------: | ------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |           546,252 | `ActionDispatch::RemoteIp#call`             | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/remote_ip.rb:95`  |
|  <0.1% |               167 | `ActionDispatch::RequestId#make_request_id` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/request_id.rb:38` |
|  <0.1% |                40 | `Class#new`                                 | `<unknown>`                                                                                 |
|  <0.1% |                 2 | `ActionDispatch::Request#request_id=`       | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/request.rb:340`         |
|  <0.1% |                 1 | `Kernel#tap`                                | `<internal:kernel>:89`                                                                      |

##### `ActionDispatch::RemoteIp#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/remote_ip.rb:95`)

|      % | Allocated objects | Callee                             | Location                                                                       |
| -----: | ----------------: | ---------------------------------- | ------------------------------------------------------------------------------ |
| 100.0% |           546,184 | `Rails::Rack::SilenceRequest#call` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/silence_request.rb:27` |
|  <0.1% |                61 | `Class#new`                        | `<unknown>`                                                                    |

##### `Rails::Rack::SilenceRequest#call` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/silence_request.rb:27`)

|      % | Allocated objects | Callee                     | Location                                                              |
| -----: | ----------------: | -------------------------- | --------------------------------------------------------------------- |
| 100.0% |           546,183 | `Rails::Rack::Logger#call` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:20` |

##### `Rails::Rack::Logger#call` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:20`)

|      % | Allocated objects | Callee                                          | Location                                                                                  |
| -----: | ----------------: | ----------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 100.0% |           546,028 | `Rails::Rack::Logger#call_app`                  | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:33`                     |
|  <0.1% |                61 | `ActiveSupport::BroadcastLogger#method_missing` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/broadcast_logger.rb:222` |
|  <0.1% |                40 | `Class#new`                                     | `<unknown>`                                                                               |
|  <0.1% |                25 | `Rails::Rack::Logger#compute_tags`              | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:64`                     |
|  <0.1% |                 3 | `Kernel#respond_to?`                            | `<unknown>`                                                                               |

##### `Rails::Rack::Logger#call_app` (`/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:33`)

|     % | Allocated objects | Callee                                                    | Location                                                                                           |
| ----: | ----------------: | --------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 99.9% |           545,729 | `ActionDispatch::ShowExceptions#call`                     | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/show_exceptions.rb:31`   |
| <0.1% |               157 | `ActiveSupport::BroadcastLogger#info`                     | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/broadcast_logger.rb:128`          |
| <0.1% |               121 | `Rails::Rack::Logger#finish_request_instrumentation`      | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/rack/logger.rb:81`                              |
| <0.1% |                61 | `ActiveSupport::Notifications::Instrumenter#build_handle` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/instrumenter.rb:78` |
| <0.1% |                40 | `Class#new`                                               | `<unknown>`                                                                                        |

##### `ActionDispatch::ShowExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/show_exceptions.rb:31`)

|      % | Allocated objects | Callee                                 | Location                                                                                          |
| -----: | ----------------: | -------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 100.0% |           545,728 | `ActionDispatch::DebugExceptions#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/debug_exceptions.rb:30` |

##### `ActionDispatch::DebugExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/debug_exceptions.rb:30`)

|      % | Allocated objects | Callee                           | Location                                                                                   |
| -----: | ----------------: | -------------------------------- | ------------------------------------------------------------------------------------------ |
| 100.0% |           545,726 | `ActionDispatch::Callbacks#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/callbacks.rb:28` |

##### `ActionDispatch::Callbacks#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/callbacks.rb:28`)

|      % | Allocated objects | Callee                                   | Location                                                                                  |
| -----: | ----------------: | ---------------------------------------- | ----------------------------------------------------------------------------------------- |
| 100.0% |           545,724 | `ActiveSupport::Callbacks#run_callbacks` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb:97`         |
| 100.0% |           545,719 | `ActionDispatch::Cookies#call`           | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb:706` |

##### `ActionDispatch::Cookies#call` (`/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb:706`)

|     % | Allocated objects | Callee                                     | Location                                                                                  |
| ----: | ----------------: | ------------------------------------------ | ----------------------------------------------------------------------------------------- |
| 99.8% |           544,579 | `Rack::Session::Abstract::Persisted#call`  | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267`           |
|  0.2% |             1,000 | `ActionDispatch::Cookies::CookieJar#write` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb:429` |
| <0.1% |                69 | `Rack::Response.[]`                        | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/response.rb:24`                               |
| <0.1% |                40 | `Class#new`                                | `<unknown>`                                                                               |
| <0.1% |                22 | `Rack::Response#finish`                    | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/response.rb:107`                              |

##### `Rack::Session::Abstract::Persisted#call` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267`)

|      % | Allocated objects | Callee                                       | Location                                                                        |
| -----: | ----------------: | -------------------------------------------- | ------------------------------------------------------------------------------- |
| 100.0% |           544,578 | `Rack::Session::Abstract::Persisted#context` | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:271` |

##### `Rack::Session::Abstract::Persisted#context` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:271`)

|     % | Allocated objects | Callee                                                   | Location                                                                                                |
| ----: | ----------------: | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 99.8% |           543,454 | `ActionDispatch::ContentSecurityPolicy::Middleware#call` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/content_security_policy.rb:37`      |
|  0.2% |               937 | `ActionDispatch::Session::SessionObject#commit_session`  | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/session/abstract_store.rb:72` |
| <0.1% |                96 | `ActionDispatch::Session::SessionObject#prepare_session` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/session/abstract_store.rb:77` |
| <0.1% |                41 | `ActionDispatch::Session::Compatibility#make_request`    | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/session/abstract_store.rb:40` |
| <0.1% |                21 | `Class#new`                                              | `<unknown>`                                                                                             |

##### `Kernel#public_send` (`<unknown>`)

|     % | Allocated objects | Callee                                                                                           | Location                                                                               |
| ----: | ----------------: | ------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| 99.4% |           531,114 | `#<Class:0x0000ffff8d4ed490>#_app_views_statuses_index_html_erb___4529896367266747488_3120`      | `./app/views/statuses/index.html.erb`                                                  |
| 22.8% |           121,717 | `ActiveSupport::NumberHelper#number_to_delimited`                                                | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper.rb:264` |
|  0.6% |             3,082 | `#<Class:0x0000ffff8d4ed490>#_app_views_layouts_application_html_erb___1574949346137225440_3944` | `./app/views/layouts/application.html.erb`                                             |

##### `#<Class:0x0000ffff8d4ed490>#_app_views_statuses_index_html_erb___4529896367266747488_3120` (`./app/views/statuses/index.html.erb`)

|      % | Allocated objects | Callee                                                    | Location                                                                                   |
| -----: | ----------------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 101.2% |           537,278 | `Array#each`                                              | `<internal:array>:219`                                                                     |
|  64.4% |           342,031 | `ActionView::Helpers::SanitizeHelper#sanitize`            | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/sanitize_helper.rb:117` |
|  25.2% |           133,736 | `ActionView::Helpers::NumberHelper#number_with_delimiter` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/number_helper.rb:83`    |
|   4.8% |            25,534 | `block in define_url_helper`                              | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb:334`   |
|   2.5% |            13,057 | `ActionView::Helpers::UrlHelper#link_to`                  | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/url_helper.rb:198`      |

##### `Integer#upto` (`<unknown>`)

|      % | Allocated objects | Callee                        | Location                                                                                    |
| -----: | ----------------: | ----------------------------- | ------------------------------------------------------------------------------------------- |
| 110.7% |           227,936 | `Nokogiri::XML::NodeSet#each` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233` |

##### `Kernel#catch` (`<unknown>`)

|     % | Allocated objects | Callee                                                            | Location                                                                           |
| ----: | ----------------: | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 99.1% |            64,054 | `I18n::Base#translate_key`                                        | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:422`                               |
| 49.6% |            32,045 | `I18n::Backend::Fallbacks#translate`                              | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`              |
|  0.9% |               606 | `ActiveSupport::Callbacks::CallbackChain::DefaultTerminator#call` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb:666` |
| <0.1% |                 2 | `I18n::Backend::Fallbacks#resolve_entry`                          | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:75`              |

##### `Enumerable#map` (`<unknown>`)

|     % | Allocated objects | Callee                                              | Location                                                                                      |
| ----: | ----------------: | --------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 89.4% |            52,025 | `Nokogiri::XML::NodeSet#each`                       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233`   |
| 82.5% |            48,025 | `Nokogiri::XML::NodeSet#to_html`                    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:343`   |
|  0.1% |                42 | `ActiveSupport::Notifications::Fanout#build_handle` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/fanout.rb:286` |
|  0.1% |                42 | `Hash#each`                                         | `<unknown>`                                                                                   |

##### `Hash#each` (`<unknown>`)

|     % | Allocated objects | Callee                                            | Location                                                                                      |
| ----: | ----------------: | ------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 97.8% |            52,012 | `Nokogiri::XML::Document#decorate`                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410`   |
|  1.9% |             1,000 | `ActionDispatch::Cookies::CookieJar#write`        | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb:429`     |
|  0.2% |                81 | `ActiveSupport::Notifications::Fanout#groups_for` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/fanout.rb:196` |
|  0.1% |                42 | `Enumerable#map`                                  | `<unknown>`                                                                                   |
| <0.1% |                21 | `ActionView::Base#assign`                         | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/base.rb:228`                       |

##### `Nokogiri::XML::Node#children` (`<unknown>`)

|     % | Allocated objects | Callee                             | Location                                                                                    |
| ----: | ----------------: | ---------------------------------- | ------------------------------------------------------------------------------------------- |
| 70.0% |            28,006 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |

##### `Kernel#extend` (`<unknown>`)

|      % | Allocated objects | Callee                 | Location    |
| -----: | ----------------: | ---------------------- | ----------- |
| 100.0% |            40,003 | `Module#extend_object` | `<unknown>` |

##### `Nokogiri::XML::Node#attribute_nodes` (`<unknown>`)

|     % | Allocated objects | Callee                             | Location                                                                                    |
| ----: | ----------------: | ---------------------------------- | ------------------------------------------------------------------------------------------- |
| 54.5% |            12,002 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |

##### `Nokogiri::HTML4::Document.new` (`<unknown>`)

|     % | Allocated objects | Callee                                 | Location                                                          |
| ----: | ----------------: | -------------------------------------- | ----------------------------------------------------------------- |
| 60.0% |            12,007 | `Loofah::DocumentDecorator#initialize` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:126` |

##### `Class#new` (`<unknown>`)

|     % | Allocated objects | Callee                                                              | Location                                                                                                |
| ----: | ----------------: | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 20.2% |             4,000 | `ActiveSupport::NumberHelper::NumberConverter#initialize`           | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb:124` |
| 10.1% |             2,000 | `Rails::HTML::PermitScrubber#initialize`                            | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:52`                      |
|  4.4% |               878 | `ActionDispatch::Cookies::EncryptedKeyRotatingCookieJar#initialize` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb:653`               |
|  1.9% |               374 | `ActiveSupport::Messages::Rotator#initialize`                       | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/messages/rotator.rb:6`                 |
|  1.7% |               332 | `ActionView::Template::Handlers::ERB::Erubi#initialize`             | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template/handlers/erb/erubi.rb:11`           |

##### `String.new` (`<unknown>`)

|     % | Allocated objects | Callee                                 | Location                                                                                              |
| ----: | ----------------: | -------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 23.0% |             4,300 | `ActiveSupport::SafeBuffer#initialize` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/core_ext/string/output_safety.rb:70` |

##### `Kernel#dup` (`<unknown>`)

|     % | Allocated objects | Callee                  | Location    |
| ----: | ----------------: | ----------------------- | ----------- |
| <0.1% |                 1 | `Kernel#initialize_dup` | `<unknown>` |

##### `String#gsub` (`<unknown>`)

|    % | Allocated objects | Callee                                                      | Location                                                                                   |
| ---: | ----------------: | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 5.3% |               845 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/router/utils.rb:72` |

##### `Nokogiri::Gumbo.fragment` (`<unknown>`)

|     % | Allocated objects | Callee                                | Location    |
| ----: | ----------------: | ------------------------------------- | ----------- |
| 57.1% |             8,002 | `Nokogiri::XML::Node#internal_subset` | `<unknown>` |

##### `#<Class:0x0000ffff8d4ed490>#_app_views_layouts_application_html_erb___1574949346137225440_3944` (`./app/views/layouts/application.html.erb`)

|     % | Allocated objects | Callee                                                    | Location                                                                                     |
| ----: | ----------------: | --------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| 65.2% |             2,011 | `ActionView::Helpers::CsrfHelper#csrf_meta_tags`          | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/csrf_helper.rb:22`        |
| 24.8% |               765 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/asset_tag_helper.rb:207`  |
|  3.4% |               106 | `ActionView::TemplateRenderer#render_with_layout`         | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/renderer/template_renderer.rb:71` |
|  1.5% |                45 | `ActionView::Helpers::CaptureHelper#content_for`          | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/capture_helper.rb:172`    |
|  0.2% |                 7 | `ActionView::Helpers::CspHelper#csp_meta_tag`             | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/csp_helper.rb:17`         |

##### `StatusesController#index` (`./app/controllers/statuses_controller.rb:4`)

|    % | Allocated objects | Callee                                                     | Location                                                                             |
| ---: | ----------------: | ---------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| 4.3% |                 1 | `Rails::Application::Configuration::Custom#method_missing` | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/application/configuration.rb:625` |
