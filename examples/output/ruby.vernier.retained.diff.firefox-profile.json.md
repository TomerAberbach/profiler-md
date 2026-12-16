# Retained heap profile diff

Retained 28.9 MiB (-25.161 KiB, -0.1%).

| Category         | Change |       Delta |     % |     Size |
| ---------------- | -----: | ----------: | ----: | -------: |
| Native           |  -0.1% | -20.645 KiB | 88.3% | 25.5 MiB |
| Third-party      |  -0.1% |  -4.476 KiB | 10.8% | 3.13 MiB |
| Standard library |    ~0% |       -40 B |  0.8% |  225 KiB |
| Ours             |   0.0% |         0 B |  0.1% | 21.9 KiB |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
└── … 28.9 MiB (100.0%) #replace_require at rubylib:3.4.11:bundled_gems.rb:73
    ├── … 28.8 MiB (99.8%, self 46.5%) Kernel.require
    │   ├── 3.69 MiB → 3.7 MiB (12.8%) <top (required)> at gem:prism-2.3.0-aarch64-linux-gnu:lib/prism.rb
    │   │   └── 3.68 MiB (12.7% → 12.8%, self 11.3% → 11.4%, self 27.7% globally) Kernel#require_relative
    │   │       └── 384 KiB (1.3%) <top (required)> at gem:prism-2.3.0-aarch64-linux-gnu:lib/prism/node.rb
    │   │           └── 384 KiB (1.3%, self 0.7%) <module:Prism> at 15
    │   │               └── 179 KiB (0.6%) 153 more callees, led by (<0.1%) <class:Node> at 30
    │   ├── … 1.48 MiB (5.1%) BasicObject#instance_exec
    │   │   ├── … 1.07 MiB (3.7%) JSON::Ext::Parser.parse
    │   │   └── 420 KiB → 419 KiB (1.4%) 71 more callees, led by (0.6%) block in <class:Railtie> at gem:activesupport-8.1.4:lib/active_support/railtie.rb:111
    │   ├── 1.47 MiB (5.1%) <top (required)> at gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri.rb
    │   │   └── 1.47 MiB (5.1%, self 4.0%) Kernel#require_relative
    │   │       └── 326 KiB → 318 KiB (1.1%) 67 more callees, led by (0.3%) <top (required)> at gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html4/element_description_defaults.rb
    │   ├── 748 KiB (2.5%) <top (required)> at gem:tzinfo-2.0.6:lib/tzinfo.rb
    │   │   └── 745 KiB (2.5%, self 2.2%) Kernel#require_relative
    │   ├── 575 KiB (1.9%) <top (required)> at gem:uri-1.1.3:lib/uri.rb
    │   │   └── 574 KiB (1.9%, self 1.4%) Kernel#require_relative
    │   │       └── 104 KiB (0.4%) <top (required)> at gem:uri-1.1.3:lib/uri/common.rb
    │   ├── 505 KiB (1.7%) <top (required)> at rubylib:3.4.11:psych.rb
    │   │   └── 500 KiB (1.7%, self 1.4%) Kernel#require_relative
    │   ├── 393 KiB (1.3%) <top (required)> at gem:rack-3.2.9:lib/rack/request.rb
    │   │   └── 375 KiB (1.3%, self 1.0%) Kernel#require_relative
    │   ├── 373 KiB (1.3%) <top (required)> at gem:zeitwerk-2.8.3:lib/zeitwerk.rb
    │   │   └── 372 KiB (1.3%) <module:Zeitwerk> at 3
    │   │       └── 372 KiB (1.3%, self 1.1%) Kernel#require_relative
    │   ├── 368 KiB (1.2%) <top (required)> at gem:loofah-2.25.3:lib/loofah.rb
    │   │   └── 365 KiB (1.2%, self 0.8%) Kernel#require_relative
    │   ├── 314 KiB (1.1%) <top (required)> at rubylib:3.4.11:openssl.rb
    │   │   └── 314 KiB (1.1%, self 0.8%) Kernel#require_relative
    │   ├── … 278 KiB (0.9%, self 2.5% → 2.6% globally) Module#class_eval
    │   │   └── 67.4 KiB → 67.3 KiB (0.2%) block in <module:RequestForgeryProtection> at gem:actionpack-8.1.4:lib/action_controller/metal/request_forgery_protection.rb:71
    │   ├── 262 KiB (0.9%) <top (required)> at gem:crass-1.0.10:lib/crass.rb
    │   │   └── 262 KiB (0.9%, self 0.8%) Kernel#require_relative
    │   ├── 191 KiB (0.6%) <top (required)> at gem:rack-test-2.3.0:lib/rack/test.rb
    │   │   └── 174 KiB (0.6%) Kernel#require_relative
    │   ├── … 54.2 KiB (0.2%) <module:Verbose> at rubylib:3.4.11:fileutils.rb:2632
    │   ├── … 15.6 KiB → 7.58 KiB (0.1% → <0.1%) Module#mattr_reader at gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:55
    │   └── 4.42 MiB (15.3%) 652 more callees, led by (0.5%) <top (required)> at gem:actionview-8.1.4:lib/action_view/helpers/tag_helper.rb
    └── … 51.1 KiB → 59.1 KiB (0.2%) Kernel#require at <internal:/usr/local/lib/ruby/3.4.0/rubygems/core_ext/kernel_require.rb>:36
        └── 51 KiB → 59.1 KiB (0.2%) Kernel#require
```

## Hottest functions

### Self size

#### Regressions

Functions with the largest increase in bytes retained within the function body, excluding callees. Categories account for at least 1.0% of self size on the base or the current side.

|  Change |      Delta |            % |                Size | Function                                              | Location                                                                          |
| ------: | ---------: | -----------: | ------------------: | ----------------------------------------------------- | --------------------------------------------------------------------------------- |
|  +48.6% | +8.039 KiB |         0.1% | 16.5 KiB → 24.6 KiB | `Kernel#require`                                      | `<unknown>`                                                                       |
|  +13.6% | +7.289 KiB |         0.2% | 53.6 KiB → 60.9 KiB | `Module#attr_accessor`                                | `<unknown>`                                                                       |
|   +0.1% | +4.414 KiB |        27.7% |            7.99 MiB | `Kernel#require_relative`                             | `<unknown>`                                                                       |
|     new | +1.421 KiB | 0.0% → <0.1% |      0 B → 1.42 KiB | `<class:DependencyTracker>`                           | `gem:actionview-8.1.4:lib/action_view/dependency_tracker/ruby_tracker.rb:4`       |
|   +3.8% | +1.359 KiB |         0.1% | 35.9 KiB → 37.2 KiB | `Kernel#singleton_class`                              | `<unknown>`                                                                       |
|   +0.3% |     +904 B |         1.1% |   314 KiB → 315 KiB | `Class#new`                                           | `<unknown>`                                                                       |
|   +0.7% |     +768 B |         0.4% |   106 KiB → 107 KiB | `Module#define_method`                                | `<unknown>`                                                                       |
|  +21.5% |     +736 B |        <0.1% | 3.34 KiB → 4.05 KiB | `<module:ActionController>`                           | `gem:actionpack-8.1.4:lib/action_controller/structured_event_subscriber.rb:3`     |
|  +23.0% |     +712 B |        <0.1% | 3.02 KiB → 3.72 KiB | `<module:ActionView>`                                 | `gem:actionview-8.1.4:lib/action_view/structured_event_subscriber.rb:5`           |
|     new |     +680 B | 0.0% → <0.1% |         0 B → 680 B | `<class:RubyTracker>`                                 | `gem:actionview-8.1.4:lib/action_view/dependency_tracker/ruby_tracker.rb:5`       |
|  +27.0% |     +480 B |        <0.1% |  1.73 KiB → 2.2 KiB | `<class:LazyRouteSet>`                                | `gem:railties-8.1.4:lib/rails/engine/lazy_route_set.rb:11`                        |
|   +4.5% |     +320 B |        <0.1% | 6.95 KiB → 7.27 KiB | `Module#silence_redefinition_of_method`               | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/redefine_method.rb:7` |
|     new |     +296 B | 0.0% → <0.1% |         0 B → 296 B | `<module:MountedHelpers>`                             | `gem:railties-8.1.4:lib/rails/engine/lazy_route_set.rb:45`                        |
|   +0.4% |     +264 B |         0.2% | 61.7 KiB → 61.9 KiB | `Module#attr_reader`                                  | `<unknown>`                                                                       |
|  +21.8% |     +256 B |        <0.1% |  1.15 KiB → 1.4 KiB | `<class:Engine>`                                      | `gem:railties-8.1.4:lib/rails/engine/lazy_route_set.rb:10`                        |
|   +2.0% |     +240 B |        <0.1% | 11.6 KiB → 11.8 KiB | `ActiveSupport::LazyLoadHooks#on_load`                | `gem:activesupport-8.1.4:lib/active_support/lazy_load_hooks.rb:60`                |
|   +5.1% |     +240 B |        <0.1% |  4.57 KiB → 4.8 KiB | `ActiveSupport::ClassAttribute.redefine_method`       | `gem:activesupport-8.1.4:lib/active_support/class_attribute.rb:26`                |
| +125.0% |     +200 B |        <0.1% |       160 B → 360 B | `ActiveSupport::StructuredEventSubscriber.debug_only` | `gem:activesupport-8.1.4:lib/active_support/structured_event_subscriber.rb:50`    |
|     new |     +200 B | 0.0% → <0.1% |         0 B → 200 B | `ActionView.render_tracker=`                          | `gem:actionview-8.1.4:lib/action_view.rb:97`                                      |
|   +5.1% |     +160 B |        <0.1% | 3.09 KiB → 3.24 KiB | `ActiveSupport::ClassAttribute.redefine`              | `gem:activesupport-8.1.4:lib/active_support/class_attribute.rb:6`                 |

##### Native

| Change |      Delta |            % |                Size | Function                    | Location    |
| -----: | ---------: | -----------: | ------------------: | --------------------------- | ----------- |
| +48.6% | +8.039 KiB |         0.1% | 16.5 KiB → 24.6 KiB | `Kernel#require`            | `<unknown>` |
| +13.6% | +7.289 KiB |         0.2% | 53.6 KiB → 60.9 KiB | `Module#attr_accessor`      | `<unknown>` |
|  +0.1% | +4.414 KiB |        27.7% |            7.99 MiB | `Kernel#require_relative`   | `<unknown>` |
|  +3.8% | +1.359 KiB |         0.1% | 35.9 KiB → 37.2 KiB | `Kernel#singleton_class`    | `<unknown>` |
|  +0.3% |     +904 B |         1.1% |   314 KiB → 315 KiB | `Class#new`                 | `<unknown>` |
|  +0.7% |     +768 B |         0.4% |   106 KiB → 107 KiB | `Module#define_method`      | `<unknown>` |
|  +0.4% |     +264 B |         0.2% | 61.7 KiB → 61.9 KiB | `Module#attr_reader`        | `<unknown>` |
|  +0.5% |     +128 B |         0.1% | 23.5 KiB → 23.6 KiB | `Module#alias_method`       | `<unknown>` |
|  +3.7% |      +40 B |        <0.1% | 1.05 KiB → 1.09 KiB | `BasicObject#instance_exec` | `<unknown>` |
|    new |      +40 B | 0.0% → <0.1% |          0 B → 40 B | `Array#collect`             | `<unknown>` |
|    new |      +40 B | 0.0% → <0.1% |          0 B → 40 B | `Hash#include?`             | `<unknown>` |

##### Third-party

|  Change |      Delta |            % |                Size | Function                                              | Location                                                                          |
| ------: | ---------: | -----------: | ------------------: | ----------------------------------------------------- | --------------------------------------------------------------------------------- |
|     new | +1.421 KiB | 0.0% → <0.1% |      0 B → 1.42 KiB | `<class:DependencyTracker>`                           | `gem:actionview-8.1.4:lib/action_view/dependency_tracker/ruby_tracker.rb:4`       |
|  +21.5% |     +736 B |        <0.1% | 3.34 KiB → 4.05 KiB | `<module:ActionController>`                           | `gem:actionpack-8.1.4:lib/action_controller/structured_event_subscriber.rb:3`     |
|  +23.0% |     +712 B |        <0.1% | 3.02 KiB → 3.72 KiB | `<module:ActionView>`                                 | `gem:actionview-8.1.4:lib/action_view/structured_event_subscriber.rb:5`           |
|     new |     +680 B | 0.0% → <0.1% |         0 B → 680 B | `<class:RubyTracker>`                                 | `gem:actionview-8.1.4:lib/action_view/dependency_tracker/ruby_tracker.rb:5`       |
|  +27.0% |     +480 B |        <0.1% |  1.73 KiB → 2.2 KiB | `<class:LazyRouteSet>`                                | `gem:railties-8.1.4:lib/rails/engine/lazy_route_set.rb:11`                        |
|   +4.5% |     +320 B |        <0.1% | 6.95 KiB → 7.27 KiB | `Module#silence_redefinition_of_method`               | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/redefine_method.rb:7` |
|     new |     +296 B | 0.0% → <0.1% |         0 B → 296 B | `<module:MountedHelpers>`                             | `gem:railties-8.1.4:lib/rails/engine/lazy_route_set.rb:45`                        |
|  +21.8% |     +256 B |        <0.1% |  1.15 KiB → 1.4 KiB | `<class:Engine>`                                      | `gem:railties-8.1.4:lib/rails/engine/lazy_route_set.rb:10`                        |
|   +2.0% |     +240 B |        <0.1% | 11.6 KiB → 11.8 KiB | `ActiveSupport::LazyLoadHooks#on_load`                | `gem:activesupport-8.1.4:lib/active_support/lazy_load_hooks.rb:60`                |
|   +5.1% |     +240 B |        <0.1% |  4.57 KiB → 4.8 KiB | `ActiveSupport::ClassAttribute.redefine_method`       | `gem:activesupport-8.1.4:lib/active_support/class_attribute.rb:26`                |
| +125.0% |     +200 B |        <0.1% |       160 B → 360 B | `ActiveSupport::StructuredEventSubscriber.debug_only` | `gem:activesupport-8.1.4:lib/active_support/structured_event_subscriber.rb:50`    |
|     new |     +200 B | 0.0% → <0.1% |         0 B → 200 B | `ActionView.render_tracker=`                          | `gem:actionview-8.1.4:lib/action_view.rb:97`                                      |
|   +5.1% |     +160 B |        <0.1% | 3.09 KiB → 3.24 KiB | `ActiveSupport::ClassAttribute.redefine`              | `gem:activesupport-8.1.4:lib/active_support/class_attribute.rb:6`                 |
|   +3.4% |     +128 B |        <0.1% | 3.66 KiB → 3.78 KiB | `<module:ActiveSupport>`                              | `gem:activesupport-8.1.4:lib/active_support/core_ext/string/output_safety.rb:18`  |
|     new |     +128 B | 0.0% → <0.1% |         0 B → 128 B | `block in <class:Railtie>`                            | `gem:actionview-8.1.4:lib/action_view/railtie.rb:105`                             |
|     new |     +120 B | 0.0% → <0.1% |         0 B → 120 B | `block (2 levels) in <class:Railtie>`                 | `gem:actionview-8.1.4:lib/action_view/railtie.rb:94`                              |
|  +29.7% |      +88 B |        <0.1% |       296 B → 384 B | `<module:ActionView>`                                 | `gem:actionview-8.1.4:lib/action_view.rb:32`                                      |
|   +3.2% |      +80 B |        <0.1% | 2.44 KiB → 2.52 KiB | `ActiveSupport::LazyLoadHooks.extended`               | `gem:activesupport-8.1.4:lib/active_support/lazy_load_hooks.rb:44`                |
|   +8.7% |      +80 B |        <0.1% |     920 B → 1,000 B | `#redefine`                                           | `gem:activesupport-8.1.4:lib/active_support/class_attribute.rb:17`                |
|   +1.2% |      +80 B |        <0.1% | 6.27 KiB → 6.35 KiB | `Rails::Initializable::Initializer#initialize`        | `gem:railties-8.1.4:lib/rails/initializable.rb:14`                                |

#### Improvements

Functions with the largest decrease in bytes retained within the function body, excluding callees. Categories account for at least 1.0% of self size on the base or the current side.

|  Change |       Delta |            % |                Size | Function                                         | Location                                                                                      |
| ------: | ----------: | -----------: | ------------------: | ------------------------------------------------ | --------------------------------------------------------------------------------------------- |
|   -0.2% | -31.204 KiB |        46.5% |            13.4 MiB | `Kernel.require`                                 | `<unknown>`                                                                                   |
|  -65.4% |  -8.117 KiB |        <0.1% |  12.4 KiB → 4.3 KiB | `Module#class_variable_set`                      | `<unknown>`                                                                                   |
| removed |   -4.46 KiB | <0.1% → 0.0% |      4.46 KiB → 0 B | `<module:Live>`                                  | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:91`                               |
|   -0.3% |  -2.312 KiB |         2.6% |   766 KiB → 764 KiB | `Module#module_eval`                             | `<unknown>`                                                                                   |
| removed |   -1.21 KiB | <0.1% → 0.0% |      1.21 KiB → 0 B | `<class:Buffer>`                                 | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:193`                              |
| removed |      -832 B | <0.1% → 0.0% |         832 B → 0 B | `<module:ActionController>`                      | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:9`                                |
|   -0.5% |      -800 B |         0.5% |   151 KiB → 150 KiB | `Module#extend_object`                           | `<unknown>`                                                                                   |
|   -5.2% |      -480 B |        <0.1% |    9 KiB → 8.53 KiB | `Module#include`                                 | `<unknown>`                                                                                   |
| removed |      -352 B | <0.1% → 0.0% |         352 B → 0 B | `<class:SSE>`                                    | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:153`                              |
|   -1.3% |      -336 B |         0.1% | 24.6 KiB → 24.3 KiB | `Module#mattr_reader`                            | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:55`        |
|  -19.4% |      -256 B |        <0.1% | 1.29 KiB → 1.04 KiB | `<module:NumberHelper>`                          | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_to_delimited_converter.rb:6` |
|   -9.8% |      -232 B |        <0.1% |  2.3 KiB → 2.08 KiB | `<class:StructuredEventSubscriber>`              | `gem:actionview-8.1.4:lib/action_view/structured_event_subscriber.rb:6`                       |
|   -2.0% |      -200 B |        <0.1% | 9.93 KiB → 9.73 KiB | `Module#module_function`                         | `<unknown>`                                                                                   |
|  -44.6% |      -200 B |        <0.1% |       448 B → 248 B | `ActionView::Template::Handlers.extended`        | `gem:actionview-8.1.4:lib/action_view/template/handlers.rb:12`                                |
|   -2.1% |      -192 B |        <0.1% | 8.85 KiB → 8.66 KiB | `ActiveSupport::Concern#included`                | `gem:activesupport-8.1.4:lib/active_support/concern.rb:158`                                   |
|   -2.3% |      -176 B |        <0.1% |  7.6 KiB → 7.43 KiB | `Module#mattr_writer`                            | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:121`       |
| removed |      -176 B | <0.1% → 0.0% |         176 B → 0 B | `<class:Response>`                               | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:291`                              |
|   -0.2% |      -160 B |         0.3% |   91.2 KiB → 91 KiB | `Module#append_features`                         | `<unknown>`                                                                                   |
|   -4.3% |      -160 B |        <0.1% | 3.63 KiB → 3.48 KiB | `Rails::Railtie::Configuration#after_initialize` | `gem:railties-8.1.4:lib/rails/railtie/configuration.rb:70`                                    |
|  -22.0% |      -160 B |        <0.1% |       728 B → 568 B | `<class:StructuredEventSubscriber>`              | `gem:activesupport-8.1.4:lib/active_support/structured_event_subscriber.rb:31`                |

##### Native

|  Change |       Delta |            % |                Size | Function                             | Location    |
| ------: | ----------: | -----------: | ------------------: | ------------------------------------ | ----------- |
|   -0.2% | -31.204 KiB |        46.5% |            13.4 MiB | `Kernel.require`                     | `<unknown>` |
|  -65.4% |  -8.117 KiB |        <0.1% |  12.4 KiB → 4.3 KiB | `Module#class_variable_set`          | `<unknown>` |
|   -0.3% |  -2.312 KiB |         2.6% |   766 KiB → 764 KiB | `Module#module_eval`                 | `<unknown>` |
|   -0.5% |      -800 B |         0.5% |   151 KiB → 150 KiB | `Module#extend_object`               | `<unknown>` |
|   -5.2% |      -480 B |        <0.1% |    9 KiB → 8.53 KiB | `Module#include`                     | `<unknown>` |
|   -2.0% |      -200 B |        <0.1% | 9.93 KiB → 9.73 KiB | `Module#module_function`             | `<unknown>` |
|   -0.2% |      -160 B |         0.3% |   91.2 KiB → 91 KiB | `Module#append_features`             | `<unknown>` |
|   -2.7% |      -152 B |        <0.1% | 5.42 KiB → 5.27 KiB | `#<Class:0x0000ffff9050a830>.lambda` | `<unknown>` |
|   -0.3% |      -120 B |         0.1% |   42.1 KiB → 42 KiB | `Module#autoload`                    | `<unknown>` |
|   -1.2% |       -88 B |        <0.1% | 6.99 KiB → 6.91 KiB | `Module#attr_writer`                 | `<unknown>` |
|   -9.1% |       -80 B |        <0.1% |       880 B → 800 B | `Array#to_h`                         | `<unknown>` |
|  -40.0% |       -80 B |        <0.1% |       200 B → 120 B | `File.dirname`                       | `<unknown>` |
|   -5.7% |       -40 B |        <0.1% |       704 B → 664 B | `Array#each`                         | `<unknown>` |
|     ~0% |       -40 B |  2.5% → 2.6% |             754 KiB | `Module#class_eval`                  | `<unknown>` |
| removed |       -40 B | <0.1% → 0.0% |          40 B → 0 B | `Integer#==`                         | `<unknown>` |
|   -1.3% |       -20 B |        <0.1% |  1.5 KiB → 1.48 KiB | `File.expand_path`                   | `<unknown>` |

##### Third-party

|  Change |     Delta |            % |                Size | Function                                                  | Location                                                                                      |
| ------: | --------: | -----------: | ------------------: | --------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| removed | -4.46 KiB | <0.1% → 0.0% |      4.46 KiB → 0 B | `<module:Live>`                                           | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:91`                               |
| removed | -1.21 KiB | <0.1% → 0.0% |      1.21 KiB → 0 B | `<class:Buffer>`                                          | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:193`                              |
| removed |    -832 B | <0.1% → 0.0% |         832 B → 0 B | `<module:ActionController>`                               | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:9`                                |
| removed |    -352 B | <0.1% → 0.0% |         352 B → 0 B | `<class:SSE>`                                             | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:153`                              |
|   -1.3% |    -336 B |         0.1% | 24.6 KiB → 24.3 KiB | `Module#mattr_reader`                                     | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:55`        |
|  -19.4% |    -256 B |        <0.1% | 1.29 KiB → 1.04 KiB | `<module:NumberHelper>`                                   | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_to_delimited_converter.rb:6` |
|   -9.8% |    -232 B |        <0.1% |  2.3 KiB → 2.08 KiB | `<class:StructuredEventSubscriber>`                       | `gem:actionview-8.1.4:lib/action_view/structured_event_subscriber.rb:6`                       |
|  -44.6% |    -200 B |        <0.1% |       448 B → 248 B | `ActionView::Template::Handlers.extended`                 | `gem:actionview-8.1.4:lib/action_view/template/handlers.rb:12`                                |
|   -2.1% |    -192 B |        <0.1% | 8.85 KiB → 8.66 KiB | `ActiveSupport::Concern#included`                         | `gem:activesupport-8.1.4:lib/active_support/concern.rb:158`                                   |
|   -2.3% |    -176 B |        <0.1% |  7.6 KiB → 7.43 KiB | `Module#mattr_writer`                                     | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:121`       |
| removed |    -176 B | <0.1% → 0.0% |         176 B → 0 B | `<class:Response>`                                        | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:291`                              |
|   -4.3% |    -160 B |        <0.1% | 3.63 KiB → 3.48 KiB | `Rails::Railtie::Configuration#after_initialize`          | `gem:railties-8.1.4:lib/rails/railtie/configuration.rb:70`                                    |
|  -22.0% |    -160 B |        <0.1% |       728 B → 568 B | `<class:StructuredEventSubscriber>`                       | `gem:activesupport-8.1.4:lib/active_support/structured_event_subscriber.rb:31`                |
|  -15.6% |    -160 B |        <0.1% |       1 KiB → 864 B | `<module:Handlers>`                                       | `gem:actionview-8.1.4:lib/action_view/template/handlers/raw.rb:4`                             |
|   -8.2% |    -160 B |        <0.1% |  1.9 KiB → 1.74 KiB | `<module:Erubi>`                                          | `gem:erubi-1.13.1:lib/erubi.rb:3`                                                             |
| removed |    -128 B | <0.1% → 0.0% |         128 B → 0 B | `block (2 levels) in <class:Railtie>`                     | `gem:actionview-8.1.3.1:lib/action_view/railtie.rb:102`                                       |
| removed |    -128 B | <0.1% → 0.0% |         128 B → 0 B | `block (2 levels) in <class:Railtie>`                     | `gem:actionview-8.1.4:lib/action_view/railtie.rb:81`                                          |
|   -3.8% |    -120 B |        <0.1% | 3.13 KiB → 3.01 KiB | `Module#mattr_accessor`                                   | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:208`       |
|  -32.6% |    -120 B |        <0.1% |       368 B → 248 B | `ActionDispatch::Routing::RouteSet#define_mounted_helper` | `gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:509`                           |
|   -4.1% |    -120 B |        <0.1% | 2.85 KiB → 2.73 KiB | `<module:Handlers>`                                       | `gem:actionview-8.1.4:lib/action_view/template/handlers/erb.rb:8`                             |

#### Lines

Lines with the largest change in contribution to each function's self size.

##### `<class:DependencyTracker>` (`gem:actionview-8.1.4:lib/action_view/dependency_tracker/ruby_tracker.rb:4`)

| Change |      Delta |             % |           Size | Location                                                                    |
| -----: | ---------: | ------------: | -------------: | --------------------------------------------------------------------------- |
|    new | +1.421 KiB | 0.0% → 100.0% | 0 B → 1.42 KiB | `gem:actionview-8.1.4:lib/action_view/dependency_tracker/ruby_tracker.rb:5` |

##### `<module:ActionController>` (`gem:actionpack-8.1.4:lib/action_controller/structured_event_subscriber.rb:3`)

| Change |  Delta |      % |                Size | Location                                                                      |
| -----: | -----: | -----: | ------------------: | ----------------------------------------------------------------------------- |
| +21.5% | +736 B | 100.0% | 3.34 KiB → 4.05 KiB | `gem:actionpack-8.1.4:lib/action_controller/structured_event_subscriber.rb:4` |

##### `<module:ActionView>` (`gem:actionview-8.1.4:lib/action_view/structured_event_subscriber.rb:5`)

| Change |  Delta |      % |                Size | Location                                                                |
| -----: | -----: | -----: | ------------------: | ----------------------------------------------------------------------- |
| +23.0% | +712 B | 100.0% | 3.02 KiB → 3.72 KiB | `gem:actionview-8.1.4:lib/action_view/structured_event_subscriber.rb:6` |

##### `<class:RubyTracker>` (`gem:actionview-8.1.4:lib/action_view/dependency_tracker/ruby_tracker.rb:5`)

| Change |  Delta |            % |        Size | Location                                                                     |
| -----: | -----: | -----------: | ----------: | ---------------------------------------------------------------------------- |
|    new | +280 B | 0.0% → 41.2% | 0 B → 280 B | `gem:actionview-8.1.4:lib/action_view/dependency_tracker/ruby_tracker.rb:8`  |
|    new |  +88 B | 0.0% → 12.9% |  0 B → 88 B | `gem:actionview-8.1.4:lib/action_view/dependency_tracker/ruby_tracker.rb:12` |
|    new |  +48 B |  0.0% → 7.1% |  0 B → 48 B | `gem:actionview-8.1.4:lib/action_view/dependency_tracker/ruby_tracker.rb:16` |
|    new |  +48 B |  0.0% → 7.1% |  0 B → 48 B | `gem:actionview-8.1.4:lib/action_view/dependency_tracker/ruby_tracker.rb:20` |
|    new |  +48 B |  0.0% → 7.1% |  0 B → 48 B | `gem:actionview-8.1.4:lib/action_view/dependency_tracker/ruby_tracker.rb:28` |

##### `<class:LazyRouteSet>` (`gem:railties-8.1.4:lib/rails/engine/lazy_route_set.rb:11`)

|  Change |  Delta |            % |        Size | Location                                                     |
| ------: | -----: | -----------: | ----------: | ------------------------------------------------------------ |
|     new | +384 B | 0.0% → 17.0% | 0 B → 384 B | `gem:railties-8.1.4:lib/rails/engine/lazy_route_set.rb:45`   |
| removed |  -48 B |  2.7% → 0.0% |  48 B → 0 B | `gem:railties-8.1.3.1:lib/rails/engine/lazy_route_set.rb:89` |
|     new |  +48 B |  0.0% → 2.1% |  0 B → 48 B | `gem:railties-8.1.4:lib/rails/engine/lazy_route_set.rb:125`  |
|     new |  +48 B |  0.0% → 2.1% |  0 B → 48 B | `gem:railties-8.1.4:lib/rails/engine/lazy_route_set.rb:136`  |
|     new |  +40 B |  0.0% → 1.8% |  0 B → 40 B | `gem:railties-8.1.4:lib/rails/engine/lazy_route_set.rb:135`  |

##### `Module#silence_redefinition_of_method` (`gem:activesupport-8.1.4:lib/active_support/core_ext/module/redefine_method.rb:7`)

| Change |  Delta |             % |                Size | Location                                                                           |
| -----: | -----: | ------------: | ------------------: | ---------------------------------------------------------------------------------- |
|  +4.9% | +240 B | 68.5% → 68.8% |    4.77 KiB → 5 KiB | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/redefine_method.rb:8`  |
|  +3.6% |  +80 B | 31.5% → 31.2% | 2.19 KiB → 2.27 KiB | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/redefine_method.rb:11` |

##### `<module:MountedHelpers>` (`gem:railties-8.1.4:lib/rails/engine/lazy_route_set.rb:45`)

| Change | Delta |            % |       Size | Location                                                   |
| -----: | ----: | -----------: | ---------: | ---------------------------------------------------------- |
|    new | +88 B | 0.0% → 29.7% | 0 B → 88 B | `gem:railties-8.1.4:lib/rails/engine/lazy_route_set.rb:51` |
|    new | +80 B | 0.0% → 27.0% | 0 B → 80 B | `gem:railties-8.1.4:lib/rails/engine/lazy_route_set.rb:48` |
|    new | +48 B | 0.0% → 16.2% | 0 B → 48 B | `gem:railties-8.1.4:lib/rails/engine/lazy_route_set.rb:64` |
|    new | +40 B | 0.0% → 13.5% | 0 B → 40 B | `gem:railties-8.1.4:lib/rails/engine/lazy_route_set.rb:46` |
|    new | +40 B | 0.0% → 13.5% | 0 B → 40 B | `gem:railties-8.1.4:lib/rails/engine/lazy_route_set.rb:50` |

##### `<class:Engine>` (`gem:railties-8.1.4:lib/rails/engine/lazy_route_set.rb:10`)

| Change |  Delta |      % |               Size | Location                                                   |
| -----: | -----: | -----: | -----------------: | ---------------------------------------------------------- |
| +21.8% | +256 B | 100.0% | 1.15 KiB → 1.4 KiB | `gem:railties-8.1.4:lib/rails/engine/lazy_route_set.rb:11` |

##### `ActiveSupport::LazyLoadHooks#on_load` (`gem:activesupport-8.1.4:lib/active_support/lazy_load_hooks.rb:60`)

| Change |  Delta |             % |                Size | Location                                                           |
| -----: | -----: | ------------: | ------------------: | ------------------------------------------------------------------ |
|  +4.5% | +160 B | 29.7% → 30.4% | 3.44 KiB → 3.59 KiB | `gem:activesupport-8.1.4:lib/active_support/lazy_load_hooks.rb:60` |
|  +2.1% | +160 B | 63.7% → 63.8% | 7.38 KiB → 7.53 KiB | `gem:activesupport-8.1.4:lib/active_support/lazy_load_hooks.rb:65` |
| -10.2% |  -80 B |   6.6% → 5.8% |       784 B → 704 B | `gem:activesupport-8.1.4:lib/active_support/lazy_load_hooks.rb:62` |

##### `ActiveSupport::ClassAttribute.redefine_method` (`gem:activesupport-8.1.4:lib/active_support/class_attribute.rb:26`)

| Change | Delta |     % |               Size | Location                                                           |
| -----: | ----: | ----: | -----------------: | ------------------------------------------------------------------ |
|  +5.1% | +80 B | 33.3% | 1.52 KiB → 1.6 KiB | `gem:activesupport-8.1.4:lib/active_support/class_attribute.rb:27` |
|  +5.1% | +80 B | 33.3% | 1.52 KiB → 1.6 KiB | `gem:activesupport-8.1.4:lib/active_support/class_attribute.rb:28` |
|  +5.1% | +80 B | 33.3% | 1.52 KiB → 1.6 KiB | `gem:activesupport-8.1.4:lib/active_support/class_attribute.rb:29` |

##### `ActiveSupport::StructuredEventSubscriber.debug_only` (`gem:activesupport-8.1.4:lib/active_support/structured_event_subscriber.rb:50`)

|  Change |  Delta |             % |         Size | Location                                                                       |
| ------: | -----: | ------------: | -----------: | ------------------------------------------------------------------------------ |
| +250.0% | +200 B | 50.0% → 77.8% | 80 B → 280 B | `gem:activesupport-8.1.4:lib/active_support/structured_event_subscriber.rb:51` |

##### `ActionView.render_tracker=` (`gem:actionview-8.1.4:lib/action_view.rb:97`)

| Change |  Delta |            % |        Size | Location                                      |
| -----: | -----: | -----------: | ----------: | --------------------------------------------- |
|    new | +120 B | 0.0% → 60.0% | 0 B → 120 B | `gem:actionview-8.1.4:lib/action_view.rb:103` |
|    new |  +80 B | 0.0% → 40.0% |  0 B → 80 B | `gem:actionview-8.1.4:lib/action_view.rb:101` |

##### `ActiveSupport::ClassAttribute.redefine` (`gem:activesupport-8.1.4:lib/active_support/class_attribute.rb:6`)

| Change | Delta |     % |                Size | Location                                                           |
| -----: | ----: | ----: | ------------------: | ------------------------------------------------------------------ |
|  +5.1% | +80 B | 49.4% |  1.52 KiB → 1.6 KiB | `gem:activesupport-8.1.4:lib/active_support/class_attribute.rb:7`  |
|  +5.0% | +80 B | 50.6% | 1.56 KiB → 1.64 KiB | `gem:activesupport-8.1.4:lib/active_support/class_attribute.rb:15` |

##### `<module:ActiveSupport>` (`gem:activesupport-8.1.4:lib/active_support/core_ext/string/output_safety.rb:18`)

| Change |  Delta |      % |                Size | Location                                                                         |
| -----: | -----: | -----: | ------------------: | -------------------------------------------------------------------------------- |
|  +3.4% | +128 B | 100.0% | 3.66 KiB → 3.78 KiB | `gem:activesupport-8.1.4:lib/active_support/core_ext/string/output_safety.rb:19` |

##### `block in <class:Railtie>` (`gem:actionview-8.1.4:lib/action_view/railtie.rb:105`)

| Change |  Delta |             % |        Size | Location                                              |
| -----: | -----: | ------------: | ----------: | ----------------------------------------------------- |
|    new | +128 B | 0.0% → 100.0% | 0 B → 128 B | `gem:actionview-8.1.4:lib/action_view/railtie.rb:106` |

##### `block (2 levels) in <class:Railtie>` (`gem:actionview-8.1.4:lib/action_view/railtie.rb:94`)

| Change |  Delta |             % |        Size | Location                                             |
| -----: | -----: | ------------: | ----------: | ---------------------------------------------------- |
|    new | +120 B | 0.0% → 100.0% | 0 B → 120 B | `gem:actionview-8.1.4:lib/action_view/railtie.rb:94` |

##### `<module:ActionView>` (`gem:actionview-8.1.4:lib/action_view.rb:32`)

|  Change | Delta |             % |        Size | Location                                       |
| ------: | ----: | ------------: | ----------: | ---------------------------------------------- |
|     new | +48 B |  0.0% → 12.5% |  0 B → 48 B | `gem:actionview-8.1.4:lib/action_view.rb:110`  |
| removed | -40 B |  13.5% → 0.0% |  40 B → 0 B | `gem:actionview-8.1.3.1:lib/action_view.rb:94` |
| +100.0% | +40 B | 13.5% → 20.8% | 40 B → 80 B | `gem:actionview-8.1.4:lib/action_view.rb:95`   |
|     new | +40 B |  0.0% → 10.4% |  0 B → 40 B | `gem:actionview-8.1.4:lib/action_view.rb:108`  |

##### `ActiveSupport::LazyLoadHooks.extended` (`gem:activesupport-8.1.4:lib/active_support/lazy_load_hooks.rb:44`)

| Change | Delta |             % |               Size | Location                                                           |
| -----: | ----: | ------------: | -----------------: | ------------------------------------------------------------------ |
|  +3.0% | +40 B | 53.5% → 53.4% | 1.3 KiB → 1.34 KiB | `gem:activesupport-8.1.4:lib/active_support/lazy_load_hooks.rb:46` |
|  +5.6% | +40 B | 28.8% → 29.5% |      720 B → 760 B | `gem:activesupport-8.1.4:lib/active_support/lazy_load_hooks.rb:47` |

##### `#redefine` (`gem:activesupport-8.1.4:lib/active_support/class_attribute.rb:17`)

| Change | Delta |             % |          Size | Location                                                           |
| -----: | ----: | ------------: | ------------: | ------------------------------------------------------------------ |
|  +9.1% | +80 B | 95.7% → 96.0% | 880 B → 960 B | `gem:activesupport-8.1.4:lib/active_support/class_attribute.rb:18` |

##### `Rails::Initializable::Initializer#initialize` (`gem:railties-8.1.4:lib/rails/initializable.rb:14`)

| Change | Delta |      % |                Size | Location                                           |
| -----: | ----: | -----: | ------------------: | -------------------------------------------------- |
|  +1.2% | +80 B | 100.0% | 6.27 KiB → 6.35 KiB | `gem:railties-8.1.4:lib/rails/initializable.rb:16` |

##### `<module:Live>` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:91`)

|  Change |      Delta |            % |           Size | Location                                                         |
| ------: | ---------: | -----------: | -------------: | ---------------------------------------------------------------- |
| removed | -1.406 KiB | 31.5% → 0.0% | 1.41 KiB → 0 B | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:193` |
| removed |     -928 B | 20.3% → 0.0% |    928 B → 0 B | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:153` |
| removed |     -736 B | 16.1% → 0.0% |    736 B → 0 B | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:291` |
| removed |     -504 B | 11.0% → 0.0% |    504 B → 0 B | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:190` |
| removed |     -416 B |  9.1% → 0.0% |    416 B → 0 B | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:100` |

##### `<class:Buffer>` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:193`)

|  Change |  Delta |            % |        Size | Location                                                         |
| ------: | -----: | -----------: | ----------: | ---------------------------------------------------------------- |
| removed | -600 B | 48.4% → 0.0% | 600 B → 0 B | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:196` |
| removed |  -80 B |  6.5% → 0.0% |  80 B → 0 B | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:194` |
| removed |  -48 B |  3.9% → 0.0% |  48 B → 0 B | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:208` |
| removed |  -48 B |  3.9% → 0.0% |  48 B → 0 B | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:216` |
| removed |  -48 B |  3.9% → 0.0% |  48 B → 0 B | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:236` |

##### `<module:ActionController>` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:9`)

|  Change |  Delta |             % |        Size | Location                                                        |
| ------: | -----: | ------------: | ----------: | --------------------------------------------------------------- |
| removed | -832 B | 100.0% → 0.0% | 832 B → 0 B | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:91` |

##### `<class:SSE>` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:153`)

|  Change | Delta |            % |       Size | Location                                                         |
| ------: | ----: | -----------: | ---------: | ---------------------------------------------------------------- |
| removed | -88 B | 25.0% → 0.0% | 88 B → 0 B | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:156` |
| removed | -80 B | 22.7% → 0.0% | 80 B → 0 B | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:154` |
| removed | -48 B | 13.6% → 0.0% | 48 B → 0 B | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:161` |
| removed | -48 B | 13.6% → 0.0% | 48 B → 0 B | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:165` |
| removed | -48 B | 13.6% → 0.0% | 48 B → 0 B | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:175` |

##### `Module#mattr_reader` (`gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:55`)

|  Change |  Delta |           % |                Size | Location                                                                                 |
| ------: | -----: | ----------: | ------------------: | ---------------------------------------------------------------------------------------- |
| removed | -176 B | 0.7% → 0.0% |         176 B → 0 B | `gem:activesupport-8.1.3.1:lib/active_support/core_ext/module/attribute_accessors.rb:94` |
|   -4.2% |  -40 B | 3.8% → 3.7% |       960 B → 920 B | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:56`   |
|   -4.0% |  -40 B | 4.0% → 3.9% |     1,000 B → 960 B | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:69`   |
|   -2.3% |  -40 B |        6.8% | 1.68 KiB → 1.64 KiB | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:70`   |
|   -4.2% |  -40 B | 3.8% → 3.7% |       960 B → 920 B | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:73`   |

##### `<module:NumberHelper>` (`gem:activesupport-8.1.4:lib/active_support/number_helper/number_to_delimited_converter.rb:6`)

| Change |  Delta |      % |                Size | Location                                                                                      |
| -----: | -----: | -----: | ------------------: | --------------------------------------------------------------------------------------------- |
| -19.4% | -256 B | 100.0% | 1.29 KiB → 1.04 KiB | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_to_delimited_converter.rb:7` |

##### `<class:StructuredEventSubscriber>` (`gem:actionview-8.1.4:lib/action_view/structured_event_subscriber.rb:6`)

| Change |  Delta |            % |         Size | Location                                                                 |
| -----: | -----: | -----------: | -----------: | ------------------------------------------------------------------------ |
| -82.9% | -232 B | 11.9% → 2.3% | 280 B → 48 B | `gem:actionview-8.1.4:lib/action_view/structured_event_subscriber.rb:88` |

##### `ActionView::Template::Handlers.extended` (`gem:actionview-8.1.4:lib/action_view/template/handlers.rb:12`)

|  Change | Delta |             % |          Size | Location                                                         |
| ------: | ----: | ------------: | ------------: | ---------------------------------------------------------------- |
| removed | -80 B |  17.9% → 0.0% |    80 B → 0 B | `gem:actionview-8.1.3.1:lib/action_view/template/handlers.rb:15` |
|  -23.8% | -40 B | 37.5% → 51.6% | 168 B → 128 B | `gem:actionview-8.1.4:lib/action_view/template/handlers.rb:13`   |
|  -33.3% | -40 B | 26.8% → 32.3% |  120 B → 80 B | `gem:actionview-8.1.4:lib/action_view/template/handlers.rb:14`   |
| removed | -40 B |   8.9% → 0.0% |    40 B → 0 B | `gem:actionview-8.1.3.1:lib/action_view/template/handlers.rb:16` |

##### `ActiveSupport::Concern#included` (`gem:activesupport-8.1.4:lib/active_support/concern.rb:158`)

| Change |  Delta |             % |                Size | Location                                                    |
| -----: | -----: | ------------: | ------------------: | ----------------------------------------------------------- |
|  -2.7% | -152 B | 62.5% → 62.1% | 5.53 KiB → 5.38 KiB | `gem:activesupport-8.1.4:lib/active_support/concern.rb:165` |
|  +2.2% |  +40 B | 20.3% → 21.2% |  1.8 KiB → 1.84 KiB | `gem:activesupport-8.1.4:lib/active_support/concern.rb:159` |
|  -2.7% |  -40 B | 16.3% → 16.2% | 1.45 KiB → 1.41 KiB | `gem:activesupport-8.1.4:lib/active_support/concern.rb:160` |
| -50.0% |  -40 B |   0.9% → 0.5% |         80 B → 40 B | `gem:activesupport-8.1.4:lib/active_support/concern.rb:168` |

##### `Module#mattr_writer` (`gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:121`)

|  Change | Delta |             % |                Size | Location                                                                                 |
| ------: | ----: | ------------: | ------------------: | ---------------------------------------------------------------------------------------- |
| removed | -96 B |   1.2% → 0.0% |          96 B → 0 B | `gem:activesupport-8.1.3.1:lib/active_support/core_ext/module/attribute_accessors.rb:94` |
|   -7.0% | -80 B | 14.7% → 14.0% | 1.12 KiB → 1.04 KiB | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:102`  |

##### `<class:Response>` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:291`)

|  Change | Delta |            % |       Size | Location                                                         |
| ------: | ----: | -----------: | ---------: | ---------------------------------------------------------------- |
| removed | -88 B | 50.0% → 0.0% | 88 B → 0 B | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:293` |
| removed | -48 B | 27.3% → 0.0% | 48 B → 0 B | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:300` |
| removed | -40 B | 22.7% → 0.0% | 40 B → 0 B | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:292` |

##### `Rails::Railtie::Configuration#after_initialize` (`gem:railties-8.1.4:lib/rails/railtie/configuration.rb:70`)

| Change |  Delta |      % |                Size | Location                                                   |
| -----: | -----: | -----: | ------------------: | ---------------------------------------------------------- |
|  -4.3% | -160 B | 100.0% | 3.63 KiB → 3.48 KiB | `gem:railties-8.1.4:lib/rails/railtie/configuration.rb:71` |

##### `<class:StructuredEventSubscriber>` (`gem:activesupport-8.1.4:lib/active_support/structured_event_subscriber.rb:31`)

| Change |  Delta |             % |         Size | Location                                                                       |
| -----: | -----: | ------------: | -----------: | ------------------------------------------------------------------------------ |
| -66.7% | -160 B | 33.0% → 14.1% | 240 B → 80 B | `gem:activesupport-8.1.4:lib/active_support/structured_event_subscriber.rb:32` |

##### `<module:Handlers>` (`gem:actionview-8.1.4:lib/action_view/template/handlers/raw.rb:4`)

| Change |  Delta |      % |          Size | Location                                                          |
| -----: | -----: | -----: | ------------: | ----------------------------------------------------------------- |
| -15.6% | -160 B | 100.0% | 1 KiB → 864 B | `gem:actionview-8.1.4:lib/action_view/template/handlers/raw.rb:5` |

##### `<module:Erubi>` (`gem:erubi-1.13.1:lib/erubi.rb:3`)

|  Change |  Delta |             % |               Size | Location                           |
| ------: | -----: | ------------: | -----------------: | ---------------------------------- |
|   -7.8% | -120 B | 79.0% → 79.4% | 1.5 KiB → 1.38 KiB | `gem:erubi-1.13.1:lib/erubi.rb:51` |
|  +50.0% |  +40 B |   4.1% → 6.7% |       80 B → 120 B | `gem:erubi-1.13.1:lib/erubi.rb:17` |
| removed |  -40 B |   2.1% → 0.0% |         40 B → 0 B | `gem:erubi-1.13.1:lib/erubi.rb:21` |
|  -50.0% |  -40 B |   4.1% → 2.2% |        80 B → 40 B | `gem:erubi-1.13.1:lib/erubi.rb:22` |

##### `block (2 levels) in <class:Railtie>` (`gem:actionview-8.1.3.1:lib/action_view/railtie.rb:102`)

|  Change | Delta |            % |       Size | Location                                                |
| ------: | ----: | -----------: | ---------: | ------------------------------------------------------- |
| removed | -80 B | 62.5% → 0.0% | 80 B → 0 B | `gem:actionview-8.1.3.1:lib/action_view/railtie.rb:104` |
| removed | -48 B | 37.5% → 0.0% | 48 B → 0 B | `gem:actionview-8.1.3.1:lib/action_view/railtie.rb:103` |

##### `block (2 levels) in <class:Railtie>` (`gem:actionview-8.1.4:lib/action_view/railtie.rb:81`)

|  Change |  Delta |             % |        Size | Location                                               |
| ------: | -----: | ------------: | ----------: | ------------------------------------------------------ |
| removed | -128 B | 100.0% → 0.0% | 128 B → 0 B | `gem:actionview-8.1.3.1:lib/action_view/railtie.rb:82` |

##### `Module#mattr_accessor` (`gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:208`)

| Change | Delta |             % |                Size | Location                                                                                |
| -----: | ----: | ------------: | ------------------: | --------------------------------------------------------------------------------------- |
|  -4.2% | -40 B | 30.0% → 29.9% |       960 B → 920 B | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:209` |
|  -3.8% | -40 B |         32.5% |  1.02 KiB → 1,000 B | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:210` |
|  -3.3% | -40 B | 37.5% → 37.7% | 1.17 KiB → 1.13 KiB | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:211` |

##### `ActionDispatch::Routing::RouteSet#define_mounted_helper` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:509`)

| Change | Delta |             % |        Size | Location                                                            |
| -----: | ----: | ------------: | ----------: | ------------------------------------------------------------------- |
| -50.0% | -40 B | 21.7% → 16.1% | 80 B → 40 B | `gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:510` |
| -50.0% | -40 B | 21.7% → 16.1% | 80 B → 40 B | `gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:515` |
| -50.0% | -40 B | 21.7% → 16.1% | 80 B → 40 B | `gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:521` |

##### `<module:Handlers>` (`gem:actionview-8.1.4:lib/action_view/template/handlers/erb.rb:8`)

| Change |  Delta |      % |                Size | Location                                                          |
| -----: | -----: | -----: | ------------------: | ----------------------------------------------------------------- |
|  -4.1% | -120 B | 100.0% | 2.85 KiB → 2.73 KiB | `gem:actionview-8.1.4:lib/action_view/template/handlers/erb.rb:9` |

#### Callers

Callers with the largest change in contribution to each function's self size. Inlining can make caller attribution imprecise.

##### `Kernel#require` (`<unknown>`)

| Change |      Delta |      % |                Size | Caller           | Location                                                                      |
| -----: | ---------: | -----: | ------------------: | ---------------- | ----------------------------------------------------------------------------- |
| +48.6% | +8.039 KiB | 100.0% | 16.5 KiB → 24.6 KiB | `Kernel#require` | `<internal:/usr/local/lib/ruby/3.4.0/rubygems/core_ext/kernel_require.rb>:36` |

##### `Module#attr_accessor` (`<unknown>`)

|   Change |      Delta |            % |             Size | Caller                  | Location                                                         |
| -------: | ---------: | -----------: | ---------------: | ----------------------- | ---------------------------------------------------------------- |
| +1491.3% | +8.039 KiB | 1.0% → 14.1% | 552 B → 8.58 KiB | `<class:LookupContext>` | `gem:actionview-8.1.4:lib/action_view/lookup_context.rb:15`      |
|  removed |     -296 B |  0.5% → 0.0% |      296 B → 0 B | `<class:Buffer>`        | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:193` |
|  removed |     -256 B |  0.5% → 0.0% |      256 B → 0 B | `singleton class`       | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:196` |
|  removed |     -216 B |  0.4% → 0.0% |      216 B → 0 B | `<module:ActionView>`   | `gem:actionview-8.1.3.1:lib/action_view.rb:32`                   |

##### `Kernel#require_relative` (`<unknown>`)

| Change |      Delta |             % |                Size | Caller             | Location                                                          |
| -----: | ---------: | ------------: | ------------------: | ------------------ | ----------------------------------------------------------------- |
|  +0.3% | +8.429 KiB | 40.9% → 41.0% | 3.27 MiB → 3.28 MiB | `<top (required)>` | `gem:prism-2.3.0-aarch64-linux-gnu:lib/prism.rb`                  |
| +10.5% | +8.078 KiB |   0.9% → 1.0% | 76.8 KiB → 84.9 KiB | `<top (required)>` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/extension.rb` |
|  +4.4% | +8.039 KiB |   2.2% → 2.3% |   183 KiB → 191 KiB | `<top (required)>` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html4.rb`     |
|  -3.2% | -8.039 KiB |   3.1% → 3.0% |   253 KiB → 245 KiB | `<top (required)>` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/css.rb`       |
| -13.0% | -8.039 KiB |   0.8% → 0.7% | 61.9 KiB → 53.8 KiB | `<top (required)>` | `gem:activesupport-8.1.4:lib/active_support/cache.rb`             |

##### `<class:DependencyTracker>` (`gem:actionview-8.1.4:lib/action_view/dependency_tracker/ruby_tracker.rb:4`)

| Change |      Delta |             % |           Size | Caller                | Location                                                                    |
| -----: | ---------: | ------------: | -------------: | --------------------- | --------------------------------------------------------------------------- |
|    new | +1.421 KiB | 0.0% → 100.0% | 0 B → 1.42 KiB | `<module:ActionView>` | `gem:actionview-8.1.4:lib/action_view/dependency_tracker/ruby_tracker.rb:3` |

##### `Kernel#singleton_class` (`<unknown>`)

| Change |      Delta |             % |                Size | Caller                                   | Location                                                               |
| -----: | ---------: | ------------: | ------------------: | ---------------------------------------- | ---------------------------------------------------------------------- |
|  +6.1% | +1.437 KiB | 65.5% → 67.0% | 23.5 KiB → 24.9 KiB | `ActiveSupport::ClassAttribute.redefine` | `gem:activesupport-8.1.4:lib/active_support/class_attribute.rb:6`      |
| -20.0% |      -80 B |   1.1% → 0.8% |       400 B → 320 B | `<module:Enumerable>`                    | `gem:activesupport-8.1.4:lib/active_support/core_ext/enumerable.rb:18` |

##### `Class#new` (`<unknown>`)

| Change |  Delta |             % |                Size | Caller                                           | Location                                                         |
| -----: | -----: | ------------: | ------------------: | ------------------------------------------------ | ---------------------------------------------------------------- |
|  +0.6% | +640 B | 32.2% → 32.3% |   101 KiB → 102 KiB | `Set#initialize`                                 | `rubylib:3.4.11:set.rb:243`                                      |
|  +0.6% | +160 B |          7.7% | 24.1 KiB → 24.3 KiB | `Rails::Initializable::Collection#initialize`    | `gem:railties-8.1.4:lib/rails/initializable.rb:43`               |
| -50.0% | -160 B |  0.1% → <0.1% |       320 B → 160 B | `ActionView::Template::Handlers.extended`        | `gem:actionview-8.1.4:lib/action_view/template/handlers.rb:12`   |
|    new | +144 B |  0.0% → <0.1% |         0 B → 144 B | `Rails::Application::RoutesReloader#initialize`  | `gem:railties-8.1.4:lib/rails/application/routes_reloader.rb:15` |
|  +1.3% |  +80 B |          1.9% |  5.82 KiB → 5.9 KiB | `Rails::Initializable::ClassMethods#initializer` | `gem:railties-8.1.4:lib/rails/initializable.rb:130`              |

##### `Module#define_method` (`<unknown>`)

| Change |  Delta |             % |                Size | Caller                                          | Location                                                           |
| -----: | -----: | ------------: | ------------------: | ----------------------------------------------- | ------------------------------------------------------------------ |
|  +1.9% | +720 B | 35.4% → 35.8% | 37.5 KiB → 38.2 KiB | `ActiveSupport::ClassAttribute.redefine_method` | `gem:activesupport-8.1.4:lib/active_support/class_attribute.rb:26` |
|    new |  +48 B |  0.0% → <0.1% |          0 B → 48 B | `<module:AttributeMethods>`                     | `gem:activemodel-8.1.4:lib/active_model/attribute_methods.rb:64`   |

##### `<module:ActionController>` (`gem:actionpack-8.1.4:lib/action_controller/structured_event_subscriber.rb:3`)

| Change |  Delta |      % |                Size | Caller             | Location                                                                    |
| -----: | -----: | -----: | ------------------: | ------------------ | --------------------------------------------------------------------------- |
| +21.5% | +736 B | 100.0% | 3.34 KiB → 4.05 KiB | `<top (required)>` | `gem:actionpack-8.1.4:lib/action_controller/structured_event_subscriber.rb` |

##### `<module:ActionView>` (`gem:actionview-8.1.4:lib/action_view/structured_event_subscriber.rb:5`)

| Change |  Delta |      % |                Size | Caller             | Location                                                              |
| -----: | -----: | -----: | ------------------: | ------------------ | --------------------------------------------------------------------- |
| +23.0% | +712 B | 100.0% | 3.02 KiB → 3.72 KiB | `<top (required)>` | `gem:actionview-8.1.4:lib/action_view/structured_event_subscriber.rb` |

##### `<class:RubyTracker>` (`gem:actionview-8.1.4:lib/action_view/dependency_tracker/ruby_tracker.rb:5`)

| Change |  Delta |             % |        Size | Caller                      | Location                                                                    |
| -----: | -----: | ------------: | ----------: | --------------------------- | --------------------------------------------------------------------------- |
|    new | +680 B | 0.0% → 100.0% | 0 B → 680 B | `<class:DependencyTracker>` | `gem:actionview-8.1.4:lib/action_view/dependency_tracker/ruby_tracker.rb:4` |

##### `<class:LazyRouteSet>` (`gem:railties-8.1.4:lib/rails/engine/lazy_route_set.rb:11`)

| Change |  Delta |      % |               Size | Caller           | Location                                                   |
| -----: | -----: | -----: | -----------------: | ---------------- | ---------------------------------------------------------- |
| +27.0% | +480 B | 100.0% | 1.73 KiB → 2.2 KiB | `<class:Engine>` | `gem:railties-8.1.4:lib/rails/engine/lazy_route_set.rb:10` |

##### `Module#silence_redefinition_of_method` (`gem:activesupport-8.1.4:lib/active_support/core_ext/module/redefine_method.rb:7`)

| Change |  Delta |             % |                Size | Caller                                          | Location                                                                      |
| -----: | -----: | ------------: | ------------------: | ----------------------------------------------- | ----------------------------------------------------------------------------- |
|  +6.2% | +240 B | 54.5% → 55.4% | 3.79 KiB → 4.02 KiB | `ActiveSupport::ClassAttribute.redefine_method` | `gem:activesupport-8.1.4:lib/active_support/class_attribute.rb:26`            |
|    new |  +80 B |   0.0% → 1.1% |          0 B → 80 B | `singleton class`                               | `gem:activesupport-8.1.4:lib/active_support/core_ext/time/calculations.rb:17` |

##### `<module:MountedHelpers>` (`gem:railties-8.1.4:lib/rails/engine/lazy_route_set.rb:45`)

| Change |  Delta |             % |        Size | Caller                 | Location                                                   |
| -----: | -----: | ------------: | ----------: | ---------------------- | ---------------------------------------------------------- |
|    new | +296 B | 0.0% → 100.0% | 0 B → 296 B | `<class:LazyRouteSet>` | `gem:railties-8.1.4:lib/rails/engine/lazy_route_set.rb:11` |

##### `Module#attr_reader` (`<unknown>`)

| Change |  Delta |           % |          Size | Caller                   | Location                                                                    |
| -----: | -----: | ----------: | ------------: | ------------------------ | --------------------------------------------------------------------------- |
|    new | +264 B | 0.0% → 0.4% |   0 B → 264 B | `<class:RubyTracker>`    | `gem:actionview-8.1.4:lib/action_view/dependency_tracker/ruby_tracker.rb:5` |
| -25.0% |  -88 B | 0.6% → 0.4% | 352 B → 264 B | `<class:RoutesReloader>` | `gem:railties-8.1.4:lib/rails/application/routes_reloader.rb:6 → 7`         |
|    new |  +88 B | 0.0% → 0.1% |    0 B → 88 B | `<module:ActionView>`    | `gem:actionview-8.1.4:lib/action_view.rb:32`                                |

##### `<class:Engine>` (`gem:railties-8.1.4:lib/rails/engine/lazy_route_set.rb:10`)

| Change |  Delta |      % |               Size | Caller           | Location                                                  |
| -----: | -----: | -----: | -----------------: | ---------------- | --------------------------------------------------------- |
| +21.8% | +256 B | 100.0% | 1.15 KiB → 1.4 KiB | `<module:Rails>` | `gem:railties-8.1.4:lib/rails/engine/lazy_route_set.rb:9` |

##### `ActiveSupport::LazyLoadHooks#on_load` (`gem:activesupport-8.1.4:lib/active_support/lazy_load_hooks.rb:60`)

|  Change |  Delta |             % |                Size | Caller                                           | Location                                                   |
| ------: | -----: | ------------: | ------------------: | ------------------------------------------------ | ---------------------------------------------------------- |
| removed | -360 B |   3.0% → 0.0% |         360 B → 0 B | `block in <class:Railtie>`                       | `gem:actionview-8.1.3.1:lib/action_view/railtie.rb:101`    |
|     new | +360 B |   0.0% → 3.0% |         0 B → 360 B | `block in <class:Railtie>`                       | `gem:actionpack-8.1.4:lib/action_controller/railtie.rb:36` |
|     new | +352 B |   0.0% → 2.9% |         0 B → 352 B | `block in <class:Railtie>`                       | `gem:actionview-8.1.4:lib/action_view/railtie.rb:93`       |
|  -10.2% |  -80 B |   6.6% → 5.8% |       784 B → 704 B | `Array#each`                                     | `<unknown>`                                                |
|   -1.2% |  -40 B | 29.3% → 28.4% | 3.39 KiB → 3.35 KiB | `Rails::Railtie::Configuration#after_initialize` | `gem:railties-8.1.4:lib/rails/railtie/configuration.rb:70` |

##### `ActiveSupport::ClassAttribute.redefine_method` (`gem:activesupport-8.1.4:lib/active_support/class_attribute.rb:26`)

| Change |  Delta |      % |               Size | Caller                                   | Location                                                          |
| -----: | -----: | -----: | -----------------: | ---------------------------------------- | ----------------------------------------------------------------- |
|  +5.1% | +240 B | 100.0% | 4.57 KiB → 4.8 KiB | `ActiveSupport::ClassAttribute.redefine` | `gem:activesupport-8.1.4:lib/active_support/class_attribute.rb:6` |

##### `ActiveSupport::StructuredEventSubscriber.debug_only` (`gem:activesupport-8.1.4:lib/active_support/structured_event_subscriber.rb:50`)

|  Change |  Delta |             % |         Size | Caller                              | Location                                                                      |
| ------: | -----: | ------------: | -----------: | ----------------------------------- | ----------------------------------------------------------------------------- |
| +150.0% | +120 B | 50.0% → 55.6% | 80 B → 200 B | `<class:StructuredEventSubscriber>` | `gem:actionview-8.1.4:lib/action_view/structured_event_subscriber.rb:6`       |
| +100.0% |  +80 B | 50.0% → 44.4% | 80 B → 160 B | `<class:StructuredEventSubscriber>` | `gem:actionpack-8.1.4:lib/action_controller/structured_event_subscriber.rb:4` |

##### `ActionView.render_tracker=` (`gem:actionview-8.1.4:lib/action_view.rb:97`)

| Change |  Delta |            % |        Size | Caller                     | Location                                              |
| -----: | -----: | -----------: | ----------: | -------------------------- | ----------------------------------------------------- |
|    new | +120 B | 0.0% → 60.0% | 0 B → 120 B | `<module:ActionView>`      | `gem:actionview-8.1.4:lib/action_view.rb:32`          |
|    new |  +80 B | 0.0% → 40.0% |  0 B → 80 B | `block in <class:Railtie>` | `gem:actionview-8.1.4:lib/action_view/railtie.rb:105` |

##### `ActiveSupport::ClassAttribute.redefine` (`gem:activesupport-8.1.4:lib/active_support/class_attribute.rb:6`)

| Change |  Delta |             % |                Size | Caller      | Location                                                           |
| -----: | -----: | ------------: | ------------------: | ----------- | ------------------------------------------------------------------ |
| +10.5% | +160 B | 48.1% → 50.6% | 1.48 KiB → 1.64 KiB | `#redefine` | `gem:activesupport-8.1.4:lib/active_support/class_attribute.rb:17` |

##### `Module#alias_method` (`<unknown>`)

| Change | Delta |           % |            Size | Caller                                  | Location                                                                          |
| -----: | ----: | ----------: | --------------: | --------------------------------------- | --------------------------------------------------------------------------------- |
|  +8.7% | +80 B | 3.8% → 4.1% | 920 B → 1,000 B | `Module#silence_redefinition_of_method` | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/redefine_method.rb:7` |
| +10.0% | +48 B | 2.0% → 2.2% |   480 B → 528 B | `<class:HashWithIndifferentAccess>`     | `gem:activesupport-8.1.4:lib/active_support/hash_with_indifferent_access.rb:55`   |

##### `BasicObject#instance_exec` (`<unknown>`)

| Change | Delta |      % |                Size | Caller                                  | Location                                           |
| -----: | ----: | -----: | ------------------: | --------------------------------------- | -------------------------------------------------- |
|  +3.7% | +40 B | 100.0% | 1.05 KiB → 1.09 KiB | `Rails::Initializable::Initializer#run` | `gem:railties-8.1.4:lib/rails/initializable.rb:23` |

##### `Array#collect` (`<unknown>`)

| Change | Delta |             % |       Size | Caller                                        | Location                                                                |
| -----: | ----: | ------------: | ---------: | --------------------------------------------- | ----------------------------------------------------------------------- |
|    new | +40 B | 0.0% → 100.0% | 0 B → 40 B | `Nokogiri::VersionInfo#loaded_libxml_version` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/version/info.rb:26` |

##### `Hash#include?` (`<unknown>`)

| Change | Delta |             % |       Size | Caller                                         | Location                           |
| -----: | ----: | ------------: | ---------: | ---------------------------------------------- | ---------------------------------- |
|    new | +40 B | 0.0% → 100.0% | 0 B → 40 B | `TSort.each_strongly_connected_component_from` | `gem:tsort-0.2.0:lib/tsort.rb:411` |

##### `<module:ActiveSupport>` (`gem:activesupport-8.1.4:lib/active_support/core_ext/string/output_safety.rb:18`)

| Change |  Delta |      % |                Size | Caller             | Location                                                                      |
| -----: | -----: | -----: | ------------------: | ------------------ | ----------------------------------------------------------------------------- |
|  +3.4% | +128 B | 100.0% | 3.66 KiB → 3.78 KiB | `<top (required)>` | `gem:activesupport-8.1.4:lib/active_support/core_ext/string/output_safety.rb` |

##### `block in <class:Railtie>` (`gem:actionview-8.1.4:lib/action_view/railtie.rb:105`)

| Change |  Delta |             % |        Size | Caller                      | Location    |
| -----: | -----: | ------------: | ----------: | --------------------------- | ----------- |
|    new | +128 B | 0.0% → 100.0% | 0 B → 128 B | `BasicObject#instance_exec` | `<unknown>` |

##### `block (2 levels) in <class:Railtie>` (`gem:actionview-8.1.4:lib/action_view/railtie.rb:94`)

| Change |  Delta |             % |        Size | Caller              | Location    |
| -----: | -----: | ------------: | ----------: | ------------------- | ----------- |
|    new | +120 B | 0.0% → 100.0% | 0 B → 120 B | `Module#class_eval` | `<unknown>` |

##### `<module:ActionView>` (`gem:actionview-8.1.4:lib/action_view.rb:32`)

| Change | Delta |      % |          Size | Caller             | Location                                  |
| -----: | ----: | -----: | ------------: | ------------------ | ----------------------------------------- |
| +29.7% | +88 B | 100.0% | 296 B → 384 B | `<top (required)>` | `gem:actionview-8.1.4:lib/action_view.rb` |

##### `ActiveSupport::LazyLoadHooks.extended` (`gem:activesupport-8.1.4:lib/active_support/lazy_load_hooks.rb:44`)

| Change | Delta |             % |               Size | Caller                                 | Location                                                           |
| -----: | ----: | ------------: | -----------------: | -------------------------------------- | ------------------------------------------------------------------ |
|  +4.8% | +80 B | 66.3% → 67.4% | 1.62 KiB → 1.7 KiB | `ActiveSupport::LazyLoadHooks#on_load` | `gem:activesupport-8.1.4:lib/active_support/lazy_load_hooks.rb:60` |

##### `#redefine` (`gem:activesupport-8.1.4:lib/active_support/class_attribute.rb:17`)

| Change | Delta |           % |       Size | Caller                                                    | Location                                                                       |
| -----: | ----: | ----------: | ---------: | --------------------------------------------------------- | ------------------------------------------------------------------------------ |
|    new | +80 B | 0.0% → 8.0% | 0 B → 80 B | `ActiveSupport::StructuredEventSubscriber.debug_methods=` | `gem:activesupport-8.1.4:lib/active_support/structured_event_subscriber.rb:32` |

##### `Rails::Initializable::Initializer#initialize` (`gem:railties-8.1.4:lib/rails/initializable.rb:14`)

| Change | Delta |      % |                Size | Caller      | Location    |
| -----: | ----: | -----: | ------------------: | ----------- | ----------- |
|  +1.2% | +80 B | 100.0% | 6.27 KiB → 6.35 KiB | `Class#new` | `<unknown>` |

##### `Kernel.require` (`<unknown>`)

| Change |       Delta |      % |     Size | Caller             | Location                            |
| -----: | ----------: | -----: | -------: | ------------------ | ----------------------------------- |
|  -0.2% | -31.204 KiB | 100.0% | 13.4 MiB | `#replace_require` | `rubylib:3.4.11:bundled_gems.rb:73` |

##### `Module#class_variable_set` (`<unknown>`)

| Change |      Delta |             % |                Size | Caller                | Location                                                                               |
| -----: | ---------: | ------------: | ------------------: | --------------------- | -------------------------------------------------------------------------------------- |
| -65.8% | -8.117 KiB | 99.4% → 98.2% | 12.3 KiB → 4.22 KiB | `Module#mattr_reader` | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:55` |

##### `<module:Live>` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:91`)

|  Change |     Delta |             % |           Size | Caller                      | Location                                                       |
| ------: | --------: | ------------: | -------------: | --------------------------- | -------------------------------------------------------------- |
| removed | -4.46 KiB | 100.0% → 0.0% | 4.46 KiB → 0 B | `<module:ActionController>` | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:9` |

##### `Module#module_eval` (`<unknown>`)

| Change |      Delta |             % |                Size | Caller                               | Location                                                                                |
| -----: | ---------: | ------------: | ------------------: | ------------------------------------ | --------------------------------------------------------------------------------------- |
|  -1.7% | -1.164 KiB |   9.2% → 9.1% | 70.5 KiB → 69.3 KiB | `Module#mattr_writer`                | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:121` |
|  -1.7% |  -1.07 KiB |   8.3% → 8.2% | 63.9 KiB → 62.8 KiB | `Module#mattr_reader`                | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:55`  |
|    ~0% |      -80 B | 57.0% → 57.2% |             437 KiB | `ActiveSupport::Delegation.generate` | `gem:activesupport-8.1.4:lib/active_support/delegation.rb:21`                           |

##### `<class:Buffer>` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:193`)

|  Change |     Delta |             % |           Size | Caller          | Location                                                        |
| ------: | --------: | ------------: | -------------: | --------------- | --------------------------------------------------------------- |
| removed | -1.21 KiB | 100.0% → 0.0% | 1.21 KiB → 0 B | `<module:Live>` | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:91` |

##### `<module:ActionController>` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:9`)

|  Change |  Delta |             % |        Size | Caller             | Location                                                     |
| ------: | -----: | ------------: | ----------: | ------------------ | ------------------------------------------------------------ |
| removed | -832 B | 100.0% → 0.0% | 832 B → 0 B | `<top (required)>` | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb` |

##### `Module#extend_object` (`<unknown>`)

| Change |  Delta |      % |              Size | Caller          | Location    |
| -----: | -----: | -----: | ----------------: | --------------- | ----------- |
|  -0.5% | -800 B | 100.0% | 151 KiB → 150 KiB | `Kernel#extend` | `<unknown>` |

##### `Module#include` (`<unknown>`)

|  Change | Delta |           % |          Size | Caller                         | Location                                                                        |
| ------: | ----: | ----------: | ------------: | ------------------------------ | ------------------------------------------------------------------------------- |
| removed | -80 B | 0.9% → 0.0% |    80 B → 0 B | `<module:JSON>`                | `gem:activemodel-8.1.4:lib/active_model/serializers/json.rb:8`                  |
|  -31.3% | -80 B | 2.8% → 2.0% | 256 B → 176 B | `<class:Base>`                 | `gem:actionview-8.1.4:lib/action_view/base.rb:158`                              |
| removed | -80 B | 0.9% → 0.0% |    80 B → 0 B | `<class:CollectionIterator>`   | `gem:actionview-8.1.4:lib/action_view/renderer/collection_renderer.rb:36`       |
| removed | -80 B | 0.9% → 0.0% |    80 B → 0 B | `<class:Base>`                 | `gem:actionview-8.1.4:lib/action_view/helpers/tags/base.rb:6`                   |
| removed | -80 B | 0.9% → 0.0% |    80 B → 0 B | `<class:CollectionCheckBoxes>` | `gem:actionview-8.1.4:lib/action_view/helpers/tags/collection_check_boxes.rb:8` |

##### `<class:SSE>` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:153`)

|  Change |  Delta |             % |        Size | Caller          | Location                                                        |
| ------: | -----: | ------------: | ----------: | --------------- | --------------------------------------------------------------- |
| removed | -352 B | 100.0% → 0.0% | 352 B → 0 B | `<module:Live>` | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:91` |

##### `Module#mattr_reader` (`gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:55`)

| Change |  Delta |             % |                Size | Caller                  | Location                                                                                |
| -----: | -----: | ------------: | ------------------: | ----------------------- | --------------------------------------------------------------------------------------- |
|  -0.9% | -176 B | 81.4% → 81.8% |   20 KiB → 19.9 KiB | `Module#module_eval`    | `<unknown>`                                                                             |
|  -4.3% |  -80 B |   7.3% → 7.1% |  1.8 KiB → 1.72 KiB | `Module#mattr_accessor` | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:208` |
|  -2.9% |  -80 B | 10.8% → 10.6% | 2.66 KiB → 2.58 KiB | `Array#each`            | `<unknown>`                                                                             |

##### `<module:NumberHelper>` (`gem:activesupport-8.1.4:lib/active_support/number_helper/number_to_delimited_converter.rb:6`)

| Change |  Delta |      % |                Size | Caller                   | Location                                                                                      |
| -----: | -----: | -----: | ------------------: | ------------------------ | --------------------------------------------------------------------------------------------- |
| -19.4% | -256 B | 100.0% | 1.29 KiB → 1.04 KiB | `<module:ActiveSupport>` | `gem:activesupport-8.1.4:lib/active_support/number_helper/number_to_delimited_converter.rb:5` |

##### `<class:StructuredEventSubscriber>` (`gem:actionview-8.1.4:lib/action_view/structured_event_subscriber.rb:6`)

| Change |  Delta |      % |               Size | Caller                | Location                                                                |
| -----: | -----: | -----: | -----------------: | --------------------- | ----------------------------------------------------------------------- |
|  -9.8% | -232 B | 100.0% | 2.3 KiB → 2.08 KiB | `<module:ActionView>` | `gem:actionview-8.1.4:lib/action_view/structured_event_subscriber.rb:5` |

##### `Module#module_function` (`<unknown>`)

| Change | Delta |           % |          Size | Caller               | Location                                                        |
| -----: | ----: | ----------: | ------------: | -------------------- | --------------------------------------------------------------- |
|  -8.1% | -80 B | 9.7% → 9.1% | 984 B → 904 B | `<module:Util>`      | `gem:erb-6.1.0:lib/erb/util.rb:34`                              |
| -10.8% | -80 B | 7.3% → 6.7% | 744 B → 664 B | `<module:TagHelper>` | `gem:actionview-8.1.4:lib/action_view/helpers/tag_helper.rb:16` |
|  -7.8% | -40 B | 5.0% → 4.7% | 512 B → 472 B | `<module:Erubi>`     | `gem:erubi-1.13.1:lib/erubi.rb:3`                               |

##### `ActionView::Template::Handlers.extended` (`gem:actionview-8.1.4:lib/action_view/template/handlers.rb:12`)

| Change |  Delta |      % |          Size | Caller          | Location    |
| -----: | -----: | -----: | ------------: | --------------- | ----------- |
| -44.6% | -200 B | 100.0% | 448 B → 248 B | `Kernel#extend` | `<unknown>` |

##### `ActiveSupport::Concern#included` (`gem:activesupport-8.1.4:lib/active_support/concern.rb:158`)

|  Change |  Delta |           % |        Size | Caller          | Location                                                        |
| ------: | -----: | ----------: | ----------: | --------------- | --------------------------------------------------------------- |
| removed | -192 B | 2.1% → 0.0% | 192 B → 0 B | `<module:Live>` | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:91` |

##### `Module#mattr_writer` (`gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:121`)

| Change |  Delta |             % |                Size | Caller               | Location    |
| -----: | -----: | ------------: | ------------------: | -------------------- | ----------- |
|  -2.6% | -176 B | 85.6% → 85.3% | 6.51 KiB → 6.34 KiB | `Module#module_eval` | `<unknown>` |

##### `<class:Response>` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:291`)

|  Change |  Delta |             % |        Size | Caller          | Location                                                        |
| ------: | -----: | ------------: | ----------: | --------------- | --------------------------------------------------------------- |
| removed | -176 B | 100.0% → 0.0% | 176 B → 0 B | `<module:Live>` | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:91` |

##### `Module#append_features` (`<unknown>`)

| Change |  Delta |     % |                Size | Caller                                   | Location                                                    |
| -----: | -----: | ----: | ------------------: | ---------------------------------------- | ----------------------------------------------------------- |
|  -0.2% | -112 B | 76.6% | 69.8 KiB → 69.7 KiB | `Module#include`                         | `<unknown>`                                                 |
|  -0.2% |  -48 B | 22.2% | 20.3 KiB → 20.2 KiB | `ActiveSupport::Concern#append_features` | `gem:activesupport-8.1.4:lib/active_support/concern.rb:129` |

##### `Rails::Railtie::Configuration#after_initialize` (`gem:railties-8.1.4:lib/rails/railtie/configuration.rb:70`)

|  Change |  Delta |           % |        Size | Caller                     | Location                                               |
| ------: | -----: | ----------: | ----------: | -------------------------- | ------------------------------------------------------ |
| removed | -160 B | 4.3% → 0.0% | 160 B → 0 B | `block in <class:Railtie>` | `gem:actionview-8.1.3.1:lib/action_view/railtie.rb:80` |

##### `<class:StructuredEventSubscriber>` (`gem:activesupport-8.1.4:lib/active_support/structured_event_subscriber.rb:31`)

| Change |  Delta |      % |          Size | Caller                   | Location                                                                      |
| -----: | -----: | -----: | ------------: | ------------------------ | ----------------------------------------------------------------------------- |
| -22.0% | -160 B | 100.0% | 728 B → 568 B | `<module:ActiveSupport>` | `gem:activesupport-8.1.4:lib/active_support/structured_event_subscriber.rb:5` |

##### `#<Class:0x0000ffff9050a830>.lambda` (`<unknown>`)

|  Change |  Delta |           % |        Size | Caller                                                    | Location                                                           |
| ------: | -----: | ----------: | ----------: | --------------------------------------------------------- | ------------------------------------------------------------------ |
| removed | -152 B | 2.7% → 0.0% | 152 B → 0 B | `Rails::Application::RoutesReloader#run_after_load_paths` | `gem:railties-8.1.3.1:lib/rails/application/routes_reloader.rb:67` |

##### `Module#autoload` (`<unknown>`)

|  Change | Delta |           % |          Size | Caller                             | Location                                                                 |
| ------: | ----: | ----------: | ------------: | ---------------------------------- | ------------------------------------------------------------------------ |
|   -0.2% | -40 B |       54.2% |      22.8 KiB | `ActiveSupport::Autoload#autoload` | `gem:activesupport-8.1.4:lib/active_support/dependencies/autoload.rb:30` |
|   -6.5% | -40 B | 1.4% → 1.3% | 616 B → 576 B | `<class:ParseResult>`              | `gem:prism-2.3.0-aarch64-linux-gnu:lib/prism/parse_result.rb:1022`       |
| removed | -40 B | 0.1% → 0.0% |    40 B → 0 B | `<class:ERB>`                      | `gem:actionview-8.1.3.1:lib/action_view/template/handlers/erb.rb:9`      |

##### `Module#attr_writer` (`<unknown>`)

| Change | Delta |           % |         Size | Caller                   | Location                                                            |
| -----: | ----: | ----------: | -----------: | ------------------------ | ------------------------------------------------------------------- |
| -50.0% | -88 B | 2.5% → 1.2% | 176 B → 88 B | `<class:RoutesReloader>` | `gem:railties-8.1.4:lib/rails/application/routes_reloader.rb:6 → 7` |

##### `Array#to_h` (`<unknown>`)

| Change | Delta |             % |          Size | Caller                                                         | Location                                                                       |
| -----: | ----: | ------------: | ------------: | -------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| -14.3% | -80 B | 63.6% → 60.0% | 560 B → 480 B | `ActiveSupport::StructuredEventSubscriber.set_silenced_events` | `gem:activesupport-8.1.4:lib/active_support/structured_event_subscriber.rb:44` |

##### `File.dirname` (`<unknown>`)

| Change | Delta |      % |          Size | Caller                    | Location                                     |
| -----: | ----: | -----: | ------------: | ------------------------- | -------------------------------------------- |
| -40.0% | -80 B | 100.0% | 200 B → 120 B | `Rails::Engine.inherited` | `gem:railties-8.1.4:lib/rails/engine.rb:360` |

##### `Array#each` (`<unknown>`)

|  Change | Delta |           % |       Size | Caller             | Location                       |
| ------: | ----: | ----------: | ---------: | ------------------ | ------------------------------ |
| removed | -40 B | 5.7% → 0.0% | 40 B → 0 B | `<module:Tmpname>` | `rubylib:3.4.11:tmpdir.rb:122` |

##### `Module#class_eval` (`<unknown>`)

| Change |      Delta |            % |                Size | Caller                           | Location                                                                      |
| -----: | ---------: | -----------: | ------------------: | -------------------------------- | ----------------------------------------------------------------------------- |
|  -9.9% | -8.039 KiB | 10.7% → 9.7% | 80.9 KiB → 72.9 KiB | `block in <class:ParseOptions>`  | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/parse_options.rb:173` |
| +76.6% | +8.039 KiB |  1.4% → 2.5% | 10.5 KiB → 18.5 KiB | `block in <class:LogSubscriber>` | `gem:actionpack-8.1.4:lib/action_controller/log_subscriber.rb:92`             |
|    ~0% |      -40 B |        21.9% |             165 KiB | `Class#class_attribute`          | `gem:activesupport-8.1.4:lib/active_support/core_ext/class/attribute.rb:86`   |

##### `Integer#==` (`<unknown>`)

|  Change | Delta |             % |       Size | Caller           | Location    |
| ------: | ----: | ------------: | ---------: | ---------------- | ----------- |
| removed | -40 B | 100.0% → 0.0% | 40 B → 0 B | `BasicObject#!=` | `<unknown>` |

##### `File.expand_path` (`<unknown>`)

| Change | Delta |             % |          Size | Caller                        | Location                                             |
| -----: | ----: | ------------: | ------------: | ----------------------------- | ---------------------------------------------------- |
|  -2.4% |  -8 B | 21.7% → 21.5% | 334 B → 326 B | `<top (required)>`            | `gem:activesupport-8.1.4:lib/active_support/i18n.rb` |
|  -3.0% |  -4 B |   8.7% → 8.5% | 133 B → 129 B | `block in <top (required)>`   | `gem:activemodel-8.1.4:lib/active_model.rb:88`       |
|  -3.1% |  -4 B |   8.5% → 8.4% | 131 B → 127 B | `block in <top (required)>`   | `gem:actionview-8.1.4:lib/action_view.rb:106 → 119`  |
|  -0.6% |  -4 B | 42.2% → 42.5% | 648 B → 644 B | `Rails::Paths::Path#expanded` | `gem:railties-8.1.4:lib/rails/paths.rb:201`          |

##### `<module:Handlers>` (`gem:actionview-8.1.4:lib/action_view/template/handlers/raw.rb:4`)

| Change |  Delta |      % |          Size | Caller                | Location                                                          |
| -----: | -----: | -----: | ------------: | --------------------- | ----------------------------------------------------------------- |
| -15.6% | -160 B | 100.0% | 1 KiB → 864 B | `<module:ActionView>` | `gem:actionview-8.1.4:lib/action_view/template/handlers/raw.rb:3` |

##### `<module:Erubi>` (`gem:erubi-1.13.1:lib/erubi.rb:3`)

| Change |  Delta |      % |               Size | Caller             | Location                        |
| -----: | -----: | -----: | -----------------: | ------------------ | ------------------------------- |
|  -8.2% | -160 B | 100.0% | 1.9 KiB → 1.74 KiB | `<top (required)>` | `gem:erubi-1.13.1:lib/erubi.rb` |

##### `block (2 levels) in <class:Railtie>` (`gem:actionview-8.1.3.1:lib/action_view/railtie.rb:102`)

|  Change |  Delta |             % |        Size | Caller              | Location    |
| ------: | -----: | ------------: | ----------: | ------------------- | ----------- |
| removed | -128 B | 100.0% → 0.0% | 128 B → 0 B | `Module#class_eval` | `<unknown>` |

##### `block (2 levels) in <class:Railtie>` (`gem:actionview-8.1.4:lib/action_view/railtie.rb:81`)

|  Change |  Delta |             % |        Size | Caller                                      | Location                                                             |
| ------: | -----: | ------------: | ----------: | ------------------------------------------- | -------------------------------------------------------------------- |
| removed | -128 B | 100.0% → 0.0% | 128 B → 0 B | `ActiveSupport::LazyLoadHooks#execute_hook` | `gem:activesupport-8.1.3.1:lib/active_support/lazy_load_hooks.rb:91` |

##### `Module#mattr_accessor` (`gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:208`)

|  Change |  Delta |           % |        Size | Caller          | Location                                                        |
| ------: | -----: | ----------: | ----------: | --------------- | --------------------------------------------------------------- |
| removed | -120 B | 3.8% → 0.0% | 120 B → 0 B | `<module:Live>` | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:91` |

##### `ActionDispatch::Routing::RouteSet#define_mounted_helper` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:509`)

| Change |  Delta |             % |          Size | Caller                       | Location                                                  |
| -----: | -----: | ------------: | ------------: | ---------------------------- | --------------------------------------------------------- |
| -42.9% | -120 B | 76.1% → 64.5% | 280 B → 160 B | `block in <module:Finisher>` | `gem:railties-8.1.4:lib/rails/application/finisher.rb:60` |

##### `<module:Handlers>` (`gem:actionview-8.1.4:lib/action_view/template/handlers/erb.rb:8`)

| Change |  Delta |      % |                Size | Caller             | Location                                                          |
| -----: | -----: | -----: | ------------------: | ------------------ | ----------------------------------------------------------------- |
|  -4.1% | -120 B | 100.0% | 2.85 KiB → 2.73 KiB | `<class:Template>` | `gem:actionview-8.1.4:lib/action_view/template/handlers/erb.rb:7` |

### Total size

#### Regressions

Functions with the largest increase in bytes retained within the function and its callees. Categories account for at least 1.0% of self size on the base or the current side.

|     Change |        Delta |             % |                Size | Function                                         | Location                                                                 |
| ---------: | -----------: | ------------: | ------------------: | ------------------------------------------------ | ------------------------------------------------------------------------ |
|        new |   +4.095 MiB |  0.0% → 14.2% |       0 B → 4.1 MiB | `ActionView.render_tracker=`                     | `gem:actionview-8.1.4:lib/action_view.rb:97`                             |
| +123896.3% |   +4.083 MiB | <0.1% → 14.2% | 3.38 KiB → 4.09 MiB | `<module:ActionView>`                            | `gem:actionview-8.1.4:lib/action_view.rb:32`                             |
|   +2801.7% |   +4.054 MiB |  0.5% → 14.6% |   148 KiB → 4.2 MiB | `<top (required)>`                               | `gem:actionview-8.1.4:lib/action_view.rb`                                |
|    +170.1% |   +4.049 MiB |  8.2% → 22.3% | 2.38 MiB → 6.43 MiB | `<top (required)>`                               | `gem:actionpack-8.1.4:lib/action_controller/railtie.rb`                  |
|    +397.0% |   +4.049 MiB |  3.5% → 17.6% | 1.02 MiB → 5.07 MiB | `<top (required)>`                               | `gem:actionview-8.1.4:lib/action_view/railtie.rb`                        |
|   +5730.8% |   +4.005 MiB |  0.2% → 14.1% | 71.6 KiB → 4.08 MiB | `<top (required)>`                               | `gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb`             |
|  +15917.6% |   +3.721 MiB |  0.1% → 13.0% | 23.9 KiB → 3.74 MiB | `<top (required)>`                               | `gem:actionview-8.1.4:lib/action_view/render_parser.rb`                  |
|  +15943.7% |   +3.721 MiB |  0.1% → 13.0% | 23.9 KiB → 3.74 MiB | `<module:ActionView>`                            | `gem:actionview-8.1.4:lib/action_view/render_parser.rb:3`                |
|  +16251.8% |   +3.721 MiB |  0.1% → 13.0% | 23.4 KiB → 3.74 MiB | `<module:RenderParser>`                          | `gem:actionview-8.1.4:lib/action_view/render_parser.rb:4`                |
|      +1.6% | +343.114 KiB | 70.8% → 72.0% | 20.4 MiB → 20.8 MiB | `<top (required)>`                               | `config/application.rb`                                                  |
|      +1.5% | +308.714 KiB | 71.9% → 73.1% | 20.8 MiB → 21.1 MiB | `Kernel#require_relative`                        | `<unknown>`                                                              |
| +105844.9% | +264.612 KiB |  <0.1% → 0.9% |     256 B → 265 KiB | `ActionView::DependencyTracker.register_tracker` | `gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb:24`          |
|    +661.6% | +264.237 KiB |   0.1% → 1.0% |  39.9 KiB → 304 KiB | `<module:ActionView>`                            | `gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb:7`           |
|    +679.4% | +264.221 KiB |   0.1% → 1.0% |  38.9 KiB → 303 KiB | `<class:DependencyTracker>`                      | `gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb:8`           |
|      +2.3% |  +42.554 KiB |   6.3% → 6.4% | 1.81 MiB → 1.85 MiB | `ActiveSupport::Autoload#eager_load!`            | `gem:activesupport-8.1.4:lib/active_support/dependencies/autoload.rb:65` |
|        new |  +39.389 KiB |   0.0% → 0.1% |      0 B → 39.4 KiB | `Monitor#synchronize`                            | `<unknown>`                                                              |
|     +25.5% |  +37.186 KiB |   0.5% → 0.6% |   146 KiB → 183 KiB | `ActionView::Template::Handlers.extended`        | `gem:actionview-8.1.4:lib/action_view/template/handlers.rb:12`           |
|     +11.9% |  +36.405 KiB |   1.0% → 1.2% |   306 KiB → 343 KiB | `Kernel#extend`                                  | `<unknown>`                                                              |
|     +30.7% |  +29.506 KiB |   0.3% → 0.4% |  96.2 KiB → 126 KiB | `<top (required)>`                               | `gem:actionview-8.1.4:lib/action_view/template/handlers/erb.rb`          |
|     +16.4% |   +29.03 KiB |   0.6% → 0.7% |   177 KiB → 206 KiB | `<top (required)>`                               | `gem:actionview-8.1.4:lib/action_view/template.rb`                       |

##### Native

| Change |        Delta |             % |                Size | Function                    | Location    |
| -----: | -----------: | ------------: | ------------------: | --------------------------- | ----------- |
|  +1.5% | +308.714 KiB | 71.9% → 73.1% | 20.8 MiB → 21.1 MiB | `Kernel#require_relative`   | `<unknown>` |
|    new |  +39.389 KiB |   0.0% → 0.1% |      0 B → 39.4 KiB | `Monitor#synchronize`       | `<unknown>` |
| +11.9% |  +36.405 KiB |   1.0% → 1.2% |   306 KiB → 343 KiB | `Kernel#extend`             | `<unknown>` |
|  +0.7% |   +8.035 KiB |          4.0% | 1.16 MiB → 1.17 MiB | `Hash#each_key`             | `<unknown>` |
| +19.8% |       +8 KiB |   0.1% → 0.2% | 40.4 KiB → 48.4 KiB | `BasicObject#instance_eval` | `<unknown>` |
| +13.6% |   +7.289 KiB |          0.2% | 53.6 KiB → 60.9 KiB | `Module#attr_accessor`      | `<unknown>` |
|  +3.8% |   +1.359 KiB |          0.1% | 35.9 KiB → 37.2 KiB | `Kernel#singleton_class`    | `<unknown>` |
|    ~0% |    +1.25 KiB |         11.0% |            3.17 MiB | `Class#new`                 | `<unknown>` |
|  +0.7% |       +768 B |          0.4% |   106 KiB → 107 KiB | `Module#define_method`      | `<unknown>` |
|  +1.5% |       +400 B |          0.1% | 25.8 KiB → 26.2 KiB | `Method#to_proc`            | `<unknown>` |
|  +0.4% |       +264 B |          0.2% | 61.8 KiB → 62.1 KiB | `Module#attr_reader`        | `<unknown>` |
|  +0.5% |       +128 B |          0.1% | 23.7 KiB → 23.8 KiB | `Module#alias_method`       | `<unknown>` |
|  +0.1% |        +80 B |          0.2% | 57.2 KiB → 57.3 KiB | `Enumerable#map`            | `<unknown>` |
|    new |        +40 B |  0.0% → <0.1% |          0 B → 40 B | `Array#collect`             | `<unknown>` |
|    new |        +40 B |  0.0% → <0.1% |          0 B → 40 B | `Hash#include?`             | `<unknown>` |

##### Third-party

|     Change |        Delta |             % |                Size | Function                                         | Location                                                                 |
| ---------: | -----------: | ------------: | ------------------: | ------------------------------------------------ | ------------------------------------------------------------------------ |
|        new |   +4.095 MiB |  0.0% → 14.2% |       0 B → 4.1 MiB | `ActionView.render_tracker=`                     | `gem:actionview-8.1.4:lib/action_view.rb:97`                             |
| +123896.3% |   +4.083 MiB | <0.1% → 14.2% | 3.38 KiB → 4.09 MiB | `<module:ActionView>`                            | `gem:actionview-8.1.4:lib/action_view.rb:32`                             |
|   +2801.7% |   +4.054 MiB |  0.5% → 14.6% |   148 KiB → 4.2 MiB | `<top (required)>`                               | `gem:actionview-8.1.4:lib/action_view.rb`                                |
|    +170.1% |   +4.049 MiB |  8.2% → 22.3% | 2.38 MiB → 6.43 MiB | `<top (required)>`                               | `gem:actionpack-8.1.4:lib/action_controller/railtie.rb`                  |
|    +397.0% |   +4.049 MiB |  3.5% → 17.6% | 1.02 MiB → 5.07 MiB | `<top (required)>`                               | `gem:actionview-8.1.4:lib/action_view/railtie.rb`                        |
|   +5730.8% |   +4.005 MiB |  0.2% → 14.1% | 71.6 KiB → 4.08 MiB | `<top (required)>`                               | `gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb`             |
|  +15917.6% |   +3.721 MiB |  0.1% → 13.0% | 23.9 KiB → 3.74 MiB | `<top (required)>`                               | `gem:actionview-8.1.4:lib/action_view/render_parser.rb`                  |
|  +15943.7% |   +3.721 MiB |  0.1% → 13.0% | 23.9 KiB → 3.74 MiB | `<module:ActionView>`                            | `gem:actionview-8.1.4:lib/action_view/render_parser.rb:3`                |
|  +16251.8% |   +3.721 MiB |  0.1% → 13.0% | 23.4 KiB → 3.74 MiB | `<module:RenderParser>`                          | `gem:actionview-8.1.4:lib/action_view/render_parser.rb:4`                |
| +105844.9% | +264.612 KiB |  <0.1% → 0.9% |     256 B → 265 KiB | `ActionView::DependencyTracker.register_tracker` | `gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb:24`          |
|    +661.6% | +264.237 KiB |   0.1% → 1.0% |  39.9 KiB → 304 KiB | `<module:ActionView>`                            | `gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb:7`           |
|    +679.4% | +264.221 KiB |   0.1% → 1.0% |  38.9 KiB → 303 KiB | `<class:DependencyTracker>`                      | `gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb:8`           |
|      +2.3% |  +42.554 KiB |   6.3% → 6.4% | 1.81 MiB → 1.85 MiB | `ActiveSupport::Autoload#eager_load!`            | `gem:activesupport-8.1.4:lib/active_support/dependencies/autoload.rb:65` |
|     +25.5% |  +37.186 KiB |   0.5% → 0.6% |   146 KiB → 183 KiB | `ActionView::Template::Handlers.extended`        | `gem:actionview-8.1.4:lib/action_view/template/handlers.rb:12`           |
|     +30.7% |  +29.506 KiB |   0.3% → 0.4% |  96.2 KiB → 126 KiB | `<top (required)>`                               | `gem:actionview-8.1.4:lib/action_view/template/handlers/erb.rb`          |
|     +16.4% |   +29.03 KiB |   0.6% → 0.7% |   177 KiB → 206 KiB | `<top (required)>`                               | `gem:actionview-8.1.4:lib/action_view/template.rb`                       |
|     +16.4% |   +29.03 KiB |   0.6% → 0.7% |   177 KiB → 206 KiB | `<module:ActionView>`                            | `gem:actionview-8.1.4:lib/action_view/template.rb:5`                     |
|     +16.8% |   +29.03 KiB |   0.6% → 0.7% |   173 KiB → 202 KiB | `<class:Template>`                               | `gem:actionview-8.1.4:lib/action_view/template.rb:7`                     |
|        new |  +12.625 KiB |  0.0% → <0.1% |      0 B → 12.6 KiB | `block in <class:Railtie>`                       | `gem:actionview-8.1.4:lib/action_view/railtie.rb:105`                    |
|     +14.0% |   +8.882 KiB |          0.2% | 63.2 KiB → 72.1 KiB | `block in <module:Finisher>`                     | `gem:railties-8.1.4:lib/rails/application/finisher.rb:159`               |

#### Improvements

Functions with the largest decrease in bytes retained within the function and its callees. Categories account for at least 1.0% of self size on the base or the current side.

| Change |        Delta |             % |                Size | Function                                       | Location                                                      |
| -----: | -----------: | ------------: | ------------------: | ---------------------------------------------- | ------------------------------------------------------------- |
| -27.8% |    -4.08 MiB | 50.8% → 36.7% | 14.7 MiB → 10.6 MiB | `Kernel#require`                               | `gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`       |
| -45.0% |    -3.72 MiB | 28.6% → 15.8% | 8.27 MiB → 4.55 MiB | `<module:App>`                                 | `config/application.rb:21`                                    |
| -45.0% |    -3.72 MiB | 28.6% → 15.7% | 8.26 MiB → 4.54 MiB | `<class:Application>`                          | `config/application.rb:22`                                    |
| -63.8% |   -3.719 MiB |  20.2% → 7.3% | 5.83 MiB → 2.11 MiB | `Rails::Railtie.config`                        | `gem:railties-8.1.4:lib/rails/railtie.rb:145`                 |
| -99.7% |   -3.713 MiB | 12.9% → <0.1% | 3.73 MiB → 13.3 KiB | `<top (required)>`                             | `gem:railties-8.1.4:lib/rails/source_annotation_extractor.rb` |
| -89.9% |   -3.712 MiB |  14.3% → 1.5% |  4.13 MiB → 429 KiB | `<top (required)>`                             | `gem:railties-8.1.4:lib/rails/application/configuration.rb`   |
| -87.8% |   -3.712 MiB |  14.6% → 1.8% |  4.23 MiB → 528 KiB | `Rails::Application#config`                    | `gem:railties-8.1.4:lib/rails/application.rb:453 → 449`       |
|  -4.0% | -371.572 KiB | 31.7% → 30.5% | 9.15 MiB → 8.79 MiB | `Array#each`                                   | `<unknown>`                                                   |
|  -4.4% | -368.822 KiB | 28.5% → 27.3% | 8.23 MiB → 7.87 MiB | `Rails::Initializable::Initializer#run`        | `gem:railties-8.1.4:lib/rails/initializable.rb:23`            |
|  -4.4% | -368.822 KiB | 28.5% → 27.3% | 8.23 MiB → 7.87 MiB | `BasicObject#instance_exec`                    | `<unknown>`                                                   |
|  -4.4% | -368.783 KiB | 28.5% → 27.3% | 8.23 MiB → 7.87 MiB | `TSort#tsort_each`                             | `gem:tsort-0.2.0:lib/tsort.rb:205`                            |
|  -4.4% | -368.783 KiB | 28.5% → 27.3% | 8.23 MiB → 7.87 MiB | `TSort.tsort_each`                             | `gem:tsort-0.2.0:lib/tsort.rb:226`                            |
|  -4.4% | -368.783 KiB | 28.5% → 27.3% | 8.23 MiB → 7.87 MiB | `TSort.each_strongly_connected_component`      | `gem:tsort-0.2.0:lib/tsort.rb:345`                            |
|  -4.4% | -368.783 KiB | 28.5% → 27.3% | 8.23 MiB → 7.87 MiB | `Method#call`                                  | `<unknown>`                                                   |
|  -4.4% | -368.783 KiB | 28.5% → 27.3% | 8.23 MiB → 7.87 MiB | `TSort.each_strongly_connected_component_from` | `gem:tsort-0.2.0:lib/tsort.rb:411`                            |
|  -4.4% | -368.705 KiB | 28.5% → 27.3% | 8.24 MiB → 7.88 MiB | `Rails::Initializable::Collection#each`        | `gem:railties-8.1.4:lib/rails/initializable.rb:58`            |
|  -4.3% | -368.275 KiB | 29.2% → 28.0% | 8.44 MiB → 8.08 MiB | `Rails::Application#initialize!`               | `gem:railties-8.1.4:lib/rails/application.rb:440 → 436`       |
|  -4.3% | -368.275 KiB | 29.2% → 28.0% | 8.43 MiB → 8.08 MiB | `Rails::Initializable#run_initializers`        | `gem:railties-8.1.4:lib/rails/initializable.rb:100`           |
| -17.6% | -261.612 KiB |   5.0% → 4.1% |  1.45 MiB → 1.2 MiB | `<class:Base>`                                 | `gem:actionpack-8.1.4:lib/action_controller/base.rb:208`      |
| -16.1% | -261.383 KiB |   5.5% → 4.6% | 1.58 MiB → 1.33 MiB | `<module:ActionController>`                    | `gem:actionpack-8.1.4:lib/action_controller/base.rb:10`       |

##### Native

| Change |        Delta |             % |                Size | Function                             | Location    |
| -----: | -----------: | ------------: | ------------------: | ------------------------------------ | ----------- |
|  -4.0% | -371.572 KiB | 31.7% → 30.5% | 9.15 MiB → 8.79 MiB | `Array#each`                         | `<unknown>` |
|  -4.4% | -368.822 KiB | 28.5% → 27.3% | 8.23 MiB → 7.87 MiB | `BasicObject#instance_exec`          | `<unknown>` |
|  -4.4% | -368.783 KiB | 28.5% → 27.3% | 8.23 MiB → 7.87 MiB | `Method#call`                        | `<unknown>` |
| -12.9% | -251.096 KiB |   6.6% → 5.7% |  1.9 MiB → 1.66 MiB | `Hash#each`                          | `<unknown>` |
|  -7.6% | -251.084 KiB | 11.2% → 10.4% | 3.24 MiB → 2.99 MiB | `Thread::Mutex#synchronize`          | `<unknown>` |
| -76.1% | -234.906 KiB |   1.0% → 0.2% |  309 KiB → 73.8 KiB | `Array#map`                          | `<unknown>` |
| -14.8% | -231.143 KiB |   5.3% → 4.5% |  1.53 MiB → 1.3 MiB | `Module#class_eval`                  | `<unknown>` |
|  -4.7% | -208.338 KiB | 15.0% → 14.3% | 4.33 MiB → 4.13 MiB | `Module#const_get`                   | `<unknown>` |
|  -0.1% |  -25.161 KiB |        100.0% |            28.9 MiB | `Kernel.require`                     | `<unknown>` |
|  -3.0% |  -19.344 KiB |          2.2% |   655 KiB → 635 KiB | `Module#include`                     | `<unknown>` |
| -65.4% |   -8.117 KiB |         <0.1% |  12.4 KiB → 4.3 KiB | `Module#class_variable_set`          | `<unknown>` |
|  -0.3% |   -2.656 KiB |          3.0% |   876 KiB → 873 KiB | `Module#module_eval`                 | `<unknown>` |
|  -0.5% |       -800 B |          0.5% |   151 KiB → 150 KiB | `Module#extend_object`               | `<unknown>` |
|  -2.0% |       -200 B |         <0.1% | 9.93 KiB → 9.73 KiB | `Module#module_function`             | `<unknown>` |
|  -0.2% |       -160 B |          0.3% |   91.2 KiB → 91 KiB | `Module#append_features`             | `<unknown>` |
|  -0.4% |       -160 B |          0.1% | 38.5 KiB → 38.4 KiB | `IO.open`                            | `<unknown>` |
|  -2.7% |       -152 B |         <0.1% | 5.42 KiB → 5.27 KiB | `#<Class:0x0000ffff9050a830>.lambda` | `<unknown>` |
|  -0.2% |       -128 B |          0.3% | 76.8 KiB → 76.7 KiB | `Class#initialize`                   | `<unknown>` |
|  -0.3% |       -120 B |          0.1% |   42.1 KiB → 42 KiB | `Module#autoload`                    | `<unknown>` |
|  -1.2% |        -88 B |         <0.1% | 6.99 KiB → 6.91 KiB | `Module#attr_writer`                 | `<unknown>` |

##### Third-party

| Change |        Delta |             % |                Size | Function                                       | Location                                                      |
| -----: | -----------: | ------------: | ------------------: | ---------------------------------------------- | ------------------------------------------------------------- |
| -27.8% |    -4.08 MiB | 50.8% → 36.7% | 14.7 MiB → 10.6 MiB | `Kernel#require`                               | `gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`       |
| -63.8% |   -3.719 MiB |  20.2% → 7.3% | 5.83 MiB → 2.11 MiB | `Rails::Railtie.config`                        | `gem:railties-8.1.4:lib/rails/railtie.rb:145`                 |
| -99.7% |   -3.713 MiB | 12.9% → <0.1% | 3.73 MiB → 13.3 KiB | `<top (required)>`                             | `gem:railties-8.1.4:lib/rails/source_annotation_extractor.rb` |
| -89.9% |   -3.712 MiB |  14.3% → 1.5% |  4.13 MiB → 429 KiB | `<top (required)>`                             | `gem:railties-8.1.4:lib/rails/application/configuration.rb`   |
| -87.8% |   -3.712 MiB |  14.6% → 1.8% |  4.23 MiB → 528 KiB | `Rails::Application#config`                    | `gem:railties-8.1.4:lib/rails/application.rb:453 → 449`       |
|  -4.4% | -368.822 KiB | 28.5% → 27.3% | 8.23 MiB → 7.87 MiB | `Rails::Initializable::Initializer#run`        | `gem:railties-8.1.4:lib/rails/initializable.rb:23`            |
|  -4.4% | -368.783 KiB | 28.5% → 27.3% | 8.23 MiB → 7.87 MiB | `TSort#tsort_each`                             | `gem:tsort-0.2.0:lib/tsort.rb:205`                            |
|  -4.4% | -368.783 KiB | 28.5% → 27.3% | 8.23 MiB → 7.87 MiB | `TSort.tsort_each`                             | `gem:tsort-0.2.0:lib/tsort.rb:226`                            |
|  -4.4% | -368.783 KiB | 28.5% → 27.3% | 8.23 MiB → 7.87 MiB | `TSort.each_strongly_connected_component`      | `gem:tsort-0.2.0:lib/tsort.rb:345`                            |
|  -4.4% | -368.783 KiB | 28.5% → 27.3% | 8.23 MiB → 7.87 MiB | `TSort.each_strongly_connected_component_from` | `gem:tsort-0.2.0:lib/tsort.rb:411`                            |
|  -4.4% | -368.705 KiB | 28.5% → 27.3% | 8.24 MiB → 7.88 MiB | `Rails::Initializable::Collection#each`        | `gem:railties-8.1.4:lib/rails/initializable.rb:58`            |
|  -4.3% | -368.275 KiB | 29.2% → 28.0% | 8.44 MiB → 8.08 MiB | `Rails::Application#initialize!`               | `gem:railties-8.1.4:lib/rails/application.rb:440 → 436`       |
|  -4.3% | -368.275 KiB | 29.2% → 28.0% | 8.43 MiB → 8.08 MiB | `Rails::Initializable#run_initializers`        | `gem:railties-8.1.4:lib/rails/initializable.rb:100`           |
| -17.6% | -261.612 KiB |   5.0% → 4.1% |  1.45 MiB → 1.2 MiB | `<class:Base>`                                 | `gem:actionpack-8.1.4:lib/action_controller/base.rb:208`      |
| -16.1% | -261.383 KiB |   5.5% → 4.6% | 1.58 MiB → 1.33 MiB | `<module:ActionController>`                    | `gem:actionpack-8.1.4:lib/action_controller/base.rb:10`       |
| -14.4% | -251.094 KiB |   5.9% → 5.1% | 1.71 MiB → 1.46 MiB | `<top (required)>`                             | `gem:actionpack-8.1.4:lib/action_controller/base.rb`          |
| -13.9% | -251.057 KiB |   6.1% → 5.2% | 1.76 MiB → 1.51 MiB | `Zeitwerk::Registry::Loaders#each`             | `gem:zeitwerk-2.8.3:lib/zeitwerk/registry/loaders.rb:9`       |
| -13.9% | -251.057 KiB |   6.1% → 5.3% | 1.76 MiB → 1.52 MiB | `Zeitwerk::Loader::FileSystem#ls`              | `gem:zeitwerk-2.8.3:lib/zeitwerk/loader/file_system.rb:30`    |
| -13.9% | -251.057 KiB |   6.1% → 5.2% | 1.76 MiB → 1.51 MiB | `Zeitwerk::Loader.eager_load_all`              | `gem:zeitwerk-2.8.3:lib/zeitwerk/loader.rb:453`               |
| -13.9% | -251.057 KiB |   6.1% → 5.2% | 1.76 MiB → 1.51 MiB | `Zeitwerk::Loader::EagerLoad#eager_load`       | `gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:10`     |

#### Callers

Callers with the largest change in contribution to each function's total size. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `ActionView.render_tracker=` (`gem:actionview-8.1.4:lib/action_view.rb:97`)

| Change |      Delta |            % |           Size | Caller                     | Location                                              |
| -----: | ---------: | -----------: | -------------: | -------------------------- | ----------------------------------------------------- |
|    new | +4.083 MiB | 0.0% → 99.7% | 0 B → 4.08 MiB | `<module:ActionView>`      | `gem:actionview-8.1.4:lib/action_view.rb:32`          |
|    new |  +12.5 KiB |  0.0% → 0.3% | 0 B → 12.5 KiB | `block in <class:Railtie>` | `gem:actionview-8.1.4:lib/action_view/railtie.rb:105` |

##### `<module:ActionView>` (`gem:actionview-8.1.4:lib/action_view.rb:32`)

|     Change |      Delta |      % |                Size | Caller             | Location                                  |
| ---------: | ---------: | -----: | ------------------: | ------------------ | ----------------------------------------- |
| +123896.3% | +4.083 MiB | 100.0% | 3.38 KiB → 4.09 MiB | `<top (required)>` | `gem:actionview-8.1.4:lib/action_view.rb` |

##### `<top (required)>` (`gem:actionview-8.1.4:lib/action_view.rb`)

|   Change |      Delta |      % |              Size | Caller           | Location    |
| -------: | ---------: | -----: | ----------------: | ---------------- | ----------- |
| +2801.7% | +4.054 MiB | 100.0% | 148 KiB → 4.2 MiB | `Kernel.require` | `<unknown>` |

##### `<top (required)>` (`gem:actionpack-8.1.4:lib/action_controller/railtie.rb`)

|  Change |      Delta |      % |                Size | Caller           | Location    |
| ------: | ---------: | -----: | ------------------: | ---------------- | ----------- |
| +170.1% | +4.049 MiB | 100.0% | 2.38 MiB → 6.43 MiB | `Kernel.require` | `<unknown>` |

##### `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/railtie.rb`)

|  Change |      Delta |      % |                Size | Caller           | Location    |
| ------: | ---------: | -----: | ------------------: | ---------------- | ----------- |
| +397.0% | +4.049 MiB | 100.0% | 1.02 MiB → 5.07 MiB | `Kernel.require` | `<unknown>` |

##### `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb`)

|   Change |      Delta |      % |                Size | Caller           | Location    |
| -------: | ---------: | -----: | ------------------: | ---------------- | ----------- |
| +5730.8% | +4.005 MiB | 100.0% | 71.6 KiB → 4.08 MiB | `Kernel.require` | `<unknown>` |

##### `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/render_parser.rb`)

|    Change |      Delta |      % |                Size | Caller           | Location    |
| --------: | ---------: | -----: | ------------------: | ---------------- | ----------- |
| +15917.6% | +3.721 MiB | 100.0% | 23.9 KiB → 3.74 MiB | `Kernel.require` | `<unknown>` |

##### `<module:ActionView>` (`gem:actionview-8.1.4:lib/action_view/render_parser.rb:3`)

|    Change |      Delta |      % |                Size | Caller             | Location                                                |
| --------: | ---------: | -----: | ------------------: | ------------------ | ------------------------------------------------------- |
| +15943.7% | +3.721 MiB | 100.0% | 23.9 KiB → 3.74 MiB | `<top (required)>` | `gem:actionview-8.1.4:lib/action_view/render_parser.rb` |

##### `<module:RenderParser>` (`gem:actionview-8.1.4:lib/action_view/render_parser.rb:4`)

|    Change |      Delta |      % |                Size | Caller                | Location                                                  |
| --------: | ---------: | -----: | ------------------: | --------------------- | --------------------------------------------------------- |
| +16251.8% | +3.721 MiB | 100.0% | 23.4 KiB → 3.74 MiB | `<module:ActionView>` | `gem:actionview-8.1.4:lib/action_view/render_parser.rb:3` |

##### `<top (required)>` (`config/application.rb`)

| Change |        Delta |      % |                Size | Caller                    | Location    |
| -----: | -----------: | -----: | ------------------: | ------------------------- | ----------- |
|  +1.6% | +343.114 KiB | 100.0% | 20.4 MiB → 20.8 MiB | `Kernel#require_relative` | `<unknown>` |

##### `Kernel#require_relative` (`<unknown>`)

| Change |        Delta |             % |                Size | Caller             | Location                                                          |
| -----: | -----------: | ------------: | ------------------: | ------------------ | ----------------------------------------------------------------- |
|  +1.6% | +343.114 KiB | 98.4% → 98.6% | 20.4 MiB → 20.8 MiB | `<top (required)>` | `config/environment.rb`                                           |
|  +0.2% |   +8.156 KiB | 17.7% → 17.5% | 3.68 MiB → 3.69 MiB | `<top (required)>` | `gem:prism-2.3.0-aarch64-linux-gnu:lib/prism.rb`                  |
| +10.5% |   +8.078 KiB |          0.4% | 76.8 KiB → 84.9 KiB | `<top (required)>` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/extension.rb` |
|  -1.3% |   -8.039 KiB |          2.9% |   626 KiB → 618 KiB | `<top (required)>` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml.rb`       |
|  +2.8% |   +8.039 KiB |          1.4% |   290 KiB → 298 KiB | `<top (required)>` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html4.rb`     |

##### `ActionView::DependencyTracker.register_tracker` (`gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb:24`)

|     Change |        Delta |      % |            Size | Caller                      | Location                                                       |
| ---------: | -----------: | -----: | --------------: | --------------------------- | -------------------------------------------------------------- |
| +105844.9% | +264.612 KiB | 100.0% | 256 B → 265 KiB | `<class:DependencyTracker>` | `gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb:8` |

##### `<module:ActionView>` (`gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb:7`)

|  Change |        Delta |      % |               Size | Caller             | Location                                                     |
| ------: | -----------: | -----: | -----------------: | ------------------ | ------------------------------------------------------------ |
| +661.6% | +264.237 KiB | 100.0% | 39.9 KiB → 304 KiB | `<top (required)>` | `gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb` |

##### `<class:DependencyTracker>` (`gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb:8`)

|  Change |        Delta |      % |               Size | Caller                | Location                                                       |
| ------: | -----------: | -----: | -----------------: | --------------------- | -------------------------------------------------------------- |
| +679.4% | +264.221 KiB | 100.0% | 38.9 KiB → 303 KiB | `<module:ActionView>` | `gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb:7` |

##### `ActiveSupport::Autoload#eager_load!` (`gem:activesupport-8.1.4:lib/active_support/dependencies/autoload.rb:65`)

| Change |       Delta |             % |                Size | Caller                            | Location                                             |
| -----: | ----------: | ------------: | ------------------: | --------------------------------- | ---------------------------------------------------- |
| -11.2% | -77.633 KiB | 37.2% → 32.3% |   691 KiB → 613 KiB | `ActionView.eager_load!`          | `gem:actionview-8.1.4:lib/action_view.rb:97 → 110`   |
|  +2.3% | +42.554 KiB |        100.0% | 1.81 MiB → 1.85 MiB | `Array#each`                      | `<unknown>`                                          |
|  +0.2% |      +728 B | 21.2% → 20.7% |   393 KiB → 394 KiB | `ActiveModel.eager_load!`         | `gem:activemodel-8.1.4:lib/active_model.rb:82`       |
|  +0.2% |      +508 B | 16.9% → 16.5% |             313 KiB | `ActionView::Helpers.eager_load!` | `gem:actionview-8.1.4:lib/action_view/helpers.rb:35` |
|  -0.1% |      -380 B | 15.3% → 14.9% |             283 KiB | `ActiveSupport.eager_load!`       | `gem:activesupport-8.1.4:lib/active_support.rb:98`   |

##### `Monitor#synchronize` (`<unknown>`)

| Change |       Delta |             % |           Size | Caller                                                     | Location                                                         |
| -----: | ----------: | ------------: | -------------: | ---------------------------------------------------------- | ---------------------------------------------------------------- |
|    new | +39.389 KiB | 0.0% → 100.0% | 0 B → 39.4 KiB | `Rails::Application::RoutesReloader#execute_unless_loaded` | `gem:railties-8.1.4:lib/rails/application/routes_reloader.rb:50` |
|    new | +39.194 KiB |  0.0% → 99.5% | 0 B → 39.2 KiB | `Rails::Application::RoutesReloader#execute`               | `gem:railties-8.1.4:lib/rails/application/routes_reloader.rb:43` |
|    new | +37.241 KiB |  0.0% → 94.5% | 0 B → 37.2 KiB | `Rails::Application::RoutesReloader#reload!`               | `gem:railties-8.1.4:lib/rails/application/routes_reloader.rb:30` |

##### `ActionView::Template::Handlers.extended` (`gem:actionview-8.1.4:lib/action_view/template/handlers.rb:12`)

| Change |       Delta |      % |              Size | Caller          | Location    |
| -----: | ----------: | -----: | ----------------: | --------------- | ----------- |
| +25.5% | +37.186 KiB | 100.0% | 146 KiB → 183 KiB | `Kernel#extend` | `<unknown>` |

##### `Kernel#extend` (`<unknown>`)

|  Change |       Delta |             % |               Size | Caller                                   | Location                                                        |
| ------: | ----------: | ------------: | -----------------: | ---------------------------------------- | --------------------------------------------------------------- |
|  +25.4% | +37.186 KiB | 47.8% → 53.5% |  146 KiB → 183 KiB | `<class:Template>`                       | `gem:actionview-8.1.4:lib/action_view/template.rb:7`            |
| removed |  -1.679 KiB |   0.5% → 0.0% |     1.68 KiB → 0 B | `<module:Live>`                          | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:91` |
|     new |  +1.062 KiB |   0.0% → 0.3% |     0 B → 1.06 KiB | `<module:MountedHelpers>`                | `gem:railties-8.1.4:lib/rails/engine/lazy_route_set.rb:45`      |
|   -0.7% |       -80 B |   3.6% → 3.2% |  11.1 KiB → 11 KiB | `ActiveSupport::Concern#append_features` | `gem:activesupport-8.1.4:lib/active_support/concern.rb:129`     |
|   -3.4% |       -80 B |   0.8% → 0.6% | 2.3 KiB → 2.23 KiB | `<module:Helpers>`                       | `gem:actionview-8.1.4:lib/action_view/helpers.rb:30`            |

##### `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/template/handlers/erb.rb`)

| Change |       Delta |      % |               Size | Caller           | Location    |
| -----: | ----------: | -----: | -----------------: | ---------------- | ----------- |
| +30.7% | +29.506 KiB | 100.0% | 96.2 KiB → 126 KiB | `Kernel.require` | `<unknown>` |

##### `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/template.rb`)

| Change |      Delta |      % |              Size | Caller           | Location    |
| -----: | ---------: | -----: | ----------------: | ---------------- | ----------- |
| +16.4% | +29.03 KiB | 100.0% | 177 KiB → 206 KiB | `Kernel.require` | `<unknown>` |

##### `Hash#each_key` (`<unknown>`)

| Change |      Delta |      % |                Size | Caller     | Location                    |
| -----: | ---------: | -----: | ------------------: | ---------- | --------------------------- |
|  +0.7% | +8.035 KiB | 100.0% | 1.16 MiB → 1.17 MiB | `Set#each` | `rubylib:3.4.11:set.rb:502` |

##### `BasicObject#instance_eval` (`<unknown>`)

| Change |  Delta |             % |                Size | Caller                     | Location                                      |
| -----: | -----: | ------------: | ------------------: | -------------------------- | --------------------------------------------- |
| +20.3% | +8 KiB | 97.4% → 97.8% | 39.4 KiB → 47.4 KiB | `Rails::Railtie#configure` | `gem:railties-8.1.4:lib/rails/railtie.rb:254` |

##### `Module#attr_accessor` (`<unknown>`)

|   Change |      Delta |            % |             Size | Caller                  | Location                                                         |
| -------: | ---------: | -----------: | ---------------: | ----------------------- | ---------------------------------------------------------------- |
| +1491.3% | +8.039 KiB | 1.0% → 14.1% | 552 B → 8.58 KiB | `<class:LookupContext>` | `gem:actionview-8.1.4:lib/action_view/lookup_context.rb:15`      |
|  removed |     -296 B |  0.5% → 0.0% |      296 B → 0 B | `<class:Buffer>`        | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:193` |
|  removed |     -256 B |  0.5% → 0.0% |      256 B → 0 B | `singleton class`       | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:196` |
|  removed |     -216 B |  0.4% → 0.0% |      216 B → 0 B | `<module:ActionView>`   | `gem:actionview-8.1.3.1:lib/action_view.rb:32`                   |

##### `Kernel#singleton_class` (`<unknown>`)

| Change |      Delta |             % |                Size | Caller                                   | Location                                                               |
| -----: | ---------: | ------------: | ------------------: | ---------------------------------------- | ---------------------------------------------------------------------- |
|  +6.1% | +1.437 KiB | 65.5% → 67.0% | 23.5 KiB → 24.9 KiB | `ActiveSupport::ClassAttribute.redefine` | `gem:activesupport-8.1.4:lib/active_support/class_attribute.rb:6`      |
| -20.0% |      -80 B |   1.1% → 0.8% |       400 B → 320 B | `<module:Enumerable>`                    | `gem:activesupport-8.1.4:lib/active_support/core_ext/enumerable.rb:18` |

##### `Class#new` (`<unknown>`)

| Change |  Delta |           % |                Size | Caller                                                | Location                                                |
| -----: | -----: | ----------: | ------------------: | ----------------------------------------------------- | ------------------------------------------------------- |
|  +1.1% | +800 B | 2.2% → 2.3% |   72.2 KiB → 73 KiB | `Rails::Initializable::Collection#initialize`         | `gem:railties-8.1.4:lib/rails/initializable.rb:43`      |
|  +0.1% | +644 B |       25.9% |   840 KiB → 841 KiB | `Rails::Engine#config`                                | `gem:railties-8.1.4:lib/rails/engine.rb:551`            |
|  +0.6% | +640 B |        3.1% |   101 KiB → 102 KiB | `Set#initialize`                                      | `rubylib:3.4.11:set.rb:243`                             |
|  +1.1% | +400 B |        1.1% | 34.7 KiB → 35.1 KiB | `Rails::Initializable::ClassMethods#initializers_for` | `gem:railties-8.1.4:lib/rails/initializable.rb:126`     |
| +93.3% | +224 B |       <0.1% |       240 B → 464 B | `Rails::Application#routes_reloader`                  | `gem:railties-8.1.4:lib/rails/application.rb:421 → 417` |

##### `Module#define_method` (`<unknown>`)

| Change |  Delta |             % |                Size | Caller                                          | Location                                                           |
| -----: | -----: | ------------: | ------------------: | ----------------------------------------------- | ------------------------------------------------------------------ |
|  +1.9% | +720 B | 35.4% → 35.8% | 37.5 KiB → 38.2 KiB | `ActiveSupport::ClassAttribute.redefine_method` | `gem:activesupport-8.1.4:lib/active_support/class_attribute.rb:26` |
|    new |  +48 B |  0.0% → <0.1% |          0 B → 48 B | `<module:AttributeMethods>`                     | `gem:activemodel-8.1.4:lib/active_model/attribute_methods.rb:64`   |

##### `Method#to_proc` (`<unknown>`)

| Change |  Delta |      % |                Size | Caller       | Location    |
| -----: | -----: | -----: | ------------------: | ------------ | ----------- |
|  +1.5% | +400 B | 100.0% | 25.8 KiB → 26.2 KiB | `Array#each` | `<unknown>` |

##### `Module#attr_reader` (`<unknown>`)

| Change |  Delta |           % |          Size | Caller                   | Location                                                                    |
| -----: | -----: | ----------: | ------------: | ------------------------ | --------------------------------------------------------------------------- |
|    new | +264 B | 0.0% → 0.4% |   0 B → 264 B | `<class:RubyTracker>`    | `gem:actionview-8.1.4:lib/action_view/dependency_tracker/ruby_tracker.rb:5` |
| -25.0% |  -88 B | 0.6% → 0.4% | 352 B → 264 B | `<class:RoutesReloader>` | `gem:railties-8.1.4:lib/rails/application/routes_reloader.rb:6 → 7`         |
|    new |  +88 B | 0.0% → 0.1% |    0 B → 88 B | `<module:ActionView>`    | `gem:actionview-8.1.4:lib/action_view.rb:32`                                |

##### `Module#alias_method` (`<unknown>`)

| Change | Delta |           % |                Size | Caller                                  | Location                                                                          |
| -----: | ----: | ----------: | ------------------: | --------------------------------------- | --------------------------------------------------------------------------------- |
|  +7.1% | +80 B | 4.6% → 4.9% | 1.09 KiB → 1.17 KiB | `Module#silence_redefinition_of_method` | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/redefine_method.rb:7` |
| +10.0% | +48 B | 2.0% → 2.2% |       480 B → 528 B | `<class:HashWithIndifferentAccess>`     | `gem:activesupport-8.1.4:lib/active_support/hash_with_indifferent_access.rb:55`   |

##### `Enumerable#map` (`<unknown>`)

| Change | Delta |             % |                Size | Caller                                                | Location                                            |
| -----: | ----: | ------------: | ------------------: | ----------------------------------------------------- | --------------------------------------------------- |
|  +1.3% | +80 B | 10.9% → 11.0% | 6.21 KiB → 6.29 KiB | `Rails::Initializable::ClassMethods#initializers_for` | `gem:railties-8.1.4:lib/rails/initializable.rb:126` |
|  +1.4% | +80 B |  9.8% → 10.0% |  5.63 KiB → 5.7 KiB | `Array#each`                                          | `<unknown>`                                         |

##### `Array#collect` (`<unknown>`)

| Change | Delta |             % |       Size | Caller                                        | Location                                                                |
| -----: | ----: | ------------: | ---------: | --------------------------------------------- | ----------------------------------------------------------------------- |
|    new | +40 B | 0.0% → 100.0% | 0 B → 40 B | `Nokogiri::VersionInfo#loaded_libxml_version` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/version/info.rb:26` |

##### `Hash#include?` (`<unknown>`)

| Change | Delta |             % |       Size | Caller                                         | Location                           |
| -----: | ----: | ------------: | ---------: | ---------------------------------------------- | ---------------------------------- |
|    new | +40 B | 0.0% → 100.0% | 0 B → 40 B | `TSort.each_strongly_connected_component_from` | `gem:tsort-0.2.0:lib/tsort.rb:411` |

##### `<module:ActionView>` (`gem:actionview-8.1.4:lib/action_view/template.rb:5`)

| Change |      Delta |      % |              Size | Caller             | Location                                           |
| -----: | ---------: | -----: | ----------------: | ------------------ | -------------------------------------------------- |
| +16.4% | +29.03 KiB | 100.0% | 177 KiB → 206 KiB | `<top (required)>` | `gem:actionview-8.1.4:lib/action_view/template.rb` |

##### `<class:Template>` (`gem:actionview-8.1.4:lib/action_view/template.rb:7`)

| Change |      Delta |      % |              Size | Caller                | Location                                             |
| -----: | ---------: | -----: | ----------------: | --------------------- | ---------------------------------------------------- |
| +16.8% | +29.03 KiB | 100.0% | 173 KiB → 202 KiB | `<module:ActionView>` | `gem:actionview-8.1.4:lib/action_view/template.rb:5` |

##### `block in <class:Railtie>` (`gem:actionview-8.1.4:lib/action_view/railtie.rb:105`)

| Change |       Delta |             % |           Size | Caller                      | Location    |
| -----: | ----------: | ------------: | -------------: | --------------------------- | ----------- |
|    new | +12.625 KiB | 0.0% → 100.0% | 0 B → 12.6 KiB | `BasicObject#instance_exec` | `<unknown>` |

##### `block in <module:Finisher>` (`gem:railties-8.1.4:lib/rails/application/finisher.rb:159`)

| Change |      Delta |      % |                Size | Caller                      | Location    |
| -----: | ---------: | -----: | ------------------: | --------------------------- | ----------- |
| +14.0% | +8.882 KiB | 100.0% | 63.2 KiB → 72.1 KiB | `BasicObject#instance_exec` | `<unknown>` |

##### `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`)

|  Change |        Delta |             % |                Size | Caller                                                | Location                                                        |
| ------: | -----------: | ------------: | ------------------: | ----------------------------------------------------- | --------------------------------------------------------------- |
| removed |   -3.713 MiB |  25.3% → 0.0% |      3.71 MiB → 0 B | `<top (required)>`                                    | `gem:railties-8.1.3.1:lib/rails/source_annotation_extractor.rb` |
|  -90.4% |   -3.712 MiB |  28.0% → 3.7% |  4.11 MiB → 403 KiB | `<top (required)>`                                    | `gem:railties-8.1.4:lib/rails/application/configuration.rb`     |
|  -87.9% |   -3.712 MiB |  28.8% → 4.8% |  4.22 MiB → 524 KiB | `Rails::Application#config`                           | `gem:railties-8.1.4:lib/rails/application.rb:453 → 449`         |
|  -14.2% | -251.057 KiB | 11.7% → 13.9% | 1.72 MiB → 1.48 MiB | `<top (required)>`                                    | `app/controllers/application_controller.rb`                     |
|  -82.4% | -234.789 KiB |   1.9% → 0.5% |  285 KiB → 50.3 KiB | `ActionView::PathRegistry.cast_file_system_resolvers` | `gem:actionview-8.1.4:lib/action_view/path_registry.rb:22`      |

##### `<module:App>` (`config/application.rb:21`)

| Change |     Delta |      % |                Size | Caller             | Location                |
| -----: | --------: | -----: | ------------------: | ------------------ | ----------------------- |
| -45.0% | -3.72 MiB | 100.0% | 8.27 MiB → 4.55 MiB | `<top (required)>` | `config/application.rb` |

##### `<class:Application>` (`config/application.rb:22`)

| Change |     Delta |      % |                Size | Caller         | Location                   |
| -----: | --------: | -----: | ------------------: | -------------- | -------------------------- |
| -45.0% | -3.72 MiB | 100.0% | 8.26 MiB → 4.54 MiB | `<module:App>` | `config/application.rb:21` |

##### `Rails::Railtie.config` (`gem:railties-8.1.4:lib/rails/railtie.rb:145`)

| Change |      Delta |             % |                 Size | Caller                | Location                                                        |
| -----: | ---------: | ------------: | -------------------: | --------------------- | --------------------------------------------------------------- |
| -78.9% | -3.712 MiB | 80.8% → 47.2% | 4.71 MiB → 1,019 KiB | `<class:Application>` | `config/application.rb:22`                                      |
|  -0.9% |  -7.41 KiB | 14.6% → 40.0% |    870 KiB → 862 KiB | `<class:Railtie>`     | `gem:actionview-8.1.4:lib/action_view/railtie.rb:8`             |
|    ~0% |       -6 B |  4.6% → 12.8% |              276 KiB | `<class:Railtie>`     | `gem:activesupport-8.1.4:lib/active_support/i18n_railtie.rb:10` |

##### `<top (required)>` (`gem:railties-8.1.4:lib/rails/source_annotation_extractor.rb`)

| Change |      Delta |      % |                Size | Caller           | Location    |
| -----: | ---------: | -----: | ------------------: | ---------------- | ----------- |
| -99.7% | -3.713 MiB | 100.0% | 3.73 MiB → 13.3 KiB | `Kernel.require` | `<unknown>` |

##### `<top (required)>` (`gem:railties-8.1.4:lib/rails/application/configuration.rb`)

| Change |      Delta |      % |               Size | Caller           | Location    |
| -----: | ---------: | -----: | -----------------: | ---------------- | ----------- |
| -89.9% | -3.712 MiB | 100.0% | 4.13 MiB → 429 KiB | `Kernel.require` | `<unknown>` |

##### `Rails::Application#config` (`gem:railties-8.1.4:lib/rails/application.rb:449`)

| Change |      Delta |      % |               Size | Caller                  | Location                                      |
| -----: | ---------: | -----: | -----------------: | ----------------------- | --------------------------------------------- |
| -87.8% | -3.712 MiB | 100.0% | 4.23 MiB → 528 KiB | `Rails::Railtie.config` | `gem:railties-8.1.4:lib/rails/railtie.rb:145` |

##### `Array#each` (`<unknown>`)

| Change |        Delta |             % |                Size | Caller                                        | Location                                                                 |
| -----: | -----------: | ------------: | ------------------: | --------------------------------------------- | ------------------------------------------------------------------------ |
|  -4.4% | -368.705 KiB | 90.0% → 89.6% | 8.24 MiB → 7.88 MiB | `Rails::Initializable::Collection#each`       | `gem:railties-8.1.4:lib/rails/initializable.rb:58`                       |
| -13.9% | -251.057 KiB | 19.2% → 17.2% | 1.76 MiB → 1.51 MiB | `Zeitwerk::Registry::Loaders#each`            | `gem:zeitwerk-2.8.3:lib/zeitwerk/registry/loaders.rb:9`                  |
| -13.9% | -251.057 KiB | 19.2% → 17.2% | 1.76 MiB → 1.51 MiB | `Zeitwerk::Loader::FileSystem#ls`             | `gem:zeitwerk-2.8.3:lib/zeitwerk/loader/file_system.rb:30`               |
| -44.9% | -235.431 KiB |   5.6% → 3.2% |   524 KiB → 289 KiB | `ActiveSupport::LazyLoadHooks#run_load_hooks` | `gem:activesupport-8.1.4:lib/active_support/lazy_load_hooks.rb:75`       |
|  +2.3% |  +42.554 KiB | 19.8% → 21.1% | 1.81 MiB → 1.85 MiB | `ActiveSupport::Autoload#eager_load!`         | `gem:activesupport-8.1.4:lib/active_support/dependencies/autoload.rb:65` |

##### `Rails::Initializable::Initializer#run` (`gem:railties-8.1.4:lib/rails/initializable.rb:23`)

| Change |        Delta |      % |                Size | Caller                                  | Location                                            |
| -----: | -----------: | -----: | ------------------: | --------------------------------------- | --------------------------------------------------- |
|  -4.4% | -368.822 KiB | 100.0% | 8.23 MiB → 7.87 MiB | `Rails::Initializable#run_initializers` | `gem:railties-8.1.4:lib/rails/initializable.rb:100` |

##### `BasicObject#instance_exec` (`<unknown>`)

| Change |        Delta |      % |                Size | Caller                                  | Location                                           |
| -----: | -----------: | -----: | ------------------: | --------------------------------------- | -------------------------------------------------- |
|  -4.4% | -368.822 KiB | 100.0% | 8.23 MiB → 7.87 MiB | `Rails::Initializable::Initializer#run` | `gem:railties-8.1.4:lib/rails/initializable.rb:23` |

##### `TSort#tsort_each` (`gem:tsort-0.2.0:lib/tsort.rb:205`)

| Change |        Delta |      % |                Size | Caller                                  | Location                                            |
| -----: | -----------: | -----: | ------------------: | --------------------------------------- | --------------------------------------------------- |
|  -4.4% | -368.783 KiB | 100.0% | 8.23 MiB → 7.87 MiB | `Rails::Initializable#run_initializers` | `gem:railties-8.1.4:lib/rails/initializable.rb:100` |

##### `TSort.tsort_each` (`gem:tsort-0.2.0:lib/tsort.rb:226`)

| Change |        Delta |      % |                Size | Caller                                    | Location                           |
| -----: | -----------: | -----: | ------------------: | ----------------------------------------- | ---------------------------------- |
|  -4.4% | -368.822 KiB | 100.0% | 8.23 MiB → 7.87 MiB | `TSort.each_strongly_connected_component` | `gem:tsort-0.2.0:lib/tsort.rb:345` |
|  -4.4% | -368.783 KiB | 100.0% | 8.23 MiB → 7.87 MiB | `TSort#tsort_each`                        | `gem:tsort-0.2.0:lib/tsort.rb:205` |

##### `TSort.each_strongly_connected_component` (`gem:tsort-0.2.0:lib/tsort.rb:345`)

| Change |        Delta |      % |                Size | Caller                                         | Location                           |
| -----: | -----------: | -----: | ------------------: | ---------------------------------------------- | ---------------------------------- |
|  -4.4% | -368.822 KiB | 100.0% | 8.23 MiB → 7.87 MiB | `TSort.each_strongly_connected_component_from` | `gem:tsort-0.2.0:lib/tsort.rb:411` |
|  -4.4% | -368.783 KiB | 100.0% | 8.23 MiB → 7.87 MiB | `Array#each`                                   | `<unknown>`                        |
|  -4.4% | -368.783 KiB | 100.0% | 8.23 MiB → 7.87 MiB | `TSort.tsort_each`                             | `gem:tsort-0.2.0:lib/tsort.rb:226` |

##### `Method#call` (`<unknown>`)

| Change |        Delta |             % |                Size | Caller                                         | Location                           |
| -----: | -----------: | ------------: | ------------------: | ---------------------------------------------- | ---------------------------------- |
|  -4.4% | -368.783 KiB |        100.0% | 8.23 MiB → 7.87 MiB | `TSort.each_strongly_connected_component`      | `gem:tsort-0.2.0:lib/tsort.rb:345` |
|  +0.7% |   +8.035 KiB | 14.0% → 14.8% |            1.16 MiB | `TSort.each_strongly_connected_component_from` | `gem:tsort-0.2.0:lib/tsort.rb:411` |

##### `TSort.each_strongly_connected_component_from` (`gem:tsort-0.2.0:lib/tsort.rb:411`)

| Change |        Delta |             % |                Size | Caller                                         | Location                           |
| -----: | -----------: | ------------: | ------------------: | ---------------------------------------------- | ---------------------------------- |
|  -4.4% | -368.783 KiB |        100.0% | 8.23 MiB → 7.87 MiB | `TSort.each_strongly_connected_component`      | `gem:tsort-0.2.0:lib/tsort.rb:345` |
|  +0.7% |   +8.035 KiB | 14.0% → 14.8% |            1.16 MiB | `TSort.each_strongly_connected_component_from` | `gem:tsort-0.2.0:lib/tsort.rb:411` |
|  +0.7% |   +8.035 KiB | 14.0% → 14.8% |            1.16 MiB | `Hash#each_key`                                | `<unknown>`                        |

##### `Rails::Initializable::Collection#each` (`gem:railties-8.1.4:lib/rails/initializable.rb:58`)

| Change |        Delta |     % |                Size | Caller           | Location    |
| -----: | -----------: | ----: | ------------------: | ---------------- | ----------- |
|  -4.4% | -368.783 KiB | 99.9% | 8.23 MiB → 7.87 MiB | `Method#call`    | `<unknown>` |
|  +1.5% |        +80 B |  0.1% | 5.27 KiB → 5.35 KiB | `Enumerable#map` | `<unknown>` |

##### `Rails::Application#initialize!` (`gem:railties-8.1.4:lib/rails/application.rb:436`)

| Change |        Delta |      % |                Size | Caller             | Location                |
| -----: | -----------: | -----: | ------------------: | ------------------ | ----------------------- |
|  -4.3% | -368.275 KiB | 100.0% | 8.44 MiB → 8.08 MiB | `<top (required)>` | `config/environment.rb` |

##### `Rails::Initializable#run_initializers` (`gem:railties-8.1.4:lib/rails/initializable.rb:100`)

| Change |        Delta |             % |                Size | Caller                           | Location                                                |
| -----: | -----------: | ------------: | ------------------: | -------------------------------- | ------------------------------------------------------- |
|  -4.4% | -368.822 KiB | 97.6% → 97.5% | 8.23 MiB → 7.87 MiB | `TSort.tsort_each`               | `gem:tsort-0.2.0:lib/tsort.rb:226`                      |
|  -4.3% | -368.275 KiB |        100.0% | 8.43 MiB → 8.08 MiB | `Rails::Application#initialize!` | `gem:railties-8.1.4:lib/rails/application.rb:440 → 436` |

##### `<class:Base>` (`gem:actionpack-8.1.4:lib/action_controller/base.rb:208`)

| Change |        Delta |      % |               Size | Caller                      | Location                                                |
| -----: | -----------: | -----: | -----------------: | --------------------------- | ------------------------------------------------------- |
| -17.6% | -261.612 KiB | 100.0% | 1.45 MiB → 1.2 MiB | `<module:ActionController>` | `gem:actionpack-8.1.4:lib/action_controller/base.rb:10` |

##### `<module:ActionController>` (`gem:actionpack-8.1.4:lib/action_controller/base.rb:10`)

| Change |        Delta |      % |                Size | Caller             | Location                                             |
| -----: | -----------: | -----: | ------------------: | ------------------ | ---------------------------------------------------- |
| -16.1% | -261.383 KiB | 100.0% | 1.58 MiB → 1.33 MiB | `<top (required)>` | `gem:actionpack-8.1.4:lib/action_controller/base.rb` |

##### `Hash#each` (`<unknown>`)

|  Change |        Delta |             % |                Size | Caller                                                   | Location                                                             |
| ------: | -----------: | ------------: | ------------------: | -------------------------------------------------------- | -------------------------------------------------------------------- |
|  -13.9% | -251.057 KiB | 92.5% → 91.4% | 1.76 MiB → 1.51 MiB | `Zeitwerk::Loader::EagerLoad#eager_load`                 | `gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:10`            |
|   -0.1% |        -80 B |   5.9% → 6.8% |             115 KiB | `I18n::Railtie.initialize_i18n`                          | `gem:activesupport-8.1.4:lib/active_support/i18n_railtie.rb:36`      |
| removed |        -40 B |  <0.1% → 0.0% |          40 B → 0 B | `block (2 levels) in <class:Railtie>`                    | `gem:actionview-8.1.3.1:lib/action_view/railtie.rb:85`               |
|   +2.0% |        +40 B |          0.1% | 1.99 KiB → 2.03 KiB | `ActionDispatch::Journey::GTG::Builder#transition_table` | `gem:actionpack-8.1.4:lib/action_dispatch/journey/gtg/builder.rb:21` |
|     new |        +40 B |  0.0% → <0.1% |          0 B → 40 B | `block (2 levels) in <class:Railtie>`                    | `gem:actionview-8.1.4:lib/action_view/railtie.rb:81`                 |

##### `Thread::Mutex#synchronize` (`<unknown>`)

| Change |        Delta |             % |                Size | Caller                                                | Location                                                   |
| -----: | -----------: | ------------: | ------------------: | ----------------------------------------------------- | ---------------------------------------------------------- |
| -13.9% | -251.057 KiB | 54.3% → 50.6% | 1.76 MiB → 1.51 MiB | `Zeitwerk::Loader::EagerLoad#eager_load`              | `gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:10`  |
| -82.0% | -234.867 KiB |   8.6% → 1.7% |  287 KiB → 51.7 KiB | `ActionView::PathRegistry.cast_file_system_resolvers` | `gem:actionview-8.1.4:lib/action_view/path_registry.rb:22` |
|    ~0% |        -40 B |   5.3% → 5.7% |             176 KiB | `TZInfo::DataSource.get`                              | `gem:tzinfo-2.0.6:lib/tzinfo/data_source.rb:42`            |
|    ~0% |        +12 B | 40.0% → 43.3% |            1.29 MiB | `Rails::Engine#app`                                   | `gem:railties-8.1.4:lib/rails/engine.rb:515`               |

##### `Array#map` (`<unknown>`)

| Change |        Delta |             % |                Size | Caller                                                | Location                                                              |
| -----: | -----------: | ------------: | ------------------: | ----------------------------------------------------- | --------------------------------------------------------------------- |
| -82.0% | -234.867 KiB | 92.8% → 70.0% |  286 KiB → 51.6 KiB | `ActionView::PathRegistry.cast_file_system_resolvers` | `gem:actionview-8.1.4:lib/action_view/path_registry.rb:22`            |
|  -1.9% |        -40 B |   0.7% → 2.8% | 2.07 KiB → 2.03 KiB | `<class:RemoteIp>`                                    | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/remote_ip.rb:33` |

##### `Module#class_eval` (`<unknown>`)

| Change |        Delta |             % |                Size | Caller                                      | Location                                                                      |
| -----: | -----------: | ------------: | ------------------: | ------------------------------------------- | ----------------------------------------------------------------------------- |
| -65.9% | -234.923 KiB |  22.8% → 9.1% |   357 KiB → 122 KiB | `ActiveSupport::LazyLoadHooks#execute_hook` | `gem:activesupport-8.1.4:lib/active_support/lazy_load_hooks.rb:91`            |
|  -3.6% |  -18.875 KiB | 33.0% → 37.3% |   517 KiB → 498 KiB | `ActiveSupport::Concern#append_features`    | `gem:activesupport-8.1.4:lib/active_support/concern.rb:129`                   |
|  -9.5% |   -8.039 KiB |   5.4% → 5.7% | 84.4 KiB → 76.4 KiB | `block in <class:ParseOptions>`             | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/parse_options.rb:173` |
| +72.2% |   +8.039 KiB |   0.7% → 1.4% | 11.1 KiB → 19.2 KiB | `block in <class:LogSubscriber>`            | `gem:actionpack-8.1.4:lib/action_controller/log_subscriber.rb:92`             |
|    ~0% |        -40 B | 11.8% → 13.8% |             185 KiB | `Class#class_attribute`                     | `gem:activesupport-8.1.4:lib/active_support/core_ext/class/attribute.rb:86`   |

##### `Module#const_get` (`<unknown>`)

| Change |        Delta |             % |                Size | Caller                                  | Location                                                                 |
| -----: | -----------: | ------------: | ------------------: | --------------------------------------- | ------------------------------------------------------------------------ |
| -13.9% | -251.057 KiB | 40.6% → 36.6% | 1.76 MiB → 1.51 MiB | `Zeitwerk::Cref#get`                    | `gem:zeitwerk-2.8.3:lib/zeitwerk/cref.rb:61`                             |
|  +2.3% |  +42.554 KiB | 41.8% → 44.9% | 1.81 MiB → 1.85 MiB | `ActiveSupport::Autoload#eager_load!`   | `gem:activesupport-8.1.4:lib/active_support/dependencies/autoload.rb:65` |
|    ~0% |       +168 B | 17.6% → 18.5% |             780 KiB | `ActionDispatch::Session.resolve_store` | `gem:actionpack-8.1.4:lib/action_dispatch.rb:113`                        |

##### `Kernel.require` (`<unknown>`)

| Change |       Delta |      % |     Size | Caller             | Location                            |
| -----: | ----------: | -----: | -------: | ------------------ | ----------------------------------- |
|  -0.1% | -25.161 KiB | 100.0% | 28.9 MiB | `#replace_require` | `rubylib:3.4.11:bundled_gems.rb:73` |

##### `Module#include` (`<unknown>`)

|  Change |       Delta |             % |                Size | Caller                                   | Location                                                                |
| ------: | ----------: | ------------: | ------------------: | ---------------------------------------- | ----------------------------------------------------------------------- |
|  -20.8% | -27.116 KiB | 19.9% → 16.2% |   130 KiB → 103 KiB | `ActiveSupport::Concern#append_features` | `gem:activesupport-8.1.4:lib/active_support/concern.rb:129`             |
|   -5.0% | -18.883 KiB | 57.4% → 56.2% |   376 KiB → 357 KiB | `<class:Base>`                           | `gem:actionpack-8.1.4:lib/action_controller/base.rb:208`                |
|   -2.2% |      -240 B |          1.6% | 10.5 KiB → 10.3 KiB | `<class:Base>`                           | `gem:actionview-8.1.4:lib/action_view/base.rb:158`                      |
|   +0.2% |      +168 B | 15.2% → 15.6% | 99.3 KiB → 99.4 KiB | `<class:PartialRenderer>`                | `gem:actionview-8.1.4:lib/action_view/renderer/partial_renderer.rb:236` |
| removed |      -160 B |  <0.1% → 0.0% |         160 B → 0 B | `<class:Buffer>`                         | `gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb:193`        |

##### `Module#class_variable_set` (`<unknown>`)

| Change |      Delta |             % |                Size | Caller                | Location                                                                               |
| -----: | ---------: | ------------: | ------------------: | --------------------- | -------------------------------------------------------------------------------------- |
| -65.8% | -8.117 KiB | 99.4% → 98.2% | 12.3 KiB → 4.22 KiB | `Module#mattr_reader` | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:55` |

##### `Module#module_eval` (`<unknown>`)

| Change |      Delta |             % |              Size | Caller                               | Location                                                                                |
| -----: | ---------: | ------------: | ----------------: | ------------------------------------ | --------------------------------------------------------------------------------------- |
|  -1.7% | -1.335 KiB |   8.8% → 8.7% | 77 KiB → 75.7 KiB | `Module#mattr_writer`                | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:121` |
|  -1.5% | -1.242 KiB |   9.6% → 9.5% | 84 KiB → 82.8 KiB | `Module#mattr_reader`                | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:55`  |
|    ~0% |      -80 B | 51.0% → 51.2% |           447 KiB | `ActiveSupport::Delegation.generate` | `gem:activesupport-8.1.4:lib/active_support/delegation.rb:21`                           |

##### `Module#extend_object` (`<unknown>`)

| Change |  Delta |      % |              Size | Caller          | Location    |
| -----: | -----: | -----: | ----------------: | --------------- | ----------- |
|  -0.5% | -800 B | 100.0% | 151 KiB → 150 KiB | `Kernel#extend` | `<unknown>` |

##### `Module#module_function` (`<unknown>`)

| Change | Delta |           % |          Size | Caller               | Location                                                        |
| -----: | ----: | ----------: | ------------: | -------------------- | --------------------------------------------------------------- |
|  -8.1% | -80 B | 9.7% → 9.1% | 984 B → 904 B | `<module:Util>`      | `gem:erb-6.1.0:lib/erb/util.rb:34`                              |
| -10.8% | -80 B | 7.3% → 6.7% | 744 B → 664 B | `<module:TagHelper>` | `gem:actionview-8.1.4:lib/action_view/helpers/tag_helper.rb:16` |
|  -7.8% | -40 B | 5.0% → 4.7% | 512 B → 472 B | `<module:Erubi>`     | `gem:erubi-1.13.1:lib/erubi.rb:3`                               |

##### `Module#append_features` (`<unknown>`)

| Change |  Delta |     % |                Size | Caller                                   | Location                                                    |
| -----: | -----: | ----: | ------------------: | ---------------------------------------- | ----------------------------------------------------------- |
|  -0.2% | -112 B | 76.6% | 69.8 KiB → 69.7 KiB | `Module#include`                         | `<unknown>`                                                 |
|  -0.2% |  -48 B | 22.2% | 20.3 KiB → 20.2 KiB | `ActiveSupport::Concern#append_features` | `gem:activesupport-8.1.4:lib/active_support/concern.rb:129` |

##### `IO.open` (`<unknown>`)

| Change |  Delta |             % |                Size | Caller                                     | Location                                                         |
| -----: | -----: | ------------: | ------------------: | ------------------------------------------ | ---------------------------------------------------------------- |
|  -0.8% | -120 B | 37.5% → 37.3% | 14.4 KiB → 14.3 KiB | `TZInfo::DataSources::ZoneinfoReader#read` | `gem:tzinfo-2.0.6:lib/tzinfo/data_sources/zoneinfo_reader.rb:41` |
|  -0.2% |  -40 B | 62.2% → 62.3% |   24 KiB → 23.9 KiB | `Psych.unsafe_load_file`                   | `rubylib:3.4.11:psych.rb:665`                                    |

##### `#<Class:0x0000ffff9050a830>.lambda` (`<unknown>`)

|  Change |  Delta |           % |        Size | Caller                                                    | Location                                                           |
| ------: | -----: | ----------: | ----------: | --------------------------------------------------------- | ------------------------------------------------------------------ |
| removed | -152 B | 2.7% → 0.0% | 152 B → 0 B | `Rails::Application::RoutesReloader#run_after_load_paths` | `gem:railties-8.1.3.1:lib/rails/application/routes_reloader.rb:67` |

##### `Class#initialize` (`<unknown>`)

| Change |  Delta |      % |                Size | Caller      | Location    |
| -----: | -----: | -----: | ------------------: | ----------- | ----------- |
|  -0.2% | -128 B | 100.0% | 76.8 KiB → 76.7 KiB | `Class#new` | `<unknown>` |

##### `Module#autoload` (`<unknown>`)

|  Change | Delta |           % |          Size | Caller                             | Location                                                                 |
| ------: | ----: | ----------: | ------------: | ---------------------------------- | ------------------------------------------------------------------------ |
|   -0.2% | -40 B |       54.2% |      22.8 KiB | `ActiveSupport::Autoload#autoload` | `gem:activesupport-8.1.4:lib/active_support/dependencies/autoload.rb:30` |
|   -6.5% | -40 B | 1.4% → 1.3% | 616 B → 576 B | `<class:ParseResult>`              | `gem:prism-2.3.0-aarch64-linux-gnu:lib/prism/parse_result.rb:1022`       |
| removed | -40 B | 0.1% → 0.0% |    40 B → 0 B | `<class:ERB>`                      | `gem:actionview-8.1.3.1:lib/action_view/template/handlers/erb.rb:9`      |

##### `Module#attr_writer` (`<unknown>`)

| Change | Delta |           % |         Size | Caller                   | Location                                                            |
| -----: | ----: | ----------: | -----------: | ------------------------ | ------------------------------------------------------------------- |
| -50.0% | -88 B | 2.5% → 1.2% | 176 B → 88 B | `<class:RoutesReloader>` | `gem:railties-8.1.4:lib/rails/application/routes_reloader.rb:6 → 7` |

##### `<top (required)>` (`gem:actionpack-8.1.4:lib/action_controller/base.rb`)

| Change |        Delta |      % |                Size | Caller           | Location    |
| -----: | -----------: | -----: | ------------------: | ---------------- | ----------- |
| -14.4% | -251.094 KiB | 100.0% | 1.71 MiB → 1.46 MiB | `Kernel.require` | `<unknown>` |

##### `Zeitwerk::Registry::Loaders#each` (`gem:zeitwerk-2.8.3:lib/zeitwerk/registry/loaders.rb:9`)

| Change |        Delta |      % |                Size | Caller                            | Location                                        |
| -----: | -----------: | -----: | ------------------: | --------------------------------- | ----------------------------------------------- |
| -13.9% | -251.057 KiB | 100.0% | 1.76 MiB → 1.51 MiB | `Zeitwerk::Loader.eager_load_all` | `gem:zeitwerk-2.8.3:lib/zeitwerk/loader.rb:453` |

##### `Zeitwerk::Loader::FileSystem#ls` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/file_system.rb:30`)

| Change |        Delta |             % |                Size | Caller                                              | Location                                                   |
| -----: | -----------: | ------------: | ------------------: | --------------------------------------------------- | ---------------------------------------------------------- |
| -13.9% | -251.057 KiB |         99.9% | 1.76 MiB → 1.51 MiB | `Array#each`                                        | `<unknown>`                                                |
| -13.9% | -251.057 KiB | 99.9% → 99.8% | 1.76 MiB → 1.51 MiB | `Zeitwerk::Loader::EagerLoad#actual_eager_load_dir` | `gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:162` |

##### `Zeitwerk::Loader.eager_load_all` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader.rb:453`)

| Change |        Delta |      % |                Size | Caller                       | Location                                                  |
| -----: | -----------: | -----: | ------------------: | ---------------------------- | --------------------------------------------------------- |
| -13.9% | -251.057 KiB | 100.0% | 1.76 MiB → 1.51 MiB | `block in <module:Finisher>` | `gem:railties-8.1.4:lib/rails/application/finisher.rb:76` |
| -13.9% | -251.057 KiB | 100.0% | 1.76 MiB → 1.51 MiB | `Array#each`                 | `<unknown>`                                               |

##### `Zeitwerk::Loader::EagerLoad#eager_load` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:10`)

| Change |        Delta |      % |                Size | Caller                            | Location                                        |
| -----: | -----------: | -----: | ------------------: | --------------------------------- | ----------------------------------------------- |
| -13.9% | -251.057 KiB | 100.0% | 1.76 MiB → 1.51 MiB | `Thread::Mutex#synchronize`       | `<unknown>`                                     |
| -13.9% | -251.057 KiB | 100.0% | 1.76 MiB → 1.51 MiB | `Zeitwerk::Loader.eager_load_all` | `gem:zeitwerk-2.8.3:lib/zeitwerk/loader.rb:453` |
| -13.9% | -251.057 KiB | 100.0% | 1.76 MiB → 1.51 MiB | `Hash#each`                       | `<unknown>`                                     |

#### Callees

Callees with the largest change in contribution to each function's total size. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `ActionView.render_tracker=` (`gem:actionview-8.1.4:lib/action_view.rb:97`)

| Change |       Delta |            % |           Size | Callee             | Location                                                |
| -----: | ----------: | -----------: | -------------: | ------------------ | ------------------------------------------------------- |
|    new |  +4.083 MiB | 0.0% → 99.7% | 0 B → 4.08 MiB | `#replace_require` | `rubylib:3.4.11:bundled_gems.rb:73`                     |
|    new | +12.422 KiB |  0.0% → 0.3% | 0 B → 12.4 KiB | `Kernel#require`   | `gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23` |

##### `<module:ActionView>` (`gem:actionview-8.1.4:lib/action_view.rb:32`)

|  Change |      Delta |            % |           Size | Callee                       | Location                                     |
| ------: | ---------: | -----------: | -------------: | ---------------------------- | -------------------------------------------- |
|     new | +4.083 MiB | 0.0% → 99.9% | 0 B → 4.08 MiB | `ActionView.render_tracker=` | `gem:actionview-8.1.4:lib/action_view.rb:97` |
| removed |     -216 B |  6.3% → 0.0% |    216 B → 0 B | `Module#attr_accessor`       | `<unknown>`                                  |
|     new |      +88 B | 0.0% → <0.1% |     0 B → 88 B | `Module#attr_reader`         | `<unknown>`                                  |

##### `<top (required)>` (`gem:actionview-8.1.4:lib/action_view.rb`)

|     Change |       Delta |            % |                Size | Callee                                 | Location                                                           |
| ---------: | ----------: | -----------: | ------------------: | -------------------------------------- | ------------------------------------------------------------------ |
| +123896.3% |  +4.083 MiB | 2.3% → 97.3% | 3.38 KiB → 4.09 MiB | `<module:ActionView>`                  | `gem:actionview-8.1.4:lib/action_view.rb:32`                       |
|     -20.8% | -29.981 KiB | 97.3% → 2.7% |   144 KiB → 114 KiB | `#replace_require`                     | `rubylib:3.4.11:bundled_gems.rb:73`                                |
|      -0.8% |        -4 B | 0.3% → <0.1% |       523 B → 519 B | `ActiveSupport::LazyLoadHooks#on_load` | `gem:activesupport-8.1.4:lib/active_support/lazy_load_hooks.rb:60` |

##### `<top (required)>` (`gem:actionpack-8.1.4:lib/action_controller/railtie.rb`)

|  Change |      Delta |             % |                Size | Callee             | Location                            |
| ------: | ---------: | ------------: | ------------------: | ------------------ | ----------------------------------- |
| +170.9% | +4.049 MiB | 99.5% → 99.8% | 2.37 MiB → 6.42 MiB | `#replace_require` | `rubylib:3.4.11:bundled_gems.rb:73` |

##### `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/railtie.rb`)

|   Change |      Delta |             % |               Size | Callee                | Location                                            |
| -------: | ---------: | ------------: | -----------------: | --------------------- | --------------------------------------------------- |
| +2569.2% | +4.056 MiB | 15.5% → 83.1% | 162 KiB → 4.21 MiB | `#replace_require`    | `rubylib:3.4.11:bundled_gems.rb:73`                 |
|    -0.8% | -6.902 KiB | 84.5% → 16.9% |  883 KiB → 876 KiB | `<module:ActionView>` | `gem:actionview-8.1.4:lib/action_view/railtie.rb:6` |

##### `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb`)

|  Change |        Delta |            % |               Size | Callee                | Location                                                       |
| ------: | -----------: | -----------: | -----------------: | --------------------- | -------------------------------------------------------------- |
|     new |   +3.778 MiB | 0.0% → 92.7% |     0 B → 3.78 MiB | `#replace_require`    | `rubylib:3.4.11:bundled_gems.rb:73`                            |
| +661.6% | +264.237 KiB | 55.8% → 7.3% | 39.9 KiB → 304 KiB | `<module:ActionView>` | `gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb:7` |
| removed |  -31.599 KiB | 44.1% → 0.0% |     31.6 KiB → 0 B | `Kernel#require`      | `gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`        |

##### `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/render_parser.rb`)

|    Change |      Delta |              % |                Size | Callee                | Location                                                  |
| --------: | ---------: | -------------: | ------------------: | --------------------- | --------------------------------------------------------- |
| +15943.7% | +3.721 MiB | 99.8% → 100.0% | 23.9 KiB → 3.74 MiB | `<module:ActionView>` | `gem:actionview-8.1.4:lib/action_view/render_parser.rb:3` |

##### `<module:ActionView>` (`gem:actionview-8.1.4:lib/action_view/render_parser.rb:3`)

|    Change |      Delta |              % |                Size | Callee                  | Location                                                  |
| --------: | ---------: | -------------: | ------------------: | ----------------------- | --------------------------------------------------------- |
| +16251.8% | +3.721 MiB | 98.1% → 100.0% | 23.4 KiB → 3.74 MiB | `<module:RenderParser>` | `gem:actionview-8.1.4:lib/action_view/render_parser.rb:4` |

##### `<module:RenderParser>` (`gem:actionview-8.1.4:lib/action_view/render_parser.rb:4`)

| Change |      Delta |            % |           Size | Callee                    | Location                            |
| -----: | ---------: | -----------: | -------------: | ------------------------- | ----------------------------------- |
|    new | +3.721 MiB | 0.0% → 99.4% | 0 B → 3.72 MiB | `#replace_require`        | `rubylib:3.4.11:bundled_gems.rb:73` |
|  +0.2% |      +40 B | 95.0% → 0.6% |       22.3 KiB | `Kernel#require_relative` | `<unknown>`                         |

##### `<top (required)>` (`config/application.rb`)

| Change |      Delta |             % |                Size | Callee             | Location                            |
| -----: | ---------: | ------------: | ------------------: | ------------------ | ----------------------------------- |
| +33.7% | +4.056 MiB | 58.9% → 77.5% |   12 MiB → 16.1 MiB | `#replace_require` | `rubylib:3.4.11:bundled_gems.rb:73` |
| -45.0% |  -3.72 MiB | 40.5% → 21.9% | 8.27 MiB → 4.55 MiB | `<module:App>`     | `config/application.rb:21`          |

##### `Kernel#require_relative` (`<unknown>`)

| Change |        Delta |             % |                Size | Callee             | Location                                                                  |
| -----: | -----------: | ------------: | ------------------: | ------------------ | ------------------------------------------------------------------------- |
|  +1.6% | +343.114 KiB | 98.4% → 98.6% | 20.4 MiB → 20.8 MiB | `<top (required)>` | `config/application.rb`                                                   |
| +10.5% |   +8.078 KiB |          0.4% |   76.9 KiB → 85 KiB | `<top (required)>` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/extension.rb`         |
|  -1.3% |   -8.039 KiB |          2.9% |   627 KiB → 619 KiB | `<top (required)>` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml.rb`               |
|  -8.8% |   -8.039 KiB |          0.4% | 91.7 KiB → 83.6 KiB | `<top (required)>` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/parse_options.rb` |
|  +2.8% |   +8.039 KiB |          1.4% |   291 KiB → 299 KiB | `<top (required)>` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html4.rb`             |

##### `ActionView::DependencyTracker.register_tracker` (`gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb:24`)

| Change |        Delta |            % |          Size | Callee                                      | Location                                                                                        |
| -----: | -----------: | -----------: | ------------: | ------------------------------------------- | ----------------------------------------------------------------------------------------------- |
|    new | +264.573 KiB | 0.0% → 99.9% | 0 B → 265 KiB | `#replace_require`                          | `rubylib:3.4.11:bundled_gems.rb:73`                                                             |
|    new |        +40 B | 0.0% → <0.1% |    0 B → 40 B | `Concurrent::Collection::MriMapBackend#[]=` | `gem:concurrent-ruby-1.3.8:lib/concurrent-ruby/concurrent/collection/map/mri_map_backend.rb:17` |

##### `<module:ActionView>` (`gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb:7`)

|  Change |        Delta |             % |               Size | Callee                      | Location                                                       |
| ------: | -----------: | ------------: | -----------------: | --------------------------- | -------------------------------------------------------------- |
| +679.4% | +264.221 KiB | 97.4% → 99.7% | 38.9 KiB → 303 KiB | `<class:DependencyTracker>` | `gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb:8` |

##### `<class:DependencyTracker>` (`gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb:8`)

|     Change |        Delta |            % |            Size | Callee                                           | Location                                                                 |
| ---------: | -----------: | -----------: | --------------: | ------------------------------------------------ | ------------------------------------------------------------------------ |
| +105844.9% | +264.612 KiB | 0.6% → 87.4% | 256 B → 265 KiB | `ActionView::DependencyTracker.register_tracker` | `gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb:24`          |
|    removed |   -36.64 KiB | 94.2% → 0.0% |  36.6 KiB → 0 B | `Kernel#require`                                 | `gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`                  |
|        new |  +36.593 KiB | 0.0% → 12.1% |  0 B → 36.6 KiB | `#replace_require`                               | `rubylib:3.4.11:bundled_gems.rb:73`                                      |
|     -38.2% |       -312 B |  2.0% → 0.2% |   816 B → 504 B | `ActiveSupport::Autoload#autoload`               | `gem:activesupport-8.1.4:lib/active_support/dependencies/autoload.rb:30` |

##### `ActiveSupport::Autoload#eager_load!` (`gem:activesupport-8.1.4:lib/active_support/dependencies/autoload.rb:65`)

| Change |       Delta |      % |                Size | Callee             | Location    |
| -----: | ----------: | -----: | ------------------: | ------------------ | ----------- |
|  +2.3% | +42.554 KiB | 100.0% | 1.81 MiB → 1.85 MiB | `Array#each`       | `<unknown>` |
|  +2.3% | +42.554 KiB | 100.0% | 1.81 MiB → 1.85 MiB | `Module#const_get` | `<unknown>` |

##### `Monitor#synchronize` (`<unknown>`)

| Change |       Delta |             % |           Size | Callee                                                     | Location                                                         |
| -----: | ----------: | ------------: | -------------: | ---------------------------------------------------------- | ---------------------------------------------------------------- |
|    new | +39.389 KiB | 0.0% → 100.0% | 0 B → 39.4 KiB | `Rails::Application::RoutesReloader#execute_unless_loaded` | `gem:railties-8.1.4:lib/rails/application/routes_reloader.rb:50` |
|    new | +39.194 KiB |  0.0% → 99.5% | 0 B → 39.2 KiB | `Rails::Application::RoutesReloader#execute`               | `gem:railties-8.1.4:lib/rails/application/routes_reloader.rb:43` |
|    new | +37.241 KiB |  0.0% → 94.5% | 0 B → 37.2 KiB | `Rails::Application::RoutesReloader#reload!`               | `gem:railties-8.1.4:lib/rails/application/routes_reloader.rb:30` |

##### `ActionView::Template::Handlers.extended` (`gem:actionview-8.1.4:lib/action_view/template/handlers.rb:12`)

|  Change |        Delta |            % |          Size | Callee             | Location                                                |
| ------: | -----------: | -----------: | ------------: | ------------------ | ------------------------------------------------------- |
|     new | +182.107 KiB | 0.0% → 99.6% | 0 B → 182 KiB | `#replace_require` | `rubylib:3.4.11:bundled_gems.rb:73`                     |
| removed | -144.569 KiB | 99.3% → 0.0% | 145 KiB → 0 B | `Kernel#require`   | `gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23` |
|  -50.0% |       -160 B |  0.2% → 0.1% | 320 B → 160 B | `Class#new`        | `<unknown>`                                             |

##### `Kernel#extend` (`<unknown>`)

| Change |       Delta |             % |              Size | Callee                                    | Location                                                       |
| -----: | ----------: | ------------: | ----------------: | ----------------------------------------- | -------------------------------------------------------------- |
| +25.5% | +37.186 KiB | 47.5% → 53.3% | 146 KiB → 183 KiB | `ActionView::Template::Handlers.extended` | `gem:actionview-8.1.4:lib/action_view/template/handlers.rb:12` |
|  -0.5% |      -800 B | 49.2% → 43.7% | 151 KiB → 150 KiB | `Module#extend_object`                    | `<unknown>`                                                    |

##### `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/template/handlers/erb.rb`)

| Change |       Delta |              % |                Size | Callee                | Location                                                          |
| -----: | ----------: | -------------: | ------------------: | --------------------- | ----------------------------------------------------------------- |
|    new | +29.934 KiB |   0.0% → 23.8% |      0 B → 29.9 KiB | `#replace_require`    | `rubylib:3.4.11:bundled_gems.rb:73`                               |
|  -0.4% |      -438 B | 100.0% → 76.2% | 96.2 KiB → 95.8 KiB | `<module:ActionView>` | `gem:actionview-8.1.4:lib/action_view/template/handlers/erb.rb:6` |

##### `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/template.rb`)

| Change |      Delta |      % |              Size | Callee                | Location                                             |
| -----: | ---------: | -----: | ----------------: | --------------------- | ---------------------------------------------------- |
| +16.4% | +29.03 KiB | 100.0% | 177 KiB → 206 KiB | `<module:ActionView>` | `gem:actionview-8.1.4:lib/action_view/template.rb:5` |

##### `Hash#each_key` (`<unknown>`)

| Change |      Delta |     % |     Size | Callee                                              | Location                                           |
| -----: | ---------: | ----: | -------: | --------------------------------------------------- | -------------------------------------------------- |
|  +0.7% | +8.035 KiB | 99.6% | 1.16 MiB | `Rails::Initializable::Collection#tsort_each_child` | `gem:railties-8.1.4:lib/rails/initializable.rb:63` |
|  +0.7% | +8.035 KiB | 99.6% | 1.16 MiB | `TSort.each_strongly_connected_component_from`      | `gem:tsort-0.2.0:lib/tsort.rb:411`                 |

##### `BasicObject#instance_eval` (`<unknown>`)

| Change |  Delta |             % |                Size | Callee                      | Location                              |
| -----: | -----: | ------------: | ------------------: | --------------------------- | ------------------------------------- |
| +20.3% | +8 KiB | 97.4% → 97.8% | 39.4 KiB → 47.4 KiB | `block in <top (required)>` | `config/environments/production.rb:3` |

##### `Class#new` (`<unknown>`)

|  Change |  Delta |           % |                Size | Callee                                          | Location                                                              |
| ------: | -----: | ----------: | ------------------: | ----------------------------------------------- | --------------------------------------------------------------------- |
|   +0.1% | +644 B |       25.9% |   840 KiB → 841 KiB | `Rails::Engine::Configuration#initialize`       | `gem:railties-8.1.4:lib/rails/engine/configuration.rb:41`             |
|   +0.6% | +640 B | 3.1% → 3.2% |             102 KiB | `Set#initialize`                                | `rubylib:3.4.11:set.rb:243`                                           |
|   +0.9% | +400 B |        1.4% | 45.8 KiB → 46.2 KiB | `Rails::Initializable::Collection#initialize`   | `gem:railties-8.1.4:lib/rails/initializable.rb:43`                    |
| +186.7% | +224 B |       <0.1% |       120 B → 344 B | `Rails::Application::RoutesReloader#initialize` | `gem:railties-8.1.4:lib/rails/application/routes_reloader.rb:14 → 15` |
|   -0.2% | -128 B |        2.4% | 76.8 KiB → 76.7 KiB | `Class#initialize`                              | `<unknown>`                                                           |

##### `Method#to_proc` (`<unknown>`)

| Change |  Delta |      % |                Size | Callee                                | Location                                           |
| -----: | -----: | -----: | ------------------: | ------------------------------------- | -------------------------------------------------- |
|  +1.5% | +400 B | 100.0% | 25.8 KiB → 26.2 KiB | `Rails::Initializable::Collection#<<` | `gem:railties-8.1.4:lib/rails/initializable.rb:73` |

##### `Enumerable#map` (`<unknown>`)

| Change | Delta |           % |                Size | Callee                                                | Location                                            |
| -----: | ----: | ----------: | ------------------: | ----------------------------------------------------- | --------------------------------------------------- |
|  +1.5% | +80 B | 9.2% → 9.3% | 5.27 KiB → 5.35 KiB | `Rails::Initializable::ClassMethods#initializers_for` | `gem:railties-8.1.4:lib/rails/initializable.rb:126` |
|  +1.5% | +80 B | 9.2% → 9.3% | 5.27 KiB → 5.35 KiB | `Rails::Initializable::Collection#each`               | `gem:railties-8.1.4:lib/rails/initializable.rb:58`  |

##### `<module:ActionView>` (`gem:actionview-8.1.4:lib/action_view/template.rb:5`)

| Change |      Delta |             % |              Size | Callee             | Location                                             |
| -----: | ---------: | ------------: | ----------------: | ------------------ | ---------------------------------------------------- |
| +16.8% | +29.03 KiB | 98.0% → 98.3% | 173 KiB → 202 KiB | `<class:Template>` | `gem:actionview-8.1.4:lib/action_view/template.rb:7` |

##### `<class:Template>` (`gem:actionview-8.1.4:lib/action_view/template.rb:7`)

|  Change |       Delta |             % |              Size | Callee             | Location                                                |
| ------: | ----------: | ------------: | ----------------: | ------------------ | ------------------------------------------------------- |
|  +25.4% | +37.186 KiB | 84.6% → 90.8% | 146 KiB → 183 KiB | `Kernel#extend`    | `<unknown>`                                             |
| removed | -23.065 KiB |  13.3% → 0.0% |    23.1 KiB → 0 B | `Kernel#require`   | `gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23` |
|     new | +14.987 KiB |   0.0% → 7.4% |      0 B → 15 KiB | `#replace_require` | `rubylib:3.4.11:bundled_gems.rb:73`                     |
|  -50.0% |       -40 B |         <0.1% |       80 B → 40 B | `Class#new`        | `<unknown>`                                             |

##### `block in <class:Railtie>` (`gem:actionview-8.1.4:lib/action_view/railtie.rb:105`)

| Change |     Delta |            % |           Size | Callee                       | Location                                     |
| -----: | --------: | -----------: | -------------: | ---------------------------- | -------------------------------------------- |
|    new | +12.5 KiB | 0.0% → 99.0% | 0 B → 12.5 KiB | `ActionView.render_tracker=` | `gem:actionview-8.1.4:lib/action_view.rb:97` |

##### `block in <module:Finisher>` (`gem:railties-8.1.4:lib/rails/application/finisher.rb:159`)

| Change |      Delta |             % |                Size | Callee                                                     | Location                                                              |
| -----: | ---------: | ------------: | ------------------: | ---------------------------------------------------------- | --------------------------------------------------------------------- |
| +40.6% | +9.031 KiB | 35.2% → 43.4% | 22.3 KiB → 31.3 KiB | `Kernel#require`                                           | `gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`               |
|  -0.4% |     -152 B | 62.5% → 54.6% | 39.5 KiB → 39.4 KiB | `Rails::Application::RoutesReloader#execute_unless_loaded` | `gem:railties-8.1.4:lib/rails/application/routes_reloader.rb:36 → 50` |

##### `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`)

| Change |     Delta |      % |                Size | Callee             | Location                            |
| -----: | --------: | -----: | ------------------: | ------------------ | ----------------------------------- |
| -27.8% | -4.08 MiB | 100.0% | 14.7 MiB → 10.6 MiB | `#replace_require` | `rubylib:3.4.11:bundled_gems.rb:73` |

##### `<module:App>` (`config/application.rb:21`)

| Change |     Delta |             % |                Size | Callee                | Location                   |
| -----: | --------: | ------------: | ------------------: | --------------------- | -------------------------- |
| -45.0% | -3.72 MiB | 99.9% → 99.8% | 8.26 MiB → 4.54 MiB | `<class:Application>` | `config/application.rb:22` |

##### `<class:Application>` (`config/application.rb:22`)

| Change |      Delta |             % |                 Size | Callee                                            | Location                                                       |
| -----: | ---------: | ------------: | -------------------: | ------------------------------------------------- | -------------------------------------------------------------- |
| -78.9% | -3.712 MiB | 57.0% → 21.9% | 4.71 MiB → 1,019 KiB | `Rails::Railtie.config`                           | `gem:railties-8.1.4:lib/rails/railtie.rb:145`                  |
|  -0.2% | -8.718 KiB | 43.0% → 78.1% |             3.55 MiB | `Rails::Application::Configuration#load_defaults` | `gem:railties-8.1.4:lib/rails/application/configuration.rb:94` |

##### `Rails::Railtie.config` (`gem:railties-8.1.4:lib/rails/railtie.rb:145`)

| Change |      Delta |             % |               Size | Callee                        | Location                                                |
| -----: | ---------: | ------------: | -----------------: | ----------------------------- | ------------------------------------------------------- |
| -87.8% | -3.712 MiB | 72.5% → 24.4% | 4.23 MiB → 528 KiB | `Rails::Application#config`   | `gem:railties-8.1.4:lib/rails/application.rb:453 → 449` |
|  -0.9% |  -7.41 KiB | 14.6% → 39.9% |  869 KiB → 862 KiB | `Rails::Engine#config`        | `gem:railties-8.1.4:lib/rails/engine.rb:551`            |
|    ~0% |      -80 B |  8.2% → 22.8% |            492 KiB | `Rails::Application.instance` | `gem:railties-8.1.4:lib/rails/application.rb:78`        |
|    ~0% |       -6 B |  4.6% → 12.8% |            275 KiB | `Rails::Railtie#config`       | `gem:railties-8.1.4:lib/rails/railtie.rb:261`           |

##### `<top (required)>` (`gem:railties-8.1.4:lib/rails/source_annotation_extractor.rb`)

|  Change |      Delta |            % |           Size | Callee           | Location                                                |
| ------: | ---------: | -----------: | -------------: | ---------------- | ------------------------------------------------------- |
| removed | -3.713 MiB | 99.7% → 0.0% | 3.71 MiB → 0 B | `Kernel#require` | `gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23` |

##### `<top (required)>` (`gem:railties-8.1.4:lib/rails/application/configuration.rb`)

| Change |      Delta |             % |               Size | Callee           | Location                                                |
| -----: | ---------: | ------------: | -----------------: | ---------------- | ------------------------------------------------------- |
| -90.4% | -3.712 MiB | 99.4% → 94.0% | 4.11 MiB → 403 KiB | `Kernel#require` | `gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23` |

##### `Rails::Application#config` (`gem:railties-8.1.4:lib/rails/application.rb:449`)

| Change |      Delta |             % |               Size | Callee           | Location                                                |
| -----: | ---------: | ------------: | -----------------: | ---------------- | ------------------------------------------------------- |
| -87.9% | -3.712 MiB | 99.9% → 99.3% | 4.22 MiB → 524 KiB | `Kernel#require` | `gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23` |

##### `Array#each` (`<unknown>`)

| Change |        Delta |             % |                Size | Callee                                        | Location                                                           |
| -----: | -----------: | ------------: | ------------------: | --------------------------------------------- | ------------------------------------------------------------------ |
|  -4.4% | -368.783 KiB | 89.9% → 89.6% | 8.23 MiB → 7.87 MiB | `TSort.each_strongly_connected_component`     | `gem:tsort-0.2.0:lib/tsort.rb:345`                                 |
| -13.9% | -251.057 KiB | 19.2% → 17.2% | 1.76 MiB → 1.51 MiB | `Zeitwerk::Loader::FileSystem#ls`             | `gem:zeitwerk-2.8.3:lib/zeitwerk/loader/file_system.rb:30`         |
| -13.9% | -251.057 KiB | 19.2% → 17.2% | 1.76 MiB → 1.51 MiB | `Zeitwerk::Loader.eager_load_all`             | `gem:zeitwerk-2.8.3:lib/zeitwerk/loader.rb:453`                    |
| -44.9% | -235.431 KiB |   5.6% → 3.2% |   524 KiB → 289 KiB | `ActiveSupport::LazyLoadHooks#run_load_hooks` | `gem:activesupport-8.1.4:lib/active_support/lazy_load_hooks.rb:75` |
|  -7.6% |  -77.141 KiB | 10.8% → 10.4% | 1,013 KiB → 936 KiB | `ActionView.eager_load!`                      | `gem:actionview-8.1.4:lib/action_view.rb:97 → 110`                 |

##### `Rails::Initializable::Initializer#run` (`gem:railties-8.1.4:lib/rails/initializable.rb:23`)

| Change |        Delta |      % |                Size | Callee                      | Location    |
| -----: | -----------: | -----: | ------------------: | --------------------------- | ----------- |
|  -4.4% | -368.822 KiB | 100.0% | 8.23 MiB → 7.87 MiB | `BasicObject#instance_exec` | `<unknown>` |

##### `BasicObject#instance_exec` (`<unknown>`)

| Change |        Delta |             % |                Size | Callee                       | Location                                                   |
| -----: | -----------: | ------------: | ------------------: | ---------------------------- | ---------------------------------------------------------- |
|  -5.3% | -208.741 KiB | 46.5% → 46.1% | 3.83 MiB → 3.63 MiB | `block in <module:Finisher>` | `gem:railties-8.1.4:lib/rails/application/finisher.rb:76`  |
| -99.8% | -190.322 KiB |  2.3% → <0.1% |     191 KiB → 480 B | `block in <class:Railtie>`   | `gem:actionpack-8.1.4:lib/action_controller/railtie.rb:36` |
|    new |  +12.625 KiB |   0.0% → 0.2% |      0 B → 12.6 KiB | `block in <class:Railtie>`   | `gem:actionview-8.1.4:lib/action_view/railtie.rb:105`      |
| +14.0% |   +8.882 KiB |   0.8% → 0.9% | 63.2 KiB → 72.1 KiB | `block in <module:Finisher>` | `gem:railties-8.1.4:lib/rails/application/finisher.rb:159` |
|  +1.1% |   +8.455 KiB |   9.1% → 9.6% |   763 KiB → 772 KiB | `block in <class:Railtie>`   | `gem:actionpack-8.1.4:lib/action_dispatch/railtie.rb:57`   |

##### `TSort#tsort_each` (`gem:tsort-0.2.0:lib/tsort.rb:205`)

| Change |        Delta |      % |                Size | Callee             | Location                           |
| -----: | -----------: | -----: | ------------------: | ------------------ | ---------------------------------- |
|  -4.4% | -368.783 KiB | 100.0% | 8.23 MiB → 7.87 MiB | `TSort.tsort_each` | `gem:tsort-0.2.0:lib/tsort.rb:226` |

##### `TSort.tsort_each` (`gem:tsort-0.2.0:lib/tsort.rb:226`)

| Change |        Delta |      % |                Size | Callee                                    | Location                                            |
| -----: | -----------: | -----: | ------------------: | ----------------------------------------- | --------------------------------------------------- |
|  -4.4% | -368.822 KiB | 100.0% | 8.23 MiB → 7.87 MiB | `Rails::Initializable#run_initializers`   | `gem:railties-8.1.4:lib/rails/initializable.rb:100` |
|  -4.4% | -368.783 KiB | 100.0% | 8.23 MiB → 7.87 MiB | `TSort.each_strongly_connected_component` | `gem:tsort-0.2.0:lib/tsort.rb:345`                  |

##### `TSort.each_strongly_connected_component` (`gem:tsort-0.2.0:lib/tsort.rb:345`)

| Change |        Delta |      % |                Size | Callee                                         | Location                           |
| -----: | -----------: | -----: | ------------------: | ---------------------------------------------- | ---------------------------------- |
|  -4.4% | -368.822 KiB | 100.0% | 8.23 MiB → 7.87 MiB | `TSort.tsort_each`                             | `gem:tsort-0.2.0:lib/tsort.rb:226` |
|  -4.4% | -368.783 KiB | 100.0% | 8.23 MiB → 7.87 MiB | `Method#call`                                  | `<unknown>`                        |
|  -4.4% | -368.783 KiB | 100.0% | 8.23 MiB → 7.87 MiB | `TSort.each_strongly_connected_component_from` | `gem:tsort-0.2.0:lib/tsort.rb:411` |

##### `Method#call` (`<unknown>`)

| Change |        Delta |             % |                Size | Callee                                              | Location                                           |
| -----: | -----------: | ------------: | ------------------: | --------------------------------------------------- | -------------------------------------------------- |
|  -4.4% | -368.783 KiB |        100.0% | 8.23 MiB → 7.87 MiB | `Rails::Initializable::Collection#each`             | `gem:railties-8.1.4:lib/rails/initializable.rb:58` |
|  +0.7% |   +8.035 KiB | 14.0% → 14.8% |            1.16 MiB | `Rails::Initializable::Collection#tsort_each_child` | `gem:railties-8.1.4:lib/rails/initializable.rb:63` |

##### `TSort.each_strongly_connected_component_from` (`gem:tsort-0.2.0:lib/tsort.rb:411`)

| Change |        Delta |             % |                Size | Callee                                         | Location                           |
| -----: | -----------: | ------------: | ------------------: | ---------------------------------------------- | ---------------------------------- |
|  -4.4% | -368.822 KiB |        100.0% | 8.23 MiB → 7.87 MiB | `TSort.each_strongly_connected_component`      | `gem:tsort-0.2.0:lib/tsort.rb:345` |
|  +0.7% |   +8.035 KiB | 14.0% → 14.8% |            1.16 MiB | `Method#call`                                  | `<unknown>`                        |
|  +0.7% |   +8.035 KiB | 14.0% → 14.8% |            1.16 MiB | `TSort.each_strongly_connected_component_from` | `gem:tsort-0.2.0:lib/tsort.rb:411` |
|    new |        +40 B |  0.0% → <0.1% |          0 B → 40 B | `Hash#include?`                                | `<unknown>`                        |

##### `Rails::Initializable::Collection#each` (`gem:railties-8.1.4:lib/rails/initializable.rb:58`)

| Change |        Delta |      % |                Size | Callee       | Location    |
| -----: | -----------: | -----: | ------------------: | ------------ | ----------- |
|  -4.4% | -368.705 KiB | 100.0% | 8.24 MiB → 7.88 MiB | `Array#each` | `<unknown>` |

##### `Rails::Application#initialize!` (`gem:railties-8.1.4:lib/rails/application.rb:436`)

| Change |        Delta |      % |                Size | Callee                                  | Location                                            |
| -----: | -----------: | -----: | ------------------: | --------------------------------------- | --------------------------------------------------- |
|  -4.3% | -368.275 KiB | 100.0% | 8.43 MiB → 8.08 MiB | `Rails::Initializable#run_initializers` | `gem:railties-8.1.4:lib/rails/initializable.rb:100` |

##### `Rails::Initializable#run_initializers` (`gem:railties-8.1.4:lib/rails/initializable.rb:100`)

| Change |        Delta |             % |                Size | Callee                                  | Location                                                |
| -----: | -----------: | ------------: | ------------------: | --------------------------------------- | ------------------------------------------------------- |
|  -4.4% | -368.822 KiB | 97.6% → 97.5% | 8.23 MiB → 7.87 MiB | `Rails::Initializable::Initializer#run` | `gem:railties-8.1.4:lib/rails/initializable.rb:23`      |
|  -4.4% | -368.783 KiB | 97.6% → 97.5% | 8.23 MiB → 7.87 MiB | `TSort#tsort_each`                      | `gem:tsort-0.2.0:lib/tsort.rb:205`                      |
|  +0.2% |       +520 B |   2.4% → 2.5% |             209 KiB | `Rails::Application#initializers`       | `gem:railties-8.1.4:lib/rails/application.rb:447 → 443` |

##### `<class:Base>` (`gem:actionpack-8.1.4:lib/action_controller/base.rb:208`)

| Change |        Delta |             % |               Size | Callee                                                      | Location                                                           |
| -----: | -----------: | ------------: | -----------------: | ----------------------------------------------------------- | ------------------------------------------------------------------ |
| -75.4% | -234.988 KiB |  21.0% → 6.3% | 312 KiB → 76.5 KiB | `ActiveSupport::LazyLoadHooks#run_load_hooks`               | `gem:activesupport-8.1.4:lib/active_support/lazy_load_hooks.rb:75` |
|  -5.0% |  -18.883 KiB | 25.3% → 29.2% |  376 KiB → 357 KiB | `Module#include`                                            | `<unknown>`                                                        |
|  -1.0% |   -7.738 KiB | 52.2% → 62.7% |  775 KiB → 767 KiB | `Kernel#require`                                            | `gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`            |
|    ~0% |         -2 B |   1.3% → 1.6% |           19.6 KiB | `ActionController::Rendering::ClassMethods#setup_renderer!` | `gem:actionpack-8.1.4:lib/action_controller/metal/rendering.rb:19` |

##### `<module:ActionController>` (`gem:actionpack-8.1.4:lib/action_controller/base.rb:10`)

| Change |        Delta |             % |               Size | Callee           | Location                                                 |
| -----: | -----------: | ------------: | -----------------: | ---------------- | -------------------------------------------------------- |
| -17.6% | -261.612 KiB | 91.8% → 90.2% | 1.45 MiB → 1.2 MiB | `<class:Base>`   | `gem:actionpack-8.1.4:lib/action_controller/base.rb:208` |
|  +0.2% |       +234 B |   7.1% → 8.5% |  115 KiB → 116 KiB | `Kernel#require` | `gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`  |

##### `Hash#each` (`<unknown>`)

| Change |        Delta |             % |                Size | Callee                                                   | Location                                                             |
| -----: | -----------: | ------------: | ------------------: | -------------------------------------------------------- | -------------------------------------------------------------------- |
| -13.9% | -251.057 KiB | 92.5% → 91.4% | 1.76 MiB → 1.51 MiB | `Zeitwerk::Loader::EagerLoad#eager_load`                 | `gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:10`            |
|  -0.1% |        -80 B |   5.9% → 6.8% |             115 KiB | `I18n::Railtie.initialize_i18n`                          | `gem:activesupport-8.1.4:lib/active_support/i18n_railtie.rb:36`      |
|  +2.0% |        +40 B |          0.1% | 1.99 KiB → 2.03 KiB | `ActionDispatch::Journey::GTG::Builder#transition_table` | `gem:actionpack-8.1.4:lib/action_dispatch/journey/gtg/builder.rb:21` |

##### `Thread::Mutex#synchronize` (`<unknown>`)

| Change |        Delta |             % |                Size | Callee                                                | Location                                                   |
| -----: | -----------: | ------------: | ------------------: | ----------------------------------------------------- | ---------------------------------------------------------- |
| -13.9% | -251.057 KiB | 54.3% → 50.6% | 1.76 MiB → 1.51 MiB | `Zeitwerk::Loader::EagerLoad#eager_load`              | `gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:10`  |
| -82.0% | -234.867 KiB |   8.6% → 1.7% |  287 KiB → 51.7 KiB | `ActionView::PathRegistry.cast_file_system_resolvers` | `gem:actionview-8.1.4:lib/action_view/path_registry.rb:22` |
|    ~0% |        -40 B |   5.3% → 5.7% |             176 KiB | `TZInfo::DataSource.get`                              | `gem:tzinfo-2.0.6:lib/tzinfo/data_source.rb:42`            |
|    ~0% |        +12 B | 40.0% → 43.3% |            1.29 MiB | `Rails::Engine#app`                                   | `gem:railties-8.1.4:lib/rails/engine.rb:515`               |

##### `Array#map` (`<unknown>`)

| Change |        Delta |             % |                Size | Callee                                                | Location                                                              |
| -----: | -----------: | ------------: | ------------------: | ----------------------------------------------------- | --------------------------------------------------------------------- |
| -82.0% | -234.867 KiB | 92.8% → 70.0% |  286 KiB → 51.6 KiB | `ActionView::PathRegistry.cast_file_system_resolvers` | `gem:actionview-8.1.4:lib/action_view/path_registry.rb:22`            |
|  -2.0% |        -40 B |   0.6% → 2.6% | 1.99 KiB → 1.95 KiB | `block in <class:RemoteIp>`                           | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/remote_ip.rb:49` |

##### `Module#class_eval` (`<unknown>`)

| Change |        Delta |            % |                Size | Callee                                | Location                                                                                 |
| -----: | -----------: | -----------: | ------------------: | ------------------------------------- | ---------------------------------------------------------------------------------------- |
| -81.8% | -234.867 KiB | 18.3% → 3.9% |  287 KiB → 52.4 KiB | `block (2 levels) in <class:Engine>`  | `gem:railties-8.1.4:lib/rails/engine.rb:616`                                             |
| -68.5% |   -26.92 KiB |  2.5% → 0.9% | 39.3 KiB → 12.4 KiB | `block in <module:ViewPaths>`         | `gem:actionview-8.1.4:lib/action_view/view_paths.rb:7`                                   |
| +10.0% |   +8.037 KiB |  5.1% → 6.6% | 80.2 KiB → 88.2 KiB | `block in <module:Caching>`           | `gem:actionpack-8.1.4:lib/action_controller/caching.rb:31`                               |
|    new |       +240 B | 0.0% → <0.1% |         0 B → 240 B | `block (2 levels) in <class:Railtie>` | `gem:actionview-8.1.4:lib/action_view/railtie.rb:94`                                     |
|  +0.2% |       +168 B |  6.3% → 7.4% | 98.8 KiB → 98.9 KiB | `block in <module:CollectionCaching>` | `gem:actionview-8.1.4:lib/action_view/renderer/partial_renderer/collection_caching.rb:9` |

##### `Module#const_get` (`<unknown>`)

| Change |        Delta |      % |                Size | Callee           | Location                                                |
| -----: | -----------: | -----: | ------------------: | ---------------- | ------------------------------------------------------- |
|  -4.7% | -208.338 KiB | 100.0% | 4.33 MiB → 4.13 MiB | `Kernel#require` | `gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23` |

##### `Kernel.require` (`<unknown>`)

|    Change |      Delta |            % |                Size | Callee             | Location                                                     |
| --------: | ---------: | -----------: | ------------------: | ------------------ | ------------------------------------------------------------ |
|  +2801.7% | +4.054 MiB | 0.5% → 14.6% |   148 KiB → 4.2 MiB | `<top (required)>` | `gem:actionview-8.1.4:lib/action_view.rb`                    |
|   +170.1% | +4.049 MiB | 8.2% → 22.3% | 2.38 MiB → 6.43 MiB | `<top (required)>` | `gem:actionpack-8.1.4:lib/action_controller/railtie.rb`      |
|   +397.0% | +4.049 MiB | 3.5% → 17.6% | 1.02 MiB → 5.07 MiB | `<top (required)>` | `gem:actionview-8.1.4:lib/action_view/railtie.rb`            |
|  +5730.8% | +4.005 MiB | 0.2% → 14.1% | 71.6 KiB → 4.08 MiB | `<top (required)>` | `gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb` |
| +15917.6% | +3.721 MiB | 0.1% → 13.0% | 23.9 KiB → 3.74 MiB | `<top (required)>` | `gem:actionview-8.1.4:lib/action_view/render_parser.rb`      |

##### `Module#include` (`<unknown>`)

| Change |      Delta |             % |                Size | Callee                                   | Location                                                    |
| -----: | ---------: | ------------: | ------------------: | ---------------------------------------- | ----------------------------------------------------------- |
|  -3.4% | -19.04 KiB | 85.0% → 84.6% |   556 KiB → 537 KiB | `ActiveSupport::Concern#append_features` | `gem:activesupport-8.1.4:lib/active_support/concern.rb:129` |
|  -0.2% |     -112 B | 10.7% → 11.0% | 69.8 KiB → 69.7 KiB | `Module#append_features`                 | `<unknown>`                                                 |

##### `Module#module_eval` (`<unknown>`)

| Change |  Delta |    % |                Size | Callee                | Location                                                                                |
| -----: | -----: | ---: | ------------------: | --------------------- | --------------------------------------------------------------------------------------- |
|  -0.9% | -176 B | 2.3% |   20.1 KiB → 20 KiB | `Module#mattr_reader` | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:55`  |
|  -2.6% | -176 B | 0.7% | 6.51 KiB → 6.34 KiB | `Module#mattr_writer` | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:121` |

##### `IO.open` (`<unknown>`)

| Change |  Delta |             % |                Size | Callee                                     | Location                                                         |
| -----: | -----: | ------------: | ------------------: | ------------------------------------------ | ---------------------------------------------------------------- |
|  -0.8% | -120 B | 37.5% → 37.3% | 14.4 KiB → 14.3 KiB | `TZInfo::DataSources::ZoneinfoReader#read` | `gem:tzinfo-2.0.6:lib/tzinfo/data_sources/zoneinfo_reader.rb:41` |
|  -0.2% |  -40 B | 62.2% → 62.3% |   24 KiB → 23.9 KiB | `Psych.unsafe_load_file`                   | `rubylib:3.4.11:psych.rb:665`                                    |

##### `Class#initialize` (`<unknown>`)

| Change | Delta |     % |                Size | Callee                                                         | Location                                                            |
| -----: | ----: | ----: | ------------------: | -------------------------------------------------------------- | ------------------------------------------------------------------- |
|  -0.3% | -80 B | 35.5% | 27.3 KiB → 27.2 KiB | `ActionView::Rendering::ClassMethods#build_view_context_class` | `gem:actionview-8.1.4:lib/action_view/rendering.rb:59`              |
|  -0.6% | -48 B | 10.2% | 7.87 KiB → 7.82 KiB | `ActionDispatch::Routing::RouteSet#generate_url_helpers`       | `gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:536` |

##### `<top (required)>` (`gem:actionpack-8.1.4:lib/action_controller/base.rb`)

| Change |        Delta |             % |                Size | Callee                      | Location                                                |
| -----: | -----------: | ------------: | ------------------: | --------------------------- | ------------------------------------------------------- |
| -16.1% | -261.383 KiB | 92.6% → 90.7% | 1.58 MiB → 1.33 MiB | `<module:ActionController>` | `gem:actionpack-8.1.4:lib/action_controller/base.rb:10` |
|  +8.0% |  +10.289 KiB |   7.4% → 9.3% |   129 KiB → 140 KiB | `Kernel#require`            | `gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23` |

##### `Zeitwerk::Registry::Loaders#each` (`gem:zeitwerk-2.8.3:lib/zeitwerk/registry/loaders.rb:9`)

| Change |        Delta |      % |                Size | Callee       | Location    |
| -----: | -----------: | -----: | ------------------: | ------------ | ----------- |
| -13.9% | -251.057 KiB | 100.0% | 1.76 MiB → 1.51 MiB | `Array#each` | `<unknown>` |

##### `Zeitwerk::Loader::FileSystem#ls` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/file_system.rb:30`)

| Change |        Delta |             % |                Size | Callee                                              | Location                                                   |
| -----: | -----------: | ------------: | ------------------: | --------------------------------------------------- | ---------------------------------------------------------- |
| -13.9% | -251.057 KiB |         99.9% | 1.76 MiB → 1.51 MiB | `Array#each`                                        | `<unknown>`                                                |
| -13.9% | -251.057 KiB | 99.9% → 99.8% | 1.76 MiB → 1.51 MiB | `Zeitwerk::Loader::EagerLoad#actual_eager_load_dir` | `gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:162` |

##### `Zeitwerk::Loader.eager_load_all` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader.rb:453`)

| Change |        Delta |      % |                Size | Callee                                   | Location                                                  |
| -----: | -----------: | -----: | ------------------: | ---------------------------------------- | --------------------------------------------------------- |
| -13.9% | -251.057 KiB | 100.0% | 1.76 MiB → 1.51 MiB | `Zeitwerk::Registry::Loaders#each`       | `gem:zeitwerk-2.8.3:lib/zeitwerk/registry/loaders.rb:9`   |
| -13.9% | -251.057 KiB | 100.0% | 1.76 MiB → 1.51 MiB | `Zeitwerk::Loader::EagerLoad#eager_load` | `gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:10` |

##### `Zeitwerk::Loader::EagerLoad#eager_load` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:10`)

| Change |        Delta |      % |                Size | Callee                                              | Location                                                   |
| -----: | -----------: | -----: | ------------------: | --------------------------------------------------- | ---------------------------------------------------------- |
| -13.9% | -251.057 KiB | 100.0% | 1.76 MiB → 1.51 MiB | `Thread::Mutex#synchronize`                         | `<unknown>`                                                |
| -13.9% | -251.057 KiB | 100.0% | 1.76 MiB → 1.51 MiB | `Hash#each`                                         | `<unknown>`                                                |
| -13.9% | -251.057 KiB | 100.0% | 1.76 MiB → 1.51 MiB | `Zeitwerk::Loader::EagerLoad#actual_eager_load_dir` | `gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:162` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in bytes retained in their leaf frame.

Common call stack: `<top (required)>` (`config/environment.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `block in <main>` (`-e:2`) ← `Vernier.profile` (`gem:vernier-1.12.0:lib/vernier.rb:24`) ← `<main>` (`-e`)

|  Change |        Delta |            % |                Size | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ------: | -----------: | -----------: | ------------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|     new |   +3.276 MiB | 0.0% → 11.4% |      0 B → 3.28 MiB | `Kernel#require_relative` ← `<top (required)>` (`gem:prism-2.3.0-aarch64-linux-gnu:lib/prism.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<module:RenderParser>` (`gem:actionview-8.1.4:lib/action_view/render_parser.rb:4`) ← `<module:ActionView>` (3) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `ActionView.render_tracker=` (`gem:actionview-8.1.4:lib/action_view.rb:97`) ← `<module:ActionView>` (32) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/railtie.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionpack-8.1.4:lib/action_controller/railtie.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`config/application.rb`) ← `Kernel#require_relative`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|     new | +205.117 KiB |  0.0% → 0.7% |       0 B → 205 KiB | `<module:Prism>` (`gem:prism-2.3.0-aarch64-linux-gnu:lib/prism/node.rb:15`) ← `<top (required)>` ← `Kernel#require_relative` ← `<top (required)>` (`gem:prism-2.3.0-aarch64-linux-gnu:lib/prism.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<module:RenderParser>` (`gem:actionview-8.1.4:lib/action_view/render_parser.rb:4`) ← `<module:ActionView>` (3) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `ActionView.render_tracker=` (`gem:actionview-8.1.4:lib/action_view.rb:97`) ← `<module:ActionView>` (32) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/railtie.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionpack-8.1.4:lib/action_controller/railtie.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`config/application.rb`) ← `Kernel#require_relative`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| +109.9% |  +81.386 KiB |  0.3% → 0.5% |  74.1 KiB → 155 KiB | `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `Module#const_get` ← `ActiveSupport::Autoload#eager_load!` (`gem:activesupport-8.1.4:lib/active_support/dependencies/autoload.rb:65`) ← `Array#each` ← `ActiveSupport::Autoload#eager_load!` (`gem:activesupport-8.1.4:lib/active_support/dependencies/autoload.rb:65`) ← `Array#each` ← `block in <module:Finisher>` (`gem:railties-8.1.4:lib/rails/application/finisher.rb:76`) ← `BasicObject#instance_exec` ← `Rails::Initializable::Initializer#run` (`gem:railties-8.1.4:lib/rails/initializable.rb:23`) ← `Rails::Initializable#run_initializers` (100) ← `TSort.tsort_each` (`gem:tsort-0.2.0:lib/tsort.rb:226`) ← `TSort.each_strongly_connected_component` (345) ← `TSort.each_strongly_connected_component_from` (411) ← `TSort.each_strongly_connected_component` (345) ← `Array#each` ← `Rails::Initializable::Collection#each` (`gem:railties-8.1.4:lib/rails/initializable.rb:58`) ← `Method#call` ← `TSort.each_strongly_connected_component` (`gem:tsort-0.2.0:lib/tsort.rb:345`) ← `TSort.tsort_each` (226) ← `TSort#tsort_each` (205) ← `Rails::Initializable#run_initializers` (`gem:railties-8.1.4:lib/rails/initializable.rb:100`) ← `Rails::Application#initialize!` (`gem:railties-8.1.4:lib/rails/application.rb:436`)                                                                                                                                                                                                                                                                                                                                                                |
|     new |   +58.88 KiB |  0.0% → 0.2% |      0 B → 58.9 KiB | `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `ActionView::DependencyTracker.register_tracker` (`gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb:24`) ← `<class:DependencyTracker>` (8) ← `<module:ActionView>` (7) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `ActionView.render_tracker=` (`gem:actionview-8.1.4:lib/action_view.rb:97`) ← `<module:ActionView>` (32) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/railtie.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionpack-8.1.4:lib/action_controller/railtie.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`config/application.rb`) ← `Kernel#require_relative`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|     new |  +46.888 KiB |  0.0% → 0.2% |      0 B → 46.9 KiB | `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/template/handlers/erb/erubi.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<class:ERB>` (`gem:actionview-8.1.4:lib/action_view/template/handlers/erb.rb:9`) ← `<module:Handlers>` (8) ← `<class:Template>` (7) ← `<module:ActionView>` (6) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `ActionView::Template::Handlers.extended` (`gem:actionview-8.1.4:lib/action_view/template/handlers.rb:12`) ← `Kernel#extend` ← `<class:Template>` (`gem:actionview-8.1.4:lib/action_view/template.rb:7`) ← `<module:ActionView>` (5) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `ActionView::DependencyTracker.register_tracker` (`gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb:24`) ← `<class:DependencyTracker>` (8) ← `<module:ActionView>` (7) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `ActionView.render_tracker=` (`gem:actionview-8.1.4:lib/action_view.rb:97`) ← `<module:ActionView>` (32) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/railtie.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionpack-8.1.4:lib/action_controller/railtie.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`config/application.rb`) ← `Kernel#require_relative` |
|     new |  +45.796 KiB |  0.0% → 0.2% |      0 B → 45.8 KiB | `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `ActionView::Template::Handlers.extended` (`gem:actionview-8.1.4:lib/action_view/template/handlers.rb:12`) ← `Kernel#extend` ← `<class:Template>` (`gem:actionview-8.1.4:lib/action_view/template.rb:7`) ← `<module:ActionView>` (5) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `ActionView::DependencyTracker.register_tracker` (`gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb:24`) ← `<class:DependencyTracker>` (8) ← `<module:ActionView>` (7) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `ActionView.render_tracker=` (`gem:actionview-8.1.4:lib/action_view.rb:97`) ← `<module:ActionView>` (32) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/railtie.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionpack-8.1.4:lib/action_controller/railtie.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`config/application.rb`) ← `Kernel#require_relative`                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|     new |  +27.546 KiB |  0.0% → 0.1% |      0 B → 27.5 KiB | `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<class:DependencyTracker>` (`gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb:8`) ← `<module:ActionView>` (7) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `ActionView.render_tracker=` (`gem:actionview-8.1.4:lib/action_view.rb:97`) ← `<module:ActionView>` (32) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/railtie.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionpack-8.1.4:lib/action_controller/railtie.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`config/application.rb`) ← `Kernel#require_relative`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|     new |  +23.431 KiB |  0.0% → 0.1% |      0 B → 23.4 KiB | `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/template/handlers/erb.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `ActionView::Template::Handlers.extended` (`gem:actionview-8.1.4:lib/action_view/template/handlers.rb:12`) ← `Kernel#extend` ← `<class:Template>` (`gem:actionview-8.1.4:lib/action_view/template.rb:7`) ← `<module:ActionView>` (5) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `ActionView::DependencyTracker.register_tracker` (`gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb:24`) ← `<class:DependencyTracker>` (8) ← `<module:ActionView>` (7) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `ActionView.render_tracker=` (`gem:actionview-8.1.4:lib/action_view.rb:97`) ← `<module:ActionView>` (32) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/railtie.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionpack-8.1.4:lib/action_controller/railtie.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`config/application.rb`) ← `Kernel#require_relative`                                                                                                                                                                                                                                                                             |
|     new |  +22.382 KiB |  0.0% → 0.1% |      0 B → 22.4 KiB | `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `ActionView.render_tracker=` (`gem:actionview-8.1.4:lib/action_view.rb:97`) ← `<module:ActionView>` (32) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/railtie.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionpack-8.1.4:lib/action_controller/railtie.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`config/application.rb`) ← `Kernel#require_relative`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|     new |  +21.297 KiB |  0.0% → 0.1% |      0 B → 21.3 KiB | `Kernel#require_relative` ← `<module:RenderParser>` (`gem:actionview-8.1.4:lib/action_view/render_parser.rb:4`) ← `<module:ActionView>` (3) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `ActionView.render_tracker=` (`gem:actionview-8.1.4:lib/action_view.rb:97`) ← `<module:ActionView>` (32) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/railtie.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionpack-8.1.4:lib/action_controller/railtie.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`config/application.rb`) ← `Kernel#require_relative`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|     new |  +16.858 KiB |  0.0% → 0.1% |      0 B → 16.9 KiB | `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<class:ERB>` (`gem:actionview-8.1.4:lib/action_view/template/handlers/erb.rb:9`) ← `<module:Handlers>` (8) ← `<class:Template>` (7) ← `<module:ActionView>` (6) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `ActionView::Template::Handlers.extended` (`gem:actionview-8.1.4:lib/action_view/template/handlers.rb:12`) ← `Kernel#extend` ← `<class:Template>` (`gem:actionview-8.1.4:lib/action_view/template.rb:7`) ← `<module:ActionView>` (5) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `ActionView::DependencyTracker.register_tracker` (`gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb:24`) ← `<class:DependencyTracker>` (8) ← `<module:ActionView>` (7) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `ActionView.render_tracker=` (`gem:actionview-8.1.4:lib/action_view.rb:97`) ← `<module:ActionView>` (32) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/railtie.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionpack-8.1.4:lib/action_controller/railtie.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`config/application.rb`) ← `Kernel#require_relative`                                                                                                                                                                            |
|     new |  +16.226 KiB |  0.0% → 0.1% |      0 B → 16.2 KiB | `Module#class_eval` ← `Class#class_attribute` (`gem:activesupport-8.1.4:lib/active_support/core_ext/class/attribute.rb:86`) ← `<class:ERB>` (`gem:actionview-8.1.4:lib/action_view/template/handlers/erb.rb:9`) ← `<module:Handlers>` (8) ← `<class:Template>` (7) ← `<module:ActionView>` (6) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `ActionView::Template::Handlers.extended` (`gem:actionview-8.1.4:lib/action_view/template/handlers.rb:12`) ← `Kernel#extend` ← `<class:Template>` (`gem:actionview-8.1.4:lib/action_view/template.rb:7`) ← `<module:ActionView>` (5) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `ActionView::DependencyTracker.register_tracker` (`gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb:24`) ← `<class:DependencyTracker>` (8) ← `<module:ActionView>` (7) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `ActionView.render_tracker=` (`gem:actionview-8.1.4:lib/action_view.rb:97`) ← `<module:ActionView>` (32) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/railtie.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionpack-8.1.4:lib/action_controller/railtie.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`config/application.rb`) ← `Kernel#require_relative`                                                                                                                            |
|     new |  +16.221 KiB |  0.0% → 0.1% |      0 B → 16.2 KiB | `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<module:RenderParser>` (`gem:actionview-8.1.4:lib/action_view/render_parser.rb:4`) ← `<module:ActionView>` (3) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `ActionView.render_tracker=` (`gem:actionview-8.1.4:lib/action_view.rb:97`) ← `<module:ActionView>` (32) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/railtie.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionpack-8.1.4:lib/action_controller/railtie.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`config/application.rb`) ← `Kernel#require_relative`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|     new |  +15.492 KiB |  0.0% → 0.1% |      0 B → 15.5 KiB | `<module:Prism>` (`gem:prism-2.3.0-aarch64-linux-gnu:lib/prism/parse_result.rb:6`) ← `<top (required)>` ← `Kernel#require_relative` ← `<top (required)>` (`gem:prism-2.3.0-aarch64-linux-gnu:lib/prism.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<module:RenderParser>` (`gem:actionview-8.1.4:lib/action_view/render_parser.rb:4`) ← `<module:ActionView>` (3) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `ActionView.render_tracker=` (`gem:actionview-8.1.4:lib/action_view.rb:97`) ← `<module:ActionView>` (32) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/railtie.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionpack-8.1.4:lib/action_controller/railtie.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`config/application.rb`) ← `Kernel#require_relative`                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|     new |  +13.018 KiB | 0.0% → <0.1% |        0 B → 13 KiB | `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<class:Template>` (`gem:actionview-8.1.4:lib/action_view/template.rb:7`) ← `<module:ActionView>` (5) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `ActionView::DependencyTracker.register_tracker` (`gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb:24`) ← `<class:DependencyTracker>` (8) ← `<module:ActionView>` (7) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `ActionView.render_tracker=` (`gem:actionview-8.1.4:lib/action_view.rb:97`) ← `<module:ActionView>` (32) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/railtie.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionpack-8.1.4:lib/action_controller/railtie.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`config/application.rb`) ← `Kernel#require_relative`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|     new |  +10.352 KiB | 0.0% → <0.1% |      0 B → 10.4 KiB | `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:actionpack-8.1.4:lib/action_dispatch/http/response.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `Module#const_get` ← `ActiveSupport::Autoload#eager_load!` (`gem:activesupport-8.1.4:lib/active_support/dependencies/autoload.rb:65`) ← `Array#each` ← `ActiveSupport::Autoload#eager_load!` (`gem:activesupport-8.1.4:lib/active_support/dependencies/autoload.rb:65`) ← `Array#each` ← `block in <module:Finisher>` (`gem:railties-8.1.4:lib/rails/application/finisher.rb:76`) ← `BasicObject#instance_exec` ← `Rails::Initializable::Initializer#run` (`gem:railties-8.1.4:lib/rails/initializable.rb:23`) ← `Rails::Initializable#run_initializers` (100) ← `TSort.tsort_each` (`gem:tsort-0.2.0:lib/tsort.rb:226`) ← `TSort.each_strongly_connected_component` (345) ← `TSort.each_strongly_connected_component_from` (411) ← `TSort.each_strongly_connected_component` (345) ← `Array#each` ← `Rails::Initializable::Collection#each` (`gem:railties-8.1.4:lib/rails/initializable.rb:58`) ← `Method#call` ← `TSort.each_strongly_connected_component` (`gem:tsort-0.2.0:lib/tsort.rb:345`) ← `TSort.tsort_each` (226) ← `TSort#tsort_each` (205) ← `Rails::Initializable#run_initializers` (`gem:railties-8.1.4:lib/rails/initializable.rb:100`) ← `Rails::Application#initialize!` (`gem:railties-8.1.4:lib/rails/application.rb:436`)                                                                                                                  |
|     new |      +10 KiB | 0.0% → <0.1% |        0 B → 10 KiB | `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `ActionView.render_tracker=` (`gem:actionview-8.1.4:lib/action_view.rb:97`) ← `block in <class:Railtie>` (`gem:actionview-8.1.4:lib/action_view/railtie.rb:105`) ← `BasicObject#instance_exec` ← `Rails::Initializable::Initializer#run` (`gem:railties-8.1.4:lib/rails/initializable.rb:23`) ← `Rails::Initializable#run_initializers` (100) ← `TSort.tsort_each` (`gem:tsort-0.2.0:lib/tsort.rb:226`) ← `TSort.each_strongly_connected_component` (345) ← `TSort.each_strongly_connected_component_from` (411) ← `TSort.each_strongly_connected_component` (345) ← `Array#each` ← `Rails::Initializable::Collection#each` (`gem:railties-8.1.4:lib/rails/initializable.rb:58`) ← `Method#call` ← `TSort.each_strongly_connected_component` (`gem:tsort-0.2.0:lib/tsort.rb:345`) ← `TSort.tsort_each` (226) ← `TSort#tsort_each` (205) ← `Rails::Initializable#run_initializers` (`gem:railties-8.1.4:lib/rails/initializable.rb:100`) ← `Rails::Application#initialize!` (`gem:railties-8.1.4:lib/rails/application.rb:436`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|     new |   +9.062 KiB | 0.0% → <0.1% |      0 B → 9.06 KiB | `Module#module_eval` ← `ActiveSupport::Delegation.generate` (`gem:activesupport-8.1.4:lib/active_support/delegation.rb:21`) ← `Module#delegate` (`gem:activesupport-8.1.4:lib/active_support/core_ext/module/delegation.rb:160`) ← `<class:PathSet>` (`gem:actionview-8.1.4:lib/action_view/path_set.rb:11`) ← `<module:ActionView>` (3) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `ActionView.render_tracker=` (`gem:actionview-8.1.4:lib/action_view.rb:97`) ← `<module:ActionView>` (32) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/railtie.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionpack-8.1.4:lib/action_controller/railtie.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`config/application.rb`) ← `Kernel#require_relative`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|     new |   +8.414 KiB | 0.0% → <0.1% |      0 B → 8.41 KiB | `<top (required)>` (`gem:prism-2.3.0-aarch64-linux-gnu:lib/prism.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<module:RenderParser>` (`gem:actionview-8.1.4:lib/action_view/render_parser.rb:4`) ← `<module:ActionView>` (3) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `ActionView.render_tracker=` (`gem:actionview-8.1.4:lib/action_view.rb:97`) ← `<module:ActionView>` (32) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/railtie.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionpack-8.1.4:lib/action_controller/railtie.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`config/application.rb`) ← `Kernel#require_relative`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  +18.3% |   +8.406 KiB |         0.2% | 45.9 KiB → 54.3 KiB | `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/file_update_checker.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:railties-8.1.4:lib/rails/application/configuration.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `Rails::Application#config` (`gem:railties-8.1.4:lib/rails/application.rb:449`) ← `Rails::Railtie.config` (`gem:railties-8.1.4:lib/rails/railtie.rb:145`) ← `<class:Application>` (`config/application.rb:22`) ← `<module:App>` (21) ← `<top (required)>` ← `Kernel#require_relative`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |

### Improvements

Call stacks with the largest decrease in bytes retained in their leaf frame.

Common call stack: `<top (required)>` (`config/environment.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `block in <main>` (`-e:2`) ← `Vernier.profile` (`gem:vernier-1.12.0:lib/vernier.rb:24`) ← `<main>` (`-e`)

|  Change |        Delta |            % |                Size | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ------: | -----------: | -----------: | ------------------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| removed |   -3.268 MiB | 11.3% → 0.0% |      3.27 MiB → 0 B | `Kernel#require_relative` ← `<top (required)>` (`gem:prism-2.3.0-aarch64-linux-gnu:lib/prism.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:railties-8.1.3.1:lib/rails/source_annotation_extractor.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:railties-8.1.3.1:lib/rails/application/configuration.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `Rails::Application#config` (`gem:railties-8.1.3.1:lib/rails/application.rb:453`) ← `Rails::Railtie.config` (`gem:railties-8.1.3.1:lib/rails/railtie.rb:145`) ← `<class:Application>` (`config/application.rb:22`) ← `<module:App>` (21) ← `<top (required)>` ← `Kernel#require_relative`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| removed | -205.195 KiB |  0.7% → 0.0% |       205 KiB → 0 B | `<module:Prism>` (`gem:prism-2.3.0-aarch64-linux-gnu:lib/prism/node.rb:15`) ← `<top (required)>` ← `Kernel#require_relative` ← `<top (required)>` (`gem:prism-2.3.0-aarch64-linux-gnu:lib/prism.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:railties-8.1.3.1:lib/rails/source_annotation_extractor.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:railties-8.1.3.1:lib/rails/application/configuration.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `Rails::Application#config` (`gem:railties-8.1.3.1:lib/rails/application.rb:453`) ← `Rails::Railtie.config` (`gem:railties-8.1.3.1:lib/rails/railtie.rb:145`) ← `<class:Application>` (`config/application.rb:22`) ← `<module:App>` (21) ← `<top (required)>` ← `Kernel#require_relative`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| removed |  -80.779 KiB |  0.3% → 0.0% |      80.8 KiB → 0 B | `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `block in <class:Railtie>` (`gem:actionpack-8.1.3.1:lib/action_controller/railtie.rb:36`) ← `BasicObject#instance_exec` ← `Rails::Initializable::Initializer#run` (`gem:railties-8.1.3.1:lib/rails/initializable.rb:23`) ← `Rails::Initializable#run_initializers` (100) ← `TSort.tsort_each` (`gem:tsort-0.2.0:lib/tsort.rb:226`) ← `TSort.each_strongly_connected_component` (345) ← `TSort.each_strongly_connected_component_from` (411) ← `TSort.each_strongly_connected_component` (345) ← `Array#each` ← `Rails::Initializable::Collection#each` (`gem:railties-8.1.3.1:lib/rails/initializable.rb:58`) ← `Method#call` ← `TSort.each_strongly_connected_component` (`gem:tsort-0.2.0:lib/tsort.rb:345`) ← `TSort.tsort_each` (226) ← `TSort#tsort_each` (205) ← `Rails::Initializable#run_initializers` (`gem:railties-8.1.3.1:lib/rails/initializable.rb:100`) ← `Rails::Application#initialize!` (`gem:railties-8.1.3.1:lib/rails/application.rb:440`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| removed |  -59.151 KiB |  0.2% → 0.0% |      59.2 KiB → 0 B | `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `block in <class:Railtie>` (`gem:actionpack-8.1.3.1:lib/action_controller/railtie.rb:36`) ← `BasicObject#instance_exec` ← `Rails::Initializable::Initializer#run` (`gem:railties-8.1.3.1:lib/rails/initializable.rb:23`) ← `Rails::Initializable#run_initializers` (100) ← `TSort.tsort_each` (`gem:tsort-0.2.0:lib/tsort.rb:226`) ← `TSort.each_strongly_connected_component` (345) ← `TSort.each_strongly_connected_component_from` (411) ← `TSort.each_strongly_connected_component` (345) ← `Array#each` ← `Rails::Initializable::Collection#each` (`gem:railties-8.1.3.1:lib/rails/initializable.rb:58`) ← `Method#call` ← `TSort.each_strongly_connected_component` (`gem:tsort-0.2.0:lib/tsort.rb:345`) ← `TSort.tsort_each` (226) ← `TSort#tsort_each` (205) ← `Rails::Initializable#run_initializers` (`gem:railties-8.1.3.1:lib/rails/initializable.rb:100`) ← `Rails::Application#initialize!` (`gem:railties-8.1.3.1:lib/rails/application.rb:440`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| removed |  -58.044 KiB |  0.2% → 0.0% |        58 KiB → 0 B | `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:actionview-8.1.3.1:lib/action_view/template/resolver.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `ActionView::PathRegistry.cast_file_system_resolvers` (`gem:actionview-8.1.3.1:lib/action_view/path_registry.rb:22`) ← `Array#map` ← `ActionView::PathRegistry.cast_file_system_resolvers` (`gem:actionview-8.1.3.1:lib/action_view/path_registry.rb:22`) ← `Thread::Mutex#synchronize` ← `ActionView::PathRegistry.cast_file_system_resolvers` (`gem:actionview-8.1.3.1:lib/action_view/path_registry.rb:22`) ← `ActionView::ViewPaths::ClassMethods#_build_view_paths` (`gem:actionview-8.1.3.1:lib/action_view/view_paths.rb:31`) ← `ActionView::ViewPaths::ClassMethods#prepend_view_path` (54) ← `block (2 levels) in <class:Engine>` (`gem:railties-8.1.3.1:lib/rails/engine.rb:616`) ← `Module#class_eval` ← `ActiveSupport::LazyLoadHooks#execute_hook` (`gem:activesupport-8.1.3.1:lib/active_support/lazy_load_hooks.rb:91`) ← `ActiveSupport::LazyLoadHooks#with_execution_control` (83) ← `ActiveSupport::LazyLoadHooks#execute_hook` (91) ← `ActiveSupport::LazyLoadHooks#run_load_hooks` (75) ← `Array#each` ← `ActiveSupport::LazyLoadHooks#run_load_hooks` (`gem:activesupport-8.1.3.1:lib/active_support/lazy_load_hooks.rb:75`) ← `<class:Base>` (`gem:actionpack-8.1.3.1:lib/action_controller/base.rb:208`) ← `<module:ActionController>` (10) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`app/controllers/application_controller.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `Module#const_get` ← `Zeitwerk::Cref#get` (`gem:zeitwerk-2.8.3:lib/zeitwerk/cref.rb:61`) ← `Zeitwerk::Loader::EagerLoad#actual_eager_load_dir` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:162`) ← `Zeitwerk::Loader::FileSystem#ls` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/file_system.rb:30`) ← `Array#each` ← `Zeitwerk::Loader::FileSystem#ls` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/file_system.rb:30`) ← `Zeitwerk::Loader::EagerLoad#actual_eager_load_dir` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:162`) ← `Zeitwerk::Loader::EagerLoad#eager_load` (10) ← `Hash#each` ← `Zeitwerk::Loader::EagerLoad#eager_load` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:10`) ← `Thread::Mutex#synchronize` ← `Zeitwerk::Loader::EagerLoad#eager_load` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:10`) ← `Zeitwerk::Loader.eager_load_all` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader.rb:453`) ← `Array#each` ← `Zeitwerk::Registry::Loaders#each` (`gem:zeitwerk-2.8.3:lib/zeitwerk/registry/loaders.rb:9`) ← `Zeitwerk::Loader.eager_load_all` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader.rb:453`) ← `block in <module:Finisher>` (`gem:railties-8.1.3.1:lib/rails/application/finisher.rb:76`) ← `BasicObject#instance_exec` ← `Rails::Initializable::Initializer#run` (`gem:railties-8.1.3.1:lib/rails/initializable.rb:23`) ← `Rails::Initializable#run_initializers` (100) ← `TSort.tsort_each` (`gem:tsort-0.2.0:lib/tsort.rb:226`) ← `TSort.each_strongly_connected_component` (345) ← `TSort.each_strongly_connected_component_from` (411) ← `TSort.each_strongly_connected_component` (345) ← `Array#each` ← `Rails::Initializable::Collection#each` (`gem:railties-8.1.3.1:lib/rails/initializable.rb:58`) ← `Method#call` ← `TSort.each_strongly_connected_component` (`gem:tsort-0.2.0:lib/tsort.rb:345`) ← `TSort.tsort_each` (226) ← `TSort#tsort_each` (205) ← `Rails::Initializable#run_initializers` (`gem:railties-8.1.3.1:lib/rails/initializable.rb:100`) ← `Rails::Application#initialize!` (`gem:railties-8.1.3.1:lib/rails/application.rb:440`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| removed |  -46.849 KiB |  0.2% → 0.0% |      46.8 KiB → 0 B | `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:actionview-8.1.3.1:lib/action_view/template/handlers/erb/erubi.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<class:ERB>` (`gem:actionview-8.1.3.1:lib/action_view/template/handlers/erb.rb:9`) ← `<module:Handlers>` (8) ← `<class:Template>` (7) ← `<module:ActionView>` (6) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `ActionView::Template::Handlers.extended` (`gem:actionview-8.1.3.1:lib/action_view/template/handlers.rb:12`) ← `Kernel#extend` ← `<class:Template>` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:7`) ← `<module:ActionView>` (5) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:actionview-8.1.3.1:lib/action_view/template/resolver.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `ActionView::PathRegistry.cast_file_system_resolvers` (`gem:actionview-8.1.3.1:lib/action_view/path_registry.rb:22`) ← `Array#map` ← `ActionView::PathRegistry.cast_file_system_resolvers` (`gem:actionview-8.1.3.1:lib/action_view/path_registry.rb:22`) ← `Thread::Mutex#synchronize` ← `ActionView::PathRegistry.cast_file_system_resolvers` (`gem:actionview-8.1.3.1:lib/action_view/path_registry.rb:22`) ← `ActionView::ViewPaths::ClassMethods#_build_view_paths` (`gem:actionview-8.1.3.1:lib/action_view/view_paths.rb:31`) ← `ActionView::ViewPaths::ClassMethods#prepend_view_path` (54) ← `block (2 levels) in <class:Engine>` (`gem:railties-8.1.3.1:lib/rails/engine.rb:616`) ← `Module#class_eval` ← `ActiveSupport::LazyLoadHooks#execute_hook` (`gem:activesupport-8.1.3.1:lib/active_support/lazy_load_hooks.rb:91`) ← `ActiveSupport::LazyLoadHooks#with_execution_control` (83) ← `ActiveSupport::LazyLoadHooks#execute_hook` (91) ← `ActiveSupport::LazyLoadHooks#run_load_hooks` (75) ← `Array#each` ← `ActiveSupport::LazyLoadHooks#run_load_hooks` (`gem:activesupport-8.1.3.1:lib/active_support/lazy_load_hooks.rb:75`) ← `<class:Base>` (`gem:actionpack-8.1.3.1:lib/action_controller/base.rb:208`) ← `<module:ActionController>` (10) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`app/controllers/application_controller.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `Module#const_get` ← `Zeitwerk::Cref#get` (`gem:zeitwerk-2.8.3:lib/zeitwerk/cref.rb:61`) ← `Zeitwerk::Loader::EagerLoad#actual_eager_load_dir` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:162`) ← `Zeitwerk::Loader::FileSystem#ls` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/file_system.rb:30`) ← `Array#each` ← `Zeitwerk::Loader::FileSystem#ls` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/file_system.rb:30`) ← `Zeitwerk::Loader::EagerLoad#actual_eager_load_dir` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:162`) ← `Zeitwerk::Loader::EagerLoad#eager_load` (10) ← `Hash#each` ← `Zeitwerk::Loader::EagerLoad#eager_load` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:10`) ← `Thread::Mutex#synchronize` ← `Zeitwerk::Loader::EagerLoad#eager_load` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:10`) ← `Zeitwerk::Loader.eager_load_all` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader.rb:453`) ← `Array#each` ← `Zeitwerk::Registry::Loaders#each` (`gem:zeitwerk-2.8.3:lib/zeitwerk/registry/loaders.rb:9`) ← `Zeitwerk::Loader.eager_load_all` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader.rb:453`) ← `block in <module:Finisher>` (`gem:railties-8.1.3.1:lib/rails/application/finisher.rb:76`) ← `BasicObject#instance_exec` ← `Rails::Initializable::Initializer#run` (`gem:railties-8.1.3.1:lib/rails/initializable.rb:23`) ← `Rails::Initializable#run_initializers` (100) ← `TSort.tsort_each` (`gem:tsort-0.2.0:lib/tsort.rb:226`) ← `TSort.each_strongly_connected_component` (345) ← `TSort.each_strongly_connected_component_from` (411) ← `TSort.each_strongly_connected_component` (345) ← `Array#each` ← `Rails::Initializable::Collection#each` (`gem:railties-8.1.3.1:lib/rails/initializable.rb:58`) ← `Method#call` ← `TSort.each_strongly_connected_component` (`gem:tsort-0.2.0:lib/tsort.rb:345`) ← `TSort.tsort_each` (226) ← `TSort#tsort_each` (205) ← `Rails::Initializable#run_initializers` (`gem:railties-8.1.3.1:lib/rails/initializable.rb:100`) ← `Rails::Application#initialize!` (`gem:railties-8.1.3.1:lib/rails/application.rb:440`) |
| removed |  -37.414 KiB |  0.1% → 0.0% |      37.4 KiB → 0 B | `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `ActionView::Template::Handlers.extended` (`gem:actionview-8.1.3.1:lib/action_view/template/handlers.rb:12`) ← `Kernel#extend` ← `<class:Template>` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:7`) ← `<module:ActionView>` (5) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:actionview-8.1.3.1:lib/action_view/template/resolver.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `ActionView::PathRegistry.cast_file_system_resolvers` (`gem:actionview-8.1.3.1:lib/action_view/path_registry.rb:22`) ← `Array#map` ← `ActionView::PathRegistry.cast_file_system_resolvers` (`gem:actionview-8.1.3.1:lib/action_view/path_registry.rb:22`) ← `Thread::Mutex#synchronize` ← `ActionView::PathRegistry.cast_file_system_resolvers` (`gem:actionview-8.1.3.1:lib/action_view/path_registry.rb:22`) ← `ActionView::ViewPaths::ClassMethods#_build_view_paths` (`gem:actionview-8.1.3.1:lib/action_view/view_paths.rb:31`) ← `ActionView::ViewPaths::ClassMethods#prepend_view_path` (54) ← `block (2 levels) in <class:Engine>` (`gem:railties-8.1.3.1:lib/rails/engine.rb:616`) ← `Module#class_eval` ← `ActiveSupport::LazyLoadHooks#execute_hook` (`gem:activesupport-8.1.3.1:lib/active_support/lazy_load_hooks.rb:91`) ← `ActiveSupport::LazyLoadHooks#with_execution_control` (83) ← `ActiveSupport::LazyLoadHooks#execute_hook` (91) ← `ActiveSupport::LazyLoadHooks#run_load_hooks` (75) ← `Array#each` ← `ActiveSupport::LazyLoadHooks#run_load_hooks` (`gem:activesupport-8.1.3.1:lib/active_support/lazy_load_hooks.rb:75`) ← `<class:Base>` (`gem:actionpack-8.1.3.1:lib/action_controller/base.rb:208`) ← `<module:ActionController>` (10) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`app/controllers/application_controller.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `Module#const_get` ← `Zeitwerk::Cref#get` (`gem:zeitwerk-2.8.3:lib/zeitwerk/cref.rb:61`) ← `Zeitwerk::Loader::EagerLoad#actual_eager_load_dir` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:162`) ← `Zeitwerk::Loader::FileSystem#ls` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/file_system.rb:30`) ← `Array#each` ← `Zeitwerk::Loader::FileSystem#ls` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/file_system.rb:30`) ← `Zeitwerk::Loader::EagerLoad#actual_eager_load_dir` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:162`) ← `Zeitwerk::Loader::EagerLoad#eager_load` (10) ← `Hash#each` ← `Zeitwerk::Loader::EagerLoad#eager_load` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:10`) ← `Thread::Mutex#synchronize` ← `Zeitwerk::Loader::EagerLoad#eager_load` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:10`) ← `Zeitwerk::Loader.eager_load_all` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader.rb:453`) ← `Array#each` ← `Zeitwerk::Registry::Loaders#each` (`gem:zeitwerk-2.8.3:lib/zeitwerk/registry/loaders.rb:9`) ← `Zeitwerk::Loader.eager_load_all` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader.rb:453`) ← `block in <module:Finisher>` (`gem:railties-8.1.3.1:lib/rails/application/finisher.rb:76`) ← `BasicObject#instance_exec` ← `Rails::Initializable::Initializer#run` (`gem:railties-8.1.3.1:lib/rails/initializable.rb:23`) ← `Rails::Initializable#run_initializers` (100) ← `TSort.tsort_each` (`gem:tsort-0.2.0:lib/tsort.rb:226`) ← `TSort.each_strongly_connected_component` (345) ← `TSort.each_strongly_connected_component_from` (411) ← `TSort.each_strongly_connected_component` (345) ← `Array#each` ← `Rails::Initializable::Collection#each` (`gem:railties-8.1.3.1:lib/rails/initializable.rb:58`) ← `Method#call` ← `TSort.each_strongly_connected_component` (`gem:tsort-0.2.0:lib/tsort.rb:345`) ← `TSort.tsort_each` (226) ← `TSort#tsort_each` (205) ← `Rails::Initializable#run_initializers` (`gem:railties-8.1.3.1:lib/rails/initializable.rb:100`) ← `Rails::Application#initialize!` (`gem:railties-8.1.3.1:lib/rails/application.rb:440`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| removed |  -27.476 KiB |  0.1% → 0.0% |      27.5 KiB → 0 B | `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<class:DependencyTracker>` (`gem:actionview-8.1.3.1:lib/action_view/dependency_tracker.rb:8`) ← `<module:ActionView>` (7) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:actionview-8.1.3.1:lib/action_view/digestor.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `Module#const_get` ← `ActiveSupport::Autoload#eager_load!` (`gem:activesupport-8.1.3.1:lib/active_support/dependencies/autoload.rb:65`) ← `Array#each` ← `ActiveSupport::Autoload#eager_load!` (`gem:activesupport-8.1.3.1:lib/active_support/dependencies/autoload.rb:65`) ← `ActionView.eager_load!` (`gem:actionview-8.1.3.1:lib/action_view.rb:97`) ← `Array#each` ← `block in <module:Finisher>` (`gem:railties-8.1.3.1:lib/rails/application/finisher.rb:76`) ← `BasicObject#instance_exec` ← `Rails::Initializable::Initializer#run` (`gem:railties-8.1.3.1:lib/rails/initializable.rb:23`) ← `Rails::Initializable#run_initializers` (100) ← `TSort.tsort_each` (`gem:tsort-0.2.0:lib/tsort.rb:226`) ← `TSort.each_strongly_connected_component` (345) ← `TSort.each_strongly_connected_component_from` (411) ← `TSort.each_strongly_connected_component` (345) ← `Array#each` ← `Rails::Initializable::Collection#each` (`gem:railties-8.1.3.1:lib/rails/initializable.rb:58`) ← `Method#call` ← `TSort.each_strongly_connected_component` (`gem:tsort-0.2.0:lib/tsort.rb:345`) ← `TSort.tsort_each` (226) ← `TSort#tsort_each` (205) ← `Rails::Initializable#run_initializers` (`gem:railties-8.1.3.1:lib/rails/initializable.rb:100`) ← `Rails::Application#initialize!` (`gem:railties-8.1.3.1:lib/rails/application.rb:440`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  -75.9% |  -23.353 KiB | 0.1% → <0.1% | 30.8 KiB → 7.42 KiB | `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/core_ext/string/output_safety.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/railtie.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionpack-8.1.4:lib/action_controller/railtie.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`config/application.rb`) ← `Kernel#require_relative`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| removed |  -21.219 KiB |  0.1% → 0.0% |      21.2 KiB → 0 B | `Kernel#require_relative` ← `<module:RenderParser>` (`gem:actionview-8.1.3.1:lib/action_view/render_parser.rb:4`) ← `<module:ActionView>` (3) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:actionview-8.1.3.1:lib/action_view/dependency_tracker.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:actionview-8.1.3.1:lib/action_view/digestor.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `Module#const_get` ← `ActiveSupport::Autoload#eager_load!` (`gem:activesupport-8.1.3.1:lib/active_support/dependencies/autoload.rb:65`) ← `Array#each` ← `ActiveSupport::Autoload#eager_load!` (`gem:activesupport-8.1.3.1:lib/active_support/dependencies/autoload.rb:65`) ← `ActionView.eager_load!` (`gem:actionview-8.1.3.1:lib/action_view.rb:97`) ← `Array#each` ← `block in <module:Finisher>` (`gem:railties-8.1.3.1:lib/rails/application/finisher.rb:76`) ← `BasicObject#instance_exec` ← `Rails::Initializable::Initializer#run` (`gem:railties-8.1.3.1:lib/rails/initializable.rb:23`) ← `Rails::Initializable#run_initializers` (100) ← `TSort.tsort_each` (`gem:tsort-0.2.0:lib/tsort.rb:226`) ← `TSort.each_strongly_connected_component` (345) ← `TSort.each_strongly_connected_component_from` (411) ← `TSort.each_strongly_connected_component` (345) ← `Array#each` ← `Rails::Initializable::Collection#each` (`gem:railties-8.1.3.1:lib/rails/initializable.rb:58`) ← `Method#call` ← `TSort.each_strongly_connected_component` (`gem:tsort-0.2.0:lib/tsort.rb:345`) ← `TSort.tsort_each` (226) ← `TSort#tsort_each` (205) ← `Rails::Initializable#run_initializers` (`gem:railties-8.1.3.1:lib/rails/initializable.rb:100`) ← `Rails::Application#initialize!` (`gem:railties-8.1.3.1:lib/rails/application.rb:440`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| removed |  -21.057 KiB |  0.1% → 0.0% |      21.1 KiB → 0 B | `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<class:Template>` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:7`) ← `<module:ActionView>` (5) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:actionview-8.1.3.1:lib/action_view/template/resolver.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `ActionView::PathRegistry.cast_file_system_resolvers` (`gem:actionview-8.1.3.1:lib/action_view/path_registry.rb:22`) ← `Array#map` ← `ActionView::PathRegistry.cast_file_system_resolvers` (`gem:actionview-8.1.3.1:lib/action_view/path_registry.rb:22`) ← `Thread::Mutex#synchronize` ← `ActionView::PathRegistry.cast_file_system_resolvers` (`gem:actionview-8.1.3.1:lib/action_view/path_registry.rb:22`) ← `ActionView::ViewPaths::ClassMethods#_build_view_paths` (`gem:actionview-8.1.3.1:lib/action_view/view_paths.rb:31`) ← `ActionView::ViewPaths::ClassMethods#prepend_view_path` (54) ← `block (2 levels) in <class:Engine>` (`gem:railties-8.1.3.1:lib/rails/engine.rb:616`) ← `Module#class_eval` ← `ActiveSupport::LazyLoadHooks#execute_hook` (`gem:activesupport-8.1.3.1:lib/active_support/lazy_load_hooks.rb:91`) ← `ActiveSupport::LazyLoadHooks#with_execution_control` (83) ← `ActiveSupport::LazyLoadHooks#execute_hook` (91) ← `ActiveSupport::LazyLoadHooks#run_load_hooks` (75) ← `Array#each` ← `ActiveSupport::LazyLoadHooks#run_load_hooks` (`gem:activesupport-8.1.3.1:lib/active_support/lazy_load_hooks.rb:75`) ← `<class:Base>` (`gem:actionpack-8.1.3.1:lib/action_controller/base.rb:208`) ← `<module:ActionController>` (10) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`app/controllers/application_controller.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `Module#const_get` ← `Zeitwerk::Cref#get` (`gem:zeitwerk-2.8.3:lib/zeitwerk/cref.rb:61`) ← `Zeitwerk::Loader::EagerLoad#actual_eager_load_dir` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:162`) ← `Zeitwerk::Loader::FileSystem#ls` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/file_system.rb:30`) ← `Array#each` ← `Zeitwerk::Loader::FileSystem#ls` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/file_system.rb:30`) ← `Zeitwerk::Loader::EagerLoad#actual_eager_load_dir` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:162`) ← `Zeitwerk::Loader::EagerLoad#eager_load` (10) ← `Hash#each` ← `Zeitwerk::Loader::EagerLoad#eager_load` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:10`) ← `Thread::Mutex#synchronize` ← `Zeitwerk::Loader::EagerLoad#eager_load` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:10`) ← `Zeitwerk::Loader.eager_load_all` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader.rb:453`) ← `Array#each` ← `Zeitwerk::Registry::Loaders#each` (`gem:zeitwerk-2.8.3:lib/zeitwerk/registry/loaders.rb:9`) ← `Zeitwerk::Loader.eager_load_all` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader.rb:453`) ← `block in <module:Finisher>` (`gem:railties-8.1.3.1:lib/rails/application/finisher.rb:76`) ← `BasicObject#instance_exec` ← `Rails::Initializable::Initializer#run` (`gem:railties-8.1.3.1:lib/rails/initializable.rb:23`) ← `Rails::Initializable#run_initializers` (100) ← `TSort.tsort_each` (`gem:tsort-0.2.0:lib/tsort.rb:226`) ← `TSort.each_strongly_connected_component` (345) ← `TSort.each_strongly_connected_component_from` (411) ← `TSort.each_strongly_connected_component` (345) ← `Array#each` ← `Rails::Initializable::Collection#each` (`gem:railties-8.1.3.1:lib/rails/initializable.rb:58`) ← `Method#call` ← `TSort.each_strongly_connected_component` (`gem:tsort-0.2.0:lib/tsort.rb:345`) ← `TSort.tsort_each` (226) ← `TSort#tsort_each` (205) ← `Rails::Initializable#run_initializers` (`gem:railties-8.1.3.1:lib/rails/initializable.rb:100`) ← `Rails::Application#initialize!` (`gem:railties-8.1.3.1:lib/rails/application.rb:440`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| removed |  -16.739 KiB |  0.1% → 0.0% |      16.7 KiB → 0 B | `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<class:ERB>` (`gem:actionview-8.1.3.1:lib/action_view/template/handlers/erb.rb:9`) ← `<module:Handlers>` (8) ← `<class:Template>` (7) ← `<module:ActionView>` (6) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `ActionView::Template::Handlers.extended` (`gem:actionview-8.1.3.1:lib/action_view/template/handlers.rb:12`) ← `Kernel#extend` ← `<class:Template>` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:7`) ← `<module:ActionView>` (5) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:actionview-8.1.3.1:lib/action_view/template/resolver.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `ActionView::PathRegistry.cast_file_system_resolvers` (`gem:actionview-8.1.3.1:lib/action_view/path_registry.rb:22`) ← `Array#map` ← `ActionView::PathRegistry.cast_file_system_resolvers` (`gem:actionview-8.1.3.1:lib/action_view/path_registry.rb:22`) ← `Thread::Mutex#synchronize` ← `ActionView::PathRegistry.cast_file_system_resolvers` (`gem:actionview-8.1.3.1:lib/action_view/path_registry.rb:22`) ← `ActionView::ViewPaths::ClassMethods#_build_view_paths` (`gem:actionview-8.1.3.1:lib/action_view/view_paths.rb:31`) ← `ActionView::ViewPaths::ClassMethods#prepend_view_path` (54) ← `block (2 levels) in <class:Engine>` (`gem:railties-8.1.3.1:lib/rails/engine.rb:616`) ← `Module#class_eval` ← `ActiveSupport::LazyLoadHooks#execute_hook` (`gem:activesupport-8.1.3.1:lib/active_support/lazy_load_hooks.rb:91`) ← `ActiveSupport::LazyLoadHooks#with_execution_control` (83) ← `ActiveSupport::LazyLoadHooks#execute_hook` (91) ← `ActiveSupport::LazyLoadHooks#run_load_hooks` (75) ← `Array#each` ← `ActiveSupport::LazyLoadHooks#run_load_hooks` (`gem:activesupport-8.1.3.1:lib/active_support/lazy_load_hooks.rb:75`) ← `<class:Base>` (`gem:actionpack-8.1.3.1:lib/action_controller/base.rb:208`) ← `<module:ActionController>` (10) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`app/controllers/application_controller.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `Module#const_get` ← `Zeitwerk::Cref#get` (`gem:zeitwerk-2.8.3:lib/zeitwerk/cref.rb:61`) ← `Zeitwerk::Loader::EagerLoad#actual_eager_load_dir` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:162`) ← `Zeitwerk::Loader::FileSystem#ls` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/file_system.rb:30`) ← `Array#each` ← `Zeitwerk::Loader::FileSystem#ls` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/file_system.rb:30`) ← `Zeitwerk::Loader::EagerLoad#actual_eager_load_dir` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:162`) ← `Zeitwerk::Loader::EagerLoad#eager_load` (10) ← `Hash#each` ← `Zeitwerk::Loader::EagerLoad#eager_load` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:10`) ← `Thread::Mutex#synchronize` ← `Zeitwerk::Loader::EagerLoad#eager_load` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:10`) ← `Zeitwerk::Loader.eager_load_all` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader.rb:453`) ← `Array#each` ← `Zeitwerk::Registry::Loaders#each` (`gem:zeitwerk-2.8.3:lib/zeitwerk/registry/loaders.rb:9`) ← `Zeitwerk::Loader.eager_load_all` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader.rb:453`) ← `block in <module:Finisher>` (`gem:railties-8.1.3.1:lib/rails/application/finisher.rb:76`) ← `BasicObject#instance_exec` ← `Rails::Initializable::Initializer#run` (`gem:railties-8.1.3.1:lib/rails/initializable.rb:23`) ← `Rails::Initializable#run_initializers` (100) ← `TSort.tsort_each` (`gem:tsort-0.2.0:lib/tsort.rb:226`) ← `TSort.each_strongly_connected_component` (345) ← `TSort.each_strongly_connected_component_from` (411) ← `TSort.each_strongly_connected_component` (345) ← `Array#each` ← `Rails::Initializable::Collection#each` (`gem:railties-8.1.3.1:lib/rails/initializable.rb:58`) ← `Method#call` ← `TSort.each_strongly_connected_component` (`gem:tsort-0.2.0:lib/tsort.rb:345`) ← `TSort.tsort_each` (226) ← `TSort#tsort_each` (205) ← `Rails::Initializable#run_initializers` (`gem:railties-8.1.3.1:lib/rails/initializable.rb:100`) ← `Rails::Application#initialize!` (`gem:railties-8.1.3.1:lib/rails/application.rb:440`)                                                                                                                                                                                                                                                           |
| removed |  -16.226 KiB |  0.1% → 0.0% |      16.2 KiB → 0 B | `Module#class_eval` ← `Class#class_attribute` (`gem:activesupport-8.1.3.1:lib/active_support/core_ext/class/attribute.rb:86`) ← `<class:ERB>` (`gem:actionview-8.1.3.1:lib/action_view/template/handlers/erb.rb:9`) ← `<module:Handlers>` (8) ← `<class:Template>` (7) ← `<module:ActionView>` (6) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `ActionView::Template::Handlers.extended` (`gem:actionview-8.1.3.1:lib/action_view/template/handlers.rb:12`) ← `Kernel#extend` ← `<class:Template>` (`gem:actionview-8.1.3.1:lib/action_view/template.rb:7`) ← `<module:ActionView>` (5) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:actionview-8.1.3.1:lib/action_view/template/resolver.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `ActionView::PathRegistry.cast_file_system_resolvers` (`gem:actionview-8.1.3.1:lib/action_view/path_registry.rb:22`) ← `Array#map` ← `ActionView::PathRegistry.cast_file_system_resolvers` (`gem:actionview-8.1.3.1:lib/action_view/path_registry.rb:22`) ← `Thread::Mutex#synchronize` ← `ActionView::PathRegistry.cast_file_system_resolvers` (`gem:actionview-8.1.3.1:lib/action_view/path_registry.rb:22`) ← `ActionView::ViewPaths::ClassMethods#_build_view_paths` (`gem:actionview-8.1.3.1:lib/action_view/view_paths.rb:31`) ← `ActionView::ViewPaths::ClassMethods#prepend_view_path` (54) ← `block (2 levels) in <class:Engine>` (`gem:railties-8.1.3.1:lib/rails/engine.rb:616`) ← `Module#class_eval` ← `ActiveSupport::LazyLoadHooks#execute_hook` (`gem:activesupport-8.1.3.1:lib/active_support/lazy_load_hooks.rb:91`) ← `ActiveSupport::LazyLoadHooks#with_execution_control` (83) ← `ActiveSupport::LazyLoadHooks#execute_hook` (91) ← `ActiveSupport::LazyLoadHooks#run_load_hooks` (75) ← `Array#each` ← `ActiveSupport::LazyLoadHooks#run_load_hooks` (`gem:activesupport-8.1.3.1:lib/active_support/lazy_load_hooks.rb:75`) ← `<class:Base>` (`gem:actionpack-8.1.3.1:lib/action_controller/base.rb:208`) ← `<module:ActionController>` (10) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`app/controllers/application_controller.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `Module#const_get` ← `Zeitwerk::Cref#get` (`gem:zeitwerk-2.8.3:lib/zeitwerk/cref.rb:61`) ← `Zeitwerk::Loader::EagerLoad#actual_eager_load_dir` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:162`) ← `Zeitwerk::Loader::FileSystem#ls` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/file_system.rb:30`) ← `Array#each` ← `Zeitwerk::Loader::FileSystem#ls` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/file_system.rb:30`) ← `Zeitwerk::Loader::EagerLoad#actual_eager_load_dir` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:162`) ← `Zeitwerk::Loader::EagerLoad#eager_load` (10) ← `Hash#each` ← `Zeitwerk::Loader::EagerLoad#eager_load` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:10`) ← `Thread::Mutex#synchronize` ← `Zeitwerk::Loader::EagerLoad#eager_load` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:10`) ← `Zeitwerk::Loader.eager_load_all` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader.rb:453`) ← `Array#each` ← `Zeitwerk::Registry::Loaders#each` (`gem:zeitwerk-2.8.3:lib/zeitwerk/registry/loaders.rb:9`) ← `Zeitwerk::Loader.eager_load_all` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader.rb:453`) ← `block in <module:Finisher>` (`gem:railties-8.1.3.1:lib/rails/application/finisher.rb:76`) ← `BasicObject#instance_exec` ← `Rails::Initializable::Initializer#run` (`gem:railties-8.1.3.1:lib/rails/initializable.rb:23`) ← `Rails::Initializable#run_initializers` (100) ← `TSort.tsort_each` (`gem:tsort-0.2.0:lib/tsort.rb:226`) ← `TSort.each_strongly_connected_component` (345) ← `TSort.each_strongly_connected_component_from` (411) ← `TSort.each_strongly_connected_component` (345) ← `Array#each` ← `Rails::Initializable::Collection#each` (`gem:railties-8.1.3.1:lib/rails/initializable.rb:58`) ← `Method#call` ← `TSort.each_strongly_connected_component` (`gem:tsort-0.2.0:lib/tsort.rb:345`) ← `TSort.tsort_each` (226) ← `TSort#tsort_each` (205) ← `Rails::Initializable#run_initializers` (`gem:railties-8.1.3.1:lib/rails/initializable.rb:100`) ← `Rails::Application#initialize!` (`gem:railties-8.1.3.1:lib/rails/application.rb:440`)                                                                                                                                                                                                                                                                                      |
| removed |  -16.143 KiB |  0.1% → 0.0% |      16.1 KiB → 0 B | `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:railties-8.1.3.1:lib/rails/source_annotation_extractor.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:railties-8.1.3.1:lib/rails/application/configuration.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `Rails::Application#config` (`gem:railties-8.1.3.1:lib/rails/application.rb:453`) ← `Rails::Railtie.config` (`gem:railties-8.1.3.1:lib/rails/railtie.rb:145`) ← `<class:Application>` (`config/application.rb:22`) ← `<module:App>` (21) ← `<top (required)>` ← `Kernel#require_relative`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| removed |   -15.57 KiB |  0.1% → 0.0% |      15.6 KiB → 0 B | `<module:Prism>` (`gem:prism-2.3.0-aarch64-linux-gnu:lib/prism/parse_result.rb:6`) ← `<top (required)>` ← `Kernel#require_relative` ← `<top (required)>` (`gem:prism-2.3.0-aarch64-linux-gnu:lib/prism.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:railties-8.1.3.1:lib/rails/source_annotation_extractor.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:railties-8.1.3.1:lib/rails/application/configuration.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `Rails::Application#config` (`gem:railties-8.1.3.1:lib/rails/application.rb:453`) ← `Rails::Railtie.config` (`gem:railties-8.1.3.1:lib/rails/railtie.rb:145`) ← `<class:Application>` (`config/application.rb:22`) ← `<module:App>` (21) ← `<top (required)>` ← `Kernel#require_relative`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  -59.1% |  -14.413 KiB | 0.1% → <0.1% | 24.4 KiB → 9.96 KiB | `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `block in <module:ViewPaths>` (`gem:actionview-8.1.4:lib/action_view/view_paths.rb:7`) ← `Module#class_eval` ← `ActiveSupport::Concern#append_features` (`gem:activesupport-8.1.4:lib/active_support/concern.rb:129`) ← `Module#include` ← `ActiveSupport::Concern#append_features` (`gem:activesupport-8.1.4:lib/active_support/concern.rb:129`) ← `Array#each` ← `ActiveSupport::Concern#append_features` (`gem:activesupport-8.1.4:lib/active_support/concern.rb:129`) ← `Module#include` ← `<class:Base>` (`gem:actionpack-8.1.4:lib/action_controller/base.rb:208`) ← `<module:ActionController>` (10) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`app/controllers/application_controller.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `Module#const_get` ← `Zeitwerk::Cref#get` (`gem:zeitwerk-2.8.3:lib/zeitwerk/cref.rb:61`) ← `Zeitwerk::Loader::EagerLoad#actual_eager_load_dir` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:162`) ← `Zeitwerk::Loader::FileSystem#ls` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/file_system.rb:30`) ← `Array#each` ← `Zeitwerk::Loader::FileSystem#ls` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/file_system.rb:30`) ← `Zeitwerk::Loader::EagerLoad#actual_eager_load_dir` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:162`) ← `Zeitwerk::Loader::EagerLoad#eager_load` (10) ← `Hash#each` ← `Zeitwerk::Loader::EagerLoad#eager_load` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:10`) ← `Thread::Mutex#synchronize` ← `Zeitwerk::Loader::EagerLoad#eager_load` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:10`) ← `Zeitwerk::Loader.eager_load_all` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader.rb:453`) ← `Array#each` ← `Zeitwerk::Registry::Loaders#each` (`gem:zeitwerk-2.8.3:lib/zeitwerk/registry/loaders.rb:9`) ← `Zeitwerk::Loader.eager_load_all` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader.rb:453`) ← `block in <module:Finisher>` (`gem:railties-8.1.4:lib/rails/application/finisher.rb:76`) ← `BasicObject#instance_exec` ← `Rails::Initializable::Initializer#run` (`gem:railties-8.1.4:lib/rails/initializable.rb:23`) ← `Rails::Initializable#run_initializers` (100) ← `TSort.tsort_each` (`gem:tsort-0.2.0:lib/tsort.rb:226`) ← `TSort.each_strongly_connected_component` (345) ← `TSort.each_strongly_connected_component_from` (411) ← `TSort.each_strongly_connected_component` (345) ← `Array#each` ← `Rails::Initializable::Collection#each` (`gem:railties-8.1.4:lib/rails/initializable.rb:58`) ← `Method#call` ← `TSort.each_strongly_connected_component` (`gem:tsort-0.2.0:lib/tsort.rb:345`) ← `TSort.tsort_each` (226) ← `TSort#tsort_each` (205) ← `Rails::Initializable#run_initializers` (`gem:railties-8.1.4:lib/rails/initializable.rb:100`) ← `Rails::Application#initialize!` (`gem:railties-8.1.4:lib/rails/application.rb:436`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| removed |  -10.586 KiB | <0.1% → 0.0% |      10.6 KiB → 0 B | `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:actionpack-8.1.3.1:lib/action_dispatch/http/response.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:actionpack-8.1.3.1:lib/action_controller/metal/live.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `block in <class:Railtie>` (`gem:actionpack-8.1.3.1:lib/action_controller/railtie.rb:36`) ← `BasicObject#instance_exec` ← `Rails::Initializable::Initializer#run` (`gem:railties-8.1.3.1:lib/rails/initializable.rb:23`) ← `Rails::Initializable#run_initializers` (100) ← `TSort.tsort_each` (`gem:tsort-0.2.0:lib/tsort.rb:226`) ← `TSort.each_strongly_connected_component` (345) ← `TSort.each_strongly_connected_component_from` (411) ← `TSort.each_strongly_connected_component` (345) ← `Array#each` ← `Rails::Initializable::Collection#each` (`gem:railties-8.1.3.1:lib/rails/initializable.rb:58`) ← `Method#call` ← `TSort.each_strongly_connected_component` (`gem:tsort-0.2.0:lib/tsort.rb:345`) ← `TSort.tsort_each` (226) ← `TSort#tsort_each` (205) ← `Rails::Initializable#run_initializers` (`gem:railties-8.1.3.1:lib/rails/initializable.rb:100`) ← `Rails::Application#initialize!` (`gem:railties-8.1.3.1:lib/rails/application.rb:440`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| removed |   -9.062 KiB | <0.1% → 0.0% |      9.06 KiB → 0 B | `Module#module_eval` ← `ActiveSupport::Delegation.generate` (`gem:activesupport-8.1.3.1:lib/active_support/delegation.rb:21`) ← `Module#delegate` (`gem:activesupport-8.1.3.1:lib/active_support/core_ext/module/delegation.rb:160`) ← `<class:PathSet>` (`gem:actionview-8.1.3.1:lib/action_view/path_set.rb:11`) ← `<module:ActionView>` (3) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `block in <module:ViewPaths>` (`gem:actionview-8.1.3.1:lib/action_view/view_paths.rb:7`) ← `Module#class_eval` ← `ActiveSupport::Concern#append_features` (`gem:activesupport-8.1.3.1:lib/active_support/concern.rb:129`) ← `Module#include` ← `ActiveSupport::Concern#append_features` (`gem:activesupport-8.1.3.1:lib/active_support/concern.rb:129`) ← `Array#each` ← `ActiveSupport::Concern#append_features` (`gem:activesupport-8.1.3.1:lib/active_support/concern.rb:129`) ← `Module#include` ← `<class:Base>` (`gem:actionpack-8.1.3.1:lib/action_controller/base.rb:208`) ← `<module:ActionController>` (10) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`app/controllers/application_controller.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `Module#const_get` ← `Zeitwerk::Cref#get` (`gem:zeitwerk-2.8.3:lib/zeitwerk/cref.rb:61`) ← `Zeitwerk::Loader::EagerLoad#actual_eager_load_dir` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:162`) ← `Zeitwerk::Loader::FileSystem#ls` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/file_system.rb:30`) ← `Array#each` ← `Zeitwerk::Loader::FileSystem#ls` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/file_system.rb:30`) ← `Zeitwerk::Loader::EagerLoad#actual_eager_load_dir` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:162`) ← `Zeitwerk::Loader::EagerLoad#eager_load` (10) ← `Hash#each` ← `Zeitwerk::Loader::EagerLoad#eager_load` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:10`) ← `Thread::Mutex#synchronize` ← `Zeitwerk::Loader::EagerLoad#eager_load` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:10`) ← `Zeitwerk::Loader.eager_load_all` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader.rb:453`) ← `Array#each` ← `Zeitwerk::Registry::Loaders#each` (`gem:zeitwerk-2.8.3:lib/zeitwerk/registry/loaders.rb:9`) ← `Zeitwerk::Loader.eager_load_all` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader.rb:453`) ← `block in <module:Finisher>` (`gem:railties-8.1.3.1:lib/rails/application/finisher.rb:76`) ← `BasicObject#instance_exec` ← `Rails::Initializable::Initializer#run` (`gem:railties-8.1.3.1:lib/rails/initializable.rb:23`) ← `Rails::Initializable#run_initializers` (100) ← `TSort.tsort_each` (`gem:tsort-0.2.0:lib/tsort.rb:226`) ← `TSort.each_strongly_connected_component` (345) ← `TSort.each_strongly_connected_component_from` (411) ← `TSort.each_strongly_connected_component` (345) ← `Array#each` ← `Rails::Initializable::Collection#each` (`gem:railties-8.1.3.1:lib/rails/initializable.rb:58`) ← `Method#call` ← `TSort.each_strongly_connected_component` (`gem:tsort-0.2.0:lib/tsort.rb:345`) ← `TSort.tsort_each` (226) ← `TSort#tsort_each` (205) ← `Rails::Initializable#run_initializers` (`gem:railties-8.1.3.1:lib/rails/initializable.rb:100`) ← `Rails::Application#initialize!` (`gem:railties-8.1.3.1:lib/rails/application.rb:440`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| removed |   -8.453 KiB | <0.1% → 0.0% |      8.45 KiB → 0 B | `<top (required)>` (`gem:prism-2.3.0-aarch64-linux-gnu:lib/prism.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:railties-8.1.3.1:lib/rails/source_annotation_extractor.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:railties-8.1.3.1:lib/rails/application/configuration.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `Rails::Application#config` (`gem:railties-8.1.3.1:lib/rails/application.rb:453`) ← `Rails::Railtie.config` (`gem:railties-8.1.3.1:lib/rails/railtie.rb:145`) ← `<class:Application>` (`config/application.rb:22`) ← `<module:App>` (21) ← `<top (required)>` ← `Kernel#require_relative`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  -35.4% |   -8.082 KiB | 0.1% → <0.1% | 22.8 KiB → 14.7 KiB | `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:actionpack-8.1.4:lib/abstract_controller/rendering.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<class:Base>` (`gem:actionpack-8.1.4:lib/action_controller/base.rb:208`) ← `<module:ActionController>` (10) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`app/controllers/application_controller.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `Module#const_get` ← `Zeitwerk::Cref#get` (`gem:zeitwerk-2.8.3:lib/zeitwerk/cref.rb:61`) ← `Zeitwerk::Loader::EagerLoad#actual_eager_load_dir` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:162`) ← `Zeitwerk::Loader::FileSystem#ls` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/file_system.rb:30`) ← `Array#each` ← `Zeitwerk::Loader::FileSystem#ls` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/file_system.rb:30`) ← `Zeitwerk::Loader::EagerLoad#actual_eager_load_dir` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:162`) ← `Zeitwerk::Loader::EagerLoad#eager_load` (10) ← `Hash#each` ← `Zeitwerk::Loader::EagerLoad#eager_load` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:10`) ← `Thread::Mutex#synchronize` ← `Zeitwerk::Loader::EagerLoad#eager_load` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:10`) ← `Zeitwerk::Loader.eager_load_all` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader.rb:453`) ← `Array#each` ← `Zeitwerk::Registry::Loaders#each` (`gem:zeitwerk-2.8.3:lib/zeitwerk/registry/loaders.rb:9`) ← `Zeitwerk::Loader.eager_load_all` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader.rb:453`) ← `block in <module:Finisher>` (`gem:railties-8.1.4:lib/rails/application/finisher.rb:76`) ← `BasicObject#instance_exec` ← `Rails::Initializable::Initializer#run` (`gem:railties-8.1.4:lib/rails/initializable.rb:23`) ← `Rails::Initializable#run_initializers` (100) ← `TSort.tsort_each` (`gem:tsort-0.2.0:lib/tsort.rb:226`) ← `TSort.each_strongly_connected_component` (345) ← `TSort.each_strongly_connected_component_from` (411) ← `TSort.each_strongly_connected_component` (345) ← `Array#each` ← `Rails::Initializable::Collection#each` (`gem:railties-8.1.4:lib/rails/initializable.rb:58`) ← `Method#call` ← `TSort.each_strongly_connected_component` (`gem:tsort-0.2.0:lib/tsort.rb:345`) ← `TSort.tsort_each` (226) ← `TSort#tsort_each` (205) ← `Rails::Initializable#run_initializers` (`gem:railties-8.1.4:lib/rails/initializable.rb:100`) ← `Rails::Application#initialize!` (`gem:railties-8.1.4:lib/rails/application.rb:436`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
