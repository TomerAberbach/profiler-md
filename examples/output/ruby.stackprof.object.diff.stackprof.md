# Allocated object profile diff

Recorded 549,426 → 478,219 allocated objects (-71,207 allocated objects, -13.0%).

| Category         | Change |   Delta |             % | Allocated objects |
| ---------------- | -----: | ------: | ------------: | ----------------: |
| Native           | -14.8% | -45,762 | 56.1% → 54.9% | 308,462 → 262,700 |
| Third-party      | -10.2% | -22,871 | 40.7% → 42.0% | 223,616 → 200,745 |
| Ours             | -15.0% |  -2,478 |   3.0% → 2.9% |   16,557 → 14,079 |
| Standard library | -12.1% |     -96 |          0.1% |         791 → 695 |

Paths starting with `./` or `../` are relative to `/src/app/`.

The cost of recursive calls may be overcounted.

## Hottest functions

### Self allocated objects

#### Regressions

Functions with the largest increase in allocated objects recorded within the function body, excluding callees. Categories account for at least 1.0% of self allocated objects on the base or the current side.

|  Change |  Delta |            % | Allocated objects | Function                                                        | Location                                                                                                               |
| ------: | -----: | -----------: | ----------------: | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| +237.9% | +9,567 |  0.7% → 2.8% |    4,021 → 13,588 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb:17 → 15` |
|  +25.6% | +2,146 |  1.5% → 2.2% |    8,394 → 10,540 | `Array#join`                                                    | `<unknown>`                                                                                                            |
|  +24.1% |    +27 |        <0.1% |         112 → 139 | `String#[]`                                                     | `<unknown>`                                                                                                            |
|     new |     +2 | 0.0% → <0.1% |             0 → 2 | `Module#include`                                                | `<unknown>`                                                                                                            |
|  +33.3% |     +2 |        <0.1% |             6 → 8 | `String#to_sym`                                                 | `<unknown>`                                                                                                            |
|   +3.4% |     +1 |        <0.1% |           29 → 30 | `ActiveSupport::ParameterFilter.precompile_filters`             | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/parameter_filter.rb:55`                                 |
|     new |     +1 | 0.0% → <0.1% |             0 → 1 | `ActiveSupport::ParameterFilter#initialize`                     | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/parameter_filter.rb:77`                                 |
|  +25.0% |     +1 |        <0.1% |             4 → 5 | `ActiveSupport::Concern#append_features`                        | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/concern.rb:129`                                         |

##### Native

| Change |  Delta |            % | Allocated objects | Function         | Location    |
| -----: | -----: | -----------: | ----------------: | ---------------- | ----------- |
| +25.6% | +2,146 |  1.5% → 2.2% |    8,394 → 10,540 | `Array#join`     | `<unknown>` |
| +24.1% |    +27 |        <0.1% |         112 → 139 | `String#[]`      | `<unknown>` |
|    new |     +2 | 0.0% → <0.1% |             0 → 2 | `Module#include` | `<unknown>` |
| +33.3% |     +2 |        <0.1% |             6 → 8 | `String#to_sym`  | `<unknown>` |

##### Third-party

|  Change |  Delta |            % | Allocated objects | Function                                                        | Location                                                                                                               |
| ------: | -----: | -----------: | ----------------: | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| +237.9% | +9,567 |  0.7% → 2.8% |    4,021 → 13,588 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb:17 → 15` |
|   +3.4% |     +1 |        <0.1% |           29 → 30 | `ActiveSupport::ParameterFilter.precompile_filters`             | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/parameter_filter.rb:55`                                 |
|     new |     +1 | 0.0% → <0.1% |             0 → 1 | `ActiveSupport::ParameterFilter#initialize`                     | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/parameter_filter.rb:77`                                 |
|  +25.0% |     +1 |        <0.1% |             4 → 5 | `ActiveSupport::Concern#append_features`                        | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/concern.rb:129`                                         |

#### Improvements

Functions with the largest decrease in allocated objects recorded within the function body, excluding callees. Categories account for at least 1.0% of self allocated objects on the base or the current side.

| Change |  Delta |           % | Allocated objects | Function                                                                                   | Location                                                                                                    |
| -----: | -----: | ----------: | ----------------: | ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| -15.0% | -6,000 | 7.3% → 7.1% |   40,003 → 34,003 | `Module#extend_object`                                                                     | `<unknown>`                                                                                                 |
| -63.3% | -4,390 | 1.3% → 0.5% |     6,933 → 2,543 | `String#gsub!`                                                                             | `<unknown>`                                                                                                 |
| -15.0% | -3,000 |        3.6% |   20,001 → 17,001 | `Nokogiri::XML::NodeSet#each`                                                              | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233`                 |
| -14.9% | -2,991 |        3.6% |   20,054 → 17,063 | `String#split`                                                                             | `<unknown>`                                                                                                 |
| -15.0% | -2,796 | 3.4% → 3.3% |   18,646 → 15,850 | `Kernel#dup`                                                                               | `<unknown>`                                                                                                 |
| -15.0% | -2,700 | 3.3% → 3.2% |   18,000 → 15,300 | `Nokogiri::XML::Node#node_name`                                                            | `<unknown>`                                                                                                 |
| -15.0% | -2,454 | 3.0% → 2.9% |   16,375 → 13,921 | `#<Class:0x0000ffff97d450c0>#_app_views_statuses_index_html_erb__2880229808059031940_3136` | `./app/views/statuses/index.html.erb`                                                                       |
| -14.9% | -2,274 | 2.8% → 2.7% |   15,232 → 12,958 | `String#gsub`                                                                              | `<unknown>`                                                                                                 |
| -15.0% | -2,169 |        2.6% |   14,434 → 12,265 | `String.new`                                                                               | `<unknown>`                                                                                                 |
| -15.0% | -2,139 | 2.6% → 2.5% |   14,232 → 12,093 | `Hash#merge`                                                                               | `<unknown>`                                                                                                 |
| -15.0% | -1,800 | 2.2% → 2.1% |   12,036 → 10,236 | `I18n::Backend::Fallbacks#translate`                                                       | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`                                       |
| -15.0% | -1,800 | 2.2% → 2.1% |   12,000 → 10,200 | `Enumerable#detect`                                                                        | `<unknown>`                                                                                                 |
| -15.0% | -1,800 | 2.2% → 2.1% |   12,012 → 10,212 | `Nokogiri::XML::Document#decorate`                                                         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410`                 |
| -15.0% | -1,800 | 2.2% → 2.1% |   12,000 → 10,200 | `Nokogiri::XML::Node#children`                                                             | `<unknown>`                                                                                                 |
| -15.0% | -1,800 | 2.2% → 2.1% |   11,971 → 10,171 | `String#encode`                                                                            | `<unknown>`                                                                                                 |
| -14.9% | -1,773 | 2.2% → 2.1% |   11,911 → 10,138 | `Class#new`                                                                                | `<unknown>`                                                                                                 |
| -15.0% | -1,500 |        1.8% |    10,000 → 8,500 | `Nokogiri::XML::Node#attribute_nodes`                                                      | `<unknown>`                                                                                                 |
| -15.0% | -1,212 | 1.5% → 1.4% |     8,080 → 6,868 | `Hash#transform_keys`                                                                      | `<unknown>`                                                                                                 |
| -15.0% | -1,200 | 1.5% → 1.4% |     8,013 → 6,813 | `Enumerable#inject`                                                                        | `<unknown>`                                                                                                 |
| -15.0% | -1,200 | 1.5% → 1.4% |     8,004 → 6,804 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options`                         | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb:155 → 158` |

##### Native

| Change |  Delta |           % | Allocated objects | Function                              | Location    |
| -----: | -----: | ----------: | ----------------: | ------------------------------------- | ----------- |
| -15.0% | -6,000 | 7.3% → 7.1% |   40,003 → 34,003 | `Module#extend_object`                | `<unknown>` |
| -63.3% | -4,390 | 1.3% → 0.5% |     6,933 → 2,543 | `String#gsub!`                        | `<unknown>` |
| -14.9% | -2,991 |        3.6% |   20,054 → 17,063 | `String#split`                        | `<unknown>` |
| -15.0% | -2,796 | 3.4% → 3.3% |   18,646 → 15,850 | `Kernel#dup`                          | `<unknown>` |
| -15.0% | -2,700 | 3.3% → 3.2% |   18,000 → 15,300 | `Nokogiri::XML::Node#node_name`       | `<unknown>` |
| -14.9% | -2,274 | 2.8% → 2.7% |   15,232 → 12,958 | `String#gsub`                         | `<unknown>` |
| -15.0% | -2,169 |        2.6% |   14,434 → 12,265 | `String.new`                          | `<unknown>` |
| -15.0% | -2,139 | 2.6% → 2.5% |   14,232 → 12,093 | `Hash#merge`                          | `<unknown>` |
| -15.0% | -1,800 | 2.2% → 2.1% |   12,000 → 10,200 | `Enumerable#detect`                   | `<unknown>` |
| -15.0% | -1,800 | 2.2% → 2.1% |   12,000 → 10,200 | `Nokogiri::XML::Node#children`        | `<unknown>` |
| -15.0% | -1,800 | 2.2% → 2.1% |   11,971 → 10,171 | `String#encode`                       | `<unknown>` |
| -14.9% | -1,773 | 2.2% → 2.1% |   11,911 → 10,138 | `Class#new`                           | `<unknown>` |
| -15.0% | -1,500 |        1.8% |    10,000 → 8,500 | `Nokogiri::XML::Node#attribute_nodes` | `<unknown>` |
| -15.0% | -1,212 | 1.5% → 1.4% |     8,080 → 6,868 | `Hash#transform_keys`                 | `<unknown>` |
| -15.0% | -1,200 | 1.5% → 1.4% |     8,013 → 6,813 | `Enumerable#inject`                   | `<unknown>` |
| -15.0% | -1,200 | 1.5% → 1.4% |     8,003 → 6,803 | `Nokogiri::HTML4::Document.new`       | `<unknown>` |
| -15.0% |   -918 |        1.1% |     6,120 → 5,202 | `Enumerable#map`                      | `<unknown>` |
| -15.0% |   -900 |        1.1% |     6,001 → 5,101 | `Nokogiri::Gumbo.fragment`            | `<unknown>` |
| -15.0% |   -900 |        1.1% |     6,000 → 5,100 | `Nokogiri::XML::Node#content`         | `<unknown>` |
| -15.0% |   -645 |        0.8% |     4,300 → 3,655 | `String#initialize`                   | `<unknown>` |

##### Third-party

| Change |  Delta |           % | Allocated objects | Function                                                           | Location                                                                                                    |
| -----: | -----: | ----------: | ----------------: | ------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| -15.0% | -3,000 |        3.6% |   20,001 → 17,001 | `Nokogiri::XML::NodeSet#each`                                      | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233`                 |
| -15.0% | -1,800 | 2.2% → 2.1% |   12,036 → 10,236 | `I18n::Backend::Fallbacks#translate`                               | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`                                       |
| -15.0% | -1,800 | 2.2% → 2.1% |   12,012 → 10,212 | `Nokogiri::XML::Document#decorate`                                 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410`                 |
| -15.0% | -1,200 | 1.5% → 1.4% |     8,004 → 6,804 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb:155 → 158` |
| -15.0% | -1,200 | 1.5% → 1.4% |     8,002 → 6,802 | `Loofah::Scrubber#traverse_conditionally_bottom_up`                | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb:131`                                           |
| -14.9% | -1,200 | 1.5% → 1.4% |     8,042 → 6,842 | `Nokogiri::HTML5::Node#write_to`                                   | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:39`                    |
| -15.0% |   -900 |        1.1% |     6,000 → 5,100 | `Nokogiri::XML::Document#decorators`                               | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:369`                 |
| -15.0% |   -900 |        1.1% |     6,008 → 5,108 | `Nokogiri::HTML5::DocumentFragment#initialize`                     | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:146`      |
| -15.0% |   -900 |        1.1% |     6,007 → 5,107 | `Loofah::ScrubBehavior::Node#scrub!`                               | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:32`                                            |
| -15.0% |   -900 |        1.1% |     6,000 → 5,100 | `Loofah::ScrubBehavior::NodeSet#scrub!`                            | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:52`                                            |
| -15.0% |   -900 |        1.1% |     6,003 → 5,103 | `Rails::HTML::PermitScrubber#scrub_attributes`                     | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:112`                         |
| -15.0% |   -900 |        1.1% |     6,000 → 5,100 | `Rails::HTML::Sanitizer#properly_encode`                           | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:32`                          |
| -15.0% |   -900 |        1.1% |     6,002 → 5,102 | `Nokogiri::XML::NodeSet#to_html`                                   | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:343`                 |
| -15.0% |   -600 |        0.7% |     4,002 → 3,402 | `ActionView::Helpers::NumberHelper#number_with_delimiter`          | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb:83`                       |
| -15.0% |   -600 |        0.7% |     4,002 → 3,402 | `I18n::Backend::Fallbacks#extract_non_symbol_default!`             | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:97`                                       |
| -15.0% |   -600 |        0.7% |     4,011 → 3,411 | `I18n::Backend::Base#translate`                                    | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb:28`                                            |
| -15.0% |   -600 |        0.7% |     4,005 → 3,405 | `I18n::Base#normalize_keys`                                        | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:393`                                                        |
| -15.0% |   -600 |        0.7% |     4,001 → 3,401 | `Nokogiri::XML::DocumentFragment.new`                              | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb:42`         |
| -14.9% |   -600 |        0.7% |     4,037 → 3,437 | `Rails::HTML::Concern::Scrubber::SafeList#scrub`                   | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:160`                         |
| -15.0% |   -600 |        0.7% |     4,001 → 3,401 | `Loofah::HTML5::Scrub.cdata_needs_escaping?`                       | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:320`                                        |

##### Ours

| Change |  Delta |           % | Allocated objects | Function                                                                                        | Location                                     |
| -----: | -----: | ----------: | ----------------: | ----------------------------------------------------------------------------------------------- | -------------------------------------------- |
| -15.0% | -2,454 | 3.0% → 2.9% |   16,375 → 13,921 | `#<Class:0x0000ffff97d450c0>#_app_views_statuses_index_html_erb__2880229808059031940_3136`      | `./app/views/statuses/index.html.erb`        |
| -14.2% |    -21 |       <0.1% |         148 → 127 | `#<Class:0x0000ffff97d450c0>#_app_views_layouts_application_html_erb__3330320397140266231_3960` | `./app/views/layouts/application.html.erb`   |
| -13.6% |     -3 |       <0.1% |           22 → 19 | `StatusesController#index`                                                                      | `./app/controllers/statuses_controller.rb:4` |

#### Lines

Lines with the largest change in contribution to each function's self allocated objects.

##### `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb:15`)

|  Change | Delta |           % | Allocated objects | Location                                                                                                            |
| ------: | ----: | ----------: | ----------------: | ------------------------------------------------------------------------------------------------------------------- |
| removed |   -29 | 0.7% → 0.0% |            29 → 0 | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_to_delimited_converter.rb:37` |
|     new |   +29 | 0.0% → 0.2% |            0 → 29 | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb:22`   |
|     new |   +29 | 0.0% → 0.2% |            0 → 29 | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb:33`   |
|     new |   +29 | 0.0% → 0.2% |            0 → 29 | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb:36`   |
| removed |   -20 | 0.5% → 0.0% |            20 → 0 | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_to_delimited_converter.rb:21` |

##### `ActiveSupport::ParameterFilter.precompile_filters` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/parameter_filter.rb:55`)

|  Change | Delta |           % | Allocated objects | Location                                                                               |
| ------: | ----: | ----------: | ----------------: | -------------------------------------------------------------------------------------- |
| +100.0% |    +1 | 3.4% → 6.7% |             1 → 2 | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/parameter_filter.rb:64` |

##### `ActiveSupport::ParameterFilter#initialize` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/parameter_filter.rb:77`)

| Change | Delta |             % | Allocated objects | Location                                                                               |
| -----: | ----: | ------------: | ----------------: | -------------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |             0 → 1 | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/parameter_filter.rb:77` |

##### `ActiveSupport::Concern#append_features` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/concern.rb:129`)

| Change | Delta |            % | Allocated objects | Location                                                                       |
| -----: | ----: | -----------: | ----------------: | ------------------------------------------------------------------------------ |
|    new |    +1 | 0.0% → 20.0% |             0 → 1 | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/concern.rb:136` |

##### `#<Class:0x0000ffff97d450c0>#_app_views_statuses_index_html_erb__2880229808059031940_3136` (`./app/views/statuses/index.html.erb`)

| Change | Delta |    % | Allocated objects | Location                                |
| -----: | ----: | ---: | ----------------: | --------------------------------------- |
| -14.3% |    -3 | 0.1% |           21 → 18 | `./app/views/statuses/index.html.erb:1` |
| -13.0% |    -3 | 0.1% |           23 → 20 | `./app/views/statuses/index.html.erb:2` |

##### `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb:158`)

| Change | Delta |    % | Allocated objects | Location                                                                                                    |
| -----: | ----: | ---: | ----------------: | ----------------------------------------------------------------------------------------------------------- |
|  -8.0% |    -2 | 0.3% |           25 → 23 | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb:157 → 160` |

##### `#<Class:0x0000ffff97d450c0>#_app_views_layouts_application_html_erb__3330320397140266231_3960` (`./app/views/layouts/application.html.erb`)

| Change | Delta |             % | Allocated objects | Location                                      |
| -----: | ----: | ------------: | ----------------: | --------------------------------------------- |
| -14.3% |    -6 | 28.4% → 28.3% |           42 → 36 | `./app/views/layouts/application.html.erb:22` |
| -15.0% |    -3 | 13.5% → 13.4% |           20 → 17 | `./app/views/layouts/application.html.erb:1`  |
| -13.6% |    -3 | 14.9% → 15.0% |           22 → 19 | `./app/views/layouts/application.html.erb:4`  |
| -13.6% |    -3 | 14.9% → 15.0% |           22 → 19 | `./app/views/layouts/application.html.erb:10` |
| -15.0% |    -3 | 13.5% → 13.4% |           20 → 17 | `./app/views/layouts/application.html.erb:12` |

##### `StatusesController#index` (`./app/controllers/statuses_controller.rb:4`)

| Change | Delta |      % | Allocated objects | Location                                     |
| -----: | ----: | -----: | ----------------: | -------------------------------------------- |
| -13.6% |    -3 | 100.0% |           22 → 19 | `./app/controllers/statuses_controller.rb:5` |

### Total allocated objects

#### Regressions

Functions with the largest increase in allocated objects recorded within the function and its callees. Categories account for at least 1.0% of self allocated objects on the base or the current side.

|   Change |  Delta |           % | Allocated objects | Function                                   | Location                                                                                |
| -------: | -----: | ----------: | ----------------: | ------------------------------------------ | --------------------------------------------------------------------------------------- |
|   +25.4% | +2,140 | 1.5% → 2.2% |    8,435 → 10,575 | `Array#join`                               | `<unknown>`                                                                             |
| +1700.0% |    +34 |       <0.1% |            2 → 36 | `Integer#times`                            | `<internal:numeric>:250`                                                                |
|    +4.1% |    +33 | 0.1% → 0.2% |         801 → 834 | `Rack::Utils.escape`                       | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/utils.rb:40`                                |
|    +4.1% |    +33 | 0.1% → 0.2% |         799 → 832 | `URI.encode_www_form_component`            | `/usr/local/bundle/gems/uri-1.1.3/lib/uri/common.rb:397`                                |
|    +4.1% |    +33 | 0.1% → 0.2% |         796 → 829 | `URI._encode_uri_component`                | `/usr/local/bundle/gems/uri-1.1.3/lib/uri/common.rb:447`                                |
|   +24.1% |    +27 |       <0.1% |         112 → 139 | `String#[]`                                | `<unknown>`                                                                             |
|    +0.6% |     +6 |        0.2% |     1,000 → 1,006 | `ActionDispatch::Cookies::CookieJar#write` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:429` |
|    +0.6% |     +6 |        0.2% |       997 → 1,003 | `Rack::Response::Helpers#set_cookie`       | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/response.rb:270`                            |
|    +0.6% |     +6 |        0.2% |         986 → 992 | `Rack::Utils.set_cookie_header`            | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/utils.rb:376`                               |
|    +0.1% |     +3 |        0.5% |     2,557 → 2,560 | `Kernel.require`                           | `<unknown>`                                                                             |
|    +4.3% |     +3 |       <0.1% |           69 → 72 | `Module#include`                           | `<unknown>`                                                                             |
|    +0.2% |     +2 |        0.2% |     1,029 → 1,031 | `Thread::Mutex#synchronize`                | `<unknown>`                                                                             |
|    +0.1% |     +2 |        0.4% |     2,006 → 2,008 | `<top (required)>`                         | `/usr/local/bundle/gems/useragent-0.16.11/lib/useragent.rb`                             |
|    +0.1% |     +2 |        0.4% |     1,948 → 1,950 | `<top (required)>`                         | `/usr/local/bundle/gems/useragent-0.16.11/lib/user_agent.rb`                            |
|    +0.1% |     +2 |        0.3% |     1,574 → 1,576 | `<top (required)>`                         | `/usr/local/bundle/gems/useragent-0.16.11/lib/user_agent/browsers.rb`                   |
|    +5.7% |     +2 |       <0.1% |           35 → 37 | `<top (required)>`                         | `/usr/local/bundle/gems/useragent-0.16.11/lib/user_agent/browsers/base.rb`              |
|    +5.9% |     +2 |       <0.1% |           34 → 36 | `<class:UserAgent>`                        | `/usr/local/bundle/gems/useragent-0.16.11/lib/user_agent/browsers/base.rb:1`            |
|    +6.7% |     +2 |       <0.1% |           30 → 32 | `<module:Browsers>`                        | `/usr/local/bundle/gems/useragent-0.16.11/lib/user_agent/browsers/base.rb:2`            |
|    +8.7% |     +2 |       <0.1% |           23 → 25 | `<class:Base>`                             | `/usr/local/bundle/gems/useragent-0.16.11/lib/user_agent/browsers/base.rb:3`            |
|    +0.4% |     +2 |        0.1% |         518 → 520 | `ActionView::Template#compile!`            | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb:424`               |

##### Native

| Change |  Delta |           % | Allocated objects | Function                    | Location    |
| -----: | -----: | ----------: | ----------------: | --------------------------- | ----------- |
| +25.4% | +2,140 | 1.5% → 2.2% |    8,435 → 10,575 | `Array#join`                | `<unknown>` |
| +24.1% |    +27 |       <0.1% |         112 → 139 | `String#[]`                 | `<unknown>` |
|  +0.1% |     +3 |        0.5% |     2,557 → 2,560 | `Kernel.require`            | `<unknown>` |
|  +4.3% |     +3 |       <0.1% |           69 → 72 | `Module#include`            | `<unknown>` |
|  +0.2% |     +2 |        0.2% |     1,029 → 1,031 | `Thread::Mutex#synchronize` | `<unknown>` |
| +16.7% |     +2 |       <0.1% |           12 → 14 | `String#==`                 | `<unknown>` |
| +10.0% |     +2 |       <0.1% |           20 → 22 | `Array#include?`            | `<unknown>` |
| +33.3% |     +2 |       <0.1% |             6 → 8 | `String#to_sym`             | `<unknown>` |

##### Third-party

| Change | Delta |           % | Allocated objects | Function                                   | Location                                                                                |
| -----: | ----: | ----------: | ----------------: | ------------------------------------------ | --------------------------------------------------------------------------------------- |
|  +4.1% |   +33 | 0.1% → 0.2% |         801 → 834 | `Rack::Utils.escape`                       | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/utils.rb:40`                                |
|  +4.1% |   +33 | 0.1% → 0.2% |         799 → 832 | `URI.encode_www_form_component`            | `/usr/local/bundle/gems/uri-1.1.3/lib/uri/common.rb:397`                                |
|  +4.1% |   +33 | 0.1% → 0.2% |         796 → 829 | `URI._encode_uri_component`                | `/usr/local/bundle/gems/uri-1.1.3/lib/uri/common.rb:447`                                |
|  +0.6% |    +6 |        0.2% |     1,000 → 1,006 | `ActionDispatch::Cookies::CookieJar#write` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:429` |
|  +0.6% |    +6 |        0.2% |       997 → 1,003 | `Rack::Response::Helpers#set_cookie`       | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/response.rb:270`                            |
|  +0.6% |    +6 |        0.2% |         986 → 992 | `Rack::Utils.set_cookie_header`            | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/utils.rb:376`                               |
|  +0.1% |    +2 |        0.4% |     2,006 → 2,008 | `<top (required)>`                         | `/usr/local/bundle/gems/useragent-0.16.11/lib/useragent.rb`                             |
|  +0.1% |    +2 |        0.4% |     1,948 → 1,950 | `<top (required)>`                         | `/usr/local/bundle/gems/useragent-0.16.11/lib/user_agent.rb`                            |
|  +0.1% |    +2 |        0.3% |     1,574 → 1,576 | `<top (required)>`                         | `/usr/local/bundle/gems/useragent-0.16.11/lib/user_agent/browsers.rb`                   |
|  +5.7% |    +2 |       <0.1% |           35 → 37 | `<top (required)>`                         | `/usr/local/bundle/gems/useragent-0.16.11/lib/user_agent/browsers/base.rb`              |
|  +5.9% |    +2 |       <0.1% |           34 → 36 | `<class:UserAgent>`                        | `/usr/local/bundle/gems/useragent-0.16.11/lib/user_agent/browsers/base.rb:1`            |
|  +6.7% |    +2 |       <0.1% |           30 → 32 | `<module:Browsers>`                        | `/usr/local/bundle/gems/useragent-0.16.11/lib/user_agent/browsers/base.rb:2`            |
|  +8.7% |    +2 |       <0.1% |           23 → 25 | `<class:Base>`                             | `/usr/local/bundle/gems/useragent-0.16.11/lib/user_agent/browsers/base.rb:3`            |
|  +0.4% |    +2 |        0.1% |         518 → 520 | `ActionView::Template#compile!`            | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb:424`               |
|  +0.4% |    +2 |        0.1% |         516 → 518 | `ActionView::Template#instrument`          | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb:584 → 585`         |
|  +0.4% |    +2 |        0.1% |         506 → 508 | `ActionView::Template#compile`             | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb:506 → 507`         |
|  +0.5% |    +2 |        0.1% |         441 → 443 | `ActionView::Template#compiled_source`     | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb:449`               |
|  +0.5% |    +2 |        0.1% |         380 → 382 | `ActionView::Template::Handlers::ERB#call` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template/handlers/erb.rb:65`   |
| +18.2% |    +2 |       <0.1% |           11 → 13 | `Mime::Type#==`                            | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/mime_type.rb:297`     |
|  +0.5% |    +1 |       <0.1% |         197 → 198 | `Rails::Application#env_config`            | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/application.rb:319 → 315`              |

#### Improvements

Functions with the largest decrease in allocated objects recorded within the function and its callees. Categories account for at least 1.0% of self allocated objects on the base or the current side.

| Change |   Delta |             % | Allocated objects | Function                                 | Location                                                                                       |
| -----: | ------: | ------------: | ----------------: | ---------------------------------------- | ---------------------------------------------------------------------------------------------- |
| -13.0% | -71,207 |        100.0% | 549,426 → 478,219 | `block in <main>`                        | `./stackprof.rb:17`                                                                            |
| -13.0% | -71,207 |        100.0% | 549,426 → 478,219 | `StackProf.run`                          | `<unknown>`                                                                                    |
| -13.0% | -71,207 |        100.0% | 549,426 → 478,219 | `<main>`                                 | `./stackprof.rb`                                                                               |
| -13.0% | -71,207 |        100.0% | 549,425 → 478,218 | `Kernel#load`                            | `<unknown>`                                                                                    |
| -13.0% | -71,207 |        100.0% | 549,406 → 478,199 | `<top (required)>`                       | `./profile.rb`                                                                                 |
| -13.0% | -71,207 |        100.0% | 549,426 → 478,219 | `ActiveSupport::Callbacks#run_callbacks` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb:97`                |
| -13.0% | -71,172 |         99.8% | 548,489 → 477,317 | `Rails::Engine#call`                     | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb:532`                                |
| -13.0% | -71,161 | 99.8% → 99.7% | 548,168 → 477,007 | `ActionDispatch::AssumeSSL#call`         | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb:18`      |
| -13.0% | -71,161 | 99.8% → 99.7% | 548,167 → 477,006 | `ActionDispatch::SSL#call`               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:88`             |
| -13.0% | -71,149 | 99.8% → 99.7% | 548,065 → 476,916 | `Rack::Sendfile#call`                    | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`                                   |
| -13.0% | -71,149 | 99.8% → 99.7% | 548,062 → 476,913 | `ActionDispatch::Static#call`            | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:26`          |
| -13.0% | -70,971 |         99.6% | 547,371 → 476,400 | `ActionDispatch::Executor#call`          | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb:13`        |
| -13.0% | -70,933 | 99.5% → 99.4% | 546,501 → 475,568 | `Rack::Runtime#call`                     | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`                                     |
| -13.0% | -70,930 | 99.5% → 99.4% | 546,472 → 475,542 | `Rack::MethodOverride#call`              | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19`                             |
| -13.0% | -70,930 | 99.5% → 99.4% | 546,468 → 475,538 | `ActionDispatch::RequestId#call`         | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:31`      |
| -13.0% | -70,900 |         99.4% | 546,252 → 475,352 | `ActionDispatch::RemoteIp#call`          | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb:95`       |
| -13.0% | -70,891 |         99.4% | 546,184 → 475,293 | `Rails::Rack::SilenceRequest#call`       | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb:27`                   |
| -13.0% | -70,891 |         99.4% | 546,183 → 475,292 | `Rails::Rack::Logger#call`               | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:20`                            |
| -13.0% | -70,888 |         99.4% | 546,150 → 475,262 | `Rails::Rack::Logger#call_app`           | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:33`                            |
| -13.0% | -70,837 |         99.3% | 545,729 → 474,892 | `ActionDispatch::ShowExceptions#call`    | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb:31` |

##### Native

| Change |   Delta |             % | Allocated objects | Function                              | Location    |
| -----: | ------: | ------------: | ----------------: | ------------------------------------- | ----------- |
| -13.0% | -71,207 |        100.0% | 549,426 → 478,219 | `StackProf.run`                       | `<unknown>` |
| -13.0% | -71,207 |        100.0% | 549,425 → 478,218 | `Kernel#load`                         | `<unknown>` |
| -13.1% | -69,900 | 97.2% → 97.1% | 534,199 → 464,299 | `Kernel#public_send`                  | `<unknown>` |
| -15.0% | -30,875 | 37.5% → 36.6% | 205,926 → 175,051 | `Integer#upto`                        | `<unknown>` |
| -14.9% |  -9,608 | 11.8% → 11.5% |   64,660 → 55,052 | `Kernel#catch`                        | `<unknown>` |
| -15.0% |  -8,723 | 10.6% → 10.3% |   58,187 → 49,464 | `Enumerable#map`                      | `<unknown>` |
| -14.7% |  -7,815 |   9.7% → 9.5% |   53,166 → 45,351 | `Hash#each`                           | `<unknown>` |
| -15.0% |  -6,000 |   7.3% → 7.1% |   40,003 → 34,003 | `Module#extend_object`                | `<unknown>` |
| -15.0% |  -6,000 |   7.3% → 7.1% |   40,003 → 34,003 | `Kernel#extend`                       | `<unknown>` |
| -15.0% |  -6,000 |   7.3% → 7.1% |   40,006 → 34,006 | `Nokogiri::XML::Node#children`        | `<unknown>` |
| -63.4% |  -4,410 |   1.3% → 0.5% |     6,953 → 2,543 | `String#gsub!`                        | `<unknown>` |
| -15.0% |  -3,300 |   4.0% → 3.9% |   22,002 → 18,702 | `Nokogiri::XML::Node#attribute_nodes` | `<unknown>` |
| -15.0% |  -3,000 |          3.6% |   20,010 → 17,010 | `Nokogiri::HTML4::Document.new`       | `<unknown>` |
| -14.9% |  -2,991 |          3.6% |   20,054 → 17,063 | `String#split`                        | `<unknown>` |
| -14.4% |  -2,855 |   3.6% → 3.5% |   19,825 → 16,970 | `Class#new`                           | `<unknown>` |
| -15.0% |  -2,814 |   3.4% → 3.3% |   18,734 → 15,920 | `String.new`                          | `<unknown>` |
| -15.0% |  -2,796 |   3.4% → 3.3% |   18,647 → 15,851 | `Kernel#dup`                          | `<unknown>` |
| -15.0% |  -2,700 |   3.3% → 3.2% |   18,000 → 15,300 | `Nokogiri::XML::Node#node_name`       | `<unknown>` |
| -14.9% |  -2,400 |          2.9% |   16,077 → 13,677 | `String#gsub`                         | `<unknown>` |
| -15.0% |  -2,139 |   2.6% → 2.5% |   14,232 → 12,093 | `Hash#merge`                          | `<unknown>` |

##### Third-party

| Change |   Delta |             % | Allocated objects | Function                                     | Location                                                                                        |
| -----: | ------: | ------------: | ----------------: | -------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| -13.0% | -71,207 |        100.0% | 549,426 → 478,219 | `ActiveSupport::Callbacks#run_callbacks`     | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb:97`                 |
| -13.0% | -71,172 |         99.8% | 548,489 → 477,317 | `Rails::Engine#call`                         | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb:532`                                 |
| -13.0% | -71,161 | 99.8% → 99.7% | 548,168 → 477,007 | `ActionDispatch::AssumeSSL#call`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb:18`       |
| -13.0% | -71,161 | 99.8% → 99.7% | 548,167 → 477,006 | `ActionDispatch::SSL#call`                   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:88`              |
| -13.0% | -71,149 | 99.8% → 99.7% | 548,065 → 476,916 | `Rack::Sendfile#call`                        | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`                                    |
| -13.0% | -71,149 | 99.8% → 99.7% | 548,062 → 476,913 | `ActionDispatch::Static#call`                | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:26`           |
| -13.0% | -70,971 |         99.6% | 547,371 → 476,400 | `ActionDispatch::Executor#call`              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb:13`         |
| -13.0% | -70,933 | 99.5% → 99.4% | 546,501 → 475,568 | `Rack::Runtime#call`                         | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`                                      |
| -13.0% | -70,930 | 99.5% → 99.4% | 546,472 → 475,542 | `Rack::MethodOverride#call`                  | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19`                              |
| -13.0% | -70,930 | 99.5% → 99.4% | 546,468 → 475,538 | `ActionDispatch::RequestId#call`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:31`       |
| -13.0% | -70,900 |         99.4% | 546,252 → 475,352 | `ActionDispatch::RemoteIp#call`              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb:95`        |
| -13.0% | -70,891 |         99.4% | 546,184 → 475,293 | `Rails::Rack::SilenceRequest#call`           | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb:27`                    |
| -13.0% | -70,891 |         99.4% | 546,183 → 475,292 | `Rails::Rack::Logger#call`                   | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:20`                             |
| -13.0% | -70,888 |         99.4% | 546,150 → 475,262 | `Rails::Rack::Logger#call_app`               | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:33`                             |
| -13.0% | -70,837 |         99.3% | 545,729 → 474,892 | `ActionDispatch::ShowExceptions#call`        | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb:31`  |
| -13.0% | -70,837 |         99.3% | 545,728 → 474,891 | `ActionDispatch::DebugExceptions#call`       | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb:30` |
| -13.0% | -70,837 |         99.3% | 545,726 → 474,889 | `ActionDispatch::Callbacks#call`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb:28`        |
| -13.0% | -70,837 |         99.3% | 545,719 → 474,882 | `ActionDispatch::Cookies#call`               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:706`         |
| -13.0% | -70,825 |         99.1% | 544,579 → 473,754 | `Rack::Session::Abstract::Persisted#call`    | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267`                 |
| -13.0% | -70,825 |         99.1% | 544,578 → 473,753 | `Rack::Session::Abstract::Persisted#context` | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:271`                 |

##### Ours

| Change |   Delta |             % | Allocated objects | Function                                                                                        | Location                                     |
| -----: | ------: | ------------: | ----------------: | ----------------------------------------------------------------------------------------------- | -------------------------------------------- |
| -13.0% | -71,207 |        100.0% | 549,426 → 478,219 | `block in <main>`                                                                               | `./stackprof.rb:17`                          |
| -13.0% | -71,207 |        100.0% | 549,426 → 478,219 | `<main>`                                                                                        | `./stackprof.rb`                             |
| -13.0% | -71,207 |        100.0% | 549,406 → 478,199 | `<top (required)>`                                                                              | `./profile.rb`                               |
| -13.1% | -69,483 | 96.7% → 96.5% | 531,114 → 461,631 | `#<Class:0x0000ffff97d450c0>#_app_views_statuses_index_html_erb__2880229808059031940_3136`      | `./app/views/statuses/index.html.erb`        |
| -13.5% |    -417 |          0.6% |     3,082 → 2,665 | `#<Class:0x0000ffff97d450c0>#_app_views_layouts_application_html_erb__3330320397140266231_3960` | `./app/views/layouts/application.html.erb`   |
| -13.0% |      -3 |         <0.1% |           23 → 20 | `StatusesController#index`                                                                      | `./app/controllers/statuses_controller.rb:4` |

#### Callers

Callers with the largest change in contribution to each function's total allocated objects. Inlining can make caller attribution imprecise.

##### `Array#join` (`<unknown>`)

| Change |  Delta |             % | Allocated objects | Caller                                                            | Location                                                                                                               |
| -----: | -----: | ------------: | ----------------: | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
|    new | +3,400 |  0.0% → 32.2% |         0 → 3,400 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`   | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb:15`      |
| -15.0% |   -600 | 47.4% → 32.2% |     4,000 → 3,400 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb:12 → 10` |
| -15.0% |   -324 | 25.6% → 17.4% |     2,160 → 1,836 | `ActionDispatch::Journey::Format#evaluate`                        | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb:39`                                   |
| -15.0% |   -300 | 23.7% → 16.1% |     2,000 → 1,700 | `Nokogiri::XML::NodeSet#to_html`                                  | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:343`                            |
| -15.0% |    -15 |   1.2% → 0.8% |          100 → 85 | `ActiveSupport::CachingKeyGenerator#generate_key`                 | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/key_generator.rb:62`                                    |

##### `Integer#times` (`<internal:numeric>:250`)

| Change | Delta |            % | Allocated objects | Caller                                                          | Location                                                                                                          |
| -----: | ----: | -----------: | ----------------: | --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
|    new |   +34 | 0.0% → 94.4% |            0 → 34 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb:15` |

##### `Rack::Utils.escape` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/utils.rb:40`)

| Change | Delta |      % | Allocated objects | Caller                          | Location                                                  |
| -----: | ----: | -----: | ----------------: | ------------------------------- | --------------------------------------------------------- |
|  +4.1% |   +33 | 100.0% |         801 → 834 | `Rack::Utils.set_cookie_header` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/utils.rb:376` |

##### `URI.encode_www_form_component` (`/usr/local/bundle/gems/uri-1.1.3/lib/uri/common.rb:397`)

| Change | Delta |      % | Allocated objects | Caller               | Location                                                 |
| -----: | ----: | -----: | ----------------: | -------------------- | -------------------------------------------------------- |
|  +4.1% |   +33 | 100.0% |         799 → 832 | `Rack::Utils.escape` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/utils.rb:40` |

##### `URI._encode_uri_component` (`/usr/local/bundle/gems/uri-1.1.3/lib/uri/common.rb:447`)

| Change | Delta |      % | Allocated objects | Caller                          | Location                                                 |
| -----: | ----: | -----: | ----------------: | ------------------------------- | -------------------------------------------------------- |
|  +4.1% |   +33 | 100.0% |         796 → 829 | `URI.encode_www_form_component` | `/usr/local/bundle/gems/uri-1.1.3/lib/uri/common.rb:397` |

##### `String#[]` (`<unknown>`)

| Change | Delta |             % | Allocated objects | Caller                                                          | Location                                                                                                          |
| -----: | ----: | ------------: | ----------------: | --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
|    new |   +30 |  0.0% → 21.6% |            0 → 30 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb:15` |
| -15.0% |    -3 | 17.9% → 12.2% |           20 → 17 | `ActionView::Helpers::AssetUrlHelper#asset_path`                | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_url_helper.rb:187`                         |

##### `ActionDispatch::Cookies::CookieJar#write` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:429`)

| Change | Delta |      % | Allocated objects | Caller                         | Location                                                                                |
| -----: | ----: | -----: | ----------------: | ------------------------------ | --------------------------------------------------------------------------------------- |
|  +0.6% |    +6 | 100.0% |     1,000 → 1,006 | `ActionDispatch::Cookies#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:706` |
|  +0.6% |    +6 | 100.0% |     1,000 → 1,006 | `Hash#each`                    | `<unknown>`                                                                             |

##### `Rack::Response::Helpers#set_cookie` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/response.rb:270`)

| Change | Delta |      % | Allocated objects | Caller                                     | Location                                                                                |
| -----: | ----: | -----: | ----------------: | ------------------------------------------ | --------------------------------------------------------------------------------------- |
|  +0.6% |    +6 | 100.0% |       997 → 1,003 | `ActionDispatch::Cookies::CookieJar#write` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:429` |

##### `Rack::Utils.set_cookie_header` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/utils.rb:376`)

| Change | Delta |             % | Allocated objects | Caller                               | Location                                                     |
| -----: | ----: | ------------: | ----------------: | ------------------------------------ | ------------------------------------------------------------ |
|  +4.1% |   +33 | 81.3% → 84.2% |         802 → 835 | `Array#map`                          | `<internal:array>:237`                                       |
|  +0.6% |    +6 |        100.0% |         986 → 992 | `Rack::Response::Helpers#set_cookie` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/response.rb:270` |

##### `Kernel.require` (`<unknown>`)

| Change | Delta |      % | Allocated objects | Caller                                | Location                                       |
| -----: | ----: | -----: | ----------------: | ------------------------------------- | ---------------------------------------------- |
|  +0.1% |    +9 | 305.3% |     7,806 → 7,815 | `block (2 levels) in replace_require` | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb:73` |

##### `Module#include` (`<unknown>`)

|  Change | Delta |             % | Allocated objects | Caller                      | Location                                                                                 |
| ------: | ----: | ------------: | ----------------: | --------------------------- | ---------------------------------------------------------------------------------------- |
| +100.0% |    +2 |   2.9% → 5.6% |             2 → 4 | `<class:Base>`              | `/usr/local/bundle/gems/useragent-0.16.11/lib/user_agent/browsers/base.rb:3`             |
|   +1.6% |    +1 | 92.8% → 90.3% |           64 → 65 | `<class:CurrentAttributes>` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/current_attributes.rb:93` |

##### `Thread::Mutex#synchronize` (`<unknown>`)

| Change | Delta |             % | Allocated objects | Caller                          | Location                                                                  |
| -----: | ----: | ------------: | ----------------: | ------------------------------- | ------------------------------------------------------------------------- |
|  +0.4% |    +2 | 50.3% → 50.4% |         518 → 520 | `ActionView::Template#compile!` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb:424` |

##### `<top (required)>` (`/usr/local/bundle/gems/useragent-0.16.11/lib/useragent.rb`)

| Change | Delta |      % | Allocated objects | Caller           | Location    |
| -----: | ----: | -----: | ----------------: | ---------------- | ----------- |
|  +0.1% |    +2 | 100.0% |     2,006 → 2,008 | `Kernel.require` | `<unknown>` |

##### `<top (required)>` (`/usr/local/bundle/gems/useragent-0.16.11/lib/user_agent.rb`)

| Change | Delta |      % | Allocated objects | Caller           | Location    |
| -----: | ----: | -----: | ----------------: | ---------------- | ----------- |
|  +0.1% |    +2 | 100.0% |     1,948 → 1,950 | `Kernel.require` | `<unknown>` |

##### `<top (required)>` (`/usr/local/bundle/gems/useragent-0.16.11/lib/user_agent/browsers.rb`)

| Change | Delta |      % | Allocated objects | Caller           | Location    |
| -----: | ----: | -----: | ----------------: | ---------------- | ----------- |
|  +0.1% |    +2 | 100.0% |     1,574 → 1,576 | `Kernel.require` | `<unknown>` |

##### `<top (required)>` (`/usr/local/bundle/gems/useragent-0.16.11/lib/user_agent/browsers/base.rb`)

| Change | Delta |      % | Allocated objects | Caller           | Location    |
| -----: | ----: | -----: | ----------------: | ---------------- | ----------- |
|  +5.7% |    +2 | 100.0% |           35 → 37 | `Kernel.require` | `<unknown>` |

##### `<class:UserAgent>` (`/usr/local/bundle/gems/useragent-0.16.11/lib/user_agent/browsers/base.rb:1`)

| Change | Delta |      % | Allocated objects | Caller             | Location                                                                   |
| -----: | ----: | -----: | ----------------: | ------------------ | -------------------------------------------------------------------------- |
|  +5.9% |    +2 | 100.0% |           34 → 36 | `<top (required)>` | `/usr/local/bundle/gems/useragent-0.16.11/lib/user_agent/browsers/base.rb` |

##### `<module:Browsers>` (`/usr/local/bundle/gems/useragent-0.16.11/lib/user_agent/browsers/base.rb:2`)

| Change | Delta |      % | Allocated objects | Caller              | Location                                                                     |
| -----: | ----: | -----: | ----------------: | ------------------- | ---------------------------------------------------------------------------- |
|  +6.7% |    +2 | 100.0% |           30 → 32 | `<class:UserAgent>` | `/usr/local/bundle/gems/useragent-0.16.11/lib/user_agent/browsers/base.rb:1` |

##### `<class:Base>` (`/usr/local/bundle/gems/useragent-0.16.11/lib/user_agent/browsers/base.rb:3`)

| Change | Delta |      % | Allocated objects | Caller              | Location                                                                     |
| -----: | ----: | -----: | ----------------: | ------------------- | ---------------------------------------------------------------------------- |
|  +8.7% |    +2 | 100.0% |           23 → 25 | `<module:Browsers>` | `/usr/local/bundle/gems/useragent-0.16.11/lib/user_agent/browsers/base.rb:2` |

##### `ActionView::Template#compile!` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb:424`)

| Change | Delta |      % | Allocated objects | Caller                                    | Location                                                                             |
| -----: | ----: | -----: | ----------------: | ----------------------------------------- | ------------------------------------------------------------------------------------ |
|  +0.4% |    +2 | 100.0% |         518 → 520 | `Thread::Mutex#synchronize`               | `<unknown>`                                                                          |
|  +0.4% |    +2 |  97.9% |         507 → 509 | `ActiveSupport::Notifications.instrument` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb:208` |
|  +0.4% |    +2 | 100.0% |         518 → 520 | `ActionView::Template#render`             | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb:271`            |

##### `String#==` (`<unknown>`)

| Change | Delta |      % | Allocated objects | Caller           | Location    |
| -----: | ----: | -----: | ----------------: | ---------------- | ----------- |
| +16.7% |    +2 | 100.0% |           12 → 14 | `Array#include?` | `<unknown>` |

##### `Array#include?` (`<unknown>`)

| Change | Delta |             % | Allocated objects | Caller                                     | Location                                                                              |
| -----: | ----: | ------------: | ----------------: | ------------------------------------------ | ------------------------------------------------------------------------------------- |
| +16.7% |    +2 | 60.0% → 63.6% |           12 → 14 | `ActionView::Template::Handlers::ERB#call` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template/handlers/erb.rb:65` |

##### `String#to_sym` (`<unknown>`)

| Change | Delta |      % | Allocated objects | Caller          | Location                                                                            |
| -----: | ----: | -----: | ----------------: | --------------- | ----------------------------------------------------------------------------------- |
| +33.3% |    +2 | 100.0% |             6 → 8 | `Mime::Type#==` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/mime_type.rb:297` |

##### `ActionView::Template#instrument` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb:585`)

| Change | Delta |      % | Allocated objects | Caller                          | Location                                                                  |
| -----: | ----: | -----: | ----------------: | ------------------------------- | ------------------------------------------------------------------------- |
|  +0.4% |    +2 | 100.0% |         516 → 518 | `ActionView::Template#compile!` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb:424` |

##### `ActionView::Template#compile` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb:507`)

| Change | Delta |      % | Allocated objects | Caller                          | Location                                                                  |
| -----: | ----: | -----: | ----------------: | ------------------------------- | ------------------------------------------------------------------------- |
|  +0.4% |    +2 | 100.0% |         506 → 508 | `ActionView::Template#compile!` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb:424` |

##### `ActionView::Template#compiled_source` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb:449`)

| Change | Delta |      % | Allocated objects | Caller                         | Location                                                                        |
| -----: | ----: | -----: | ----------------: | ------------------------------ | ------------------------------------------------------------------------------- |
|  +0.5% |    +2 | 100.0% |         441 → 443 | `ActionView::Template#compile` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb:506 → 507` |

##### `ActionView::Template::Handlers::ERB#call` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template/handlers/erb.rb:65`)

| Change | Delta |      % | Allocated objects | Caller                                 | Location                                                                  |
| -----: | ----: | -----: | ----------------: | -------------------------------------- | ------------------------------------------------------------------------- |
|  +0.5% |    +2 | 100.0% |         380 → 382 | `ActionView::Template#compiled_source` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb:449` |

##### `Mime::Type#==` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/mime_type.rb:297`)

| Change | Delta |             % | Allocated objects | Caller       | Location    |
| -----: | ----: | ------------: | ----------------: | ------------ | ----------- |
| +28.6% |    +2 | 63.6% → 69.2% |             7 → 9 | `Array#any?` | `<unknown>` |
| +18.2% |    +2 |        100.0% |           11 → 13 | `String#==`  | `<unknown>` |

##### `Rails::Application#env_config` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/application.rb:315`)

| Change | Delta |      % | Allocated objects | Caller                        | Location                                                        |
| -----: | ----: | -----: | ----------------: | ----------------------------- | --------------------------------------------------------------- |
|  +0.5% |    +1 | 100.0% |         197 → 198 | `Rails::Engine#build_request` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb:746` |

##### `block in <main>` (`./stackprof.rb:17`)

| Change |   Delta |      % | Allocated objects | Caller          | Location    |
| -----: | ------: | -----: | ----------------: | --------------- | ----------- |
| -13.0% | -71,207 | 100.0% | 549,426 → 478,219 | `StackProf.run` | `<unknown>` |

##### `StackProf.run` (`<unknown>`)

| Change |   Delta |      % | Allocated objects | Caller   | Location         |
| -----: | ------: | -----: | ----------------: | -------- | ---------------- |
| -13.0% | -71,207 | 100.0% | 549,426 → 478,219 | `<main>` | `./stackprof.rb` |

##### `Kernel#load` (`<unknown>`)

| Change |   Delta |      % | Allocated objects | Caller            | Location            |
| -----: | ------: | -----: | ----------------: | ----------------- | ------------------- |
| -13.0% | -71,207 | 100.0% | 549,425 → 478,218 | `block in <main>` | `./stackprof.rb:17` |

##### `<top (required)>` (`./profile.rb`)

| Change |   Delta |      % | Allocated objects | Caller        | Location    |
| -----: | ------: | -----: | ----------------: | ------------- | ----------- |
| -13.0% | -71,207 | 100.0% | 549,406 → 478,199 | `Kernel#load` | `<unknown>` |

##### `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb:97`)

| Change |   Delta |     % | Allocated objects | Caller                                         | Location                                                                                 |
| -----: | ------: | ----: | ----------------: | ---------------------------------------------- | ---------------------------------------------------------------------------------------- |
| -13.0% | -70,837 | 99.3% | 545,724 → 474,887 | `ActionDispatch::Callbacks#call`               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb:28` |
| -13.0% | -70,373 | 98.4% | 540,823 → 470,450 | `AbstractController::Callbacks#process_action` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb:265`       |
|  -2.2% |     -14 |  0.1% |         645 → 631 | `ActiveSupport::ExecutionWrapper#complete`     | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb:141` |
| -10.1% |     -12 | <0.1% |         119 → 107 | `ActiveSupport::ExecutionWrapper#run`          | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb:127` |

##### `Rails::Engine#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb:532`)

| Change |   Delta |      % | Allocated objects | Caller             | Location       |
| -----: | ------: | -----: | ----------------: | ------------------ | -------------- |
| -13.0% | -71,172 | 100.0% | 548,489 → 477,317 | `<top (required)>` | `./profile.rb` |

##### `ActionDispatch::AssumeSSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb:18`)

| Change |   Delta |      % | Allocated objects | Caller               | Location                                                        |
| -----: | ------: | -----: | ----------------: | -------------------- | --------------------------------------------------------------- |
| -13.0% | -71,161 | 100.0% | 548,168 → 477,007 | `Rails::Engine#call` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb:532` |

##### `ActionDispatch::SSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:88`)

| Change |   Delta |      % | Allocated objects | Caller                           | Location                                                                                  |
| -----: | ------: | -----: | ----------------: | -------------------------------- | ----------------------------------------------------------------------------------------- |
| -13.0% | -71,161 | 100.0% | 548,167 → 477,006 | `ActionDispatch::AssumeSSL#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb:18` |
| -10.9% |      -6 |  <0.1% |           55 → 49 | `Kernel#tap`                     | `<internal:kernel>:89`                                                                    |

##### `Rack::Sendfile#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`)

| Change |   Delta |      % | Allocated objects | Caller                     | Location                                                                           |
| -----: | ------: | -----: | ----------------: | -------------------------- | ---------------------------------------------------------------------------------- |
| -13.0% | -71,149 | 100.0% | 548,065 → 476,916 | `ActionDispatch::SSL#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:88` |

##### `ActionDispatch::Static#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:26`)

| Change |   Delta |      % | Allocated objects | Caller                | Location                                                     |
| -----: | ------: | -----: | ----------------: | --------------------- | ------------------------------------------------------------ |
| -13.0% | -71,149 | 100.0% | 548,062 → 476,913 | `Rack::Sendfile#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130` |

##### `ActionDispatch::Executor#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb:13`)

| Change |   Delta |     % | Allocated objects | Caller                        | Location                                                                              |
| -----: | ------: | ----: | ----------------: | ----------------------------- | ------------------------------------------------------------------------------------- |
| -13.0% | -70,957 | 99.9% | 546,723 → 475,766 | `ActionDispatch::Static#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:26` |
|  -2.2% |     -14 |  0.1% |         648 → 634 | `Rack::BodyProxy#close`       | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb:28`                         |

##### `Rack::Runtime#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`)

| Change |   Delta |      % | Allocated objects | Caller                          | Location                                                                                |
| -----: | ------: | -----: | ----------------: | ------------------------------- | --------------------------------------------------------------------------------------- |
| -13.0% | -70,933 | 100.0% | 546,501 → 475,568 | `ActionDispatch::Executor#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb:13` |

##### `Rack::MethodOverride#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19`)

| Change |   Delta |      % | Allocated objects | Caller               | Location                                                   |
| -----: | ------: | -----: | ----------------: | -------------------- | ---------------------------------------------------------- |
| -13.0% | -70,930 | 100.0% | 546,472 → 475,542 | `Rack::Runtime#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22` |

##### `ActionDispatch::RequestId#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:31`)

| Change |   Delta |      % | Allocated objects | Caller                      | Location                                                           |
| -----: | ------: | -----: | ----------------: | --------------------------- | ------------------------------------------------------------------ |
| -13.0% | -70,930 | 100.0% | 546,468 → 475,538 | `Rack::MethodOverride#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19` |

##### `ActionDispatch::RemoteIp#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb:95`)

| Change |   Delta |      % | Allocated objects | Caller                           | Location                                                                                  |
| -----: | ------: | -----: | ----------------: | -------------------------------- | ----------------------------------------------------------------------------------------- |
| -13.0% | -70,900 | 100.0% | 546,252 → 475,352 | `ActionDispatch::RequestId#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:31` |

##### `Rails::Rack::SilenceRequest#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb:27`)

| Change |   Delta |      % | Allocated objects | Caller                          | Location                                                                                 |
| -----: | ------: | -----: | ----------------: | ------------------------------- | ---------------------------------------------------------------------------------------- |
| -13.0% | -70,891 | 100.0% | 546,184 → 475,293 | `ActionDispatch::RemoteIp#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb:95` |

##### `Rails::Rack::Logger#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:20`)

| Change |   Delta |      % | Allocated objects | Caller                             | Location                                                                     |
| -----: | ------: | -----: | ----------------: | ---------------------------------- | ---------------------------------------------------------------------------- |
| -13.0% | -70,891 | 100.0% | 546,183 → 475,292 | `Rails::Rack::SilenceRequest#call` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb:27` |

##### `Rails::Rack::Logger#call_app` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:33`)

| Change |   Delta |      % | Allocated objects | Caller                     | Location                                                            |
| -----: | ------: | -----: | ----------------: | -------------------------- | ------------------------------------------------------------------- |
| -13.0% | -70,873 | 100.0% | 546,028 → 475,155 | `Rails::Rack::Logger#call` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:20` |
| -12.3% |     -15 |  <0.1% |         122 → 107 | `Rack::BodyProxy#close`    | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb:28`       |

##### `ActionDispatch::ShowExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb:31`)

| Change |   Delta |      % | Allocated objects | Caller                         | Location                                                            |
| -----: | ------: | -----: | ----------------: | ------------------------------ | ------------------------------------------------------------------- |
| -13.0% | -70,837 | 100.0% | 545,729 → 474,892 | `Rails::Rack::Logger#call_app` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:33` |

##### `Kernel#public_send` (`<unknown>`)

| Change |   Delta |             % | Allocated objects | Caller                                                            | Location                                                                               |
| -----: | ------: | ------------: | ----------------: | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| -13.1% | -69,900 |        100.0% | 534,198 → 464,298 | `ActionView::Base#_run`                                           | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb:264`                  |
|  -6.7% |  -8,145 | 22.8% → 24.5% | 121,719 → 113,574 | `ActionView::Helpers::NumberHelper#delegate_number_helper_method` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb:130` |

##### `Integer#upto` (`<unknown>`)

| Change |   Delta |      % | Allocated objects | Caller                        | Location                                                                                    |
| -----: | ------: | -----: | ----------------: | ----------------------------- | ------------------------------------------------------------------------------------------- |
| -15.0% | -34,175 | 110.7% | 227,936 → 193,761 | `Nokogiri::XML::NodeSet#each` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233` |

##### `Kernel#catch` (`<unknown>`)

| Change |  Delta |             % | Allocated objects | Caller                                                            | Location                                                                         |
| -----: | -----: | ------------: | ----------------: | ----------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| -15.0% | -9,600 | 99.1% → 98.9% |   64,054 → 54,454 | `I18n::Base#translate_key`                                        | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:422`                             |
| -15.0% | -4,800 | 49.6% → 49.5% |   32,045 → 27,245 | `I18n::Backend::Fallbacks#translate`                              | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`            |
|  -1.3% |     -8 |   0.9% → 1.1% |         606 → 598 | `ActiveSupport::Callbacks::CallbackChain::DefaultTerminator#call` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb:666` |

##### `Enumerable#map` (`<unknown>`)

| Change |  Delta |     % | Allocated objects | Caller                                              | Location                                                                                    |
| -----: | -----: | ----: | ----------------: | --------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| -15.0% | -8,699 | 99.7% |   58,025 → 49,326 | `Nokogiri::XML::NodeSet#to_html`                    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:343` |
| -15.0% | -7,199 | 82.5% |   48,025 → 40,826 | `Nokogiri::XML::NodeSet#each`                       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233` |
| -14.8% |    -24 |  0.3% |         162 → 138 | `ActiveSupport::Notifications::Fanout#build_handle` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/fanout.rb:286` |
| -14.3% |     -6 |  0.1% |           42 → 36 | `Hash#each`                                         | `<unknown>`                                                                                 |

##### `Hash#each` (`<unknown>`)

| Change |  Delta |             % | Allocated objects | Caller                                            | Location                                                                                    |
| -----: | -----: | ------------: | ----------------: | ------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| -15.0% | -7,800 | 97.8% → 97.5% |   52,012 → 44,212 | `Nokogiri::XML::Document#decorate`                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |
| -14.8% |    -12 |          0.2% |           81 → 69 | `ActiveSupport::Notifications::Fanout#groups_for` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/fanout.rb:196` |
| -14.3% |     -6 |          0.1% |           42 → 36 | `Enumerable#map`                                  | `<unknown>`                                                                                 |
|  +0.6% |     +6 |   1.9% → 2.2% |     1,000 → 1,006 | `ActionDispatch::Cookies::CookieJar#write`        | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:429`     |
| -14.3% |     -3 |         <0.1% |           21 → 18 | `ActionView::Base#assign`                         | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb:228`                       |

##### `Module#extend_object` (`<unknown>`)

| Change |  Delta |      % | Allocated objects | Caller          | Location    |
| -----: | -----: | -----: | ----------------: | --------------- | ----------- |
| -15.0% | -6,000 | 100.0% |   40,003 → 34,003 | `Kernel#extend` | `<unknown>` |

##### `Kernel#extend` (`<unknown>`)

| Change |  Delta |      % | Allocated objects | Caller                             | Location                                                                                    |
| -----: | -----: | -----: | ----------------: | ---------------------------------- | ------------------------------------------------------------------------------------------- |
| -15.0% | -6,000 | 100.0% |   40,000 → 34,000 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |

##### `Nokogiri::XML::Node#children` (`<unknown>`)

| Change |  Delta |     % | Allocated objects | Caller                                              | Location                                                                                             |
| -----: | -----: | ----: | ----------------: | --------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| -15.0% | -3,000 | 50.0% |   20,002 → 17,002 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb:131`                                    |
| -15.0% | -2,100 | 35.0% |   14,004 → 11,904 | `Loofah::ScrubBehavior::Node#scrub!`                | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:32`                                     |
| -15.0% |   -900 | 15.0% |     6,000 → 5,100 | `Nokogiri::XML::DocumentFragment#to_html`           | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb:138` |

##### `String#gsub!` (`<unknown>`)

|  Change |  Delta |             % | Allocated objects | Caller                                                          | Location                                                                                                            |
| ------: | -----: | ------------: | ----------------: | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| removed | -4,140 |  59.5% → 0.0% |         4,140 → 0 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_to_delimited_converter.rb:17` |
|  -15.0% |   -300 | 28.8% → 66.9% |     2,000 → 1,700 | `Loofah::HTML5::Scrub.allowed_uri?`                             | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:230`                                                |
|   +4.7% |    +36 | 11.1% → 31.8% |         773 → 809 | `URI._encode_uri_component`                                     | `/usr/local/bundle/gems/uri-1.1.3/lib/uri/common.rb:447`                                                            |
|  -15.0% |     -6 |   0.6% → 1.3% |           40 → 34 | `ActiveSupport::JSON::Encoding::JSONGemCoderEncoder#encode`     | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/json/encoding.rb:185 → 195`                          |

##### `Nokogiri::XML::Node#attribute_nodes` (`<unknown>`)

| Change |  Delta |     % | Allocated objects | Caller                                                   | Location                                                                                |
| -----: | -----: | ----: | ----------------: | -------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| -15.0% | -2,700 | 81.8% |   18,002 → 15,302 | `Rails::HTML::PermitScrubber#scrub_attributes`           | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:112`     |
| -15.0% |   -300 |  9.1% |     2,000 → 1,700 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:299`                    |
| -15.0% |   -300 |  9.1% |     2,000 → 1,700 | `Nokogiri::XML::Node#attributes`                         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:737` |

##### `Nokogiri::HTML4::Document.new` (`<unknown>`)

| Change |  Delta |      % | Allocated objects | Caller                                             | Location                                                          |
| -----: | -----: | -----: | ----------------: | -------------------------------------------------- | ----------------------------------------------------------------- |
| -15.0% | -3,000 | 100.0% |   20,010 → 17,010 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:171` |

##### `String#split` (`<unknown>`)

| Change |  Delta |     % | Allocated objects | Caller                                                          | Location                                                                                                               |
| -----: | -----: | ----: | ----------------: | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| -15.0% | -1,776 | 59.0% |   11,840 → 10,064 | `Loofah::HTML5::Scrub.allowed_uri?`                             | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:230`                                                   |
| -15.0% | -1,200 | 39.9% |     8,000 → 6,800 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb:17 → 15` |
| -15.0% |     -6 |  0.2% |           40 → 34 | `Rack::Utils.clean_path_info`                                   | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/utils.rb:692`                                                              |
| -15.0% |     -6 |  0.2% |           40 → 34 | `ActionDispatch::QueryParser.each_pair`                         | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/query_parser.rb:29`                                  |
| -15.0% |     -3 |  0.1% |           20 → 17 | `Rack::Request::Helpers#parse_http_accept_header`               | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/request.rb:644`                                                            |

##### `Class#new` (`<unknown>`)

| Change |  Delta |             % | Allocated objects | Caller                                                 | Location                                                                                                    |
| -----: | -----: | ------------: | ----------------: | ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| -15.0% | -1,200 | 40.4% → 40.1% |     8,001 → 6,801 | `ActiveSupport::NumberHelper::NumberConverter.convert` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb:120 → 123` |
| -15.1% |   -900 | 30.1% → 29.9% |     5,972 → 5,072 | `Rails::HTML::Concern::Scrubber::SafeList#scrub`       | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:160`                         |
| -15.0% |   -300 | 10.1% → 10.0% |     2,001 → 1,701 | `Nokogiri::HTML5::Node#write_to`                       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:39`                    |
| -13.3% |   -120 |   4.5% → 4.6% |         899 → 779 | `ActionDispatch::Cookies::ChainedCookieJars#encrypted` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:274`                     |
| -13.5% |    -45 |          1.7% |         334 → 289 | `ActionView::Rendering#view_context`                   | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb:109`                                  |

##### `String.new` (`<unknown>`)

| Change |  Delta |     % | Allocated objects | Caller                                | Location                                                                                             |
| -----: | -----: | ----: | ----------------: | ------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| -15.0% | -1,896 | 67.5% |   12,640 → 10,744 | `String#html_safe`                    | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/string/output_safety.rb:241` |
| -15.1% |   -900 | 31.9% |     5,971 → 5,071 | `Nokogiri::XML::Node#serialize`       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1417`             |
| -14.8% |     -9 |  0.3% |           61 → 52 | `ActionView::OutputBuffer#initialize` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb:22`                              |
| -15.0% |     -6 |  0.2% |           40 → 34 | `ActionView::OutputFlow#initialize`   | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/flows.rb:9`                                 |
| -15.0% |     -3 |  0.1% |           20 → 17 | `ActionView::OutputFlow#set`          | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/flows.rb:19`                                |

##### `Kernel#dup` (`<unknown>`)

| Change | Delta |             % | Allocated objects | Caller                                                                | Location                                                                                                    |
| -----: | ----: | ------------: | ----------------: | --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| -15.0% |  -648 |         23.2% |     4,320 → 3,672 | `ActionDispatch::Journey::Format#evaluate`                            | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb:39`                        |
| -15.0% |  -600 | 21.5% → 21.4% |     4,000 → 3,400 | `ActiveSupport::NumberHelper::NumberConverter#default_format_options` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb:149 → 152` |
| -15.0% |  -600 | 21.5% → 21.4% |     4,000 → 3,400 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options`    | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb:155 → 158` |
| -15.0% |  -324 |         11.6% |     2,160 → 1,836 | `ActionController::UrlFor#url_options`                                | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/url_for.rb:37`                         |
| -15.0% |  -300 |         10.7% |     2,000 → 1,700 | `Rails::HTML::PermitScrubber#tags=`                                   | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:58`                          |

##### `Nokogiri::XML::Node#node_name` (`<unknown>`)

| Change | Delta |     % | Allocated objects | Caller                                                   | Location                                                                            |
| -----: | ----: | ----: | ----------------: | -------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| -15.0% |  -900 | 33.3% |     6,000 → 5,100 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:299`                |
| -15.0% |  -600 | 22.2% |     4,000 → 3,400 | `Rails::HTML::PermitScrubber#scrub_attributes`           | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:112` |
| -15.0% |  -300 | 11.1% |     2,000 → 1,700 | `Rails::HTML::PermitScrubber#allowed_node?`              | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:83`  |
| -15.0% |  -300 | 11.1% |     2,000 → 1,700 | `Loofah::HTML5::Scrub.prefixed_attribute_name`           | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:99`                 |
| -15.0% |  -300 | 11.1% |     2,000 → 1,700 | `Loofah::HTML5::Scrub.scrub_attribute_value`             | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:110`                |

##### `String#gsub` (`<unknown>`)

| Change |  Delta |     % | Allocated objects | Caller                                                      | Location                                                                                 |
| -----: | -----: | ----: | ----------------: | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| -15.0% | -1,194 | 49.5% |     7,966 → 6,772 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb:72` |
| -15.0% |   -600 | 24.9% |     4,000 → 3,400 | `Loofah::HTML5::Scrub.decode_numeric_character_references`  | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:265`                     |
| -15.0% |   -600 | 24.9% |     4,000 → 3,400 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!`    | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:299`                     |
| -15.0% |     -6 |  0.2% |           40 → 34 | `URI::RFC2396_Parser#unescape`                              | `/usr/local/bundle/gems/uri-1.1.3/lib/uri/rfc2396_parser.rb:317`                         |

##### `Hash#merge` (`<unknown>`)

| Change |  Delta |     % | Allocated objects | Caller                                                                                        | Location                                                                                                    |
| -----: | -----: | ----: | ----------------: | --------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| -15.1% | -1,200 | 56.0% |     7,971 → 6,771 | `I18n::Backend::Fallbacks#translate`                                                          | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`                                       |
| -15.0% |   -600 | 28.1% |     4,000 → 3,400 | `ActiveSupport::NumberHelper::NumberConverter#options`                                        | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb:141 → 144` |
| -15.0% |   -324 | 15.2% |     2,160 → 1,836 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:212`                      |
| -15.0% |     -9 |  0.4% |           60 → 51 | `ActionView::LookupContext::ViewPaths#detail_args_for`                                        | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/lookup_context.rb:175`                             |
| -15.0% |     -3 |  0.1% |           20 → 17 | `ActionDispatch::Journey::Router#recognize`                                                   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb:43`                          |

##### `ActionDispatch::DebugExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb:30`)

| Change |   Delta |      % | Allocated objects | Caller                                | Location                                                                                       |
| -----: | ------: | -----: | ----------------: | ------------------------------------- | ---------------------------------------------------------------------------------------------- |
| -13.0% | -70,837 | 100.0% | 545,728 → 474,891 | `ActionDispatch::ShowExceptions#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb:31` |

##### `ActionDispatch::Callbacks#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb:28`)

| Change |   Delta |      % | Allocated objects | Caller                                   | Location                                                                                        |
| -----: | ------: | -----: | ----------------: | ---------------------------------------- | ----------------------------------------------------------------------------------------------- |
| -13.0% | -70,837 | 100.0% | 545,726 → 474,889 | `ActionDispatch::DebugExceptions#call`   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb:30` |
| -13.0% | -70,837 | 100.0% | 545,720 → 474,883 | `ActiveSupport::Callbacks#run_callbacks` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb:97`                 |

##### `ActionDispatch::Cookies#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:706`)

| Change |   Delta |      % | Allocated objects | Caller                           | Location                                                                                 |
| -----: | ------: | -----: | ----------------: | -------------------------------- | ---------------------------------------------------------------------------------------- |
| -13.0% | -70,837 | 100.0% | 545,719 → 474,882 | `ActionDispatch::Callbacks#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb:28` |

##### `Rack::Session::Abstract::Persisted#call` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267`)

| Change |   Delta |      % | Allocated objects | Caller                         | Location                                                                                |
| -----: | ------: | -----: | ----------------: | ------------------------------ | --------------------------------------------------------------------------------------- |
| -13.0% | -70,825 | 100.0% | 544,579 → 473,754 | `ActionDispatch::Cookies#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:706` |

##### `Rack::Session::Abstract::Persisted#context` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:271`)

| Change |   Delta |      % | Allocated objects | Caller                                    | Location                                                                        |
| -----: | ------: | -----: | ----------------: | ----------------------------------------- | ------------------------------------------------------------------------------- |
| -13.0% | -70,825 | 100.0% | 544,578 → 473,753 | `Rack::Session::Abstract::Persisted#call` | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267` |

##### `#<Class:0x0000ffff97d450c0>#_app_views_statuses_index_html_erb__2880229808059031940_3136` (`./app/views/statuses/index.html.erb`)

| Change |   Delta |               % | Allocated objects | Caller               | Location               |
| -----: | ------: | --------------: | ----------------: | -------------------- | ---------------------- |
| -13.1% | -70,428 | 101.2% → 101.1% | 537,278 → 466,850 | `Array#each`         | `<internal:array>:219` |
| -13.1% | -69,483 |          100.0% | 531,114 → 461,631 | `Kernel#public_send` | `<unknown>`            |

##### `#<Class:0x0000ffff97d450c0>#_app_views_layouts_application_html_erb__3330320397140266231_3960` (`./app/views/layouts/application.html.erb`)

| Change | Delta |      % | Allocated objects | Caller               | Location    |
| -----: | ----: | -----: | ----------------: | -------------------- | ----------- |
| -13.5% |  -417 | 100.0% |     3,082 → 2,665 | `Kernel#public_send` | `<unknown>` |

##### `StatusesController#index` (`./app/controllers/statuses_controller.rb:4`)

| Change | Delta |      % | Allocated objects | Caller                                              | Location                                                                                         |
| -----: | ----: | -----: | ----------------: | --------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| -13.0% |    -3 | 100.0% |           23 → 20 | `ActionController::BasicImplicitRender#send_action` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb:7` |

#### Callees

Callees with the largest change in contribution to each function's total allocated objects. Inlining can make callee attribution imprecise.

##### `Array#join` (`<unknown>`)

| Change | Delta |           % | Allocated objects | Callee         | Location    |
| -----: | ----: | ----------: | ----------------: | -------------- | ----------- |
| -15.0% |    -6 | 0.5% → 0.3% |           40 → 34 | `Integer#to_s` | `<unknown>` |

##### `Integer#times` (`<internal:numeric>:250`)

| Change | Delta |            % | Allocated objects | Callee                                                          | Location                                                                                                          |
| -----: | ----: | -----------: | ----------------: | --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
|    new |   +34 | 0.0% → 94.4% |            0 → 34 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb:15` |

##### `Rack::Utils.escape` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/utils.rb:40`)

| Change | Delta |     % | Allocated objects | Callee                          | Location                                                 |
| -----: | ----: | ----: | ----------------: | ------------------------------- | -------------------------------------------------------- |
|  +4.1% |   +33 | 99.8% |         799 → 832 | `URI.encode_www_form_component` | `/usr/local/bundle/gems/uri-1.1.3/lib/uri/common.rb:397` |

##### `URI.encode_www_form_component` (`/usr/local/bundle/gems/uri-1.1.3/lib/uri/common.rb:397`)

| Change | Delta |     % | Allocated objects | Callee                      | Location                                                 |
| -----: | ----: | ----: | ----------------: | --------------------------- | -------------------------------------------------------- |
|  +4.1% |   +33 | 99.6% |         796 → 829 | `URI._encode_uri_component` | `/usr/local/bundle/gems/uri-1.1.3/lib/uri/common.rb:447` |

##### `URI._encode_uri_component` (`/usr/local/bundle/gems/uri-1.1.3/lib/uri/common.rb:447`)

| Change | Delta |             % | Allocated objects | Callee         | Location    |
| -----: | ----: | ------------: | ----------------: | -------------- | ----------- |
|  +4.7% |   +36 | 97.1% → 97.6% |         773 → 809 | `String#gsub!` | `<unknown>` |
| -15.0% |    -3 |   2.5% → 2.1% |           20 → 17 | `String#dup`   | `<unknown>` |

##### `ActionDispatch::Cookies::CookieJar#write` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:429`)

| Change | Delta |      % | Allocated objects | Callee                               | Location                                                     |
| -----: | ----: | -----: | ----------------: | ------------------------------------ | ------------------------------------------------------------ |
|  +0.6% |    +6 | 100.0% |     1,000 → 1,006 | `Hash#each`                          | `<unknown>`                                                  |
|  +0.6% |    +6 |  99.7% |       997 → 1,003 | `Rack::Response::Helpers#set_cookie` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/response.rb:270` |

##### `Rack::Response::Helpers#set_cookie` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/response.rb:270`)

| Change | Delta |     % | Allocated objects | Callee                          | Location                                                  |
| -----: | ----: | ----: | ----------------: | ------------------------------- | --------------------------------------------------------- |
|  +0.6% |    +6 | 98.9% |         986 → 992 | `Rack::Utils.set_cookie_header` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/utils.rb:376` |

##### `Rack::Utils.set_cookie_header` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/utils.rb:376`)

| Change | Delta |             % | Allocated objects | Callee               | Location                                                 |
| -----: | ----: | ------------: | ----------------: | -------------------- | -------------------------------------------------------- |
|  +4.1% |   +33 | 81.2% → 84.1% |         801 → 834 | `Rack::Utils.escape` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/utils.rb:40` |
|  +3.6% |   +30 | 83.4% → 85.9% |         822 → 852 | `Array#map`          | `<internal:array>:237`                                   |
| -15.0% |    -3 |   2.0% → 1.7% |           20 → 17 | `Array#join`         | `<unknown>`                                              |

##### `Kernel.require` (`<unknown>`)

| Change | Delta |             % | Allocated objects | Callee             | Location                                                                              |
| -----: | ----: | ------------: | ----------------: | ------------------ | ------------------------------------------------------------------------------------- |
|  +0.1% |    +2 | 78.5% → 78.4% |     2,006 → 2,008 | `<top (required)>` | `/usr/local/bundle/gems/useragent-0.16.11/lib/useragent.rb`                           |
|  +0.1% |    +2 |         76.2% |     1,948 → 1,950 | `<top (required)>` | `/usr/local/bundle/gems/useragent-0.16.11/lib/user_agent.rb`                          |
|  +0.1% |    +2 |         61.6% |     1,574 → 1,576 | `<top (required)>` | `/usr/local/bundle/gems/useragent-0.16.11/lib/user_agent/browsers.rb`                 |
|  +5.7% |    +2 |          1.4% |           35 → 37 | `<top (required)>` | `/usr/local/bundle/gems/useragent-0.16.11/lib/user_agent/browsers/base.rb`            |
|  +0.3% |    +1 |         14.3% |         365 → 366 | `<top (required)>` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/current_attributes.rb` |

##### `Module#include` (`<unknown>`)

| Change | Delta |             % | Allocated objects | Callee                                   | Location                                                                       |
| -----: | ----: | ------------: | ----------------: | ---------------------------------------- | ------------------------------------------------------------------------------ |
|  +1.6% |    +1 | 91.3% → 88.9% |           63 → 64 | `ActiveSupport::Concern#append_features` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/concern.rb:129` |

##### `Thread::Mutex#synchronize` (`<unknown>`)

| Change | Delta |             % | Allocated objects | Callee                          | Location                                                                  |
| -----: | ----: | ------------: | ----------------: | ------------------------------- | ------------------------------------------------------------------------- |
|  +0.4% |    +2 | 50.3% → 50.4% |         518 → 520 | `ActionView::Template#compile!` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb:424` |

##### `<top (required)>` (`/usr/local/bundle/gems/useragent-0.16.11/lib/useragent.rb`)

| Change | Delta |      % | Allocated objects | Callee           | Location                                                                   |
| -----: | ----: | -----: | ----------------: | ---------------- | -------------------------------------------------------------------------- |
|  +0.1% |    +2 | 100.0% |     2,005 → 2,007 | `Kernel#require` | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/core_ext/kernel.rb:23` |

##### `<top (required)>` (`/usr/local/bundle/gems/useragent-0.16.11/lib/user_agent.rb`)

| Change | Delta |     % | Allocated objects | Callee           | Location                                                                   |
| -----: | ----: | ----: | ----------------: | ---------------- | -------------------------------------------------------------------------- |
|  +0.1% |    +2 | 98.5% |     1,918 → 1,920 | `Kernel#require` | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/core_ext/kernel.rb:23` |

##### `<top (required)>` (`/usr/local/bundle/gems/useragent-0.16.11/lib/user_agent/browsers.rb`)

| Change | Delta |     % | Allocated objects | Callee           | Location                                                                   |
| -----: | ----: | ----: | ----------------: | ---------------- | -------------------------------------------------------------------------- |
|  +0.1% |    +2 | 97.7% |     1,538 → 1,540 | `Kernel#require` | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/core_ext/kernel.rb:23` |

##### `<top (required)>` (`/usr/local/bundle/gems/useragent-0.16.11/lib/user_agent/browsers/base.rb`)

| Change | Delta |             % | Allocated objects | Callee              | Location                                                                     |
| -----: | ----: | ------------: | ----------------: | ------------------- | ---------------------------------------------------------------------------- |
|  +5.9% |    +2 | 97.1% → 97.3% |           34 → 36 | `<class:UserAgent>` | `/usr/local/bundle/gems/useragent-0.16.11/lib/user_agent/browsers/base.rb:1` |

##### `<class:UserAgent>` (`/usr/local/bundle/gems/useragent-0.16.11/lib/user_agent/browsers/base.rb:1`)

| Change | Delta |             % | Allocated objects | Callee              | Location                                                                     |
| -----: | ----: | ------------: | ----------------: | ------------------- | ---------------------------------------------------------------------------- |
|  +6.7% |    +2 | 88.2% → 88.9% |           30 → 32 | `<module:Browsers>` | `/usr/local/bundle/gems/useragent-0.16.11/lib/user_agent/browsers/base.rb:2` |

##### `<module:Browsers>` (`/usr/local/bundle/gems/useragent-0.16.11/lib/user_agent/browsers/base.rb:2`)

| Change | Delta |             % | Allocated objects | Callee         | Location                                                                     |
| -----: | ----: | ------------: | ----------------: | -------------- | ---------------------------------------------------------------------------- |
|  +8.7% |    +2 | 76.7% → 78.1% |           23 → 25 | `<class:Base>` | `/usr/local/bundle/gems/useragent-0.16.11/lib/user_agent/browsers/base.rb:3` |

##### `<class:Base>` (`/usr/local/bundle/gems/useragent-0.16.11/lib/user_agent/browsers/base.rb:3`)

|  Change | Delta |            % | Allocated objects | Callee           | Location    |
| ------: | ----: | -----------: | ----------------: | ---------------- | ----------- |
| +100.0% |    +2 | 8.7% → 16.0% |             2 → 4 | `Module#include` | `<unknown>` |

##### `ActionView::Template#compile!` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb:424`)

| Change | Delta |      % | Allocated objects | Callee                            | Location                                                                        |
| -----: | ----: | -----: | ----------------: | --------------------------------- | ------------------------------------------------------------------------------- |
|  +0.4% |    +2 | 100.0% |         518 → 520 | `Thread::Mutex#synchronize`       | `<unknown>`                                                                     |
|  +0.4% |    +2 |  99.6% |         516 → 518 | `ActionView::Template#instrument` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb:584 → 585` |
|  +0.4% |    +2 |  97.7% |         506 → 508 | `ActionView::Template#compile`    | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb:506 → 507` |

##### `String#==` (`<unknown>`)

| Change | Delta |             % | Allocated objects | Callee          | Location                                                                            |
| -----: | ----: | ------------: | ----------------: | --------------- | ----------------------------------------------------------------------------------- |
| +18.2% |    +2 | 91.7% → 92.9% |           11 → 13 | `Mime::Type#==` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/mime_type.rb:297` |

##### `Array#include?` (`<unknown>`)

| Change | Delta |             % | Allocated objects | Callee      | Location    |
| -----: | ----: | ------------: | ----------------: | ----------- | ----------- |
| +16.7% |    +2 | 60.0% → 63.6% |           12 → 14 | `String#==` | `<unknown>` |

##### `ActionView::Template#instrument` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb:585`)

| Change | Delta |     % | Allocated objects | Callee                                    | Location                                                                             |
| -----: | ----: | ----: | ----------------: | ----------------------------------------- | ------------------------------------------------------------------------------------ |
|  +0.4% |    +2 | 99.0% |         511 → 513 | `ActiveSupport::Notifications.instrument` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb:208` |

##### `ActionView::Template#compile` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb:507`)

| Change | Delta |     % | Allocated objects | Callee                                 | Location                                                                  |
| -----: | ----: | ----: | ----------------: | -------------------------------------- | ------------------------------------------------------------------------- |
|  +0.5% |    +2 | 87.2% |         441 → 443 | `ActionView::Template#compiled_source` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb:449` |

##### `ActionView::Template#compiled_source` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb:449`)

| Change | Delta |     % | Allocated objects | Callee                                     | Location                                                                              |
| -----: | ----: | ----: | ----------------: | ------------------------------------------ | ------------------------------------------------------------------------------------- |
|  +0.5% |    +2 | 86.2% |         380 → 382 | `ActionView::Template::Handlers::ERB#call` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template/handlers/erb.rb:65` |

##### `ActionView::Template::Handlers::ERB#call` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template/handlers/erb.rb:65`)

| Change | Delta |           % | Allocated objects | Callee           | Location    |
| -----: | ----: | ----------: | ----------------: | ---------------- | ----------- |
| +16.7% |    +2 | 3.2% → 3.7% |           12 → 14 | `Array#include?` | `<unknown>` |

##### `Mime::Type#==` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/mime_type.rb:297`)

| Change | Delta |             % | Allocated objects | Callee          | Location    |
| -----: | ----: | ------------: | ----------------: | --------------- | ----------- |
| +33.3% |    +2 | 54.5% → 61.5% |             6 → 8 | `String#to_sym` | `<unknown>` |
| +28.6% |    +2 | 63.6% → 69.2% |             7 → 9 | `Array#any?`    | `<unknown>` |

##### `Rails::Application#env_config` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/application.rb:315`)

| Change | Delta |             % | Allocated objects | Callee                                 | Location                                                                   |
| -----: | ----: | ------------: | ----------------: | -------------------------------------- | -------------------------------------------------------------------------- |
|  +1.7% |    +1 | 29.4% → 29.8% |           58 → 59 | `Rails::Application#filter_parameters` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/application.rb:654 → 650` |

##### `block in <main>` (`./stackprof.rb:17`)

| Change |   Delta |      % | Allocated objects | Callee        | Location    |
| -----: | ------: | -----: | ----------------: | ------------- | ----------- |
| -13.0% | -71,207 | 100.0% | 549,425 → 478,218 | `Kernel#load` | `<unknown>` |

##### `StackProf.run` (`<unknown>`)

| Change |   Delta |      % | Allocated objects | Callee            | Location            |
| -----: | ------: | -----: | ----------------: | ----------------- | ------------------- |
| -13.0% | -71,207 | 100.0% | 549,426 → 478,219 | `block in <main>` | `./stackprof.rb:17` |

##### `<main>` (`./stackprof.rb`)

| Change |   Delta |      % | Allocated objects | Callee          | Location    |
| -----: | ------: | -----: | ----------------: | --------------- | ----------- |
| -13.0% | -71,207 | 100.0% | 549,426 → 478,219 | `StackProf.run` | `<unknown>` |

##### `Kernel#load` (`<unknown>`)

| Change |   Delta |      % | Allocated objects | Callee             | Location       |
| -----: | ------: | -----: | ----------------: | ------------------ | -------------- |
| -13.0% | -71,207 | 100.0% | 549,406 → 478,199 | `<top (required)>` | `./profile.rb` |

##### `<top (required)>` (`./profile.rb`)

| Change |   Delta |           % | Allocated objects | Callee                  | Location                                                        |
| -----: | ------: | ----------: | ----------------: | ----------------------- | --------------------------------------------------------------- |
| -13.0% | -71,172 |       99.8% | 548,489 → 477,317 | `Rails::Engine#call`    | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb:532` |
|  -3.8% |     -29 | 0.1% → 0.2% |         771 → 742 | `Rack::BodyProxy#close` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb:28`   |
| -13.6% |      -3 |       <0.1% |           22 → 19 | `Time.now`              | `<internal:timev>:264`                                          |
| -15.0% |      -3 |       <0.1% |           20 → 17 | `Kernel#dup`            | `<unknown>`                                                     |

##### `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb:97`)

| Change |   Delta |             % | Allocated objects | Callee                                                     | Location                                                                                 |
| -----: | ------: | ------------: | ----------------: | ---------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| -13.0% | -70,837 |         99.3% | 545,720 → 474,883 | `ActionDispatch::Callbacks#call`                           | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb:28` |
| -13.1% | -70,324 | 98.0% → 97.9% | 538,422 → 468,098 | `AbstractController::Callbacks#process_action`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb:265`       |
|  -1.6% |     -48 |   0.5% → 0.6% |     2,935 → 2,887 | `ActiveSupport::Callbacks::CallbackSequence#invoke_before` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb:559`         |
| -13.8% |     -18 |         <0.1% |         130 → 112 | `ActiveSupport::Callbacks::CallbackSequence#invoke_after`  | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb:563`         |
| -14.8% |      -9 |         <0.1% |           61 → 52 | `ActiveSupport::Callbacks::Filters::Environment.new`       | `<unknown>`                                                                              |

##### `Rails::Engine#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb:532`)

| Change |   Delta |     % | Allocated objects | Callee                             | Location                                                                                  |
| -----: | ------: | ----: | ----------------: | ---------------------------------- | ----------------------------------------------------------------------------------------- |
| -13.0% | -71,161 | 99.9% | 548,168 → 477,007 | `ActionDispatch::AssumeSSL#call`   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb:18` |
|  -3.5% |     -11 |  0.1% |         316 → 305 | `Rails::Application#build_request` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/application.rb:639 → 635`                |

##### `ActionDispatch::AssumeSSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb:18`)

| Change |   Delta |      % | Allocated objects | Callee                     | Location                                                                           |
| -----: | ------: | -----: | ----------------: | -------------------------- | ---------------------------------------------------------------------------------- |
| -13.0% | -71,161 | 100.0% | 548,167 → 477,006 | `ActionDispatch::SSL#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:88` |

##### `ActionDispatch::SSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:88`)

| Change |   Delta |      % | Allocated objects | Callee                                        | Location                                                                            |
| -----: | ------: | -----: | ----------------: | --------------------------------------------- | ----------------------------------------------------------------------------------- |
| -13.0% | -71,149 | 100.0% | 548,065 → 476,916 | `Rack::Sendfile#call`                         | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`                        |
| -15.0% |      -6 |  <0.1% |           40 → 34 | `Class#new`                                   | `<unknown>`                                                                         |
| -10.9% |      -6 |  <0.1% |           55 → 49 | `Kernel#tap`                                  | `<internal:kernel>:89`                                                              |
| -12.0% |      -6 |  <0.1% |           50 → 44 | `ActionDispatch::SSL#flag_cookies_as_secure!` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb:129` |

##### `Rack::Sendfile#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb:130`)

| Change |   Delta |      % | Allocated objects | Callee                        | Location                                                                              |
| -----: | ------: | -----: | ----------------: | ----------------------------- | ------------------------------------------------------------------------------------- |
| -13.0% | -71,149 | 100.0% | 548,062 → 476,913 | `ActionDispatch::Static#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:26` |

##### `ActionDispatch::Static#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:26`)

| Change |   Delta |     % | Allocated objects | Callee                                | Location                                                                                |
| -----: | ------: | ----: | ----------------: | ------------------------------------- | --------------------------------------------------------------------------------------- |
| -13.0% | -70,957 | 99.8% | 546,723 → 475,766 | `ActionDispatch::Executor#call`       | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb:13` |
| -14.4% |    -192 |  0.2% |     1,337 → 1,145 | `ActionDispatch::FileHandler#attempt` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb:69`   |

##### `ActionDispatch::Executor#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb:13`)

| Change |   Delta |     % | Allocated objects | Callee                                      | Location                                                                                 |
| -----: | ------: | ----: | ----------------: | ------------------------------------------- | ---------------------------------------------------------------------------------------- |
| -13.0% | -70,933 | 99.8% | 546,501 → 475,568 | `Rack::Runtime#call`                        | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`                               |
|  -9.4% |     -15 | <0.1% |         159 → 144 | `ActiveSupport::ExecutionWrapper.run!`      | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb:66`  |
|  -2.2% |     -14 |  0.1% |         647 → 633 | `ActiveSupport::ExecutionWrapper#complete!` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb:135` |
| -15.0% |      -9 | <0.1% |           60 → 51 | `Class#new`                                 | `<unknown>`                                                                              |

##### `Rack::Runtime#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb:22`)

| Change |   Delta |      % | Allocated objects | Callee                      | Location                                                           |
| -----: | ------: | -----: | ----------------: | --------------------------- | ------------------------------------------------------------------ |
| -13.0% | -70,930 | 100.0% | 546,472 → 475,542 | `Rack::MethodOverride#call` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19` |
| -15.0% |      -3 |  <0.1% |           20 → 17 | `String#%`                  | `<unknown>`                                                        |

##### `Rack::MethodOverride#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb:19`)

| Change |   Delta |      % | Allocated objects | Callee                           | Location                                                                                  |
| -----: | ------: | -----: | ----------------: | -------------------------------- | ----------------------------------------------------------------------------------------- |
| -13.0% | -70,930 | 100.0% | 546,468 → 475,538 | `ActionDispatch::RequestId#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:31` |

##### `ActionDispatch::RequestId#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:31`)

| Change |   Delta |      % | Allocated objects | Callee                                      | Location                                                                                  |
| -----: | ------: | -----: | ----------------: | ------------------------------------------- | ----------------------------------------------------------------------------------------- |
| -13.0% | -70,900 | 100.0% | 546,252 → 475,352 | `ActionDispatch::RemoteIp#call`             | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb:95`  |
| -14.4% |     -24 |  <0.1% |         167 → 143 | `ActionDispatch::RequestId#make_request_id` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb:38` |
| -15.0% |      -6 |  <0.1% |           40 → 34 | `Class#new`                                 | `<unknown>`                                                                               |

##### `ActionDispatch::RemoteIp#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb:95`)

| Change |   Delta |      % | Allocated objects | Callee                             | Location                                                                     |
| -----: | ------: | -----: | ----------------: | ---------------------------------- | ---------------------------------------------------------------------------- |
| -13.0% | -70,891 | 100.0% | 546,184 → 475,293 | `Rails::Rack::SilenceRequest#call` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb:27` |
| -14.8% |      -9 |  <0.1% |           61 → 52 | `Class#new`                        | `<unknown>`                                                                  |

##### `Rails::Rack::SilenceRequest#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb:27`)

| Change |   Delta |      % | Allocated objects | Callee                     | Location                                                            |
| -----: | ------: | -----: | ----------------: | -------------------------- | ------------------------------------------------------------------- |
| -13.0% | -70,891 | 100.0% | 546,183 → 475,292 | `Rails::Rack::Logger#call` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:20` |

##### `Rails::Rack::Logger#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:20`)

| Change |   Delta |      % | Allocated objects | Callee                                          | Location                                                                                |
| -----: | ------: | -----: | ----------------: | ----------------------------------------------- | --------------------------------------------------------------------------------------- |
| -13.0% | -70,873 | 100.0% | 546,028 → 475,155 | `Rails::Rack::Logger#call_app`                  | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:33`                     |
| -15.0% |      -6 |  <0.1% |           40 → 34 | `Class#new`                                     | `<unknown>`                                                                             |
|  -9.8% |      -6 |  <0.1% |           61 → 55 | `ActiveSupport::BroadcastLogger#method_missing` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/broadcast_logger.rb:222` |
| -12.0% |      -3 |  <0.1% |           25 → 22 | `Rails::Rack::Logger#compute_tags`              | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:64`                     |

##### `Rails::Rack::Logger#call_app` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:33`)

| Change |   Delta |     % | Allocated objects | Callee                                                    | Location                                                                                         |
| -----: | ------: | ----: | ----------------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| -13.0% | -70,837 | 99.9% | 545,729 → 474,892 | `ActionDispatch::ShowExceptions#call`                     | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb:31`   |
| -13.4% |     -21 | <0.1% |         157 → 136 | `ActiveSupport::BroadcastLogger#info`                     | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/broadcast_logger.rb:128`          |
| -12.4% |     -15 | <0.1% |         121 → 106 | `Rails::Rack::Logger#finish_request_instrumentation`      | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb:81`                              |
|  -9.8% |      -6 | <0.1% |           61 → 55 | `ActiveSupport::Notifications::Instrumenter#build_handle` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb:78` |
| -15.0% |      -6 | <0.1% |           40 → 34 | `Class#new`                                               | `<unknown>`                                                                                      |

##### `ActionDispatch::ShowExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb:31`)

| Change |   Delta |      % | Allocated objects | Callee                                 | Location                                                                                        |
| -----: | ------: | -----: | ----------------: | -------------------------------------- | ----------------------------------------------------------------------------------------------- |
| -13.0% | -70,837 | 100.0% | 545,728 → 474,891 | `ActionDispatch::DebugExceptions#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb:30` |

##### `Kernel#public_send` (`<unknown>`)

| Change |   Delta |             % | Allocated objects | Callee                                                                                          | Location                                                                             |
| -----: | ------: | ------------: | ----------------: | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| -13.1% | -69,483 |         99.4% | 531,114 → 461,631 | `#<Class:0x0000ffff97d450c0>#_app_views_statuses_index_html_erb__2880229808059031940_3136`      | `./app/views/statuses/index.html.erb`                                                |
|  -6.7% |  -8,145 | 22.8% → 24.5% | 121,717 → 113,572 | `ActiveSupport::NumberHelper#number_to_delimited`                                               | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper.rb:264` |
| -13.5% |    -417 |          0.6% |     3,082 → 2,665 | `#<Class:0x0000ffff97d450c0>#_app_views_layouts_application_html_erb__3330320397140266231_3960` | `./app/views/layouts/application.html.erb`                                           |

##### `Integer#upto` (`<unknown>`)

| Change |   Delta |      % | Allocated objects | Callee                        | Location                                                                                    |
| -----: | ------: | -----: | ----------------: | ----------------------------- | ------------------------------------------------------------------------------------------- |
| -15.0% | -34,175 | 110.7% | 227,936 → 193,761 | `Nokogiri::XML::NodeSet#each` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233` |

##### `Kernel#catch` (`<unknown>`)

| Change |  Delta |             % | Allocated objects | Callee                                                            | Location                                                                         |
| -----: | -----: | ------------: | ----------------: | ----------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| -15.0% | -9,600 | 99.1% → 98.9% |   64,054 → 54,454 | `I18n::Base#translate_key`                                        | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:422`                             |
| -15.0% | -4,800 | 49.6% → 49.5% |   32,045 → 27,245 | `I18n::Backend::Fallbacks#translate`                              | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:49`            |
|  -1.3% |     -8 |   0.9% → 1.1% |         606 → 598 | `ActiveSupport::Callbacks::CallbackChain::DefaultTerminator#call` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb:666` |

##### `Enumerable#map` (`<unknown>`)

| Change |  Delta |     % | Allocated objects | Callee                                              | Location                                                                                    |
| -----: | -----: | ----: | ----------------: | --------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| -15.0% | -7,799 | 89.4% |   52,025 → 44,226 | `Nokogiri::XML::NodeSet#each`                       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:233` |
| -15.0% | -7,199 | 82.5% |   48,025 → 40,826 | `Nokogiri::XML::NodeSet#to_html`                    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:343` |
| -14.3% |     -6 |  0.1% |           42 → 36 | `ActiveSupport::Notifications::Fanout#build_handle` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/fanout.rb:286` |
| -14.3% |     -6 |  0.1% |           42 → 36 | `Hash#each`                                         | `<unknown>`                                                                                 |

##### `Hash#each` (`<unknown>`)

| Change |  Delta |             % | Allocated objects | Callee                                            | Location                                                                                    |
| -----: | -----: | ------------: | ----------------: | ------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| -15.0% | -7,800 | 97.8% → 97.5% |   52,012 → 44,212 | `Nokogiri::XML::Document#decorate`                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |
| -14.8% |    -12 |          0.2% |           81 → 69 | `ActiveSupport::Notifications::Fanout#groups_for` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/fanout.rb:196` |
| -14.3% |     -6 |          0.1% |           42 → 36 | `Enumerable#map`                                  | `<unknown>`                                                                                 |
|  +0.6% |     +6 |   1.9% → 2.2% |     1,000 → 1,006 | `ActionDispatch::Cookies::CookieJar#write`        | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:429`     |
| -14.3% |     -3 |         <0.1% |           21 → 18 | `ActionView::Base#assign`                         | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb:228`                       |

##### `Kernel#extend` (`<unknown>`)

| Change |  Delta |      % | Allocated objects | Callee                 | Location    |
| -----: | -----: | -----: | ----------------: | ---------------------- | ----------- |
| -15.0% | -6,000 | 100.0% |   40,003 → 34,003 | `Module#extend_object` | `<unknown>` |

##### `Nokogiri::XML::Node#children` (`<unknown>`)

| Change |  Delta |     % | Allocated objects | Callee                             | Location                                                                                    |
| -----: | -----: | ----: | ----------------: | ---------------------------------- | ------------------------------------------------------------------------------------------- |
| -15.0% | -4,200 | 70.0% |   28,006 → 23,806 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |

##### `String#gsub!` (`<unknown>`)

|  Change | Delta |           % | Allocated objects | Callee                                                          | Location                                                                                                            |
| ------: | ----: | ----------: | ----------------: | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| removed |   -20 | 0.3% → 0.0% |            20 → 0 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_to_delimited_converter.rb:17` |

##### `Nokogiri::XML::Node#attribute_nodes` (`<unknown>`)

| Change |  Delta |             % | Allocated objects | Callee                             | Location                                                                                    |
| -----: | -----: | ------------: | ----------------: | ---------------------------------- | ------------------------------------------------------------------------------------------- |
| -15.0% | -1,800 | 54.5% → 54.6% |   12,002 → 10,202 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:410` |

##### `Nokogiri::HTML4::Document.new` (`<unknown>`)

| Change |  Delta |     % | Allocated objects | Callee                                 | Location                                                          |
| -----: | -----: | ----: | ----------------: | -------------------------------------- | ----------------------------------------------------------------- |
| -15.0% | -1,800 | 60.0% |   12,007 → 10,207 | `Loofah::DocumentDecorator#initialize` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:126` |

##### `Class#new` (`<unknown>`)

| Change | Delta |             % | Allocated objects | Callee                                                              | Location                                                                                                    |
| -----: | ----: | ------------: | ----------------: | ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| -15.0% |  -600 | 20.2% → 20.0% |     4,000 → 3,400 | `ActiveSupport::NumberHelper::NumberConverter#initialize`           | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb:124 → 127` |
| -15.0% |  -300 | 10.1% → 10.0% |     2,000 → 1,700 | `Rails::HTML::PermitScrubber#initialize`                            | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:52`                          |
| -13.3% |  -117 |   4.4% → 4.5% |         878 → 761 | `ActionDispatch::Cookies::EncryptedKeyRotatingCookieJar#initialize` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:653`                     |
| -14.4% |   -54 |          1.9% |         374 → 320 | `ActiveSupport::Messages::Rotator#initialize`                       | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/messages/rotator.rb:6`                       |
| -13.5% |   -42 |          1.6% |         312 → 270 | `ActionDispatch::Routing::UrlFor#initialize`                        | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/url_for.rb:111`                        |

##### `String.new` (`<unknown>`)

| Change | Delta |     % | Allocated objects | Callee                                 | Location                                                                                            |
| -----: | ----: | ----: | ----------------: | -------------------------------------- | --------------------------------------------------------------------------------------------------- |
| -15.0% |  -645 | 23.0% |     4,300 → 3,655 | `ActiveSupport::SafeBuffer#initialize` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/string/output_safety.rb:70` |

##### `String#gsub` (`<unknown>`)

| Change | Delta |    % | Allocated objects | Callee                                                      | Location                                                                                 |
| -----: | ----: | ---: | ----------------: | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| -14.9% |  -126 | 5.3% |         845 → 719 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb:72` |

##### `ActionDispatch::DebugExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb:30`)

| Change |   Delta |      % | Allocated objects | Callee                           | Location                                                                                 |
| -----: | ------: | -----: | ----------------: | -------------------------------- | ---------------------------------------------------------------------------------------- |
| -13.0% | -70,837 | 100.0% | 545,726 → 474,889 | `ActionDispatch::Callbacks#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb:28` |

##### `ActionDispatch::Callbacks#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb:28`)

| Change |   Delta |      % | Allocated objects | Callee                                   | Location                                                                                |
| -----: | ------: | -----: | ----------------: | ---------------------------------------- | --------------------------------------------------------------------------------------- |
| -13.0% | -70,837 | 100.0% | 545,724 → 474,887 | `ActiveSupport::Callbacks#run_callbacks` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb:97`         |
| -13.0% | -70,837 | 100.0% | 545,719 → 474,882 | `ActionDispatch::Cookies#call`           | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:706` |

##### `ActionDispatch::Cookies#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:706`)

| Change |   Delta |     % | Allocated objects | Callee                                     | Location                                                                                |
| -----: | ------: | ----: | ----------------: | ------------------------------------------ | --------------------------------------------------------------------------------------- |
| -13.0% | -70,825 | 99.8% | 544,579 → 473,754 | `Rack::Session::Abstract::Persisted#call`  | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267`         |
| -13.0% |      -9 | <0.1% |           69 → 60 | `Rack::Response.[]`                        | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/response.rb:24`                             |
| -15.0% |      -6 | <0.1% |           40 → 34 | `Class#new`                                | `<unknown>`                                                                             |
|  +0.6% |      +6 |  0.2% |     1,000 → 1,006 | `ActionDispatch::Cookies::CookieJar#write` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb:429` |
| -13.6% |      -3 | <0.1% |           22 → 19 | `Rack::Response#finish`                    | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/response.rb:107`                            |

##### `Rack::Session::Abstract::Persisted#call` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:267`)

| Change |   Delta |      % | Allocated objects | Callee                                       | Location                                                                        |
| -----: | ------: | -----: | ----------------: | -------------------------------------------- | ------------------------------------------------------------------------------- |
| -13.0% | -70,825 | 100.0% | 544,578 → 473,753 | `Rack::Session::Abstract::Persisted#context` | `/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:271` |

##### `Rack::Session::Abstract::Persisted#context` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb:271`)

| Change |   Delta |     % | Allocated objects | Callee                                                   | Location                                                                                              |
| -----: | ------: | ----: | ----------------: | -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| -13.0% | -70,684 | 99.8% | 543,454 → 472,770 | `ActionDispatch::ContentSecurityPolicy::Middleware#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/content_security_policy.rb:37`      |
| -12.5% |    -117 |  0.2% |         937 → 820 | `ActionDispatch::Session::SessionObject#commit_session`  | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/session/abstract_store.rb:72` |
| -12.5% |     -12 | <0.1% |           96 → 84 | `ActionDispatch::Session::SessionObject#prepare_session` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/session/abstract_store.rb:77` |
| -14.6% |      -6 | <0.1% |           41 → 35 | `ActionDispatch::Session::Compatibility#make_request`    | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/session/abstract_store.rb:40` |
| -14.3% |      -3 | <0.1% |           21 → 18 | `Class#new`                                              | `<unknown>`                                                                                           |

##### `#<Class:0x0000ffff97d450c0>#_app_views_statuses_index_html_erb__2880229808059031940_3136` (`./app/views/statuses/index.html.erb`)

| Change |   Delta |               % | Allocated objects | Callee                                                    | Location                                                                                 |
| -----: | ------: | --------------: | ----------------: | --------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| -13.1% | -70,428 | 101.2% → 101.1% | 537,278 → 466,850 | `Array#each`                                              | `<internal:array>:219`                                                                   |
| -15.0% | -51,276 |   64.4% → 63.0% | 342,031 → 290,755 | `ActionView::Helpers::SanitizeHelper#sanitize`            | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb:117` |
|  -7.4% |  -9,945 |   25.2% → 26.8% | 133,736 → 123,791 | `ActionView::Helpers::NumberHelper#number_with_delimiter` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb:83`    |
| -15.0% |  -3,819 |     4.8% → 4.7% |   25,534 → 21,715 | `block in define_url_helper`                              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:334`   |
| -15.0% |  -1,953 |     2.5% → 2.4% |   13,057 → 11,104 | `ActionView::Helpers::UrlHelper#link_to`                  | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb:198`      |

##### `#<Class:0x0000ffff97d450c0>#_app_views_layouts_application_html_erb__3330320397140266231_3960` (`./app/views/layouts/application.html.erb`)

| Change | Delta |             % | Allocated objects | Callee                                                    | Location                                                                                   |
| -----: | ----: | ------------: | ----------------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| -13.3% |  -267 | 65.2% → 65.4% |     2,011 → 1,744 | `ActionView::Helpers::CsrfHelper#csrf_meta_tags`          | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/csrf_helper.rb:22`        |
| -14.1% |  -108 | 24.8% → 24.7% |         765 → 657 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb:207`  |
| -14.2% |   -15 |          3.4% |          106 → 91 | `ActionView::TemplateRenderer#render_with_layout`         | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb:71` |
| -13.3% |    -6 |          1.5% |           45 → 39 | `ActionView::Helpers::CaptureHelper#content_for`          | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/capture_helper.rb:172`    |
