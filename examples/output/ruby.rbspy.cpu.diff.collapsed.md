# Sampling profile diff

Collected 1,583 → 1,663 samples (+80 samples, +5.1%).

| Category         |  Change | Delta |             % |   Samples |
| ---------------- | ------: | ----: | ------------: | --------: |
| Native           |   +1.6% |   +15 | 60.3% → 58.3% | 954 → 969 |
| Third-party      |   +8.5% |   +48 | 35.5% → 36.7% | 562 → 610 |
| Unknown          |  +30.9% |   +17 |   3.5% → 4.3% |   55 → 72 |
| Standard library |   +9.1% |    +1 |          0.7% |   11 → 12 |
| Ours             | removed |    -1 |   0.1% → 0.0% |     1 → 0 |

Paths starting with `./` or `../` are relative to `/src/app/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
└── 1,582 → 1,662 samples (99.9%) <main> at ./profile.rb
    ├── … 1,474 → 1,469 samples (93.1% → 88.3%) ActionDispatch::Static#call at /usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb
    │   ├── … 1,462 → 1,459 samples (92.4% → 87.7%) ActionDispatch::RequestId#call at /usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb
    │   │   ├── … 1,460 → 1,451 samples (92.2% → 87.3%) ActiveSupport::Callbacks#run_callbacks at /usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb
    │   │   │   ├── … 1,359 → 1,343 samples (85.8% → 80.8%) AbstractController::Rendering#render at /usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb
    │   │   │   │   └── … 1,348 → 1,331 samples (85.2% → 80.0%) ActionView::TemplateRenderer#render at /usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb
    │   │   │   │       └── … 1,343 → 1,323 samples (84.8% → 79.6%) ActiveSupport::Notifications.instrument at /usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb
    │   │   │   │           └── … 1,339 → 1,314 samples (84.6% → 79.0%) Kernel#public_send [c function]
    │   │   │   │               ├── 1,019 → 1,031 samples (64.4% → 62.0%) #<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128
    │   │   │   │               │   └── 1,017 → 1,028 samples (64.2% → 61.8%, self 0.4% → 0.5%, self 0.8% → 1.1% globally) Array#each
    │   │   │   │               │       ├── 745 → 800 samples (47.1% → 48.1%, self 1.5% → 2.0%) block in _app_views_statuses_index_html_erb___4544376073180091116_3128
    │   │   │   │               │       │   ├── 591 → 693 samples (37.3% → 41.7%) ActionView::Helpers::SanitizeHelper#sanitize at /usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb
    │   │   │   │               │       │   │   └── 588 → 687 samples (37.1% → 41.3%) Rails::HTML::Concern::ComposedSanitize#sanitize at /usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb
    │   │   │   │               │       │   │       ├── 215 → 237 samples (13.6% → 14.3%) Rails::HTML::Concern::Serializer::UTF8Encode#serialize
    │   │   │   │               │       │   │       │   └── 208 → 235 samples (13.1% → 14.1%, self 0.7%) Rails::HTML::Sanitizer#properly_encode
    │   │   │   │               │       │   │       │       └── 197 → 218 samples (12.4% → 13.1%) Nokogiri::XML::DocumentFragment#to_html at /usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb
    │   │   │   │               │       │   │       │           ├── 182 → 200 samples (11.5% → 12.0%, self 0.9% → 0.3%) Nokogiri::XML::NodeSet#to_html at /usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb
    │   │   │   │               │       │   │       │           │   ├── 151 → 190 samples (9.5% → 11.4%, self 0.5% → 0.6%) Enumerable#map [c function]
    │   │   │   │               │       │   │       │           │   │   └── … 140 → 173 samples (8.8% → 10.4%) block in each at /usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb
    │   │   │   │               │       │   │       │           │   │       └── 134 → 167 samples (8.5% → 10.0%) (unknown) [c function]
    │   │   │   │               │       │   │       │           │   │           └── 132 → 166 samples (8.3% → 10.0%) block in to_html at /usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb …
    │   │   │   │               │       │   │       │           │   └── 9 → 3 samples (0.6% → 0.2%, self 0.8% → 1.0% globally) Array#join [c function]
    │   │   │   │               │       │   │       │           └── 9 → 14 samples (0.6% → 0.8%, self 1.0% → 1.6% globally) Nokogiri::XML::Node#children [c function]
    │   │   │   │               │       │   │       └── 373 → 450 samples (23.6% → 27.1%) 2 more callees, led by (12.8% → 14.1%) Rails::HTML::Concern::Scrubber::SafeList#scrub
    │   │   │   │               │       │   ├── 23 → 8 samples (1.5% → 0.5%, self 0.9% → 0.3%) ActionView::OutputBuffer#<< at /usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb
    │   │   │   │               │       │   │   └── 8 → 3 samples (0.5% → 0.2%) ActiveSupport::CoreExt::ERBUtil#html_escape at /usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/erb/util.rb
    │   │   │   │               │       │   └── 108 → 65 samples (6.8% → 3.9%) 6 more callees, led by (2.9% → 1.7%) ActionView::Helpers::UrlHelper#link_to at /usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb
    │   │   │   │               │       ├── … 142 → 72 samples (9.0% → 4.3%) block (2 levels) in decorate at /usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb
    │   │   │   │               │       │   └── 140 → 71 samples (8.8% → 4.3%) Kernel#extend [c function]
    │   │   │   │               │       │       └── 134 → 64 samples (8.5% → 3.8%) Module#extend_object [c function]
    │   │   │   │               │       └── 123 → 147 samples (7.8% → 8.8%) 5 more callees, led by (4.5% → 4.8%) block in scrub_attributes at /usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb
    │   │   │   │               └── 313 → 280 samples (19.8% → 16.8%) 2 more callees, led by (16.9% → 14.7%) ActiveSupport::NumberHelper#number_to_delimited at /usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper.rb
    │   │   │   └── 95 → 105 samples (6.0% → 6.3%) 4 more callees, led by (5.7% → 5.5%) block in call at /usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb
    │   │   └── … 0 → 4 samples (0.0% → 0.2%) Random.urandom [c function]
    │   └── 12 → 9 samples (0.8% → 0.5%) ActionDispatch::FileHandler#attempt …
    └── 101 → 180 samples (6.4% → 10.8%) Kernel#require_relative [c function]
        ├── … 23 → 49 samples (1.5% → 2.9%) block (2 levels) in replace_require at /usr/local/lib/ruby/3.4.0/bundled_gems.rb
        │   └── … 23 → 48 samples (1.5% → 2.9%, self 0.7% → 1.5%, self 1.1% → 2.6% globally) Kernel.require [c function]
        │       └── 10 → 19 samples (0.6% → 1.1%, self 3.2% → 4.2% globally) (unknown) [c function]
        └── 78 → 125 samples (4.9% → 7.5%) 11 more callees, led by (2.8% → 5.2%) Rails::Application#initialize! at /usr/local/bundle/gems/railties-8.1.4/lib/rails/application.rb
```

## Hottest functions

### Self samples

#### Regressions

Functions with the largest increase in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |           % | Samples | Function                                                                 | Location                                                                                                       |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| +152.9% |   +26 | 1.1% → 2.6% | 17 → 43 | `Kernel.require [c function]`                                            | `<unknown>`                                                                                                    |
|  +37.3% |   +19 | 3.2% → 4.2% | 51 → 70 | `(unknown) [c function]`                                                 | `<unknown>`                                                                                                    |
|     new |   +19 | 0.0% → 1.1% |  0 → 19 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`          | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |
|  +28.6% |   +18 | 4.0% → 4.9% | 63 → 81 | `Nokogiri::Gumbo.fragment [c function]`                                  | `<unknown>`                                                                                                    |
|  +60.0% |   +18 | 1.9% → 2.9% | 30 → 48 | `Nokogiri::HTML4::Document.new [c function]`                             | `<unknown>`                                                                                                    |
|  +26.4% |   +14 | 3.3% → 4.0% | 53 → 67 | `Nokogiri::XML::Node#html_standard_serialize [c function]`               | `<unknown>`                                                                                                    |
|  +47.8% |   +11 | 1.5% → 2.0% | 23 → 34 | `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` | `<unknown>`                                                                                                    |
| +157.1% |   +11 | 0.4% → 1.1% |  7 → 18 | `Loofah::ScrubBehavior::Node#scrub!`                                     | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |
|  +73.3% |   +11 | 0.9% → 1.6% | 15 → 26 | `String#gsub [c function]`                                               | `<unknown>`                                                                                                    |
|  +62.5% |   +10 | 1.0% → 1.6% | 16 → 26 | `Nokogiri::XML::Node#children [c function]`                              | `<unknown>`                                                                                                    |
| +200.0% |   +10 | 0.3% → 0.9% |  5 → 15 | `Kernel#lambda [c function]`                                             | `<unknown>`                                                                                                    |
| +133.3% |    +8 | 0.4% → 0.8% |  6 → 14 | `IO#read [c function]`                                                   | `<unknown>`                                                                                                    |
| +266.7% |    +8 | 0.2% → 0.7% |  3 → 11 | `Random.urandom [c function]`                                            | `<unknown>`                                                                                                    |
|  +41.2% |    +7 | 1.1% → 1.4% | 17 → 24 | `Class#new [c function]`                                                 | `<unknown>`                                                                                                    |
|  +38.9% |    +7 | 1.1% → 1.5% | 18 → 25 | `Nokogiri::HTML5::Node#write_to`                                         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`                          |
| +350.0% |    +7 | 0.1% → 0.5% |   2 → 9 | `Rails::HTML::Concern::Scrubber::SafeList#scrub`                         | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`                                |
| +350.0% |    +7 | 0.1% → 0.5% |   2 → 9 | `Nokogiri::XML::Node#internal_subset [c function]`                       | `<unknown>`                                                                                                    |
| +116.7% |    +7 | 0.4% → 0.8% |  6 → 13 | `Rails::HTML::PermitScrubber#skip_node?`                                 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`                                |
|  +35.0% |    +7 | 1.3% → 1.6% | 20 → 27 | `String#split [c function]`                                              | `<unknown>`                                                                                                    |
| +700.0% |    +7 | 0.1% → 0.5% |   1 → 8 | `Loofah::ScrubBehavior.resolve_scrubber`                                 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |

##### Native

|  Change | Delta |           % | Samples | Function                                                   | Location    |
| ------: | ----: | ----------: | ------: | ---------------------------------------------------------- | ----------- |
| +152.9% |   +26 | 1.1% → 2.6% | 17 → 43 | `Kernel.require [c function]`                              | `<unknown>` |
|  +37.3% |   +19 | 3.2% → 4.2% | 51 → 70 | `(unknown) [c function]`                                   | `<unknown>` |
|  +28.6% |   +18 | 4.0% → 4.9% | 63 → 81 | `Nokogiri::Gumbo.fragment [c function]`                    | `<unknown>` |
|  +60.0% |   +18 | 1.9% → 2.9% | 30 → 48 | `Nokogiri::HTML4::Document.new [c function]`               | `<unknown>` |
|  +26.4% |   +14 | 3.3% → 4.0% | 53 → 67 | `Nokogiri::XML::Node#html_standard_serialize [c function]` | `<unknown>` |
|  +73.3% |   +11 | 0.9% → 1.6% | 15 → 26 | `String#gsub [c function]`                                 | `<unknown>` |
|  +62.5% |   +10 | 1.0% → 1.6% | 16 → 26 | `Nokogiri::XML::Node#children [c function]`                | `<unknown>` |
| +200.0% |   +10 | 0.3% → 0.9% |  5 → 15 | `Kernel#lambda [c function]`                               | `<unknown>` |
| +133.3% |    +8 | 0.4% → 0.8% |  6 → 14 | `IO#read [c function]`                                     | `<unknown>` |
| +266.7% |    +8 | 0.2% → 0.7% |  3 → 11 | `Random.urandom [c function]`                              | `<unknown>` |
|  +41.2% |    +7 | 1.1% → 1.4% | 17 → 24 | `Class#new [c function]`                                   | `<unknown>` |
| +350.0% |    +7 | 0.1% → 0.5% |   2 → 9 | `Nokogiri::XML::Node#internal_subset [c function]`         | `<unknown>` |
|  +35.0% |    +7 | 1.3% → 1.6% | 20 → 27 | `String#split [c function]`                                | `<unknown>` |
|     new |    +6 | 0.0% → 0.4% |   0 → 6 | `Kernel#require_relative [c function]`                     | `<unknown>` |
| +100.0% |    +5 | 0.3% → 0.6% |  5 → 10 | `Array#flatten [c function]`                               | `<unknown>` |
| +133.3% |    +4 | 0.2% → 0.4% |   3 → 7 | `File.directory? [c function]`                             | `<unknown>` |
| +400.0% |    +4 | 0.1% → 0.3% |   1 → 5 | `Kernel#block_given? [c function]`                         | `<unknown>` |
|     new |    +4 | 0.0% → 0.2% |   0 → 4 | `Kernel#Array [c function]`                                | `<unknown>` |
| +300.0% |    +3 | 0.1% → 0.2% |   1 → 4 | `Integer#to_s [c function]`                                | `<unknown>` |
|  +23.1% |    +3 | 0.8% → 1.0% | 13 → 16 | `Array#join [c function]`                                  | `<unknown>` |

##### Third-party

|  Change | Delta |           % | Samples | Function                                                                                      | Location                                                                                                       |
| ------: | ----: | ----------: | ------: | --------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
|     new |   +19 | 0.0% → 1.1% |  0 → 19 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`                               | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |
| +157.1% |   +11 | 0.4% → 1.1% |  7 → 18 | `Loofah::ScrubBehavior::Node#scrub!`                                                          | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |
|  +38.9% |    +7 | 1.1% → 1.5% | 18 → 25 | `Nokogiri::HTML5::Node#write_to`                                                              | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`                          |
| +350.0% |    +7 | 0.1% → 0.5% |   2 → 9 | `Rails::HTML::Concern::Scrubber::SafeList#scrub`                                              | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`                                |
| +116.7% |    +7 | 0.4% → 0.8% |  6 → 13 | `Rails::HTML::PermitScrubber#skip_node?`                                                      | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`                                |
| +700.0% |    +7 | 0.1% → 0.5% |   1 → 8 | `Loofah::ScrubBehavior.resolve_scrubber`                                                      | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |
| +300.0% |    +6 | 0.1% → 0.5% |   2 → 8 | `block in scrub!`                                                                             | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |
|  +60.0% |    +6 | 0.6% → 1.0% | 10 → 16 | `Nokogiri::HTML5::DocumentFragment#initialize`                                                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb`             |
|     new |    +6 | 0.0% → 0.4% |   0 → 6 | `Nokogiri::XML::Node#xml?`                                                                    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`                            |
| +500.0% |    +5 | 0.1% → 0.4% |   1 → 6 | `Nokogiri::XML::Node#to_format`                                                               | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`                            |
|  +35.7% |    +5 | 0.9% → 1.1% | 14 → 19 | `Loofah::Scrubber#traverse_conditionally_bottom_up`                                           | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`                                                  |
| +500.0% |    +5 | 0.1% → 0.4% |   1 → 6 | `I18n::Base#normalize_keys`                                                                   | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`                                                               |
| +250.0% |    +5 | 0.1% → 0.4% |   2 → 7 | `Loofah::HTML5::Scrub.prefixed_attribute_name`                                                | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                                               |
|  +44.4% |    +4 | 0.6% → 0.8% |  9 → 13 | `block in each`                                                                               | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`                        |
| +200.0% |    +4 | 0.1% → 0.4% |   2 → 6 | `I18n::Base#normalize_key`                                                                    | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`                                                               |
|  +66.7% |    +4 | 0.4% → 0.6% |  6 → 10 | `Nokogiri::XML::Node#cdata?`                                                                  | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`                            |
| +400.0% |    +4 | 0.1% → 0.3% |   1 → 5 | `Loofah::DocumentDecorator#initialize`                                                        | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                                  |
|     new |    +4 | 0.0% → 0.2% |   0 → 4 | `ActionDispatch::Http::MimeNegotiation#params_readable?`                                      | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/mime_negotiation.rb`                         |
|  +25.0% |    +3 | 0.8% → 0.9% | 12 → 15 | `block (2 levels) in translate`                                                               | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`                                             |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`                             |

##### Unknown

|  Change | Delta |           % | Samples | Function                                                                                | Location    |
| ------: | ----: | ----------: | ------: | --------------------------------------------------------------------------------------- | ----------- |
|  +47.8% |   +11 | 1.5% → 2.0% | 23 → 34 | `block in _app_views_statuses_index_html_erb___4544376073180091116_3128`                | `<unknown>` |
|  +50.0% |    +6 | 0.8% → 1.1% | 12 → 18 | `Array#each`                                                                            | `<unknown>` |
| +200.0% |    +2 | 0.1% → 0.2% |   1 → 3 | `block (2 levels) in _app_views_statuses_index_html_erb___4544376073180091116_3128`     | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `Kernel#tap`                                                                            | `<unknown>` |
| +100.0% |    +1 |        0.1% |   1 → 2 | `Time#initialize`                                                                       | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `ActionController::Base#allow_forgery_protection`                                       | `<unknown>` |
| +100.0% |    +1 |        0.1% |   1 → 2 | `IO#readline`                                                                           | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `ActiveSupport::NumberHelper::NumberConverter#validate_float?`                          | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `Dir.glob`                                                                              | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `ActionController::Base#csrf_token_storage_strategy`                                    | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `ActiveSupport::TaggedLogging#pop_tags`                                                 | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `ActiveSupport::NumberHelper::NumberConverter.namespace`                                | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `ActionController::Base.logger`                                                         | `<unknown>` |

#### Improvements

Functions with the largest decrease in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

| Change | Delta |           % |  Samples | Function                                                            | Location                                                                                          |
| -----: | ----: | ----------: | -------: | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -52.6% |   -71 | 8.5% → 3.8% | 135 → 64 | `Module#extend_object [c function]`                                 | `<unknown>`                                                                                       |
| -61.3% |   -19 | 2.0% → 0.7% |  31 → 12 | `Hash#merge [c function]`                                           | `<unknown>`                                                                                       |
| -90.0% |   -18 | 1.3% → 0.1% |   20 → 2 | `Hash#transform_keys [c function]`                                  | `<unknown>`                                                                                       |
| -51.7% |   -15 | 1.8% → 0.8% |  29 → 14 | `String#gsub! [c function]`                                         | `<unknown>`                                                                                       |
| -66.7% |   -14 | 1.3% → 0.4% |   21 → 7 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options`  | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |
| -82.4% |   -14 | 1.1% → 0.2% |   17 → 3 | `Hash#except [c function]`                                          | `<unknown>`                                                                                       |
| -50.0% |   -13 | 1.6% → 0.8% |  26 → 13 | `Kernel#dup [c function]`                                           | `<unknown>`                                                                                       |
| -60.0% |   -12 | 1.3% → 0.5% |   20 → 8 | `ActionView::OutputBuffer#<<`                                       | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`                              |
| -66.7% |   -10 | 0.9% → 0.3% |   15 → 5 | `Nokogiri::XML::NodeSet#to_html`                                    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`           |
| -62.5% |   -10 | 1.0% → 0.4% |   16 → 6 | `Nokogiri::XML::DocumentFragment.new`                               | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`  |
| -50.0% |    -8 | 1.0% → 0.5% |   16 → 8 | `Nokogiri::XML::Document#decorators`                                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`           |
| -50.0% |    -6 | 0.8% → 0.4% |   12 → 6 | `I18n::Backend::Base#translate`                                     | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb`                                     |
| -85.7% |    -6 | 0.4% → 0.1% |    7 → 1 | `ActionView::Helpers::TagHelper::TagBuilder#content_tag_string`     | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`                   |
| -12.0% |    -6 | 3.2% → 2.6% |  50 → 44 | `Digest::Base#<< [c function]`                                      | `<unknown>`                                                                                       |
| -85.7% |    -6 | 0.4% → 0.1% |    7 → 1 | `ActionView::Helpers::UrlHelper#convert_options_to_data_attributes` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb`                   |
| -85.7% |    -6 | 0.4% → 0.1% |    7 → 1 | `Hash#merge! [c function]`                                          | `<unknown>`                                                                                       |
| -83.3% |    -5 | 0.4% → 0.1% |    6 → 1 | `Integer#upto [c function]`                                         | `<unknown>`                                                                                       |
| -71.4% |    -5 | 0.4% → 0.1% |    7 → 2 | `Rails::HTML::Concern::Serializer::UTF8Encode#serialize`            | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`                   |
| -71.4% |    -5 | 0.4% → 0.1% |    7 → 2 | `Rails::HTML::PermitScrubber#scrub`                                 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`                   |
| -83.3% |    -5 | 0.4% → 0.1% |    6 → 1 | `Loofah::HTML5::Scrub.scrub_uri_attribute`                          | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                                  |

##### Native

|  Change | Delta |           % |  Samples | Function                                     | Location    |
| ------: | ----: | ----------: | -------: | -------------------------------------------- | ----------- |
|  -52.6% |   -71 | 8.5% → 3.8% | 135 → 64 | `Module#extend_object [c function]`          | `<unknown>` |
|  -61.3% |   -19 | 2.0% → 0.7% |  31 → 12 | `Hash#merge [c function]`                    | `<unknown>` |
|  -90.0% |   -18 | 1.3% → 0.1% |   20 → 2 | `Hash#transform_keys [c function]`           | `<unknown>` |
|  -51.7% |   -15 | 1.8% → 0.8% |  29 → 14 | `String#gsub! [c function]`                  | `<unknown>` |
|  -82.4% |   -14 | 1.1% → 0.2% |   17 → 3 | `Hash#except [c function]`                   | `<unknown>` |
|  -50.0% |   -13 | 1.6% → 0.8% |  26 → 13 | `Kernel#dup [c function]`                    | `<unknown>` |
|  -12.0% |    -6 | 3.2% → 2.6% |  50 → 44 | `Digest::Base#<< [c function]`               | `<unknown>` |
|  -85.7% |    -6 | 0.4% → 0.1% |    7 → 1 | `Hash#merge! [c function]`                   | `<unknown>` |
|  -83.3% |    -5 | 0.4% → 0.1% |    6 → 1 | `Integer#upto [c function]`                  | `<unknown>` |
|  -71.4% |    -5 | 0.4% → 0.1% |    7 → 2 | `ERB::Util.html_escape [c function]`         | `<unknown>` |
|  -57.1% |    -4 | 0.4% → 0.2% |    7 → 3 | `Kernel#public_send [c function]`            | `<unknown>` |
| removed |    -4 | 0.3% → 0.0% |    4 → 0 | `OpenSSL::Random.random_bytes [c function]`  | `<unknown>` |
|  -80.0% |    -4 | 0.3% → 0.1% |    5 → 1 | `Hash#initialize_copy [c function]`          | `<unknown>` |
|  -40.0% |    -4 | 0.6% → 0.4% |   10 → 6 | `Nokogiri::XML::Attr#value= [c function]`    | `<unknown>` |
| removed |    -3 | 0.2% → 0.0% |    3 → 0 | `Regexp#match [c function]`                  | `<unknown>` |
|  -37.5% |    -3 | 0.5% → 0.3% |    8 → 5 | `File.file? [c function]`                    | `<unknown>` |
|  -13.3% |    -2 | 0.9% → 0.8% |  15 → 13 | `Hash#each [c function]`                     | `<unknown>` |
|  -40.0% |    -2 | 0.3% → 0.2% |    5 → 3 | `Nokogiri::XML::NodeSet#length [c function]` | `<unknown>` |
|  -66.7% |    -2 | 0.2% → 0.1% |    3 → 1 | `Kernel#initialize_dup [c function]`         | `<unknown>` |
| removed |    -2 | 0.1% → 0.0% |    2 → 0 | `Kernel#respond_to? [c function]`            | `<unknown>` |

##### Third-party

|  Change | Delta |           % | Samples | Function                                                                                                   | Location                                                                                          |
| ------: | ----: | ----------: | ------: | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
|  -66.7% |   -14 | 1.3% → 0.4% |  21 → 7 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options`                                         | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |
|  -60.0% |   -12 | 1.3% → 0.5% |  20 → 8 | `ActionView::OutputBuffer#<<`                                                                              | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`                              |
|  -66.7% |   -10 | 0.9% → 0.3% |  15 → 5 | `Nokogiri::XML::NodeSet#to_html`                                                                           | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`           |
|  -62.5% |   -10 | 1.0% → 0.4% |  16 → 6 | `Nokogiri::XML::DocumentFragment.new`                                                                      | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`  |
|  -50.0% |    -8 | 1.0% → 0.5% |  16 → 8 | `Nokogiri::XML::Document#decorators`                                                                       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`           |
|  -50.0% |    -6 | 0.8% → 0.4% |  12 → 6 | `I18n::Backend::Base#translate`                                                                            | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb`                                     |
|  -85.7% |    -6 | 0.4% → 0.1% |   7 → 1 | `ActionView::Helpers::TagHelper::TagBuilder#content_tag_string`                                            | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`                   |
|  -85.7% |    -6 | 0.4% → 0.1% |   7 → 1 | `ActionView::Helpers::UrlHelper#convert_options_to_data_attributes`                                        | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb`                   |
|  -71.4% |    -5 | 0.4% → 0.1% |   7 → 2 | `Rails::HTML::Concern::Serializer::UTF8Encode#serialize`                                                   | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`                   |
|  -71.4% |    -5 | 0.4% → 0.1% |   7 → 2 | `Rails::HTML::PermitScrubber#scrub`                                                                        | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`                   |
|  -83.3% |    -5 | 0.4% → 0.1% |   6 → 1 | `Loofah::HTML5::Scrub.scrub_uri_attribute`                                                                 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                                  |
|  -83.3% |    -5 | 0.4% → 0.1% |   6 → 1 | `Nokogiri::XML::Node#attributes`                                                                           | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`               |
|  -16.7% |    -4 | 1.5% → 1.2% | 24 → 20 | `Nokogiri::XML::NodeSet#each`                                                                              | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`           |
| removed |    -4 | 0.3% → 0.0% |   4 → 0 | `Rails::HTML::PermitScrubber#initialize`                                                                   | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`                   |
| removed |    -4 | 0.3% → 0.0% |   4 → 0 | `I18n::Utils.except`                                                                                       | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/utils.rb`                                            |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `block in define_url_helper`                                                                               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`                |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `Loofah.html5_fragment`                                                                                    | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah.rb`                                              |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `ActionView::Helpers::TagHelper::TagBuilder#tag_option`                                                    | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`                   |
|  -75.0% |    -3 | 0.3% → 0.1% |   4 → 1 | `ActiveSupport::CoreExt::ERBUtil#html_escape`                                                              | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/erb/util.rb`              |
|  -60.0% |    -3 | 0.3% → 0.1% |   5 → 2 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#parameterize_args` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`                |

##### Unknown

|  Change | Delta |           % | Samples | Function                                                 | Location    |
| ------: | ----: | ----------: | ------: | -------------------------------------------------------- | ----------- |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `ActiveSupport::NumberHelper::NumberConverter#namespace` | `<unknown>` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `ActionView::Helpers::ControllerHelper#response`         | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `Hash#initialize`                                        | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `Array#select`                                           | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<compiled>`                                             | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ActionController::Base#default_url_options`             | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ActionController::Base._renderers`                      | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `AbstractController::Base.config`                        | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ActionDispatch::Callbacks#__callbacks`                  | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ActionView::LookupContext::Accessors#formats=`          | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ActionController::Metal#session`                        | `<unknown>` |

#### Lines

Lines with the largest change in contribution to each function's self samples.

##### `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb`)

| Change | Delta |             % | Samples | Location                                                                                                          |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------------------------------------------------------------------- |
|    new |   +19 | 0.0% → 100.0% |  0 → 19 | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb:37` |

##### `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

| Change | Delta |      % | Samples | Location |
| -----: | ----: | -----: | ------: | -------- |
| +47.8% |   +11 | 100.0% | 23 → 34 | 29       |

##### `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

|  Change | Delta |      % | Samples | Location                                                         |
| ------: | ----: | -----: | ------: | ---------------------------------------------------------------- |
| +157.1% |   +11 | 100.0% |  7 → 18 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:48` |

##### `Nokogiri::HTML5::Node#write_to` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`)

| Change | Delta |      % | Samples | Location                                                                                 |
| -----: | ----: | -----: | ------: | ---------------------------------------------------------------------------------------- |
| +38.9% |    +7 | 100.0% | 18 → 25 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb:68` |

##### `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`)

|  Change | Delta |      % | Samples | Location                                                                            |
| ------: | ----: | -----: | ------: | ----------------------------------------------------------------------------------- |
| +350.0% |    +7 | 100.0% |   2 → 9 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:172` |

##### `Rails::HTML::PermitScrubber#skip_node?` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`)

|  Change | Delta |      % | Samples | Location                                                                           |
| ------: | ----: | -----: | ------: | ---------------------------------------------------------------------------------- |
| +116.7% |    +7 | 100.0% |  6 → 13 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:89` |

##### `Loofah::ScrubBehavior.resolve_scrubber` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

|  Change | Delta |      % | Samples | Location                                                         |
| ------: | ----: | -----: | ------: | ---------------------------------------------------------------- |
| +700.0% |    +7 | 100.0% |   1 → 8 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:66` |

##### `block in scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

|  Change | Delta |      % | Samples | Location                                                         |
| ------: | ----: | -----: | ------: | ---------------------------------------------------------------- |
| +300.0% |    +6 | 100.0% |   2 → 8 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:53` |

##### `Nokogiri::HTML5::DocumentFragment#initialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb`)

| Change | Delta |      % | Samples | Location                                                                                               |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------------------------------------ |
| +60.0% |    +6 | 100.0% | 10 → 16 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb:171` |

##### `Nokogiri::XML::Node#xml?` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`)

| Change | Delta |             % | Samples | Location                                                                                 |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------------------------------------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1274` |

##### `Nokogiri::XML::Node#to_format` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`)

|  Change | Delta |      % | Samples | Location                                                                                 |
| ------: | ----: | -----: | ------: | ---------------------------------------------------------------------------------------- |
| +500.0% |    +5 | 100.0% |   1 → 6 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1679` |

##### `Loofah::Scrubber#traverse_conditionally_bottom_up` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`)

| Change | Delta |      % | Samples | Location                                                          |
| -----: | ----: | -----: | ------: | ----------------------------------------------------------------- |
| +35.7% |    +5 | 100.0% | 14 → 19 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb:138` |

##### `I18n::Base#normalize_keys` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`)

|  Change | Delta |      % | Samples | Location                                             |
| ------: | ----: | -----: | ------: | ---------------------------------------------------- |
| +500.0% |    +5 | 100.0% |   1 → 6 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:401` |

##### `Loofah::HTML5::Scrub.prefixed_attribute_name` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`)

|  Change | Delta |      % | Samples | Location                                                             |
| ------: | ----: | -----: | ------: | -------------------------------------------------------------------- |
| +250.0% |    +5 | 100.0% |   2 → 7 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:105` |

##### `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`)

| Change | Delta |      % | Samples | Location                                                                                    |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------------------------- |
| +44.4% |    +4 | 100.0% |  9 → 13 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:238` |

##### `I18n::Base#normalize_key` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`)

|  Change | Delta |      % | Samples | Location                                             |
| ------: | ----: | -----: | ------: | ---------------------------------------------------- |
| +200.0% |    +4 | 100.0% |   2 → 6 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb:492` |

##### `Nokogiri::XML::Node#cdata?` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`)

| Change | Delta |      % | Samples | Location                                                                                 |
| -----: | ----: | -----: | ------: | ---------------------------------------------------------------------------------------- |
| +66.7% |    +4 | 100.0% |  6 → 10 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:1269` |

##### `Loofah::DocumentDecorator#initialize` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

|  Change | Delta |      % | Samples | Location                                                          |
| ------: | ----: | -----: | ------: | ----------------------------------------------------------------- |
| +400.0% |    +4 | 100.0% |   1 → 5 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb:130` |

##### `ActionDispatch::Http::MimeNegotiation#params_readable?` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/mime_negotiation.rb`)

| Change | Delta |             % | Samples | Location                                                                                   |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------ |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/mime_negotiation.rb:227` |

##### `block (2 levels) in translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`)

| Change | Delta |      % | Samples | Location                                                              |
| -----: | ----: | -----: | ------: | --------------------------------------------------------------------- |
| +25.0% |    +3 | 100.0% | 12 → 15 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb:63` |

##### `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`)

| Change | Delta |             % | Samples | Location                                                                               |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:232` |

##### `Array#each` (`<unknown>`)

| Change | Delta |      % | Samples | Location |
| -----: | ----: | -----: | ------: | -------- |
| +50.0% |    +6 | 100.0% | 12 → 18 | 231      |

##### `block (2 levels) in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

|  Change | Delta |      % | Samples | Location |
| ------: | ----: | -----: | ------: | -------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | 19       |

##### `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

| Change | Delta |             % | Samples | Location |
| -----: | ----: | ------------: | ------: | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | 33       |

##### `Kernel#tap` (`<unknown>`)

| Change | Delta |             % | Samples | Location |
| -----: | ----: | ------------: | ------: | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | 93       |

##### `Time#initialize` (`<unknown>`)

|  Change | Delta |      % | Samples | Location |
| ------: | ----: | -----: | ------: | -------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | 453      |

##### `ActionController::Base#allow_forgery_protection` (`<unknown>`)

| Change | Delta |             % | Samples | Location |
| -----: | ----: | ------------: | ------: | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | 86       |

##### `IO#readline` (`<unknown>`)

|  Change | Delta |      % | Samples | Location |
| ------: | ----: | -----: | ------: | -------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | 135      |

##### `ActiveSupport::NumberHelper::NumberConverter#validate_float?` (`<unknown>`)

| Change | Delta |             % | Samples | Location |
| -----: | ----: | ------------: | ------: | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | 17       |

##### `Dir.glob` (`<unknown>`)

| Change | Delta |             % | Samples | Location |
| -----: | ----: | ------------: | ------: | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | 413      |

##### `ActionController::Base#csrf_token_storage_strategy` (`<unknown>`)

| Change | Delta |             % | Samples | Location |
| -----: | ----: | ------------: | ------: | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | 106      |

##### `ActiveSupport::TaggedLogging#pop_tags` (`<unknown>`)

| Change | Delta |             % | Samples | Location |
| -----: | ----: | ------------: | ------: | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | 139      |

##### `ActiveSupport::NumberHelper::NumberConverter.namespace` (`<unknown>`)

| Change | Delta |             % | Samples | Location |
| -----: | ----: | ------------: | ------: | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | 14       |

##### `ActionController::Base.logger` (`<unknown>`)

| Change | Delta |             % | Samples | Location |
| -----: | ----: | ------------: | ------: | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | 12       |

##### `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`)

|  Change | Delta |             % | Samples | Location                                                                                                |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------- |
| removed |   -21 | 100.0% → 0.0% |  21 → 0 | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb:164` |
|     new |    +7 | 0.0% → 100.0% |   0 → 7 | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb:167`   |

##### `ActionView::OutputBuffer#<<` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`)

| Change | Delta |      % | Samples | Location                                                                |
| -----: | ----: | -----: | ------: | ----------------------------------------------------------------------- |
| -60.0% |   -12 | 100.0% |  20 → 8 | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb:52` |

##### `Nokogiri::XML::NodeSet#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`)

| Change | Delta |      % | Samples | Location                                                                                    |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------------------------- |
| -66.7% |   -10 | 100.0% |  15 → 5 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:356` |

##### `Nokogiri::XML::DocumentFragment.new` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`)

| Change | Delta |      % | Samples | Location                                                                                            |
| -----: | ----: | -----: | ------: | --------------------------------------------------------------------------------------------------- |
| -62.5% |   -10 | 100.0% |  16 → 6 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb:46` |

##### `Nokogiri::XML::Document#decorators` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`)

| Change | Delta |      % | Samples | Location                                                                                    |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------------------------- |
| -50.0% |    -8 | 100.0% |  16 → 8 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb:372` |

##### `I18n::Backend::Base#translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb`)

| Change | Delta |      % | Samples | Location                                                         |
| -----: | ----: | -----: | ------: | ---------------------------------------------------------------- |
| -50.0% |    -6 | 100.0% |  12 → 6 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb:69` |

##### `ActionView::Helpers::TagHelper::TagBuilder#content_tag_string` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`)

| Change | Delta |      % | Samples | Location                                                                            |
| -----: | ----: | -----: | ------: | ----------------------------------------------------------------------------------- |
| -85.7% |    -6 | 100.0% |   7 → 1 | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb:233` |

##### `ActionView::Helpers::UrlHelper#convert_options_to_data_attributes` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb`)

| Change | Delta |      % | Samples | Location                                                                            |
| -----: | ----: | -----: | ------: | ----------------------------------------------------------------------------------- |
| -85.7% |    -6 | 100.0% |   7 → 1 | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb:720` |

##### `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`)

| Change | Delta |      % | Samples | Location                                                                            |
| -----: | ----: | -----: | ------: | ----------------------------------------------------------------------------------- |
| -71.4% |    -5 | 100.0% |   7 → 2 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb:193` |

##### `Rails::HTML::PermitScrubber#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`)

| Change | Delta |      % | Samples | Location                                                                           |
| -----: | ----: | -----: | ------: | ---------------------------------------------------------------------------------- |
| -71.4% |    -5 | 100.0% |   7 → 2 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:80` |

##### `Loofah::HTML5::Scrub.scrub_uri_attribute` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`)

| Change | Delta |      % | Samples | Location                                                             |
| -----: | ----: | -----: | ------: | -------------------------------------------------------------------- |
| -83.3% |    -5 | 100.0% |   6 → 1 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb:292` |

##### `Nokogiri::XML::Node#attributes` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`)

| Change | Delta |      % | Samples | Location                                                                                |
| -----: | ----: | -----: | ------: | --------------------------------------------------------------------------------------- |
| -83.3% |    -5 | 100.0% |   6 → 1 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb:741` |

##### `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`)

| Change | Delta |      % | Samples | Location                                                                                    |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------------------------- |
| -16.7% |    -4 | 100.0% | 24 → 20 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb:240` |

##### `Rails::HTML::PermitScrubber#initialize` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`)

|  Change | Delta |             % | Samples | Location                                                                           |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------------------------------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb:56` |

##### `I18n::Utils.except` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/utils.rb`)

|  Change | Delta |             % | Samples | Location                                                 |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/utils.rb:9` |

##### `block in define_url_helper` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`)

|  Change | Delta |             % | Samples | Location                                                                                 |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/route_set.rb:344` |

##### `Loofah.html5_fragment` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah.rb`)

|  Change | Delta |             % | Samples | Location                                                 |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah.rb:104` |

##### `ActionView::Helpers::TagHelper::TagBuilder#tag_option` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`)

|  Change | Delta |             % | Samples | Location                                                                              |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/tag_helper.rb:310` |

##### `ActiveSupport::CoreExt::ERBUtil#html_escape` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/erb/util.rb`)

| Change | Delta |      % | Samples | Location                                                                                |
| -----: | ----: | -----: | ------: | --------------------------------------------------------------------------------------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/erb/util.rb:17` |

##### `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#parameterize_args` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`)

| Change | Delta |      % | Samples | Location                                                                               |
| -----: | ----: | -----: | ------: | -------------------------------------------------------------------------------------- |
| -60.0% |    -3 | 100.0% |   5 → 2 | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb:256` |

##### `ActiveSupport::NumberHelper::NumberConverter#namespace` (`<unknown>`)

|  Change | Delta |             % | Samples | Location |
| ------: | ----: | ------------: | ------: | -------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | 14       |

##### `ActionView::Helpers::ControllerHelper#response` (`<unknown>`)

|  Change | Delta |             % | Samples | Location |
| ------: | ----: | ------------: | ------: | -------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | 18       |

##### `Hash#initialize` (`<unknown>`)

|  Change | Delta |             % | Samples | Location |
| ------: | ----: | ------------: | ------: | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | 39       |

##### `Array#select` (`<unknown>`)

|  Change | Delta |             % | Samples | Location |
| ------: | ----: | ------------: | ------: | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | 276      |

##### `<compiled>` (`<unknown>`)

|  Change | Delta |             % | Samples | Location |
| ------: | ----: | ------------: | ------: | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | 4        |

##### `ActionController::Base#default_url_options` (`<unknown>`)

|  Change | Delta |             % | Samples | Location |
| ------: | ----: | ------------: | ------: | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | 100      |

##### `ActionController::Base._renderers` (`<unknown>`)

|  Change | Delta |             % | Samples | Location |
| ------: | ----: | ------------: | ------: | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | 43       |

##### `AbstractController::Base.config` (`<unknown>`)

|  Change | Delta |             % | Samples | Location |
| ------: | ----: | ------------: | ------: | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | 49       |

##### `ActionDispatch::Callbacks#__callbacks` (`<unknown>`)

|  Change | Delta |             % | Samples | Location |
| ------: | ----: | ------------: | ------: | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | 70       |

##### `ActionView::LookupContext::Accessors#formats=` (`<unknown>`)

|  Change | Delta |             % | Samples | Location |
| ------: | ----: | ------------: | ------: | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | 34       |

##### `ActionController::Metal#session` (`<unknown>`)

|  Change | Delta |             % | Samples | Location |
| ------: | ----: | ------------: | ------: | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | 176      |

#### Callers

Callers with the largest change in contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `Kernel.require [c function]` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                | Location                                    |
| ------: | ----: | -----: | ------: | ------------------------------------- | ------------------------------------------- |
| +152.9% |   +26 | 100.0% | 17 → 43 | `block (2 levels) in replace_require` | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb` |

##### `(unknown) [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                 | Location                                                                                |
| ------: | ----: | ------------: | ------: | -------------------------------------- | --------------------------------------------------------------------------------------- |
| +105.6% |   +19 | 35.3% → 52.9% | 18 → 37 | `Kernel.require [c function]`          | `<unknown>`                                                                             |
| +300.0% |    +3 |   2.0% → 5.7% |   1 → 4 | `Kernel#require [c function]`          | `<unknown>`                                                                             |
|  -11.8% |    -2 | 33.3% → 21.4% | 17 → 15 | `Kernel#require_relative [c function]` | `<unknown>`                                                                             |
|  -50.0% |    -1 |   3.9% → 1.4% |   2 → 1 | `block in each`                        | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |

##### `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb`)

| Change | Delta |             % | Samples | Caller                                                            | Location                                                                                                       |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
|    new |   +19 | 0.0% → 100.0% |  0 → 19 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |

##### `Nokogiri::Gumbo.fragment [c function]` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                         | Location                                                                                           |
| -----: | ----: | -----: | ------: | ---------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| +28.6% |   +18 | 100.0% | 63 → 81 | `Nokogiri::HTML5::DocumentFragment#initialize` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb` |

##### `Nokogiri::HTML4::Document.new [c function]` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                             | Location                                                      |
| -----: | ----: | -----: | ------: | -------------------------------------------------- | ------------------------------------------------------------- |
| +60.0% |   +18 | 100.0% | 30 → 48 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |

##### `Nokogiri::XML::Node#html_standard_serialize [c function]` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                           | Location                                                                              |
| -----: | ----: | -----: | ------: | -------------------------------- | ------------------------------------------------------------------------------------- |
| +26.4% |   +14 | 100.0% | 53 → 67 | `Nokogiri::HTML5::Node#write_to` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb` |

##### `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

| Change | Delta |      % | Samples | Caller       | Location    |
| -----: | ----: | -----: | ------: | ------------ | ----------- |
| +47.8% |   +11 | 100.0% | 23 → 34 | `Array#each` | `<unknown>` |

##### `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

|  Change | Delta |             % | Samples | Caller                                           | Location                                                                        |
| ------: | ----: | ------------: | ------: | ------------------------------------------------ | ------------------------------------------------------------------------------- |
| +183.3% |   +11 | 85.7% → 94.4% |  6 → 17 | `Rails::HTML::Concern::Scrubber::SafeList#scrub` | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb` |

##### `String#gsub [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                              | Location                                                                              |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| +150.0% |    +6 | 26.7% → 38.5% |  4 → 10 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape_segment` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb` |
|  +66.7% |    +2 | 20.0% → 19.2% |   3 → 5 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape`         | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb` |
| +100.0% |    +2 | 13.3% → 15.4% |   2 → 4 | `Loofah::HTML5::Scrub.decode_numeric_character_references`          | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                      |
|     new |    +2 |   0.0% → 7.7% |   0 → 2 | `Loofah::HTML5::Scrub.allowed_uri?`                                 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                      |
|  -20.0% |    -1 | 33.3% → 15.4% |   5 → 4 | `block in force_correct_attribute_escaping!`                        | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                      |

##### `Nokogiri::XML::Node#children [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                              | Location                                                                                         |
| ------: | ----: | ------------: | ------: | --------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| +100.0% |    +5 | 31.3% → 38.5% |  5 → 10 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`                                    |
|  +80.0% |    +4 | 31.3% → 34.6% |   5 → 9 | `Loofah::ScrubBehavior::Node#scrub!`                | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                    |
|  +16.7% |    +1 | 37.5% → 26.9% |   6 → 7 | `Nokogiri::XML::DocumentFragment#to_html`           | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb` |

##### `Kernel#lambda [c function]` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                           | Location                                                                              |
| ------: | ----: | -----: | ------: | -------------------------------- | ------------------------------------------------------------------------------------- |
| +200.0% |   +10 | 100.0% |  5 → 15 | `Nokogiri::HTML5::Node#write_to` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb` |

##### `IO#read [c function]` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                           | Location                                                                         |
| ------: | ----: | -----: | ------: | ------------------------------------------------ | -------------------------------------------------------------------------------- |
| +133.3% |    +8 | 100.0% |  6 → 14 | `TZInfo::DataSources::ZoneinfoReader#check_read` | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb` |

##### `Random.urandom [c function]` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                            | Location                                                        |
| ------: | ----: | -----: | ------: | --------------------------------- | --------------------------------------------------------------- |
| +266.7% |    +8 | 100.0% |  3 → 11 | `SecureRandom.gen_random_urandom` | `/usr/local/bundle/gems/securerandom-0.4.1/lib/securerandom.rb` |

##### `Class#new [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                 | Location                                                                                          |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| +900.0% |    +9 |  5.9% → 41.7% |  1 → 10 | `ActiveSupport::NumberHelper::NumberConverter.convert` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |
|  -71.4% |    -5 |  41.2% → 8.3% |   7 → 2 | `Rails::HTML::Concern::Scrubber::SafeList#scrub`       | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`                   |
|     new |    +4 |  0.0% → 16.7% |   0 → 4 | `TZInfo::DayOfMonthTransitionRule#get_day`             | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/transition_rule.rb`                               |
|     new |    +2 |   0.0% → 8.3% |   0 → 2 | `ActionController::AllowBrowser#allow_browser`         | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/allow_browser.rb`            |
|  +50.0% |    +1 | 11.8% → 12.5% |   2 → 3 | `Nokogiri::HTML5::Node#write_to`                       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`             |

##### `Nokogiri::HTML5::Node#write_to` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`)

| Change | Delta |      % | Samples | Caller                          | Location                                                                            |
| -----: | ----: | -----: | ------: | ------------------------------- | ----------------------------------------------------------------------------------- |
| +38.9% |    +7 | 100.0% | 18 → 25 | `Nokogiri::XML::Node#serialize` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb` |

##### `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`)

|  Change | Delta |      % | Samples | Caller                                            | Location                                                                        |
| ------: | ----: | -----: | ------: | ------------------------------------------------- | ------------------------------------------------------------------------------- |
| +350.0% |    +7 | 100.0% |   2 → 9 | `Rails::HTML::Concern::ComposedSanitize#sanitize` | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb` |

##### `Nokogiri::XML::Node#internal_subset [c function]` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                  | Location    |
| ------: | ----: | -----: | ------: | --------------------------------------- | ----------- |
| +350.0% |    +7 | 100.0% |   2 → 9 | `Nokogiri::Gumbo.fragment [c function]` | `<unknown>` |

##### `Rails::HTML::PermitScrubber#skip_node?` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`)

|  Change | Delta |      % | Samples | Caller                              | Location                                                                        |
| ------: | ----: | -----: | ------: | ----------------------------------- | ------------------------------------------------------------------------------- |
| +116.7% |    +7 | 100.0% |  6 → 13 | `Rails::HTML::PermitScrubber#scrub` | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb` |

##### `String#split [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                          | Location                                                                                                       |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
|  +62.5% |    +5 | 40.0% → 48.1% |  8 → 13 | `Loofah::HTML5::Scrub.scrub_uri_attribute`                      | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                                               |
|  +27.3% |    +3 | 55.0% → 51.9% | 11 → 14 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |
| removed |    -1 |   5.0% → 0.0% |   1 → 0 | `block (2 levels) in replace_require`                           | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb`                                                                    |

##### `Loofah::ScrubBehavior.resolve_scrubber` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

|  Change | Delta |      % | Samples | Caller                               | Location                                                      |
| ------: | ----: | -----: | ------: | ------------------------------------ | ------------------------------------------------------------- |
| +700.0% |    +7 | 100.0% |   1 → 8 | `Loofah::ScrubBehavior::Node#scrub!` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |

##### `Kernel#require_relative [c function]` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                 | Location    |
| -----: | ----: | -----------: | ------: | -------------------------------------- | ----------- |
|    new |    +4 | 0.0% → 66.7% |   0 → 4 | `Kernel#require_relative [c function]` | `<unknown>` |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `Kernel.require [c function]`          | `<unknown>` |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `Kernel#require [c function]`          | `<unknown>` |

##### `Array#flatten [c function]` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                                 | Location                                                           |
| ------: | ----: | -----: | ------: | ------------------------------------------------------ | ------------------------------------------------------------------ |
| +100.0% |    +5 | 100.0% |  5 → 10 | `I18n::Backend::Fallbacks#extract_non_symbol_default!` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb` |

##### `File.directory? [c function]` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                    | Location                                                                              |
| ------: | ----: | -------------: | ------: | ------------------------- | ------------------------------------------------------------------------------------- |
| +100.0% |    +3 | 100.0% → 85.7% |   3 → 6 | `block in enum_timezones` | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_data_source.rb` |
|     new |    +1 |   0.0% → 14.3% |   0 → 1 | `block in expanded`       | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/paths.rb`                            |

##### `Kernel#block_given? [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                           | Location                                                                                |
| ------: | ----: | ------------: | ------: | -------------------------------- | --------------------------------------------------------------------------------------- |
|     new |    +4 |  0.0% → 80.0% |   0 → 4 | `Nokogiri::XML::NodeSet#each`    | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `TZInfo::Timestamp.for`          | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/timestamp.rb`                           |
|     new |    +1 |  0.0% → 20.0% |   0 → 1 | `Nokogiri::HTML5::Node#write_to` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`   |

##### `Kernel#Array [c function]` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                         | Location                                                                                |
| -----: | ----: | -----------: | ------: | ---------------------------------------------- | --------------------------------------------------------------------------------------- |
|    new |    +3 | 0.0% → 75.0% |   0 → 3 | `ActionView::AbstractRenderer#prepend_formats` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/abstract_renderer.rb` |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `ActionDispatch::SSL#flag_cookies_as_secure!`  | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb`         |

##### `Integer#to_s [c function]` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                                          | Location                                                                                                       |
| ------: | ----: | -----: | ------: | --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |

##### `Array#join [c function]` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                            | Location                                                                                                       |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
|    new |    +8 |  0.0% → 50.0% |   0 → 8 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`   | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |
| -66.7% |    -6 | 69.2% → 18.8% |   9 → 3 | `Nokogiri::XML::NodeSet#to_html`                                  | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`                        |
| +25.0% |    +1 | 30.8% → 31.3% |   4 → 5 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |

##### `block in scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

|  Change | Delta |      % | Samples | Caller          | Location                                                                                |
| ------: | ----: | -----: | ------: | --------------- | --------------------------------------------------------------------------------------- |
| +300.0% |    +6 | 100.0% |   2 → 8 | `block in each` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |

##### `Nokogiri::HTML5::DocumentFragment#initialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb`)

| Change | Delta |      % | Samples | Caller                                | Location                                                                                         |
| -----: | ----: | -----: | ------: | ------------------------------------- | ------------------------------------------------------------------------------------------------ |
| +60.0% |    +6 | 100.0% | 10 → 16 | `Nokogiri::XML::DocumentFragment.new` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb` |

##### `Nokogiri::XML::Node#xml?` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`)

| Change | Delta |             % | Samples | Caller                                   | Location                                                                        |
| -----: | ----: | ------------: | ------: | ---------------------------------------- | ------------------------------------------------------------------------------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `Rails::HTML::Sanitizer#properly_encode` | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb` |

##### `Nokogiri::XML::Node#to_format` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`)

|  Change | Delta |      % | Samples | Caller                        | Location                                                                            |
| ------: | ----: | -----: | ------: | ----------------------------- | ----------------------------------------------------------------------------------- |
| +500.0% |    +5 | 100.0% |   1 → 6 | `Nokogiri::XML::Node#to_html` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb` |

##### `Loofah::Scrubber#traverse_conditionally_bottom_up` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`)

|  Change | Delta |             % | Samples | Caller                                      | Location                                                      |
| ------: | ----: | ------------: | ------: | ------------------------------------------- | ------------------------------------------------------------- |
| +100.0% |    +6 | 42.9% → 63.2% |  6 → 12 | `Loofah::Scrubber#traverse`                 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb` |
|  -12.5% |    -1 | 57.1% → 36.8% |   8 → 7 | `block in traverse_conditionally_bottom_up` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb` |

##### `I18n::Base#normalize_keys` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`)

|  Change | Delta |      % | Samples | Caller                                         | Location                                                        |
| ------: | ----: | -----: | ------: | ---------------------------------------------- | --------------------------------------------------------------- |
| +500.0% |    +5 | 100.0% |   1 → 6 | `I18n::Backend::Simple::Implementation#lookup` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/simple.rb` |

##### `Loofah::HTML5::Scrub.prefixed_attribute_name` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`)

|  Change | Delta |      % | Samples | Caller                                        | Location                                                                        |
| ------: | ----: | -----: | ------: | --------------------------------------------- | ------------------------------------------------------------------------------- |
| +250.0% |    +5 | 100.0% |   2 → 7 | `Rails::HTML::PermitScrubber#scrub_attribute` | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb` |

##### `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`)

| Change | Delta |      % | Samples | Caller                      | Location    |
| -----: | ----: | -----: | ------: | --------------------------- | ----------- |
| +44.4% |    +4 | 100.0% |  9 → 13 | `Integer#upto [c function]` | `<unknown>` |

##### `I18n::Base#normalize_key` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`)

|  Change | Delta |      % | Samples | Caller                      | Location                                         |
| ------: | ----: | -----: | ------: | --------------------------- | ------------------------------------------------ |
| +200.0% |    +4 | 100.0% |   2 → 6 | `I18n::Base#normalize_keys` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb` |

##### `Nokogiri::XML::Node#cdata?` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`)

| Change | Delta |      % | Samples | Caller                                       | Location                                                         |
| -----: | ----: | -----: | ------: | -------------------------------------------- | ---------------------------------------------------------------- |
| +66.7% |    +4 | 100.0% |  6 → 10 | `Loofah::HTML5::Scrub.cdata_needs_escaping?` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb` |

##### `Loofah::DocumentDecorator#initialize` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

|  Change | Delta |      % | Samples | Caller                                       | Location    |
| ------: | ----: | -----: | ------: | -------------------------------------------- | ----------- |
| +400.0% |    +4 | 100.0% |   1 → 5 | `Nokogiri::HTML4::Document.new [c function]` | `<unknown>` |

##### `ActionDispatch::Http::MimeNegotiation#params_readable?` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/mime_negotiation.rb`)

| Change | Delta |             % | Samples | Caller             | Location                                                                               |
| -----: | ----: | ------------: | ------: | ------------------ | -------------------------------------------------------------------------------------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `block in formats` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/mime_negotiation.rb` |

##### `block (2 levels) in translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`)

| Change | Delta |      % | Samples | Caller                      | Location    |
| -----: | ----: | -----: | ------: | --------------------------- | ----------- |
| +25.0% |    +3 | 100.0% | 12 → 15 | `Kernel#catch [c function]` | `<unknown>` |

##### `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`)

| Change | Delta |             % | Samples | Caller                       | Location                                                                           |
| -----: | ----: | ------------: | ------: | ---------------------------- | ---------------------------------------------------------------------------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `block in define_url_helper` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb` |

##### `Array#each` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                                  | Location                                                                                |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| +200.0% |    +2 |  8.3% → 16.7% |   1 → 3 | `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` | `<unknown>`                                                                             |
| +100.0% |    +2 | 16.7% → 22.2% |   2 → 4 | `Enumerable#detect [c function]`                                                        | `<unknown>`                                                                             |
|     new |    +2 |  0.0% → 11.1% |   0 → 2 | `ActiveSupport::Notifications::FanoutIteration#iterate_guarding_exceptions`             | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/fanout.rb` |
|  +50.0% |    +1 |         16.7% |   2 → 3 | `block in decorate`                                                                     | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |
|     new |    +1 |   0.0% → 5.6% |   0 → 1 | `I18n::Backend::Fallbacks#translate`                                                    | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`                      |

##### `block (2 levels) in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller       | Location    |
| ------: | ----: | -----: | ------: | ------------ | ----------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `Array#each` | `<unknown>` |

##### `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                            | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `Kernel#public_send [c function]` | `<unknown>` |

##### `Kernel#tap` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                          | Location                                                                                 |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ActionController::DefaultHeaders::ClassMethods#make_response!` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/default_headers.rb` |

##### `Time#initialize` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                   | Location    |
| ------: | ----: | -----: | ------: | ------------------------ | ----------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `Class#new [c function]` | `<unknown>` |

##### `ActionController::Base#allow_forgery_protection` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                                                                                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ActionController::RequestForgeryProtection#protect_against_forgery?` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb` |

##### `IO#readline` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                      | Location                                                                         |
| -----: | ----: | -----------: | ------: | ------------------------------------------- | -------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `TZInfo::DataSources::ZoneinfoReader#parse` | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb` |

##### `ActiveSupport::NumberHelper::NumberConverter#validate_float?` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                 | Location                                                                                          |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ActiveSupport::NumberHelper::NumberConverter#execute` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |

##### `Dir.glob` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                        | Location                                     |
| -----: | ----: | ------------: | ------: | ----------------------------- | -------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `Gem::Util.glob_files_in_dir` | `/usr/local/lib/ruby/3.4.0/rubygems/util.rb` |

##### `ActionController::Base#csrf_token_storage_strategy` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                     | Location                                                                                            |
| -----: | ----: | ------------: | ------: | -------------------------- | --------------------------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `block in real_csrf_token` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb` |

##### `ActiveSupport::TaggedLogging#pop_tags` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                          | Location                                                                            |
| -----: | ----: | ------------: | ------: | ----------------------------------------------- | ----------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ActiveSupport::BroadcastLogger#method_missing` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/broadcast_logger.rb` |

##### `ActiveSupport::NumberHelper::NumberConverter.namespace` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                   | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ActiveSupport::NumberHelper::NumberConverter#namespace` | `<unknown>` |

##### `ActionController::Base.logger` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                   | Location                                                                          |
| -----: | ----: | ------------: | ------: | ---------------------------------------- | --------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ActionController::LogSubscriber#logger` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/log_subscriber.rb` |

##### `Module#extend_object [c function]` (`<unknown>`)

| Change | Delta |      % |  Samples | Caller                       | Location    |
| -----: | ----: | -----: | -------: | ---------------------------- | ----------- |
| -52.6% |   -71 | 100.0% | 135 → 64 | `Kernel#extend [c function]` | `<unknown>` |

##### `Hash#merge [c function]` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                                        | Location                                                                                          |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -66.7% |   -14 | 67.7% → 58.3% |  21 → 7 | `I18n::Backend::Fallbacks#translate`                                                          | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`                                |
| -66.7% |    -4 | 19.4% → 16.7% |   6 → 2 | `ActiveSupport::NumberHelper::NumberConverter#options`                                        | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |
| -25.0% |    -1 | 12.9% → 25.0% |   4 → 3 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`                |

##### `Hash#transform_keys [c function]` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                | Location                                                                              |
| -----: | ----: | -----: | ------: | --------------------- | ------------------------------------------------------------------------------------- |
| -90.0% |   -18 | 100.0% |  20 → 2 | `Hash#symbolize_keys` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/hash/keys.rb` |

##### `String#gsub! [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                          | Location                                                                                                         |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| removed |   -12 |  41.4% → 0.0% |  12 → 0 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_to_delimited_converter.rb` |
|  -21.4% |    -3 | 48.3% → 78.6% | 14 → 11 | `Loofah::HTML5::Scrub.allowed_uri?`                             | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                                                 |

##### `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`)

| Change | Delta |      % | Samples | Caller                                                        | Location                                                                                          |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -66.7% |   -14 | 100.0% |  21 → 7 | `ActiveSupport::NumberHelper::NumberConverter#format_options` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |

##### `Hash#except [c function]` (`<unknown>`)

| Change | Delta |      % | Samples | Caller               | Location                                               |
| -----: | ----: | -----: | ------: | -------------------- | ------------------------------------------------------ |
| -82.4% |   -14 | 100.0% |  17 → 3 | `I18n::Utils.except` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/utils.rb` |

##### `Kernel#dup [c function]` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                                                                                          |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -77.8% |    -7 | 34.6% → 15.4% |   9 → 2 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options`    | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |
| -77.8% |    -7 | 34.6% → 15.4% |   9 → 2 | `ActiveSupport::NumberHelper::NumberConverter#default_format_options` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |
| -83.3% |    -5 |  23.1% → 7.7% |   6 → 1 | `ActionController::UrlFor#url_options`                                | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/url_for.rb`                  |
|    new |    +4 |  0.0% → 30.8% |   0 → 4 | `Rails::HTML::PermitScrubber#tags=`                                   | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`                   |
| +50.0% |    +1 |  7.7% → 23.1% |   2 → 3 | `ActionDispatch::Journey::Format#evaluate`                            | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb`                 |

##### `ActionView::OutputBuffer#<<` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`)

| Change | Delta |             % | Samples | Caller                                                                                       | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------- | ----------- |
| -66.7% |   -10 | 75.0% → 62.5% |  15 → 5 | `block in _app_views_statuses_index_html_erb___4544376073180091116_3128`                     | `<unknown>` |
| -40.0% |    -2 | 25.0% → 37.5% |   5 → 3 | `#<Class:0xffff86726ec0>#_app_views_layouts_application_html_erb___2491431836859781413_3952` | `<unknown>` |

##### `Nokogiri::XML::NodeSet#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`)

| Change | Delta |      % | Samples | Caller                                    | Location                                                                                         |
| -----: | ----: | -----: | ------: | ----------------------------------------- | ------------------------------------------------------------------------------------------------ |
| -66.7% |   -10 | 100.0% |  15 → 5 | `Nokogiri::XML::DocumentFragment#to_html` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb` |

##### `Nokogiri::XML::DocumentFragment.new` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`)

| Change | Delta |      % | Samples | Caller                                             | Location                                                      |
| -----: | ----: | -----: | ------: | -------------------------------------------------- | ------------------------------------------------------------- |
| -62.5% |   -10 | 100.0% |  16 → 6 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |

##### `Nokogiri::XML::Document#decorators` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`)

| Change | Delta |      % | Samples | Caller                                 | Location                                                      |
| -----: | ----: | -----: | ------: | -------------------------------------- | ------------------------------------------------------------- |
| -50.0% |    -8 | 100.0% |  16 → 8 | `Loofah::DocumentDecorator#initialize` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |

##### `I18n::Backend::Base#translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb`)

| Change | Delta |      % | Samples | Caller                          | Location                                                           |
| -----: | ----: | -----: | ------: | ------------------------------- | ------------------------------------------------------------------ |
| -50.0% |    -6 | 100.0% |  12 → 6 | `block (2 levels) in translate` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb` |

##### `ActionView::Helpers::TagHelper::TagBuilder#content_tag_string` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`)

| Change | Delta |      % | Samples | Caller                                       | Location                                                                        |
| -----: | ----: | -----: | ------: | -------------------------------------------- | ------------------------------------------------------------------------------- |
| -85.7% |    -6 | 100.0% |   7 → 1 | `ActionView::Helpers::TagHelper#content_tag` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb` |

##### `Digest::Base#<< [c function]` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                 | Location                                             |
| -----: | ----: | -----: | ------: | ---------------------- | ---------------------------------------------------- |
| -12.0% |    -6 | 100.0% | 50 → 44 | `block in digest_body` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb` |

##### `ActionView::Helpers::UrlHelper#convert_options_to_data_attributes` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb`)

| Change | Delta |      % | Samples | Caller                                   | Location                                                                        |
| -----: | ----: | -----: | ------: | ---------------------------------------- | ------------------------------------------------------------------------------- |
| -85.7% |    -6 | 100.0% |   7 → 1 | `ActionView::Helpers::UrlHelper#link_to` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb` |

##### `Hash#merge! [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                        | Location                                                                                            |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| removed |    -7 | 100.0% → 0.0% |   7 → 0 | `ActiveSupport::NumberHelper::NumberConverter#format_options` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `Rails::Engine#build_request`                                 | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb`                                         |

##### `Integer#upto [c function]` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                        | Location                                                                                |
| -----: | ----: | -----: | ------: | ----------------------------- | --------------------------------------------------------------------------------------- |
| -83.3% |    -5 | 100.0% |   6 → 1 | `Nokogiri::XML::NodeSet#each` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |

##### `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`)

| Change | Delta |      % | Samples | Caller                                            | Location                                                                        |
| -----: | ----: | -----: | ------: | ------------------------------------------------- | ------------------------------------------------------------------------------- |
| -71.4% |    -5 | 100.0% |   7 → 2 | `Rails::HTML::Concern::ComposedSanitize#sanitize` | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb` |

##### `Rails::HTML::PermitScrubber#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`)

| Change | Delta |      % | Samples | Caller                                              | Location                                                      |
| -----: | ----: | -----: | ------: | --------------------------------------------------- | ------------------------------------------------------------- |
| -71.4% |    -5 | 100.0% |   7 → 2 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb` |

##### `Loofah::HTML5::Scrub.scrub_uri_attribute` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`)

| Change | Delta |      % | Samples | Caller                                       | Location                                                         |
| -----: | ----: | -----: | ------: | -------------------------------------------- | ---------------------------------------------------------------- |
| -83.3% |    -5 | 100.0% |   6 → 1 | `Loofah::HTML5::Scrub.scrub_attribute_value` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb` |

##### `ERB::Util.html_escape [c function]` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                        | Location                                                                             |
| -----: | ----: | -----: | ------: | --------------------------------------------- | ------------------------------------------------------------------------------------ |
| -71.4% |    -5 | 100.0% |   7 → 2 | `ActiveSupport::CoreExt::ERBUtil#html_escape` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/erb/util.rb` |

##### `Kernel#public_send [c function]` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                   | Location                                                                           |
| -----: | ----: | -----: | ------: | ---------------------------------------- | ---------------------------------------------------------------------------------- |
| -57.1% |    -4 | 100.0% |   7 → 3 | `block in delegate_number_helper_method` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb` |

##### `OpenSSL::Random.random_bytes [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                      | Location                                      |
| ------: | ----: | ------------: | ------: | --------------------------- | --------------------------------------------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `OpenSSL::Cipher#random_iv` | `/usr/local/lib/ruby/3.4.0/openssl/cipher.rb` |

##### `Hash#initialize_copy [c function]` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                               | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------ | ----------- |
| -80.0% |    -4 | 100.0% |   5 → 1 | `Kernel#initialize_dup [c function]` | `<unknown>` |

##### `Nokogiri::XML::Attr#value= [c function]` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                       | Location                                                         |
| -----: | ----: | -----: | ------: | -------------------------------------------- | ---------------------------------------------------------------- |
| -40.0% |    -4 | 100.0% |  10 → 6 | `block in force_correct_attribute_escaping!` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb` |

##### `Regexp#match [c function]` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                         | Location                                                                                |
| ------: | ----: | -----------: | ------: | ---------------------------------------------- | --------------------------------------------------------------------------------------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `ActionDispatch::Response#parse_content_type`  | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/response.rb`        |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `ActionDispatch::Journey::Path::Pattern#match` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/journey/path/pattern.rb` |

##### `File.file? [c function]` (`<unknown>`)

| Change | Delta |              % | Samples | Caller                                       | Location                                                                              |
| -----: | ----: | -------------: | ------: | -------------------------------------------- | ------------------------------------------------------------------------------------- |
| -50.0% |    -4 | 100.0% → 80.0% |   8 → 4 | `ActionDispatch::FileHandler#file_readable?` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb`    |
|    new |    +1 |   0.0% → 20.0% |   0 → 1 | `block in enum_timezones`                    | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_data_source.rb` |

##### `Hash#each [c function]` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                            | Location                                                                                  |
| ------: | ----: | -------------: | ------: | ------------------------------------------------- | ----------------------------------------------------------------------------------------- |
|   -7.1% |    -1 | 93.3% → 100.0% | 14 → 13 | `Nokogiri::XML::Document#decorate`                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`   |
| removed |    -1 |    6.7% → 0.0% |   1 → 0 | `ActiveSupport::Notifications::Fanout#groups_for` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/fanout.rb` |

##### `Nokogiri::XML::NodeSet#length [c function]` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                          | Location                                                                                |
| -----: | ----: | ------------: | ------: | ------------------------------- | --------------------------------------------------------------------------------------- |
| -66.7% |    -2 | 60.0% → 33.3% |   3 → 1 | `Nokogiri::XML::NodeSet#empty?` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |

##### `Kernel#initialize_dup [c function]` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                    | Location    |
| -----: | ----: | -----: | ------: | ------------------------- | ----------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `Kernel#dup [c function]` | `<unknown>` |

##### `Kernel#respond_to? [c function]` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                              | Location                                                                                 |
| ------: | ----: | -----------: | ------: | --------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `ActionView::Helpers::ControllerHelper#respond_to?` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/controller_helper.rb` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `Rack::ETag#call`                                   | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb`                                     |

##### `Nokogiri::XML::Node#attributes` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`)

| Change | Delta |      % | Samples | Caller                                     | Location                                                         |
| -----: | ----: | -----: | ------: | ------------------------------------------ | ---------------------------------------------------------------- |
| -83.3% |    -5 | 100.0% |   6 → 1 | `Loofah::HTML5::Scrub.scrub_css_attribute` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb` |

##### `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`)

|  Change | Delta |             % | Samples | Caller                                              | Location                                                      |
| ------: | ----: | ------------: | ------: | --------------------------------------------------- | ------------------------------------------------------------- |
|  -71.4% |   -10 | 58.3% → 20.0% |  14 → 4 | `Loofah::ScrubBehavior::NodeSet#scrub!`             | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |
| +400.0% |    +4 |  4.2% → 25.0% |   1 → 5 | `Enumerable#map [c function]`                       | `<unknown>`                                                   |
|  +22.2% |    +2 | 37.5% → 55.0% |  9 → 11 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb` |

##### `Rails::HTML::PermitScrubber#initialize` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`)

|  Change | Delta |             % | Samples | Caller                   | Location    |
| ------: | ----: | ------------: | ------: | ------------------------ | ----------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `Class#new [c function]` | `<unknown>` |

##### `I18n::Utils.except` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/utils.rb`)

|  Change | Delta |             % | Samples | Caller                          | Location                                                      |
| ------: | ----: | ------------: | ------: | ------------------------------- | ------------------------------------------------------------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `I18n::Backend::Base#translate` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb` |

##### `block in define_url_helper` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`)

|  Change | Delta |             % | Samples | Caller                                                                   | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------ | ----------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` | `<unknown>` |

##### `Loofah.html5_fragment` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah.rb`)

|  Change | Delta |             % | Samples | Caller                                               | Location                                                                        |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------- | ------------------------------------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `Rails::HTML::Concern::Parser::HTML5#parse_fragment` | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb` |

##### `ActionView::Helpers::TagHelper::TagBuilder#tag_option` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`)

|  Change | Delta |             % | Samples | Caller                 | Location                                                                        |
| ------: | ----: | ------------: | ------: | ---------------------- | ------------------------------------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `block in tag_options` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb` |

##### `ActiveSupport::CoreExt::ERBUtil#html_escape` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/erb/util.rb`)

|  Change | Delta |              % | Samples | Caller                                                  | Location                                                                          |
| ------: | ----: | -------------: | ------: | ------------------------------------------------------- | --------------------------------------------------------------------------------- |
|  -66.7% |    -2 | 75.0% → 100.0% |   3 → 1 | `ActionView::OutputBuffer#<<`                           | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`              |
| removed |    -1 |   25.0% → 0.0% |   1 → 0 | `ActionView::Helpers::TagHelper::TagBuilder#tag_option` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/tag_helper.rb` |

##### `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#parameterize_args` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`)

| Change | Delta |      % | Samples | Caller                                                                                                    | Location                                                                           |
| -----: | ----: | -----: | ------: | --------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| -60.0% |    -3 | 100.0% |   5 → 2 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#optimized_helper` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb` |

##### `ActiveSupport::NumberHelper::NumberConverter#namespace` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                                                | Location                                                                                            |
| ------: | ----: | -----------: | ------: | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `ActiveSupport::NumberHelper::NumberConverter#default_format_options` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`   |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options`    | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb` |

##### `ActionView::Helpers::ControllerHelper#response` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                          | Location                                                                                |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `ActionView::Helpers::AssetTagHelper#send_preload_links_header` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/asset_tag_helper.rb` |

##### `Hash#initialize` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                         | Location                                                                             |
| ------: | ----: | ------------: | ------: | ---------------------------------------------- | ------------------------------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActiveSupport::InheritableOptions#initialize` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/ordered_options.rb` |

##### `Array#select` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                      | Location                                                                         |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------- | -------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActionView::FileSystemResolver#filter_and_sort_by_details` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template/resolver.rb` |

##### `<compiled>` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                     | Location    |
| ------: | ----: | ------------: | ------: | -------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Kernel#eval [c function]` | `<unknown>` |

##### `ActionController::Base#default_url_options` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                        | Location                                                                           |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActionDispatch::Routing::UrlFor#optimize_routes_generation?` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/url_for.rb` |

##### `ActionController::Base._renderers` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                              | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActionController::Base#_renderers` | `<unknown>` |

##### `AbstractController::Base.config` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                            | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActionController::Base.default_static_extension` | `<unknown>` |

##### `ActionDispatch::Callbacks#__callbacks` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                   | Location                                                                       |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | ------------------------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActiveSupport::Callbacks#run_callbacks` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/callbacks.rb` |

##### `ActionView::LookupContext::Accessors#formats=` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                               | Location                                                                      |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ----------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActionView::LookupContext#formats=` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/lookup_context.rb` |

##### `ActionController::Metal#session` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                                                                                              |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActionController::RequestForgeryProtection#protect_against_forgery?` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/request_forgery_protection.rb` |

### Total samples

#### Regressions

Functions with the largest increase in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % |       Samples | Function                                                | Location                                                           |
| ------: | ----: | ------------: | ------------: | ------------------------------------------------------- | ------------------------------------------------------------------ |
|   +5.1% |   +80 |         99.9% | 1,582 → 1,662 | `<main>`                                                | `./profile.rb`                                                     |
|  +78.2% |   +79 |  6.4% → 10.8% |     101 → 180 | `Kernel#require_relative [c function]`                  | `<unknown>`                                                        |
|  +31.7% |   +69 | 13.8% → 17.3% |     218 → 287 | `(unknown) [c function]`                                | `<unknown>`                                                        |
|  +94.7% |   +54 |   3.6% → 6.7% |      57 → 111 | `Kernel.require [c function]`                           | `<unknown>`                                                        |
|  +94.7% |   +54 |   3.6% → 6.7% |      57 → 111 | `block (2 levels) in replace_require`                   | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb`                        |
| +104.0% |   +52 |   3.2% → 6.1% |      50 → 102 | `BasicObject#instance_exec [c function]`                | `<unknown>`                                                        |
|  +93.5% |   +43 |   2.9% → 5.4% |       46 → 89 | `Rails::Initializable#run_initializers`                 | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/initializable.rb` |
|  +93.5% |   +43 |   2.9% → 5.4% |       46 → 89 | `Rails::Application#initialize!`                        | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/application.rb`   |
|  +26.3% |   +42 | 10.1% → 12.1% |     160 → 202 | `Enumerable#map [c function]`                           | `<unknown>`                                                        |
|  +91.3% |   +42 |   2.9% → 5.3% |       46 → 88 | `Rails::Initializable::Initializer#run`                 | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/initializable.rb` |
|  +91.3% |   +42 |   2.9% → 5.3% |       46 → 88 | `block in run_initializers`                             | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/initializable.rb` |
|  +91.3% |   +42 |   2.9% → 5.3% |       46 → 88 | `block in tsort_each`                                   | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb`                  |
|  +91.3% |   +42 |   2.9% → 5.3% |       46 → 88 | `block (2 levels) in each_strongly_connected_component` | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb`                  |
|  +91.3% |   +42 |   2.9% → 5.3% |       46 → 88 | `TSort.each_strongly_connected_component_from`          | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb`                  |
|  +91.3% |   +42 |   2.9% → 5.3% |       46 → 88 | `block in each_strongly_connected_component`            | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb`                  |
|  +91.3% |   +42 |   2.9% → 5.3% |       46 → 88 | `Rails::Initializable::Collection#each`                 | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/initializable.rb` |
|  +91.3% |   +42 |   2.9% → 5.3% |       46 → 88 | `Method#call [c function]`                              | `<unknown>`                                                        |
|  +91.3% |   +42 |   2.9% → 5.3% |       46 → 88 | `TSort.each_strongly_connected_component`               | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb`                  |
|  +91.3% |   +42 |   2.9% → 5.3% |       46 → 88 | `TSort.tsort_each`                                      | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb`                  |
|  +91.3% |   +42 |   2.9% → 5.3% |       46 → 88 | `TSort#tsort_each`                                      | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb`                  |

##### Native

|  Change | Delta |             % |   Samples | Function                                                   | Location    |
| ------: | ----: | ------------: | --------: | ---------------------------------------------------------- | ----------- |
|  +78.2% |   +79 |  6.4% → 10.8% | 101 → 180 | `Kernel#require_relative [c function]`                     | `<unknown>` |
|  +31.7% |   +69 | 13.8% → 17.3% | 218 → 287 | `(unknown) [c function]`                                   | `<unknown>` |
|  +94.7% |   +54 |   3.6% → 6.7% |  57 → 111 | `Kernel.require [c function]`                              | `<unknown>` |
| +104.0% |   +52 |   3.2% → 6.1% |  50 → 102 | `BasicObject#instance_exec [c function]`                   | `<unknown>` |
|  +26.3% |   +42 | 10.1% → 12.1% | 160 → 202 | `Enumerable#map [c function]`                              | `<unknown>` |
|  +91.3% |   +42 |   2.9% → 5.3% |   46 → 88 | `Method#call [c function]`                                 | `<unknown>` |
|  +74.1% |   +40 |   3.4% → 5.7% |   54 → 94 | `Array#each [c function]`                                  | `<unknown>` |
|  +33.7% |   +28 |   5.2% → 6.7% |  83 → 111 | `Nokogiri::Gumbo.fragment [c function]`                    | `<unknown>` |
|   +4.6% |   +22 | 30.1% → 29.9% | 476 → 498 | `Integer#upto [c function]`                                | `<unknown>` |
|  +62.5% |   +20 |   2.0% → 3.1% |   32 → 52 | `IO.open [c function]`                                     | `<unknown>` |
|  +27.5% |   +14 |   3.2% → 3.9% |   51 → 65 | `Nokogiri::HTML4::Document.new [c function]`               | `<unknown>` |
|  +87.5% |   +14 |   1.0% → 1.8% |   16 → 30 | `String#gsub [c function]`                                 | `<unknown>` |
|  +26.4% |   +14 |   3.3% → 4.0% |   53 → 67 | `Nokogiri::XML::Node#html_standard_serialize [c function]` | `<unknown>` |
|  +85.7% |   +12 |   0.9% → 1.6% |   14 → 26 | `Hash#fetch [c function]`                                  | `<unknown>` |
|  +16.7% |   +11 |   4.2% → 4.6% |   66 → 77 | `Class#new [c function]`                                   | `<unknown>` |
|  +91.7% |   +11 |   0.8% → 1.4% |   12 → 23 | `Thread::Mutex#synchronize [c function]`                   | `<unknown>` |
|  +45.8% |   +11 |   1.5% → 2.1% |   24 → 35 | `Enumerator#each [c function]`                             | `<unknown>` |
|  +50.0% |   +10 |   1.3% → 1.8% |   20 → 30 | `Nokogiri::XML::Node#internal_subset [c function]`         | `<unknown>` |
| +200.0% |   +10 |   0.3% → 0.9% |    5 → 15 | `Kernel#lambda [c function]`                               | `<unknown>` |
|  +52.9% |    +9 |   1.1% → 1.6% |   17 → 26 | `Enumerable#flat_map [c function]`                         | `<unknown>` |

##### Third-party

| Change | Delta |             % |   Samples | Function                                                | Location                                                                                           |
| -----: | ----: | ------------: | --------: | ------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| +93.5% |   +43 |   2.9% → 5.4% |   46 → 89 | `Rails::Initializable#run_initializers`                 | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/initializable.rb`                                 |
| +93.5% |   +43 |   2.9% → 5.4% |   46 → 89 | `Rails::Application#initialize!`                        | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/application.rb`                                   |
| +91.3% |   +42 |   2.9% → 5.3% |   46 → 88 | `Rails::Initializable::Initializer#run`                 | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/initializable.rb`                                 |
| +91.3% |   +42 |   2.9% → 5.3% |   46 → 88 | `block in run_initializers`                             | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/initializable.rb`                                 |
| +91.3% |   +42 |   2.9% → 5.3% |   46 → 88 | `block in tsort_each`                                   | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb`                                                  |
| +91.3% |   +42 |   2.9% → 5.3% |   46 → 88 | `block (2 levels) in each_strongly_connected_component` | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb`                                                  |
| +91.3% |   +42 |   2.9% → 5.3% |   46 → 88 | `TSort.each_strongly_connected_component_from`          | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb`                                                  |
| +91.3% |   +42 |   2.9% → 5.3% |   46 → 88 | `block in each_strongly_connected_component`            | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb`                                                  |
| +91.3% |   +42 |   2.9% → 5.3% |   46 → 88 | `Rails::Initializable::Collection#each`                 | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/initializable.rb`                                 |
| +91.3% |   +42 |   2.9% → 5.3% |   46 → 88 | `TSort.each_strongly_connected_component`               | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb`                                                  |
| +91.3% |   +42 |   2.9% → 5.3% |   46 → 88 | `TSort.tsort_each`                                      | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb`                                                  |
| +91.3% |   +42 |   2.9% → 5.3% |   46 → 88 | `TSort#tsort_each`                                      | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb`                                                  |
| +42.1% |   +40 |   6.0% → 8.1% |  95 → 135 | `Nokogiri::HTML5::DocumentFragment#initialize`          | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb` |
|  +4.4% |   +37 | 53.3% → 52.9% | 843 → 880 | `ActionView::Helpers::SanitizeHelper#sanitize`          | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`               |
| +17.5% |   +35 | 12.6% → 14.1% | 200 → 235 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse`      | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                      |
| +25.8% |   +34 |  8.3% → 10.0% | 132 → 166 | `block in to_html`                                      | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`            |
|  +4.0% |   +34 | 53.1% → 52.6% | 840 → 874 | `Rails::HTML::Concern::ComposedSanitize#sanitize`       | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`                    |
| +24.4% |   +32 |   8.3% → 9.8% | 131 → 163 | `Nokogiri::XML::Node#to_html`                           | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`                |
| +84.2% |   +32 |   2.4% → 4.2% |   38 → 70 | `block in <module:Finisher>`                            | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/application/finisher.rb`                          |
| +15.8% |   +32 | 12.8% → 14.1% | 203 → 235 | `Loofah.html5_fragment`                                 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah.rb`                                               |

##### Unknown

|  Change | Delta |           % | Samples | Function                                                                            | Location    |
| ------: | ----: | ----------: | ------: | ----------------------------------------------------------------------------------- | ----------- |
| +112.5% |    +9 | 0.5% → 1.0% |  8 → 17 | `block (2 levels) in _app_views_statuses_index_html_erb___4544376073180091116_3128` | `<unknown>` |
| +700.0% |    +7 | 0.1% → 0.5% |   1 → 8 | `I18n::Base#default_separator`                                                      | `<unknown>` |
|   +9.1% |    +2 |        1.4% | 22 → 24 | `ActionController::Base::HelperMethods#form_authenticity_token`                     | `<unknown>` |
|  +66.7% |    +2 | 0.2% → 0.3% |   3 → 5 | `Kernel#tap`                                                                        | `<unknown>` |
| +200.0% |    +2 | 0.1% → 0.2% |   1 → 3 | `ActiveSupport::BroadcastLogger#info`                                               | `<unknown>` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `ActionController::Base#csrf_token_storage_strategy`                                | `<unknown>` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `ActionController::Base.logger`                                                     | `<unknown>` |
|   +8.3% |    +1 |        0.8% | 12 → 13 | `Kernel#require`                                                                    | `<unknown>` |
| +100.0% |    +1 |        0.1% |   1 → 2 | `Time#initialize`                                                                   | `<unknown>` |
|   +8.3% |    +1 |        0.8% | 12 → 13 | `Integer#times`                                                                     | `<unknown>` |
| +100.0% |    +1 |        0.1% |   1 → 2 | `IO#readline`                                                                       | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `Dir.glob`                                                                          | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `block in require`                                                                  | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `ActiveSupport::TaggedLogging#pop_tags`                                             | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `ActiveSupport::NumberHelper::NumberConverter.namespace`                            | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `Enumerable#to_set`                                                                 | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `ApplicationController#_layout`                                                     | `<unknown>` |

#### Improvements

Functions with the largest decrease in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

| Change | Delta |             % |       Samples | Function                                                                    | Location                                                                                                       |
| -----: | ----: | ------------: | ------------: | --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| -33.8% |   -71 |  13.3% → 8.4% |     210 → 139 | `Hash#each [c function]`                                                    | `<unknown>`                                                                                                    |
| -52.6% |   -71 |   8.5% → 3.8% |      135 → 64 | `Module#extend_object [c function]`                                         | `<unknown>`                                                                                                    |
| -49.6% |   -70 |   8.9% → 4.3% |      141 → 71 | `Kernel#extend [c function]`                                                | `<unknown>`                                                                                                    |
| -49.3% |   -70 |   9.0% → 4.3% |      142 → 72 | `block (2 levels) in decorate`                                              | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`                        |
| -33.5% |   -69 |  13.0% → 8.2% |     206 → 137 | `Nokogiri::XML::Document#decorate`                                          | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`                        |
| -36.6% |   -68 |  11.7% → 7.1% |     186 → 118 | `block in decorate`                                                         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`                        |
| -24.2% |   -53 | 13.8% → 10.0% |     219 → 166 | `ActiveSupport::NumberHelper::NumberConverter#options`                      | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`              |
| -23.3% |   -51 | 13.8% → 10.1% |     219 → 168 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#delimiter_pattern` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |
| -23.5% |   -50 |  13.5% → 9.8% |     213 → 163 | `ActiveSupport::NumberHelper::NumberConverter#format_options`               | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`              |
| -14.1% |   -42 | 18.8% → 15.4% |     298 → 256 | `ActionView::Helpers::NumberHelper#number_with_delimiter`                   | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`                             |
| -13.6% |   -40 | 18.6% → 15.3% |     295 → 255 | `ActionView::Helpers::NumberHelper#delegate_number_helper_method`           | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`                             |
| -24.6% |   -32 |   8.2% → 5.9% |      130 → 98 | `Nokogiri::XML::Node#children [c function]`                                 | `<unknown>`                                                                                                    |
| -16.8% |   -32 |  12.1% → 9.6% |     191 → 159 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options`          | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`              |
| -11.8% |   -30 | 16.1% → 13.5% |     255 → 225 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert`           | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |
| -10.1% |   -26 | 16.3% → 14.0% |     258 → 232 | `ActiveSupport::NumberHelper::NumberConverter#execute`                      | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`              |
|  -9.5% |   -26 | 17.3% → 14.9% |     274 → 248 | `block in delegate_number_helper_method`                                    | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`                             |
|  -9.3% |   -26 | 17.6% → 15.2% |     279 → 253 | `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling`        | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`                             |
|  -1.9% |   -25 | 84.6% → 79.0% | 1,339 → 1,314 | `Kernel#public_send [c function]`                                           | `<unknown>`                                                                                                    |
|  -1.8% |   -24 | 84.6% → 79.1% | 1,339 → 1,315 | `ActionView::Base#_run`                                                     | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`                                              |
|  -9.9% |   -24 | 15.4% → 13.2% |     243 → 219 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`             | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |

##### Native

|  Change | Delta |             % |       Samples | Function                                                  | Location    |
| ------: | ----: | ------------: | ------------: | --------------------------------------------------------- | ----------- |
|  -33.8% |   -71 |  13.3% → 8.4% |     210 → 139 | `Hash#each [c function]`                                  | `<unknown>` |
|  -52.6% |   -71 |   8.5% → 3.8% |      135 → 64 | `Module#extend_object [c function]`                       | `<unknown>` |
|  -49.6% |   -70 |   8.9% → 4.3% |      141 → 71 | `Kernel#extend [c function]`                              | `<unknown>` |
|  -24.6% |   -32 |   8.2% → 5.9% |      130 → 98 | `Nokogiri::XML::Node#children [c function]`               | `<unknown>` |
|   -1.9% |   -25 | 84.6% → 79.0% | 1,339 → 1,314 | `Kernel#public_send [c function]`                         | `<unknown>` |
|  -61.3% |   -19 |   2.0% → 0.7% |       31 → 12 | `Hash#merge [c function]`                                 | `<unknown>` |
|  -31.6% |   -18 |   3.6% → 2.3% |       57 → 39 | `Nokogiri::XML::Node#attribute_nodes [c function]`        | `<unknown>` |
|  -90.0% |   -18 |   1.3% → 0.1% |        20 → 2 | `Hash#transform_keys [c function]`                        | `<unknown>` |
|  -44.4% |   -16 |   2.3% → 1.2% |       36 → 20 | `Kernel#dup [c function]`                                 | `<unknown>` |
|  -51.7% |   -15 |   1.8% → 0.8% |       29 → 14 | `String#gsub! [c function]`                               | `<unknown>` |
|  -82.4% |   -14 |   1.1% → 0.2% |        17 → 3 | `Hash#except [c function]`                                | `<unknown>` |
|   -8.6% |   -12 |   8.8% → 7.6% |     139 → 127 | `Kernel#catch [c function]`                               | `<unknown>` |
|  -35.3% |   -12 |   2.1% → 1.3% |       34 → 22 | `Nokogiri::XML::DocumentFragment.native_new [c function]` | `<unknown>` |
|  -30.0% |    -6 |   1.3% → 0.8% |       20 → 14 | `Enumerable#inject [c function]`                          | `<unknown>` |
|  -12.0% |    -6 |   3.2% → 2.6% |       50 → 44 | `Digest::Base#<< [c function]`                            | `<unknown>` |
|  -85.7% |    -6 |   0.4% → 0.1% |         7 → 1 | `Hash#merge! [c function]`                                | `<unknown>` |
|  -71.4% |    -5 |   0.4% → 0.1% |         7 → 2 | `ERB::Util.html_escape [c function]`                      | `<unknown>` |
| removed |    -4 |   0.3% → 0.0% |         4 → 0 | `OpenSSL::Random.random_bytes [c function]`               | `<unknown>` |
|  -80.0% |    -4 |   0.3% → 0.1% |         5 → 1 | `Hash#initialize_copy [c function]`                       | `<unknown>` |
|  -40.0% |    -4 |   0.6% → 0.4% |        10 → 6 | `Nokogiri::XML::Attr#value= [c function]`                 | `<unknown>` |

##### Third-party

| Change | Delta |             % |       Samples | Function                                                                    | Location                                                                                                       |
| -----: | ----: | ------------: | ------------: | --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| -49.3% |   -70 |   9.0% → 4.3% |      142 → 72 | `block (2 levels) in decorate`                                              | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`                        |
| -33.5% |   -69 |  13.0% → 8.2% |     206 → 137 | `Nokogiri::XML::Document#decorate`                                          | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`                        |
| -36.6% |   -68 |  11.7% → 7.1% |     186 → 118 | `block in decorate`                                                         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`                        |
| -24.2% |   -53 | 13.8% → 10.0% |     219 → 166 | `ActiveSupport::NumberHelper::NumberConverter#options`                      | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`              |
| -23.3% |   -51 | 13.8% → 10.1% |     219 → 168 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#delimiter_pattern` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |
| -23.5% |   -50 |  13.5% → 9.8% |     213 → 163 | `ActiveSupport::NumberHelper::NumberConverter#format_options`               | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`              |
| -14.1% |   -42 | 18.8% → 15.4% |     298 → 256 | `ActionView::Helpers::NumberHelper#number_with_delimiter`                   | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`                             |
| -13.6% |   -40 | 18.6% → 15.3% |     295 → 255 | `ActionView::Helpers::NumberHelper#delegate_number_helper_method`           | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`                             |
| -16.8% |   -32 |  12.1% → 9.6% |     191 → 159 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options`          | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`              |
| -11.8% |   -30 | 16.1% → 13.5% |     255 → 225 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert`           | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |
| -10.1% |   -26 | 16.3% → 14.0% |     258 → 232 | `ActiveSupport::NumberHelper::NumberConverter#execute`                      | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`              |
|  -9.5% |   -26 | 17.3% → 14.9% |     274 → 248 | `block in delegate_number_helper_method`                                    | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`                             |
|  -9.3% |   -26 | 17.6% → 15.2% |     279 → 253 | `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling`        | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`                             |
|  -1.8% |   -24 | 84.6% → 79.1% | 1,339 → 1,315 | `ActionView::Base#_run`                                                     | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`                                              |
|  -9.9% |   -24 | 15.4% → 13.2% |     243 → 219 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`             | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |
|  -1.7% |   -23 | 84.6% → 79.2% | 1,340 → 1,317 | `block in render`                                                           | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`                                          |
|  -1.7% |   -23 | 84.6% → 79.2% | 1,340 → 1,317 | `ActionView::Template#instrument_render_template`                           | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`                                          |
|  -1.7% |   -23 | 84.6% → 79.2% | 1,340 → 1,317 | `ActionView::Template#render`                                               | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`                                          |
|  -7.4% |   -23 | 19.6% → 17.3% |     310 → 287 | `Loofah::Scrubber#traverse_conditionally_bottom_up`                         | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`                                                  |
|  -7.4% |   -23 | 19.6% → 17.3% |     310 → 287 | `Loofah::Scrubber#traverse`                                                 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`                                                  |

##### Unknown

|  Change | Delta |             % |       Samples | Function                                                                                     | Location    |
| ------: | ----: | ------------: | ------------: | -------------------------------------------------------------------------------------------- | ----------- |
|   -1.3% |   -17 | 81.5% → 76.5% | 1,290 → 1,273 | `block in _app_views_statuses_index_html_erb___4544376073180091116_3128`                     | `<unknown>` |
|   -1.1% |   -14 | 81.7% → 76.9% | 1,293 → 1,279 | `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128`      | `<unknown>` |
|  -23.9% |   -11 |   2.9% → 2.1% |       46 → 35 | `#<Class:0xffff86726ec0>#_app_views_layouts_application_html_erb___2491431836859781413_3952` | `<unknown>` |
|   -0.5% |    -7 | 91.3% → 86.5% | 1,446 → 1,439 | `Array#each`                                                                                 | `<unknown>` |
| removed |    -2 |   0.1% → 0.0% |         2 → 0 | `ActionView::ViewPaths#formats=`                                                             | `<unknown>` |
|  -28.6% |    -2 |   0.4% → 0.3% |         7 → 5 | `Rails::Railtie.config`                                                                      | `<unknown>` |
|  -66.7% |    -2 |   0.2% → 0.1% |         3 → 1 | `ActionView::ViewPaths#template_exists?`                                                     | `<unknown>` |
|  -50.0% |    -2 |   0.3% → 0.1% |         4 → 2 | `<compiled>`                                                                                 | `<unknown>` |
|  -66.7% |    -2 |   0.2% → 0.1% |         3 → 1 | `ActionController::Base::HelperMethods#protect_against_forgery?`                             | `<unknown>` |
| removed |    -2 |   0.1% → 0.0% |         2 → 0 | `ActionView::Helpers::ControllerHelper#response`                                             | `<unknown>` |
|  -16.7% |    -1 |   0.4% → 0.3% |         6 → 5 | `Array#map`                                                                                  | `<unknown>` |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `Hash#initialize`                                                                            | `<unknown>` |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `Array#select`                                                                               | `<unknown>` |
|  -50.0% |    -1 |          0.1% |         2 → 1 | `ActiveSupport::NumberHelper::NumberConverter#namespace`                                     | `<unknown>` |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `ActionController::Base#default_url_options`                                                 | `<unknown>` |
|  -33.3% |    -1 |   0.2% → 0.1% |         3 → 2 | `ActionController::Metal#content_type=`                                                      | `<unknown>` |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `ActionController::Base._renderers`                                                          | `<unknown>` |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `ActionController::Base#_renderers`                                                          | `<unknown>` |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `AbstractController::Base.config`                                                            | `<unknown>` |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `ActionController::Base.default_static_extension`                                            | `<unknown>` |

#### Callers

Callers with the largest change in contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `Kernel#require_relative [c function]` (`<unknown>`)

| Change | Delta |             % |   Samples | Caller                                 | Location       |
| -----: | ----: | ------------: | --------: | -------------------------------------- | -------------- |
| +78.2% |   +79 |        100.0% | 101 → 180 | `<main>`                               | `./profile.rb` |
| +65.5% |   +36 | 54.5% → 50.6% |   55 → 91 | `Kernel#require_relative [c function]` | `<unknown>`    |
| +64.0% |   +16 | 24.8% → 22.8% |   25 → 41 | `Kernel.require [c function]`          | `<unknown>`    |

##### `(unknown) [c function]` (`<unknown>`)

|  Change | Delta |             % |   Samples | Caller                        | Location                                                                                |
| ------: | ----: | ------------: | --------: | ----------------------------- | --------------------------------------------------------------------------------------- |
|  +24.6% |   +33 | 61.5% → 58.2% | 134 → 167 | `block in each`               | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |
| +100.0% |   +19 |  8.7% → 13.2% |   19 → 38 | `Kernel.require [c function]` | `<unknown>`                                                                             |
|  +50.0% |    +8 |   7.3% → 8.4% |   16 → 24 | `Integer#upto [c function]`   | `<unknown>`                                                                             |
| +200.0% |    +4 |   0.9% → 2.1% |     2 → 6 | `Array#each [c function]`     | `<unknown>`                                                                             |
| +300.0% |    +3 |   0.5% → 1.4% |     1 → 4 | `Kernel#require [c function]` | `<unknown>`                                                                             |

##### `Kernel.require [c function]` (`<unknown>`)

| Change | Delta |      % |  Samples | Caller                                | Location                                    |
| -----: | ----: | -----: | -------: | ------------------------------------- | ------------------------------------------- |
| +94.7% |   +54 | 100.0% | 57 → 111 | `block (2 levels) in replace_require` | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb` |

##### `block (2 levels) in replace_require` (`/usr/local/lib/ruby/3.4.0/bundled_gems.rb`)

|  Change | Delta |             % | Samples | Caller                                 | Location                                                                |
| ------: | ----: | ------------: | ------: | -------------------------------------- | ----------------------------------------------------------------------- |
|  +87.9% |   +29 | 57.9% → 55.9% | 33 → 62 | `Kernel#require_relative [c function]` | `<unknown>`                                                             |
|  +84.8% |   +28 | 57.9% → 55.0% | 33 → 61 | `Kernel.require [c function]`          | `<unknown>`                                                             |
| +108.7% |   +25 | 40.4% → 43.2% | 23 → 48 | `Kernel#require`                       | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/core_ext/kernel.rb` |
|     new |    +7 |   0.0% → 6.3% |   0 → 7 | `ActionView.render_tracker=`           | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view.rb`            |
| removed |    -1 |   1.8% → 0.0% |   1 → 0 | `Rails::Autoloaders#initialize`        | `/usr/local/bundle/gems/railties-8.1.3.1/lib/rails/autoloaders.rb`      |

##### `BasicObject#instance_exec [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                  | Location                                                                     |
| ------: | ----: | ------------: | ------: | --------------------------------------- | ---------------------------------------------------------------------------- |
|  +91.3% |   +42 | 92.0% → 86.3% | 46 → 88 | `Rails::Initializable::Initializer#run` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/initializable.rb`           |
| +250.0% |   +10 |  8.0% → 13.7% |  4 → 14 | `block in make_lambda`                  | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb` |

##### `Rails::Initializable#run_initializers` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/initializable.rb`)

| Change | Delta |      % | Samples | Caller                           | Location                                                         |
| -----: | ----: | -----: | ------: | -------------------------------- | ---------------------------------------------------------------- |
| +93.5% |   +43 | 100.0% | 46 → 89 | `Rails::Application#initialize!` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/application.rb` |

##### `Rails::Application#initialize!` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/application.rb`)

| Change | Delta |      % | Samples | Caller                                 | Location    |
| -----: | ----: | -----: | ------: | -------------------------------------- | ----------- |
| +93.5% |   +43 | 100.0% | 46 → 89 | `Kernel#require_relative [c function]` | `<unknown>` |

##### `Enumerable#map [c function]` (`<unknown>`)

| Change | Delta |             % |   Samples | Caller                                      | Location                                                                                |
| -----: | ----: | ------------: | --------: | ------------------------------------------- | --------------------------------------------------------------------------------------- |
| +25.8% |   +39 | 94.4% → 94.1% | 151 → 190 | `Nokogiri::XML::NodeSet#to_html`            | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |
| +37.5% |    +3 |   5.0% → 5.4% |    8 → 11 | `TZInfo::DataSources::ZoneinfoReader#parse` | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb`        |

##### `Rails::Initializable::Initializer#run` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/initializable.rb`)

| Change | Delta |      % | Samples | Caller                      | Location                                                           |
| -----: | ----: | -----: | ------: | --------------------------- | ------------------------------------------------------------------ |
| +91.3% |   +42 | 100.0% | 46 → 88 | `block in run_initializers` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/initializable.rb` |

##### `block in run_initializers` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/initializable.rb`)

| Change | Delta |      % | Samples | Caller                | Location                                          |
| -----: | ----: | -----: | ------: | --------------------- | ------------------------------------------------- |
| +91.3% |   +42 | 100.0% | 46 → 88 | `block in tsort_each` | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb` |

##### `block in tsort_each` (`/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb`)

| Change | Delta |      % | Samples | Caller                                                  | Location                                          |
| -----: | ----: | -----: | ------: | ------------------------------------------------------- | ------------------------------------------------- |
| +91.3% |   +42 | 100.0% | 46 → 88 | `block (2 levels) in each_strongly_connected_component` | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb` |

##### `block (2 levels) in each_strongly_connected_component` (`/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb`)

| Change | Delta |              % | Samples | Caller                                                       | Location                                          |
| -----: | ----: | -------------: | ------: | ------------------------------------------------------------ | ------------------------------------------------- |
| +89.1% |   +41 | 100.0% → 98.9% | 46 → 87 | `TSort.each_strongly_connected_component_from`               | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb` |
|    new |    +1 |    0.0% → 1.1% |   0 → 1 | `block (2 levels) in each_strongly_connected_component_from` | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb` |

##### `TSort.each_strongly_connected_component_from` (`/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb`)

| Change | Delta |           % | Samples | Caller                                            | Location                                          |
| -----: | ----: | ----------: | ------: | ------------------------------------------------- | ------------------------------------------------- |
| +91.3% |   +42 |      100.0% | 46 → 88 | `block in each_strongly_connected_component`      | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb` |
|    new |    +1 | 0.0% → 1.1% |   0 → 1 | `block in each_strongly_connected_component_from` | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb` |

##### `block in each_strongly_connected_component` (`/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb`)

| Change | Delta |      % | Samples | Caller                    | Location    |
| -----: | ----: | -----: | ------: | ------------------------- | ----------- |
| +91.3% |   +42 | 100.0% | 46 → 88 | `Array#each [c function]` | `<unknown>` |

##### `Rails::Initializable::Collection#each` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/initializable.rb`)

| Change | Delta |      % | Samples | Caller                     | Location    |
| -----: | ----: | -----: | ------: | -------------------------- | ----------- |
| +91.3% |   +42 | 100.0% | 46 → 88 | `Method#call [c function]` | `<unknown>` |

##### `Method#call [c function]` (`<unknown>`)

| Change | Delta |           % | Samples | Caller                                         | Location                                          |
| -----: | ----: | ----------: | ------: | ---------------------------------------------- | ------------------------------------------------- |
| +91.3% |   +42 |      100.0% | 46 → 88 | `TSort.each_strongly_connected_component`      | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb` |
|    new |    +1 | 0.0% → 1.1% |   0 → 1 | `TSort.each_strongly_connected_component_from` | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb` |

##### `TSort.each_strongly_connected_component` (`/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb`)

| Change | Delta |      % | Samples | Caller             | Location                                          |
| -----: | ----: | -----: | ------: | ------------------ | ------------------------------------------------- |
| +91.3% |   +42 | 100.0% | 46 → 88 | `TSort.tsort_each` | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb` |

##### `TSort.tsort_each` (`/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb`)

| Change | Delta |      % | Samples | Caller             | Location                                          |
| -----: | ----: | -----: | ------: | ------------------ | ------------------------------------------------- |
| +91.3% |   +42 | 100.0% | 46 → 88 | `TSort#tsort_each` | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb` |

##### `TSort#tsort_each` (`/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb`)

| Change | Delta |      % | Samples | Caller                                  | Location                                                           |
| -----: | ----: | -----: | ------: | --------------------------------------- | ------------------------------------------------------------------ |
| +91.3% |   +42 | 100.0% | 46 → 88 | `Rails::Initializable#run_initializers` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/initializable.rb` |

##### `Array#each [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                  | Location                                                                   |
| ------: | ----: | ------------: | ------: | --------------------------------------- | -------------------------------------------------------------------------- |
|  +91.3% |   +42 | 85.2% → 93.6% | 46 → 88 | `Rails::Initializable::Collection#each` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/initializable.rb`         |
|  +69.7% |   +23 | 61.1% → 59.6% | 33 → 56 | `block in <module:Finisher>`            | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/application/finisher.rb`  |
|  +66.7% |   +20 | 55.6% → 53.2% | 30 → 50 | `TZInfo::DataSource#eager_load!`        | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_source.rb`            |
| +200.0% |    +4 |   3.7% → 6.4% |   2 → 6 | `Zeitwerk::Loader::FileSystem#ls`       | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/loader/file_system.rb` |
| +200.0% |    +4 |   3.7% → 6.4% |   2 → 6 | `Zeitwerk::Registry::Loaders#each`      | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/registry/loaders.rb`   |

##### `Nokogiri::Gumbo.fragment [c function]` (`<unknown>`)

| Change | Delta |      % |  Samples | Caller                                         | Location                                                                                           |
| -----: | ----: | -----: | -------: | ---------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| +33.7% |   +28 | 100.0% | 83 → 111 | `Nokogiri::HTML5::DocumentFragment#initialize` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb` |

##### `Integer#upto [c function]` (`<unknown>`)

| Change | Delta |             % |   Samples | Caller                         | Location                                                                                |
| -----: | ----: | ------------: | --------: | ------------------------------ | --------------------------------------------------------------------------------------- |
|  +3.0% |   +14 | 96.6% → 95.2% | 460 → 474 | `Nokogiri::XML::NodeSet#each`  | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |
| +50.0% |    +8 |   3.4% → 4.8% |   16 → 24 | `Enumerator#each [c function]` | `<unknown>`                                                                             |

##### `IO.open [c function]` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                     | Location                                                                         |
| -----: | ----: | ------------: | ------: | ------------------------------------------ | -------------------------------------------------------------------------------- |
| +66.7% |   +20 | 93.8% → 96.2% | 30 → 50 | `TZInfo::DataSources::ZoneinfoReader#read` | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb` |
| -50.0% |    -1 |   6.3% → 1.9% |   2 → 1 | `Gem.open_file`                            | `/usr/local/lib/ruby/3.4.0/rubygems.rb`                                          |
|    new |    +1 |   0.0% → 1.9% |   0 → 1 | `Psych.unsafe_load_file`                   | `/usr/local/lib/ruby/3.4.0/psych.rb`                                             |

##### `Nokogiri::HTML4::Document.new [c function]` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                             | Location                                                      |
| -----: | ----: | -----: | ------: | -------------------------------------------------- | ------------------------------------------------------------- |
| +27.5% |   +14 | 100.0% | 51 → 65 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |

##### `String#gsub [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                              | Location                                                                              |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| +180.0% |    +9 | 31.3% → 46.7% |  5 → 14 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape_segment` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb` |
|  +66.7% |    +2 | 18.8% → 16.7% |   3 → 5 | `ActionDispatch::Journey::Router::Utils::UriEncoder#escape`         | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb` |
| +100.0% |    +2 | 12.5% → 13.3% |   2 → 4 | `Loofah::HTML5::Scrub.decode_numeric_character_references`          | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                      |
|     new |    +2 |   0.0% → 6.7% |   0 → 2 | `Loofah::HTML5::Scrub.allowed_uri?`                                 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                      |
|  -20.0% |    -1 | 31.3% → 13.3% |   5 → 4 | `block in force_correct_attribute_escaping!`                        | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                      |

##### `Nokogiri::XML::Node#html_standard_serialize [c function]` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                           | Location                                                                              |
| -----: | ----: | -----: | ------: | -------------------------------- | ------------------------------------------------------------------------------------- |
| +26.4% |   +14 | 100.0% | 53 → 67 | `Nokogiri::HTML5::Node#write_to` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb` |

##### `Hash#fetch [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                       | Location                                                                                            |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| +112.5% |    +9 | 57.1% → 65.4% |  8 → 17 | `Rack::Request::Env#fetch_header`                            | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/request.rb`                                             |
|  +40.0% |    +4 | 71.4% → 53.8% | 10 → 14 | `ActionController::RequestForgeryProtection#real_csrf_token` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb` |
|  +42.9% |    +3 | 50.0% → 38.5% |  7 → 10 | `ActionDispatch::Request::Session::Options#id`               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/request/session.rb`                    |
| removed |    -1 |   7.1% → 0.0% |   1 → 0 | `I18n::Backend::Fallbacks#translate`                         | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`                                  |
| removed |    -1 |   7.1% → 0.0% |   1 → 0 | `Rack::Mime.mime_type`                                       | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/mime.rb`                                                |

##### `Class#new [c function]` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                                   | Location                                                                                  |
| ------: | ----: | -----------: | ------: | -------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
|  -81.8% |    -9 | 16.7% → 2.6% |  11 → 2 | `Rails::HTML::Concern::Scrubber::SafeList#scrub`         | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`           |
| +150.0% |    +6 | 6.1% → 13.0% |  4 → 10 | `TZInfo::DataSource.create_default_data_source`          | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_source.rb`                           |
| +400.0% |    +4 |  1.5% → 6.5% |   1 → 5 | `TZInfo::DayOfMonthTransitionRule#get_day`               | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/transition_rule.rb`                       |
| +200.0% |    +4 |  3.0% → 7.8% |   2 → 6 | `Rails::Application::DefaultMiddlewareStack#build_stack` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/application/default_middleware_stack.rb` |
|  -75.0% |    -3 |  6.1% → 1.3% |   4 → 1 | `ActionView::Rendering#view_context`                     | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`                    |

##### `Thread::Mutex#synchronize [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                | Location                                                                   |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------- | -------------------------------------------------------------------------- |
| +100.0% |    +5 | 41.7% → 43.5% |  5 → 10 | `TZInfo::DataSource.get`                              | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_source.rb`            |
| +200.0% |    +4 | 16.7% → 26.1% |   2 → 6 | `Zeitwerk::Loader::EagerLoad#eager_load`              | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/loader/eager_load.rb`  |
| +100.0% |    +3 | 25.0% → 26.1% |   3 → 6 | `Rails::Engine#app`                                   | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb`                |
| removed |    -2 |  16.7% → 0.0% |   2 → 0 | `Zeitwerk::Cref::Map#delete_mod_cname`                | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/cref/map.rb`           |
| +100.0% |    +1 |   8.3% → 8.7% |   1 → 2 | `ActionView::PathRegistry.cast_file_system_resolvers` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/path_registry.rb` |

##### `Enumerator#each [c function]` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                             | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| +50.0% |    +8 | 66.7% → 68.6% | 16 → 24 | `Enumerable#flat_map [c function]` | `<unknown>` |
| +37.5% |    +3 | 33.3% → 31.4% |  8 → 11 | `Enumerable#map [c function]`      | `<unknown>` |

##### `Nokogiri::XML::Node#internal_subset [c function]` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                  | Location    |
| -----: | ----: | -----: | ------: | --------------------------------------- | ----------- |
| +50.0% |   +10 | 100.0% | 20 → 30 | `Nokogiri::Gumbo.fragment [c function]` | `<unknown>` |

##### `Kernel#lambda [c function]` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                           | Location                                                                              |
| ------: | ----: | -----: | ------: | -------------------------------- | ------------------------------------------------------------------------------------- |
| +200.0% |   +10 | 100.0% |  5 → 15 | `Nokogiri::HTML5::Node#write_to` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb` |

##### `Enumerable#flat_map [c function]` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                             | Location                                                                         |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------ | -------------------------------------------------------------------------------- |
| +50.0% |    +8 | 94.1% → 92.3% | 16 → 24 | `TZInfo::DataSources::ZoneinfoReader#apply_rules_with_transitions` | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb` |
|    new |    +1 |   0.0% → 3.8% |   0 → 1 | `block in initialize_i18n`                                         | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/i18n_railtie.rb`  |

##### `Nokogiri::HTML5::DocumentFragment#initialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb`)

| Change | Delta |      % |  Samples | Caller                                | Location                                                                                         |
| -----: | ----: | -----: | -------: | ------------------------------------- | ------------------------------------------------------------------------------------------------ |
| +42.1% |   +40 | 100.0% | 95 → 135 | `Nokogiri::XML::DocumentFragment.new` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb` |

##### `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`)

| Change | Delta |      % |   Samples | Caller                                                                   | Location    |
| -----: | ----: | -----: | --------: | ------------------------------------------------------------------------ | ----------- |
|  +4.4% |   +37 | 100.0% | 843 → 880 | `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` | `<unknown>` |

##### `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

| Change | Delta |      % |   Samples | Caller                  | Location                                             |
| -----: | ----: | -----: | --------: | ----------------------- | ---------------------------------------------------- |
| +17.5% |   +35 | 100.0% | 200 → 235 | `Loofah.html5_fragment` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah.rb` |

##### `block in to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`)

| Change | Delta |      % |   Samples | Caller                   | Location    |
| -----: | ----: | -----: | --------: | ------------------------ | ----------- |
| +25.8% |   +34 | 100.0% | 132 → 166 | `(unknown) [c function]` | `<unknown>` |

##### `Rails::HTML::Concern::ComposedSanitize#sanitize` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`)

| Change | Delta |      % |   Samples | Caller                                         | Location                                                                             |
| -----: | ----: | -----: | --------: | ---------------------------------------------- | ------------------------------------------------------------------------------------ |
|  +4.0% |   +34 | 100.0% | 840 → 874 | `ActionView::Helpers::SanitizeHelper#sanitize` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb` |

##### `Nokogiri::XML::Node#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`)

| Change | Delta |      % |   Samples | Caller             | Location                                                                                |
| -----: | ----: | -----: | --------: | ------------------ | --------------------------------------------------------------------------------------- |
| +24.4% |   +32 | 100.0% | 131 → 163 | `block in to_html` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |

##### `block in <module:Finisher>` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/application/finisher.rb`)

| Change | Delta |      % | Samples | Caller                                   | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------------- | ----------- |
| +84.2% |   +32 | 100.0% | 38 → 70 | `BasicObject#instance_exec [c function]` | `<unknown>` |

##### `Loofah.html5_fragment` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah.rb`)

| Change | Delta |      % |   Samples | Caller                                               | Location                                                                        |
| -----: | ----: | -----: | --------: | ---------------------------------------------------- | ------------------------------------------------------------------------------- |
| +15.8% |   +32 | 100.0% | 203 → 235 | `Rails::HTML::Concern::Parser::HTML5#parse_fragment` | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb` |

##### `block (2 levels) in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller       | Location    |
| ------: | ----: | -----: | ------: | ------------ | ----------- |
| +112.5% |    +9 | 100.0% |  8 → 17 | `Array#each` | `<unknown>` |

##### `I18n::Base#default_separator` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                      | Location                                         |
| ------: | ----: | -----: | ------: | --------------------------- | ------------------------------------------------ |
| +700.0% |    +7 | 100.0% |   1 → 8 | `I18n::Base#normalize_keys` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb` |

##### `ActionController::Base::HelperMethods#form_authenticity_token` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                           | Location                                                                         |
| -----: | ----: | -----: | ------: | ------------------------------------------------ | -------------------------------------------------------------------------------- |
|  +9.1% |    +2 | 100.0% | 22 → 24 | `ActionView::Helpers::CsrfHelper#csrf_meta_tags` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/csrf_helper.rb` |

##### `Kernel#tap` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                          | Location                                                                                 |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
|  +50.0% |    +1 | 66.7% → 60.0% |   2 → 3 | `ActionDispatch::SSL#call`                                      | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb`          |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `block in to_hash`                                              | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/version/info.rb`  |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `Nokogiri::VersionInfo#to_hash`                                 | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/version/info.rb`  |
|     new |    +1 |  0.0% → 20.0% |   0 → 1 | `ActionController::DefaultHeaders::ClassMethods#make_response!` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/default_headers.rb` |
|     new |    +1 |  0.0% → 20.0% |   0 → 1 | `ActiveSupport::ExecutionWrapper.run!`                          | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb`     |

##### `ActiveSupport::BroadcastLogger#info` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                         | Location                                                         |
| ------: | ----: | -----: | ------: | ------------------------------ | ---------------------------------------------------------------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `Rails::Rack::Logger#call_app` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb` |

##### `ActionController::Base#csrf_token_storage_strategy` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                     | Location                                                                                            |
| -----: | ----: | ------------: | ------: | -------------------------- | --------------------------------------------------------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `block in real_csrf_token` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb` |

##### `ActionController::Base.logger` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                   | Location                                                                          |
| -----: | ----: | ------------: | ------: | ---------------------------------------- | --------------------------------------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `ActionController::LogSubscriber#logger` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/log_subscriber.rb` |

##### `Kernel#require` (`<unknown>`)

| Change | Delta |           % | Samples | Caller                                         | Location                                                  |
| -----: | ----: | ----------: | ------: | ---------------------------------------------- | --------------------------------------------------------- |
|    new |    +1 | 0.0% → 7.7% |   0 → 1 | `Bundler::LazySpecification#choose_compatible` | `/usr/local/lib/ruby/3.4.0/bundler/lazy_specification.rb` |
|    new |    +1 | 0.0% → 7.7% |   0 → 1 | `Kernel#require [c function]`                  | `<unknown>`                                               |
|    new |    +1 | 0.0% → 7.7% |   0 → 1 | `Bundler::SelfManager#lockfile_version`        | `/usr/local/lib/ruby/3.4.0/bundler/self_manager.rb`       |

##### `Time#initialize` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                   | Location    |
| ------: | ----: | -----: | ------: | ------------------------ | ----------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `Class#new [c function]` | `<unknown>` |

##### `Integer#times` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                                                     | Location                                                                                                       |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| -75.0% |    -3 |  33.3% → 7.7% |   4 → 1 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#parameterize_args` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`                             |
| +37.5% |    +3 | 66.7% → 84.6% |  8 → 11 | `Enumerator#each [c function]`                                                                             | `<unknown>`                                                                                                    |
|    new |    +1 |   0.0% → 7.7% |   0 → 1 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts`                                            | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |

##### `IO#readline` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                      | Location                                                                         |
| -----: | ----: | -----------: | ------: | ------------------------------------------- | -------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `TZInfo::DataSources::ZoneinfoReader#parse` | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb` |

##### `Dir.glob` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                        | Location                                     |
| -----: | ----: | ------------: | ------: | ----------------------------- | -------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `Gem::Util.glob_files_in_dir` | `/usr/local/lib/ruby/3.4.0/rubygems/util.rb` |

##### `block in require` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                             | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `Monitor#synchronize [c function]` | `<unknown>` |

##### `ActiveSupport::TaggedLogging#pop_tags` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                          | Location                                                                            |
| -----: | ----: | ------------: | ------: | ----------------------------------------------- | ----------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ActiveSupport::BroadcastLogger#method_missing` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/broadcast_logger.rb` |

##### `ActiveSupport::NumberHelper::NumberConverter.namespace` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                   | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ActiveSupport::NumberHelper::NumberConverter#namespace` | `<unknown>` |

##### `Enumerable#to_set` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                        | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `Kernel.require [c function]` | `<unknown>` |

##### `ApplicationController#_layout` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                       | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `StatusesController#_layout` | `<unknown>` |

##### `Hash#each [c function]` (`<unknown>`)

|  Change | Delta |             % |   Samples | Caller                                            | Location                                                                                  |
| ------: | ----: | ------------: | --------: | ------------------------------------------------- | ----------------------------------------------------------------------------------------- |
|  -34.5% |   -69 | 95.2% → 94.2% | 200 → 131 | `Nokogiri::XML::Document#decorate`                | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`   |
| +200.0% |    +4 |   1.0% → 4.3% |     2 → 6 | `block in eager_load`                             | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/loader/eager_load.rb`                 |
| removed |    -3 |   1.4% → 0.0% |     3 → 0 | `ActiveSupport::Notifications::Fanout#groups_for` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/fanout.rb` |
| removed |    -3 |   1.4% → 0.0% |     3 → 0 | `ActionDispatch::Cookies::CookieJar#write`        | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb`     |
| removed |    -1 |   0.5% → 0.0% |     1 → 0 | `ActionDispatch::Response#initialize`             | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/response.rb`          |

##### `Module#extend_object [c function]` (`<unknown>`)

| Change | Delta |      % |  Samples | Caller                       | Location    |
| -----: | ----: | -----: | -------: | ---------------------------- | ----------- |
| -52.6% |   -71 | 100.0% | 135 → 64 | `Kernel#extend [c function]` | `<unknown>` |

##### `Kernel#extend [c function]` (`<unknown>`)

|  Change | Delta |              % |  Samples | Caller                         | Location                                                                                |
| ------: | ----: | -------------: | -------: | ------------------------------ | --------------------------------------------------------------------------------------- |
|  -49.3% |   -69 | 99.3% → 100.0% | 140 → 71 | `block (2 levels) in decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |
| removed |    -1 |    0.7% → 0.0% |    1 → 0 | `Kernel.require [c function]`  | `<unknown>`                                                                             |

##### `block (2 levels) in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`)

| Change | Delta |      % |  Samples | Caller       | Location    |
| -----: | ----: | -----: | -------: | ------------ | ----------- |
| -49.3% |   -70 | 100.0% | 142 → 72 | `Array#each` | `<unknown>` |

##### `Nokogiri::XML::Document#decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`)

| Change | Delta |             % |  Samples | Caller                                                    | Location    |
| -----: | ----: | ------------: | -------: | --------------------------------------------------------- | ----------- |
| -36.8% |   -42 | 55.3% → 52.6% | 114 → 72 | `Nokogiri::XML::Node#children [c function]`               | `<unknown>` |
| -40.5% |   -17 | 20.4% → 18.2% |  42 → 25 | `Nokogiri::XML::Node#attribute_nodes [c function]`        | `<unknown>` |
| -40.6% |   -13 | 15.5% → 13.9% |  32 → 19 | `Nokogiri::XML::DocumentFragment.native_new [c function]` | `<unknown>` |
| +16.7% |    +3 |  8.7% → 15.3% |  18 → 21 | `Nokogiri::XML::Node#internal_subset [c function]`        | `<unknown>` |

##### `block in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`)

| Change | Delta |      % |   Samples | Caller                   | Location    |
| -----: | ----: | -----: | --------: | ------------------------ | ----------- |
| -36.6% |   -68 | 100.0% | 186 → 118 | `Hash#each [c function]` | `<unknown>` |

##### `ActiveSupport::NumberHelper::NumberConverter#options` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`)

| Change | Delta |      % |   Samples | Caller                                                                      | Location                                                                                                       |
| -----: | ----: | -----: | --------: | --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| -24.2% |   -53 | 100.0% | 219 → 166 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#delimiter_pattern` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |

##### `ActiveSupport::NumberHelper::NumberToDelimitedConverter#delimiter_pattern` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb`)

| Change | Delta |      % |   Samples | Caller                                                          | Location                                                                                                       |
| -----: | ----: | -----: | --------: | --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| -23.3% |   -51 | 100.0% | 219 → 168 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |

##### `ActiveSupport::NumberHelper::NumberConverter#format_options` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`)

| Change | Delta |      % |   Samples | Caller                                                 | Location                                                                                          |
| -----: | ----: | -----: | --------: | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| -23.5% |   -50 | 100.0% | 213 → 163 | `ActiveSupport::NumberHelper::NumberConverter#options` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |

##### `ActionView::Helpers::NumberHelper#number_with_delimiter` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`)

| Change | Delta |      % |   Samples | Caller                                                                   | Location    |
| -----: | ----: | -----: | --------: | ------------------------------------------------------------------------ | ----------- |
| -14.1% |   -42 | 100.0% | 298 → 256 | `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` | `<unknown>` |

##### `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`)

| Change | Delta |      % |   Samples | Caller                                                    | Location                                                                           |
| -----: | ----: | -----: | --------: | --------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| -13.6% |   -40 | 100.0% | 295 → 255 | `ActionView::Helpers::NumberHelper#number_with_delimiter` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb` |

##### `Nokogiri::XML::Node#children [c function]` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                              | Location                                                                                         |
| -----: | ----: | ------------: | ------: | --------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| -39.1% |   -25 | 49.2% → 39.8% | 64 → 39 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`                                    |
| -12.5% |    -4 | 24.6% → 28.6% | 32 → 28 | `Nokogiri::XML::DocumentFragment#to_html`           | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb` |
|  -8.8% |    -3 | 26.2% → 31.6% | 34 → 31 | `Loofah::ScrubBehavior::Node#scrub!`                | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                    |

##### `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`)

| Change | Delta |      % |   Samples | Caller                                                        | Location                                                                                          |
| -----: | ----: | -----: | --------: | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -16.8% |   -32 | 100.0% | 191 → 159 | `ActiveSupport::NumberHelper::NumberConverter#format_options` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |

##### `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb`)

| Change | Delta |      % |   Samples | Caller                                                 | Location                                                                                          |
| -----: | ----: | -----: | --------: | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| -11.8% |   -30 | 100.0% | 255 → 225 | `ActiveSupport::NumberHelper::NumberConverter#execute` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |

##### `ActiveSupport::NumberHelper::NumberConverter#execute` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`)

| Change | Delta |      % |   Samples | Caller                                                 | Location                                                                                          |
| -----: | ----: | -----: | --------: | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| -10.1% |   -26 | 100.0% | 258 → 232 | `ActiveSupport::NumberHelper::NumberConverter.convert` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |

##### `block in delegate_number_helper_method` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`)

| Change | Delta |      % |   Samples | Caller                                                               | Location                                                                           |
| -----: | ----: | -----: | --------: | -------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
|  -9.5% |   -26 | 100.0% | 274 → 248 | `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb` |

##### `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`)

| Change | Delta |      % |   Samples | Caller                                                            | Location                                                                           |
| -----: | ----: | -----: | --------: | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
|  -9.3% |   -26 | 100.0% | 279 → 253 | `ActionView::Helpers::NumberHelper#delegate_number_helper_method` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb` |

##### `Kernel#public_send [c function]` (`<unknown>`)

| Change | Delta |             % |       Samples | Caller                                   | Location                                                                           |
| -----: | ----: | ------------: | ------------: | ---------------------------------------- | ---------------------------------------------------------------------------------- |
|  -9.5% |   -26 | 20.5% → 18.9% |     274 → 248 | `block in delegate_number_helper_method` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb` |
|  -1.9% |   -25 |        100.0% | 1,339 → 1,314 | `ActionView::Base#_run`                  | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`                  |

##### `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`)

| Change | Delta |      % |       Samples | Caller            | Location                                                              |
| -----: | ----: | -----: | ------------: | ----------------- | --------------------------------------------------------------------- |
|  -1.8% |   -24 | 100.0% | 1,339 → 1,315 | `block in render` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb` |

##### `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb`)

| Change | Delta |      % |   Samples | Caller                                                            | Location                                                                                                       |
| -----: | ----: | -----: | --------: | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
|  -9.9% |   -24 | 100.0% | 243 → 219 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |

##### `Hash#merge [c function]` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                                        | Location                                                                                          |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -66.7% |   -14 | 67.7% → 58.3% |  21 → 7 | `I18n::Backend::Fallbacks#translate`                                                          | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`                                |
| -66.7% |    -4 | 19.4% → 16.7% |   6 → 2 | `ActiveSupport::NumberHelper::NumberConverter#options`                                        | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |
| -25.0% |    -1 | 12.9% → 25.0% |   4 → 3 | `ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#call` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`                |

##### `Nokogiri::XML::Node#attribute_nodes [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                   | Location                                                                        |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------- | ------------------------------------------------------------------------------- |
|  -37.0% |   -20 | 94.7% → 87.2% | 54 → 34 | `Rails::HTML::PermitScrubber#scrub_attributes`           | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb` |
| +200.0% |    +2 |   1.8% → 7.7% |   1 → 3 | `Loofah::HTML5::Scrub.force_correct_attribute_escaping!` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                |

##### `Hash#transform_keys [c function]` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                | Location                                                                              |
| -----: | ----: | -----: | ------: | --------------------- | ------------------------------------------------------------------------------------- |
| -90.0% |   -18 | 100.0% |  20 → 2 | `Hash#symbolize_keys` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/hash/keys.rb` |

##### `Kernel#dup [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                                                                                          |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
|  -83.3% |   -10 | 33.3% → 10.0% |  12 → 2 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options`    | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |
|  -75.0% |    -9 | 33.3% → 15.0% |  12 → 3 | `ActiveSupport::NumberHelper::NumberConverter#default_format_options` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |
|  -83.3% |    -5 |  16.7% → 5.0% |   6 → 1 | `ActionController::UrlFor#url_options`                                | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/url_for.rb`                  |
| +100.0% |    +4 | 11.1% → 40.0% |   4 → 8 | `ActionDispatch::Journey::Format#evaluate`                            | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb`                 |
| +100.0% |    +2 |  5.6% → 20.0% |   2 → 4 | `Rails::HTML::PermitScrubber#tags=`                                   | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`                   |

##### `String#gsub! [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                          | Location                                                                                                         |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| removed |   -12 |  41.4% → 0.0% |  12 → 0 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_to_delimited_converter.rb` |
|  -21.4% |    -3 | 48.3% → 78.6% | 14 → 11 | `Loofah::HTML5::Scrub.allowed_uri?`                             | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`                                                 |

##### `Hash#except [c function]` (`<unknown>`)

| Change | Delta |      % | Samples | Caller               | Location                                               |
| -----: | ----: | -----: | ------: | -------------------- | ------------------------------------------------------ |
| -82.4% |   -14 | 100.0% |  17 → 3 | `I18n::Utils.except` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/utils.rb` |

##### `Kernel#catch [c function]` (`<unknown>`)

| Change | Delta |             % |   Samples | Caller                                                            | Location                                                                     |
| -----: | ----: | ------------: | --------: | ----------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| -16.7% |   -13 | 56.1% → 51.2% |   78 → 65 | `block in translate`                                              | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`           |
|  -9.5% |   -13 | 98.6% → 97.6% | 137 → 124 | `I18n::Base#translate_key`                                        | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`                             |
| +50.0% |    +1 |   1.4% → 2.4% |     2 → 3 | `ActiveSupport::Callbacks::CallbackChain::DefaultTerminator#call` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb` |

##### `Nokogiri::XML::DocumentFragment.native_new [c function]` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                | Location                                                                                         |
| -----: | ----: | -----: | ------: | ------------------------------------- | ------------------------------------------------------------------------------------------------ |
| -35.3% |   -12 | 100.0% | 34 → 22 | `Nokogiri::XML::DocumentFragment.new` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb` |

##### `Enumerable#inject [c function]` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                         | Location                                                        |
| -----: | ----: | -----: | ------: | ---------------------------------------------- | --------------------------------------------------------------- |
| -30.0% |    -6 | 100.0% | 20 → 14 | `I18n::Backend::Simple::Implementation#lookup` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/simple.rb` |

##### `Digest::Base#<< [c function]` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                 | Location                                             |
| -----: | ----: | -----: | ------: | ---------------------- | ---------------------------------------------------- |
| -12.0% |    -6 | 100.0% | 50 → 44 | `block in digest_body` | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb` |

##### `Hash#merge! [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                        | Location                                                                                            |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| removed |    -7 | 100.0% → 0.0% |   7 → 0 | `ActiveSupport::NumberHelper::NumberConverter#format_options` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `Rails::Engine#build_request`                                 | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb`                                         |

##### `ERB::Util.html_escape [c function]` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                        | Location                                                                             |
| -----: | ----: | -----: | ------: | --------------------------------------------- | ------------------------------------------------------------------------------------ |
| -71.4% |    -5 | 100.0% |   7 → 2 | `ActiveSupport::CoreExt::ERBUtil#html_escape` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/erb/util.rb` |

##### `OpenSSL::Random.random_bytes [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                      | Location                                      |
| ------: | ----: | ------------: | ------: | --------------------------- | --------------------------------------------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `OpenSSL::Cipher#random_iv` | `/usr/local/lib/ruby/3.4.0/openssl/cipher.rb` |

##### `Hash#initialize_copy [c function]` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                               | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------ | ----------- |
| -80.0% |    -4 | 100.0% |   5 → 1 | `Kernel#initialize_dup [c function]` | `<unknown>` |

##### `Nokogiri::XML::Attr#value= [c function]` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                       | Location                                                         |
| -----: | ----: | -----: | ------: | -------------------------------------------- | ---------------------------------------------------------------- |
| -40.0% |    -4 | 100.0% |  10 → 6 | `block in force_correct_attribute_escaping!` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb` |

##### `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`)

| Change | Delta |      % |       Samples | Caller                                    | Location                                                                         |
| -----: | ----: | -----: | ------------: | ----------------------------------------- | -------------------------------------------------------------------------------- |
|  -1.7% |   -23 | 100.0% | 1,340 → 1,317 | `ActiveSupport::Notifications.instrument` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb` |

##### `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`)

| Change | Delta |      % |       Samples | Caller                        | Location                                                              |
| -----: | ----: | -----: | ------------: | ----------------------------- | --------------------------------------------------------------------- |
|  -1.7% |   -23 | 100.0% | 1,340 → 1,317 | `ActionView::Template#render` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb` |

##### `ActionView::Template#render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`)

| Change | Delta |             % |       Samples | Caller                                | Location                                                                                |
| -----: | ----: | ------------: | ------------: | ------------------------------------- | --------------------------------------------------------------------------------------- |
|  -1.0% |   -13 | 96.5% → 97.2% | 1,293 → 1,280 | `block (2 levels) in render_template` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb` |
| -21.3% |   -10 |   3.5% → 2.8% |       47 → 37 | `block in render_with_layout`         | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb` |

##### `Loofah::Scrubber#traverse_conditionally_bottom_up` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`)

| Change | Delta |             % |   Samples | Caller                                      | Location                                                      |
| -----: | ----: | ------------: | --------: | ------------------------------------------- | ------------------------------------------------------------- |
|  -7.4% |   -23 |        100.0% | 310 → 287 | `Loofah::Scrubber#traverse`                 | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb` |
| +11.1% |    +5 | 14.5% → 17.4% |   45 → 50 | `block in traverse_conditionally_bottom_up` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb` |

##### `Loofah::Scrubber#traverse` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`)

| Change | Delta |      % |   Samples | Caller                               | Location                                                      |
| -----: | ----: | -----: | --------: | ------------------------------------ | ------------------------------------------------------------- |
|  -7.4% |   -23 | 100.0% | 310 → 287 | `Loofah::ScrubBehavior::Node#scrub!` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |

##### `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

| Change | Delta |      % |       Samples | Caller       | Location    |
| -----: | ----: | -----: | ------------: | ------------ | ----------- |
|  -1.3% |   -17 | 100.0% | 1,290 → 1,273 | `Array#each` | `<unknown>` |

##### `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

| Change | Delta |      % |       Samples | Caller                            | Location    |
| -----: | ----: | -----: | ------------: | --------------------------------- | ----------- |
|  -1.1% |   -14 | 100.0% | 1,293 → 1,279 | `Kernel#public_send [c function]` | `<unknown>` |

##### `#<Class:0xffff86726ec0>#_app_views_layouts_application_html_erb___2491431836859781413_3952` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                            | Location    |
| -----: | ----: | -----: | ------: | --------------------------------- | ----------- |
| -23.9% |   -11 | 100.0% | 46 → 35 | `Kernel#public_send [c function]` | `<unknown>` |

##### `Array#each` (`<unknown>`)

|  Change | Delta |             % |       Samples | Caller                                                                                  | Location                                                                                |
| ------: | ----: | ------------: | ------------: | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
|  -47.2% |   -68 |  10.0% → 5.3% |      144 → 76 | `block in decorate`                                                                     | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |
|   -1.2% |   -15 | 89.3% → 88.7% | 1,291 → 1,276 | `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` | `<unknown>`                                                                             |
|  +93.8% |   +15 |   1.1% → 2.2% |       16 → 31 | `ActionDispatch::Journey::Format#evaluate`                                              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb`       |
|  -14.1% |   -11 |   5.4% → 4.7% |       78 → 67 | `I18n::Backend::Fallbacks#translate`                                                    | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`                      |
| +220.0% |   +11 |   0.3% → 1.1% |        5 → 16 | `ActiveSupport::Callbacks::CallbackSequence#invoke_before`                              | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`            |

##### `ActionView::ViewPaths#formats=` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                       | Location                                                                             |
| ------: | ----: | ------------: | ------: | -------------------------------------------- | ------------------------------------------------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `ActionController::Rendering#process_action` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/rendering.rb` |

##### `Rails::Railtie.config` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                 | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------- | ----------- |
|  -66.7% |    -4 | 85.7% → 40.0% |   6 → 2 | `Kernel#require_relative [c function]` | `<unknown>` |
| +200.0% |    +2 | 14.3% → 60.0% |   1 → 3 | `Kernel.require [c function]`          | `<unknown>` |

##### `ActionView::ViewPaths#template_exists?` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                            | Location                                                                                 |
| -----: | ----: | -----: | ------: | ------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `ActionController::ImplicitRender#default_render` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb` |

##### `<compiled>` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                   | Location    |
| ------: | ----: | -------------: | ------: | ---------------------------------------- | ----------- |
| removed |    -1 |   25.0% → 0.0% |   1 → 0 | `Kernel#eval [c function]`               | `<unknown>` |
|  -33.3% |    -1 | 75.0% → 100.0% |   3 → 2 | `BasicObject#instance_eval [c function]` | `<unknown>` |

##### `ActionController::Base::HelperMethods#protect_against_forgery?` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                           | Location                                                                         |
| -----: | ----: | -----: | ------: | ------------------------------------------------ | -------------------------------------------------------------------------------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `ActionView::Helpers::CsrfHelper#csrf_meta_tags` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/csrf_helper.rb` |

##### `ActionView::Helpers::ControllerHelper#response` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                          | Location                                                                                |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `ActionView::Helpers::AssetTagHelper#send_preload_links_header` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/asset_tag_helper.rb` |

##### `Array#map` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                    | Location                                                                              |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------- |
|  -40.0% |    -2 | 83.3% → 60.0% |   5 → 3 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb` |
| +100.0% |    +1 | 16.7% → 40.0% |   1 → 2 | `ActiveSupport::BroadcastLogger#dispatch`                 | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/broadcast_logger.rb`   |

##### `Hash#initialize` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                         | Location                                                                             |
| ------: | ----: | ------------: | ------: | ---------------------------------------------- | ------------------------------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActiveSupport::InheritableOptions#initialize` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/ordered_options.rb` |

##### `Array#select` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                      | Location                                                                         |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------- | -------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActionView::FileSystemResolver#filter_and_sort_by_details` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/template/resolver.rb` |

##### `ActiveSupport::NumberHelper::NumberConverter#namespace` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                                             | Location                                                                                            |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb` |

##### `ActionController::Base#default_url_options` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                        | Location                                                                           |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActionDispatch::Routing::UrlFor#optimize_routes_generation?` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/routing/url_for.rb` |

##### `ActionController::Metal#content_type=` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                   | Location                                                                           |
| -----: | ----: | -----: | ------: | -------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| -33.3% |    -1 | 100.0% |   3 → 2 | `ActionController::Rendering#_set_rendered_content_type` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb` |

##### `ActionController::Base._renderers` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                              | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActionController::Base#_renderers` | `<unknown>` |

##### `ActionController::Base#_renderers` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                      | Location                                                                             |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActionController::Renderers#_render_to_body_with_renderer` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_controller/metal/renderers.rb` |

##### `AbstractController::Base.config` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                            | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActionController::Base.default_static_extension` | `<unknown>` |

##### `ActionController::Base.default_static_extension` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                | Location                                                                             |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------- | ------------------------------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActionDispatch::FileHandler#each_candidate_filepath` | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/static.rb` |

#### Callees

Callees with the largest change in contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `<main>` (`./profile.rb`)

| Change | Delta |             % |       Samples | Callee                                 | Location                                                    |
| -----: | ----: | ------------: | ------------: | -------------------------------------- | ----------------------------------------------------------- |
| +78.2% |   +79 |  6.4% → 10.8% |     101 → 180 | `Kernel#require_relative [c function]` | `<unknown>`                                                 |
| +75.0% |    +3 |   0.3% → 0.4% |         4 → 7 | `Rack::BodyProxy#close`                | `/usr/local/bundle/gems/rack-3.2.9/lib/rack/body_proxy.rb`  |
|  -0.1% |    -1 | 93.3% → 88.7% | 1,476 → 1,475 | `Rails::Engine#call`                   | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb` |

##### `Kernel#require_relative [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                            | Location                                                                       |
| ------: | ----: | ------------: | ------: | ------------------------------------------------- | ------------------------------------------------------------------------------ |
|  +93.5% |   +43 | 45.5% → 49.4% | 46 → 89 | `Rails::Application#initialize!`                  | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/application.rb`               |
|  +65.5% |   +36 | 54.5% → 50.6% | 55 → 91 | `Kernel#require_relative [c function]`            | `<unknown>`                                                                    |
|  +87.9% |   +29 | 32.7% → 34.4% | 33 → 62 | `block (2 levels) in replace_require`             | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb`                                    |
| +275.0% |   +11 |   4.0% → 8.3% |  4 → 15 | `Rails::Application::Configuration#load_defaults` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/application/configuration.rb` |
|  -66.7% |    -4 |   5.9% → 1.1% |   6 → 2 | `Rails::Railtie.config`                           | `<unknown>`                                                                    |

##### `(unknown) [c function]` (`<unknown>`)

|  Change | Delta |             % |   Samples | Callee                                  | Location                                                                                |
| ------: | ----: | ------------: | --------: | --------------------------------------- | --------------------------------------------------------------------------------------- |
|  +25.8% |   +34 | 60.6% → 57.8% | 132 → 166 | `block in to_html`                      | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |
|  +50.0% |    +8 |   7.3% → 8.4% |   16 → 24 | `block in apply_rules_with_transitions` | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb`        |
| +100.0% |    +3 |   1.4% → 2.1% |     3 → 6 | `block in attributes`                   | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`     |
|  +37.5% |    +3 |   3.7% → 3.8% |    8 → 11 | `block in parse`                        | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb`        |
|  -50.0% |    -2 |   1.8% → 0.7% |     4 → 2 | `block in lookup`                       | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/simple.rb`                         |

##### `Kernel.require [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                 | Location                                                                |
| ------: | ----: | ------------: | ------: | -------------------------------------- | ----------------------------------------------------------------------- |
|  +84.8% |   +28 | 57.9% → 55.0% | 33 → 61 | `block (2 levels) in replace_require`  | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb`                             |
| +100.0% |   +19 | 33.3% → 34.2% | 19 → 38 | `(unknown) [c function]`               | `<unknown>`                                                             |
| +138.5% |   +18 | 22.8% → 27.9% | 13 → 31 | `Kernel#require`                       | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/core_ext/kernel.rb` |
|  +64.0% |   +16 | 43.9% → 36.9% | 25 → 41 | `Kernel#require_relative [c function]` | `<unknown>`                                                             |
|     new |    +7 |   0.0% → 6.3% |   0 → 7 | `ActionView.render_tracker=`           | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view.rb`            |

##### `block (2 levels) in replace_require` (`/usr/local/lib/ruby/3.4.0/bundled_gems.rb`)

|  Change | Delta |           % |  Samples | Callee                        | Location    |
| ------: | ----: | ----------: | -------: | ----------------------------- | ----------- |
|  +94.7% |   +54 |      100.0% | 57 → 111 | `Kernel.require [c function]` | `<unknown>` |
| removed |    -1 | 1.8% → 0.0% |    1 → 0 | `String#split [c function]`   | `<unknown>` |

##### `BasicObject#instance_exec [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                        | Location                                                                               |
| ------: | ----: | ------------: | ------: | ----------------------------- | -------------------------------------------------------------------------------------- |
|  +84.2% |   +32 | 76.0% → 68.6% | 38 → 70 | `block in <module:Finisher>`  | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/application/finisher.rb`              |
| +450.0% |    +9 |  4.0% → 10.8% |  2 → 11 | `block in allow_browser`      | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/allow_browser.rb` |
| +100.0% |    +5 |  10.0% → 9.8% |  5 → 10 | `block in <class:Railtie>`    | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/railtie.rb`             |
| +200.0% |    +2 |   2.0% → 2.9% |   1 → 3 | `block in <module:Bootstrap>` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/application/bootstrap.rb`             |
| +100.0% |    +1 |          2.0% |   1 → 2 | `block in <class:Railtie>`    | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/railtie.rb`               |

##### `Rails::Initializable#run_initializers` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/initializable.rb`)

| Change | Delta |              % | Samples | Callee                            | Location                                                         |
| -----: | ----: | -------------: | ------: | --------------------------------- | ---------------------------------------------------------------- |
| +91.3% |   +42 | 100.0% → 98.9% | 46 → 88 | `TSort#tsort_each`                | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb`                |
|    new |    +1 |    0.0% → 1.1% |   0 → 1 | `Rails::Application#initializers` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/application.rb` |

##### `Rails::Application#initialize!` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/application.rb`)

| Change | Delta |      % | Samples | Callee                                  | Location                                                           |
| -----: | ----: | -----: | ------: | --------------------------------------- | ------------------------------------------------------------------ |
| +93.5% |   +43 | 100.0% | 46 → 89 | `Rails::Initializable#run_initializers` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/initializable.rb` |

##### `Enumerable#map [c function]` (`<unknown>`)

| Change | Delta |             % |   Samples | Callee                         | Location                                                                                |
| -----: | ----: | ------------: | --------: | ------------------------------ | --------------------------------------------------------------------------------------- |
| +25.9% |   +37 | 89.4% → 89.1% | 143 → 180 | `Nokogiri::XML::NodeSet#each`  | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |
| +37.5% |    +3 |   5.0% → 5.4% |    8 → 11 | `Enumerator#each [c function]` | `<unknown>`                                                                             |

##### `Rails::Initializable::Initializer#run` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/initializable.rb`)

| Change | Delta |      % | Samples | Callee                                   | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------------- | ----------- |
| +91.3% |   +42 | 100.0% | 46 → 88 | `BasicObject#instance_exec [c function]` | `<unknown>` |

##### `block in run_initializers` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/initializable.rb`)

| Change | Delta |      % | Samples | Callee                                  | Location                                                           |
| -----: | ----: | -----: | ------: | --------------------------------------- | ------------------------------------------------------------------ |
| +91.3% |   +42 | 100.0% | 46 → 88 | `Rails::Initializable::Initializer#run` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/initializable.rb` |

##### `block in tsort_each` (`/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb`)

| Change | Delta |      % | Samples | Callee                      | Location                                                           |
| -----: | ----: | -----: | ------: | --------------------------- | ------------------------------------------------------------------ |
| +91.3% |   +42 | 100.0% | 46 → 88 | `block in run_initializers` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/initializable.rb` |

##### `block (2 levels) in each_strongly_connected_component` (`/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb`)

| Change | Delta |      % | Samples | Callee                | Location                                          |
| -----: | ----: | -----: | ------: | --------------------- | ------------------------------------------------- |
| +91.3% |   +42 | 100.0% | 46 → 88 | `block in tsort_each` | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb` |

##### `TSort.each_strongly_connected_component_from` (`/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb`)

| Change | Delta |              % | Samples | Callee                                                       | Location                                          |
| -----: | ----: | -------------: | ------: | ------------------------------------------------------------ | ------------------------------------------------- |
| +89.1% |   +41 | 100.0% → 98.9% | 46 → 87 | `block (2 levels) in each_strongly_connected_component`      | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb` |
|    new |    +1 |    0.0% → 1.1% |   0 → 1 | `block (2 levels) in each_strongly_connected_component_from` | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb` |
|    new |    +1 |    0.0% → 1.1% |   0 → 1 | `Method#call [c function]`                                   | `<unknown>`                                       |

##### `block in each_strongly_connected_component` (`/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb`)

| Change | Delta |      % | Samples | Callee                                         | Location                                          |
| -----: | ----: | -----: | ------: | ---------------------------------------------- | ------------------------------------------------- |
| +91.3% |   +42 | 100.0% | 46 → 88 | `TSort.each_strongly_connected_component_from` | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb` |

##### `Rails::Initializable::Collection#each` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/initializable.rb`)

| Change | Delta |      % | Samples | Callee                    | Location    |
| -----: | ----: | -----: | ------: | ------------------------- | ----------- |
| +91.3% |   +42 | 100.0% | 46 → 88 | `Array#each [c function]` | `<unknown>` |

##### `Method#call [c function]` (`<unknown>`)

| Change | Delta |           % | Samples | Callee                                              | Location                                                           |
| -----: | ----: | ----------: | ------: | --------------------------------------------------- | ------------------------------------------------------------------ |
| +91.3% |   +42 |      100.0% | 46 → 88 | `Rails::Initializable::Collection#each`             | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/initializable.rb` |
|    new |    +1 | 0.0% → 1.1% |   0 → 1 | `Rails::Initializable::Collection#tsort_each_child` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/initializable.rb` |

##### `TSort.each_strongly_connected_component` (`/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb`)

| Change | Delta |      % | Samples | Callee                     | Location    |
| -----: | ----: | -----: | ------: | -------------------------- | ----------- |
| +91.3% |   +42 | 100.0% | 46 → 88 | `Method#call [c function]` | `<unknown>` |

##### `TSort.tsort_each` (`/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb`)

| Change | Delta |      % | Samples | Callee                                    | Location                                          |
| -----: | ----: | -----: | ------: | ----------------------------------------- | ------------------------------------------------- |
| +91.3% |   +42 | 100.0% | 46 → 88 | `TSort.each_strongly_connected_component` | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb` |

##### `TSort#tsort_each` (`/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb`)

| Change | Delta |      % | Samples | Callee             | Location                                          |
| -----: | ----: | -----: | ------: | ------------------ | ------------------------------------------------- |
| +91.3% |   +42 | 100.0% | 46 → 88 | `TSort.tsort_each` | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb` |

##### `Array#each [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                       | Location                                                                   |
| ------: | ----: | ------------: | ------: | -------------------------------------------- | -------------------------------------------------------------------------- |
|  +91.3% |   +42 | 85.2% → 93.6% | 46 → 88 | `block in each_strongly_connected_component` | `/usr/local/bundle/gems/tsort-0.2.0/lib/tsort.rb`                          |
|  +66.7% |   +20 | 55.6% → 53.2% | 30 → 50 | `block in eager_load!`                       | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_source.rb`            |
|  +66.7% |   +20 | 55.6% → 53.2% | 30 → 50 | `TZInfo.eager_load!`                         | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo.rb`                        |
| +200.0% |    +4 |   3.7% → 6.4% |   2 → 6 | `block in ls`                                | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/loader/file_system.rb` |
| +200.0% |    +4 |   3.7% → 6.4% |   2 → 6 | `block in eager_load_all`                    | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/loader.rb`             |

##### `Nokogiri::Gumbo.fragment [c function]` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                             | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------------- | ----------- |
| +50.0% |   +10 | 24.1% → 27.0% | 20 → 30 | `Nokogiri::XML::Node#internal_subset [c function]` | `<unknown>` |

##### `Integer#upto [c function]` (`<unknown>`)

| Change | Delta |             % |   Samples | Callee                   | Location                                                                                |
| -----: | ----: | ------------: | --------: | ------------------------ | --------------------------------------------------------------------------------------- |
|  +3.9% |   +18 | 95.8% → 95.2% | 456 → 474 | `block in each`          | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |
| +50.0% |    +8 |   3.4% → 4.8% |   16 → 24 | `(unknown) [c function]` | `<unknown>`                                                                             |

##### `IO.open [c function]` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                         | Location                                                                         |
| -----: | ----: | ------------: | ------: | ------------------------------ | -------------------------------------------------------------------------------- |
| +69.0% |   +20 | 90.6% → 94.2% | 29 → 49 | `block in read`                | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_reader.rb` |
| -50.0% |    -1 |   6.3% → 1.9% |   2 → 1 | `block in data`                | `/usr/local/lib/ruby/3.4.0/rubygems/stub_specification.rb`                       |
|    new |    +1 |   0.0% → 1.9% |   0 → 1 | `File#initialize [c function]` | `<unknown>`                                                                      |
|    new |    +1 |   0.0% → 1.9% |   0 → 1 | `block in unsafe_load_file`    | `/usr/local/lib/ruby/3.4.0/psych.rb`                                             |

##### `Nokogiri::HTML4::Document.new [c function]` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                 | Location                                                      |
| -----: | ----: | ------------: | ------: | -------------------------------------- | ------------------------------------------------------------- |
| -19.0% |    -4 | 41.2% → 26.2% | 21 → 17 | `Loofah::DocumentDecorator#initialize` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |

##### `String#gsub [c function]` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee            | Location                                                                              |
| ------: | ----: | -----------: | ------: | ----------------- | ------------------------------------------------------------------------------------- |
| +300.0% |    +3 | 6.3% → 13.3% |   1 → 4 | `block in escape` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router/utils.rb` |

##### `Hash#fetch [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                          | Location                                                                                            |
| ------: | ----: | ------------: | ------: | ------------------------------- | --------------------------------------------------------------------------------------------------- |
|     new |    +5 |  0.0% → 19.2% |   0 → 5 | `block in formats`              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/mime_negotiation.rb`              |
|  +40.0% |    +4 | 71.4% → 53.8% | 10 → 14 | `block in real_csrf_token`      | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb` |
|  +28.6% |    +2 | 50.0% → 34.6% |   7 → 9 | `block in id`                   | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/request/session.rb`                    |
|  +14.3% |    +1 | 50.0% → 30.8% |   7 → 8 | `block in unpacked_cookie_data` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/session/cookie_store.rb`    |
| +100.0% |    +1 |   7.1% → 7.7% |   1 → 2 | `block in POST`                 | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/request.rb`                       |

##### `Class#new [c function]` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                                                    | Location                                                                                          |
| ------: | ----: | -----------: | ------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| +150.0% |    +6 | 6.1% → 13.0% |  4 → 10 | `TZInfo::DataSources::ZoneinfoDataSource#initialize`      | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_sources/zoneinfo_data_source.rb`             |
|  -75.0% |    -6 | 12.1% → 2.6% |   8 → 2 | `ActiveSupport::NumberHelper::NumberConverter#initialize` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |
| removed |    -4 |  6.1% → 0.0% |   4 → 0 | `Rails::HTML::PermitScrubber#initialize`                  | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`                   |
| +200.0% |    +4 |  3.0% → 7.8% |   2 → 6 | `ActionDispatch::MiddlewareStack#initialize`              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/stack.rb`                 |
|  -75.0% |    -3 |  6.1% → 1.3% |   4 → 1 | `ActionDispatch::Routing::UrlFor#initialize`              | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/url_for.rb`                  |

##### `Thread::Mutex#synchronize [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                | Location                                                                   |
| ------: | ----: | ------------: | ------: | ------------------------------------- | -------------------------------------------------------------------------- |
| +100.0% |    +5 | 41.7% → 43.5% |  5 → 10 | `block in get`                        | `/usr/local/bundle/gems/tzinfo-2.0.6/lib/tzinfo/data_source.rb`            |
| +200.0% |    +4 | 16.7% → 26.1% |   2 → 6 | `block in eager_load`                 | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/loader/eager_load.rb`  |
| +100.0% |    +3 | 25.0% → 26.1% |   3 → 6 | `block in app`                        | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb`                |
| removed |    -2 |  16.7% → 0.0% |   2 → 0 | `block in delete_mod_cname`           | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/cref/map.rb`           |
| +100.0% |    +1 |   8.3% → 8.7% |   1 → 2 | `block in cast_file_system_resolvers` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/path_registry.rb` |

##### `Enumerator#each [c function]` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                      | Location    |
| -----: | ----: | ------------: | ------: | --------------------------- | ----------- |
| +50.0% |    +8 | 66.7% → 68.6% | 16 → 24 | `Integer#upto [c function]` | `<unknown>` |
| +37.5% |    +3 | 33.3% → 31.4% |  8 → 11 | `Integer#times`             | `<unknown>` |

##### `Nokogiri::XML::Node#internal_subset [c function]` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                             | Location                                                                                |
| -----: | ----: | ------------: | ------: | ---------------------------------- | --------------------------------------------------------------------------------------- |
| +16.7% |    +3 | 90.0% → 70.0% | 18 → 21 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |

##### `Enumerable#flat_map [c function]` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                         | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------ | ----------- |
|  +50.0% |    +8 | 94.1% → 92.3% | 16 → 24 | `Enumerator#each [c function]` | `<unknown>` |
| +100.0% |    +1 |   5.9% → 7.7% |   1 → 2 | `Array#each [c function]`      | `<unknown>` |

##### `Nokogiri::HTML5::DocumentFragment#initialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb`)

| Change | Delta |             % |  Samples | Callee                                                    | Location                                                                                           |
| -----: | ----: | ------------: | -------: | --------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| +33.7% |   +28 | 87.4% → 82.2% | 83 → 111 | `Nokogiri::Gumbo.fragment [c function]`                   | `<unknown>`                                                                                        |
|    new |    +2 |   0.0% → 1.5% |    0 → 2 | `Nokogiri::HTML5::DocumentFragment#noscript_parsing_mode` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb` |
|    new |    +2 |   0.0% → 1.5% |    0 → 2 | `Hash#key? [c function]`                                  | `<unknown>`                                                                                        |
| +50.0% |    +1 |   2.1% → 2.2% |    2 → 3 | `Nokogiri::HTML5.read_and_encode`                         | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5.rb`                   |
|    new |    +1 |   0.0% → 0.7% |    0 → 1 | `Hash#delete [c function]`                                | `<unknown>`                                                                                        |

##### `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`)

| Change | Delta |             % |   Samples | Callee                                            | Location                                                                                         |
| -----: | ----: | ------------: | --------: | ------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|  +4.0% |   +34 | 99.6% → 99.3% | 840 → 874 | `Rails::HTML::Concern::ComposedSanitize#sanitize` | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`                  |
| +66.7% |    +2 |   0.4% → 0.6% |     3 → 5 | `String#html_safe`                                | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/string/output_safety.rb` |

##### `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`)

| Change | Delta |             % |   Samples | Callee                                                      | Location                                                                                         |
| -----: | ----: | ------------: | --------: | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| +12.4% |   +18 | 72.5% → 69.4% | 145 → 163 | `Nokogiri::XML::DocumentFragment.new`                       | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb` |
| +27.5% |   +14 | 25.5% → 27.7% |   51 → 65 | `Nokogiri::HTML4::Document.new [c function]`                | `<unknown>`                                                                                      |
| +50.0% |    +1 |   1.0% → 1.3% |     2 → 3 | `Encoding#name [c function]`                                | `<unknown>`                                                                                      |
|    new |    +1 |   0.0% → 0.4% |     0 → 1 | `Loofah::HtmlFragmentBehavior::ClassMethods#document_klass` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`                                    |

##### `block in to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`)

| Change | Delta |             % |   Samples | Callee                        | Location                                                                            |
| -----: | ----: | ------------: | --------: | ----------------------------- | ----------------------------------------------------------------------------------- |
| +24.4% |   +32 | 99.2% → 98.2% | 131 → 163 | `Nokogiri::XML::Node#to_html` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb` |

##### `Rails::HTML::Concern::ComposedSanitize#sanitize` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`)

| Change | Delta |             % |   Samples | Callee                                                   | Location                                                                        |
| -----: | ----: | ------------: | --------: | -------------------------------------------------------- | ------------------------------------------------------------------------------- |
| +15.2% |   +31 | 24.3% → 26.9% | 204 → 235 | `Rails::HTML::Concern::Parser::HTML5#parse_fragment`     | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb` |
|  +5.5% |   +13 | 28.3% → 28.7% | 238 → 251 | `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb` |
|  -2.5% |   -10 | 47.4% → 44.4% | 398 → 388 | `Rails::HTML::Concern::Scrubber::SafeList#scrub`         | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb` |

##### `Nokogiri::XML::Node#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`)

| Change | Delta |             % |   Samples | Callee                          | Location                                                                            |
| -----: | ----: | ------------: | --------: | ------------------------------- | ----------------------------------------------------------------------------------- |
| +24.6% |   +31 | 96.2% → 96.3% | 126 → 157 | `Nokogiri::XML::Node#to_format` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb` |

##### `block in <module:Finisher>` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/application/finisher.rb`)

|  Change | Delta |             % | Samples | Callee                                        | Location                                                                           |
| ------: | ----: | ------------: | ------: | --------------------------------------------- | ---------------------------------------------------------------------------------- |
|  +69.7% |   +23 | 86.8% → 80.0% | 33 → 56 | `Array#each [c function]`                     | `<unknown>`                                                                        |
| +200.0% |    +4 |   5.3% → 8.6% |   2 → 6 | `Zeitwerk::Loader.eager_load_all`             | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/loader.rb`                     |
| +100.0% |    +3 |   7.9% → 8.6% |   3 → 6 | `Rails::Engine#app`                           | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb`                        |
|     new |    +1 |   0.0% → 1.4% |   0 → 1 | `ActiveSupport::LazyLoadHooks#run_load_hooks` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/lazy_load_hooks.rb` |
|     new |    +1 |   0.0% → 1.4% |   0 → 1 | `Kernel#require`                              | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/core_ext/kernel.rb`            |

##### `Loofah.html5_fragment` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah.rb`)

| Change | Delta |              % |   Samples | Callee                                             | Location                                                      |
| -----: | ----: | -------------: | --------: | -------------------------------------------------- | ------------------------------------------------------------- |
| +17.5% |   +35 | 98.5% → 100.0% | 200 → 235 | `Loofah::HtmlFragmentBehavior::ClassMethods#parse` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb` |

##### `block (2 levels) in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                       | Location                                                                           |
| ------: | ----: | ------------: | ------: | ---------------------------- | ---------------------------------------------------------------------------------- |
| +140.0% |    +7 | 62.5% → 70.6% |  5 → 12 | `block in define_url_helper` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb` |

##### `I18n::Base#default_separator` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                           | Location                                                |
| ------: | ----: | -------------: | ------: | -------------------------------- | ------------------------------------------------------- |
| +500.0% |    +5 | 100.0% → 75.0% |   1 → 6 | `I18n::Base#config`              | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`        |
|     new |    +2 |   0.0% → 25.0% |   0 → 2 | `I18n::Config#default_separator` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/config.rb` |

##### `ActionController::Base::HelperMethods#form_authenticity_token` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                                                               | Location                                                                                            |
| -----: | ----: | -----: | ------: | -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
|  +9.1% |    +2 | 100.0% | 22 → 24 | `ActionController::RequestForgeryProtection#form_authenticity_token` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb` |

##### `Kernel#tap` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                        | Location                                                                                |
| ------: | ----: | ------------: | ------: | ----------------------------- | --------------------------------------------------------------------------------------- |
|  +50.0% |    +1 | 66.7% → 60.0% |   2 → 3 | `block in call`               | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb`         |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `block (2 levels) in to_hash` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/version/info.rb` |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `block in to_hash`            | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/version/info.rb` |
|     new |    +1 |  0.0% → 20.0% |   0 → 1 | `block in run!`               | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/execution_wrapper.rb`    |

##### `ActiveSupport::BroadcastLogger#info` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                                    | Location                                                                            |
| ------: | ----: | -----: | ------: | ----------------------------------------- | ----------------------------------------------------------------------------------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `ActiveSupport::BroadcastLogger#dispatch` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/broadcast_logger.rb` |

##### `ActionController::Base#csrf_token_storage_strategy` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                         | Location                                                                           |
| -----: | ----: | -----------: | ------: | ---------------------------------------------- | ---------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `ActiveSupport::OrderedOptions#method_missing` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/ordered_options.rb` |

##### `ActionController::Base.logger` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                         | Location                                                                           |
| -----: | ----: | -----------: | ------: | ---------------------------------------------- | ---------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `ActiveSupport::OrderedOptions#method_missing` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/ordered_options.rb` |

##### `Kernel#require` (`<unknown>`)

| Change | Delta |           % | Samples | Callee                             | Location    |
| -----: | ----: | ----------: | ------: | ---------------------------------- | ----------- |
|    new |    +1 | 0.0% → 7.7% |   0 → 1 | `Monitor#synchronize [c function]` | `<unknown>` |

##### `Integer#times` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                       | Location                                                                           |
| -----: | ----: | ------------: | ------: | ---------------------------- | ---------------------------------------------------------------------------------- |
| +37.5% |    +3 | 66.7% → 84.6% |  8 → 11 | `(unknown) [c function]`     | `<unknown>`                                                                        |
| -66.7% |    -2 |  25.0% → 7.7% |   3 → 1 | `block in parameterize_args` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb` |

##### `block in require` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                    | Location                                           |
| -----: | ----: | ------------: | ------: | ------------------------- | -------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `Gem::Dependency#to_spec` | `/usr/local/lib/ruby/3.4.0/rubygems/dependency.rb` |

##### `Enumerable#to_set` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                | Location                                    |
| -----: | ----: | ------------: | ------: | ------------------------------------- | ------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `block (2 levels) in replace_require` | `/usr/local/lib/ruby/3.4.0/bundled_gems.rb` |

##### `ApplicationController#_layout` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                          | Location                                                                    |
| -----: | ----: | ------------: | ------: | ----------------------------------------------- | --------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ActionView::LookupContext::ViewPaths#find_all` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/lookup_context.rb` |

##### `Hash#each [c function]` (`<unknown>`)

|  Change | Delta |             % |   Samples | Callee                           | Location                                                                                  |
| ------: | ----: | ------------: | --------: | -------------------------------- | ----------------------------------------------------------------------------------------- |
|  -36.6% |   -68 | 88.6% → 84.9% | 186 → 118 | `block in decorate`              | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`   |
| +200.0% |    +4 |   1.0% → 4.3% |     2 → 6 | `block (2 levels) in eager_load` | `/usr/local/bundle/gems/zeitwerk-2.8.3/lib/zeitwerk/loader/eager_load.rb`                 |
| removed |    -3 |   1.4% → 0.0% |     3 → 0 | `block in write`                 | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/middleware/cookies.rb`     |
| removed |    -2 |   1.0% → 0.0% |     2 → 0 | `block in groups_for`            | `/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/notifications/fanout.rb` |
| removed |    -1 |   0.5% → 0.0% |     1 → 0 | `block in initialize`            | `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch/http/response.rb`          |

##### `Kernel#extend [c function]` (`<unknown>`)

| Change | Delta |             % |  Samples | Callee                              | Location    |
| -----: | ----: | ------------: | -------: | ----------------------------------- | ----------- |
| -52.6% |   -71 | 95.7% → 90.1% | 135 → 64 | `Module#extend_object [c function]` | `<unknown>` |
|    new |    +1 |   0.0% → 1.4% |    0 → 1 | `Module#extended [c function]`      | `<unknown>` |

##### `block (2 levels) in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`)

| Change | Delta |     % |  Samples | Callee                       | Location    |
| -----: | ----: | ----: | -------: | ---------------------------- | ----------- |
| -49.3% |   -69 | 98.6% | 140 → 71 | `Kernel#extend [c function]` | `<unknown>` |

##### `Nokogiri::XML::Document#decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`)

| Change | Delta |             % |   Samples | Callee                   | Location    |
| -----: | ----: | ------------: | --------: | ------------------------ | ----------- |
| -34.5% |   -69 | 97.1% → 95.6% | 200 → 131 | `Hash#each [c function]` | `<unknown>` |

##### `block in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`)

|  Change | Delta |             % |  Samples | Callee                      | Location    |
| ------: | ----: | ------------: | -------: | --------------------------- | ----------- |
|  -47.2% |   -68 | 77.4% → 64.4% | 144 → 76 | `Array#each`                | `<unknown>` |
|  +25.0% |    +1 |   2.2% → 4.2% |    4 → 5 | `Kernel#is_a? [c function]` | `<unknown>` |
| removed |    -1 |   0.5% → 0.0% |    1 → 0 | `Array#each [c function]`   | `<unknown>` |

##### `ActiveSupport::NumberHelper::NumberConverter#options` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`)

| Change | Delta |             % |   Samples | Callee                                                        | Location                                                                                          |
| -----: | ----: | ------------: | --------: | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -23.5% |   -50 | 97.3% → 98.2% | 213 → 163 | `ActiveSupport::NumberHelper::NumberConverter#format_options` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |
| -66.7% |    -4 |   2.7% → 1.2% |     6 → 2 | `Hash#merge [c function]`                                     | `<unknown>`                                                                                       |

##### `ActiveSupport::NumberHelper::NumberToDelimitedConverter#delimiter_pattern` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb`)

| Change | Delta |              % |   Samples | Callee                                                 | Location                                                                                          |
| -----: | ----: | -------------: | --------: | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| -24.2% |   -53 | 100.0% → 98.8% | 219 → 166 | `ActiveSupport::NumberHelper::NumberConverter#options` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |

##### `ActiveSupport::NumberHelper::NumberConverter#format_options` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`)

|  Change | Delta |             % |   Samples | Callee                                                                | Location                                                                                          |
| ------: | ----: | ------------: | --------: | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
|  -16.8% |   -32 | 89.7% → 97.5% | 191 → 159 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options`    | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |
|  -71.4% |   -10 |   6.6% → 2.5% |    14 → 4 | `ActiveSupport::NumberHelper::NumberConverter#default_format_options` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb` |
| removed |    -7 |   3.3% → 0.0% |     7 → 0 | `Hash#merge! [c function]`                                            | `<unknown>`                                                                                       |

##### `ActionView::Helpers::NumberHelper#number_with_delimiter` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`)

| Change | Delta |             % |   Samples | Callee                                                            | Location                                                                           |
| -----: | ----: | ------------: | --------: | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| -13.6% |   -40 | 99.0% → 99.6% | 295 → 255 | `ActionView::Helpers::NumberHelper#delegate_number_helper_method` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb` |

##### `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`)

| Change | Delta |             % |   Samples | Callee                                                               | Location                                                                              |
| -----: | ----: | ------------: | --------: | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
|  -9.3% |   -26 | 94.6% → 99.2% | 279 → 253 | `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`    |
| -92.3% |   -12 |   4.4% → 0.4% |    13 → 1 | `Hash#symbolize_keys`                                                | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/hash/keys.rb` |
| -66.7% |    -2 |   1.0% → 0.4% |     3 → 1 | `ActionView::Helpers::NumberHelper#escape_unsafe_options`            | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`    |

##### `Nokogiri::XML::Node#children [c function]` (`<unknown>`)

| Change | Delta |             % |  Samples | Callee                             | Location                                                                                |
| -----: | ----: | ------------: | -------: | ---------------------------------- | --------------------------------------------------------------------------------------- |
| -36.8% |   -42 | 87.7% → 73.5% | 114 → 72 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |

##### `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`)

|  Change | Delta |             % |   Samples | Callee                                                   | Location                                         |
| ------: | ----: | ------------: | --------: | -------------------------------------------------------- | ------------------------------------------------ |
|  -83.3% |   -10 |   6.3% → 1.3% |    12 → 2 | `Kernel#dup [c function]`                                | `<unknown>`                                      |
|   -4.5% |    -7 | 82.2% → 94.3% | 157 → 150 | `I18n::Base#translate`                                   | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb` |
| removed |    -1 |   0.5% → 0.0% |     1 → 0 | `ActiveSupport::NumberHelper::NumberConverter#namespace` | `<unknown>`                                      |

##### `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb`)

|  Change | Delta |             % |   Samples | Callee                                                          | Location                                                                                                       |
| ------: | ----: | ------------: | --------: | --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
|   -9.9% |   -24 | 95.3% → 97.3% | 243 → 219 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |
| removed |    -5 |   2.0% → 0.0% |     5 → 0 | `Array#compact [c function]`                                    | `<unknown>`                                                                                                    |
|  +25.0% |    +1 |   1.6% → 2.2% |     4 → 5 | `Array#join [c function]`                                       | `<unknown>`                                                                                                    |

##### `ActiveSupport::NumberHelper::NumberConverter#execute` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`)

|  Change | Delta |             % |   Samples | Callee                                                            | Location                                                                                                       |
| ------: | ----: | ------------: | --------: | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
|  -11.8% |   -30 | 98.8% → 97.0% | 255 → 225 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |
| +150.0% |    +3 |   0.8% → 2.2% |     2 → 5 | `ActiveSupport::NumberHelper::NumberConverter#valid_bigdecimal`   | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`              |

##### `block in delegate_number_helper_method` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`)

| Change | Delta |      % |   Samples | Callee                            | Location    |
| -----: | ----: | -----: | --------: | --------------------------------- | ----------- |
|  -9.5% |   -26 | 100.0% | 274 → 248 | `Kernel#public_send [c function]` | `<unknown>` |

##### `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`)

| Change | Delta |             % |   Samples | Callee                                           | Location                                                                                         |
| -----: | ----: | ------------: | --------: | ------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
|  -9.5% |   -26 | 98.2% → 98.0% | 274 → 248 | `block in delegate_number_helper_method`         | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`               |
| -50.0% |    -1 |   0.7% → 0.4% |     2 → 1 | `ActionView::Helpers::NumberHelper#valid_float?` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`               |
| +33.3% |    +1 |   1.1% → 1.6% |     3 → 4 | `String#html_safe`                               | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/string/output_safety.rb` |

##### `Kernel#public_send [c function]` (`<unknown>`)

| Change | Delta |             % |       Samples | Callee                                                                                       | Location                                                                         |
| -----: | ----: | ------------: | ------------: | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
|  -8.2% |   -22 | 19.9% → 18.6% |     267 → 245 | `ActiveSupport::NumberHelper#number_to_delimited`                                            | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper.rb` |
|  -1.1% |   -14 | 96.6% → 97.3% | 1,293 → 1,279 | `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128`      | `<unknown>`                                                                      |
| -23.9% |   -11 |   3.4% → 2.7% |       46 → 35 | `#<Class:0xffff86726ec0>#_app_views_layouts_application_html_erb___2491431836859781413_3952` | `<unknown>`                                                                      |

##### `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`)

| Change | Delta |              % |       Samples | Callee                            | Location    |
| -----: | ----: | -------------: | ------------: | --------------------------------- | ----------- |
|  -1.9% |   -25 | 100.0% → 99.9% | 1,339 → 1,314 | `Kernel#public_send [c function]` | `<unknown>` |

##### `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb`)

|  Change | Delta |             % |   Samples | Callee                                                                      | Location                                                                                                       |
| ------: | ----: | ------------: | --------: | --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
|  -23.3% |   -51 | 90.1% → 76.7% | 219 → 168 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#delimiter_pattern` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb` |
| removed |   -12 |   4.9% → 0.0% |    12 → 0 | `String#gsub! [c function]`                                                 | `<unknown>`                                                                                                    |
|     new |    +8 |   0.0% → 3.7% |     0 → 8 | `Array#join [c function]`                                                   | `<unknown>`                                                                                                    |
| +300.0% |    +3 |   0.4% → 1.8% |     1 → 4 | `Integer#to_s [c function]`                                                 | `<unknown>`                                                                                                    |
|  +27.3% |    +3 |   4.5% → 6.4% |   11 → 14 | `String#split [c function]`                                                 | `<unknown>`                                                                                                    |

##### `Nokogiri::XML::Node#attribute_nodes [c function]` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                             | Location                                                                                |
| -----: | ----: | ------------: | ------: | ---------------------------------- | --------------------------------------------------------------------------------------- |
| -40.5% |   -17 | 73.7% → 64.1% | 42 → 25 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |

##### `Kernel#dup [c function]` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                               | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
| -30.0% |    -3 | 27.8% → 35.0% |  10 → 7 | `Kernel#initialize_dup [c function]` | `<unknown>` |

##### `Kernel#catch [c function]` (`<unknown>`)

| Change | Delta |             % |   Samples | Callee                          | Location                                                                     |
| -----: | ----: | ------------: | --------: | ------------------------------- | ---------------------------------------------------------------------------- |
| -10.9% |   -15 | 98.6% → 96.1% | 137 → 122 | `block in translate_key`        | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`                             |
| -13.5% |   -10 | 53.2% → 50.4% |   74 → 64 | `block (2 levels) in translate` | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`           |
| +50.0% |    +1 |   1.4% → 2.4% |     2 → 3 | `block in call`                 | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb` |
| -50.0% |    -1 |   1.4% → 0.8% |     2 → 1 | `block in resolve_entry`        | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`           |

##### `Nokogiri::XML::DocumentFragment.native_new [c function]` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                             | Location                                                                                |
| -----: | ----: | ------------: | ------: | ---------------------------------- | --------------------------------------------------------------------------------------- |
| -40.6% |   -13 | 94.1% → 86.4% | 32 → 19 | `Nokogiri::XML::Document#decorate` | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |

##### `Enumerable#inject [c function]` (`<unknown>`)

| Change | Delta |             % | Samples | Callee       | Location    |
| -----: | ----: | ------------: | ------: | ------------ | ----------- |
| -50.0% |    -5 | 50.0% → 35.7% |  10 → 5 | `Array#each` | `<unknown>` |

##### `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`)

| Change | Delta |             % |       Samples | Callee                   | Location                                                          |
| -----: | ----: | ------------: | ------------: | ------------------------ | ----------------------------------------------------------------- |
|  -1.8% |   -24 | 99.9% → 99.8% | 1,339 → 1,315 | `ActionView::Base#_run`  | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb` |
|    new |    +1 |   0.0% → 0.1% |         0 → 1 | `Class#new [c function]` | `<unknown>`                                                       |

##### `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`)

| Change | Delta |      % |       Samples | Callee                                    | Location                                                                         |
| -----: | ----: | -----: | ------------: | ----------------------------------------- | -------------------------------------------------------------------------------- |
|  -1.7% |   -23 | 100.0% | 1,340 → 1,317 | `ActiveSupport::Notifications.instrument` | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb` |

##### `ActionView::Template#render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`)

| Change | Delta |      % |       Samples | Callee                                            | Location                                                              |
| -----: | ----: | -----: | ------------: | ------------------------------------------------- | --------------------------------------------------------------------- |
|  -1.7% |   -23 | 100.0% | 1,340 → 1,317 | `ActionView::Template#instrument_render_template` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb` |

##### `Loofah::Scrubber#traverse_conditionally_bottom_up` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`)

| Change | Delta |             % |   Samples | Callee                                      | Location                                                                                |
| -----: | ----: | ------------: | --------: | ------------------------------------------- | --------------------------------------------------------------------------------------- |
| -39.1% |   -25 | 20.6% → 13.6% |   64 → 39 | `Nokogiri::XML::Node#children [c function]` | `<unknown>`                                                                             |
| +16.1% |    +9 | 18.1% → 22.6% |   56 → 65 | `Nokogiri::XML::NodeSet#each`               | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb` |
|  -2.8% |    -6 | 69.7% → 73.2% | 216 → 210 | `Rails::HTML::PermitScrubber#scrub`         | `/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`         |

##### `Loofah::Scrubber#traverse` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`)

| Change | Delta |      % |   Samples | Callee                                              | Location                                                      |
| -----: | ----: | -----: | --------: | --------------------------------------------------- | ------------------------------------------------------------- |
|  -7.4% |   -23 | 100.0% | 310 → 287 | `Loofah::Scrubber#traverse_conditionally_bottom_up` | `/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb` |

##### `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

|  Change | Delta |             % |   Samples | Callee                                                    | Location                                                                             |
| ------: | ----: | ------------: | --------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------ |
|  -14.1% |   -42 | 23.1% → 20.1% | 298 → 256 | `ActionView::Helpers::NumberHelper#number_with_delimiter` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`   |
|   +4.4% |   +37 | 65.3% → 69.1% | 843 → 880 | `ActionView::Helpers::SanitizeHelper#sanitize`            | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb` |
|  -39.1% |   -18 |   3.6% → 2.2% |   46 → 28 | `ActionView::Helpers::UrlHelper#link_to`                  | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb`      |
|  -65.2% |   -15 |   1.8% → 0.6% |    23 → 8 | `ActionView::OutputBuffer#<<`                             | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`                 |
| +112.5% |    +9 |   0.6% → 1.3% |    8 → 17 | `Array#each`                                              | `<unknown>`                                                                          |

##### `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` (`<unknown>`)

| Change | Delta |     % |       Samples | Callee       | Location    |
| -----: | ----: | ----: | ------------: | ------------ | ----------- |
|  -1.2% |   -15 | 99.8% | 1,291 → 1,276 | `Array#each` | `<unknown>` |

##### `#<Class:0xffff86726ec0>#_app_views_layouts_application_html_erb___2491431836859781413_3952` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                    | Location                                                                                |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------- | --------------------------------------------------------------------------------------- |
|  -70.0% |    -7 |  21.7% → 8.6% |  10 → 3 | `ActionView::Helpers::AssetTagHelper#stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb`   |
|   -6.7% |    -2 | 65.2% → 80.0% | 30 → 28 | `ActionView::Helpers::CsrfHelper#csrf_meta_tags`          | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/csrf_helper.rb`        |
|  -40.0% |    -2 |  10.9% → 8.6% |   5 → 3 | `ActionView::OutputBuffer#<<`                             | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`                    |
| removed |    -1 |   2.2% → 0.0% |   1 → 0 | `ActionView::Helpers::CaptureHelper#content_for`          | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/capture_helper.rb`   |
|     new |    +1 |   0.0% → 2.9% |   0 → 1 | `block (2 levels) in render_with_layout`                  | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb` |

##### `Array#each` (`<unknown>`)

|  Change | Delta |             % |       Samples | Callee                                                                   | Location                                                                                |
| ------: | ----: | ------------: | ------------: | ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
|  -49.3% |   -70 |   9.8% → 5.0% |      142 → 72 | `block (2 levels) in decorate`                                           | `/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb` |
|   -1.3% |   -17 | 89.2% → 88.5% | 1,290 → 1,273 | `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` | `<unknown>`                                                                             |
|  +81.3% |   +13 |   1.1% → 2.0% |       16 → 29 | `block in evaluate`                                                      | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/visitors.rb`       |
|  -15.4% |   -12 |   5.4% → 4.6% |       78 → 66 | `block in translate`                                                     | `/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`                      |
| +220.0% |   +11 |   0.3% → 1.1% |        5 → 16 | `block in invoke_before`                                                 | `/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`            |

##### `ActionView::ViewPaths#formats=` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                               | Location                                                                      |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ----------------------------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `ActionView::LookupContext#formats=` | `/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/lookup_context.rb` |

##### `Rails::Railtie.config` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                      | Location                                                         |
| ------: | ----: | ------------: | ------: | --------------------------- | ---------------------------------------------------------------- |
|  -80.0% |    -4 | 71.4% → 20.0% |   5 → 1 | `Rails::Application#config` | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/application.rb` |
| +100.0% |    +1 | 14.3% → 40.0% |   1 → 2 | `Rails::Engine#config`      | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb`      |
|     new |    +1 |  0.0% → 20.0% |   0 → 1 | `Rails::Railtie#config`     | `/usr/local/bundle/gems/railties-8.1.4/lib/rails/railtie.rb`     |

##### `ActionView::ViewPaths#template_exists?` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                                         | Location                                                                    |
| -----: | ----: | -----: | ------: | ---------------------------------------------- | --------------------------------------------------------------------------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `ActionView::LookupContext::ViewPaths#exists?` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/lookup_context.rb` |

##### `<compiled>` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee             | Location                                   |
| ------: | ----: | -----------: | ------: | ------------------ | ------------------------------------------ |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `Bundler::Dsl#gem` | `/usr/local/lib/ruby/3.4.0/bundler/dsl.rb` |

##### `ActionController::Base::HelperMethods#protect_against_forgery?` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                                                                | Location                                                                                            |
| -----: | ----: | -----: | ------: | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `ActionController::RequestForgeryProtection#protect_against_forgery?` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/request_forgery_protection.rb` |

##### `Array#map` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                         | Location                                                                              |
| -----: | ----: | ------------: | ------: | ------------------------------ | ------------------------------------------------------------------------------------- |
| -25.0% |    -1 | 66.7% → 60.0% |   4 → 3 | `block in stylesheet_link_tag` | `/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/asset_tag_helper.rb` |

##### `ActiveSupport::NumberHelper::NumberConverter#namespace` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                                   | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ActiveSupport::NumberHelper::NumberConverter.namespace` | `<unknown>` |

##### `ActionController::Metal#content_type=` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                                   | Location                                                                       |
| -----: | ----: | -----: | ------: | ---------------------------------------- | ------------------------------------------------------------------------------ |
| -33.3% |    -1 | 100.0% |   3 → 2 | `ActionDispatch::Response#content_type=` | `/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/response.rb` |

##### `ActionController::Base#_renderers` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                              | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ActionController::Base._renderers` | `<unknown>` |

##### `ActionController::Base.default_static_extension` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `AbstractController::Base.config` | `<unknown>` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in samples collected in their leaf frame.

Common call stack: `Array#each` ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`) ← `Rack::ETag#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb`) ← `Rack::ConditionalGet#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/conditional_get.rb`) ← `Rack::Head#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/head.rb`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/content_security_policy.rb`) ← `Rack::Session::Abstract::Persisted#context` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb`) ← `Rack::Session::Abstract::Persisted#call` ← `ActionDispatch::Cookies#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb`) ← `block in call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `ActionDispatch::Callbacks#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb`) ← `ActionDispatch::DebugExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb`) ← `ActionDispatch::ShowExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb`) ← `Rails::Rack::Logger#call_app` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb`) ← `Rails::Rack::Logger#call` ← `Rails::Rack::SilenceRequest#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb`) ← `ActionDispatch::RemoteIp#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb`) ← `ActionDispatch::RequestId#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb`) ← `Rack::MethodOverride#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb`) ← `Rack::Runtime#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb`) ← `ActionDispatch::Executor#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb`) ← `ActionDispatch::Static#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb`) ← `Rack::Sendfile#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb`) ← `ActionDispatch::SSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb`) ← `ActionDispatch::AssumeSSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb`) ← `Rails::Engine#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb`) ← `<main>` (`./profile.rb`)

|  Change | Delta |           % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
|     new |   +19 | 0.0% → 1.1% |  0 → 19 | `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb`) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` ← `ActiveSupport::NumberHelper::NumberConverter#execute` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`) ← `ActiveSupport::NumberHelper::NumberConverter.convert` ← `ActiveSupport::NumberHelper#number_to_delimited` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper.rb`) ← `Kernel#public_send [c function]` ← `block in delegate_number_helper_method` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`) ← `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` ← `ActionView::Helpers::NumberHelper#number_with_delimiter` ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  +28.6% |   +18 | 4.0% → 4.9% | 63 → 81 | `Nokogiri::Gumbo.fragment [c function]` ← `Nokogiri::HTML5::DocumentFragment#initialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb`) ← `Nokogiri::XML::DocumentFragment.new` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`) ← `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah.html5_fragment` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah.rb`) ← `Rails::HTML::Concern::Parser::HTML5#parse_fragment` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  +60.0% |   +18 | 1.9% → 2.9% | 30 → 48 | `Nokogiri::HTML4::Document.new [c function]` ← `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah.html5_fragment` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah.rb`) ← `Rails::HTML::Concern::Parser::HTML5#parse_fragment` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  +26.4% |   +14 | 3.3% → 4.0% | 53 → 67 | `Nokogiri::XML::Node#html_standard_serialize [c function]` ← `Nokogiri::HTML5::Node#write_to` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`) ← `Nokogiri::XML::Node#serialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`) ← `Nokogiri::XML::Node#to_format` ← `Nokogiri::XML::Node#to_html` ← `block in to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `(unknown) [c function]` ← `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Integer#upto [c function]` ← `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Enumerable#map [c function]` ← `Nokogiri::XML::NodeSet#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Nokogiri::XML::DocumentFragment#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`) ← `Rails::HTML::Sanitizer#properly_encode` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128`                                                                                                                                                 |
|  +47.8% |   +11 | 1.5% → 2.0% | 23 → 34 | `block in _app_views_statuses_index_html_erb___4544376073180091116_3128`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| +183.3% |   +11 | 0.4% → 1.0% |  6 → 17 | `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| +200.0% |   +10 | 0.3% → 0.9% |  5 → 15 | `Kernel#lambda [c function]` ← `Nokogiri::HTML5::Node#write_to` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`) ← `Nokogiri::XML::Node#serialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`) ← `Nokogiri::XML::Node#to_format` ← `Nokogiri::XML::Node#to_html` ← `block in to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `(unknown) [c function]` ← `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Integer#upto [c function]` ← `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Enumerable#map [c function]` ← `Nokogiri::XML::NodeSet#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Nokogiri::XML::DocumentFragment#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`) ← `Rails::HTML::Sanitizer#properly_encode` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128`                                                                                                                                                                               |
| +900.0% |    +9 | 0.1% → 0.6% |  1 → 10 | `Class#new [c function]` ← `ActiveSupport::NumberHelper::NumberConverter.convert` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`) ← `ActiveSupport::NumberHelper#number_to_delimited` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper.rb`) ← `Kernel#public_send [c function]` ← `block in delegate_number_helper_method` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`) ← `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` ← `ActionView::Helpers::NumberHelper#number_with_delimiter` ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| +266.7% |    +8 | 0.2% → 0.7% |  3 → 11 | `Rails::HTML::PermitScrubber#skip_node?` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`) ← `Rails::HTML::PermitScrubber#scrub` ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`) ← `block in traverse_conditionally_bottom_up` ← `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Integer#upto [c function]` ← `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`) ← `Loofah::Scrubber#traverse` ← `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `block in scrub!` ← `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Integer#upto [c function]` ← `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah::ScrubBehavior::Node#scrub!` ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` |
|     new |    +8 | 0.0% → 0.5% |   0 → 8 | `Array#join [c function]` ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb`) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` ← `ActiveSupport::NumberHelper::NumberConverter#execute` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`) ← `ActiveSupport::NumberHelper::NumberConverter.convert` ← `ActiveSupport::NumberHelper#number_to_delimited` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper.rb`) ← `Kernel#public_send [c function]` ← `block in delegate_number_helper_method` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`) ← `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` ← `ActionView::Helpers::NumberHelper#number_with_delimiter` ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|     new |    +8 | 0.0% → 0.5% |   0 → 8 | `Loofah::ScrubBehavior.resolve_scrubber` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah::ScrubBehavior::Node#scrub!` ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| +350.0% |    +7 | 0.1% → 0.5% |   2 → 9 | `Nokogiri::XML::Node#internal_subset [c function]` ← `Nokogiri::Gumbo.fragment [c function]` ← `Nokogiri::HTML5::DocumentFragment#initialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb`) ← `Nokogiri::XML::DocumentFragment.new` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`) ← `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah.html5_fragment` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah.rb`) ← `Rails::HTML::Concern::Parser::HTML5#parse_fragment` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| +350.0% |    +7 | 0.1% → 0.5% |   2 → 9 | `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|  +38.9% |    +7 | 1.1% → 1.5% | 18 → 25 | `Nokogiri::HTML5::Node#write_to` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/node.rb`) ← `Nokogiri::XML::Node#serialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`) ← `Nokogiri::XML::Node#to_format` ← `Nokogiri::XML::Node#to_html` ← `block in to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `(unknown) [c function]` ← `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Integer#upto [c function]` ← `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Enumerable#map [c function]` ← `Nokogiri::XML::NodeSet#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Nokogiri::XML::DocumentFragment#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`) ← `Rails::HTML::Sanitizer#properly_encode` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128`                                                                                                                                                                                                              |
|  +60.0% |    +6 | 0.6% → 1.0% | 10 → 16 | `Nokogiri::HTML5::DocumentFragment#initialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb`) ← `Nokogiri::XML::DocumentFragment.new` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`) ← `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah.html5_fragment` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah.rb`) ← `Rails::HTML::Concern::Parser::HTML5#parse_fragment` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| +600.0% |    +6 | 0.1% → 0.4% |   1 → 7 | `block in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Hash#each [c function]` ← `Nokogiri::XML::Document#decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Nokogiri::XML::Node#internal_subset [c function]` ← `Nokogiri::Gumbo.fragment [c function]` ← `Nokogiri::HTML5::DocumentFragment#initialize` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/html5/document_fragment.rb`) ← `Nokogiri::XML::DocumentFragment.new` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`) ← `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah.html5_fragment` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah.rb`) ← `Rails::HTML::Concern::Parser::HTML5#parse_fragment` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128`                                                                                                                                                                                                                                                                                                                                                                                                                            |
| +300.0% |    +6 | 0.1% → 0.5% |   2 → 8 | `block in scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Integer#upto [c function]` ← `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah::ScrubBehavior::Node#scrub!` ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| +100.0% |    +6 | 0.4% → 0.7% |  6 → 12 | `Loofah::Scrubber#traverse_conditionally_bottom_up` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`) ← `Loofah::Scrubber#traverse` ← `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `block in scrub!` ← `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Integer#upto [c function]` ← `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah::ScrubBehavior::Node#scrub!` ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| +300.0% |    +6 | 0.1% → 0.5% |   2 → 8 | `block in force_correct_attribute_escaping!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/html5/scrub.rb`) ← `Array#each` ← `Rails::HTML::PermitScrubber#scrub_attribute` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`) ← `block in scrub_attributes` ← `Array#each` ← `Rails::HTML::PermitScrubber#scrub_attributes` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`) ← `Rails::HTML::PermitScrubber#scrub` ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`) ← `Loofah::Scrubber#traverse` ← `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `block in scrub!` ← `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Integer#upto [c function]` ← `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah::ScrubBehavior::Node#scrub!` ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128`                                                                                                                   |
|     new |    +6 | 0.0% → 0.4% |   0 → 6 | `Nokogiri::XML::Node#xml?` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node.rb`) ← `Rails::HTML::Sanitizer#properly_encode` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`) ← `block in _app_views_statuses_index_html_erb___4544376073180091116_3128`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |

### Improvements

Call stacks with the largest decrease in samples collected in their leaf frame.

Common call stack: `block in _app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Array#each` ← `#<Class:0xffff86726ec0>#_app_views_statuses_index_html_erb___4544376073180091116_3128` ← `Kernel#public_send [c function]` ← `ActionView::Base#_run` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `block in render` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::Template#instrument_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/template.rb`) ← `ActionView::Template#render` ← `block (2 levels) in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `block in render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `block in render_with_layout` ← `block in instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActiveSupport::Notifications::Instrumenter#instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications/instrumenter.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionView::TemplateRenderer#render_with_layout` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/template_renderer.rb`) ← `ActionView::TemplateRenderer#render_template` ← `ActionView::TemplateRenderer#render` ← `ActionView::Renderer#render_template_to_object` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/renderer/renderer.rb`) ← `ActionView::Renderer#render_to_object` ← `block in _render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionView::Base#in_rendering_context` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/base.rb`) ← `ActionView::Rendering#_render_template` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Streaming#_render_template` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/streaming.rb`) ← `ActionView::Rendering#render_to_body` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Rendering#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `ActionController::Renderers#render_to_body` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/renderers.rb`) ← `AbstractController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/rendering.rb`) ← `ActionController::Rendering#render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block (2 levels) in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Benchmark.realtime` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/benchmark.rb`) ← `block in render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::Instrumentation#cleanup_view_runtime` ← `ActionController::Instrumentation#render` ← `ActionController::ImplicitRender#default_render` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/implicit_render.rb`) ← `ActionController::BasicImplicitRender#send_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/basic_implicit_render.rb`) ← `AbstractController::Base#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionController::Rendering#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rendering.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `AbstractController::Callbacks#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/callbacks.rb`) ← `ActionController::Rescue#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/rescue.rb`) ← `block in process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActiveSupport::Notifications.instrument` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/notifications.rb`) ← `ActionController::Instrumentation#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/instrumentation.rb`) ← `ActionController::ParamsWrapper#process_action` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal/params_wrapper.rb`) ← `AbstractController::Base#process` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/abstract_controller/base.rb`) ← `ActionView::Rendering#process` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/rendering.rb`) ← `ActionController::Metal#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_controller/metal.rb`) ← `ActionController::Metal.dispatch` ← `ActionDispatch::Routing::RouteSet::Dispatcher#dispatch` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `ActionDispatch::Routing::RouteSet::Dispatcher#serve` ← `block in serve` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `block in recognize` ← `Array#each` ← `ActionDispatch::Journey::Router#recognize` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/journey/router.rb`) ← `ActionDispatch::Journey::Router#serve` ← `ActionDispatch::Routing::RouteSet#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/routing/route_set.rb`) ← `Rack::TempfileReaper#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/tempfile_reaper.rb`) ← `Rack::ETag#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/etag.rb`) ← `Rack::ConditionalGet#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/conditional_get.rb`) ← `Rack::Head#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/head.rb`) ← `ActionDispatch::ContentSecurityPolicy::Middleware#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/http/content_security_policy.rb`) ← `Rack::Session::Abstract::Persisted#context` (`/usr/local/bundle/gems/rack-session-2.1.2/lib/rack/session/abstract/id.rb`) ← `Rack::Session::Abstract::Persisted#call` ← `ActionDispatch::Cookies#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/cookies.rb`) ← `block in call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb`) ← `ActiveSupport::Callbacks#run_callbacks` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/callbacks.rb`) ← `ActionDispatch::Callbacks#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/callbacks.rb`) ← `ActionDispatch::DebugExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/debug_exceptions.rb`) ← `ActionDispatch::ShowExceptions#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/show_exceptions.rb`) ← `Rails::Rack::Logger#call_app` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/logger.rb`) ← `Rails::Rack::Logger#call` ← `Rails::Rack::SilenceRequest#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/rack/silence_request.rb`) ← `ActionDispatch::RemoteIp#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/remote_ip.rb`) ← `ActionDispatch::RequestId#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/request_id.rb`) ← `Rack::MethodOverride#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/method_override.rb`) ← `Rack::Runtime#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/runtime.rb`) ← `ActionDispatch::Executor#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/executor.rb`) ← `ActionDispatch::Static#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/static.rb`) ← `Rack::Sendfile#call` (`/usr/local/bundle/gems/rack-3.2.9/lib/rack/sendfile.rb`) ← `ActionDispatch::SSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/ssl.rb`) ← `ActionDispatch::AssumeSSL#call` (`/usr/local/bundle/gems/actionpack-8.1.4/lib/action_dispatch/middleware/assume_ssl.rb`) ← `Rails::Engine#call` (`/usr/local/bundle/gems/railties-8.1.4/lib/rails/engine.rb`) ← `<main>` (`./profile.rb`)

|  Change | Delta |           % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ------: | ----: | ----------: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  -69.2% |   -18 | 1.6% → 0.5% |  26 → 8 | `Module#extend_object [c function]` ← `Kernel#extend [c function]` ← `block (2 levels) in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Array#each` ← `block in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Hash#each [c function]` ← `Nokogiri::XML::Document#decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Nokogiri::XML::Node#attribute_nodes [c function]` ← `Rails::HTML::PermitScrubber#scrub_attributes` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/scrubbers.rb`) ← `Rails::HTML::PermitScrubber#scrub` ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`) ← `Loofah::Scrubber#traverse` ← `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `block in scrub!` ← `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Integer#upto [c function]` ← `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah::ScrubBehavior::Node#scrub!` ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  -62.1% |   -18 | 1.8% → 0.7% | 29 → 11 | `Module#extend_object [c function]` ← `Kernel#extend [c function]` ← `block (2 levels) in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Array#each` ← `block in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Hash#each [c function]` ← `Nokogiri::XML::Document#decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Nokogiri::XML::Node#children [c function]` ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`) ← `Loofah::Scrubber#traverse` ← `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `block in scrub!` ← `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Integer#upto [c function]` ← `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah::ScrubBehavior::Node#scrub!` ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  -66.7% |   -14 | 1.3% → 0.4% |  21 → 7 | `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`) ← `ActiveSupport::NumberHelper::NumberConverter#format_options` ← `ActiveSupport::NumberHelper::NumberConverter#options` ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#delimiter_pattern` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb`) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` ← `ActiveSupport::NumberHelper::NumberConverter#execute` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`) ← `ActiveSupport::NumberHelper::NumberConverter.convert` ← `ActiveSupport::NumberHelper#number_to_delimited` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper.rb`) ← `Kernel#public_send [c function]` ← `block in delegate_number_helper_method` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`) ← `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` ← `ActionView::Helpers::NumberHelper#number_with_delimiter`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  -82.4% |   -14 | 1.1% → 0.2% |  17 → 3 | `Hash#except [c function]` ← `I18n::Utils.except` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/utils.rb`) ← `I18n::Backend::Base#translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/base.rb`) ← `block (2 levels) in translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`) ← `Kernel#catch [c function]` ← `block in translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`) ← `Array#each` ← `I18n::Backend::Fallbacks#translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`) ← `block in translate_key` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`) ← `Kernel#catch [c function]` ← `I18n::Base#translate_key` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`) ← `I18n::Base#translate` ← `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`) ← `ActiveSupport::NumberHelper::NumberConverter#format_options` ← `ActiveSupport::NumberHelper::NumberConverter#options` ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#delimiter_pattern` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb`) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` ← `ActiveSupport::NumberHelper::NumberConverter#execute` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`) ← `ActiveSupport::NumberHelper::NumberConverter.convert` ← `ActiveSupport::NumberHelper#number_to_delimited` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper.rb`) ← `Kernel#public_send [c function]` ← `block in delegate_number_helper_method` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`) ← `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` ← `ActionView::Helpers::NumberHelper#number_with_delimiter` |
|  -66.7% |   -14 | 1.3% → 0.4% |  21 → 7 | `Hash#merge [c function]` ← `I18n::Backend::Fallbacks#translate` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n/backend/fallbacks.rb`) ← `block in translate_key` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`) ← `Kernel#catch [c function]` ← `I18n::Base#translate_key` (`/usr/local/bundle/gems/i18n-1.15.2/lib/i18n.rb`) ← `I18n::Base#translate` ← `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`) ← `ActiveSupport::NumberHelper::NumberConverter#format_options` ← `ActiveSupport::NumberHelper::NumberConverter#options` ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#delimiter_pattern` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb`) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` ← `ActiveSupport::NumberHelper::NumberConverter#execute` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`) ← `ActiveSupport::NumberHelper::NumberConverter.convert` ← `ActiveSupport::NumberHelper#number_to_delimited` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper.rb`) ← `Kernel#public_send [c function]` ← `block in delegate_number_helper_method` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`) ← `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` ← `ActionView::Helpers::NumberHelper#number_with_delimiter`                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  -76.5% |   -13 | 1.1% → 0.2% |  17 → 4 | `Module#extend_object [c function]` ← `Kernel#extend [c function]` ← `block (2 levels) in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Array#each` ← `block in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Hash#each [c function]` ← `Nokogiri::XML::Document#decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Nokogiri::XML::DocumentFragment.native_new [c function]` ← `Nokogiri::XML::DocumentFragment.new` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`) ← `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah.html5_fragment` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah.rb`) ← `Rails::HTML::Concern::Parser::HTML5#parse_fragment` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| removed |   -12 | 0.8% → 0.0% |  12 → 0 | `String#gsub! [c function]` ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_to_delimited_converter.rb`) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` ← `ActiveSupport::NumberHelper::NumberConverter#execute` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb`) ← `ActiveSupport::NumberHelper::NumberConverter.convert` ← `ActiveSupport::NumberHelper#number_to_delimited` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper.rb`) ← `Kernel#public_send [c function]` ← `block in delegate_number_helper_method` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/number_helper.rb`) ← `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` ← `ActionView::Helpers::NumberHelper#number_with_delimiter`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  -92.3% |   -12 | 0.8% → 0.1% |  13 → 1 | `Hash#transform_keys [c function]` ← `Hash#symbolize_keys` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/core_ext/hash/keys.rb`) ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`) ← `ActionView::Helpers::NumberHelper#number_with_delimiter`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  -71.4% |   -10 | 0.9% → 0.2% |  14 → 4 | `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah::ScrubBehavior::Node#scrub!` ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  -66.7% |   -10 | 0.9% → 0.3% |  15 → 5 | `ActionView::OutputBuffer#<<` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/buffers.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  -62.5% |   -10 | 1.0% → 0.4% |  16 → 6 | `Nokogiri::XML::DocumentFragment.new` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`) ← `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah.html5_fragment` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah.rb`) ← `Rails::HTML::Concern::Parser::HTML5#parse_fragment` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  -66.7% |   -10 | 0.9% → 0.3% |  15 → 5 | `Nokogiri::XML::NodeSet#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Nokogiri::XML::DocumentFragment#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`) ← `Rails::HTML::Sanitizer#properly_encode` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|  -81.8% |    -9 | 0.7% → 0.1% |  11 → 2 | `Module#extend_object [c function]` ← `Kernel#extend [c function]` ← `block (2 levels) in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Array#each` ← `block in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Hash#each [c function]` ← `Nokogiri::XML::Document#decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Nokogiri::XML::Node#children [c function]` ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`) ← `block in traverse_conditionally_bottom_up` ← `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Integer#upto [c function]` ← `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Loofah::Scrubber#traverse_conditionally_bottom_up` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/scrubber.rb`) ← `Loofah::Scrubber#traverse` ← `Loofah::ScrubBehavior::Node#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `block in scrub!` ← `block in each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Integer#upto [c function]` ← `Nokogiri::XML::NodeSet#each` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Loofah::ScrubBehavior::NodeSet#scrub!` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah::ScrubBehavior::Node#scrub!` ← `Rails::HTML::Concern::Scrubber::SafeList#scrub` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`)                                                                                                                                                            |
|  -50.0% |    -8 | 1.0% → 0.5% |  16 → 8 | `Nokogiri::XML::Document#decorators` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Loofah::DocumentDecorator#initialize` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Nokogiri::HTML4::Document.new [c function]` ← `Loofah::HtmlFragmentBehavior::ClassMethods#parse` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah/concerns.rb`) ← `Loofah.html5_fragment` (`/usr/local/bundle/gems/loofah-2.25.3/lib/loofah.rb`) ← `Rails::HTML::Concern::Parser::HTML5#parse_fragment` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  -77.8% |    -7 | 0.6% → 0.1% |   9 → 2 | `Kernel#dup [c function]` ← `ActiveSupport::NumberHelper::NumberConverter#i18n_format_options` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`) ← `ActiveSupport::NumberHelper::NumberConverter#format_options` ← `ActiveSupport::NumberHelper::NumberConverter#options` ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#delimiter_pattern` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb`) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` ← `ActiveSupport::NumberHelper::NumberConverter#execute` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`) ← `ActiveSupport::NumberHelper::NumberConverter.convert` ← `ActiveSupport::NumberHelper#number_to_delimited` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper.rb`) ← `Kernel#public_send [c function]` ← `block in delegate_number_helper_method` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`) ← `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` ← `ActionView::Helpers::NumberHelper#number_with_delimiter`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  -33.3% |    -7 | 1.3% → 0.8% | 21 → 14 | `Module#extend_object [c function]` ← `Kernel#extend [c function]` ← `block (2 levels) in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Array#each` ← `block in decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Hash#each [c function]` ← `Nokogiri::XML::Document#decorate` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document.rb`) ← `Nokogiri::XML::Node#children [c function]` ← `Nokogiri::XML::DocumentFragment#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`) ← `Rails::HTML::Sanitizer#properly_encode` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  -77.8% |    -7 | 0.6% → 0.1% |   9 → 2 | `Kernel#dup [c function]` ← `ActiveSupport::NumberHelper::NumberConverter#default_format_options` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`) ← `ActiveSupport::NumberHelper::NumberConverter#format_options` ← `ActiveSupport::NumberHelper::NumberConverter#options` ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#delimiter_pattern` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_to_delimited_converter.rb`) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` ← `ActiveSupport::NumberHelper::NumberConverter#execute` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper/number_converter.rb`) ← `ActiveSupport::NumberHelper::NumberConverter.convert` ← `ActiveSupport::NumberHelper#number_to_delimited` (`/usr/local/bundle/gems/activesupport-8.1.4/lib/active_support/number_helper.rb`) ← `Kernel#public_send [c function]` ← `block in delegate_number_helper_method` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/number_helper.rb`) ← `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` ← `ActionView::Helpers::NumberHelper#number_with_delimiter`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| removed |    -7 | 0.4% → 0.0% |   7 → 0 | `Hash#merge! [c function]` ← `ActiveSupport::NumberHelper::NumberConverter#format_options` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb`) ← `ActiveSupport::NumberHelper::NumberConverter#options` ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#delimiter_pattern` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_to_delimited_converter.rb`) ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#parts` ← `ActiveSupport::NumberHelper::NumberToDelimitedConverter#convert` ← `ActiveSupport::NumberHelper::NumberConverter#execute` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper/number_converter.rb`) ← `ActiveSupport::NumberHelper::NumberConverter.convert` ← `ActiveSupport::NumberHelper#number_to_delimited` (`/usr/local/bundle/gems/activesupport-8.1.3.1/lib/active_support/number_helper.rb`) ← `Kernel#public_send [c function]` ← `block in delegate_number_helper_method` (`/usr/local/bundle/gems/actionview-8.1.3.1/lib/action_view/helpers/number_helper.rb`) ← `ActionView::Helpers::NumberHelper#wrap_with_output_safety_handling` ← `ActionView::Helpers::NumberHelper#delegate_number_helper_method` ← `ActionView::Helpers::NumberHelper#number_with_delimiter`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  -85.7% |    -6 | 0.4% → 0.1% |   7 → 1 | `ActionView::Helpers::TagHelper::TagBuilder#content_tag_string` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/tag_helper.rb`) ← `ActionView::Helpers::TagHelper#content_tag` ← `ActionView::Helpers::UrlHelper#link_to` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/url_helper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|  -66.7% |    -6 | 0.6% → 0.2% |   9 → 3 | `Array#join [c function]` ← `Nokogiri::XML::NodeSet#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/node_set.rb`) ← `Nokogiri::XML::DocumentFragment#to_html` (`/usr/local/bundle/gems/nokogiri-1.19.7-aarch64-linux-gnu/lib/nokogiri/xml/document_fragment.rb`) ← `Rails::HTML::Sanitizer#properly_encode` (`/usr/local/bundle/gems/rails-html-sanitizer-1.7.2/lib/rails/html/sanitizer.rb`) ← `Rails::HTML::Concern::Serializer::UTF8Encode#serialize` ← `Rails::HTML::Concern::ComposedSanitize#sanitize` ← `ActionView::Helpers::SanitizeHelper#sanitize` (`/usr/local/bundle/gems/actionview-8.1.4/lib/action_view/helpers/sanitize_helper.rb`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
