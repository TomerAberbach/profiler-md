# Retained heap profile

Retained 28.9 MiB.

| Category         |     % |     Size |
| ---------------- | ----: | -------: |
| Native           | 88.3% | 25.5 MiB |
| Third-party      | 10.8% | 3.13 MiB |
| Standard library |  0.8% |  225 KiB |
| Ours             |  0.1% | 21.9 KiB |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
└── … 28.8 MiB (99.8%, self 46.5%) Kernel.require
    ├── 3.7 MiB (12.8%) <top (required)> at gem:prism-2.3.0-aarch64-linux-gnu:lib/prism.rb
    │   └── 3.68 MiB (12.8%, self 11.4%, self 27.7% globally) Kernel#require_relative
    │       └── 384 KiB (1.3%) <top (required)> at gem:prism-2.3.0-aarch64-linux-gnu:lib/prism/node.rb
    │           └── 384 KiB (1.3%, self 0.7%) <module:Prism> at 15
    │               └── 179 KiB (0.6%) 153 more callees, led by (<0.1%) <class:Node> at 30
    ├── … 1.48 MiB (5.1%) BasicObject#instance_exec
    │   ├── … 1.07 MiB (3.7%) JSON::Ext::Parser.parse
    │   ├── … 174 KiB (0.6%, self 1.1% globally) Class#new
    │   │   └── 131 KiB (0.4%) TZInfo::DataSources::ZoneinfoDataSource#initialize at gem:tzinfo-2.0.6:lib/tzinfo/data_sources/zoneinfo_data_source.rb:237
    │   │       ├── 88.8 KiB (0.3%) TZInfo::DataSources::ZoneinfoDataSource#load_countries at 463
    │   │       └── 39.5 KiB (0.1%) TZInfo::DataSources::ZoneinfoDataSource#load_timezone_identifiers at 414
    │   │           └── … 34.4 KiB (0.1%) Array#join
    │   └── 97.6 KiB (0.3%) block in <module:Finisher> at gem:railties-8.1.4:lib/rails/application/finisher.rb:76
    ├── 1.47 MiB (5.1%) <top (required)> at gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri.rb
    │   └── 1.47 MiB (5.1%, self 4.0%) Kernel#require_relative
    │       ├── … 83.6 KiB (0.3%) <top (required)> at gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/parse_options.rb
    │       └── … 55.4 KiB (0.2%) Array#flatten
    ├── 748 KiB (2.5%) <top (required)> at gem:tzinfo-2.0.6:lib/tzinfo.rb
    │   └── 745 KiB (2.5%, self 2.2%) Kernel#require_relative
    ├── 575 KiB (1.9%) <top (required)> at gem:uri-1.1.3:lib/uri.rb
    │   └── 574 KiB (1.9%, self 1.4%) Kernel#require_relative
    │       └── 104 KiB (0.4%) <top (required)> at gem:uri-1.1.3:lib/uri/common.rb
    │           └── 104 KiB (0.4%) <module:URI> at 15
    │               └── … 16.4 KiB (0.1%) URI::RFC2396_Parser#initialize_pattern at gem:uri-1.1.3:lib/uri/rfc2396_parser.rb:337
    ├── 505 KiB (1.7%) <top (required)> at rubylib:3.4.11:psych.rb
    │   └── 500 KiB (1.7%, self 1.4%) Kernel#require_relative
    ├── 393 KiB (1.3%) <top (required)> at gem:rack-3.2.9:lib/rack/request.rb
    │   └── 375 KiB (1.3%, self 1.0%) Kernel#require_relative
    │       └── … 28.9 KiB (0.1%) <module:Mime> at gem:rack-3.2.9:lib/rack/mime.rb:4
    ├── 368 KiB (1.2%) <top (required)> at gem:loofah-2.25.3:lib/loofah.rb
    │   └── 365 KiB (1.2%, self 0.8%) Kernel#require_relative
    │       └── … 35.8 KiB (0.1%) Kernel#dup
    ├── … 278 KiB (0.9%, self 2.6% globally) Module#class_eval
    │   └── … 65.2 KiB (0.2%, self 2.6% globally) Module#module_eval
    ├── … 70.2 KiB (0.2%) RubyVM::InstructionSequence.compile
    ├── … 63 KiB (0.2%) <module:Promises> at gem:concurrent-ruby-1.3.8:lib/concurrent-ruby/concurrent/promises.rb:13
    ├── … 40 KiB (0.1%) String#%
    ├── … 20.1 KiB (0.1%) Module#define_method
    └── 5.44 MiB (18.9%) 653 more callees, led by (1.3%) <top (required)> at gem:zeitwerk-2.8.3:lib/zeitwerk.rb
```

## Hottest functions

### Self size

Functions with the most bytes retained within the function body, excluding callees.

|     % |     Size | Function                                                 | Location                                                               |
| ----: | -------: | -------------------------------------------------------- | ---------------------------------------------------------------------- |
| 46.5% | 13.4 MiB | `Kernel.require`                                         | `<unknown>`                                                            |
| 27.7% | 7.99 MiB | `Kernel#require_relative`                                | `<unknown>`                                                            |
|  3.7% | 1.07 MiB | `JSON::Ext::Parser.parse`                                | `<unknown>`                                                            |
|  2.6% |  764 KiB | `Module#module_eval`                                     | `<unknown>`                                                            |
|  2.6% |  754 KiB | `Module#class_eval`                                      | `<unknown>`                                                            |
|  1.1% |  315 KiB | `Class#new`                                              | `<unknown>`                                                            |
|  0.7% |  205 KiB | `<module:Prism>`                                         | `gem:prism-2.3.0-aarch64-linux-gnu:lib/prism/node.rb:15`               |
|  0.5% |  150 KiB | `Module#extend_object`                                   | `<unknown>`                                                            |
|  0.4% |  107 KiB | `Module#define_method`                                   | `<unknown>`                                                            |
|  0.3% |   91 KiB | `Module#append_features`                                 | `<unknown>`                                                            |
|  0.2% | 70.2 KiB | `RubyVM::InstructionSequence.compile`                    | `<unknown>`                                                            |
|  0.2% | 65.4 KiB | `Kernel#dup`                                             | `<unknown>`                                                            |
|  0.2% | 61.9 KiB | `Module#attr_reader`                                     | `<unknown>`                                                            |
|  0.2% | 60.9 KiB | `Module#attr_accessor`                                   | `<unknown>`                                                            |
|  0.2% | 56.1 KiB | `TZInfo::DataSources::ZoneinfoDataSource#load_countries` | `gem:tzinfo-2.0.6:lib/tzinfo/data_sources/zoneinfo_data_source.rb:463` |
|  0.2% | 55.5 KiB | `Array#flatten`                                          | `<unknown>`                                                            |
|  0.2% | 45.5 KiB | `Struct.new`                                             | `<unknown>`                                                            |
|  0.1% |   42 KiB | `Module#autoload`                                        | `<unknown>`                                                            |
|  0.1% |   40 KiB | `String#%`                                               | `<unknown>`                                                            |
|  0.1% | 37.2 KiB | `Kernel#singleton_class`                                 | `<unknown>`                                                            |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Native

|     % |     Size | Function                              | Location    |
| ----: | -------: | ------------------------------------- | ----------- |
| 46.5% | 13.4 MiB | `Kernel.require`                      | `<unknown>` |
| 27.7% | 7.99 MiB | `Kernel#require_relative`             | `<unknown>` |
|  3.7% | 1.07 MiB | `JSON::Ext::Parser.parse`             | `<unknown>` |
|  2.6% |  764 KiB | `Module#module_eval`                  | `<unknown>` |
|  2.6% |  754 KiB | `Module#class_eval`                   | `<unknown>` |
|  1.1% |  315 KiB | `Class#new`                           | `<unknown>` |
|  0.5% |  150 KiB | `Module#extend_object`                | `<unknown>` |
|  0.4% |  107 KiB | `Module#define_method`                | `<unknown>` |
|  0.3% |   91 KiB | `Module#append_features`              | `<unknown>` |
|  0.2% | 70.2 KiB | `RubyVM::InstructionSequence.compile` | `<unknown>` |
|  0.2% | 65.4 KiB | `Kernel#dup`                          | `<unknown>` |
|  0.2% | 61.9 KiB | `Module#attr_reader`                  | `<unknown>` |
|  0.2% | 60.9 KiB | `Module#attr_accessor`                | `<unknown>` |
|  0.2% | 55.5 KiB | `Array#flatten`                       | `<unknown>` |
|  0.2% | 45.5 KiB | `Struct.new`                          | `<unknown>` |
|  0.1% |   42 KiB | `Module#autoload`                     | `<unknown>` |
|  0.1% |   40 KiB | `String#%`                            | `<unknown>` |
|  0.1% | 37.2 KiB | `Kernel#singleton_class`              | `<unknown>` |
|  0.1% | 35.3 KiB | `Array#join`                          | `<unknown>` |
|  0.1% | 32.9 KiB | `Class#initialize`                    | `<unknown>` |

##### Third-party

|     % |     Size | Function                                                 | Location                                                                                     |
| ----: | -------: | -------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
|  0.7% |  205 KiB | `<module:Prism>`                                         | `gem:prism-2.3.0-aarch64-linux-gnu:lib/prism/node.rb:15`                                     |
|  0.2% | 56.1 KiB | `TZInfo::DataSources::ZoneinfoDataSource#load_countries` | `gem:tzinfo-2.0.6:lib/tzinfo/data_sources/zoneinfo_data_source.rb:463`                       |
|  0.1% | 34.1 KiB | `<module:URI>`                                           | `gem:uri-1.1.3:lib/uri/common.rb:15`                                                         |
|  0.1% | 31.7 KiB | `URI::RFC2396_Parser#initialize_pattern`                 | `gem:uri-1.1.3:lib/uri/rfc2396_parser.rb:337`                                                |
|  0.1% | 31.4 KiB | `<module:Promises>`                                      | `gem:concurrent-ruby-1.3.8:lib/concurrent-ruby/concurrent/promises.rb:13`                    |
|  0.1% | 28.3 KiB | `<module:Mime>`                                          | `gem:rack-3.2.9:lib/rack/mime.rb:4`                                                          |
|  0.1% | 24.3 KiB | `Module#mattr_reader`                                    | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:55`       |
|  0.1% | 21.7 KiB | `<class:ElementDescription>`                             | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html4/element_description_defaults.rb:5` |
|  0.1% | 17.2 KiB | `<module:Nodes>`                                         | `gem:actionpack-8.1.4:lib/action_dispatch/journey/nodes/node.rb:68`                          |
|  0.1% | 15.5 KiB | `<module:Prism>`                                         | `gem:prism-2.3.0-aarch64-linux-gnu:lib/prism/parse_result.rb:6`                              |
| <0.1% | 14.3 KiB | `Class#class_attribute`                                  | `gem:activesupport-8.1.4:lib/active_support/core_ext/class/attribute.rb:86`                  |
| <0.1% | 13.8 KiB | `<class:Mapper>`                                         | `gem:actionpack-8.1.4:lib/action_dispatch/routing/mapper.rb:14`                              |
| <0.1% | 13.7 KiB | `ActiveSupport::Inflector::Inflections#irregular`        | `gem:activesupport-8.1.4:lib/active_support/inflector/inflections.rb:191`                    |
| <0.1% | 12.9 KiB | `<module:ActionController>`                              | `gem:actionpack-8.1.4:lib/action_controller/base.rb:10`                                      |
| <0.1% | 12.9 KiB | `<class:Application>`                                    | `gem:railties-8.1.4:lib/rails/application/configuration.rb:12`                               |
| <0.1% | 11.8 KiB | `ActiveSupport::LazyLoadHooks#on_load`                   | `gem:activesupport-8.1.4:lib/active_support/lazy_load_hooks.rb:60`                           |
| <0.1% | 11.6 KiB | `ActiveSupport::Delegation.generate`                     | `gem:activesupport-8.1.4:lib/active_support/delegation.rb:21`                                |
| <0.1% | 11.1 KiB | `<module:ActiveSupport>`                                 | `gem:activesupport-8.1.4:lib/active_support/ordered_options.rb:5`                            |
| <0.1% |   11 KiB | `<module:Mime>`                                          | `gem:actionpack-8.1.4:lib/action_dispatch/http/mime_type.rb:7`                               |
| <0.1% | 10.3 KiB | `<module:ActionController>`                              | `gem:actionpack-8.1.4:lib/action_controller/metal/strong_parameters.rb:15`                   |

#### Lines

Lines with the largest contribution to each function's self size.

##### `<module:Prism>` (`gem:prism-2.3.0-aarch64-linux-gnu:lib/prism/node.rb:15`)

|    % |     Size | Location                                                   |
| ---: | -------: | ---------------------------------------------------------- |
| 0.9% | 1.94 KiB | `gem:prism-2.3.0-aarch64-linux-gnu:lib/prism/node.rb:30`   |
| 0.8% | 1.72 KiB | `gem:prism-2.3.0-aarch64-linux-gnu:lib/prism/node.rb:4178` |
| 0.8% | 1.72 KiB | `gem:prism-2.3.0-aarch64-linux-gnu:lib/prism/node.rb:5070` |
| 0.8% | 1.72 KiB | `gem:prism-2.3.0-aarch64-linux-gnu:lib/prism/node.rb:5460` |
| 0.8% | 1.72 KiB | `gem:prism-2.3.0-aarch64-linux-gnu:lib/prism/node.rb:5848` |

##### `TZInfo::DataSources::ZoneinfoDataSource#load_countries` (`gem:tzinfo-2.0.6:lib/tzinfo/data_sources/zoneinfo_data_source.rb:463`)

|     % |     Size | Location                                                               |
| ----: | -------: | ---------------------------------------------------------------------- |
| 27.0% | 15.2 KiB | `gem:tzinfo-2.0.6:lib/tzinfo/data_sources/zoneinfo_data_source.rb:500` |
| 20.1% | 11.3 KiB | `gem:tzinfo-2.0.6:lib/tzinfo/data_sources/zoneinfo_data_source.rb:562` |
| 17.3% | 9.73 KiB | `gem:tzinfo-2.0.6:lib/tzinfo/data_sources/zoneinfo_data_source.rb:560` |
| 17.3% | 9.73 KiB | `gem:tzinfo-2.0.6:lib/tzinfo/data_sources/zoneinfo_data_source.rb:561` |
| 12.8% | 7.16 KiB | `gem:tzinfo-2.0.6:lib/tzinfo/data_sources/zoneinfo_data_source.rb:549` |

##### `<module:URI>` (`gem:uri-1.1.3:lib/uri/common.rb:15`)

|     % |     Size | Location                              |
| ----: | -------: | ------------------------------------- |
| 41.5% | 14.2 KiB | `gem:uri-1.1.3:lib/uri/common.rb:350` |
| 21.0% | 7.16 KiB | `gem:uri-1.1.3:lib/uri/common.rb:343` |
| 20.7% | 7.08 KiB | `gem:uri-1.1.3:lib/uri/common.rb:678` |
|  4.8% | 1.65 KiB | `gem:uri-1.1.3:lib/uri/common.rb:29`  |
|  1.9% |    664 B | `gem:uri-1.1.3:lib/uri/common.rb:200` |

##### `URI::RFC2396_Parser#initialize_pattern` (`gem:uri-1.1.3:lib/uri/rfc2396_parser.rb:337`)

|     % |     Size | Location                                      |
| ----: | -------: | --------------------------------------------- |
| 17.4% | 5.51 KiB | `gem:uri-1.1.3:lib/uri/rfc2396_parser.rb:452` |
| 10.7% | 3.38 KiB | `gem:uri-1.1.3:lib/uri/rfc2396_parser.rb:454` |
|  9.0% | 2.87 KiB | `gem:uri-1.1.3:lib/uri/rfc2396_parser.rb:449` |
|  9.0% | 2.87 KiB | `gem:uri-1.1.3:lib/uri/rfc2396_parser.rb:474` |
|  8.1% | 2.58 KiB | `gem:uri-1.1.3:lib/uri/rfc2396_parser.rb:447` |

##### `<module:Promises>` (`gem:concurrent-ruby-1.3.8:lib/concurrent-ruby/concurrent/promises.rb:13`)

|    % |     Size | Location                                                                    |
| ---: | -------: | --------------------------------------------------------------------------- |
| 8.4% | 2.65 KiB | `gem:concurrent-ruby-1.3.8:lib/concurrent-ruby/concurrent/promises.rb:513`  |
| 6.4% | 2.01 KiB | `gem:concurrent-ruby-1.3.8:lib/concurrent-ruby/concurrent/promises.rb:917`  |
| 4.7% | 1.48 KiB | `gem:concurrent-ruby-1.3.8:lib/concurrent-ruby/concurrent/promises.rb:1555` |
| 4.5% | 1.42 KiB | `gem:concurrent-ruby-1.3.8:lib/concurrent-ruby/concurrent/promises.rb:826`  |
| 4.5% |  1.4 KiB | `gem:concurrent-ruby-1.3.8:lib/concurrent-ruby/concurrent/promises.rb:46`   |

##### `<module:Mime>` (`gem:rack-3.2.9:lib/rack/mime.rb:4`)

|     % |     Size | Location                             |
| ----: | -------: | ------------------------------------ |
| 99.4% | 28.1 KiB | `gem:rack-3.2.9:lib/rack/mime.rb:51` |
|  0.3% |     88 B | `gem:rack-3.2.9:lib/rack/mime.rb:30` |
|  0.2% |     48 B | `gem:rack-3.2.9:lib/rack/mime.rb:18` |
|  0.1% |     40 B | `gem:rack-3.2.9:lib/rack/mime.rb:36` |

##### `Module#mattr_reader` (`gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:55`)

|     % |     Size | Location                                                                                |
| ----: | -------: | --------------------------------------------------------------------------------------- |
| 18.8% | 4.56 KiB | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:12`  |
|  9.5% |  2.3 KiB | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:25`  |
|  7.6% | 1.85 KiB | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:110` |
|  6.8% | 1.64 KiB | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:70`  |
|  4.5% | 1.09 KiB | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:7`   |

##### `<class:ElementDescription>` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html4/element_description_defaults.rb:5`)

|     % |     Size | Location                                                                                       |
| ----: | -------: | ---------------------------------------------------------------------------------------------- |
| 15.7% | 3.41 KiB | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html4/element_description_defaults.rb:30`  |
|  1.4% |    320 B | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html4/element_description_defaults.rb:377` |
|  1.4% |    320 B | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html4/element_description_defaults.rb:398` |
|  1.3% |    280 B | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html4/element_description_defaults.rb:189` |
|  0.9% |    200 B | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html4/element_description_defaults.rb:292` |

##### `<module:Nodes>` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/nodes/node.rb:68`)

|     % |     Size | Location                                                             |
| ----: | -------: | -------------------------------------------------------------------- |
| 13.2% | 2.27 KiB | `gem:actionpack-8.1.4:lib/action_dispatch/journey/nodes/node.rb:138` |
| 10.8% | 1.86 KiB | `gem:actionpack-8.1.4:lib/action_dispatch/journey/nodes/node.rb:130` |
|  9.9% | 1.71 KiB | `gem:actionpack-8.1.4:lib/action_dispatch/journey/nodes/node.rb:134` |
|  8.8% | 1.52 KiB | `gem:actionpack-8.1.4:lib/action_dispatch/journey/nodes/node.rb:117` |
|  8.5% | 1.46 KiB | `gem:actionpack-8.1.4:lib/action_dispatch/journey/nodes/node.rb:69`  |

##### `<module:Prism>` (`gem:prism-2.3.0-aarch64-linux-gnu:lib/prism/parse_result.rb:6`)

|     % |     Size | Location                                                           |
| ----: | -------: | ------------------------------------------------------------------ |
| 12.0% | 1.86 KiB | `gem:prism-2.3.0-aarch64-linux-gnu:lib/prism/parse_result.rb:17`   |
| 10.7% | 1.66 KiB | `gem:prism-2.3.0-aarch64-linux-gnu:lib/prism/parse_result.rb:459`  |
|  7.7% |  1.2 KiB | `gem:prism-2.3.0-aarch64-linux-gnu:lib/prism/parse_result.rb:921`  |
|  7.5% | 1.16 KiB | `gem:prism-2.3.0-aarch64-linux-gnu:lib/prism/parse_result.rb:1108` |
|  6.3% |  1,000 B | `gem:prism-2.3.0-aarch64-linux-gnu:lib/prism/parse_result.rb:1022` |

##### `Class#class_attribute` (`gem:activesupport-8.1.4:lib/active_support/core_ext/class/attribute.rb:86`)

|     % |     Size | Location                                                                     |
| ----: | -------: | ---------------------------------------------------------------------------- |
| 32.5% | 4.65 KiB | `gem:activesupport-8.1.4:lib/active_support/core_ext/class/attribute.rb:96`  |
|  7.9% | 1.13 KiB | `gem:activesupport-8.1.4:lib/active_support/core_ext/class/attribute.rb:100` |
|  6.3% |    920 B | `gem:activesupport-8.1.4:lib/active_support/core_ext/class/attribute.rb:135` |
|  6.1% |    896 B | `gem:activesupport-8.1.4:lib/active_support/core_ext/class/attribute.rb:70`  |
|  5.7% |    840 B | `gem:activesupport-8.1.4:lib/active_support/core_ext/class/attribute.rb:102` |

##### `<class:Mapper>` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/mapper.rb:14`)

|     % |     Size | Location                                                          |
| ----: | -------: | ----------------------------------------------------------------- |
| 31.6% | 4.34 KiB | `gem:actionpack-8.1.4:lib/action_dispatch/routing/mapper.rb:83`   |
| 14.0% | 1.93 KiB | `gem:actionpack-8.1.4:lib/action_dispatch/routing/mapper.rb:2440` |
| 10.6% | 1.45 KiB | `gem:actionpack-8.1.4:lib/action_dispatch/routing/mapper.rb:1299` |
| 10.1% | 1.38 KiB | `gem:actionpack-8.1.4:lib/action_dispatch/routing/mapper.rb:15`   |
|  8.5% | 1.17 KiB | `gem:actionpack-8.1.4:lib/action_dispatch/routing/mapper.rb:29`   |

##### `ActiveSupport::Inflector::Inflections#irregular` (`gem:activesupport-8.1.4:lib/active_support/inflector/inflections.rb:191`)

|     % |     Size | Location                                                                  |
| ----: | -------: | ------------------------------------------------------------------------- |
| 25.9% | 3.55 KiB | `gem:activesupport-8.1.4:lib/active_support/inflector/inflections.rb:202` |
| 25.8% | 3.52 KiB | `gem:activesupport-8.1.4:lib/active_support/inflector/inflections.rb:203` |
| 24.2% | 3.31 KiB | `gem:activesupport-8.1.4:lib/active_support/inflector/inflections.rb:205` |
| 24.1% | 3.29 KiB | `gem:activesupport-8.1.4:lib/active_support/inflector/inflections.rb:206` |

##### `<module:ActionController>` (`gem:actionpack-8.1.4:lib/action_controller/base.rb:10`)

|      % |     Size | Location                                                 |
| -----: | -------: | -------------------------------------------------------- |
| 100.0% | 12.9 KiB | `gem:actionpack-8.1.4:lib/action_controller/base.rb:208` |

##### `<class:Application>` (`gem:railties-8.1.4:lib/rails/application/configuration.rb:12`)

|      % |     Size | Location                                                       |
| -----: | -------: | -------------------------------------------------------------- |
| 100.0% | 12.9 KiB | `gem:railties-8.1.4:lib/rails/application/configuration.rb:13` |

##### `ActiveSupport::LazyLoadHooks#on_load` (`gem:activesupport-8.1.4:lib/active_support/lazy_load_hooks.rb:60`)

|     % |     Size | Location                                                           |
| ----: | -------: | ------------------------------------------------------------------ |
| 63.8% | 7.53 KiB | `gem:activesupport-8.1.4:lib/active_support/lazy_load_hooks.rb:65` |
| 30.4% | 3.59 KiB | `gem:activesupport-8.1.4:lib/active_support/lazy_load_hooks.rb:60` |
|  5.8% |    704 B | `gem:activesupport-8.1.4:lib/active_support/lazy_load_hooks.rb:62` |

##### `ActiveSupport::Delegation.generate` (`gem:activesupport-8.1.4:lib/active_support/delegation.rb:21`)

|     % |     Size | Location                                                       |
| ----: | -------: | -------------------------------------------------------------- |
| 11.4% | 1.33 KiB | `gem:activesupport-8.1.4:lib/active_support/delegation.rb:146` |
|  6.4% |    760 B | `gem:activesupport-8.1.4:lib/active_support/delegation.rb:10`  |
|  6.4% |    760 B | `gem:activesupport-8.1.4:lib/active_support/delegation.rb:12`  |
|  5.7% |    672 B | `gem:activesupport-8.1.4:lib/active_support/delegation.rb:8`   |
|  4.4% |    528 B | `gem:activesupport-8.1.4:lib/active_support/delegation.rb:18`  |

##### `<module:ActiveSupport>` (`gem:activesupport-8.1.4:lib/active_support/ordered_options.rb:5`)

|     % |     Size | Location                                                           |
| ----: | -------: | ------------------------------------------------------------------ |
| 72.6% | 8.05 KiB | `gem:activesupport-8.1.4:lib/active_support/ordered_options.rb:33` |
| 27.4% | 3.05 KiB | `gem:activesupport-8.1.4:lib/active_support/ordered_options.rb:89` |

##### `<module:Mime>` (`gem:actionpack-8.1.4:lib/action_dispatch/http/mime_type.rb:7`)

|     % |     Size | Location                                                         |
| ----: | -------: | ---------------------------------------------------------------- |
| 24.7% | 2.72 KiB | `gem:actionpack-8.1.4:lib/action_dispatch/http/mime_type.rb:84`  |
| 16.2% | 1.78 KiB | `gem:actionpack-8.1.4:lib/action_dispatch/http/mime_type.rb:47`  |
| 16.2% | 1.78 KiB | `gem:actionpack-8.1.4:lib/action_dispatch/http/mime_type.rb:48`  |
| 13.3% | 1.47 KiB | `gem:actionpack-8.1.4:lib/action_dispatch/http/mime_type.rb:349` |
| 12.0% | 1.33 KiB | `gem:actionpack-8.1.4:lib/action_dispatch/http/mime_type.rb:365` |

##### `<module:ActionController>` (`gem:actionpack-8.1.4:lib/action_controller/metal/strong_parameters.rb:15`)

|     % |     Size | Location                                                                    |
| ----: | -------: | --------------------------------------------------------------------------- |
| 61.9% | 6.35 KiB | `gem:actionpack-8.1.4:lib/action_controller/metal/strong_parameters.rb:160` |
| 10.4% | 1.06 KiB | `gem:actionpack-8.1.4:lib/action_controller/metal/strong_parameters.rb:25`  |
|  7.4% |    776 B | `gem:actionpack-8.1.4:lib/action_controller/metal/strong_parameters.rb:59`  |
|  7.0% |    736 B | `gem:actionpack-8.1.4:lib/action_controller/metal/strong_parameters.rb:74`  |
|  4.8% |    504 B | `gem:actionpack-8.1.4:lib/action_controller/metal/strong_parameters.rb:49`  |

#### Callers

Callers with the largest contribution to each function's self size. Inlining can make caller attribution imprecise.

##### `Kernel.require` (`<unknown>`)

|      % |     Size | Caller             | Location                            |
| -----: | -------: | ------------------ | ----------------------------------- |
| 100.0% | 13.4 MiB | `#replace_require` | `rubylib:3.4.11:bundled_gems.rb:73` |

##### `Kernel#require_relative` (`<unknown>`)

|     % |     Size | Caller             | Location                                                    |
| ----: | -------: | ------------------ | ----------------------------------------------------------- |
| 41.0% | 3.28 MiB | `<top (required)>` | `gem:prism-2.3.0-aarch64-linux-gnu:lib/prism.rb`            |
|  7.8% |  639 KiB | `<top (required)>` | `gem:tzinfo-2.0.6:lib/tzinfo.rb`                            |
|  4.7% |  386 KiB | `<top (required)>` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml.rb` |
|  3.8% |  309 KiB | `<top (required)>` | `gem:uri-1.1.3:lib/uri.rb`                                  |
|  3.0% |  245 KiB | `<top (required)>` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/css.rb` |

##### `JSON::Ext::Parser.parse` (`<unknown>`)

|      % |     Size | Caller       | Location                                |
| -----: | -------: | ------------ | --------------------------------------- |
| 100.0% | 1.07 MiB | `JSON.parse` | `gem:json-3.3.0:lib/json/common.rb:302` |

##### `Module#module_eval` (`<unknown>`)

|     % |     Size | Caller                               | Location                                                                                |
| ----: | -------: | ------------------------------------ | --------------------------------------------------------------------------------------- |
| 57.2% |  437 KiB | `ActiveSupport::Delegation.generate` | `gem:activesupport-8.1.4:lib/active_support/delegation.rb:21`                           |
|  9.1% | 69.3 KiB | `Module#mattr_writer`                | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:121` |
|  8.2% | 62.8 KiB | `Module#mattr_reader`                | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:55`  |
|  6.2% | 47.3 KiB | `block in <module:Verbose>`          | `rubylib:3.4.11:fileutils.rb:2635`                                                      |
|  6.0% | 46.2 KiB | `block in <module:DryRun>`           | `rubylib:3.4.11:fileutils.rb:2682`                                                      |

##### `Module#class_eval` (`<unknown>`)

|     % |     Size | Caller                                                    | Location                                                                                          |
| ----: | -------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 21.9% |  165 KiB | `Class#class_attribute`                                   | `gem:activesupport-8.1.4:lib/active_support/core_ext/class/attribute.rb:86`                       |
| 16.6% |  125 KiB | `ActiveSupport::CodeGenerator#execute`                    | `gem:activesupport-8.1.4:lib/active_support/code_generator.rb:69`                                 |
| 11.9% | 89.4 KiB | `Concurrent::ThreadSafe::Util.make_synchronized_on_cruby` | `gem:concurrent-ruby-1.3.8:lib/concurrent-ruby/concurrent/thread_safe/util/data_structures.rb:16` |
|  9.7% | 72.9 KiB | `block in <class:ParseOptions>`                           | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/parse_options.rb:173`                     |
|  5.2% | 39.5 KiB | `block in <class:SafeBuffer>`                             | `gem:activesupport-8.1.4:lib/active_support/core_ext/string/output_safety.rb:159`                 |

##### `Class#new` (`<unknown>`)

|     % |     Size | Caller                                                   | Location                                                               |
| ----: | -------: | -------------------------------------------------------- | ---------------------------------------------------------------------- |
| 32.3% |  102 KiB | `Set#initialize`                                         | `rubylib:3.4.11:set.rb:243`                                            |
| 11.7% | 36.7 KiB | `URI::RFC2396_Parser#initialize_regexp`                  | `gem:uri-1.1.3:lib/uri/rfc2396_parser.rb:497`                          |
| 10.9% | 34.2 KiB | `TZInfo::DataSources::ZoneinfoDataSource#load_countries` | `gem:tzinfo-2.0.6:lib/tzinfo/data_sources/zoneinfo_data_source.rb:463` |
|  7.7% | 24.3 KiB | `Rails::Initializable::Collection#initialize`            | `gem:railties-8.1.4:lib/rails/initializable.rb:43`                     |
|  3.3% | 10.3 KiB | `Object#DelegateClass`                                   | `rubylib:3.4.11:delegate.rb:394`                                       |

##### `<module:Prism>` (`gem:prism-2.3.0-aarch64-linux-gnu:lib/prism/node.rb:15`)

|      % |    Size | Caller             | Location                                              |
| -----: | ------: | ------------------ | ----------------------------------------------------- |
| 100.0% | 205 KiB | `<top (required)>` | `gem:prism-2.3.0-aarch64-linux-gnu:lib/prism/node.rb` |

##### `Module#extend_object` (`<unknown>`)

|      % |    Size | Caller          | Location    |
| -----: | ------: | --------------- | ----------- |
| 100.0% | 150 KiB | `Kernel#extend` | `<unknown>` |

##### `Module#define_method` (`<unknown>`)

|     % |     Size | Caller                                          | Location                                                                       |
| ----: | -------: | ----------------------------------------------- | ------------------------------------------------------------------------------ |
| 36.2% | 38.6 KiB | `Object#DelegateClass`                          | `rubylib:3.4.11:delegate.rb:394`                                               |
| 35.8% | 38.2 KiB | `ActiveSupport::ClassAttribute.redefine_method` | `gem:activesupport-8.1.4:lib/active_support/class_attribute.rb:26`             |
|  4.4% | 4.71 KiB | `block in <class:ContentSecurityPolicy>`        | `gem:actionpack-8.1.4:lib/action_dispatch/http/content_security_policy.rb:191` |
|  4.4% | 4.71 KiB | `block in <class:PermissionsPolicy>`            | `gem:actionpack-8.1.4:lib/action_dispatch/http/permissions_policy.rb:122`      |
|  3.3% | 3.52 KiB | `block in <module:ClassMethods>`                | `gem:rails-html-sanitizer-1.7.2:lib/rails-html-sanitizer.rb:44`                |

##### `Module#append_features` (`<unknown>`)

|     % |     Size | Caller                                                | Location                                                    |
| ----: | -------: | ----------------------------------------------------- | ----------------------------------------------------------- |
| 76.6% | 69.7 KiB | `Module#include`                                      | `<unknown>`                                                 |
| 22.2% | 20.2 KiB | `ActiveSupport::Concern#append_features`              | `gem:activesupport-8.1.4:lib/active_support/concern.rb:129` |
|  1.2% | 1.06 KiB | `Singleton::SingletonClassProperties#append_features` | `rubylib:3.4.11:singleton.rb:172`                           |

##### `RubyVM::InstructionSequence.compile` (`<unknown>`)

|      % |     Size | Caller                        | Location                                |
| -----: | -------: | ----------------------------- | --------------------------------------- |
| 100.0% | 70.2 KiB | `Forwardable._compile_method` | `rubylib:3.4.11:forwardable/impl.rb:11` |

##### `Kernel#dup` (`<unknown>`)

|     % |     Size | Caller                                                      | Location                                                      |
| ----: | -------: | ----------------------------------------------------------- | ------------------------------------------------------------- |
| 70.9% | 46.4 KiB | `Set#initialize_dup`                                        | `rubylib:3.4.11:set.rb:284`                                   |
| 10.9% | 7.16 KiB | `<module:URI>`                                              | `gem:uri-1.1.3:lib/uri/common.rb:15`                          |
|  6.5% | 4.27 KiB | `<class:Delegator>`                                         | `rubylib:3.4.11:delegate.rb:41`                               |
|  2.9% | 1.88 KiB | `ActiveSupport::Callbacks::ClassMethods#set_callbacks`      | `gem:activesupport-8.1.4:lib/active_support/callbacks.rb:943` |
|  1.4% |    920 B | `ActiveSupport::Callbacks::ClassMethods#__update_callbacks` | `gem:activesupport-8.1.4:lib/active_support/callbacks.rb:688` |

##### `Module#attr_reader` (`<unknown>`)

|    % |     Size | Caller                | Location                                                                   |
| ---: | -------: | --------------------- | -------------------------------------------------------------------------- |
| 1.8% | 1.14 KiB | `<class:SyntaxError>` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/syntax_error.rb:8` |
| 1.8% | 1.13 KiB | `Kernel#public_send`  | `<unknown>`                                                                |
| 1.5% |    968 B | `<module:Config>`     | `gem:zeitwerk-2.8.3:lib/zeitwerk/loader/config.rb:6`                       |
| 1.5% |    920 B | `<class:Route>`       | `gem:actionpack-8.1.4:lib/action_dispatch/journey/route.rb:8`              |
| 1.3% |    832 B | `<class:Mapping>`     | `gem:actionpack-8.1.4:lib/action_dispatch/routing/mapper.rb:83`            |

##### `Module#attr_accessor` (`<unknown>`)

|     % |     Size | Caller                  | Location                                                           |
| ----: | -------: | ----------------------- | ------------------------------------------------------------------ |
| 16.0% | 9.77 KiB | `<class:Configuration>` | `gem:railties-8.1.4:lib/rails/application/configuration.rb:13`     |
| 14.1% | 8.58 KiB | `<class:LookupContext>` | `gem:actionview-8.1.4:lib/action_view/lookup_context.rb:15`        |
|  2.9% | 1.77 KiB | `<class:RouteSet>`      | `gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:17` |
|  2.2% | 1.34 KiB | `<module:Dependencies>` | `gem:activesupport-8.1.4:lib/active_support/dependencies.rb:6`     |
|  2.1% | 1.27 KiB | `<class:Generators>`    | `gem:railties-8.1.4:lib/rails/configuration.rb:104`                |

##### `TZInfo::DataSources::ZoneinfoDataSource#load_countries` (`gem:tzinfo-2.0.6:lib/tzinfo/data_sources/zoneinfo_data_source.rb:463`)

|     % |     Size | Caller                                               | Location                                                               |
| ----: | -------: | ---------------------------------------------------- | ---------------------------------------------------------------------- |
| 86.4% | 48.5 KiB | `String#each_line`                                   | `<unknown>`                                                            |
| 13.3% | 7.47 KiB | `TZInfo::DataSources::ZoneinfoDataSource#initialize` | `gem:tzinfo-2.0.6:lib/tzinfo/data_sources/zoneinfo_data_source.rb:237` |
|  0.3% |    160 B | `Array#each`                                         | `<unknown>`                                                            |

##### `Array#flatten` (`<unknown>`)

|     % |     Size | Caller                                    | Location                                                                                        |
| ----: | -------: | ----------------------------------------- | ----------------------------------------------------------------------------------------------- |
| 99.7% | 55.4 KiB | `block in <class:ElementDescription>`     | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html4/element_description_defaults.rb:2024` |
|  0.2% |    104 B | `I18n::Backend::Base#load_translations`   | `gem:i18n-1.15.2:lib/i18n/backend/base.rb:14`                                                   |
|  0.1% |     40 B | `ActiveSupport::ErrorReporter#initialize` | `gem:activesupport-8.1.4:lib/active_support/error_reporter.rb:35`                               |

##### `Struct.new` (`<unknown>`)

|     % |     Size | Caller                              | Location                                                                                     |
| ----: | -------: | ----------------------------------- | -------------------------------------------------------------------------------------------- |
| 12.0% | 5.46 KiB | `<class:ElementDescription>`        | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html4/element_description_defaults.rb:5` |
|  9.3% | 4.25 KiB | `<module:ClassMethods>`             | `gem:activemodel-8.1.4:lib/active_model/attribute_registration.rb:11`                        |
|  9.2% |  4.2 KiB | `<class:SourceAnnotationExtractor>` | `gem:railties-8.1.4:lib/rails/source_annotation_extractor.rb:21`                             |
|  5.6% | 2.57 KiB | `<class:ExecutionWrapper>`          | `gem:activesupport-8.1.4:lib/active_support/execution_wrapper.rb:7`                          |
|  5.4% | 2.48 KiB | `<module:ParamsWrapper>`            | `gem:actionpack-8.1.4:lib/action_controller/metal/params_wrapper.rb:83`                      |

##### `Module#autoload` (`<unknown>`)

|     % |     Size | Caller                             | Location                                                                 |
| ----: | -------: | ---------------------------------- | ------------------------------------------------------------------------ |
| 54.2% | 22.8 KiB | `ActiveSupport::Autoload#autoload` | `gem:activesupport-8.1.4:lib/active_support/dependencies/autoload.rb:30` |
| 13.3% | 5.58 KiB | `<module:Rack>`                    | `gem:rack-3.2.9:lib/rack.rb:17`                                          |
|  9.1% | 3.83 KiB | `<module:Prism>`                   | `gem:prism-2.3.0-aarch64-linux-gnu:lib/prism.rb:11`                      |
|  6.5% | 2.72 KiB | `<module:Backend>`                 | `gem:i18n-1.15.2:lib/i18n/backend.rb:4`                                  |
|  3.0% | 1.25 KiB | `<module:Puma>`                    | `gem:puma-8.2.0:lib/puma.rb:13`                                          |

##### `String#%` (`<unknown>`)

|     % |   Size | Caller                        | Location                                                                         |
| ----: | -----: | ----------------------------- | -------------------------------------------------------------------------------- |
| 99.9% | 40 KiB | `block in <class:UriEncoder>` | `gem:actionpack-8.1.4:lib/action_dispatch/journey/router/utils.rb:46`            |
|  0.1% |   40 B | `Module#attr_internal_define` | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/attr_internal.rb:40` |

##### `Kernel#singleton_class` (`<unknown>`)

|     % |     Size | Caller                                                     | Location                                                                                |
| ----: | -------: | ---------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 67.0% | 24.9 KiB | `ActiveSupport::ClassAttribute.redefine`                   | `gem:activesupport-8.1.4:lib/active_support/class_attribute.rb:6`                       |
| 18.6% | 6.91 KiB | `Concurrent::Synchronization::Object.safe_initialization?` | `gem:concurrent-ruby-1.3.8:lib/concurrent-ruby/concurrent/synchronization/object.rb:37` |
|  6.7% | 2.48 KiB | `ActiveSupport::Callbacks::ClassMethods#set_callbacks`     | `gem:activesupport-8.1.4:lib/active_support/callbacks.rb:943`                           |
|  3.7% | 1.37 KiB | `<module:Dependencies>`                                    | `gem:activesupport-8.1.4:lib/active_support/dependencies.rb:6`                          |
|  1.5% |    568 B | `<module:Metadata>`                                        | `gem:activesupport-8.1.4:lib/active_support/messages/metadata.rb:9`                     |

##### `Array#join` (`<unknown>`)

|     % |     Size | Caller                                                              | Location                                                               |
| ----: | -------: | ------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| 97.3% | 34.4 KiB | `TZInfo::DataSources::ZoneinfoDataSource#load_timezone_identifiers` | `gem:tzinfo-2.0.6:lib/tzinfo/data_sources/zoneinfo_data_source.rb:414` |
|  0.3% |    120 B | `ActionDispatch::Routing::Mapper::Resources#name_for_action`        | `gem:actionpack-8.1.4:lib/action_dispatch/routing/mapper.rb:2082`      |
|  0.2% |     80 B | `<class:Files>`                                                     | `gem:rack-3.2.9:lib/rack/files.rb:20`                                  |
|  0.2% |     80 B | `<class:IPAddr>`                                                    | `rubylib:3.4.11:ipaddr.rb:42`                                          |
|  0.2% |     80 B | `<module:Psych>`                                                    | `rubylib:3.4.11:psych.rb:236`                                          |

##### `<module:URI>` (`gem:uri-1.1.3:lib/uri/common.rb:15`)

|      % |     Size | Caller             | Location                          |
| -----: | -------: | ------------------ | --------------------------------- |
| 100.0% | 34.1 KiB | `<top (required)>` | `gem:uri-1.1.3:lib/uri/common.rb` |

##### `Class#initialize` (`<unknown>`)

|      % |     Size | Caller      | Location    |
| -----: | -------: | ----------- | ----------- |
| 100.0% | 32.9 KiB | `Class#new` | `<unknown>` |

##### `URI::RFC2396_Parser#initialize_pattern` (`gem:uri-1.1.3:lib/uri/rfc2396_parser.rb:337`)

|      % |     Size | Caller                           | Location                                     |
| -----: | -------: | -------------------------------- | -------------------------------------------- |
| 100.0% | 31.7 KiB | `URI::RFC2396_Parser#initialize` | `gem:uri-1.1.3:lib/uri/rfc2396_parser.rb:99` |

##### `<module:Promises>` (`gem:concurrent-ruby-1.3.8:lib/concurrent-ruby/concurrent/promises.rb:13`)

|      % |     Size | Caller                | Location                                                                  |
| -----: | -------: | --------------------- | ------------------------------------------------------------------------- |
| 100.0% | 31.4 KiB | `<module:Concurrent>` | `gem:concurrent-ruby-1.3.8:lib/concurrent-ruby/concurrent/promises.rb:10` |

##### `<module:Mime>` (`gem:rack-3.2.9:lib/rack/mime.rb:4`)

|      % |     Size | Caller          | Location                            |
| -----: | -------: | --------------- | ----------------------------------- |
| 100.0% | 28.3 KiB | `<module:Rack>` | `gem:rack-3.2.9:lib/rack/mime.rb:3` |

##### `Module#mattr_reader` (`gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:55`)

|     % |     Size | Caller                    | Location                                                                                |
| ----: | -------: | ------------------------- | --------------------------------------------------------------------------------------- |
| 81.8% | 19.9 KiB | `Module#module_eval`      | `<unknown>`                                                                             |
| 10.6% | 2.58 KiB | `Array#each`              | `<unknown>`                                                                             |
|  7.1% | 1.72 KiB | `Module#mattr_accessor`   | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:208` |
|  0.5% |    120 B | `<class:DebugExceptions>` | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/debug_exceptions.rb:15`            |

##### `<class:ElementDescription>` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html4/element_description_defaults.rb:5`)

|      % |     Size | Caller           | Location                                                                                     |
| -----: | -------: | ---------------- | -------------------------------------------------------------------------------------------- |
| 100.0% | 21.7 KiB | `<module:HTML4>` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/html4/element_description_defaults.rb:4` |

##### `<module:Nodes>` (`gem:actionpack-8.1.4:lib/action_dispatch/journey/nodes/node.rb:68`)

|      % |     Size | Caller             | Location                                                           |
| -----: | -------: | ------------------ | ------------------------------------------------------------------ |
| 100.0% | 17.2 KiB | `<module:Journey>` | `gem:actionpack-8.1.4:lib/action_dispatch/journey/nodes/node.rb:8` |

##### `<module:Prism>` (`gem:prism-2.3.0-aarch64-linux-gnu:lib/prism/parse_result.rb:6`)

|      % |     Size | Caller             | Location                                                      |
| -----: | -------: | ------------------ | ------------------------------------------------------------- |
| 100.0% | 15.5 KiB | `<top (required)>` | `gem:prism-2.3.0-aarch64-linux-gnu:lib/prism/parse_result.rb` |

##### `Class#class_attribute` (`gem:activesupport-8.1.4:lib/active_support/core_ext/class/attribute.rb:86`)

|     % |     Size | Caller                        | Location                                                         |
| ----: | -------: | ----------------------------- | ---------------------------------------------------------------- |
| 49.5% | 7.08 KiB | `Module#class_eval`           | `<unknown>`                                                      |
| 39.0% | 5.59 KiB | `Array#each`                  | `<unknown>`                                                      |
|  2.2% |    320 B | `block in <module:Callbacks>` | `gem:activesupport-8.1.4:lib/active_support/callbacks.rb:68`     |
|  2.2% |    320 B | `block in <module:UrlFor>`    | `gem:actionpack-8.1.4:lib/action_dispatch/routing/url_for.rb:96` |
|  0.5% |     80 B | `<class:Base>`                | `gem:actionpack-8.1.4:lib/abstract_controller/base.rb:36`        |

##### `<class:Mapper>` (`gem:actionpack-8.1.4:lib/action_dispatch/routing/mapper.rb:14`)

|      % |     Size | Caller             | Location                                                        |
| -----: | -------: | ------------------ | --------------------------------------------------------------- |
| 100.0% | 13.8 KiB | `<module:Routing>` | `gem:actionpack-8.1.4:lib/action_dispatch/routing/mapper.rb:13` |

##### `ActiveSupport::Inflector::Inflections#irregular` (`gem:activesupport-8.1.4:lib/active_support/inflector/inflections.rb:191`)

|      % |     Size | Caller                            | Location                                                       |
| -----: | -------: | --------------------------------- | -------------------------------------------------------------- |
| 100.0% | 13.7 KiB | `block in <module:ActiveSupport>` | `gem:activesupport-8.1.4:lib/active_support/inflections.rb:12` |

##### `<module:ActionController>` (`gem:actionpack-8.1.4:lib/action_controller/base.rb:10`)

|      % |     Size | Caller             | Location                                             |
| -----: | -------: | ------------------ | ---------------------------------------------------- |
| 100.0% | 12.9 KiB | `<top (required)>` | `gem:actionpack-8.1.4:lib/action_controller/base.rb` |

##### `<class:Application>` (`gem:railties-8.1.4:lib/rails/application/configuration.rb:12`)

|      % |     Size | Caller           | Location                                                       |
| -----: | -------: | ---------------- | -------------------------------------------------------------- |
| 100.0% | 12.9 KiB | `<module:Rails>` | `gem:railties-8.1.4:lib/rails/application/configuration.rb:11` |

##### `ActiveSupport::LazyLoadHooks#on_load` (`gem:activesupport-8.1.4:lib/active_support/lazy_load_hooks.rb:60`)

|     % |     Size | Caller                                           | Location                                                   |
| ----: | -------: | ------------------------------------------------ | ---------------------------------------------------------- |
| 28.4% | 3.35 KiB | `Rails::Railtie::Configuration#after_initialize` | `gem:railties-8.1.4:lib/rails/railtie/configuration.rb:70` |
|  5.8% |    704 B | `Array#each`                                     | `<unknown>`                                                |
|  5.3% |    640 B | `block in <class:Engine>`                        | `gem:railties-8.1.4:lib/rails/engine.rb:613`               |
|  5.3% |    640 B | `block in <class:Railtie>`                       | `gem:actionpack-8.1.4:lib/action_dispatch/railtie.rb:57`   |
|  3.1% |    376 B | `block in <class:Railtie>`                       | `gem:actionpack-8.1.4:lib/action_controller/railtie.rb:62` |

##### `ActiveSupport::Delegation.generate` (`gem:activesupport-8.1.4:lib/active_support/delegation.rb:21`)

|     % |     Size | Caller               | Location                                                                       |
| ----: | -------: | -------------------- | ------------------------------------------------------------------------------ |
| 82.5% | 9.58 KiB | `Module#module_eval` | `<unknown>`                                                                    |
| 14.5% | 1.68 KiB | `Module#delegate`    | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/delegation.rb:160` |
|  2.4% |    280 B | `Array#each`         | `<unknown>`                                                                    |
|  0.7% |     80 B | `<class:Duration>`   | `gem:activesupport-8.1.4:lib/active_support/duration.rb:14`                    |

##### `<module:ActiveSupport>` (`gem:activesupport-8.1.4:lib/active_support/ordered_options.rb:5`)

|      % |     Size | Caller             | Location                                                        |
| -----: | -------: | ------------------ | --------------------------------------------------------------- |
| 100.0% | 11.1 KiB | `<top (required)>` | `gem:activesupport-8.1.4:lib/active_support/ordered_options.rb` |

##### `<module:Mime>` (`gem:actionpack-8.1.4:lib/action_dispatch/http/mime_type.rb:7`)

|      % |   Size | Caller             | Location                                                     |
| -----: | -----: | ------------------ | ------------------------------------------------------------ |
| 100.0% | 11 KiB | `<top (required)>` | `gem:actionpack-8.1.4:lib/action_dispatch/http/mime_type.rb` |

##### `<module:ActionController>` (`gem:actionpack-8.1.4:lib/action_controller/metal/strong_parameters.rb:15`)

|      % |     Size | Caller             | Location                                                                |
| -----: | -------: | ------------------ | ----------------------------------------------------------------------- |
| 100.0% | 10.3 KiB | `<top (required)>` | `gem:actionpack-8.1.4:lib/action_controller/metal/strong_parameters.rb` |

### Total size

Functions with the most bytes retained within the function and its callees.

|      % |     Size | Function                                       | Location                                                |
| -----: | -------: | ---------------------------------------------- | ------------------------------------------------------- |
| 100.0% | 28.9 MiB | `<main>`                                       | `-e`                                                    |
| 100.0% | 28.9 MiB | `Vernier.profile`                              | `gem:vernier-1.12.0:lib/vernier.rb:24`                  |
| 100.0% | 28.9 MiB | `block in <main>`                              | `-e:2`                                                  |
| 100.0% | 28.9 MiB | `#replace_require`                             | `rubylib:3.4.11:bundled_gems.rb:73`                     |
| 100.0% | 28.9 MiB | `Kernel.require`                               | `<unknown>`                                             |
| 100.0% | 28.9 MiB | `<top (required)>`                             | `config/environment.rb`                                 |
|  73.1% | 21.1 MiB | `Kernel#require_relative`                      | `<unknown>`                                             |
|  72.0% | 20.8 MiB | `<top (required)>`                             | `config/application.rb`                                 |
|  36.7% | 10.6 MiB | `Kernel#require`                               | `gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23` |
|  32.2% | 9.28 MiB | `<top (required)>`                             | `gem:railties-8.1.4:lib/rails.rb`                       |
|  30.5% | 8.79 MiB | `Array#each`                                   | `<unknown>`                                             |
|  28.0% | 8.08 MiB | `Rails::Application#initialize!`               | `gem:railties-8.1.4:lib/rails/application.rb:436`       |
|  28.0% | 8.08 MiB | `Rails::Initializable#run_initializers`        | `gem:railties-8.1.4:lib/rails/initializable.rb:100`     |
|  27.3% | 7.88 MiB | `Rails::Initializable::Collection#each`        | `gem:railties-8.1.4:lib/rails/initializable.rb:58`      |
|  27.3% | 7.87 MiB | `TSort#tsort_each`                             | `gem:tsort-0.2.0:lib/tsort.rb:205`                      |
|  27.3% | 7.87 MiB | `TSort.tsort_each`                             | `gem:tsort-0.2.0:lib/tsort.rb:226`                      |
|  27.3% | 7.87 MiB | `Method#call`                                  | `<unknown>`                                             |
|  27.3% | 7.87 MiB | `TSort.each_strongly_connected_component`      | `gem:tsort-0.2.0:lib/tsort.rb:345`                      |
|  27.3% | 7.87 MiB | `TSort.each_strongly_connected_component_from` | `gem:tsort-0.2.0:lib/tsort.rb:411`                      |
|  27.3% | 7.87 MiB | `Rails::Initializable::Initializer#run`        | `gem:railties-8.1.4:lib/rails/initializable.rb:23`      |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Native

|      % |     Size | Function                    | Location    |
| -----: | -------: | --------------------------- | ----------- |
| 100.0% | 28.9 MiB | `Kernel.require`            | `<unknown>` |
|  73.1% | 21.1 MiB | `Kernel#require_relative`   | `<unknown>` |
|  30.5% | 8.79 MiB | `Array#each`                | `<unknown>` |
|  27.3% | 7.87 MiB | `Method#call`               | `<unknown>` |
|  27.3% | 7.87 MiB | `BasicObject#instance_exec` | `<unknown>` |
|  14.3% | 4.13 MiB | `Module#const_get`          | `<unknown>` |
|  11.0% | 3.17 MiB | `Class#new`                 | `<unknown>` |
|  10.4% | 2.99 MiB | `Thread::Mutex#synchronize` | `<unknown>` |
|   5.7% | 1.66 MiB | `Hash#each`                 | `<unknown>` |
|   4.5% |  1.3 MiB | `Module#class_eval`         | `<unknown>` |
|   4.0% | 1.17 MiB | `Hash#each_key`             | `<unknown>` |
|   3.8% |  1.1 MiB | `Kernel#load`               | `<unknown>` |
|   3.7% | 1.07 MiB | `JSON::Ext::Parser.parse`   | `<unknown>` |
|   3.0% |  873 KiB | `Module#module_eval`        | `<unknown>` |
|   2.2% |  635 KiB | `Module#include`            | `<unknown>` |
|   1.2% |  343 KiB | `Kernel#extend`             | `<unknown>` |
|   0.5% |  150 KiB | `Module#extend_object`      | `<unknown>` |
|   0.4% |  107 KiB | `Module#define_method`      | `<unknown>` |
|   0.3% |   91 KiB | `Module#append_features`    | `<unknown>` |
|   0.3% | 82.7 KiB | `String#each_line`          | `<unknown>` |

##### Third-party

|      % |     Size | Function                                       | Location                                                                |
| -----: | -------: | ---------------------------------------------- | ----------------------------------------------------------------------- |
| 100.0% | 28.9 MiB | `Vernier.profile`                              | `gem:vernier-1.12.0:lib/vernier.rb:24`                                  |
|  36.7% | 10.6 MiB | `Kernel#require`                               | `gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`                 |
|  32.2% | 9.28 MiB | `<top (required)>`                             | `gem:railties-8.1.4:lib/rails.rb`                                       |
|  28.0% | 8.08 MiB | `Rails::Application#initialize!`               | `gem:railties-8.1.4:lib/rails/application.rb:436`                       |
|  28.0% | 8.08 MiB | `Rails::Initializable#run_initializers`        | `gem:railties-8.1.4:lib/rails/initializable.rb:100`                     |
|  27.3% | 7.88 MiB | `Rails::Initializable::Collection#each`        | `gem:railties-8.1.4:lib/rails/initializable.rb:58`                      |
|  27.3% | 7.87 MiB | `TSort#tsort_each`                             | `gem:tsort-0.2.0:lib/tsort.rb:205`                                      |
|  27.3% | 7.87 MiB | `TSort.tsort_each`                             | `gem:tsort-0.2.0:lib/tsort.rb:226`                                      |
|  27.3% | 7.87 MiB | `TSort.each_strongly_connected_component`      | `gem:tsort-0.2.0:lib/tsort.rb:345`                                      |
|  27.3% | 7.87 MiB | `TSort.each_strongly_connected_component_from` | `gem:tsort-0.2.0:lib/tsort.rb:411`                                      |
|  27.3% | 7.87 MiB | `Rails::Initializable::Initializer#run`        | `gem:railties-8.1.4:lib/rails/initializable.rb:23`                      |
|  23.7% | 6.83 MiB | `<top (required)>`                             | `gem:railties-8.1.4:lib/rails/application.rb`                           |
|  22.3% | 6.43 MiB | `<top (required)>`                             | `gem:actionpack-8.1.4:lib/action_controller/railtie.rb`                 |
|  17.6% | 5.07 MiB | `<top (required)>`                             | `gem:actionview-8.1.4:lib/action_view/railtie.rb`                       |
|  15.9% |  4.6 MiB | `<top (required)>`                             | `gem:activesupport-8.1.4:lib/active_support/encrypted_configuration.rb` |
|  15.7% | 4.53 MiB | `<top (required)>`                             | `gem:activesupport-8.1.4:lib/active_support/encrypted_file.rb`          |
|  14.6% |  4.2 MiB | `<top (required)>`                             | `gem:actionview-8.1.4:lib/action_view.rb`                               |
|  14.2% |  4.1 MiB | `ActionView.render_tracker=`                   | `gem:actionview-8.1.4:lib/action_view.rb:97`                            |
|  14.2% | 4.09 MiB | `<module:ActionView>`                          | `gem:actionview-8.1.4:lib/action_view.rb:32`                            |
|  14.1% | 4.08 MiB | `<top (required)>`                             | `gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb`            |

#### Callers

Callers with the largest contribution to each function's total size. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `Vernier.profile` (`gem:vernier-1.12.0:lib/vernier.rb:24`)

|      % |     Size | Caller   | Location |
| -----: | -------: | -------- | -------- |
| 100.0% | 28.9 MiB | `<main>` | `-e`     |

##### `block in <main>` (`-e:2`)

|      % |     Size | Caller            | Location                               |
| -----: | -------: | ----------------- | -------------------------------------- |
| 100.0% | 28.9 MiB | `Vernier.profile` | `gem:vernier-1.12.0:lib/vernier.rb:24` |

##### `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`)

|      % |     Size | Caller             | Location                                                |
| -----: | -------: | ------------------ | ------------------------------------------------------- |
| 100.0% | 28.9 MiB | `block in <main>`  | `-e:2`                                                  |
|  55.8% | 16.1 MiB | `<top (required)>` | `config/application.rb`                                 |
|  36.7% | 10.6 MiB | `Kernel#require`   | `gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23` |
|  32.1% | 9.27 MiB | `<top (required)>` | `gem:railties-8.1.4:lib/rails.rb`                       |
|  23.6% | 6.81 MiB | `<top (required)>` | `gem:railties-8.1.4:lib/rails/application.rb`           |

##### `Kernel.require` (`<unknown>`)

|      % |     Size | Caller             | Location                            |
| -----: | -------: | ------------------ | ----------------------------------- |
| 100.0% | 28.9 MiB | `#replace_require` | `rubylib:3.4.11:bundled_gems.rb:73` |

##### `<top (required)>` (`config/environment.rb`)

|      % |     Size | Caller           | Location    |
| -----: | -------: | ---------------- | ----------- |
| 100.0% | 28.9 MiB | `Kernel.require` | `<unknown>` |

##### `Kernel#require_relative` (`<unknown>`)

|     % |     Size | Caller             | Location                                                       |
| ----: | -------: | ------------------ | -------------------------------------------------------------- |
| 98.6% | 20.8 MiB | `<top (required)>` | `config/environment.rb`                                        |
| 18.2% | 3.84 MiB | `<top (required)>` | `gem:activesupport-8.1.4:lib/active_support/messages/codec.rb` |
| 17.5% | 3.69 MiB | `<top (required)>` | `gem:prism-2.3.0-aarch64-linux-gnu:lib/prism.rb`               |
| 12.9% | 2.71 MiB | `<top (required)>` | `gem:tzinfo-2.0.6:lib/tzinfo.rb`                               |
|  7.4% | 1.56 MiB | `<top (required)>` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri.rb`        |

##### `<top (required)>` (`config/application.rb`)

|      % |     Size | Caller                    | Location    |
| -----: | -------: | ------------------------- | ----------- |
| 100.0% | 20.8 MiB | `Kernel#require_relative` | `<unknown>` |

##### `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`)

|     % |     Size | Caller                                            | Location                                                          |
| ----: | -------: | ------------------------------------------------- | ----------------------------------------------------------------- |
| 39.0% | 4.13 MiB | `Module#const_get`                                | `<unknown>`                                                       |
| 33.4% | 3.54 MiB | `Rails::Application::Configuration#load_defaults` | `gem:railties-8.1.4:lib/rails/application/configuration.rb:94`    |
| 33.3% | 3.53 MiB | `<top (required)>`                                | `gem:actionview-8.1.4:lib/action_view/helpers.rb`                 |
| 22.0% | 2.33 MiB | `<top (required)>`                                | `gem:actionview-8.1.4:lib/action_view/helpers/sanitize_helper.rb` |
| 20.9% | 2.21 MiB | `<top (required)>`                                | `gem:rails-html-sanitizer-1.7.2:lib/rails-html-sanitizer.rb`      |

##### `<top (required)>` (`gem:railties-8.1.4:lib/rails.rb`)

|      % |     Size | Caller           | Location    |
| -----: | -------: | ---------------- | ----------- |
| 100.0% | 9.28 MiB | `Kernel.require` | `<unknown>` |

##### `Array#each` (`<unknown>`)

|     % |     Size | Caller                                  | Location                                                                 |
| ----: | -------: | --------------------------------------- | ------------------------------------------------------------------------ |
| 89.6% | 7.88 MiB | `Rails::Initializable::Collection#each` | `gem:railties-8.1.4:lib/rails/initializable.rb:58`                       |
| 21.4% | 1.88 MiB | `block in <module:Finisher>`            | `gem:railties-8.1.4:lib/rails/application/finisher.rb:76`                |
| 21.1% | 1.85 MiB | `ActiveSupport::Autoload#eager_load!`   | `gem:activesupport-8.1.4:lib/active_support/dependencies/autoload.rb:65` |
| 17.2% | 1.51 MiB | `Zeitwerk::Loader::FileSystem#ls`       | `gem:zeitwerk-2.8.3:lib/zeitwerk/loader/file_system.rb:30`               |
| 17.2% | 1.51 MiB | `Zeitwerk::Registry::Loaders#each`      | `gem:zeitwerk-2.8.3:lib/zeitwerk/registry/loaders.rb:9`                  |

##### `Rails::Application#initialize!` (`gem:railties-8.1.4:lib/rails/application.rb:436`)

|      % |     Size | Caller             | Location                |
| -----: | -------: | ------------------ | ----------------------- |
| 100.0% | 8.08 MiB | `<top (required)>` | `config/environment.rb` |

##### `Rails::Initializable#run_initializers` (`gem:railties-8.1.4:lib/rails/initializable.rb:100`)

|      % |     Size | Caller                           | Location                                          |
| -----: | -------: | -------------------------------- | ------------------------------------------------- |
| 100.0% | 8.08 MiB | `Rails::Application#initialize!` | `gem:railties-8.1.4:lib/rails/application.rb:436` |
|  97.5% | 7.87 MiB | `TSort.tsort_each`               | `gem:tsort-0.2.0:lib/tsort.rb:226`                |

##### `Rails::Initializable::Collection#each` (`gem:railties-8.1.4:lib/rails/initializable.rb:58`)

|     % |     Size | Caller           | Location    |
| ----: | -------: | ---------------- | ----------- |
| 99.9% | 7.87 MiB | `Method#call`    | `<unknown>` |
|  0.1% | 5.35 KiB | `Enumerable#map` | `<unknown>` |

##### `TSort#tsort_each` (`gem:tsort-0.2.0:lib/tsort.rb:205`)

|      % |     Size | Caller                                  | Location                                            |
| -----: | -------: | --------------------------------------- | --------------------------------------------------- |
| 100.0% | 7.87 MiB | `Rails::Initializable#run_initializers` | `gem:railties-8.1.4:lib/rails/initializable.rb:100` |

##### `TSort.tsort_each` (`gem:tsort-0.2.0:lib/tsort.rb:226`)

|      % |     Size | Caller                                    | Location                           |
| -----: | -------: | ----------------------------------------- | ---------------------------------- |
| 100.0% | 7.87 MiB | `TSort#tsort_each`                        | `gem:tsort-0.2.0:lib/tsort.rb:205` |
| 100.0% | 7.87 MiB | `TSort.each_strongly_connected_component` | `gem:tsort-0.2.0:lib/tsort.rb:345` |

##### `Method#call` (`<unknown>`)

|      % |     Size | Caller                                         | Location                           |
| -----: | -------: | ---------------------------------------------- | ---------------------------------- |
| 100.0% | 7.87 MiB | `TSort.each_strongly_connected_component`      | `gem:tsort-0.2.0:lib/tsort.rb:345` |
|  14.8% | 1.16 MiB | `TSort.each_strongly_connected_component_from` | `gem:tsort-0.2.0:lib/tsort.rb:411` |

##### `TSort.each_strongly_connected_component` (`gem:tsort-0.2.0:lib/tsort.rb:345`)

|      % |     Size | Caller                                         | Location                           |
| -----: | -------: | ---------------------------------------------- | ---------------------------------- |
| 100.0% | 7.87 MiB | `Array#each`                                   | `<unknown>`                        |
| 100.0% | 7.87 MiB | `TSort.tsort_each`                             | `gem:tsort-0.2.0:lib/tsort.rb:226` |
| 100.0% | 7.87 MiB | `TSort.each_strongly_connected_component_from` | `gem:tsort-0.2.0:lib/tsort.rb:411` |

##### `TSort.each_strongly_connected_component_from` (`gem:tsort-0.2.0:lib/tsort.rb:411`)

|      % |     Size | Caller                                         | Location                           |
| -----: | -------: | ---------------------------------------------- | ---------------------------------- |
| 100.0% | 7.87 MiB | `TSort.each_strongly_connected_component`      | `gem:tsort-0.2.0:lib/tsort.rb:345` |
|  14.8% | 1.16 MiB | `Hash#each_key`                                | `<unknown>`                        |
|  14.8% | 1.16 MiB | `TSort.each_strongly_connected_component_from` | `gem:tsort-0.2.0:lib/tsort.rb:411` |

##### `Rails::Initializable::Initializer#run` (`gem:railties-8.1.4:lib/rails/initializable.rb:23`)

|      % |     Size | Caller                                  | Location                                            |
| -----: | -------: | --------------------------------------- | --------------------------------------------------- |
| 100.0% | 7.87 MiB | `Rails::Initializable#run_initializers` | `gem:railties-8.1.4:lib/rails/initializable.rb:100` |

##### `BasicObject#instance_exec` (`<unknown>`)

|      % |     Size | Caller                                         | Location                                                            |
| -----: | -------: | ---------------------------------------------- | ------------------------------------------------------------------- |
| 100.0% | 7.87 MiB | `Rails::Initializable::Initializer#run`        | `gem:railties-8.1.4:lib/rails/initializable.rb:23`                  |
|   0.3% | 22.1 KiB | `ActionDispatch::Routing::RouteSet#eval_block` | `gem:actionpack-8.1.4:lib/action_dispatch/routing/route_set.rb:472` |

##### `<top (required)>` (`gem:railties-8.1.4:lib/rails/application.rb`)

|      % |     Size | Caller           | Location    |
| -----: | -------: | ---------------- | ----------- |
| 100.0% | 6.83 MiB | `Kernel.require` | `<unknown>` |

##### `<top (required)>` (`gem:actionpack-8.1.4:lib/action_controller/railtie.rb`)

|      % |     Size | Caller           | Location    |
| -----: | -------: | ---------------- | ----------- |
| 100.0% | 6.43 MiB | `Kernel.require` | `<unknown>` |

##### `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/railtie.rb`)

|      % |     Size | Caller           | Location    |
| -----: | -------: | ---------------- | ----------- |
| 100.0% | 5.07 MiB | `Kernel.require` | `<unknown>` |

##### `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/encrypted_configuration.rb`)

|      % |    Size | Caller           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% | 4.6 MiB | `Kernel.require` | `<unknown>` |

##### `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/encrypted_file.rb`)

|      % |     Size | Caller           | Location    |
| -----: | -------: | ---------------- | ----------- |
| 100.0% | 4.53 MiB | `Kernel.require` | `<unknown>` |

##### `<top (required)>` (`gem:actionview-8.1.4:lib/action_view.rb`)

|      % |    Size | Caller           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% | 4.2 MiB | `Kernel.require` | `<unknown>` |

##### `Module#const_get` (`<unknown>`)

|     % |     Size | Caller                                  | Location                                                                 |
| ----: | -------: | --------------------------------------- | ------------------------------------------------------------------------ |
| 44.9% | 1.85 MiB | `ActiveSupport::Autoload#eager_load!`   | `gem:activesupport-8.1.4:lib/active_support/dependencies/autoload.rb:65` |
| 36.6% | 1.51 MiB | `Zeitwerk::Cref#get`                    | `gem:zeitwerk-2.8.3:lib/zeitwerk/cref.rb:61`                             |
| 18.5% |  780 KiB | `ActionDispatch::Session.resolve_store` | `gem:actionpack-8.1.4:lib/action_dispatch.rb:113`                        |
|  0.1% | 2.31 KiB | `ActiveSupport::Inflector#constantize`  | `gem:activesupport-8.1.4:lib/active_support/inflector/methods.rb:289`    |

##### `ActionView.render_tracker=` (`gem:actionview-8.1.4:lib/action_view.rb:97`)

|     % |     Size | Caller                     | Location                                              |
| ----: | -------: | -------------------------- | ----------------------------------------------------- |
| 99.7% | 4.08 MiB | `<module:ActionView>`      | `gem:actionview-8.1.4:lib/action_view.rb:32`          |
|  0.3% | 12.5 KiB | `block in <class:Railtie>` | `gem:actionview-8.1.4:lib/action_view/railtie.rb:105` |

##### `<module:ActionView>` (`gem:actionview-8.1.4:lib/action_view.rb:32`)

|      % |     Size | Caller             | Location                                  |
| -----: | -------: | ------------------ | ----------------------------------------- |
| 100.0% | 4.09 MiB | `<top (required)>` | `gem:actionview-8.1.4:lib/action_view.rb` |

##### `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb`)

|      % |     Size | Caller           | Location    |
| -----: | -------: | ---------------- | ----------- |
| 100.0% | 4.08 MiB | `Kernel.require` | `<unknown>` |

##### `Class#new` (`<unknown>`)

|     % |     Size | Caller                                                   | Location                                                                  |
| ----: | -------: | -------------------------------------------------------- | ------------------------------------------------------------------------- |
| 37.6% | 1.19 MiB | `Rails::Application::DefaultMiddlewareStack#build_stack` | `gem:railties-8.1.4:lib/rails/application/default_middleware_stack.rb:14` |
| 25.9% |  841 KiB | `Rails::Engine#config`                                   | `gem:railties-8.1.4:lib/rails/engine.rb:551`                              |
| 15.2% |  493 KiB | `Rails::Railtie.instance`                                | `gem:railties-8.1.4:lib/rails/railtie.rb:182`                             |
| 12.1% |  392 KiB | `Rails::Application#initialize`                          | `gem:railties-8.1.4:lib/rails/application.rb:107`                         |
|  5.4% |  174 KiB | `TZInfo::DataSource.create_default_data_source`          | `gem:tzinfo-2.0.6:lib/tzinfo/data_source.rb:145`                          |

##### `Thread::Mutex#synchronize` (`<unknown>`)

|     % |     Size | Caller                                                | Location                                                                |
| ----: | -------: | ----------------------------------------------------- | ----------------------------------------------------------------------- |
| 50.6% | 1.51 MiB | `Zeitwerk::Loader::EagerLoad#eager_load`              | `gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:10`               |
| 43.3% | 1.29 MiB | `Rails::Engine#app`                                   | `gem:railties-8.1.4:lib/rails/engine.rb:515`                            |
|  5.7% |  176 KiB | `TZInfo::DataSource.get`                              | `gem:tzinfo-2.0.6:lib/tzinfo/data_source.rb:42`                         |
|  1.7% | 51.7 KiB | `ActionView::PathRegistry.cast_file_system_resolvers` | `gem:actionview-8.1.4:lib/action_view/path_registry.rb:22`              |
|  0.1% | 3.28 KiB | `ActiveSupport::Notifications::Fanout#subscribe`      | `gem:activesupport-8.1.4:lib/active_support/notifications/fanout.rb:69` |

##### `Hash#each` (`<unknown>`)

|     % |     Size | Caller                                   | Location                                                                      |
| ----: | -------: | ---------------------------------------- | ----------------------------------------------------------------------------- |
| 91.4% | 1.51 MiB | `Zeitwerk::Loader::EagerLoad#eager_load` | `gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:10`                     |
|  6.8% |  115 KiB | `I18n::Railtie.initialize_i18n`          | `gem:activesupport-8.1.4:lib/active_support/i18n_railtie.rb:36`               |
|  0.5% | 7.79 KiB | `<class:XPathVisitor>`                   | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/css/xpath_visitor.rb:9`   |
|  0.3% | 5.23 KiB | `Enumerable#map`                         | `<unknown>`                                                                   |
|  0.3% | 4.75 KiB | `<class:ContentSecurityPolicy>`          | `gem:actionpack-8.1.4:lib/action_dispatch/http/content_security_policy.rb:28` |

##### `Module#class_eval` (`<unknown>`)

|     % |     Size | Caller                                                    | Location                                                                                          |
| ----: | -------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 37.3% |  498 KiB | `ActiveSupport::Concern#append_features`                  | `gem:activesupport-8.1.4:lib/active_support/concern.rb:129`                                       |
| 13.8% |  185 KiB | `Class#class_attribute`                                   | `gem:activesupport-8.1.4:lib/active_support/core_ext/class/attribute.rb:86`                       |
|  9.9% |  132 KiB | `ActiveSupport::CodeGenerator#execute`                    | `gem:activesupport-8.1.4:lib/active_support/code_generator.rb:69`                                 |
|  9.1% |  122 KiB | `ActiveSupport::LazyLoadHooks#execute_hook`               | `gem:activesupport-8.1.4:lib/active_support/lazy_load_hooks.rb:91`                                |
|  6.9% | 92.4 KiB | `Concurrent::ThreadSafe::Util.make_synchronized_on_cruby` | `gem:concurrent-ruby-1.3.8:lib/concurrent-ruby/concurrent/thread_safe/util/data_structures.rb:16` |

##### `Hash#each_key` (`<unknown>`)

|      % |     Size | Caller     | Location                    |
| -----: | -------: | ---------- | --------------------------- |
| 100.0% | 1.17 MiB | `Set#each` | `rubylib:3.4.11:set.rb:502` |

##### `Kernel#load` (`<unknown>`)

|     % |     Size | Caller                                          | Location                                                         |
| ----: | -------: | ----------------------------------------------- | ---------------------------------------------------------------- |
| 97.8% | 1.07 MiB | `Rails::Engine#load_config_initializer`         | `gem:railties-8.1.4:lib/rails/engine.rb:690`                     |
|  2.2% | 24.6 KiB | `Rails::Application::RoutesReloader#load_paths` | `gem:railties-8.1.4:lib/rails/application/routes_reloader.rb:99` |

##### `JSON::Ext::Parser.parse` (`<unknown>`)

|      % |     Size | Caller       | Location                                |
| -----: | -------: | ------------ | --------------------------------------- |
| 100.0% | 1.07 MiB | `JSON.parse` | `gem:json-3.3.0:lib/json/common.rb:302` |

##### `Module#module_eval` (`<unknown>`)

|     % |     Size | Caller                               | Location                                                                                |
| ----: | -------: | ------------------------------------ | --------------------------------------------------------------------------------------- |
| 51.2% |  447 KiB | `ActiveSupport::Delegation.generate` | `gem:activesupport-8.1.4:lib/active_support/delegation.rb:21`                           |
|  9.5% | 82.8 KiB | `Module#mattr_reader`                | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:55`  |
|  8.7% | 75.7 KiB | `Module#mattr_writer`                | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:121` |
|  7.3% | 64.2 KiB | `Object#DelegateClass`               | `rubylib:3.4.11:delegate.rb:394`                                                        |
|  5.6% | 48.8 KiB | `block in <module:Verbose>`          | `rubylib:3.4.11:fileutils.rb:2635`                                                      |

##### `Module#include` (`<unknown>`)

|     % |     Size | Caller                                                         | Location                                                                |
| ----: | -------: | -------------------------------------------------------------- | ----------------------------------------------------------------------- |
| 56.2% |  357 KiB | `<class:Base>`                                                 | `gem:actionpack-8.1.4:lib/action_controller/base.rb:208`                |
| 16.2% |  103 KiB | `ActiveSupport::Concern#append_features`                       | `gem:activesupport-8.1.4:lib/active_support/concern.rb:129`             |
| 15.6% | 99.4 KiB | `<class:PartialRenderer>`                                      | `gem:actionview-8.1.4:lib/action_view/renderer/partial_renderer.rb:236` |
|  6.7% | 42.6 KiB | `block in <module:Caching>`                                    | `gem:actionpack-8.1.4:lib/action_controller/caching.rb:31`              |
|  4.3% | 27.1 KiB | `ActionView::Rendering::ClassMethods#build_view_context_class` | `gem:actionview-8.1.4:lib/action_view/rendering.rb:59`                  |

##### `Kernel#extend` (`<unknown>`)

|     % |     Size | Caller                                   | Location                                                          |
| ----: | -------: | ---------------------------------------- | ----------------------------------------------------------------- |
| 53.5% |  183 KiB | `<class:Template>`                       | `gem:actionview-8.1.4:lib/action_view/template.rb:7`              |
|  3.2% |   11 KiB | `ActiveSupport::Concern#append_features` | `gem:activesupport-8.1.4:lib/active_support/concern.rb:129`       |
|  2.4% | 8.27 KiB | `<module:ActiveSupport>`                 | `gem:activesupport-8.1.4:lib/active_support/lazy_load_hooks.rb:3` |
|  1.1% |  3.8 KiB | `OpenSSL::Marshal.included`              | `rubylib:3.4.11:openssl/marshal.rb:16`                            |
|  0.9% | 2.94 KiB | `<module:DryRun>`                        | `rubylib:3.4.11:fileutils.rb:2678`                                |

##### `Module#extend_object` (`<unknown>`)

|      % |    Size | Caller          | Location    |
| -----: | ------: | --------------- | ----------- |
| 100.0% | 150 KiB | `Kernel#extend` | `<unknown>` |

##### `Module#define_method` (`<unknown>`)

|     % |     Size | Caller                                          | Location                                                                       |
| ----: | -------: | ----------------------------------------------- | ------------------------------------------------------------------------------ |
| 36.2% | 38.6 KiB | `Object#DelegateClass`                          | `rubylib:3.4.11:delegate.rb:394`                                               |
| 35.8% | 38.2 KiB | `ActiveSupport::ClassAttribute.redefine_method` | `gem:activesupport-8.1.4:lib/active_support/class_attribute.rb:26`             |
|  4.4% | 4.71 KiB | `block in <class:ContentSecurityPolicy>`        | `gem:actionpack-8.1.4:lib/action_dispatch/http/content_security_policy.rb:191` |
|  4.4% | 4.71 KiB | `block in <class:PermissionsPolicy>`            | `gem:actionpack-8.1.4:lib/action_dispatch/http/permissions_policy.rb:122`      |
|  3.3% | 3.52 KiB | `block in <module:ClassMethods>`                | `gem:rails-html-sanitizer-1.7.2:lib/rails-html-sanitizer.rb:44`                |

##### `Module#append_features` (`<unknown>`)

|     % |     Size | Caller                                                | Location                                                    |
| ----: | -------: | ----------------------------------------------------- | ----------------------------------------------------------- |
| 76.6% | 69.7 KiB | `Module#include`                                      | `<unknown>`                                                 |
| 22.2% | 20.2 KiB | `ActiveSupport::Concern#append_features`              | `gem:activesupport-8.1.4:lib/active_support/concern.rb:129` |
|  1.2% | 1.06 KiB | `Singleton::SingletonClassProperties#append_features` | `rubylib:3.4.11:singleton.rb:172`                           |

##### `String#each_line` (`<unknown>`)

|      % |     Size | Caller                                                   | Location                                                               |
| -----: | -------: | -------------------------------------------------------- | ---------------------------------------------------------------------- |
| 100.0% | 82.7 KiB | `TZInfo::DataSources::ZoneinfoDataSource#load_countries` | `gem:tzinfo-2.0.6:lib/tzinfo/data_sources/zoneinfo_data_source.rb:463` |

#### Callees

Callees with the largest contribution to each function's total size. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `<main>` (`-e`)

|      % |     Size | Callee            | Location                               |
| -----: | -------: | ----------------- | -------------------------------------- |
| 100.0% | 28.9 MiB | `Vernier.profile` | `gem:vernier-1.12.0:lib/vernier.rb:24` |

##### `Vernier.profile` (`gem:vernier-1.12.0:lib/vernier.rb:24`)

|      % |     Size | Callee                    | Location                                          |
| -----: | -------: | ------------------------- | ------------------------------------------------- |
| 100.0% | 28.9 MiB | `block in <main>`         | `-e:2`                                            |
|  <0.1% |     80 B | `Vernier::Collector#stop` | `gem:vernier-1.12.0:lib/vernier/collector.rb:192` |

##### `block in <main>` (`-e:2`)

|      % |     Size | Callee             | Location                            |
| -----: | -------: | ------------------ | ----------------------------------- |
| 100.0% | 28.9 MiB | `#replace_require` | `rubylib:3.4.11:bundled_gems.rb:73` |

##### `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`)

|      % |     Size | Callee                       | Location                                                                      |
| -----: | -------: | ---------------------------- | ----------------------------------------------------------------------------- |
| 100.0% | 28.9 MiB | `Kernel.require`             | `<unknown>`                                                                   |
|   0.2% | 62.1 KiB | `Kernel#require`             | `<internal:/usr/local/lib/ruby/3.4.0/rubygems/core_ext/kernel_require.rb>:36` |
|  <0.1% |     88 B | `Gem::BUNDLED_GEMS.warning?` | `rubylib:3.4.11:bundled_gems.rb:132`                                          |

##### `Kernel.require` (`<unknown>`)

|      % |     Size | Callee             | Location                                                |
| -----: | -------: | ------------------ | ------------------------------------------------------- |
| 100.0% | 28.9 MiB | `<top (required)>` | `config/environment.rb`                                 |
|  32.2% | 9.28 MiB | `<top (required)>` | `gem:railties-8.1.4:lib/rails.rb`                       |
|  23.7% | 6.83 MiB | `<top (required)>` | `gem:railties-8.1.4:lib/rails/application.rb`           |
|  22.3% | 6.43 MiB | `<top (required)>` | `gem:actionpack-8.1.4:lib/action_controller/railtie.rb` |
|  17.6% | 5.07 MiB | `<top (required)>` | `gem:actionview-8.1.4:lib/action_view/railtie.rb`       |

##### `<top (required)>` (`config/environment.rb`)

|     % |     Size | Callee                           | Location                                          |
| ----: | -------: | -------------------------------- | ------------------------------------------------- |
| 72.0% | 20.8 MiB | `Kernel#require_relative`        | `<unknown>`                                       |
| 28.0% | 8.08 MiB | `Rails::Application#initialize!` | `gem:railties-8.1.4:lib/rails/application.rb:436` |

##### `Kernel#require_relative` (`<unknown>`)

|     % |     Size | Callee             | Location                                                          |
| ----: | -------: | ------------------ | ----------------------------------------------------------------- |
| 98.6% | 20.8 MiB | `<top (required)>` | `config/application.rb`                                           |
| 18.1% | 3.82 MiB | `<top (required)>` | `gem:activesupport-8.1.4:lib/active_support/messages/metadata.rb` |
|  9.4% | 1.98 MiB | `<top (required)>` | `gem:tzinfo-2.0.6:lib/tzinfo/string_deduper.rb`                   |
|  2.9% |  619 KiB | `<top (required)>` | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml.rb`       |
|  2.1% |  450 KiB | `<top (required)>` | `rubylib:3.4.11:openssl/ssl.rb`                                   |

##### `<top (required)>` (`config/application.rb`)

|     % |     Size | Callee                    | Location                              |
| ----: | -------: | ------------------------- | ------------------------------------- |
| 77.5% | 16.1 MiB | `#replace_require`        | `rubylib:3.4.11:bundled_gems.rb:73`   |
| 21.9% | 4.55 MiB | `<module:App>`            | `config/application.rb:21`            |
|  0.5% |  115 KiB | `Bundler.require`         | `rubylib:3.4.11:bundler.rb:214`       |
|  0.1% | 17.6 KiB | `Rails.groups`            | `gem:railties-8.1.4:lib/rails.rb:113` |
| <0.1% | 1.23 KiB | `Kernel#require_relative` | `<unknown>`                           |

##### `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`)

|      % |     Size | Callee                                           | Location                                                |
| -----: | -------: | ------------------------------------------------ | ------------------------------------------------------- |
| 100.0% | 10.6 MiB | `#replace_require`                               | `rubylib:3.4.11:bundled_gems.rb:73`                     |
|  <0.1% |    256 B | `Zeitwerk::Loader::Callbacks#on_file_autoloaded` | `gem:zeitwerk-2.8.3:lib/zeitwerk/loader/callbacks.rb:9` |

##### `<top (required)>` (`gem:railties-8.1.4:lib/rails.rb`)

|     % |     Size | Callee                    | Location                                                                     |
| ----: | -------: | ------------------------- | ---------------------------------------------------------------------------- |
| 99.9% | 9.27 MiB | `#replace_require`        | `rubylib:3.4.11:bundled_gems.rb:73`                                          |
|  0.1% | 13.6 KiB | `<module:Rails>`          | `gem:railties-8.1.4:lib/rails.rb:25`                                         |
| <0.1% |    248 B | `Kernel#silence_warnings` | `gem:activesupport-8.1.4:lib/active_support/core_ext/kernel/reporting.rb:14` |

##### `Array#each` (`<unknown>`)

|     % |     Size | Callee                                    | Location                                                                 |
| ----: | -------: | ----------------------------------------- | ------------------------------------------------------------------------ |
| 89.6% | 7.87 MiB | `TSort.each_strongly_connected_component` | `gem:tsort-0.2.0:lib/tsort.rb:345`                                       |
| 21.1% | 1.85 MiB | `ActiveSupport::Autoload#eager_load!`     | `gem:activesupport-8.1.4:lib/active_support/dependencies/autoload.rb:65` |
| 17.2% | 1.51 MiB | `Zeitwerk::Loader::FileSystem#ls`         | `gem:zeitwerk-2.8.3:lib/zeitwerk/loader/file_system.rb:30`               |
| 17.2% | 1.51 MiB | `Zeitwerk::Loader.eager_load_all`         | `gem:zeitwerk-2.8.3:lib/zeitwerk/loader.rb:453`                          |
| 12.2% | 1.07 MiB | `block (2 levels) in <class:Engine>`      | `gem:railties-8.1.4:lib/rails/engine.rb:644`                             |

##### `Rails::Application#initialize!` (`gem:railties-8.1.4:lib/rails/application.rb:436`)

|      % |     Size | Callee                                  | Location                                            |
| -----: | -------: | --------------------------------------- | --------------------------------------------------- |
| 100.0% | 8.08 MiB | `Rails::Initializable#run_initializers` | `gem:railties-8.1.4:lib/rails/initializable.rb:100` |

##### `Rails::Initializable#run_initializers` (`gem:railties-8.1.4:lib/rails/initializable.rb:100`)

|     % |     Size | Callee                                  | Location                                           |
| ----: | -------: | --------------------------------------- | -------------------------------------------------- |
| 97.5% | 7.87 MiB | `TSort#tsort_each`                      | `gem:tsort-0.2.0:lib/tsort.rb:205`                 |
| 97.5% | 7.87 MiB | `Rails::Initializable::Initializer#run` | `gem:railties-8.1.4:lib/rails/initializable.rb:23` |
|  2.5% |  209 KiB | `Rails::Application#initializers`       | `gem:railties-8.1.4:lib/rails/application.rb:443`  |

##### `Rails::Initializable::Collection#each` (`gem:railties-8.1.4:lib/rails/initializable.rb:58`)

|      % |     Size | Callee       | Location    |
| -----: | -------: | ------------ | ----------- |
| 100.0% | 7.88 MiB | `Array#each` | `<unknown>` |

##### `TSort#tsort_each` (`gem:tsort-0.2.0:lib/tsort.rb:205`)

|      % |     Size | Callee             | Location                           |
| -----: | -------: | ------------------ | ---------------------------------- |
| 100.0% | 7.87 MiB | `TSort.tsort_each` | `gem:tsort-0.2.0:lib/tsort.rb:226` |

##### `TSort.tsort_each` (`gem:tsort-0.2.0:lib/tsort.rb:226`)

|      % |     Size | Callee                                    | Location                                            |
| -----: | -------: | ----------------------------------------- | --------------------------------------------------- |
| 100.0% | 7.87 MiB | `TSort.each_strongly_connected_component` | `gem:tsort-0.2.0:lib/tsort.rb:345`                  |
| 100.0% | 7.87 MiB | `Rails::Initializable#run_initializers`   | `gem:railties-8.1.4:lib/rails/initializable.rb:100` |

##### `Method#call` (`<unknown>`)

|      % |     Size | Callee                                              | Location                                           |
| -----: | -------: | --------------------------------------------------- | -------------------------------------------------- |
| 100.0% | 7.87 MiB | `Rails::Initializable::Collection#each`             | `gem:railties-8.1.4:lib/rails/initializable.rb:58` |
|  14.8% | 1.16 MiB | `Rails::Initializable::Collection#tsort_each_child` | `gem:railties-8.1.4:lib/rails/initializable.rb:63` |

##### `TSort.each_strongly_connected_component` (`gem:tsort-0.2.0:lib/tsort.rb:345`)

|      % |     Size | Callee                                         | Location                           |
| -----: | -------: | ---------------------------------------------- | ---------------------------------- |
| 100.0% | 7.87 MiB | `Method#call`                                  | `<unknown>`                        |
| 100.0% | 7.87 MiB | `TSort.each_strongly_connected_component_from` | `gem:tsort-0.2.0:lib/tsort.rb:411` |
| 100.0% | 7.87 MiB | `TSort.tsort_each`                             | `gem:tsort-0.2.0:lib/tsort.rb:226` |

##### `TSort.each_strongly_connected_component_from` (`gem:tsort-0.2.0:lib/tsort.rb:411`)

|      % |     Size | Callee                                         | Location                           |
| -----: | -------: | ---------------------------------------------- | ---------------------------------- |
| 100.0% | 7.87 MiB | `TSort.each_strongly_connected_component`      | `gem:tsort-0.2.0:lib/tsort.rb:345` |
|  14.8% | 1.16 MiB | `Method#call`                                  | `<unknown>`                        |
|  14.8% | 1.16 MiB | `TSort.each_strongly_connected_component_from` | `gem:tsort-0.2.0:lib/tsort.rb:411` |
|  <0.1% |     40 B | `Hash#include?`                                | `<unknown>`                        |

##### `Rails::Initializable::Initializer#run` (`gem:railties-8.1.4:lib/rails/initializable.rb:23`)

|      % |     Size | Callee                      | Location    |
| -----: | -------: | --------------------------- | ----------- |
| 100.0% | 7.87 MiB | `BasicObject#instance_exec` | `<unknown>` |

##### `BasicObject#instance_exec` (`<unknown>`)

|     % |     Size | Callee                        | Location                                                   |
| ----: | -------: | ----------------------------- | ---------------------------------------------------------- |
| 46.1% | 3.63 MiB | `block in <module:Finisher>`  | `gem:railties-8.1.4:lib/rails/application/finisher.rb:76`  |
| 16.4% | 1.29 MiB | `block in <module:Finisher>`  | `gem:railties-8.1.4:lib/rails/application/finisher.rb:56`  |
| 13.6% | 1.07 MiB | `block in <class:Engine>`     | `gem:railties-8.1.4:lib/rails/engine.rb:643`               |
|  9.6% |  772 KiB | `block in <class:Railtie>`    | `gem:actionpack-8.1.4:lib/action_dispatch/railtie.rb:57`   |
|  3.6% |  287 KiB | `block in <module:Bootstrap>` | `gem:railties-8.1.4:lib/rails/application/bootstrap.rb:80` |

##### `<top (required)>` (`gem:railties-8.1.4:lib/rails/application.rb`)

|     % |     Size | Callee             | Location                                         |
| ----: | -------: | ------------------ | ------------------------------------------------ |
| 99.8% | 6.81 MiB | `#replace_require` | `rubylib:3.4.11:bundled_gems.rb:73`              |
|  0.2% | 15.4 KiB | `<module:Rails>`   | `gem:railties-8.1.4:lib/rails/application.rb:14` |

##### `<top (required)>` (`gem:actionpack-8.1.4:lib/action_controller/railtie.rb`)

|     % |     Size | Callee                      | Location                                                   |
| ----: | -------: | --------------------------- | ---------------------------------------------------------- |
| 99.8% | 6.42 MiB | `#replace_require`          | `rubylib:3.4.11:bundled_gems.rb:73`                        |
|  0.2% | 11.8 KiB | `<module:ActionController>` | `gem:actionpack-8.1.4:lib/action_controller/railtie.rb:12` |

##### `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/railtie.rb`)

|     % |     Size | Callee                | Location                                            |
| ----: | -------: | --------------------- | --------------------------------------------------- |
| 83.1% | 4.21 MiB | `#replace_require`    | `rubylib:3.4.11:bundled_gems.rb:73`                 |
| 16.9% |  876 KiB | `<module:ActionView>` | `gem:actionview-8.1.4:lib/action_view/railtie.rb:6` |

##### `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/encrypted_configuration.rb`)

|     % |     Size | Callee                   | Location                                                                   |
| ----: | -------: | ------------------------ | -------------------------------------------------------------------------- |
| 99.9% | 4.59 MiB | `#replace_require`       | `rubylib:3.4.11:bundled_gems.rb:73`                                        |
|  0.1% |  6.7 KiB | `<module:ActiveSupport>` | `gem:activesupport-8.1.4:lib/active_support/encrypted_configuration.rb:10` |

##### `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/encrypted_file.rb`)

|     % |     Size | Callee                   | Location                                                         |
| ----: | -------: | ------------------------ | ---------------------------------------------------------------- |
| 99.9% | 4.53 MiB | `#replace_require`       | `rubylib:3.4.11:bundled_gems.rb:73`                              |
|  0.1% | 5.44 KiB | `<module:ActiveSupport>` | `gem:activesupport-8.1.4:lib/active_support/encrypted_file.rb:7` |

##### `<top (required)>` (`gem:actionview-8.1.4:lib/action_view.rb`)

|     % |     Size | Callee                                 | Location                                                           |
| ----: | -------: | -------------------------------------- | ------------------------------------------------------------------ |
| 97.3% | 4.09 MiB | `<module:ActionView>`                  | `gem:actionview-8.1.4:lib/action_view.rb:32`                       |
|  2.7% |  114 KiB | `#replace_require`                     | `rubylib:3.4.11:bundled_gems.rb:73`                                |
| <0.1% |    519 B | `ActiveSupport::LazyLoadHooks#on_load` | `gem:activesupport-8.1.4:lib/active_support/lazy_load_hooks.rb:60` |

##### `Module#const_get` (`<unknown>`)

|      % |     Size | Callee           | Location                                                |
| -----: | -------: | ---------------- | ------------------------------------------------------- |
| 100.0% | 4.13 MiB | `Kernel#require` | `gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23` |

##### `ActionView.render_tracker=` (`gem:actionview-8.1.4:lib/action_view.rb:97`)

|     % |     Size | Callee             | Location                                                |
| ----: | -------: | ------------------ | ------------------------------------------------------- |
| 99.7% | 4.08 MiB | `#replace_require` | `rubylib:3.4.11:bundled_gems.rb:73`                     |
|  0.3% | 12.4 KiB | `Kernel#require`   | `gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23` |

##### `<module:ActionView>` (`gem:actionview-8.1.4:lib/action_view.rb:32`)

|     % |     Size | Callee                                   | Location                                                                 |
| ----: | -------: | ---------------------------------------- | ------------------------------------------------------------------------ |
| 99.9% | 4.08 MiB | `ActionView.render_tracker=`             | `gem:actionview-8.1.4:lib/action_view.rb:97`                             |
| <0.1% | 2.02 KiB | `ActiveSupport::Autoload#eager_autoload` | `gem:activesupport-8.1.4:lib/active_support/dependencies/autoload.rb:58` |
| <0.1% |    544 B | `ActiveSupport::Autoload#autoload`       | `gem:activesupport-8.1.4:lib/active_support/dependencies/autoload.rb:30` |
| <0.1% |    336 B | `Kernel#extend`                          | `<unknown>`                                                              |
| <0.1% |     88 B | `Module#attr_reader`                     | `<unknown>`                                                              |

##### `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb`)

|     % |     Size | Callee                | Location                                                       |
| ----: | -------: | --------------------- | -------------------------------------------------------------- |
| 92.7% | 3.78 MiB | `#replace_require`    | `rubylib:3.4.11:bundled_gems.rb:73`                            |
|  7.3% |  304 KiB | `<module:ActionView>` | `gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb:7` |

##### `Class#new` (`<unknown>`)

|     % |     Size | Callee                                               | Location                                                               |
| ----: | -------: | ---------------------------------------------------- | ---------------------------------------------------------------------- |
| 37.6% | 1.19 MiB | `ActionDispatch::MiddlewareStack#initialize`         | `gem:actionpack-8.1.4:lib/action_dispatch/middleware/stack.rb:76`      |
| 25.9% |  841 KiB | `Rails::Engine::Configuration#initialize`            | `gem:railties-8.1.4:lib/rails/engine/configuration.rb:41`              |
| 15.1% |  491 KiB | `Rails::Application#initialize`                      | `gem:railties-8.1.4:lib/rails/application.rb:107`                      |
| 12.0% |  388 KiB | `Rails::Autoloaders#initialize`                      | `gem:railties-8.1.4:lib/rails/autoloaders.rb:11`                       |
|  5.4% |  174 KiB | `TZInfo::DataSources::ZoneinfoDataSource#initialize` | `gem:tzinfo-2.0.6:lib/tzinfo/data_sources/zoneinfo_data_source.rb:237` |

##### `Thread::Mutex#synchronize` (`<unknown>`)

|     % |     Size | Callee                                                | Location                                                                |
| ----: | -------: | ----------------------------------------------------- | ----------------------------------------------------------------------- |
| 50.6% | 1.51 MiB | `Zeitwerk::Loader::EagerLoad#eager_load`              | `gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:10`               |
| 43.3% | 1.29 MiB | `Rails::Engine#app`                                   | `gem:railties-8.1.4:lib/rails/engine.rb:515`                            |
|  5.7% |  176 KiB | `TZInfo::DataSource.get`                              | `gem:tzinfo-2.0.6:lib/tzinfo/data_source.rb:42`                         |
|  1.7% | 51.7 KiB | `ActionView::PathRegistry.cast_file_system_resolvers` | `gem:actionview-8.1.4:lib/action_view/path_registry.rb:22`              |
|  0.1% | 3.28 KiB | `ActiveSupport::Notifications::Fanout#subscribe`      | `gem:activesupport-8.1.4:lib/active_support/notifications/fanout.rb:69` |

##### `Hash#each` (`<unknown>`)

|     % |     Size | Callee                                   | Location                                                                       |
| ----: | -------: | ---------------------------------------- | ------------------------------------------------------------------------------ |
| 91.4% | 1.51 MiB | `Zeitwerk::Loader::EagerLoad#eager_load` | `gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:10`                      |
|  6.8% |  115 KiB | `I18n::Railtie.initialize_i18n`          | `gem:activesupport-8.1.4:lib/active_support/i18n_railtie.rb:36`                |
|  0.5% | 7.79 KiB | `block in <class:XPathVisitor>`          | `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/css/xpath_visitor.rb:247`  |
|  0.3% | 5.23 KiB | `Enumerable#map`                         | `<unknown>`                                                                    |
|  0.3% | 4.75 KiB | `block in <class:ContentSecurityPolicy>` | `gem:actionpack-8.1.4:lib/action_dispatch/http/content_security_policy.rb:191` |

##### `Module#class_eval` (`<unknown>`)

|    % |     Size | Callee                                       | Location                                                                                 |
| ---: | -------: | -------------------------------------------- | ---------------------------------------------------------------------------------------- |
| 7.4% | 98.9 KiB | `block in <module:CollectionCaching>`        | `gem:actionview-8.1.4:lib/action_view/renderer/partial_renderer/collection_caching.rb:9` |
| 6.6% | 88.2 KiB | `block in <module:Caching>`                  | `gem:actionpack-8.1.4:lib/action_controller/caching.rb:31`                               |
| 5.1% | 68.8 KiB | `block in <module:RequestForgeryProtection>` | `gem:actionpack-8.1.4:lib/action_controller/metal/request_forgery_protection.rb:71`      |
| 4.3% | 57.1 KiB | `block in <module:AssetPaths>`               | `gem:actionpack-8.1.4:lib/abstract_controller/asset_paths.rb:9`                          |
| 3.9% | 52.4 KiB | `block (2 levels) in <class:Engine>`         | `gem:railties-8.1.4:lib/rails/engine.rb:616`                                             |

##### `Hash#each_key` (`<unknown>`)

|     % |     Size | Callee                                                               | Location                                           |
| ----: | -------: | -------------------------------------------------------------------- | -------------------------------------------------- |
| 99.6% | 1.16 MiB | `Rails::Initializable::Collection#tsort_each_child`                  | `gem:railties-8.1.4:lib/rails/initializable.rb:63` |
| 99.6% | 1.16 MiB | `TSort.each_strongly_connected_component_from`                       | `gem:tsort-0.2.0:lib/tsort.rb:411`                 |
|  0.2% | 2.73 KiB | `Enumerable#map`                                                     | `<unknown>`                                        |
|  0.2% | 2.42 KiB | `Loofah::MetaHelpers.add_downcased_set_members_to_all_set_constants` | `gem:loofah-2.25.3:lib/loofah/metahelpers.rb:6`    |

##### `Kernel#load` (`<unknown>`)

|     % |     Size | Callee             | Location                                          |
| ----: | -------: | ------------------ | ------------------------------------------------- |
| 97.5% | 1.07 MiB | `<top (required)>` | `config/initializers/statuses.rb`                 |
|  2.0% | 22.7 KiB | `<top (required)>` | `config/routes.rb`                                |
| <0.1% |    280 B | `<top (required)>` | `config/initializers/filter_parameter_logging.rb` |

##### `Module#module_eval` (`<unknown>`)

|    % |     Size | Callee                                                    | Location                                                                                |
| ---: | -------: | --------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 7.3% |   64 KiB | `Object#DelegateClass`                                    | `rubylib:3.4.11:delegate.rb:394`                                                        |
| 2.3% |   20 KiB | `Module#mattr_reader`                                     | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:55`  |
| 1.1% | 9.62 KiB | `ActiveSupport::Delegation.generate`                      | `gem:activesupport-8.1.4:lib/active_support/delegation.rb:21`                           |
| 0.7% | 6.34 KiB | `Module#mattr_writer`                                     | `gem:activesupport-8.1.4:lib/active_support/core_ext/module/attribute_accessors.rb:121` |
| 0.3% | 2.63 KiB | `ActiveSupport::Callbacks::ClassMethods#define_callbacks` | `gem:activesupport-8.1.4:lib/active_support/callbacks.rb:903`                           |

##### `Module#include` (`<unknown>`)

|     % |     Size | Callee                                              | Location                                                         |
| ----: | -------: | --------------------------------------------------- | ---------------------------------------------------------------- |
| 84.6% |  537 KiB | `ActiveSupport::Concern#append_features`            | `gem:activesupport-8.1.4:lib/active_support/concern.rb:129`      |
| 11.0% | 69.7 KiB | `Module#append_features`                            | `<unknown>`                                                      |
|  1.0% |  6.6 KiB | `Rails::HTML::Concern::Scrubber::SafeList.included` | `gem:rails-html-sanitizer-1.7.2:lib/rails/html/sanitizer.rb:146` |
|  0.7% | 4.19 KiB | `OpenSSL::Marshal.included`                         | `rubylib:3.4.11:openssl/marshal.rb:16`                           |
|  0.5% | 3.02 KiB | `Singleton::SingletonClassProperties#included`      | `rubylib:3.4.11:singleton.rb:180`                                |

##### `Kernel#extend` (`<unknown>`)

|     % |     Size | Callee                                         | Location                                                           |
| ----: | -------: | ---------------------------------------------- | ------------------------------------------------------------------ |
| 53.3% |  183 KiB | `ActionView::Template::Handlers.extended`      | `gem:actionview-8.1.4:lib/action_view/template/handlers.rb:12`     |
| 43.7% |  150 KiB | `Module#extend_object`                         | `<unknown>`                                                        |
|  1.4% | 4.92 KiB | `ActiveSupport::Concern.extended`              | `gem:activesupport-8.1.4:lib/active_support/concern.rb:125`        |
|  0.9% | 3.05 KiB | `ActiveSupport::LazyLoadHooks.extended`        | `gem:activesupport-8.1.4:lib/active_support/lazy_load_hooks.rb:44` |
|  0.1% |    256 B | `Singleton::SingletonClassProperties.extended` | `rubylib:3.4.11:singleton.rb:157`                                  |

##### `String#each_line` (`<unknown>`)

|      % |     Size | Callee                                                   | Location                                                               |
| -----: | -------: | -------------------------------------------------------- | ---------------------------------------------------------------------- |
| 100.0% | 82.7 KiB | `TZInfo::DataSources::ZoneinfoDataSource#load_countries` | `gem:tzinfo-2.0.6:lib/tzinfo/data_sources/zoneinfo_data_source.rb:463` |

## Hottest call stacks

Call stacks with the most bytes retained in their leaf frame.

Common call stack: `<top (required)>` (`config/environment.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `block in <main>` (`-e:2`) ← `Vernier.profile` (`gem:vernier-1.12.0:lib/vernier.rb:24`) ← `<main>` (`-e`)

|     % |     Size | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ----: | -------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 11.4% | 3.28 MiB | `Kernel#require_relative` ← `<top (required)>` (`gem:prism-2.3.0-aarch64-linux-gnu:lib/prism.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<module:RenderParser>` (`gem:actionview-8.1.4:lib/action_view/render_parser.rb:4`) ← `<module:ActionView>` (3) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `ActionView.render_tracker=` (`gem:actionview-8.1.4:lib/action_view.rb:97`) ← `<module:ActionView>` (32) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/railtie.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionpack-8.1.4:lib/action_controller/railtie.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`config/application.rb`) ← `Kernel#require_relative`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  3.7% | 1.07 MiB | `JSON::Ext::Parser.parse` ← `JSON.parse` (`gem:json-3.3.0:lib/json/common.rb:302`) ← `<top (required)>` (`config/initializers/statuses.rb`) ← `Kernel#load` ← `Rails::Engine#load_config_initializer` (`gem:railties-8.1.4:lib/rails/engine.rb:690`) ← `ActiveSupport::Notifications.instrument` (`gem:activesupport-8.1.4:lib/active_support/notifications.rb:208`) ← `Rails::Engine#load_config_initializer` (`gem:railties-8.1.4:lib/rails/engine.rb:690`) ← `block (2 levels) in <class:Engine>` (644) ← `Array#each` ← `block in <class:Engine>` (`gem:railties-8.1.4:lib/rails/engine.rb:643`) ← `BasicObject#instance_exec` ← `Rails::Initializable::Initializer#run` (`gem:railties-8.1.4:lib/rails/initializable.rb:23`) ← `Rails::Initializable#run_initializers` (100) ← `TSort.tsort_each` (`gem:tsort-0.2.0:lib/tsort.rb:226`) ← `TSort.each_strongly_connected_component` (345) ← `TSort.each_strongly_connected_component_from` (411) ← `TSort.each_strongly_connected_component_from` (411) ← `TSort.each_strongly_connected_component_from` (411) ← `Hash#each_key` ← `Set#each` (`rubylib:3.4.11:set.rb:502`) ← `Rails::Initializable::Collection#tsort_each_child` (`gem:railties-8.1.4:lib/rails/initializable.rb:63`) ← `Hash#each_key` ← `Set#each` (`rubylib:3.4.11:set.rb:502`) ← `Rails::Initializable::Collection#tsort_each_child` (`gem:railties-8.1.4:lib/rails/initializable.rb:63`) ← `Method#call` ← `TSort.each_strongly_connected_component_from` (`gem:tsort-0.2.0:lib/tsort.rb:411`) ← `TSort.each_strongly_connected_component` (345) ← `Array#each` ← `Rails::Initializable::Collection#each` (`gem:railties-8.1.4:lib/rails/initializable.rb:58`) ← `Method#call` ← `TSort.each_strongly_connected_component` (`gem:tsort-0.2.0:lib/tsort.rb:345`) ← `TSort.tsort_each` (226) ← `TSort#tsort_each` (205) ← `Rails::Initializable#run_initializers` (`gem:railties-8.1.4:lib/rails/initializable.rb:100`) ← `Rails::Application#initialize!` (`gem:railties-8.1.4:lib/rails/application.rb:436`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  2.6% |  754 KiB | `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/helpers.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `Rails::Application::Configuration#load_defaults` (`gem:railties-8.1.4:lib/rails/application/configuration.rb:94`) ← `Rails::Application::Configuration#load_defaults` (94) ← `Rails::Application::Configuration#load_defaults` (94) ← `Rails::Application::Configuration#load_defaults` (94) ← `<class:Application>` (`config/application.rb:22`) ← `<module:App>` (21) ← `<top (required)>` ← `Kernel#require_relative`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  2.2% |  663 KiB | `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:concurrent-ruby-1.3.8:lib/concurrent-ruby/concurrent.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:tzinfo-2.0.6:lib/tzinfo/string_deduper.rb`) ← `Kernel#require_relative` ← `<top (required)>` (`gem:tzinfo-2.0.6:lib/tzinfo.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/values/time_zone.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/core_ext/time/conversions.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/core_ext/object/json.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/json/encoding.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/json.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/messages/metadata.rb`) ← `Kernel#require_relative` ← `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/messages/codec.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/message_encryptor.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/encrypted_file.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/encrypted_configuration.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:railties-8.1.4:lib/rails/application.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:railties-8.1.4:lib/rails.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`config/application.rb`) ← `Kernel#require_relative`                                                                                                                                                                                                                                                            |
|  2.2% |  639 KiB | `Kernel#require_relative` ← `<top (required)>` (`gem:tzinfo-2.0.6:lib/tzinfo.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/values/time_zone.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/core_ext/time/conversions.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/core_ext/object/json.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/json/encoding.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/json.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/messages/metadata.rb`) ← `Kernel#require_relative` ← `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/messages/codec.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/message_encryptor.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/encrypted_file.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/encrypted_configuration.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:railties-8.1.4:lib/rails/application.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:railties-8.1.4:lib/rails.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`config/application.rb`) ← `Kernel#require_relative`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  2.0% |  579 KiB | `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `block in <class:Railtie>` (`gem:actionpack-8.1.4:lib/action_dispatch/railtie.rb:57`) ← `BasicObject#instance_exec` ← `Rails::Initializable::Initializer#run` (`gem:railties-8.1.4:lib/rails/initializable.rb:23`) ← `Rails::Initializable#run_initializers` (100) ← `TSort.tsort_each` (`gem:tsort-0.2.0:lib/tsort.rb:226`) ← `TSort.each_strongly_connected_component` (345) ← `TSort.each_strongly_connected_component_from` (411) ← `TSort.each_strongly_connected_component` (345) ← `Array#each` ← `Rails::Initializable::Collection#each` (`gem:railties-8.1.4:lib/rails/initializable.rb:58`) ← `Method#call` ← `TSort.each_strongly_connected_component` (`gem:tsort-0.2.0:lib/tsort.rb:345`) ← `TSort.tsort_each` (226) ← `TSort#tsort_each` (205) ← `Rails::Initializable#run_initializers` (`gem:railties-8.1.4:lib/rails/initializable.rb:100`) ← `Rails::Application#initialize!` (`gem:railties-8.1.4:lib/rails/application.rb:436`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  1.6% |  464 KiB | `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<class:Base>` (`gem:actionpack-8.1.4:lib/action_controller/base.rb:208`) ← `<module:ActionController>` (10) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`app/controllers/application_controller.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `Module#const_get` ← `Zeitwerk::Cref#get` (`gem:zeitwerk-2.8.3:lib/zeitwerk/cref.rb:61`) ← `Zeitwerk::Loader::EagerLoad#actual_eager_load_dir` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:162`) ← `Zeitwerk::Loader::FileSystem#ls` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/file_system.rb:30`) ← `Array#each` ← `Zeitwerk::Loader::FileSystem#ls` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/file_system.rb:30`) ← `Zeitwerk::Loader::EagerLoad#actual_eager_load_dir` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:162`) ← `Zeitwerk::Loader::EagerLoad#eager_load` (10) ← `Hash#each` ← `Zeitwerk::Loader::EagerLoad#eager_load` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:10`) ← `Thread::Mutex#synchronize` ← `Zeitwerk::Loader::EagerLoad#eager_load` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader/eager_load.rb:10`) ← `Zeitwerk::Loader.eager_load_all` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader.rb:453`) ← `Array#each` ← `Zeitwerk::Registry::Loaders#each` (`gem:zeitwerk-2.8.3:lib/zeitwerk/registry/loaders.rb:9`) ← `Zeitwerk::Loader.eager_load_all` (`gem:zeitwerk-2.8.3:lib/zeitwerk/loader.rb:453`) ← `block in <module:Finisher>` (`gem:railties-8.1.4:lib/rails/application/finisher.rb:76`) ← `BasicObject#instance_exec` ← `Rails::Initializable::Initializer#run` (`gem:railties-8.1.4:lib/rails/initializable.rb:23`) ← `Rails::Initializable#run_initializers` (100) ← `TSort.tsort_each` (`gem:tsort-0.2.0:lib/tsort.rb:226`) ← `TSort.each_strongly_connected_component` (345) ← `TSort.each_strongly_connected_component_from` (411) ← `TSort.each_strongly_connected_component` (345) ← `Array#each` ← `Rails::Initializable::Collection#each` (`gem:railties-8.1.4:lib/rails/initializable.rb:58`) ← `Method#call` ← `TSort.each_strongly_connected_component` (`gem:tsort-0.2.0:lib/tsort.rb:345`) ← `TSort.tsort_each` (226) ← `TSort#tsort_each` (205) ← `Rails::Initializable#run_initializers` (`gem:railties-8.1.4:lib/rails/initializable.rb:100`) ← `Rails::Application#initialize!` (`gem:railties-8.1.4:lib/rails/application.rb:436`) |
|  1.3% |  386 KiB | `Kernel#require_relative` ← `<top (required)>` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml.rb`) ← `Kernel#require_relative` ← `<top (required)>` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:loofah-2.25.3:lib/loofah.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:rails-html-sanitizer-1.7.2:lib/rails-html-sanitizer.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/helpers/sanitize_helper.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/helpers.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `Rails::Application::Configuration#load_defaults` (`gem:railties-8.1.4:lib/rails/application/configuration.rb:94`) ← `Rails::Application::Configuration#load_defaults` (94) ← `Rails::Application::Configuration#load_defaults` (94) ← `Rails::Application::Configuration#load_defaults` (94) ← `<class:Application>` (`config/application.rb:22`) ← `<module:App>` (21) ← `<top (required)>` ← `Kernel#require_relative`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  1.0% |  309 KiB | `Kernel#require_relative` ← `<top (required)>` (`gem:uri-1.1.3:lib/uri.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/core_ext/object/json.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/json/encoding.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/json.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/messages/metadata.rb`) ← `Kernel#require_relative` ← `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/messages/codec.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/message_encryptor.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/encrypted_file.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/encrypted_configuration.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:railties-8.1.4:lib/rails/application.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:railties-8.1.4:lib/rails.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`config/application.rb`) ← `Kernel#require_relative`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  1.0% |  301 KiB | `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `Module#const_get` ← `ActiveSupport::Autoload#eager_load!` (`gem:activesupport-8.1.4:lib/active_support/dependencies/autoload.rb:65`) ← `Array#each` ← `ActiveSupport::Autoload#eager_load!` (`gem:activesupport-8.1.4:lib/active_support/dependencies/autoload.rb:65`) ← `ActionView.eager_load!` (`gem:actionview-8.1.4:lib/action_view.rb:110`) ← `Array#each` ← `block in <module:Finisher>` (`gem:railties-8.1.4:lib/rails/application/finisher.rb:76`) ← `BasicObject#instance_exec` ← `Rails::Initializable::Initializer#run` (`gem:railties-8.1.4:lib/rails/initializable.rb:23`) ← `Rails::Initializable#run_initializers` (100) ← `TSort.tsort_each` (`gem:tsort-0.2.0:lib/tsort.rb:226`) ← `TSort.each_strongly_connected_component` (345) ← `TSort.each_strongly_connected_component_from` (411) ← `TSort.each_strongly_connected_component` (345) ← `Array#each` ← `Rails::Initializable::Collection#each` (`gem:railties-8.1.4:lib/rails/initializable.rb:58`) ← `Method#call` ← `TSort.each_strongly_connected_component` (`gem:tsort-0.2.0:lib/tsort.rb:345`) ← `TSort.tsort_each` (226) ← `TSort#tsort_each` (205) ← `Rails::Initializable#run_initializers` (`gem:railties-8.1.4:lib/rails/initializable.rb:100`) ← `Rails::Application#initialize!` (`gem:railties-8.1.4:lib/rails/application.rb:436`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|  0.9% |  271 KiB | `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`rubylib:3.4.11:tmpdir.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`rubylib:3.4.11:tempfile.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/encrypted_file.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/encrypted_configuration.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:railties-8.1.4:lib/rails/application.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:railties-8.1.4:lib/rails.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`config/application.rb`) ← `Kernel#require_relative`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  0.9% |  267 KiB | `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `Rails::Application::DefaultMiddlewareStack#build_stack` (`gem:railties-8.1.4:lib/rails/application/default_middleware_stack.rb:14`) ← `ActionDispatch::MiddlewareStack#initialize` (`gem:actionpack-8.1.4:lib/action_dispatch/middleware/stack.rb:76`) ← `Class#new` ← `Rails::Application::DefaultMiddlewareStack#build_stack` (`gem:railties-8.1.4:lib/rails/application/default_middleware_stack.rb:14`) ← `Rails::Application#default_middleware_stack` (`gem:railties-8.1.4:lib/rails/application.rb:624`) ← `Rails::Engine#app` (`gem:railties-8.1.4:lib/rails/engine.rb:515`) ← `Thread::Mutex#synchronize` ← `Rails::Engine#app` (`gem:railties-8.1.4:lib/rails/engine.rb:515`) ← `block in <module:Finisher>` (`gem:railties-8.1.4:lib/rails/application/finisher.rb:56`) ← `BasicObject#instance_exec` ← `Rails::Initializable::Initializer#run` (`gem:railties-8.1.4:lib/rails/initializable.rb:23`) ← `Rails::Initializable#run_initializers` (100) ← `TSort.tsort_each` (`gem:tsort-0.2.0:lib/tsort.rb:226`) ← `TSort.each_strongly_connected_component` (345) ← `TSort.each_strongly_connected_component_from` (411) ← `TSort.each_strongly_connected_component` (345) ← `Array#each` ← `Rails::Initializable::Collection#each` (`gem:railties-8.1.4:lib/rails/initializable.rb:58`) ← `Method#call` ← `TSort.each_strongly_connected_component` (`gem:tsort-0.2.0:lib/tsort.rb:345`) ← `TSort.tsort_each` (226) ← `TSort#tsort_each` (205) ← `Rails::Initializable#run_initializers` (`gem:railties-8.1.4:lib/rails/initializable.rb:100`) ← `Rails::Application#initialize!` (`gem:railties-8.1.4:lib/rails/application.rb:436`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  0.8% |  245 KiB | `Kernel#require_relative` ← `<top (required)>` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/css.rb`) ← `Kernel#require_relative` ← `<top (required)>` (`gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:loofah-2.25.3:lib/loofah.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:rails-html-sanitizer-1.7.2:lib/rails-html-sanitizer.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/helpers/sanitize_helper.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/helpers.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `Rails::Application::Configuration#load_defaults` (`gem:railties-8.1.4:lib/rails/application/configuration.rb:94`) ← `Rails::Application::Configuration#load_defaults` (94) ← `Rails::Application::Configuration#load_defaults` (94) ← `Rails::Application::Configuration#load_defaults` (94) ← `<class:Application>` (`config/application.rb:22`) ← `<module:App>` (21) ← `<top (required)>` ← `Kernel#require_relative`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  0.8% |  241 KiB | `Kernel#require_relative` ← `<top (required)>` (`rubylib:3.4.11:openssl.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/key_generator.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:railties-8.1.4:lib/rails/application.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:railties-8.1.4:lib/rails.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`config/application.rb`) ← `Kernel#require_relative`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  0.8% |  237 KiB | `Kernel#require_relative` ← `<top (required)>` (`gem:loofah-2.25.3:lib/loofah.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:rails-html-sanitizer-1.7.2:lib/rails-html-sanitizer.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/helpers/sanitize_helper.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/helpers.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `Rails::Application::Configuration#load_defaults` (`gem:railties-8.1.4:lib/rails/application/configuration.rb:94`) ← `Rails::Application::Configuration#load_defaults` (94) ← `Rails::Application::Configuration#load_defaults` (94) ← `Rails::Application::Configuration#load_defaults` (94) ← `<class:Application>` (`config/application.rb:22`) ← `<module:App>` (21) ← `<top (required)>` ← `Kernel#require_relative`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  0.8% |  231 KiB | `Kernel#require_relative` ← `<top (required)>` (`rubylib:3.4.11:psych/visitors.rb`) ← `Kernel#require_relative` ← `<top (required)>` (`rubylib:3.4.11:psych.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`rubylib:3.4.11:yaml.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:railties-8.1.4:lib/rails/application.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:railties-8.1.4:lib/rails.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`config/application.rb`) ← `Kernel#require_relative`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  0.7% |  216 KiB | `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/core_ext/time/calculations.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:activesupport-8.1.4:lib/active_support/file_update_checker.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `<top (required)>` (`gem:railties-8.1.4:lib/rails/application/configuration.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `Rails::Application#config` (`gem:railties-8.1.4:lib/rails/application.rb:449`) ← `Rails::Railtie.config` (`gem:railties-8.1.4:lib/rails/railtie.rb:145`) ← `<class:Application>` (`config/application.rb:22`) ← `<module:App>` (21) ← `<top (required)>` ← `Kernel#require_relative`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  0.7% |  214 KiB | `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:railties-8.1.4:lib/rails/application.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:railties-8.1.4:lib/rails.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`config/application.rb`) ← `Kernel#require_relative`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  0.7% |  205 KiB | `<module:Prism>` (`gem:prism-2.3.0-aarch64-linux-gnu:lib/prism/node.rb:15`) ← `<top (required)>` ← `Kernel#require_relative` ← `<top (required)>` (`gem:prism-2.3.0-aarch64-linux-gnu:lib/prism.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<module:RenderParser>` (`gem:actionview-8.1.4:lib/action_view/render_parser.rb:4`) ← `<module:ActionView>` (3) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/dependency_tracker.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `ActionView.render_tracker=` (`gem:actionview-8.1.4:lib/action_view.rb:97`) ← `<module:ActionView>` (32) ← `<top (required)>` ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionview-8.1.4:lib/action_view/railtie.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`gem:actionpack-8.1.4:lib/action_controller/railtie.rb`) ← `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `<top (required)>` (`config/application.rb`) ← `Kernel#require_relative`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  0.7% |  203 KiB | `Kernel.require` ← `#replace_require` (`rubylib:3.4.11:bundled_gems.rb:73`) ← `Kernel#require` (`gem:zeitwerk-2.8.3:lib/zeitwerk/core_ext/kernel.rb:23`) ← `Module#const_get` ← `ActiveSupport::Autoload#eager_load!` (`gem:activesupport-8.1.4:lib/active_support/dependencies/autoload.rb:65`) ← `Array#each` ← `ActiveSupport::Autoload#eager_load!` (`gem:activesupport-8.1.4:lib/active_support/dependencies/autoload.rb:65`) ← `ActionView::Helpers.eager_load!` (`gem:actionview-8.1.4:lib/action_view/helpers.rb:35`) ← `ActionView.eager_load!` (`gem:actionview-8.1.4:lib/action_view.rb:110`) ← `Array#each` ← `block in <module:Finisher>` (`gem:railties-8.1.4:lib/rails/application/finisher.rb:76`) ← `BasicObject#instance_exec` ← `Rails::Initializable::Initializer#run` (`gem:railties-8.1.4:lib/rails/initializable.rb:23`) ← `Rails::Initializable#run_initializers` (100) ← `TSort.tsort_each` (`gem:tsort-0.2.0:lib/tsort.rb:226`) ← `TSort.each_strongly_connected_component` (345) ← `TSort.each_strongly_connected_component_from` (411) ← `TSort.each_strongly_connected_component` (345) ← `Array#each` ← `Rails::Initializable::Collection#each` (`gem:railties-8.1.4:lib/rails/initializable.rb:58`) ← `Method#call` ← `TSort.each_strongly_connected_component` (`gem:tsort-0.2.0:lib/tsort.rb:345`) ← `TSort.tsort_each` (226) ← `TSort#tsort_each` (205) ← `Rails::Initializable#run_initializers` (`gem:railties-8.1.4:lib/rails/initializable.rb:100`) ← `Rails::Application#initialize!` (`gem:railties-8.1.4:lib/rails/application.rb:436`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
