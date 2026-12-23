# Trace

Recorded 23,560 events over 39m 11.97s.

| Category                 |      % |      Time |  Count |
| ------------------------ | -----: | --------: | -----: |
| Compilation              | 475.1% |     3h 6m | 17,618 |
| Other                    | 104.8% | 41m 3.78s |    814 |
| I/O                      |  19.5% | 7m 37.87s |  3,722 |
| Garbage collection pause |   1.4% |    33.49s |     79 |
| Script                   |   1.1% |    26.04s |  1,324 |
| Parsing                  |  <0.1% |   398.5ms |      3 |

Threads run concurrently, so percentages can sum to more than 100%.

## Threads

Threads with the most time in spans.

|     % |       Time | Count | Thread                                                                 |
| ----: | ---------: | ----: | ---------------------------------------------------------------------- |
| 99.9% | 39m 10.10s |   308 | `Main Thread`                                                          |
| 98.0% | 38m 25.72s | 1,605 | `skyframe-evaluator-execution-2`                                       |
| 96.9% |  38m 0.04s | 2,184 | `skyframe-evaluator-execution-3`                                       |
| 96.8% | 37m 57.19s | 2,072 | `skyframe-evaluator-execution-1`                                       |
| 95.6% | 37m 27.91s | 1,827 | `skyframe-evaluator-execution-0`                                       |
| 95.5% | 37m 26.72s | 1,586 | `skyframe-evaluator-execution-4`                                       |
|  3.6% |  1m 25.58s | 1,136 | `tree-deleter`                                                         |
|  1.4% |     33.49s |    79 | `Garbage Collector`                                                    |
|  0.5% |     12.76s |    50 | `skyframe-evaluator-6`                                                 |
|  0.5% |     11.30s |    37 | `skyframe-evaluator-memoizing-10`                                      |
|  0.4% |      9.23s |     8 | `starlark-repository-rules_kotlin-0 (Virtual)`                         |
|  0.4% |      8.99s |    20 | `skyframe-evaluator-memoizing-25`                                      |
|  0.3% |      7.99s |     3 | `downloads[repository @@rules_kotlin+]-0 (Virtual)`                    |
|  0.3% |      7.77s |     6 | `starlark-repository-com_google_protobuf_previous_release-0 (Virtual)` |
|  0.3% |      7.21s | 9,983 | `collect-local-resources`                                              |
|  0.3% |      6.83s |     9 | `starlark-repository-com_google_protobuf_v-0 (Virtual)`                |
|  0.3% |      6.17s |    42 | `skyframe-evaluator-9`                                                 |
|  0.2% |      5.80s |    29 | `skyframe-evaluator-memoizing-30`                                      |
|  0.2% |      4.78s |    12 | `skyframe-evaluator-memoizing-4`                                       |
|  0.2% |      4.75s |    29 | `skyframe-evaluator-memoizing-5`                                       |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

Thread spans with the most time, excluding child spans.

|      % |       Time | Count |      Mean |        Max | Span                                      |
| -----: | ---------: | ----: | --------: | ---------: | ----------------------------------------- |
| 469.7% |      3h 4m |   707 |    15.63s |  4m 25.06s | `subprocess.run`                          |
|  99.4% | 38m 58.06s |    12 | 3m 14.84s | 38m 35.74s | `Parallel Evaluator evaluation`           |
|   2.6% |   1m 1.28s |   255 |   240.3ms |      2.63s | `sandbox.filterInputsAndDirsToCreate`     |
|   2.1% |     49.95s |   823 |    60.7ms |      5.27s | `trashPath.deleteTree`                    |
|   1.6% |     37.28s |   721 |    51.7ms |    486.8ms | `Resources acquired`                      |
|   1.4% |     33.49s |    79 |   423.9ms |      2.96s | `minor GC`                                |
|   1.4% |     31.95s | 1,127 |    28.4ms |    781.7ms | `Action.execute`                          |
|   1.1% |     24.82s |   216 |   114.9ms |    901.5ms | `16x various events`                      |
|   1.0% |     23.61s |    26 |   908.1ms |      7.66s | `download_and_extract`                    |
|   0.6% |     15.29s |   123 |   124.3ms |    733.9ms | `35x various events`                      |
|   0.5% |     11.19s |    35 |   319.6ms |    752.7ms | `15x various events`                      |
|   0.5% |     10.83s |   287 |    37.7ms |    500.9ms | `sandbox.createFileSystem`                |
|   0.4% |      9.46s |    98 |    96.5ms |    319.6ms | `2x various events`                       |
|   0.4% |      9.41s |    43 |   218.9ms |    686.4ms | `12x various events`                      |
|   0.4% |      9.23s |     2 |     4.62s |      9.23s | `@@rules_kotlin+`                         |
|   0.4% |      8.45s |     3 |     2.82s |      8.22s | `@@com_google_protobuf_previous_release+` |
|   0.3% |      8.13s |   180 |    45.2ms |    985.3ms | `sandbox.createInputs`                    |
|   0.3% |      7.99s |     3 |     2.66s |      7.63s | `fetching: repository @@rules_kotlin+`    |
|   0.3% |      7.40s |    11 |   672.7ms |      6.95s | `@@com_google_protobuf_v25+`              |
|   0.3% |      7.21s | 9,983 |     0.7ms |    715.3ms | `Worker metrics collection`               |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|      % |    Time | Count |    Mean |       Max | Span                                                          |
| -----: | ------: | ----: | ------: | --------: | ------------------------------------------------------------- |
| 469.7% |   3h 4m |   707 |  15.63s | 4m 25.06s | `subprocess.run`                                              |
|   1.6% |  37.28s |   721 |  51.7ms |   486.8ms | `Resources acquired`                                          |
|   1.4% |  31.95s | 1,127 |  28.4ms |   781.7ms | `Action.execute`                                              |
|   0.3% |   7.21s | 9,983 |   0.7ms |   715.3ms | `Worker metrics collection`                                   |
|   0.3% |   6.14s |     1 |   6.14s |     6.14s | `Launch Blaze`                                                |
|   0.2% |   3.78s |   569 |   6.6ms |     1.49s | `actuallyCompleteAction`                                      |
|   0.1% |   2.96s |   564 |   5.3ms |   786.7ms | `checkOutputs`                                                |
|   0.1% |   2.33s |   564 |   4.1ms |   536.8ms | `postprocessing.run`                                          |
|  <0.1% |   1.16s |   107 |  10.9ms |   744.3ms | `discoverInputs`                                              |
|  <0.1% | 564.7ms |     1 | 564.7ms |   564.7ms | `Compiling src/google/protobuf/compiler/java/field_common.cc` |
|  <0.1% | 418.5ms |     1 | 418.5ms |   418.5ms | `compute repo spec: apple_support@2.5.2`                      |
|  <0.1% | 415.0ms |     1 | 415.0ms |   415.0ms | `compute repo spec: rules_cc@0.2.18`                          |
|  <0.1% | 414.4ms |     1 | 414.4ms |   414.4ms | `compute repo spec: rules_proto@7.1.0`                        |
|  <0.1% | 414.3ms |     1 | 414.3ms |   414.3ms | `compute repo spec: abseil-cpp@20250814.1`                    |
|  <0.1% | 374.8ms |     1 | 374.8ms |   374.8ms | `compute repo spec: rules_java@9.3.0`                         |
|  <0.1% | 367.9ms |     1 | 367.9ms |   367.9ms | `compute repo spec: jsoncpp@1.9.6.bcr.2`                      |
|  <0.1% | 367.7ms |     1 | 367.7ms |   367.7ms | `Compiling src/google/protobuf/compiler/plugin.cc`            |
|  <0.1% | 365.9ms |     1 | 365.9ms |   365.9ms | `compute repo spec: rules_jvm_external@6.9`                   |
|  <0.1% | 362.5ms |     1 | 362.5ms |   362.5ms | `compute repo spec: rules_kotlin@2.3.20`                      |
|  <0.1% | 342.7ms |     1 | 342.7ms |   342.7ms | `compute repo spec: rules_pkg@1.0.1`                          |

##### Other

|     % |       Time | Count |      Mean |        Max | Span                            |
| ----: | ---------: | ----: | --------: | ---------: | ------------------------------- |
| 99.4% | 38m 58.06s |    12 | 3m 14.84s | 38m 35.74s | `Parallel Evaluator evaluation` |
|  1.1% |     24.82s |   216 |   114.9ms |    901.5ms | `16x various events`            |
|  0.6% |     15.29s |   123 |   124.3ms |    733.9ms | `35x various events`            |
|  0.5% |     11.19s |    35 |   319.6ms |    752.7ms | `15x various events`            |
|  0.4% |      9.46s |    98 |    96.5ms |    319.6ms | `2x various events`             |
|  0.4% |      9.41s |    43 |   218.9ms |    686.4ms | `12x various events`            |
|  0.3% |      6.23s |    78 |    79.9ms |    303.9ms | `3x various events`             |
|  0.3% |      6.13s |    27 |   227.0ms |    419.3ms | `4x various events`             |
|  0.2% |      5.34s |    19 |   281.1ms |    627.9ms | `9x various events`             |
|  0.1% |      3.09s |    21 |   147.4ms |    471.7ms | `7x various events`             |
|  0.1% |      2.53s |     8 |   316.2ms |    538.8ms | `13x various events`            |
|  0.1% |      2.51s |    14 |   179.0ms |    556.6ms | `5x various events`             |
|  0.1% |      2.29s |     6 |   382.1ms |    798.9ms | `11x various events`            |
|  0.1% |      2.27s |     6 |   378.7ms |    792.6ms | `10x various events`            |
|  0.1% |      2.07s |    10 |   207.0ms |    456.6ms | `8x various events`             |
|  0.1% |      2.05s |     4 |   513.4ms |    753.8ms | `34x various events`            |
|  0.1% |      1.94s |     8 |   242.0ms |    426.0ms | `36x various events`            |
|  0.1% |      1.87s |     1 |     1.87s |      1.87s | `330x various events`           |
|  0.1% |      1.76s |    10 |   176.3ms |    472.8ms | `6x various events`             |
|  0.1% |      1.30s |     4 |   324.1ms |    588.2ms | `32x various events`            |

##### I/O

|    % |     Time | Count |    Mean |     Max | Span                                                             |
| ---: | -------: | ----: | ------: | ------: | ---------------------------------------------------------------- |
| 2.6% | 1m 1.28s |   255 | 240.3ms |   2.63s | `sandbox.filterInputsAndDirsToCreate`                            |
| 2.1% |   49.95s |   823 |  60.7ms |   5.27s | `trashPath.deleteTree`                                           |
| 1.0% |   23.61s |    26 | 908.1ms |   7.66s | `download_and_extract`                                           |
| 0.5% |   10.83s |   287 |  37.7ms | 500.9ms | `sandbox.createFileSystem`                                       |
| 0.4% |    9.23s |     2 |   4.62s |   9.23s | `@@rules_kotlin+`                                                |
| 0.4% |    8.45s |     3 |   2.82s |   8.22s | `@@com_google_protobuf_previous_release+`                        |
| 0.3% |    8.13s |   180 |  45.2ms | 985.3ms | `sandbox.createInputs`                                           |
| 0.3% |    7.99s |     3 |   2.66s |   7.63s | `fetching: repository @@rules_kotlin+`                           |
| 0.3% |    7.40s |    11 | 672.7ms |   6.95s | `@@com_google_protobuf_v25+`                                     |
| 0.3% |    6.94s |    18 | 385.3ms |   1.99s | `download`                                                       |
| 0.3% |    6.76s |    94 |  72.0ms | 357.9ms | `2x trashPath.deleteTree`                                        |
| 0.2% |    5.38s |   174 |  30.9ms |   1.17s | `sandbox.createDirectories`                                      |
| 0.2% |    4.43s |    43 | 102.9ms | 233.9ms | `3x trashPath.deleteTree`                                        |
| 0.2% |    4.22s |    44 |  95.9ms | 323.4ms | `4x trashPath.deleteTree`                                        |
| 0.2% |    3.91s |     2 |   1.95s |   3.91s | `@@rules_buf++buf+rules_buf_toolchains`                          |
| 0.2% |    3.90s |     4 | 974.5ms |   1.99s | `fetching: repository @@rules_buf++buf+rules_buf_toolchains`     |
| 0.2% |    3.85s |     1 |   3.85s |   3.85s | `fetching: repository @@com_google_protobuf_previous_release+`   |
| 0.2% |    3.70s |     1 |   3.70s |   3.70s | `extracting: repository @@com_google_protobuf_previous_release+` |
| 0.2% |    3.70s |     1 |   3.70s |   3.70s | `Extracting Bazel binary`                                        |
| 0.1% |    3.39s |     1 |   3.39s |   3.39s | `fetching: repository @@com_google_protobuf_v25+`                |

#### Parents

Parent spans with the largest contribution to each span's self time.

##### `subprocess.run`

|      % |  Time | Count |   Mean |       Max | Parent               |
| -----: | ----: | ----: | -----: | --------: | -------------------- |
| 100.0% | 3h 4m |   707 | 15.63s | 4m 25.06s | `Resources acquired` |

##### `Parallel Evaluator evaluation`

|      % |       Time | Count |      Mean |        Max | Parent                   |
| -----: | ---------: | ----: | --------: | ---------: | ------------------------ |
| 100.0% | 38m 58.06s |    12 | 3m 14.84s | 38m 35.74s | `ParallelEvaluator.eval` |

##### `sandbox.filterInputsAndDirsToCreate`

|      % |     Time | Count |    Mean |   Max | Parent                     |
| -----: | -------: | ----: | ------: | ----: | -------------------------- |
| 100.0% | 1m 1.28s |   254 | 241.2ms | 2.63s | `sandbox.createFileSystem` |
|  <0.1% |    1.1ms |     1 |   1.1ms | 1.1ms | `Resources acquired`       |

##### `Resources acquired`

|      % |   Time | Count |   Mean |     Max | Parent           |
| -----: | -----: | ----: | -----: | ------: | ---------------- |
| 100.0% | 37.28s |   721 | 51.7ms | 486.8ms | `Action.execute` |

##### `Action.execute`

|    % |    Time | Count |    Mean |     Max | Parent                                                          |
| ---: | ------: | ----: | ------: | ------: | --------------------------------------------------------------- |
| 2.4% | 781.7ms |     1 | 781.7ms | 781.7ms | `Compiling src/google/protobuf/compiler/plugin.cc`              |
| 2.3% | 748.8ms |     1 | 748.8ms | 748.8ms | `Compiling src/google/protobuf/generated_message_reflection.cc` |
| 2.0% | 629.1ms |     1 | 629.1ms | 629.1ms | `Compiling src/google/protobuf/compiler/java/name_resolver.cc`  |
| 1.9% | 597.0ms |     1 | 597.0ms | 597.0ms | `Compiling src/google/protobuf/feature_resolver.cc [for tool]`  |
| 1.7% | 543.4ms |     1 | 543.4ms | 543.4ms | `Compiling src/google/protobuf/compiler/csharp/csharp_enum.cc`  |

##### `download_and_extract`

|      % |   Time | Count |    Mean |   Max | Parent               |
| -----: | -----: | ----: | ------: | ----: | -------------------- |
| 100.0% | 23.61s |    26 | 908.1ms | 7.66s | `_http_archive_impl` |

##### `sandbox.createFileSystem`

|      % |   Time | Count |   Mean |     Max | Parent               |
| -----: | -----: | ----: | -----: | ------: | -------------------- |
| 100.0% | 10.83s |   287 | 37.7ms | 500.9ms | `Resources acquired` |

##### `2x various events`

|     % |    Time | Count |    Mean |     Max | Parent                     |
| ----: | ------: | ----: | ------: | ------: | -------------------------- |
| 83.2% |   7.87s |    82 |  96.0ms | 319.6ms | `sandbox.createFileSystem` |
|  3.0% | 281.1ms |     6 |  46.9ms | 119.7ms | `Action.execute`           |
|  2.2% | 212.7ms |     1 | 212.7ms | 212.7ms | `actuallyCompleteAction`   |
|  0.6% |  56.1ms |     1 |  56.1ms |  56.1ms | `buildTargets`             |
| <0.1% |   0.1ms |     1 |   0.1ms |   0.1ms | `Resources acquired`       |

##### `sandbox.createInputs`

|      % |  Time | Count |   Mean |     Max | Parent                     |
| -----: | ----: | ----: | -----: | ------: | -------------------------- |
| 100.0% | 8.13s |   180 | 45.2ms | 985.3ms | `sandbox.createFileSystem` |

##### `download`

|     % |    Time | Count |    Mean |     Max | Parent                        |
| ----: | ------: | ----: | ------: | ------: | ----------------------------- |
| 56.2% |   3.90s |     4 | 975.4ms |   1.99s | `_buf_download_releases_impl` |
| 33.0% |   2.29s |    13 | 176.3ms | 536.5ms | `_download_patch`             |
| 10.7% | 742.6ms |     1 | 742.6ms | 742.6ms | `fetch_sdks_by_version`       |

##### `3x various events`

|     % |    Time | Count |    Mean |     Max | Parent                                                            |
| ----: | ------: | ----: | ------: | ------: | ----------------------------------------------------------------- |
| 76.8% |   4.79s |    63 |  76.0ms | 294.0ms | `Resources acquired`                                              |
|  8.1% | 507.1ms |     7 |  72.4ms | 159.5ms | `Action.execute`                                                  |
|  1.9% | 120.2ms |     1 | 120.2ms | 120.2ms | `Compiling src/google/protobuf/compiler/plugin.cc`                |
|  1.8% | 114.3ms |     1 | 114.3ms | 114.3ms | `Compiling src/google/protobuf/extension_set_heavy.cc [for tool]` |
|  1.6% | 101.4ms |     1 | 101.4ms | 101.4ms | `Compiling src/google/protobuf/compiler/java/field_common.cc`     |

##### `4x various events`

|    % |    Time | Count |    Mean |     Max | Parent                                                |
| ---: | ------: | ----: | ------: | ------: | ----------------------------------------------------- |
| 5.8% | 355.6ms |     1 | 355.6ms | 355.6ms | `Action.execute`                                      |
| 2.7% | 163.1ms |     1 | 163.1ms | 163.1ms | `Compiling src/google/protobuf/compiler/plugin.pb.cc` |

##### `sandbox.createDirectories`

|      % |  Time | Count |   Mean |   Max | Parent                     |
| -----: | ----: | ----: | -----: | ----: | -------------------------- |
| 100.0% | 5.38s |   173 | 31.1ms | 1.17s | `sandbox.createFileSystem` |
|  <0.1% | 0.3ms |     1 |  0.3ms | 0.3ms | `Resources acquired`       |

##### `actuallyCompleteAction`

|     % |    Time | Count |    Mean |     Max | Parent                                                               |
| ----: | ------: | ----: | ------: | ------: | -------------------------------------------------------------------- |
| 39.4% |   1.49s |     1 |   1.49s |   1.49s | `RunfilesTree src/google/protobuf/compiler/protoc_minimal.runfiles`  |
| 18.8% | 709.5ms |     1 | 709.5ms | 709.5ms | `Compiling src/google/protobuf/reflection_ops.cc`                    |
| 14.3% | 539.7ms |     1 | 539.7ms | 539.7ms | `Compiling src/google/protobuf/wire_format.cc`                       |
|  7.5% | 282.1ms |     1 | 282.1ms | 282.1ms | `Compiling src/google/protobuf/text_format.cc`                       |
|  6.7% | 254.3ms |     1 | 254.3ms | 254.3ms | `Compiling src/google/protobuf/compiler/objectivec/import_writer.cc` |

##### `extracting: repository @@com_google_protobuf_previous_release+`

|      % |  Time | Count |  Mean |   Max | Parent                 |
| -----: | ----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 3.70s |     1 | 3.70s | 3.70s | `download_and_extract` |

##### `Extracting Bazel binary`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 3.70s |     1 | 3.70s | 3.70s | `Launch Blaze` |

##### `7x various events`

|    % |    Time | Count |   Mean |    Max | Parent           |
| ---: | ------: | ----: | -----: | -----: | ---------------- |
| 4.7% | 144.2ms |     2 | 72.1ms | 72.9ms | `Action.execute` |

##### `checkOutputs`

|      % |  Time | Count |  Mean |     Max | Parent                   |
| -----: | ----: | ----: | ----: | ------: | ------------------------ |
| 100.0% | 2.96s |   564 | 5.3ms | 786.7ms | `actuallyCompleteAction` |

##### `5x various events`

|     % |    Time | Count |    Mean |     Max | Parent                                                         |
| ----: | ------: | ----: | ------: | ------: | -------------------------------------------------------------- |
| 14.8% | 371.8ms |     3 | 123.9ms | 157.6ms | `Resources acquired`                                           |
|  7.2% | 180.2ms |     1 | 180.2ms | 180.2ms | `Compiling src/google/protobuf/unknown_field_set.cc`           |
|  5.6% | 139.1ms |     1 | 139.1ms | 139.1ms | `Linking upb_generator/libplugin_upb_proto_minitable_stage1.a` |
|  4.8% | 120.9ms |     1 | 120.9ms | 120.9ms | `Action.execute`                                               |

##### `8x various events`

|    % |    Time | Count |    Mean |     Max | Parent                                                                |
| ---: | ------: | ----: | ------: | ------: | --------------------------------------------------------------------- |
| 9.6% | 198.7ms |     1 | 198.7ms | 198.7ms | `Linking src/google/protobuf/compiler/python/libpython.a`             |
| 6.9% | 142.4ms |     1 | 142.4ms | 142.4ms | `Linking src/google/protobuf/compiler/objectivec/libnames_internal.a` |
| 6.2% | 128.3ms |     1 | 128.3ms | 128.3ms | `Linking upb_generator/libplugin_stage1.a`                            |
| 5.2% | 108.1ms |     1 | 108.1ms | 108.1ms | `Linking src/google/protobuf/compiler/objectivec/libline_consumer.a`  |
| 2.4% |  48.8ms |     1 |  48.8ms |  48.8ms | `Linking src/google/protobuf/libprotobuf.a [for tool]`                |

##### `6x various events`

|     % |    Time | Count |    Mean |     Max | Parent                                                                     |
| ----: | ------: | ----: | ------: | ------: | -------------------------------------------------------------------------- |
| 26.8% | 472.8ms |     1 | 472.8ms | 472.8ms | `Compiling src/google/protobuf/reflection_mode.cc`                         |
|  6.0% | 106.2ms |     1 | 106.2ms | 106.2ms | `Compiling src/google/protobuf/compiler/java/context.cc`                   |
|  5.9% | 104.4ms |     1 | 104.4ms | 104.4ms | `Compiling upb/reflection/message.c`                                       |
|  5.9% | 104.4ms |     1 | 104.4ms | 104.4ms | `Compiling src/google/protobuf/symbol_checker.cc`                          |
|  3.6% |  63.6ms |     1 |  63.6ms |  63.6ms | `Linking src/google/protobuf/compiler/libcode_generator_lite.a [for tool]` |

### Total time

Thread spans with the most time, including child spans.

|      % |       Time | Count |       Mean |        Max | Span                                                                        |
| -----: | ---------: | ----: | ---------: | ---------: | --------------------------------------------------------------------------- |
| 477.0% |      3h 6m | 1,127 |      9.95s |  4m 26.23s | `Action.execute`                                                            |
| 475.5% |      3h 6m |   721 |     15.51s |  4m 26.09s | `Resources acquired`                                                        |
| 469.7% |      3h 4m |   707 |     15.63s |  4m 25.06s | `subprocess.run`                                                            |
|  99.4% | 38m 58.10s |    19 |   2m 3.06s | 38m 35.74s | `ParallelEvaluator.eval`                                                    |
|  99.4% | 38m 58.06s |    12 |  3m 14.84s | 38m 35.74s | `Parallel Evaluator evaluation`                                             |
|  98.6% | 38m 40.15s |     1 | 38m 40.15s | 38m 40.15s | `buildTargets`                                                              |
|  98.5% | 38m 37.29s |     1 | 38m 37.29s | 38m 37.29s | `runAnalysisAndExecutionPhase`                                              |
|  98.5% | 38m 35.75s |     1 | 38m 35.75s | 38m 35.75s | `skyframeExecutor.evaluateBuildDriverKeys`                                  |
|  11.3% |  4m 26.53s |     1 |  4m 26.53s |  4m 26.53s | `Compiling src/google/protobuf/text_format.cc`                              |
|   8.1% |   3m 9.70s |     1 |   3m 9.70s |   3m 9.70s | `Compiling src/google/protobuf/compiler/cpp/file.cc`                        |
|   7.4% |  2m 54.87s |     1 |  2m 54.87s |  2m 54.87s | `Compiling src/google/protobuf/descriptor.cc [for tool]`                    |
|   7.2% |  2m 48.59s |     1 |  2m 48.59s |  2m 48.59s | `Compiling src/google/protobuf/generated_message_reflection.cc [for tool]`  |
|   6.4% |  2m 30.57s |     1 |  2m 30.57s |  2m 30.57s | `Compiling src/google/protobuf/compiler/cpp/field_generators/enum_field.cc` |
|   6.0% |  2m 21.78s |     1 |  2m 21.78s |  2m 21.78s | `Compiling src/google/protobuf/compiler/cpp/parse_function_generator.cc`    |
|   5.9% |  2m 17.68s |     1 |  2m 17.68s |  2m 17.68s | `Compiling upb_generator/minitable/generator.cc [for tool]`                 |
|   5.8% |  2m 16.11s |     1 |  2m 16.11s |  2m 16.11s | `Compiling src/google/protobuf/feature_resolver.cc [for tool]`              |
|   5.7% |  2m 14.16s |     1 |  2m 14.16s |  2m 14.16s | `Compiling src/google/protobuf/json_enumvalue_options.pb.cc [for tool]`     |
|   5.5% |   2m 9.73s |     1 |   2m 9.73s |   2m 9.73s | `Compiling src/google/protobuf/compiler/cpp/field_generators/cord_field.cc` |
|   5.3% |   2m 4.51s |     1 |   2m 4.51s |   2m 4.51s | `Compiling src/google/protobuf/compiler/cpp/message.cc`                     |
|   5.2% |   2m 1.96s |     1 |   2m 1.96s |   2m 1.96s | `Compiling src/google/protobuf/compiler/java/name_resolver.cc`              |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|      % |       Time | Count |       Mean |        Max | Span                                                                        |
| -----: | ---------: | ----: | ---------: | ---------: | --------------------------------------------------------------------------- |
| 477.0% |      3h 6m | 1,127 |      9.95s |  4m 26.23s | `Action.execute`                                                            |
| 475.5% |      3h 6m |   721 |     15.51s |  4m 26.09s | `Resources acquired`                                                        |
| 469.7% |      3h 4m |   707 |     15.63s |  4m 25.06s | `subprocess.run`                                                            |
|  98.6% | 38m 40.15s |     1 | 38m 40.15s | 38m 40.15s | `buildTargets`                                                              |
|  98.5% | 38m 37.29s |     1 | 38m 37.29s | 38m 37.29s | `runAnalysisAndExecutionPhase`                                              |
|  98.5% | 38m 35.75s |     1 | 38m 35.75s | 38m 35.75s | `skyframeExecutor.evaluateBuildDriverKeys`                                  |
|  11.3% |  4m 26.53s |     1 |  4m 26.53s |  4m 26.53s | `Compiling src/google/protobuf/text_format.cc`                              |
|   8.1% |   3m 9.70s |     1 |   3m 9.70s |   3m 9.70s | `Compiling src/google/protobuf/compiler/cpp/file.cc`                        |
|   7.4% |  2m 54.87s |     1 |  2m 54.87s |  2m 54.87s | `Compiling src/google/protobuf/descriptor.cc [for tool]`                    |
|   7.2% |  2m 48.59s |     1 |  2m 48.59s |  2m 48.59s | `Compiling src/google/protobuf/generated_message_reflection.cc [for tool]`  |
|   6.4% |  2m 30.57s |     1 |  2m 30.57s |  2m 30.57s | `Compiling src/google/protobuf/compiler/cpp/field_generators/enum_field.cc` |
|   6.0% |  2m 21.78s |     1 |  2m 21.78s |  2m 21.78s | `Compiling src/google/protobuf/compiler/cpp/parse_function_generator.cc`    |
|   5.9% |  2m 17.68s |     1 |  2m 17.68s |  2m 17.68s | `Compiling upb_generator/minitable/generator.cc [for tool]`                 |
|   5.8% |  2m 16.11s |     1 |  2m 16.11s |  2m 16.11s | `Compiling src/google/protobuf/feature_resolver.cc [for tool]`              |
|   5.7% |  2m 14.16s |     1 |  2m 14.16s |  2m 14.16s | `Compiling src/google/protobuf/json_enumvalue_options.pb.cc [for tool]`     |
|   5.5% |   2m 9.73s |     1 |   2m 9.73s |   2m 9.73s | `Compiling src/google/protobuf/compiler/cpp/field_generators/cord_field.cc` |
|   5.3% |   2m 4.51s |     1 |   2m 4.51s |   2m 4.51s | `Compiling src/google/protobuf/compiler/cpp/message.cc`                     |
|   5.2% |   2m 1.96s |     1 |   2m 1.96s |   2m 1.96s | `Compiling src/google/protobuf/compiler/java/name_resolver.cc`              |
|   5.2% |   2m 1.48s |     1 |   2m 1.48s |   2m 1.48s | `Compiling upb_generator/minitable/main.cc [for tool]`                      |
|   4.9% |  1m 56.15s |     1 |  1m 56.15s |  1m 56.15s | `Compiling src/google/protobuf/generated_message_tctable_gen.cc`            |

##### Other

|     % |       Time | Count |      Mean |        Max | Span                            |
| ----: | ---------: | ----: | --------: | ---------: | ------------------------------- |
| 99.4% | 38m 58.10s |    19 |  2m 3.06s | 38m 35.74s | `ParallelEvaluator.eval`        |
| 99.4% | 38m 58.06s |    12 | 3m 14.84s | 38m 35.74s | `Parallel Evaluator evaluation` |
|  1.1% |     24.82s |   216 |   114.9ms |    901.5ms | `16x various events`            |
|  0.6% |     15.29s |   123 |   124.3ms |    733.9ms | `35x various events`            |
|  0.5% |     11.19s |    35 |   319.6ms |    752.7ms | `15x various events`            |
|  0.4% |      9.46s |    98 |    96.5ms |    319.6ms | `2x various events`             |
|  0.4% |      9.41s |    43 |   218.9ms |    686.4ms | `12x various events`            |
|  0.3% |      6.23s |    78 |    79.9ms |    303.9ms | `3x various events`             |
|  0.3% |      6.13s |    27 |   227.0ms |    419.3ms | `4x various events`             |
|  0.2% |      5.34s |    19 |   281.1ms |    627.9ms | `9x various events`             |
|  0.1% |      3.09s |    21 |   147.4ms |    471.7ms | `7x various events`             |
|  0.1% |      2.64s |     4 |   660.0ms |    901.1ms | `32x various events`            |
|  0.1% |      2.53s |     8 |   316.2ms |    538.8ms | `13x various events`            |
|  0.1% |      2.51s |    14 |   179.0ms |    556.6ms | `5x various events`             |
|  0.1% |      2.32s |     8 |   290.4ms |    813.8ms | `36x various events`            |
|  0.1% |      2.29s |     6 |   382.1ms |    798.9ms | `11x various events`            |
|  0.1% |      2.27s |     6 |   378.7ms |    792.6ms | `10x various events`            |
|  0.1% |      2.07s |    10 |   207.0ms |    456.6ms | `8x various events`             |
|  0.1% |      2.05s |     4 |   513.4ms |    753.8ms | `34x various events`            |
|  0.1% |      1.87s |     1 |     1.87s |      1.87s | `330x various events`           |

##### I/O

|    % |      Time | Count |    Mean |     Max | Span                                                             |
| ---: | --------: | ----: | ------: | ------: | ---------------------------------------------------------------- |
| 4.0% | 1m 33.71s |   287 | 326.5ms |   3.27s | `sandbox.createFileSystem`                                       |
| 2.6% |  1m 1.28s |   255 | 240.3ms |   2.63s | `sandbox.filterInputsAndDirsToCreate`                            |
| 2.1% |    49.95s |   823 |  60.7ms |   5.27s | `trashPath.deleteTree`                                           |
| 1.7% |    40.85s |    26 |   1.57s |   8.84s | `download_and_extract`                                           |
| 0.4% |     9.23s |     2 |   4.62s |   9.23s | `@@rules_kotlin+`                                                |
| 0.4% |     8.45s |     3 |   2.82s |   8.22s | `@@com_google_protobuf_previous_release+`                        |
| 0.3% |     8.13s |   180 |  45.2ms | 985.3ms | `sandbox.createInputs`                                           |
| 0.3% |     7.99s |     3 |   2.66s |   7.63s | `fetching: repository @@rules_kotlin+`                           |
| 0.3% |     7.40s |    11 | 672.7ms |   6.95s | `@@com_google_protobuf_v25+`                                     |
| 0.3% |     6.94s |    18 | 385.3ms |   1.99s | `download`                                                       |
| 0.3% |     6.76s |    94 |  72.0ms | 357.9ms | `2x trashPath.deleteTree`                                        |
| 0.2% |     5.38s |   174 |  30.9ms |   1.17s | `sandbox.createDirectories`                                      |
| 0.2% |     4.43s |    43 | 102.9ms | 233.9ms | `3x trashPath.deleteTree`                                        |
| 0.2% |     4.22s |    44 |  95.9ms | 323.4ms | `4x trashPath.deleteTree`                                        |
| 0.2% |     3.91s |     2 |   1.95s |   3.91s | `@@rules_buf++buf+rules_buf_toolchains`                          |
| 0.2% |     3.90s |     4 | 974.5ms |   1.99s | `fetching: repository @@rules_buf++buf+rules_buf_toolchains`     |
| 0.2% |     3.85s |     1 |   3.85s |   3.85s | `fetching: repository @@com_google_protobuf_previous_release+`   |
| 0.2% |     3.70s |     1 |   3.70s |   3.70s | `extracting: repository @@com_google_protobuf_previous_release+` |
| 0.2% |     3.70s |     1 |   3.70s |   3.70s | `Extracting Bazel binary`                                        |
| 0.1% |     3.39s |     1 |   3.39s |   3.39s | `fetching: repository @@com_google_protobuf_v25+`                |

#### Attribute values

Attribute values with the largest contribution to each span's total time.

##### `Compiling src/google/protobuf/text_format.cc`

|      % |      Time | Count |      Mean |       Max | Attribute  | Value        |
| -----: | --------: | ----: | --------: | --------: | ---------- | ------------ |
| 100.0% | 4m 26.53s |     1 | 4m 26.53s | 4m 26.53s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/cpp/file.cc`

|      % |     Time | Count |     Mean |      Max | Attribute  | Value        |
| -----: | -------: | ----: | -------: | -------: | ---------- | ------------ |
| 100.0% | 3m 9.70s |     1 | 3m 9.70s | 3m 9.70s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/descriptor.cc [for tool]`

|      % |      Time | Count |      Mean |       Max | Attribute  | Value        |
| -----: | --------: | ----: | --------: | --------: | ---------- | ------------ |
| 100.0% | 2m 54.87s |     1 | 2m 54.87s | 2m 54.87s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/generated_message_reflection.cc [for tool]`

|      % |      Time | Count |      Mean |       Max | Attribute  | Value        |
| -----: | --------: | ----: | --------: | --------: | ---------- | ------------ |
| 100.0% | 2m 48.59s |     1 | 2m 48.59s | 2m 48.59s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/cpp/field_generators/enum_field.cc`

|      % |      Time | Count |      Mean |       Max | Attribute  | Value        |
| -----: | --------: | ----: | --------: | --------: | ---------- | ------------ |
| 100.0% | 2m 30.57s |     1 | 2m 30.57s | 2m 30.57s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/cpp/parse_function_generator.cc`

|      % |      Time | Count |      Mean |       Max | Attribute  | Value        |
| -----: | --------: | ----: | --------: | --------: | ---------- | ------------ |
| 100.0% | 2m 21.78s |     1 | 2m 21.78s | 2m 21.78s | `mnemonic` | `CppCompile` |

##### `Compiling upb_generator/minitable/generator.cc [for tool]`

|      % |      Time | Count |      Mean |       Max | Attribute  | Value        |
| -----: | --------: | ----: | --------: | --------: | ---------- | ------------ |
| 100.0% | 2m 17.68s |     1 | 2m 17.68s | 2m 17.68s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/feature_resolver.cc [for tool]`

|      % |      Time | Count |      Mean |       Max | Attribute  | Value        |
| -----: | --------: | ----: | --------: | --------: | ---------- | ------------ |
| 100.0% | 2m 16.11s |     1 | 2m 16.11s | 2m 16.11s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/json_enumvalue_options.pb.cc [for tool]`

|      % |      Time | Count |      Mean |       Max | Attribute  | Value        |
| -----: | --------: | ----: | --------: | --------: | ---------- | ------------ |
| 100.0% | 2m 14.16s |     1 | 2m 14.16s | 2m 14.16s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/cpp/field_generators/cord_field.cc`

|      % |     Time | Count |     Mean |      Max | Attribute  | Value        |
| -----: | -------: | ----: | -------: | -------: | ---------- | ------------ |
| 100.0% | 2m 9.73s |     1 | 2m 9.73s | 2m 9.73s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/cpp/message.cc`

|      % |     Time | Count |     Mean |      Max | Attribute  | Value        |
| -----: | -------: | ----: | -------: | -------: | ---------- | ------------ |
| 100.0% | 2m 4.51s |     1 | 2m 4.51s | 2m 4.51s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/java/name_resolver.cc`

|      % |     Time | Count |     Mean |      Max | Attribute  | Value        |
| -----: | -------: | ----: | -------: | -------: | ---------- | ------------ |
| 100.0% | 2m 1.96s |     1 | 2m 1.96s | 2m 1.96s | `mnemonic` | `CppCompile` |

##### `Compiling upb_generator/minitable/main.cc [for tool]`

|      % |     Time | Count |     Mean |      Max | Attribute  | Value        |
| -----: | -------: | ----: | -------: | -------: | ---------- | ------------ |
| 100.0% | 2m 1.48s |     1 | 2m 1.48s | 2m 1.48s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/generated_message_tctable_gen.cc`

|      % |      Time | Count |      Mean |       Max | Attribute  | Value        |
| -----: | --------: | ----: | --------: | --------: | ---------- | ------------ |
| 100.0% | 1m 56.15s |     1 | 1m 56.15s | 1m 56.15s | `mnemonic` | `CppCompile` |

#### Threads

Threads with the largest contribution to each span's total time.

##### `Action.execute`

|     % |       Time | Count |   Mean |       Max | Thread                           |
| ----: | ---------: | ----: | -----: | --------: | -------------------------------- |
| 20.3% | 37m 54.56s |   177 | 12.85s | 2m 14.07s | `skyframe-evaluator-execution-2` |
| 20.1% | 37m 32.62s |   272 |  8.28s | 4m 26.23s | `skyframe-evaluator-execution-3` |
| 20.1% | 37m 31.47s |   246 |  9.15s | 2m 30.54s | `skyframe-evaluator-execution-1` |
| 19.8% |  37m 3.78s |   205 | 10.85s | 2m 17.66s | `skyframe-evaluator-execution-4` |
| 19.8% | 36m 55.89s |   227 |  9.76s | 2m 54.85s | `skyframe-evaluator-execution-0` |

##### `Resources acquired`

|     % |       Time | Count |   Mean |       Max | Thread                           |
| ----: | ---------: | ----: | -----: | --------: | -------------------------------- |
| 20.3% | 37m 48.28s |   149 | 15.22s | 2m 13.72s | `skyframe-evaluator-execution-2` |
| 20.1% | 37m 26.96s |   148 | 15.18s | 4m 26.09s | `skyframe-evaluator-execution-3` |
| 20.1% | 37m 25.42s |   137 | 16.39s | 2m 30.40s | `skyframe-evaluator-execution-1` |
| 19.8% | 36m 57.72s |   130 | 17.06s | 2m 17.62s | `skyframe-evaluator-execution-4` |
| 19.7% | 36m 46.29s |   157 | 14.05s | 2m 54.84s | `skyframe-evaluator-execution-0` |

##### `subprocess.run`

|     % |       Time | Count |   Mean |       Max | Thread                           |
| ----: | ---------: | ----: | -----: | --------: | -------------------------------- |
| 20.3% | 37m 17.21s |   144 | 15.54s | 2m 12.57s | `skyframe-evaluator-execution-2` |
| 20.1% |  37m 1.51s |   144 | 15.43s | 4m 25.06s | `skyframe-evaluator-execution-3` |
| 20.1% |  37m 1.01s |   137 | 16.21s | 2m 28.40s | `skyframe-evaluator-execution-1` |
| 19.8% | 36m 29.98s |   127 | 17.24s | 2m 14.33s | `skyframe-evaluator-execution-4` |
| 19.7% | 36m 17.55s |   155 | 14.05s | 2m 54.79s | `skyframe-evaluator-execution-0` |

##### `ParallelEvaluator.eval`

|      % |       Time | Count |     Mean |        Max | Thread        |
| -----: | ---------: | ----: | -------: | ---------: | ------------- |
| 100.0% | 38m 58.10s |    19 | 2m 3.06s | 38m 35.74s | `Main Thread` |

##### `Parallel Evaluator evaluation`

|      % |       Time | Count |      Mean |        Max | Thread        |
| -----: | ---------: | ----: | --------: | ---------: | ------------- |
| 100.0% | 38m 58.06s |    12 | 3m 14.84s | 38m 35.74s | `Main Thread` |

##### `buildTargets`

|      % |       Time | Count |       Mean |        Max | Thread        |
| -----: | ---------: | ----: | ---------: | ---------: | ------------- |
| 100.0% | 38m 40.15s |     1 | 38m 40.15s | 38m 40.15s | `Main Thread` |

##### `runAnalysisAndExecutionPhase`

|      % |       Time | Count |       Mean |        Max | Thread        |
| -----: | ---------: | ----: | ---------: | ---------: | ------------- |
| 100.0% | 38m 37.29s |     1 | 38m 37.29s | 38m 37.29s | `Main Thread` |

##### `skyframeExecutor.evaluateBuildDriverKeys`

|      % |       Time | Count |       Mean |        Max | Thread        |
| -----: | ---------: | ----: | ---------: | ---------: | ------------- |
| 100.0% | 38m 35.75s |     1 | 38m 35.75s | 38m 35.75s | `Main Thread` |

##### `Compiling src/google/protobuf/text_format.cc`

|      % |      Time | Count |      Mean |       Max | Thread                           |
| -----: | --------: | ----: | --------: | --------: | -------------------------------- |
| 100.0% | 4m 26.53s |     1 | 4m 26.53s | 4m 26.53s | `skyframe-evaluator-execution-3` |

##### `Compiling src/google/protobuf/compiler/cpp/file.cc`

|      % |     Time | Count |     Mean |      Max | Thread                           |
| -----: | -------: | ----: | -------: | -------: | -------------------------------- |
| 100.0% | 3m 9.70s |     1 | 3m 9.70s | 3m 9.70s | `skyframe-evaluator-execution-3` |

##### `Compiling src/google/protobuf/descriptor.cc [for tool]`

|      % |      Time | Count |      Mean |       Max | Thread                           |
| -----: | --------: | ----: | --------: | --------: | -------------------------------- |
| 100.0% | 2m 54.87s |     1 | 2m 54.87s | 2m 54.87s | `skyframe-evaluator-execution-0` |

##### `Compiling src/google/protobuf/generated_message_reflection.cc [for tool]`

|      % |      Time | Count |      Mean |       Max | Thread                           |
| -----: | --------: | ----: | --------: | --------: | -------------------------------- |
| 100.0% | 2m 48.59s |     1 | 2m 48.59s | 2m 48.59s | `skyframe-evaluator-execution-0` |

##### `Compiling src/google/protobuf/compiler/cpp/field_generators/enum_field.cc`

|      % |      Time | Count |      Mean |       Max | Thread                           |
| -----: | --------: | ----: | --------: | --------: | -------------------------------- |
| 100.0% | 2m 30.57s |     1 | 2m 30.57s | 2m 30.57s | `skyframe-evaluator-execution-1` |

##### `Compiling src/google/protobuf/compiler/cpp/parse_function_generator.cc`

|      % |      Time | Count |      Mean |       Max | Thread                           |
| -----: | --------: | ----: | --------: | --------: | -------------------------------- |
| 100.0% | 2m 21.78s |     1 | 2m 21.78s | 2m 21.78s | `skyframe-evaluator-execution-3` |

##### `Compiling upb_generator/minitable/generator.cc [for tool]`

|      % |      Time | Count |      Mean |       Max | Thread                           |
| -----: | --------: | ----: | --------: | --------: | -------------------------------- |
| 100.0% | 2m 17.68s |     1 | 2m 17.68s | 2m 17.68s | `skyframe-evaluator-execution-4` |

##### `Compiling src/google/protobuf/feature_resolver.cc [for tool]`

|      % |      Time | Count |      Mean |       Max | Thread                           |
| -----: | --------: | ----: | --------: | --------: | -------------------------------- |
| 100.0% | 2m 16.11s |     1 | 2m 16.11s | 2m 16.11s | `skyframe-evaluator-execution-0` |

##### `Compiling src/google/protobuf/json_enumvalue_options.pb.cc [for tool]`

|      % |      Time | Count |      Mean |       Max | Thread                           |
| -----: | --------: | ----: | --------: | --------: | -------------------------------- |
| 100.0% | 2m 14.16s |     1 | 2m 14.16s | 2m 14.16s | `skyframe-evaluator-execution-2` |

##### `Compiling src/google/protobuf/compiler/cpp/field_generators/cord_field.cc`

|      % |     Time | Count |     Mean |      Max | Thread                           |
| -----: | -------: | ----: | -------: | -------: | -------------------------------- |
| 100.0% | 2m 9.73s |     1 | 2m 9.73s | 2m 9.73s | `skyframe-evaluator-execution-1` |

##### `Compiling src/google/protobuf/compiler/cpp/message.cc`

|      % |     Time | Count |     Mean |      Max | Thread                           |
| -----: | -------: | ----: | -------: | -------: | -------------------------------- |
| 100.0% | 2m 4.51s |     1 | 2m 4.51s | 2m 4.51s | `skyframe-evaluator-execution-3` |

##### `Compiling src/google/protobuf/compiler/java/name_resolver.cc`

|      % |     Time | Count |     Mean |      Max | Thread                           |
| -----: | -------: | ----: | -------: | -------: | -------------------------------- |
| 100.0% | 2m 1.96s |     1 | 2m 1.96s | 2m 1.96s | `skyframe-evaluator-execution-4` |

##### `Compiling upb_generator/minitable/main.cc [for tool]`

|      % |     Time | Count |     Mean |      Max | Thread                           |
| -----: | -------: | ----: | -------: | -------: | -------------------------------- |
| 100.0% | 2m 1.48s |     1 | 2m 1.48s | 2m 1.48s | `skyframe-evaluator-execution-4` |

##### `Compiling src/google/protobuf/generated_message_tctable_gen.cc`

|      % |      Time | Count |      Mean |       Max | Thread                           |
| -----: | --------: | ----: | --------: | --------: | -------------------------------- |
| 100.0% | 1m 56.15s |     1 | 1m 56.15s | 1m 56.15s | `skyframe-evaluator-execution-1` |

##### `sandbox.createFileSystem`

|     % |   Time | Count |    Mean |   Max | Thread                           |
| ----: | -----: | ----: | ------: | ----: | -------------------------------- |
| 23.7% | 22.25s |    69 | 322.4ms | 3.10s | `skyframe-evaluator-execution-2` |
| 22.0% | 20.58s |    51 | 403.6ms | 3.27s | `skyframe-evaluator-execution-4` |
| 19.2% | 18.03s |    53 | 340.2ms | 2.66s | `skyframe-evaluator-execution-0` |
| 17.8% | 16.68s |    58 | 287.6ms | 1.86s | `skyframe-evaluator-execution-3` |
| 17.3% | 16.17s |    56 | 288.7ms | 3.21s | `skyframe-evaluator-execution-1` |

##### `sandbox.filterInputsAndDirsToCreate`

|     % |   Time | Count |    Mean |   Max | Thread                           |
| ----: | -----: | ----: | ------: | ----: | -------------------------------- |
| 24.9% | 15.23s |    61 | 249.7ms | 1.95s | `skyframe-evaluator-execution-2` |
| 21.7% | 13.27s |    51 | 260.2ms | 2.63s | `skyframe-evaluator-execution-0` |
| 20.3% | 12.44s |    54 | 230.4ms | 1.90s | `skyframe-evaluator-execution-1` |
| 17.7% | 10.84s |    40 | 271.1ms | 2.13s | `skyframe-evaluator-execution-4` |
| 15.5% |  9.50s |    49 | 193.8ms | 1.70s | `skyframe-evaluator-execution-3` |

##### `trashPath.deleteTree`

|      % |   Time | Count |   Mean |   Max | Thread         |
| -----: | -----: | ----: | -----: | ----: | -------------- |
| 100.0% | 49.95s |   823 | 60.7ms | 5.27s | `tree-deleter` |

##### `download_and_extract`

|     % |  Time | Count |  Mean |   Max | Thread                                                                 |
| ----: | ----: | ----: | ----: | ----: | ---------------------------------------------------------------------- |
| 21.6% | 8.84s |     1 | 8.84s | 8.84s | `starlark-repository-rules_kotlin-0 (Virtual)`                         |
| 18.7% | 7.62s |     1 | 7.62s | 7.62s | `starlark-repository-com_google_protobuf_previous_release-0 (Virtual)` |
| 15.6% | 6.38s |     1 | 6.38s | 6.38s | `starlark-repository-com_google_protobuf_v-0 (Virtual)`                |
|  6.1% | 2.50s |     1 | 2.50s | 2.50s | `starlark-repository-rules_fuzzing-0 (Virtual)`                        |
|  6.1% | 2.48s |     1 | 2.48s | 2.48s | `starlark-repository-rules_go-0 (Virtual)`                             |

##### `16x various events`

|     % |  Time | Count |    Mean |     Max | Thread                           |
| ----: | ----: | ----: | ------: | ------: | -------------------------------- |
| 30.7% | 7.63s |    54 | 141.2ms | 485.7ms | `skyframe-evaluator-execution-0` |
| 21.0% | 5.22s |    40 | 130.5ms | 901.5ms | `skyframe-evaluator-execution-1` |
| 19.7% | 4.90s |    51 |  96.1ms | 343.6ms | `skyframe-evaluator-execution-3` |
| 15.7% | 3.90s |    45 |  86.8ms | 354.5ms | `skyframe-evaluator-execution-4` |
| 12.8% | 3.17s |    26 | 121.8ms | 395.4ms | `skyframe-evaluator-execution-2` |

##### `35x various events`

|     % |  Time | Count |    Mean |     Max | Thread                           |
| ----: | ----: | ----: | ------: | ------: | -------------------------------- |
| 31.3% | 4.79s |    29 | 165.2ms | 733.9ms | `skyframe-evaluator-execution-2` |
| 19.8% | 3.02s |    20 | 151.2ms | 390.8ms | `skyframe-evaluator-execution-3` |
| 18.7% | 2.85s |    28 | 101.9ms | 278.1ms | `skyframe-evaluator-execution-0` |
| 17.7% | 2.70s |    26 | 104.0ms | 253.5ms | `skyframe-evaluator-execution-1` |
| 12.5% | 1.92s |    20 |  95.8ms | 328.3ms | `skyframe-evaluator-execution-4` |

##### `15x various events`

|     % |  Time | Count |    Mean |     Max | Thread                           |
| ----: | ----: | ----: | ------: | ------: | -------------------------------- |
| 35.1% | 3.93s |    11 | 356.9ms | 752.7ms | `skyframe-evaluator-execution-4` |
| 20.9% | 2.33s |     7 | 333.4ms | 590.4ms | `skyframe-evaluator-execution-2` |
| 17.0% | 1.90s |     5 | 380.1ms | 655.7ms | `skyframe-evaluator-execution-1` |
| 14.1% | 1.57s |     6 | 262.0ms | 477.1ms | `skyframe-evaluator-execution-0` |
| 13.0% | 1.45s |     6 | 242.4ms | 445.5ms | `skyframe-evaluator-execution-3` |

##### `2x various events`

|     % |  Time | Count |    Mean |     Max | Thread                           |
| ----: | ----: | ----: | ------: | ------: | -------------------------------- |
| 28.5% | 2.69s |    24 | 112.2ms | 315.4ms | `skyframe-evaluator-execution-0` |
| 19.2% | 1.81s |    18 | 100.8ms | 269.7ms | `skyframe-evaluator-execution-1` |
| 18.1% | 1.71s |    23 |  74.3ms | 253.2ms | `skyframe-evaluator-execution-2` |
| 18.1% | 1.71s |    15 | 113.8ms | 319.6ms | `skyframe-evaluator-execution-4` |
| 15.6% | 1.48s |    17 |  87.0ms | 303.1ms | `skyframe-evaluator-execution-3` |

##### `12x various events`

|     % |    Time | Count |    Mean |     Max | Thread                           |
| ----: | ------: | ----: | ------: | ------: | -------------------------------- |
| 33.8% |   3.18s |    12 | 265.4ms | 667.6ms | `skyframe-evaluator-execution-3` |
| 23.5% |   2.21s |     8 | 276.7ms | 686.4ms | `skyframe-evaluator-execution-1` |
| 21.9% |   2.07s |    11 | 187.8ms | 405.7ms | `skyframe-evaluator-execution-2` |
| 16.0% |   1.51s |     8 | 188.8ms | 455.1ms | `skyframe-evaluator-execution-4` |
|  4.7% | 440.0ms |     4 | 110.0ms | 160.5ms | `skyframe-evaluator-execution-0` |

##### `@@rules_kotlin+`

|      % |  Time | Count |  Mean |   Max | Thread                 |
| -----: | ----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 9.23s |     2 | 4.62s | 9.23s | `skyframe-evaluator-6` |

##### `@@com_google_protobuf_previous_release+`

|     % |    Time | Count |    Mean |     Max | Thread                            |
| ----: | ------: | ----: | ------: | ------: | --------------------------------- |
| 97.3% |   8.22s |     1 |   8.22s |   8.22s | `skyframe-evaluator-memoizing-10` |
|  2.7% | 230.6ms |     1 | 230.6ms | 230.6ms | `skyframe-evaluator-memoizing-23` |
| <0.1% |  14.0µs |     1 |  14.0µs |  14.0µs | `skyframe-evaluator-memoizing-9`  |

##### `sandbox.createInputs`

|     % |    Time | Count |   Mean |     Max | Thread                           |
| ----: | ------: | ----: | -----: | ------: | -------------------------------- |
| 30.5% |   2.48s |    28 | 88.7ms | 810.6ms | `skyframe-evaluator-execution-4` |
| 23.1% |   1.88s |    38 | 49.4ms | 689.3ms | `skyframe-evaluator-execution-3` |
| 22.2% |   1.80s |    42 | 42.9ms | 985.3ms | `skyframe-evaluator-execution-2` |
| 16.2% |   1.32s |    34 | 38.8ms | 517.1ms | `skyframe-evaluator-execution-0` |
|  8.0% | 654.4ms |    38 | 17.2ms | 597.2ms | `skyframe-evaluator-execution-1` |

##### `fetching: repository @@rules_kotlin+`

|      % |  Time | Count |  Mean |   Max | Thread                                              |
| -----: | ----: | ----: | ----: | ----: | --------------------------------------------------- |
| 100.0% | 7.99s |     3 | 2.66s | 7.63s | `downloads[repository @@rules_kotlin+]-0 (Virtual)` |

##### `@@com_google_protobuf_v25+`

|     % |    Time | Count |   Mean |     Max | Thread                            |
| ----: | ------: | ----: | -----: | ------: | --------------------------------- |
| 94.6% |   7.00s |     2 |  3.50s |   6.95s | `skyframe-evaluator-memoizing-25` |
|  3.9% | 290.7ms |     4 | 72.7ms | 239.2ms | `skyframe-evaluator-memoizing-21` |
|  0.8% |  56.3ms |     3 | 18.8ms |  22.7ms | `skyframe-evaluator-memoizing-27` |
|  0.8% |  55.8ms |     1 | 55.8ms |  55.8ms | `skyframe-evaluator-memoizing-29` |
| <0.1% |  30.0µs |     1 | 30.0µs |  30.0µs | `skyframe-evaluator-memoizing-1`  |

##### `download`

|     % |    Time | Count |    Mean |     Max | Thread                                                               |
| ----: | ------: | ----: | ------: | ------: | -------------------------------------------------------------------- |
| 56.2% |   3.90s |     4 | 975.4ms |   1.99s | `starlark-repository-rules_buf++buf+rules_buf_toolchain-0 (Virtual)` |
| 10.7% | 742.6ms |     1 | 742.6ms | 742.6ms | `module-extension-@@rules_go+//go:extensions.bzl%go_sd-0 (Virtual)`  |
|  8.7% | 603.5ms |     2 | 301.7ms | 536.5ms | `starlark-repository-bazel_lib-0 (Virtual)`                          |
|  5.7% | 392.5ms |     2 | 196.3ms | 337.0ms | `starlark-repository-zlib-0 (Virtual)`                               |
|  5.2% | 363.3ms |     1 | 363.3ms | 363.3ms | `starlark-repository-rules_kotlin-0 (Virtual)`                       |

##### `2x trashPath.deleteTree`

|      % |  Time | Count |   Mean |     Max | Thread         |
| -----: | ----: | ----: | -----: | ------: | -------------- |
| 100.0% | 6.76s |    94 | 72.0ms | 357.9ms | `tree-deleter` |

##### `3x various events`

|     % |    Time | Count |    Mean |     Max | Thread                           |
| ----: | ------: | ----: | ------: | ------: | -------------------------------- |
| 33.2% |   2.07s |    20 | 103.5ms | 303.9ms | `skyframe-evaluator-execution-0` |
| 21.3% |   1.32s |    14 |  94.6ms | 238.2ms | `skyframe-evaluator-execution-1` |
| 15.5% | 967.3ms |    12 |  80.6ms | 294.0ms | `skyframe-evaluator-execution-2` |
| 14.6% | 907.6ms |    13 |  69.8ms | 159.5ms | `skyframe-evaluator-execution-4` |
| 14.5% | 904.3ms |    17 |  53.2ms | 156.1ms | `skyframe-evaluator-execution-3` |

##### `4x various events`

|     % |    Time | Count |    Mean |     Max | Thread                           |
| ----: | ------: | ----: | ------: | ------: | -------------------------------- |
| 29.0% |   1.77s |     6 | 295.7ms | 419.3ms | `skyframe-evaluator-execution-0` |
| 23.4% |   1.43s |     6 | 239.1ms | 366.4ms | `skyframe-evaluator-execution-1` |
| 23.0% |   1.41s |     6 | 235.0ms | 374.9ms | `skyframe-evaluator-execution-2` |
| 13.8% | 847.1ms |     5 | 169.4ms | 405.8ms | `skyframe-evaluator-execution-4` |
| 10.8% | 662.4ms |     4 | 165.6ms | 235.6ms | `skyframe-evaluator-execution-3` |

##### `sandbox.createDirectories`

|     % |    Time | Count |   Mean |     Max | Thread                           |
| ----: | ------: | ----: | -----: | ------: | -------------------------------- |
| 38.6% |   2.08s |    26 | 79.8ms |   1.17s | `skyframe-evaluator-execution-4` |
| 23.0% |   1.24s |    41 | 30.1ms | 734.6ms | `skyframe-evaluator-execution-2` |
| 13.6% | 733.5ms |    36 | 20.4ms | 332.9ms | `skyframe-evaluator-execution-3` |
| 13.5% | 728.3ms |    38 | 19.2ms | 661.2ms | `skyframe-evaluator-execution-1` |
| 11.3% | 606.9ms |    33 | 18.4ms | 261.1ms | `skyframe-evaluator-execution-0` |

##### `9x various events`

|     % |    Time | Count |    Mean |     Max | Thread                           |
| ----: | ------: | ----: | ------: | ------: | -------------------------------- |
| 29.3% |   1.57s |     7 | 223.7ms | 436.1ms | `skyframe-evaluator-execution-0` |
| 27.9% |   1.49s |     4 | 372.5ms | 627.9ms | `skyframe-evaluator-execution-1` |
| 17.4% | 928.4ms |     3 | 309.5ms | 331.8ms | `skyframe-evaluator-execution-3` |
| 13.0% | 694.8ms |     2 | 347.4ms | 536.0ms | `skyframe-evaluator-execution-4` |
| 12.4% | 662.1ms |     3 | 220.7ms | 269.7ms | `skyframe-evaluator-execution-2` |

##### `3x trashPath.deleteTree`

|      % |  Time | Count |    Mean |     Max | Thread         |
| -----: | ----: | ----: | ------: | ------: | -------------- |
| 100.0% | 4.43s |    43 | 102.9ms | 233.9ms | `tree-deleter` |

##### `4x trashPath.deleteTree`

|      % |  Time | Count |   Mean |     Max | Thread         |
| -----: | ----: | ----: | -----: | ------: | -------------- |
| 100.0% | 4.22s |    44 | 95.9ms | 323.4ms | `tree-deleter` |

##### `@@rules_buf++buf+rules_buf_toolchains`

|      % |  Time | Count |  Mean |   Max | Thread                 |
| -----: | ----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 3.91s |     2 | 1.95s | 3.91s | `skyframe-evaluator-9` |

##### `fetching: repository @@rules_buf++buf+rules_buf_toolchains`

|      % |  Time | Count |    Mean |   Max | Thread                                                                    |
| -----: | ----: | ----: | ------: | ----: | ------------------------------------------------------------------------- |
| 100.0% | 3.90s |     4 | 974.5ms | 1.99s | `downloads[repository @@rules_buf++buf+rules_buf_toolchains]-0 (Virtual)` |

##### `fetching: repository @@com_google_protobuf_previous_release+`

|      % |  Time | Count |  Mean |   Max | Thread                                                                      |
| -----: | ----: | ----: | ----: | ----: | --------------------------------------------------------------------------- |
| 100.0% | 3.85s |     1 | 3.85s | 3.85s | `downloads[repository @@com_google_protobuf_previous_release+]-0 (Virtual)` |

##### `extracting: repository @@com_google_protobuf_previous_release+`

|      % |  Time | Count |  Mean |   Max | Thread                                                                 |
| -----: | ----: | ----: | ----: | ----: | ---------------------------------------------------------------------- |
| 100.0% | 3.70s |     1 | 3.70s | 3.70s | `starlark-repository-com_google_protobuf_previous_release-0 (Virtual)` |

##### `Extracting Bazel binary`

|      % |  Time | Count |  Mean |   Max | Thread        |
| -----: | ----: | ----: | ----: | ----: | ------------- |
| 100.0% | 3.70s |     1 | 3.70s | 3.70s | `Main Thread` |

##### `fetching: repository @@com_google_protobuf_v25+`

|      % |  Time | Count |  Mean |   Max | Thread                                                         |
| -----: | ----: | ----: | ----: | ----: | -------------------------------------------------------------- |
| 100.0% | 3.39s |     1 | 3.39s | 3.39s | `downloads[repository @@com_google_protobuf_v25+]-0 (Virtual)` |

##### `7x various events`

|     % |    Time | Count |    Mean |     Max | Thread                           |
| ----: | ------: | ----: | ------: | ------: | -------------------------------- |
| 52.2% |   1.61s |     7 | 230.6ms | 471.7ms | `skyframe-evaluator-execution-2` |
| 27.1% | 837.4ms |     9 |  93.0ms | 208.6ms | `skyframe-evaluator-execution-0` |
| 16.3% | 505.7ms |     3 | 168.6ms | 378.4ms | `skyframe-evaluator-execution-4` |
|  4.4% | 137.4ms |     2 |  68.7ms |  77.5ms | `skyframe-evaluator-execution-1` |

##### `32x various events`

|     % |    Time | Count |    Mean |     Max | Thread                           |
| ----: | ------: | ----: | ------: | ------: | -------------------------------- |
| 34.1% | 901.1ms |     1 | 901.1ms | 901.1ms | `skyframe-evaluator-execution-4` |
| 33.1% | 872.7ms |     1 | 872.7ms | 872.7ms | `skyframe-evaluator-execution-3` |
| 17.5% | 462.1ms |     1 | 462.1ms | 462.1ms | `skyframe-evaluator-execution-0` |
| 15.3% | 404.1ms |     1 | 404.1ms | 404.1ms | `skyframe-evaluator-execution-2` |

##### `13x various events`

|     % |    Time | Count |    Mean |     Max | Thread                           |
| ----: | ------: | ----: | ------: | ------: | -------------------------------- |
| 27.9% | 706.1ms |     2 | 353.0ms | 538.8ms | `skyframe-evaluator-execution-1` |
| 25.1% | 635.9ms |     2 | 318.0ms | 407.3ms | `skyframe-evaluator-execution-2` |
| 23.3% | 589.9ms |     2 | 294.9ms | 312.7ms | `skyframe-evaluator-execution-4` |
| 16.9% | 426.6ms |     1 | 426.6ms | 426.6ms | `skyframe-evaluator-execution-3` |
|  6.8% | 171.0ms |     1 | 171.0ms | 171.0ms | `skyframe-evaluator-execution-0` |

##### `5x various events`

|     % |    Time | Count |    Mean |     Max | Thread                           |
| ----: | ------: | ----: | ------: | ------: | -------------------------------- |
| 48.6% |   1.22s |     6 | 203.0ms | 556.6ms | `skyframe-evaluator-execution-0` |
| 17.5% | 438.7ms |     2 | 219.3ms | 304.7ms | `skyframe-evaluator-execution-1` |
| 16.0% | 401.2ms |     3 | 133.7ms | 180.2ms | `skyframe-evaluator-execution-3` |
| 11.6% | 289.6ms |     2 | 144.8ms | 168.7ms | `skyframe-evaluator-execution-2` |
|  6.3% | 157.6ms |     1 | 157.6ms | 157.6ms | `skyframe-evaluator-execution-4` |

##### `36x various events`

|     % |    Time | Count |    Mean |     Max | Thread                           |
| ----: | ------: | ----: | ------: | ------: | -------------------------------- |
| 35.0% | 813.8ms |     1 | 813.8ms | 813.8ms | `skyframe-evaluator-execution-0` |
| 25.9% | 601.5ms |     2 | 300.7ms | 356.8ms | `skyframe-evaluator-execution-2` |
| 20.9% | 484.6ms |     3 | 161.5ms | 209.0ms | `skyframe-evaluator-execution-3` |
| 18.2% | 423.7ms |     2 | 211.9ms | 220.9ms | `skyframe-evaluator-execution-1` |

##### `11x various events`

|     % |    Time | Count |    Mean |     Max | Thread                           |
| ----: | ------: | ----: | ------: | ------: | -------------------------------- |
| 52.1% |   1.20s |     2 | 597.8ms | 798.9ms | `skyframe-evaluator-execution-3` |
| 18.7% | 429.7ms |     2 | 214.9ms | 234.6ms | `skyframe-evaluator-execution-0` |
| 15.6% | 357.3ms |     1 | 357.3ms | 357.3ms | `skyframe-evaluator-execution-1` |
| 13.5% | 310.0ms |     1 | 310.0ms | 310.0ms | `skyframe-evaluator-execution-2` |

##### `10x various events`

|     % |    Time | Count |    Mean |     Max | Thread                           |
| ----: | ------: | ----: | ------: | ------: | -------------------------------- |
| 65.1% |   1.48s |     5 | 295.9ms | 510.9ms | `skyframe-evaluator-execution-0` |
| 34.9% | 792.6ms |     1 | 792.6ms | 792.6ms | `skyframe-evaluator-execution-3` |

##### `8x various events`

|     % |    Time | Count |    Mean |     Max | Thread                           |
| ----: | ------: | ----: | ------: | ------: | -------------------------------- |
| 44.1% | 912.9ms |     3 | 304.3ms | 400.5ms | `skyframe-evaluator-execution-4` |
| 31.3% | 647.7ms |     3 | 215.9ms | 456.6ms | `skyframe-evaluator-execution-0` |
| 12.8% | 264.4ms |     1 | 264.4ms | 264.4ms | `skyframe-evaluator-execution-1` |
|  6.2% | 128.3ms |     1 | 128.3ms | 128.3ms | `skyframe-evaluator-execution-3` |
|  5.6% | 117.0ms |     2 |  58.5ms | 108.1ms | `skyframe-evaluator-execution-2` |

##### `34x various events`

|     % |    Time | Count |    Mean |     Max | Thread                           |
| ----: | ------: | ----: | ------: | ------: | -------------------------------- |
| 54.2% |   1.11s |     2 | 556.2ms | 753.8ms | `skyframe-evaluator-execution-2` |
| 45.8% | 941.0ms |     2 | 470.5ms | 486.4ms | `skyframe-evaluator-execution-4` |

##### `330x various events`

|      % |  Time | Count |  Mean |   Max | Thread                           |
| -----: | ----: | ----: | ----: | ----: | -------------------------------- |
| 100.0% | 1.87s |     1 | 1.87s | 1.87s | `skyframe-evaluator-execution-2` |

#### Parents

Parent spans with the largest contribution to each span's total time.

##### `Action.execute`

|    % |      Time | Count |      Mean |       Max | Parent                                                                      |
| ---: | --------: | ----: | --------: | --------: | --------------------------------------------------------------------------- |
| 2.4% | 4m 26.23s |     1 | 4m 26.23s | 4m 26.23s | `Compiling src/google/protobuf/text_format.cc`                              |
| 1.7% |  3m 9.57s |     1 |  3m 9.57s |  3m 9.57s | `Compiling src/google/protobuf/compiler/cpp/file.cc`                        |
| 1.6% | 2m 54.85s |     1 | 2m 54.85s | 2m 54.85s | `Compiling src/google/protobuf/descriptor.cc [for tool]`                    |
| 1.5% | 2m 48.55s |     1 | 2m 48.55s | 2m 48.55s | `Compiling src/google/protobuf/generated_message_reflection.cc [for tool]`  |
| 1.3% | 2m 30.54s |     1 | 2m 30.54s | 2m 30.54s | `Compiling src/google/protobuf/compiler/cpp/field_generators/enum_field.cc` |

##### `Resources acquired`

|      % |  Time | Count |   Mean |       Max | Parent           |
| -----: | ----: | ----: | -----: | --------: | ---------------- |
| 100.0% | 3h 6m |   721 | 15.51s | 4m 26.09s | `Action.execute` |

##### `subprocess.run`

|      % |  Time | Count |   Mean |       Max | Parent               |
| -----: | ----: | ----: | -----: | --------: | -------------------- |
| 100.0% | 3h 4m |   707 | 15.63s | 4m 25.06s | `Resources acquired` |

##### `ParallelEvaluator.eval`

|     % |       Time | Count |       Mean |        Max | Parent                                     |
| ----: | ---------: | ----: | ---------: | ---------: | ------------------------------------------ |
| 99.0% | 38m 35.74s |     1 | 38m 35.74s | 38m 35.74s | `skyframeExecutor.evaluateBuildDriverKeys` |
|  0.6% |     14.92s |     2 |      7.46s |     14.92s | `compute main repo mapping`                |
|  0.2% |      4.32s |     6 |    720.5ms |      3.43s | `parse starlark options`                   |
|  0.1% |      1.98s |     1 |      1.98s |      1.98s | `evaluateTargetPatterns`                   |
| <0.1% |    859.8ms |     3 |    286.6ms |    699.7ms | `createConfigurations`                     |

##### `Parallel Evaluator evaluation`

|      % |       Time | Count |      Mean |        Max | Parent                   |
| -----: | ---------: | ----: | --------: | ---------: | ------------------------ |
| 100.0% | 38m 58.06s |    12 | 3m 14.84s | 38m 35.74s | `ParallelEvaluator.eval` |

##### `runAnalysisAndExecutionPhase`

|      % |       Time | Count |       Mean |        Max | Parent         |
| -----: | ---------: | ----: | ---------: | ---------: | -------------- |
| 100.0% | 38m 37.29s |     1 | 38m 37.29s | 38m 37.29s | `buildTargets` |

##### `skyframeExecutor.evaluateBuildDriverKeys`

|      % |       Time | Count |       Mean |        Max | Parent                         |
| -----: | ---------: | ----: | ---------: | ---------: | ------------------------------ |
| 100.0% | 38m 35.75s |     1 | 38m 35.75s | 38m 35.75s | `runAnalysisAndExecutionPhase` |

##### `sandbox.createFileSystem`

|      % |      Time | Count |    Mean |   Max | Parent               |
| -----: | --------: | ----: | ------: | ----: | -------------------- |
| 100.0% | 1m 33.71s |   287 | 326.5ms | 3.27s | `Resources acquired` |

##### `sandbox.filterInputsAndDirsToCreate`

|      % |     Time | Count |    Mean |   Max | Parent                     |
| -----: | -------: | ----: | ------: | ----: | -------------------------- |
| 100.0% | 1m 1.28s |   254 | 241.2ms | 2.63s | `sandbox.createFileSystem` |
|  <0.1% |    1.1ms |     1 |   1.1ms | 1.1ms | `Resources acquired`       |

##### `download_and_extract`

|      % |   Time | Count |  Mean |   Max | Parent               |
| -----: | -----: | ----: | ----: | ----: | -------------------- |
| 100.0% | 40.85s |    26 | 1.57s | 8.84s | `_http_archive_impl` |

##### `2x various events`

|     % |    Time | Count |    Mean |     Max | Parent                     |
| ----: | ------: | ----: | ------: | ------: | -------------------------- |
| 83.2% |   7.87s |    82 |  96.0ms | 319.6ms | `sandbox.createFileSystem` |
|  3.0% | 281.1ms |     6 |  46.9ms | 119.7ms | `Action.execute`           |
|  2.2% | 212.7ms |     1 | 212.7ms | 212.7ms | `actuallyCompleteAction`   |
|  0.6% |  56.1ms |     1 |  56.1ms |  56.1ms | `buildTargets`             |
| <0.1% |   0.1ms |     1 |   0.1ms |   0.1ms | `Resources acquired`       |

##### `sandbox.createInputs`

|      % |  Time | Count |   Mean |     Max | Parent                     |
| -----: | ----: | ----: | -----: | ------: | -------------------------- |
| 100.0% | 8.13s |   180 | 45.2ms | 985.3ms | `sandbox.createFileSystem` |

##### `download`

|     % |    Time | Count |    Mean |     Max | Parent                        |
| ----: | ------: | ----: | ------: | ------: | ----------------------------- |
| 56.2% |   3.90s |     4 | 975.4ms |   1.99s | `_buf_download_releases_impl` |
| 33.0% |   2.29s |    13 | 176.3ms | 536.5ms | `_download_patch`             |
| 10.7% | 742.6ms |     1 | 742.6ms | 742.6ms | `fetch_sdks_by_version`       |

##### `3x various events`

|     % |    Time | Count |    Mean |     Max | Parent                                                            |
| ----: | ------: | ----: | ------: | ------: | ----------------------------------------------------------------- |
| 76.8% |   4.79s |    63 |  76.0ms | 294.0ms | `Resources acquired`                                              |
|  8.1% | 507.1ms |     7 |  72.4ms | 159.5ms | `Action.execute`                                                  |
|  1.9% | 120.2ms |     1 | 120.2ms | 120.2ms | `Compiling src/google/protobuf/compiler/plugin.cc`                |
|  1.8% | 114.3ms |     1 | 114.3ms | 114.3ms | `Compiling src/google/protobuf/extension_set_heavy.cc [for tool]` |
|  1.6% | 101.4ms |     1 | 101.4ms | 101.4ms | `Compiling src/google/protobuf/compiler/java/field_common.cc`     |

##### `4x various events`

|    % |    Time | Count |    Mean |     Max | Parent                                                |
| ---: | ------: | ----: | ------: | ------: | ----------------------------------------------------- |
| 5.8% | 355.6ms |     1 | 355.6ms | 355.6ms | `Action.execute`                                      |
| 2.7% | 163.1ms |     1 | 163.1ms | 163.1ms | `Compiling src/google/protobuf/compiler/plugin.pb.cc` |

##### `sandbox.createDirectories`

|      % |  Time | Count |   Mean |   Max | Parent                     |
| -----: | ----: | ----: | -----: | ----: | -------------------------- |
| 100.0% | 5.38s |   173 | 31.1ms | 1.17s | `sandbox.createFileSystem` |
|  <0.1% | 0.3ms |     1 |  0.3ms | 0.3ms | `Resources acquired`       |

##### `extracting: repository @@com_google_protobuf_previous_release+`

|      % |  Time | Count |  Mean |   Max | Parent                 |
| -----: | ----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 3.70s |     1 | 3.70s | 3.70s | `download_and_extract` |

##### `Extracting Bazel binary`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 3.70s |     1 | 3.70s | 3.70s | `Launch Blaze` |

##### `7x various events`

|    % |    Time | Count |   Mean |    Max | Parent           |
| ---: | ------: | ----: | -----: | -----: | ---------------- |
| 4.7% | 144.2ms |     2 | 72.1ms | 72.9ms | `Action.execute` |

##### `5x various events`

|     % |    Time | Count |    Mean |     Max | Parent                                                         |
| ----: | ------: | ----: | ------: | ------: | -------------------------------------------------------------- |
| 14.8% | 371.8ms |     3 | 123.9ms | 157.6ms | `Resources acquired`                                           |
|  7.2% | 180.2ms |     1 | 180.2ms | 180.2ms | `Compiling src/google/protobuf/unknown_field_set.cc`           |
|  5.6% | 139.1ms |     1 | 139.1ms | 139.1ms | `Linking upb_generator/libplugin_upb_proto_minitable_stage1.a` |
|  4.8% | 120.9ms |     1 | 120.9ms | 120.9ms | `Action.execute`                                               |

##### `8x various events`

|    % |    Time | Count |    Mean |     Max | Parent                                                                |
| ---: | ------: | ----: | ------: | ------: | --------------------------------------------------------------------- |
| 9.6% | 198.7ms |     1 | 198.7ms | 198.7ms | `Linking src/google/protobuf/compiler/python/libpython.a`             |
| 6.9% | 142.4ms |     1 | 142.4ms | 142.4ms | `Linking src/google/protobuf/compiler/objectivec/libnames_internal.a` |
| 6.2% | 128.3ms |     1 | 128.3ms | 128.3ms | `Linking upb_generator/libplugin_stage1.a`                            |
| 5.2% | 108.1ms |     1 | 108.1ms | 108.1ms | `Linking src/google/protobuf/compiler/objectivec/libline_consumer.a`  |
| 2.4% |  48.8ms |     1 |  48.8ms |  48.8ms | `Linking src/google/protobuf/libprotobuf.a [for tool]`                |

#### Children

Child spans with the largest contribution to each span's total time.

##### `Action.execute`

|     % |    Time | Count |    Mean |       Max | Child                   |
| ----: | ------: | ----: | ------: | --------: | ----------------------- |
| 99.7% |   3h 6m |   721 |  15.51s | 4m 26.09s | `Resources acquired`    |
| <0.1% | 507.1ms |     7 |  72.4ms |   159.5ms | `3x various events`     |
| <0.1% | 355.6ms |     1 | 355.6ms |   355.6ms | `4x various events`     |
| <0.1% | 281.1ms |     6 |  46.9ms |   119.7ms | `2x various events`     |
| <0.1% | 273.8ms |     1 | 273.8ms |   273.8ms | `resource_set callback` |

##### `Resources acquired`

|     % |      Time | Count |    Mean |       Max | Child                      |
| ----: | --------: | ----: | ------: | --------: | -------------------------- |
| 98.8% |     3h 4m |   707 |  15.63s | 4m 25.06s | `subprocess.run`           |
|  0.8% | 1m 33.71s |   287 | 326.5ms |     3.27s | `sandbox.createFileSystem` |
| <0.1% |     4.79s |    63 |  76.0ms |   294.0ms | `3x various events`        |
| <0.1% |   778.6ms |   161 |   4.8ms |   368.1ms | `sandbox.copyOutputs`      |
| <0.1% |   490.8ms |   161 |   3.0ms |   197.2ms | `sandbox.delete`           |

##### `ParallelEvaluator.eval`

|      % |       Time | Count |      Mean |        Max | Child                           |
| -----: | ---------: | ----: | --------: | ---------: | ------------------------------- |
| 100.0% | 38m 58.06s |    12 | 3m 14.84s | 38m 35.74s | `Parallel Evaluator evaluation` |

##### `buildTargets`

|     % |       Time | Count |       Mean |        Max | Child                                   |
| ----: | ---------: | ----: | ---------: | ---------: | --------------------------------------- |
| 99.9% | 38m 37.29s |     1 | 38m 37.29s | 38m 37.29s | `runAnalysisAndExecutionPhase`          |
|  0.1% |      1.98s |     1 |      1.98s |      1.98s | `evaluateTargetPatterns`                |
| <0.1% |    153.0ms |     1 |    153.0ms |    153.0ms | `SandboxModule.registerSpawnStrategies` |
| <0.1% |     66.1ms |     1 |     66.1ms |     66.1ms | `RemoteModule.registerActionContexts`   |
| <0.1% |     56.1ms |     1 |     56.1ms |     56.1ms | `2x various events`                     |

##### `runAnalysisAndExecutionPhase`

|     % |       Time | Count |       Mean |        Max | Child                                         |
| ----: | ---------: | ----: | ---------: | ---------: | --------------------------------------------- |
| 99.9% | 38m 35.75s |     1 | 38m 35.75s | 38m 35.75s | `skyframeExecutor.evaluateBuildDriverKeys`    |
| <0.1% |      1.04s |     1 |      1.04s |      1.04s | `createConfigurations`                        |
| <0.1% |    254.0ms |     1 |    254.0ms |    254.0ms | `prepareForExecution`                         |
| <0.1% |     26.5ms |     1 |     26.5ms |     26.5ms | `3x various events`                           |
| <0.1% |     26.4ms |     1 |     26.4ms |     26.4ms | `SkyframeExecutor.getWorkspaceStatusArtifact` |

##### `skyframeExecutor.evaluateBuildDriverKeys`

|      % |       Time | Count |       Mean |        Max | Child                    |
| -----: | ---------: | ----: | ---------: | ---------: | ------------------------ |
| 100.0% | 38m 35.74s |     1 | 38m 35.74s | 38m 35.74s | `ParallelEvaluator.eval` |

##### `Compiling src/google/protobuf/text_format.cc`

|     % |      Time | Count |      Mean |       Max | Child                    |
| ----: | --------: | ----: | --------: | --------: | ------------------------ |
| 99.9% | 4m 26.23s |     1 | 4m 26.23s | 4m 26.23s | `Action.execute`         |
|  0.1% |   282.1ms |     1 |   282.1ms |   282.1ms | `actuallyCompleteAction` |

##### `Compiling src/google/protobuf/compiler/cpp/file.cc`

|     % |     Time | Count |     Mean |      Max | Child            |
| ----: | -------: | ----: | -------: | -------: | ---------------- |
| 99.9% | 3m 9.57s |     1 | 3m 9.57s | 3m 9.57s | `Action.execute` |

##### `Compiling src/google/protobuf/descriptor.cc [for tool]`

|      % |      Time | Count |      Mean |       Max | Child            |
| -----: | --------: | ----: | --------: | --------: | ---------------- |
| 100.0% | 2m 54.85s |     1 | 2m 54.85s | 2m 54.85s | `Action.execute` |

##### `Compiling src/google/protobuf/generated_message_reflection.cc [for tool]`

|      % |      Time | Count |      Mean |       Max | Child            |
| -----: | --------: | ----: | --------: | --------: | ---------------- |
| 100.0% | 2m 48.55s |     1 | 2m 48.55s | 2m 48.55s | `Action.execute` |

##### `Compiling src/google/protobuf/compiler/cpp/field_generators/enum_field.cc`

|      % |      Time | Count |      Mean |       Max | Child            |
| -----: | --------: | ----: | --------: | --------: | ---------------- |
| 100.0% | 2m 30.54s |     1 | 2m 30.54s | 2m 30.54s | `Action.execute` |

##### `Compiling src/google/protobuf/compiler/cpp/parse_function_generator.cc`

|     % |      Time | Count |      Mean |       Max | Child            |
| ----: | --------: | ----: | --------: | --------: | ---------------- |
| 99.9% | 2m 21.66s |     1 | 2m 21.66s | 2m 21.66s | `Action.execute` |

##### `Compiling upb_generator/minitable/generator.cc [for tool]`

|      % |      Time | Count |      Mean |       Max | Child            |
| -----: | --------: | ----: | --------: | --------: | ---------------- |
| 100.0% | 2m 17.66s |     1 | 2m 17.66s | 2m 17.66s | `Action.execute` |

##### `Compiling src/google/protobuf/feature_resolver.cc [for tool]`

|     % |      Time | Count |      Mean |       Max | Child            |
| ----: | --------: | ----: | --------: | --------: | ---------------- |
| 99.8% | 2m 15.82s |     1 | 2m 15.82s | 2m 15.82s | `Action.execute` |

##### `Compiling src/google/protobuf/json_enumvalue_options.pb.cc [for tool]`

|     % |      Time | Count |      Mean |       Max | Child            |
| ----: | --------: | ----: | --------: | --------: | ---------------- |
| 99.9% | 2m 14.07s |     1 | 2m 14.07s | 2m 14.07s | `Action.execute` |

##### `Compiling src/google/protobuf/compiler/cpp/field_generators/cord_field.cc`

|     % |     Time | Count |     Mean |      Max | Child                    |
| ----: | -------: | ----: | -------: | -------: | ------------------------ |
| 99.7% | 2m 9.40s |     1 | 2m 9.40s | 2m 9.40s | `Action.execute`         |
|  0.2% |  254.0ms |     1 |  254.0ms |  254.0ms | `actuallyCompleteAction` |

##### `Compiling src/google/protobuf/compiler/cpp/message.cc`

|      % |     Time | Count |     Mean |      Max | Child            |
| -----: | -------: | ----: | -------: | -------: | ---------------- |
| 100.0% | 2m 4.50s |     1 | 2m 4.50s | 2m 4.50s | `Action.execute` |

##### `Compiling src/google/protobuf/compiler/java/name_resolver.cc`

|     % |     Time | Count |     Mean |      Max | Child            |
| ----: | -------: | ----: | -------: | -------: | ---------------- |
| 99.7% | 2m 1.63s |     1 | 2m 1.63s | 2m 1.63s | `Action.execute` |

##### `Compiling upb_generator/minitable/main.cc [for tool]`

|     % |     Time | Count |     Mean |      Max | Child            |
| ----: | -------: | ----: | -------: | -------: | ---------------- |
| 99.9% | 2m 1.37s |     1 | 2m 1.37s | 2m 1.37s | `Action.execute` |

##### `Compiling src/google/protobuf/generated_message_tctable_gen.cc`

|     % |      Time | Count |      Mean |       Max | Child            |
| ----: | --------: | ----: | --------: | --------: | ---------------- |
| 99.8% | 1m 55.96s |     1 | 1m 55.96s | 1m 55.96s | `Action.execute` |

##### `sandbox.createFileSystem`

|     % |     Time | Count |    Mean |     Max | Child                                   |
| ----: | -------: | ----: | ------: | ------: | --------------------------------------- |
| 65.4% | 1m 1.28s |   254 | 241.2ms |   2.63s | `sandbox.filterInputsAndDirsToCreate`   |
|  8.7% |    8.13s |   180 |  45.2ms | 985.3ms | `sandbox.createInputs`                  |
|  8.4% |    7.87s |    82 |  96.0ms | 319.6ms | `2x various events`                     |
|  5.7% |    5.38s |   173 |  31.1ms |   1.17s | `sandbox.createDirectories`             |
|  0.2% |  224.4ms |   176 |   1.3ms |  52.3ms | `sandbox.populateInputsAndDirsToCreate` |

##### `download_and_extract`

|    % |  Time | Count |  Mean |   Max | Child                                                            |
| ---: | ----: | ----: | ----: | ----: | ---------------------------------------------------------------- |
| 9.1% | 3.70s |     1 | 3.70s | 3.70s | `extracting: repository @@com_google_protobuf_previous_release+` |
| 7.0% | 2.88s |     1 | 2.88s | 2.88s | `extracting: repository @@com_google_protobuf_v25+`              |
| 4.3% | 1.76s |     1 | 1.76s | 1.76s | `extracting: repository @@rules_go+`                             |
| 4.1% | 1.66s |     1 | 1.66s | 1.66s | `extracting: repository @@rules_rust+`                           |
| 3.3% | 1.35s |     1 | 1.35s | 1.35s | `extracting: repository @@rules_android+`                        |

##### `32x various events`

|     % |    Time | Count |    Mean |     Max | Child                                                                                |
| ----: | ------: | ----: | ------: | ------: | ------------------------------------------------------------------------------------ |
| 16.6% | 438.4ms |     1 | 438.4ms | 438.4ms | `Linking upb_generator/libcommon_stage1.a`                                           |
| 12.0% | 317.2ms |     1 | 317.2ms | 317.2ms | `Linking external/abseil-cpp+/absl/log/libglobals.a`                                 |
| 11.9% | 312.9ms |     1 | 312.9ms | 312.9ms | `Linking src/google/protobuf/compiler/libretention.a [for tool]`                     |
| 10.4% | 275.3ms |     1 | 275.3ms | 275.3ms | `Executing genrule //upb/reflection:gen_json_enumvalue_options_upb_proto_upb_stage1` |

##### `36x various events`

|     % |    Time | Count |    Mean |     Max | Child                                                                           |
| ----: | ------: | ----: | ------: | ------: | ------------------------------------------------------------------------------- |
| 16.7% | 387.9ms |     1 | 387.9ms | 387.9ms | `Linking upb/reflection/libjson_enumvalue_options_upb_proto_minitable_stage1.a` |

#### Longest instances

Instances of each span with the most time.

##### `Action.execute`

|    % |      Time |      Start | Thread                           |
| ---: | --------: | ---------: | -------------------------------- |
| 2.4% | 4m 26.23s |   9m 2.78s | `skyframe-evaluator-execution-3` |
| 1.7% |  3m 9.57s |  30m 7.41s | `skyframe-evaluator-execution-3` |
| 1.6% | 2m 54.85s |  3m 45.39s | `skyframe-evaluator-execution-0` |
| 1.5% | 2m 48.55s | 13m 41.71s | `skyframe-evaluator-execution-0` |
| 1.3% | 2m 30.54s |  24m 1.47s | `skyframe-evaluator-execution-1` |

##### `Resources acquired`

|    % |      Time |      Start | Thread                           |
| ---: | --------: | ---------: | -------------------------------- |
| 2.4% | 4m 26.09s |   9m 2.79s | `skyframe-evaluator-execution-3` |
| 1.7% |  3m 9.37s |  30m 7.42s | `skyframe-evaluator-execution-3` |
| 1.6% | 2m 54.84s |  3m 45.39s | `skyframe-evaluator-execution-0` |
| 1.5% | 2m 48.41s | 13m 41.83s | `skyframe-evaluator-execution-0` |
| 1.3% | 2m 30.40s |  24m 1.61s | `skyframe-evaluator-execution-1` |

##### `subprocess.run`

|    % |      Time |      Start | Thread                           |
| ---: | --------: | ---------: | -------------------------------- |
| 2.4% | 4m 25.06s |   9m 3.79s | `skyframe-evaluator-execution-3` |
| 1.7% |  3m 8.75s |  30m 7.91s | `skyframe-evaluator-execution-3` |
| 1.6% | 2m 54.79s |  3m 45.44s | `skyframe-evaluator-execution-0` |
| 1.5% | 2m 47.48s | 13m 42.77s | `skyframe-evaluator-execution-0` |
| 1.3% | 2m 28.40s |  24m 3.61s | `skyframe-evaluator-execution-1` |

##### `ParallelEvaluator.eval`

|     % |       Time |  Start | Thread        |
| ----: | ---------: | -----: | ------------- |
| 99.0% | 38m 35.74s | 35.55s | `Main Thread` |
|  0.6% |     14.92s | 12.24s | `Main Thread` |
|  0.1% |      3.43s | 28.08s | `Main Thread` |
|  0.1% |      1.98s | 31.63s | `Main Thread` |
| <0.1% |    788.1ms | 27.18s | `Main Thread` |

##### `Parallel Evaluator evaluation`

|     % |       Time |  Start | Thread        |
| ----: | ---------: | -----: | ------------- |
| 99.0% | 38m 35.74s | 35.55s | `Main Thread` |
|  0.6% |     14.91s | 12.24s | `Main Thread` |
|  0.1% |      3.43s | 28.08s | `Main Thread` |
|  0.1% |      1.98s | 31.63s | `Main Thread` |
| <0.1% |    787.9ms | 27.18s | `Main Thread` |

##### `buildTargets`

|      % |       Time |  Start | Thread        |
| -----: | ---------: | -----: | ------------- |
| 100.0% | 38m 40.15s | 31.58s | `Main Thread` |

##### `runAnalysisAndExecutionPhase`

|      % |       Time |  Start | Thread        |
| -----: | ---------: | -----: | ------------- |
| 100.0% | 38m 37.29s | 34.11s | `Main Thread` |

##### `skyframeExecutor.evaluateBuildDriverKeys`

|      % |       Time |  Start | Thread        |
| -----: | ---------: | -----: | ------------- |
| 100.0% | 38m 35.75s | 35.54s | `Main Thread` |

##### `Compiling src/google/protobuf/text_format.cc`

|      % |      Time |    Start | Thread                           | Attributes            |
| -----: | --------: | -------: | -------------------------------- | --------------------- |
| 100.0% | 4m 26.53s | 9m 2.78s | `skyframe-evaluator-execution-3` | `mnemonic=CppCompile` |

##### `Compiling src/google/protobuf/compiler/cpp/file.cc`

|      % |     Time |     Start | Thread                           | Attributes            |
| -----: | -------: | --------: | -------------------------------- | --------------------- |
| 100.0% | 3m 9.70s | 30m 7.41s | `skyframe-evaluator-execution-3` | `mnemonic=CppCompile` |

##### `Compiling src/google/protobuf/descriptor.cc [for tool]`

|      % |      Time |     Start | Thread                           | Attributes            |
| -----: | --------: | --------: | -------------------------------- | --------------------- |
| 100.0% | 2m 54.87s | 3m 45.39s | `skyframe-evaluator-execution-0` | `mnemonic=CppCompile` |

##### `Compiling src/google/protobuf/generated_message_reflection.cc [for tool]`

|      % |      Time |      Start | Thread                           | Attributes            |
| -----: | --------: | ---------: | -------------------------------- | --------------------- |
| 100.0% | 2m 48.59s | 13m 41.69s | `skyframe-evaluator-execution-0` | `mnemonic=CppCompile` |

##### `Compiling src/google/protobuf/compiler/cpp/field_generators/enum_field.cc`

|      % |      Time |     Start | Thread                           | Attributes            |
| -----: | --------: | --------: | -------------------------------- | --------------------- |
| 100.0% | 2m 30.57s | 24m 1.46s | `skyframe-evaluator-execution-1` | `mnemonic=CppCompile` |

##### `Compiling src/google/protobuf/compiler/cpp/parse_function_generator.cc`

|      % |      Time |      Start | Thread                           | Attributes            |
| -----: | --------: | ---------: | -------------------------------- | --------------------- |
| 100.0% | 2m 21.78s | 21m 43.75s | `skyframe-evaluator-execution-3` | `mnemonic=CppCompile` |

##### `Compiling upb_generator/minitable/generator.cc [for tool]`

|      % |      Time |      Start | Thread                           | Attributes            |
| -----: | --------: | ---------: | -------------------------------- | --------------------- |
| 100.0% | 2m 17.68s | 11m 29.23s | `skyframe-evaluator-execution-4` | `mnemonic=CppCompile` |

##### `Compiling src/google/protobuf/feature_resolver.cc [for tool]`

|      % |      Time |      Start | Thread                           | Attributes            |
| -----: | --------: | ---------: | -------------------------------- | --------------------- |
| 100.0% | 2m 16.11s | 10m 38.95s | `skyframe-evaluator-execution-0` | `mnemonic=CppCompile` |

##### `Compiling src/google/protobuf/json_enumvalue_options.pb.cc [for tool]`

|      % |      Time |     Start | Thread                           | Attributes            |
| -----: | --------: | --------: | -------------------------------- | --------------------- |
| 100.0% | 2m 14.16s | 8m 58.16s | `skyframe-evaluator-execution-2` | `mnemonic=CppCompile` |

##### `Compiling src/google/protobuf/compiler/cpp/field_generators/cord_field.cc`

|      % |     Time |      Start | Thread                           | Attributes            |
| -----: | -------: | ---------: | -------------------------------- | --------------------- |
| 100.0% | 2m 9.73s | 21m 50.81s | `skyframe-evaluator-execution-1` | `mnemonic=CppCompile` |

##### `Compiling src/google/protobuf/compiler/cpp/message.cc`

|      % |     Time |      Start | Thread                           | Attributes            |
| -----: | -------: | ---------: | -------------------------------- | --------------------- |
| 100.0% | 2m 4.51s | 26m 44.63s | `skyframe-evaluator-execution-3` | `mnemonic=CppCompile` |

##### `Compiling src/google/protobuf/compiler/java/name_resolver.cc`

|      % |     Time |      Start | Thread                           | Attributes            |
| -----: | -------: | ---------: | -------------------------------- | --------------------- |
| 100.0% | 2m 1.96s | 22m 32.71s | `skyframe-evaluator-execution-4` | `mnemonic=CppCompile` |

##### `Compiling upb_generator/minitable/main.cc [for tool]`

|      % |     Time |     Start | Thread                           | Attributes            |
| -----: | -------: | --------: | -------------------------------- | --------------------- |
| 100.0% | 2m 1.48s | 9m 27.58s | `skyframe-evaluator-execution-4` | `mnemonic=CppCompile` |

##### `Compiling src/google/protobuf/generated_message_tctable_gen.cc`

|      % |      Time |      Start | Thread                           | Attributes            |
| -----: | --------: | ---------: | -------------------------------- | --------------------- |
| 100.0% | 1m 56.15s | 11m 12.80s | `skyframe-evaluator-execution-1` | `mnemonic=CppCompile` |

##### `sandbox.createFileSystem`

|    % |  Time |      Start | Thread                           |
| ---: | ----: | ---------: | -------------------------------- |
| 3.5% | 3.27s | 11m 29.30s | `skyframe-evaluator-execution-4` |
| 3.4% | 3.21s | 11m 13.08s | `skyframe-evaluator-execution-1` |
| 3.3% | 3.10s | 11m 13.07s | `skyframe-evaluator-execution-2` |
| 2.8% | 2.66s | 10m 39.23s | `skyframe-evaluator-execution-0` |
| 2.3% | 2.19s | 14m 47.67s | `skyframe-evaluator-execution-4` |

##### `sandbox.filterInputsAndDirsToCreate`

|    % |  Time |      Start | Thread                           |
| ---: | ----: | ---------: | -------------------------------- |
| 4.3% | 2.63s | 10m 39.24s | `skyframe-evaluator-execution-0` |
| 3.5% | 2.13s | 11m 29.30s | `skyframe-evaluator-execution-4` |
| 3.2% | 1.95s |  24m 5.58s | `skyframe-evaluator-execution-2` |
| 3.1% | 1.90s | 11m 13.12s | `skyframe-evaluator-execution-1` |
| 2.9% | 1.79s | 25m 20.28s | `skyframe-evaluator-execution-0` |

##### `trashPath.deleteTree`

|     % |  Time |      Start | Thread         |
| ----: | ----: | ---------: | -------------- |
| 10.6% | 5.27s | 11m 13.91s | `tree-deleter` |
|  6.2% | 3.09s | 11m 30.59s | `tree-deleter` |
|  4.6% | 2.28s | 14m 47.89s | `tree-deleter` |
|  3.2% | 1.61s |  8m 37.98s | `tree-deleter` |
|  3.2% | 1.59s | 11m 19.18s | `tree-deleter` |

##### `download_and_extract`

|     % |  Time |  Start | Thread                                                                 |
| ----: | ----: | -----: | ---------------------------------------------------------------------- |
| 21.6% | 8.84s | 36.18s | `starlark-repository-rules_kotlin-0 (Virtual)`                         |
| 18.7% | 7.62s | 14.16s | `starlark-repository-com_google_protobuf_previous_release-0 (Virtual)` |
| 15.6% | 6.38s | 14.18s | `starlark-repository-com_google_protobuf_v-0 (Virtual)`                |
|  6.1% | 2.50s | 14.15s | `starlark-repository-rules_fuzzing-0 (Virtual)`                        |
|  6.1% | 2.48s | 37.15s | `starlark-repository-rules_go-0 (Virtual)`                             |

##### `16x various events`

|    % |    Time |      Start | Thread                           |
| ---: | ------: | ---------: | -------------------------------- |
| 3.6% | 901.5ms | 36m 36.58s | `skyframe-evaluator-execution-1` |
| 2.4% | 593.8ms | 27m 42.36s | `skyframe-evaluator-execution-1` |
| 2.0% | 485.7ms |  8m 49.65s | `skyframe-evaluator-execution-0` |
| 1.9% | 466.3ms | 34m 34.45s | `skyframe-evaluator-execution-1` |
| 1.6% | 408.1ms | 19m 31.86s | `skyframe-evaluator-execution-0` |

##### `35x various events`

|    % |    Time |      Start | Thread                           |
| ---: | ------: | ---------: | -------------------------------- |
| 4.8% | 733.9ms |   5m 4.97s | `skyframe-evaluator-execution-2` |
| 4.3% | 652.8ms | 28m 34.03s | `skyframe-evaluator-execution-2` |
| 3.6% | 551.8ms |  3m 55.82s | `skyframe-evaluator-execution-2` |
| 2.6% | 390.8ms |  6m 53.45s | `skyframe-evaluator-execution-3` |
| 2.2% | 339.0ms | 19m 24.83s | `skyframe-evaluator-execution-3` |

##### `15x various events`

|    % |    Time |      Start | Thread                           |
| ---: | ------: | ---------: | -------------------------------- |
| 6.7% | 752.7ms | 26m 20.80s | `skyframe-evaluator-execution-4` |
| 5.9% | 655.7ms |  5m 19.07s | `skyframe-evaluator-execution-1` |
| 5.3% | 590.4ms | 27m 50.03s | `skyframe-evaluator-execution-2` |
| 5.0% | 558.8ms | 36m 15.75s | `skyframe-evaluator-execution-4` |
| 4.7% | 522.8ms |  5m 43.71s | `skyframe-evaluator-execution-4` |

##### `2x various events`

|    % |    Time |      Start | Thread                           |
| ---: | ------: | ---------: | -------------------------------- |
| 3.4% | 319.6ms |  9m 27.95s | `skyframe-evaluator-execution-4` |
| 3.3% | 315.4ms | 25m 22.07s | `skyframe-evaluator-execution-0` |
| 3.2% | 303.1ms |   9m 3.48s | `skyframe-evaluator-execution-3` |
| 3.2% | 301.2ms | 17m 26.43s | `skyframe-evaluator-execution-0` |
| 2.9% | 269.7ms | 31m 11.54s | `skyframe-evaluator-execution-1` |

##### `12x various events`

|    % |    Time |      Start | Thread                           |
| ---: | ------: | ---------: | -------------------------------- |
| 7.3% | 686.4ms | 37m 49.58s | `skyframe-evaluator-execution-1` |
| 7.1% | 667.6ms |   6m 8.58s | `skyframe-evaluator-execution-3` |
| 6.4% | 598.4ms | 20m 45.81s | `skyframe-evaluator-execution-3` |
| 4.8% | 455.1ms | 11m 28.85s | `skyframe-evaluator-execution-4` |
| 4.3% | 405.7ms | 15m 49.00s | `skyframe-evaluator-execution-2` |

##### `@@rules_kotlin+`

|      % |  Time |  Start | Thread                 |
| -----: | ----: | -----: | ---------------------- |
| 100.0% | 9.23s | 36.18s | `skyframe-evaluator-6` |
|  <0.1% | 2.0µs | 36.18s | `skyframe-evaluator-6` |

##### `@@com_google_protobuf_previous_release+`

|     % |    Time |  Start | Thread                            |
| ----: | ------: | -----: | --------------------------------- |
| 97.3% |   8.22s | 13.57s | `skyframe-evaluator-memoizing-10` |
|  2.7% | 230.6ms | 21.79s | `skyframe-evaluator-memoizing-23` |
| <0.1% |  14.0µs | 12.70s | `skyframe-evaluator-memoizing-9`  |

##### `sandbox.createInputs`

|     % |    Time |      Start | Thread                           |
| ----: | ------: | ---------: | -------------------------------- |
| 12.1% | 985.3ms | 11m 15.18s | `skyframe-evaluator-execution-2` |
| 10.0% | 810.6ms | 11m 31.75s | `skyframe-evaluator-execution-4` |
|  8.5% | 689.3ms | 17m 28.73s | `skyframe-evaluator-execution-3` |
|  8.3% | 679.2ms | 14m 49.18s | `skyframe-evaluator-execution-4` |
|  7.3% | 597.2ms | 11m 15.68s | `skyframe-evaluator-execution-1` |

##### `fetching: repository @@rules_kotlin+`

|     % |    Time |  Start | Thread                                              |
| ----: | ------: | -----: | --------------------------------------------------- |
| 95.5% |   7.63s | 36.18s | `downloads[repository @@rules_kotlin+]-0 (Virtual)` |
|  4.5% | 360.2ms | 45.02s | `downloads[repository @@rules_kotlin+]-0 (Virtual)` |
| <0.1% |   1.3ms | 45.40s | `downloads[repository @@rules_kotlin+]-0 (Virtual)` |

##### `@@com_google_protobuf_v25+`

|     % |    Time |  Start | Thread                            |
| ----: | ------: | -----: | --------------------------------- |
| 94.0% |   6.95s | 13.67s | `skyframe-evaluator-memoizing-25` |
|  3.2% | 239.2ms | 20.82s | `skyframe-evaluator-memoizing-21` |
|  0.8% |  55.8ms | 20.64s | `skyframe-evaluator-memoizing-29` |
|  0.7% |  49.0ms | 20.77s | `skyframe-evaluator-memoizing-21` |
|  0.6% |  43.9ms | 13.63s | `skyframe-evaluator-memoizing-25` |

##### `download`

|     % |    Time |  Start | Thread                                                               |
| ----: | ------: | -----: | -------------------------------------------------------------------- |
| 28.7% |   1.99s | 37.75s | `starlark-repository-rules_buf++buf+rules_buf_toolchain-0 (Virtual)` |
| 11.8% | 819.4ms | 39.74s | `starlark-repository-rules_buf++buf+rules_buf_toolchain-0 (Virtual)` |
| 10.7% | 742.6ms | 39.83s | `module-extension-@@rules_go+//go:extensions.bzl%go_sd-0 (Virtual)`  |
|  9.7% | 669.6ms | 40.56s | `starlark-repository-rules_buf++buf+rules_buf_toolchain-0 (Virtual)` |
|  7.7% | 536.5ms | 37.47s | `starlark-repository-bazel_lib-0 (Virtual)`                          |

##### `2x trashPath.deleteTree`

|    % |    Time |      Start | Thread         |
| ---: | ------: | ---------: | -------------- |
| 5.3% | 357.9ms | 24m 35.98s | `tree-deleter` |
| 4.3% | 288.7ms | 22m 26.91s | `tree-deleter` |
| 4.1% | 275.9ms |  21m 0.47s | `tree-deleter` |
| 4.1% | 275.0ms | 37m 32.30s | `tree-deleter` |
| 3.9% | 261.2ms |  3m 50.42s | `tree-deleter` |

##### `3x various events`

|    % |    Time |      Start | Thread                           |
| ---: | ------: | ---------: | -------------------------------- |
| 4.9% | 303.9ms | 23m 18.56s | `skyframe-evaluator-execution-0` |
| 4.7% | 294.0ms | 12m 54.07s | `skyframe-evaluator-execution-2` |
| 4.1% | 252.9ms | 22m 18.98s | `skyframe-evaluator-execution-0` |
| 3.8% | 238.2ms | 23m 59.63s | `skyframe-evaluator-execution-1` |
| 3.8% | 236.3ms | 12m 54.13s | `skyframe-evaluator-execution-0` |

##### `4x various events`

|    % |    Time |      Start | Thread                           |
| ---: | ------: | ---------: | -------------------------------- |
| 6.8% | 419.3ms | 22m 19.56s | `skyframe-evaluator-execution-0` |
| 6.6% | 405.8ms | 24m 34.39s | `skyframe-evaluator-execution-4` |
| 6.1% | 374.9ms | 11m 12.59s | `skyframe-evaluator-execution-2` |
| 6.0% | 366.4ms | 11m 12.59s | `skyframe-evaluator-execution-1` |
| 5.8% | 355.6ms | 23m 19.18s | `skyframe-evaluator-execution-0` |

##### `sandbox.createDirectories`

|     % |    Time |      Start | Thread                           |
| ----: | ------: | ---------: | -------------------------------- |
| 21.8% |   1.17s | 14m 48.01s | `skyframe-evaluator-execution-4` |
| 13.7% | 734.6ms | 11m 14.44s | `skyframe-evaluator-execution-2` |
| 12.3% | 661.2ms | 11m 15.02s | `skyframe-evaluator-execution-1` |
|  9.9% | 535.0ms | 31m 15.33s | `skyframe-evaluator-execution-4` |
|  7.9% | 427.6ms |  4m 29.96s | `skyframe-evaluator-execution-2` |

##### `9x various events`

|     % |    Time |      Start | Thread                           |
| ----: | ------: | ---------: | -------------------------------- |
| 11.8% | 627.9ms |  31m 9.60s | `skyframe-evaluator-execution-1` |
| 10.0% | 536.0ms | 14m 47.14s | `skyframe-evaluator-execution-4` |
|  8.2% | 436.1ms |  28m 3.90s | `skyframe-evaluator-execution-0` |
|  7.3% | 392.4ms | 30m 33.12s | `skyframe-evaluator-execution-0` |
|  7.1% | 381.7ms |  13m 8.80s | `skyframe-evaluator-execution-1` |

##### `3x trashPath.deleteTree`

|    % |    Time |      Start | Thread         |
| ---: | ------: | ---------: | -------------- |
| 5.3% | 233.9ms | 30m 33.92s | `tree-deleter` |
| 4.8% | 214.3ms | 38m 53.11s | `tree-deleter` |
| 4.7% | 208.3ms | 36m 19.42s | `tree-deleter` |
| 4.4% | 193.6ms | 34m 36.90s | `tree-deleter` |
| 4.1% | 183.0ms | 17m 30.74s | `tree-deleter` |

##### `4x trashPath.deleteTree`

|    % |    Time |      Start | Thread         |
| ---: | ------: | ---------: | -------------- |
| 7.7% | 323.4ms | 33m 57.61s | `tree-deleter` |
| 7.3% | 308.5ms | 16m 47.50s | `tree-deleter` |
| 6.9% | 292.1ms |  20m 3.43s | `tree-deleter` |
| 5.8% | 242.6ms | 35m 10.49s | `tree-deleter` |
| 5.5% | 233.4ms | 35m 12.93s | `tree-deleter` |

##### `@@rules_buf++buf+rules_buf_toolchains`

|      % |  Time |  Start | Thread                 |
| -----: | ----: | -----: | ---------------------- |
| 100.0% | 3.91s | 37.33s | `skyframe-evaluator-9` |
|  <0.1% | 9.0µs | 36.22s | `skyframe-evaluator-9` |

##### `fetching: repository @@rules_buf++buf+rules_buf_toolchains`

|     % |    Time |  Start | Thread                                                                    |
| ----: | ------: | -----: | ------------------------------------------------------------------------- |
| 51.0% |   1.99s | 37.75s | `downloads[repository @@rules_buf++buf+rules_buf_toolchains]-0 (Virtual)` |
| 21.0% | 818.6ms | 39.74s | `downloads[repository @@rules_buf++buf+rules_buf_toolchains]-0 (Virtual)` |
| 17.1% | 668.2ms | 40.56s | `downloads[repository @@rules_buf++buf+rules_buf_toolchains]-0 (Virtual)` |
| 10.8% | 422.2ms | 37.33s | `downloads[repository @@rules_buf++buf+rules_buf_toolchains]-0 (Virtual)` |

##### `fetching: repository @@com_google_protobuf_previous_release+`

|      % |  Time |  Start | Thread                                                                      |
| -----: | ----: | -----: | --------------------------------------------------------------------------- |
| 100.0% | 3.85s | 14.22s | `downloads[repository @@com_google_protobuf_previous_release+]-0 (Virtual)` |

##### `extracting: repository @@com_google_protobuf_previous_release+`

|      % |  Time |  Start | Thread                                                                 |
| -----: | ----: | -----: | ---------------------------------------------------------------------- |
| 100.0% | 3.70s | 18.07s | `starlark-repository-com_google_protobuf_previous_release-0 (Virtual)` |

##### `Extracting Bazel binary`

|      % |  Time | Start | Thread        |
| -----: | ----: | ----: | ------------- |
| 100.0% | 3.70s |   0ms | `Main Thread` |

##### `fetching: repository @@com_google_protobuf_v25+`

|      % |  Time |  Start | Thread                                                         |
| -----: | ----: | -----: | -------------------------------------------------------------- |
| 100.0% | 3.39s | 14.25s | `downloads[repository @@com_google_protobuf_v25+]-0 (Virtual)` |

##### `7x various events`

|     % |    Time |      Start | Thread                           |
| ----: | ------: | ---------: | -------------------------------- |
| 15.2% | 471.7ms |  4m 29.49s | `skyframe-evaluator-execution-2` |
| 12.2% | 378.4ms | 17m 24.80s | `skyframe-evaluator-execution-4` |
|  7.9% | 245.5ms | 25m 55.11s | `skyframe-evaluator-execution-2` |
|  7.1% | 220.5ms |  6m 12.83s | `skyframe-evaluator-execution-2` |
|  6.7% | 208.6ms |  28m 3.58s | `skyframe-evaluator-execution-0` |

##### `32x various events`

|     % |    Time |      Start | Thread                           |
| ----: | ------: | ---------: | -------------------------------- |
| 34.1% | 901.1ms |  5m 19.20s | `skyframe-evaluator-execution-4` |
| 33.1% | 872.7ms | 17m 42.33s | `skyframe-evaluator-execution-3` |
| 17.5% | 462.1ms |  17m 3.87s | `skyframe-evaluator-execution-0` |
| 15.3% | 404.1ms |  1m 50.36s | `skyframe-evaluator-execution-2` |

##### `13x various events`

|     % |    Time |      Start | Thread                           |
| ----: | ------: | ---------: | -------------------------------- |
| 21.3% | 538.8ms | 28m 29.10s | `skyframe-evaluator-execution-1` |
| 16.9% | 426.6ms |  6m 21.18s | `skyframe-evaluator-execution-3` |
| 16.1% | 407.3ms | 13m 58.55s | `skyframe-evaluator-execution-2` |
| 12.4% | 312.7ms | 20m 18.75s | `skyframe-evaluator-execution-4` |
| 11.0% | 277.1ms |  9m 26.27s | `skyframe-evaluator-execution-4` |

##### `5x various events`

|     % |    Time |      Start | Thread                           |
| ----: | ------: | ---------: | -------------------------------- |
| 22.2% | 556.6ms | 10m 38.69s | `skyframe-evaluator-execution-0` |
| 12.2% | 304.7ms |  9m 22.99s | `skyframe-evaluator-execution-1` |
| 11.8% | 296.8ms |  32m 6.18s | `skyframe-evaluator-execution-0` |
|  7.2% | 180.2ms |  8m 32.19s | `skyframe-evaluator-execution-3` |
|  6.7% | 168.7ms | 22m 24.91s | `skyframe-evaluator-execution-2` |

##### `36x various events`

|     % |    Time |      Start | Thread                           |
| ----: | ------: | ---------: | -------------------------------- |
| 35.0% | 813.8ms | 16m 53.54s | `skyframe-evaluator-execution-0` |
| 15.4% | 356.8ms |  1m 22.00s | `skyframe-evaluator-execution-2` |
| 10.5% | 244.7ms |  1m 33.13s | `skyframe-evaluator-execution-2` |
|  9.5% | 220.9ms |  1m 48.62s | `skyframe-evaluator-execution-1` |
|  9.0% | 209.0ms |  1m 25.27s | `skyframe-evaluator-execution-3` |

##### `11x various events`

|     % |    Time |      Start | Thread                           |
| ----: | ------: | ---------: | -------------------------------- |
| 34.8% | 798.9ms | 13m 29.20s | `skyframe-evaluator-execution-3` |
| 17.3% | 396.6ms |  18m 5.32s | `skyframe-evaluator-execution-3` |
| 15.6% | 357.3ms | 17m 48.47s | `skyframe-evaluator-execution-1` |
| 13.5% | 310.0ms |  8m 11.46s | `skyframe-evaluator-execution-2` |
| 10.2% | 234.6ms | 16m 56.77s | `skyframe-evaluator-execution-0` |

##### `10x various events`

|     % |    Time |      Start | Thread                           |
| ----: | ------: | ---------: | -------------------------------- |
| 34.9% | 792.6ms | 33m 21.72s | `skyframe-evaluator-execution-3` |
| 22.5% | 510.9ms | 13m 41.18s | `skyframe-evaluator-execution-0` |
| 19.6% | 445.2ms | 29m 40.92s | `skyframe-evaluator-execution-0` |
| 12.0% | 271.8ms | 27m 22.55s | `skyframe-evaluator-execution-0` |
|  7.7% | 174.8ms | 17m 36.03s | `skyframe-evaluator-execution-0` |

##### `8x various events`

|     % |    Time |      Start | Thread                           |
| ----: | ------: | ---------: | -------------------------------- |
| 22.1% | 456.6ms | 23m 26.30s | `skyframe-evaluator-execution-0` |
| 19.3% | 400.5ms | 35m 39.80s | `skyframe-evaluator-execution-4` |
| 15.2% | 313.7ms |  8m 17.18s | `skyframe-evaluator-execution-4` |
| 12.8% | 264.4ms | 29m 51.08s | `skyframe-evaluator-execution-1` |
|  9.6% | 198.7ms | 18m 14.62s | `skyframe-evaluator-execution-4` |

##### `34x various events`

|     % |    Time |      Start | Thread                           |
| ----: | ------: | ---------: | -------------------------------- |
| 36.7% | 753.8ms | 29m 14.24s | `skyframe-evaluator-execution-2` |
| 23.7% | 486.4ms | 35m 10.56s | `skyframe-evaluator-execution-4` |
| 22.1% | 454.6ms |  6m 31.06s | `skyframe-evaluator-execution-4` |
| 17.5% | 358.6ms | 38m 52.97s | `skyframe-evaluator-execution-2` |

##### `330x various events`

|      % |  Time |     Start | Thread                           |
| -----: | ----: | --------: | -------------------------------- |
| 100.0% | 1.87s | 1m 41.44s | `skyframe-evaluator-execution-2` |

### Count

Thread spans with the most occurrences recorded.

|     % | Count | Span                                    |
| ----: | ----: | --------------------------------------- |
| 42.4% | 9,983 | `Worker metrics collection`             |
|  4.8% | 1,127 | `Action.execute`                        |
|  3.5% |   823 | `trashPath.deleteTree`                  |
|  3.1% |   721 | `Resources acquired`                    |
|  3.0% |   707 | `subprocess.run`                        |
|  2.4% |   569 | `actuallyCompleteAction`                |
|  2.4% |   566 | `action.prepare`                        |
|  2.4% |   564 | `checkOutputs`                          |
|  2.4% |   564 | `postprocessing.run`                    |
|  2.4% |   560 | `outputService.finalizeAction`          |
|  1.2% |   287 | `sandbox.createFileSystem`              |
|  1.1% |   255 | `sandbox.filterInputsAndDirsToCreate`   |
|  0.9% |   216 | `16x various events`                    |
|  0.8% |   180 | `sandbox.createInputs`                  |
|  0.8% |   177 | `sandbox.populateInputsAndDirsToCreate` |
|  0.7% |   174 | `sandbox.createDirectories`             |
|  0.7% |   163 | `AbstractSpawnStrategy.getInputMapping` |
|  0.7% |   163 | `context.prefetchInputs`                |
|  0.7% |   161 | `sandbox.copyOutputs`                   |
|  0.7% |   161 | `sandbox.delete`                        |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % | Count | Span                                                                                  |
| ----: | ----: | ------------------------------------------------------------------------------------- |
| 42.4% | 9,983 | `Worker metrics collection`                                                           |
|  4.8% | 1,127 | `Action.execute`                                                                      |
|  3.1% |   721 | `Resources acquired`                                                                  |
|  3.0% |   707 | `subprocess.run`                                                                      |
|  2.4% |   569 | `actuallyCompleteAction`                                                              |
|  2.4% |   566 | `action.prepare`                                                                      |
|  2.4% |   564 | `checkOutputs`                                                                        |
|  2.4% |   564 | `postprocessing.run`                                                                  |
|  2.4% |   560 | `outputService.finalizeAction`                                                        |
|  0.7% |   163 | `AbstractSpawnStrategy.getInputMapping`                                               |
|  0.7% |   163 | `context.prefetchInputs`                                                              |
|  0.5% |   107 | `discoverInputs`                                                                      |
|  0.1% |    33 | `Symlinking virtual headers for //src/google/protobuf:protobuf_lite`                  |
|  0.1% |    33 | `Symlinking virtual headers for //src/google/protobuf:protobuf_lite [for tool]`       |
|  0.1% |    32 | `Symlinking virtual headers for //src/google/protobuf:protobuf`                       |
|  0.1% |    32 | `Symlinking virtual headers for //src/google/protobuf:protobuf [for tool]`            |
|  0.1% |    17 | `Symlinking virtual headers for //src/google/protobuf/compiler/csharp:csharp`         |
|  0.1% |    15 | `Symlinking virtual headers for //src/google/protobuf/compiler/objectivec:objectivec` |
|  0.1% |    14 | `Symlinking virtual headers for //src/google/protobuf/compiler/cpp:cpp`               |
|  0.1% |    13 | `discovery`                                                                           |

##### Other

|     % | Count | Span                            |
| ----: | ----: | ------------------------------- |
|  0.9% |   216 | `16x various events`            |
|  0.5% |   123 | `35x various events`            |
|  0.4% |    98 | `2x various events`             |
|  0.3% |    78 | `3x various events`             |
|  0.2% |    43 | `12x various events`            |
|  0.1% |    35 | `15x various events`            |
|  0.1% |    27 | `4x various events`             |
|  0.1% |    21 | `7x various events`             |
|  0.1% |    19 | `9x various events`             |
|  0.1% |    19 | `ParallelEvaluator.eval`        |
|  0.1% |    15 | `execute`                       |
|  0.1% |    14 | `5x various events`             |
|  0.1% |    12 | `Parallel Evaluator evaluation` |
| <0.1% |    10 | `6x various events`             |
| <0.1% |    10 | `8x various events`             |
| <0.1% |     8 | `13x various events`            |
| <0.1% |     8 | `36x various events`            |
| <0.1% |     6 | `10x various events`            |
| <0.1% |     6 | `11x various events`            |
| <0.1% |     5 | `14x various events`            |

##### I/O

|     % | Count | Span                                    |
| ----: | ----: | --------------------------------------- |
|  3.5% |   823 | `trashPath.deleteTree`                  |
|  1.2% |   287 | `sandbox.createFileSystem`              |
|  1.1% |   255 | `sandbox.filterInputsAndDirsToCreate`   |
|  0.8% |   180 | `sandbox.createInputs`                  |
|  0.8% |   177 | `sandbox.populateInputsAndDirsToCreate` |
|  0.7% |   174 | `sandbox.createDirectories`             |
|  0.7% |   161 | `sandbox.copyOutputs`                   |
|  0.7% |   161 | `sandbox.delete`                        |
|  0.7% |   161 | `sandbox.verifyPostCondition`           |
|  0.4% |    94 | `2x trashPath.deleteTree`               |
|  0.2% |    44 | `4x trashPath.deleteTree`               |
|  0.2% |    43 | `3x trashPath.deleteTree`               |
|  0.1% |    26 | `download_and_extract`                  |
|  0.1% |    25 | `5x trashPath.deleteTree`               |
|  0.1% |    21 | `6x trashPath.deleteTree`               |
|  0.1% |    18 | `download`                              |
| <0.1% |    11 | `8x trashPath.deleteTree`               |
| <0.1% |    11 | `9x trashPath.deleteTree`               |
| <0.1% |    11 | `@@com_google_protobuf_v25+`            |
| <0.1% |    10 | `10x trashPath.deleteTree`              |

## Longest async spans

Spans of operations that stay pending while threads do other work. Async spans overlap one another, so their times can sum to more than the trace's duration.

### Elapsed time

Async spans with the most time elapsed from start to end.

|      Time | Count |      Mean |       Max | Span                                                                          |
| --------: | ----: | --------: | --------: | ----------------------------------------------------------------------------- |
| 4m 26.54s |     1 | 4m 26.54s | 4m 26.54s | `action 'Compiling src/google/protobuf/text_format.cc'`                       |
|    17.76s |     1 |    17.76s |    17.76s | `action 'Linking protoc'`                                                     |
|     5.06s |     1 |     5.06s |     5.06s | `action 'Linking src/google/protobuf/libprotobuf.a'`                          |
|    18.5ms |     1 |    18.5ms |    18.5ms | `action 'Symlinking virtual headers for //src/google/protobuf:arena_cleanup'` |
|    10.4ms |     1 |    10.4ms |    10.4ms | `runfiles for //:protoc`                                                      |

#### Threads

Threads with the largest contribution to each span's elapsed time.

##### `action 'Compiling src/google/protobuf/text_format.cc'`

|      % |      Time | Count |      Mean |       Max | Thread          |
| -----: | --------: | ----: | --------: | --------: | --------------- |
| 100.0% | 4m 26.54s |     1 | 4m 26.54s | 4m 26.54s | `Critical Path` |

##### `action 'Linking protoc'`

|      % |   Time | Count |   Mean |    Max | Thread          |
| -----: | -----: | ----: | -----: | -----: | --------------- |
| 100.0% | 17.76s |     1 | 17.76s | 17.76s | `Critical Path` |

##### `action 'Linking src/google/protobuf/libprotobuf.a'`

|      % |  Time | Count |  Mean |   Max | Thread          |
| -----: | ----: | ----: | ----: | ----: | --------------- |
| 100.0% | 5.06s |     1 | 5.06s | 5.06s | `Critical Path` |

##### `action 'Symlinking virtual headers for //src/google/protobuf:arena_cleanup'`

|      % |   Time | Count |   Mean |    Max | Thread          |
| -----: | -----: | ----: | -----: | -----: | --------------- |
| 100.0% | 18.5ms |     1 | 18.5ms | 18.5ms | `Critical Path` |

##### `runfiles for //:protoc`

|      % |   Time | Count |   Mean |    Max | Thread          |
| -----: | -----: | ----: | -----: | -----: | --------------- |
| 100.0% | 10.4ms |     1 | 10.4ms | 10.4ms | `Critical Path` |

#### Longest instances

Instances of each span with the most time.

##### `action 'Compiling src/google/protobuf/text_format.cc'`

|      % |      Time |    Start | Thread          |
| -----: | --------: | -------: | --------------- |
| 100.0% | 4m 26.54s | 9m 2.76s | `Critical Path` |

##### `action 'Linking protoc'`

|      % |   Time |      Start | Thread          |
| -----: | -----: | ---------: | --------------- |
| 100.0% | 17.76s | 38m 53.19s | `Critical Path` |

##### `action 'Linking src/google/protobuf/libprotobuf.a'`

|      % |  Time |      Start | Thread          |
| -----: | ----: | ---------: | --------------- |
| 100.0% | 5.06s | 17m 43.41s | `Critical Path` |

##### `action 'Symlinking virtual headers for //src/google/protobuf:arena_cleanup'`

|      % |   Time |  Start | Thread          |
| -----: | -----: | -----: | --------------- |
| 100.0% | 18.5ms | 57.23s | `Critical Path` |

##### `runfiles for //:protoc`

|      % |   Time |      Start | Thread          |
| -----: | -----: | ---------: | --------------- |
| 100.0% | 10.4ms | 39m 10.96s | `Critical Path` |

### Count

Async spans with the most occurrences recorded.

|     % | Count | Span                                                                          |
| ----: | ----: | ----------------------------------------------------------------------------- |
| 20.0% |     1 | `action 'Compiling src/google/protobuf/text_format.cc'`                       |
| 20.0% |     1 | `action 'Linking protoc'`                                                     |
| 20.0% |     1 | `action 'Linking src/google/protobuf/libprotobuf.a'`                          |
| 20.0% |     1 | `action 'Symlinking virtual headers for //src/google/protobuf:arena_cleanup'` |
| 20.0% |     1 | `runfiles for //:protoc`                                                      |

## Most frequent instants

### Count

Instants with the most occurrences recorded.

#### Categories

Categories accounting for at least 1.0% of instants.

##### Compilation

|     % | Count | Instant                                          |
| ----: | ----: | ------------------------------------------------ |
| 20.0% |     1 | `Complete build`                                 |
| 20.0% |     1 | `Evaluate target patterns`                       |
| 20.0% |     1 | `Finishing`                                      |
| 20.0% |     1 | `Initialize command`                             |
| 20.0% |     1 | `Load, analyze dependencies and build artifacts` |

#### Threads

Threads with the largest contribution to each instant's count.

##### `Complete build`

|      % | Count | Thread        |
| -----: | ----: | ------------- |
| 100.0% |     1 | `Main Thread` |

##### `Evaluate target patterns`

|      % | Count | Thread        |
| -----: | ----: | ------------- |
| 100.0% |     1 | `Main Thread` |

##### `Finishing`

|      % | Count | Thread        |
| -----: | ----: | ------------- |
| 100.0% |     1 | `Main Thread` |

##### `Initialize command`

|      % | Count | Thread        |
| -----: | ----: | ------------- |
| 100.0% |     1 | `Main Thread` |

##### `Load, analyze dependencies and build artifacts`

|      % | Count | Thread        |
| -----: | ----: | ------------- |
| 100.0% |     1 | `Main Thread` |

## Gauges

Gauges with the most readings. Means are weighted by how long each level lasted.

| Gauge                             | Readings |                    Min |     Mean |                    Max |    First |     Last | Trend                  |
| --------------------------------- | -------: | ---------------------: | -------: | ---------------------: | -------: | -------: | ---------------------- |
| `action count action`             |   11,582 |            0 at 35.75s |    4.866 |            5 at 57.55s |      0.3 |        0 | `████████████████████` |
| `action count local action cache` |   11,582 |            0 at 35.55s |   <0.001 |    0.175 at 31m 13.95s |        0 |        0 | `▁▁▁▁▄▁▁▁▇▁▁▃▁▆▁█▁▁▁▁` |
| `action count (local)`            |   11,473 |        0 at 39m 10.95s |    4.883 |            5 at 57.55s |     4.77 |        0 | `████████████████████` |
| `CPU usage (Bazel)`               |    2,342 |         0 at 6m 31.66s |    0.242 |        5.038 at 50.66s |    2.325 |    0.476 | `█▂▄▂▃▄▃▃▃▃▂▃▃▄▂▃▃▃▂▃` |
| `CPU usage (total)`               |    2,342 |    1.138 at 39m 11.66s |    9.435 |       10 at 18m 19.66s |    2.981 |    1.138 | `████████████████████` |
| `Memory usage (Bazel)`            |    2,342 | 61.8 MiB at 39m 11.66s |  240 MiB |   395 MiB at 3m 49.66s | 71.8 MiB | 61.8 MiB | `██▆███▅▅▅▅▅▅▅▅▅▅▅▅▅▅` |
| `Memory usage (total)`            |    2,342 |    1 GiB at 39m 11.66s | 5.75 GiB | 7.33 GiB at 16m 22.66s | 1.43 GiB |    1 GiB | `▄▆▇█▇▇▇██▇▇█▇██▇▇▇▇█` |
| `Network Down usage (total)`      |    2,342 |            0 at 12.66s |    0.503 |      195.152 at 40.66s |   <0.001 |        0 | `█▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁` |
| `System load average`             |    2,342 |    3.254 at 39m 11.66s |   15.643 |    22.854 at 6m 51.66s |     6.35 |    3.254 | `▄▅▆█▇▇▇▆▆▅▅▆▇▇▆▆▆▅▅▆` |
| `Network Up usage (total)`        |    2,339 |            0 at 18.66s |    0.002 |        0.351 at 23.66s |    0.134 |        0 | `█▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁` |
