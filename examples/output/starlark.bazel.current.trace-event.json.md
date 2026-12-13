# Trace

Recorded 23,560 events over 39m 55.68s.

| Category                 |      % |       Time |  Count |
| ------------------------ | -----: | ---------: | -----: |
| Compilation              | 478.6% |     3h 11m | 17,791 |
| Other                    | 103.9% | 41m 28.35s |    799 |
| I/O                      |  14.2% |  5m 39.12s |  3,813 |
| Garbage collection pause |   1.4% |     33.19s |     73 |
| Script                   |   0.8% |     19.39s |  1,079 |
| Parsing                  |  <0.1% |    573.4ms |      5 |

Threads run concurrently, so percentages can sum to more than 100%.

## Threads

Threads with the most time in spans.

|     % |       Time |  Count | Thread                                                  |
| ----: | ---------: | -----: | ------------------------------------------------------- |
| 99.9% | 39m 53.96s |    309 | `Main Thread`                                           |
| 97.5% | 38m 55.25s |  1,754 | `skyframe-evaluator-execution-4`                        |
| 97.2% | 38m 47.48s |  1,201 | `skyframe-evaluator-execution-2`                        |
| 96.9% | 38m 41.68s |  2,184 | `skyframe-evaluator-execution-0`                        |
| 96.8% | 38m 39.20s |  1,898 | `skyframe-evaluator-execution-1`                        |
| 95.9% | 38m 16.90s |  2,410 | `skyframe-evaluator-execution-3`                        |
|  1.6% |     38.06s |  1,073 | `tree-deleter`                                          |
|  1.4% |     33.19s |     73 | `Garbage Collector`                                     |
|  0.4% |     10.41s |     60 | `skyframe-evaluator-memoizing-4`                        |
|  0.3% |      7.04s |      7 | `starlark-repository-com_google_protobuf_v-0 (Virtual)` |
|  0.3% |      6.57s | 10,156 | `collect-local-resources`                               |
|  0.3% |      6.17s |     52 | `skyframe-evaluator-9`                                  |
|  0.2% |      5.54s |     23 | `skyframe-evaluator-memoizing-30`                       |
|  0.2% |      5.44s |     20 | `skyframe-evaluator-memoizing-0`                        |
|  0.2% |      5.28s |     25 | `skyframe-evaluator-memoizing-21`                       |
|  0.2% |      4.98s |     25 | `skyframe-evaluator-memoizing-3`                        |
|  0.2% |      4.93s |     24 | `skyframe-evaluator-memoizing-26`                       |
|  0.2% |      4.89s |      8 | `starlark-repository-rules_kotlin-0 (Virtual)`          |
|  0.2% |      4.73s |     33 | `skyframe-evaluator-memoizing-8`                        |
|  0.2% |      4.66s |     21 | `skyframe-evaluator-memoizing-9`                        |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

Thread spans with the most time, excluding child spans.

|      % |       Time |  Count |     Mean |        Max | Span                                  |
| -----: | ---------: | -----: | -------: | ---------: | ------------------------------------- |
| 473.8% |      3h 9m |    755 |   15.03s |  9m 11.01s | `subprocess.run`                      |
|  99.4% | 39m 41.93s |     13 | 3m 3.23s | 39m 18.80s | `Parallel Evaluator evaluation`       |
|   1.9% |     45.48s |    268 |  169.7ms |      2.25s | `sandbox.filterInputsAndDirsToCreate` |
|   1.5% |     34.85s |    760 |   45.9ms |    444.0ms | `Resources acquired`                  |
|   1.4% |     33.19s |     73 |  454.7ms |      3.21s | `minor GC`                            |
|   1.1% |     27.34s |  1,106 |   24.7ms |    968.6ms | `Action.execute`                      |
|   0.9% |     21.49s |    243 |   88.4ms |    482.6ms | `16x various events`                  |
|   0.7% |     17.35s |    129 |  134.5ms |    908.1ms | `35x various events`                  |
|   0.6% |     13.99s |    833 |   16.8ms |      1.60s | `trashPath.deleteTree`                |
|   0.6% |     13.49s |     25 |  539.6ms |      3.90s | `download_and_extract`                |
|   0.5% |     11.78s |     46 |  256.0ms |    595.1ms | `12x various events`                  |
|   0.3% |      7.52s |     11 |  683.8ms |      7.14s | `@@com_google_protobuf_v25+`          |
|   0.3% |      7.12s |     20 |  356.0ms |    709.7ms | `15x various events`                  |
|   0.3% |      6.95s |    288 |   24.1ms |    575.9ms | `sandbox.createFileSystem`            |
|   0.3% |      6.58s |     74 |   89.0ms |    460.9ms | `3x various events`                   |
|   0.3% |      6.57s | 10,156 |    0.6ms |    740.3ms | `Worker metrics collection`           |
|   0.3% |      6.23s |     21 |  296.5ms |    594.8ms | `13x various events`                  |
|   0.3% |      6.04s |      1 |    6.04s |      6.04s | `Launch Blaze`                        |
|   0.2% |      4.92s |      2 |    2.46s |      4.92s | `@@rules_kotlin+`                     |
|   0.2% |      4.57s |     20 |  228.4ms |    470.3ms | `4x various events`                   |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|      % |    Time |  Count |    Mean |       Max | Span                                       |
| -----: | ------: | -----: | ------: | --------: | ------------------------------------------ |
| 473.8% |   3h 9m |    755 |  15.03s | 9m 11.01s | `subprocess.run`                           |
|   1.5% |  34.85s |    760 |  45.9ms |   444.0ms | `Resources acquired`                       |
|   1.1% |  27.34s |  1,106 |  24.7ms |   968.6ms | `Action.execute`                           |
|   0.3% |   6.57s | 10,156 |   0.6ms |   740.3ms | `Worker metrics collection`                |
|   0.3% |   6.04s |      1 |   6.04s |     6.04s | `Launch Blaze`                             |
|   0.1% |   3.49s |    541 |   6.4ms |     2.18s | `actuallyCompleteAction`                   |
|   0.1% |   2.17s |    539 |   4.0ms |   474.3ms | `postprocessing.run`                       |
|   0.1% |   2.11s |    538 |   3.9ms |   496.6ms | `checkOutputs`                             |
|  <0.1% | 641.7ms |    541 |   1.2ms |   472.2ms | `action.prepare`                           |
|  <0.1% | 632.7ms |    125 |   5.1ms |   351.1ms | `discoverInputs`                           |
|  <0.1% | 463.6ms |      1 | 463.6ms |   463.6ms | `compute repo spec: rules_cc@0.2.18`       |
|  <0.1% | 451.2ms |      1 | 451.2ms |   451.2ms | `compute repo spec: rules_proto@7.1.0`     |
|  <0.1% | 440.2ms |      1 | 440.2ms |   440.2ms | `compute repo spec: apple_support@2.5.2`   |
|  <0.1% | 436.7ms |      1 | 436.7ms |   436.7ms | `compute repo spec: abseil-cpp@20250814.1` |
|  <0.1% | 423.2ms |      1 | 423.2ms |   423.2ms | `compute repo spec: rules_license@1.0.0`   |
|  <0.1% | 384.9ms |      1 | 384.9ms |   384.9ms | `compute repo spec: rules_python@2.3.0`    |
|  <0.1% | 378.1ms |      1 | 378.1ms |   378.1ms | `compute repo spec: rules_pkg@1.0.1`       |
|  <0.1% | 349.5ms |      1 | 349.5ms |   349.5ms | `compute repo spec: rules_rust@0.69.0`     |
|  <0.1% | 337.4ms |      1 | 337.4ms |   337.4ms | `compute repo spec: zlib@1.3.1.bcr.5`      |
|  <0.1% | 327.5ms |      1 | 327.5ms |   327.5ms | `compute repo spec: jsoncpp@1.9.6.bcr.2`   |

##### Other

|     % |       Time | Count |     Mean |        Max | Span                            |
| ----: | ---------: | ----: | -------: | ---------: | ------------------------------- |
| 99.4% | 39m 41.93s |    13 | 3m 3.23s | 39m 18.80s | `Parallel Evaluator evaluation` |
|  0.9% |     21.49s |   243 |   88.4ms |    482.6ms | `16x various events`            |
|  0.7% |     17.35s |   129 |  134.5ms |    908.1ms | `35x various events`            |
|  0.5% |     11.78s |    46 |  256.0ms |    595.1ms | `12x various events`            |
|  0.3% |      7.12s |    20 |  356.0ms |    709.7ms | `15x various events`            |
|  0.3% |      6.58s |    74 |   89.0ms |    460.9ms | `3x various events`             |
|  0.3% |      6.23s |    21 |  296.5ms |    594.8ms | `13x various events`            |
|  0.2% |      4.57s |    20 |  228.4ms |    470.3ms | `4x various events`             |
|  0.1% |      3.06s |    14 |  218.9ms |    452.9ms | `9x various events`             |
|  0.1% |      2.60s |    23 |  112.9ms |    262.7ms | `7x various events`             |
|  0.1% |      2.52s |     6 |  420.4ms |    821.6ms | `34x various events`            |
|  0.1% |      2.50s |    79 |   31.7ms |    334.0ms | `2x various events`             |
|  0.1% |      2.19s |    10 |  219.1ms |    346.5ms | `36x various events`            |
|  0.1% |      1.64s |     5 |  327.5ms |    538.2ms | `28x various events`            |
|  0.1% |      1.49s |    11 |  135.1ms |    360.4ms | `5x various events`             |
|  0.1% |      1.39s |     5 |  278.1ms |    408.5ms | `74x various events`            |
|  0.1% |      1.22s |     3 |  408.1ms |    541.3ms | `32x various events`            |
|  0.1% |      1.20s |     7 |  171.3ms |    389.2ms | `6x various events`             |
| <0.1% |      1.00s |     7 |  143.3ms |    293.5ms | `8x various events`             |
| <0.1% |    910.0ms |     4 |  227.5ms |    422.4ms | `10x various events`            |

##### I/O

|    % |   Time | Count |    Mean |     Max | Span                                                                             |
| ---: | -----: | ----: | ------: | ------: | -------------------------------------------------------------------------------- |
| 1.9% | 45.48s |   268 | 169.7ms |   2.25s | `sandbox.filterInputsAndDirsToCreate`                                            |
| 0.6% | 13.99s |   833 |  16.8ms |   1.60s | `trashPath.deleteTree`                                                           |
| 0.6% | 13.49s |    25 | 539.6ms |   3.90s | `download_and_extract`                                                           |
| 0.3% |  7.52s |    11 | 683.8ms |   7.14s | `@@com_google_protobuf_v25+`                                                     |
| 0.3% |  6.95s |   288 |  24.1ms | 575.9ms | `sandbox.createFileSystem`                                                       |
| 0.2% |  4.92s |     2 |   2.46s |   4.92s | `@@rules_kotlin+`                                                                |
| 0.2% |  4.17s |    49 |  85.2ms | 390.8ms | `4x trashPath.deleteTree`                                                        |
| 0.2% |  3.94s |     3 |   1.31s |   3.89s | `fetching: repository @@rules_kotlin+`                                           |
| 0.2% |  3.90s |    83 |  47.0ms | 320.5ms | `2x trashPath.deleteTree`                                                        |
| 0.1% |  3.46s |     1 |   3.46s |   3.46s | `extracting: repository @@com_google_protobuf_v25+`                              |
| 0.1% |  3.42s |     1 |   3.42s |   3.42s | `Extracting Bazel binary`                                                        |
| 0.1% |  3.25s |     3 |   1.08s |   3.14s | `@@rules_fuzzing+`                                                               |
| 0.1% |  3.08s |     1 |   3.08s |   3.08s | `fetching: repository @@com_google_protobuf_v25+`                                |
| 0.1% |  2.68s |    16 | 167.3ms | 504.2ms | `6x trashPath.deleteTree`                                                        |
| 0.1% |  2.54s |     3 | 847.4ms |   2.40s | `download file: https://bcr.bazel.build/modules/rules_ruby/0.20.1/MODULE.bazel`  |
| 0.1% |  2.52s |     1 |   2.52s |   2.52s | `download file: https://bcr.bazel.build/modules/rules_proto/7.1.0/MODULE.bazel`  |
| 0.1% |  2.46s |    12 | 204.6ms | 344.2ms | `glob`                                                                           |
| 0.1% |  2.38s |     1 |   2.38s |   2.38s | `download file: https://bcr.bazel.build/modules/jq.bzl/0.6.1/MODULE.bazel`       |
| 0.1% |  2.35s |     1 |   2.35s |   2.35s | `download file: https://bcr.bazel.build/modules/bazel_skylib/1.9.0/MODULE.bazel` |
| 0.1% |  2.35s |     1 |   2.35s |   2.35s | `download file: https://bcr.bazel.build/modules/lua/5.4.6/MODULE.bazel`          |

#### Parents

Parent spans with the largest contribution to each span's self time.

##### `subprocess.run`

|      % |  Time | Count |   Mean |       Max | Parent               |
| -----: | ----: | ----: | -----: | --------: | -------------------- |
| 100.0% | 3h 9m |   755 | 15.03s | 9m 11.01s | `Resources acquired` |

##### `Parallel Evaluator evaluation`

|      % |       Time | Count |     Mean |        Max | Parent                   |
| -----: | ---------: | ----: | -------: | ---------: | ------------------------ |
| 100.0% | 39m 41.93s |    13 | 3m 3.23s | 39m 18.80s | `ParallelEvaluator.eval` |

##### `sandbox.filterInputsAndDirsToCreate`

|      % |   Time | Count |    Mean |   Max | Parent                     |
| -----: | -----: | ----: | ------: | ----: | -------------------------- |
| 100.0% | 45.48s |   268 | 169.7ms | 2.25s | `sandbox.createFileSystem` |

##### `Resources acquired`

|      % |   Time | Count |   Mean |     Max | Parent           |
| -----: | -----: | ----: | -----: | ------: | ---------------- |
| 100.0% | 34.85s |   760 | 45.9ms | 444.0ms | `Action.execute` |

##### `Action.execute`

|    % |    Time | Count |    Mean |     Max | Parent                                                                        |
| ---: | ------: | ----: | ------: | ------: | ----------------------------------------------------------------------------- |
| 3.5% | 968.6ms |     1 | 968.6ms | 968.6ms | `Compiling src/google/protobuf/compiler/csharp/csharp_repeated_enum_field.cc` |
| 3.1% | 841.3ms |     1 | 841.3ms | 841.3ms | `Compiling src/google/protobuf/compiler/objectivec/map_field.cc`              |
| 2.0% | 545.8ms |     1 | 545.8ms | 545.8ms | `Compiling src/google/protobuf/feature_resolver.cc [for tool]`                |
| 1.9% | 529.3ms |     1 | 529.3ms | 529.3ms | `Compiling src/google/protobuf/compiler/csharp/csharp_wrapper_field.cc`       |
| 1.8% | 492.1ms |     1 | 492.1ms | 492.1ms | `Compiling src/google/protobuf/compiler/cpp/field_generators/cord_field.cc`   |

##### `download_and_extract`

|     % |    Time | Count |    Mean |     Max | Parent               |
| ----: | ------: | ----: | ------: | ------: | -------------------- |
| 98.8% |  13.33s |    24 | 555.4ms |   3.90s | `_http_archive_impl` |
|  1.2% | 159.5ms |     1 | 159.5ms | 159.5ms | `repository @@zlib+` |

##### `sandbox.createFileSystem`

|      % |  Time | Count |   Mean |     Max | Parent               |
| -----: | ----: | ----: | -----: | ------: | -------------------- |
| 100.0% | 6.95s |   288 | 24.1ms | 575.9ms | `Resources acquired` |

##### `3x various events`

|     % |    Time | Count |    Mean |     Max | Parent                                                           |
| ----: | ------: | ----: | ------: | ------: | ---------------------------------------------------------------- |
| 60.2% |   3.96s |    59 |  67.1ms | 310.8ms | `Resources acquired`                                             |
|  7.3% | 480.7ms |     5 |  96.1ms | 122.9ms | `Action.execute`                                                 |
|  3.7% | 246.2ms |     1 | 246.2ms | 246.2ms | `Compiling src/google/protobuf/compiler/objectivec/map_field.cc` |
|  1.8% | 120.1ms |     1 | 120.1ms | 120.1ms | `Compiling src/google/protobuf/compiler/rust/accessors/map.cc`   |
|  1.6% | 107.9ms |     1 | 107.9ms | 107.9ms | `Compiling src/google/protobuf/compiler/subprocess.cc`           |

##### `4x various events`

|    % |    Time | Count |    Mean |     Max | Parent                                                       |
| ---: | ------: | ----: | ------: | ------: | ------------------------------------------------------------ |
| 7.9% | 359.0ms |     1 | 359.0ms | 359.0ms | `sandbox.createFileSystem`                                   |
| 3.7% | 169.3ms |     1 | 169.3ms | 169.3ms | `Compiling src/google/protobuf/json_enumvalue_options.pb.cc` |
| 2.9% | 133.5ms |     1 | 133.5ms | 133.5ms | `Action.execute`                                             |

##### `actuallyCompleteAction`

|     % |    Time | Count |    Mean |     Max | Parent                                                                          |
| ----: | ------: | ----: | ------: | ------: | ------------------------------------------------------------------------------- |
| 62.5% |   2.18s |     1 |   2.18s |   2.18s | `RunfilesTree upb_generator/minitable/protoc-gen-upb_minitable_stage0.runfiles` |
|  8.8% | 305.7ms |     1 | 305.7ms | 305.7ms | `Compiling src/google/protobuf/compiler/csharp/csharp_wrapper_field.cc`         |
|  8.2% | 284.8ms |     1 | 284.8ms | 284.8ms | `Compiling src/google/protobuf/compiler/objectivec/primitive_field.cc`          |
|  7.4% | 259.2ms |     1 | 259.2ms | 259.2ms | `Compiling src/google/protobuf/compiler/csharp/csharp_repeated_enum_field.cc`   |
|  2.3% |  81.9ms |     1 |  81.9ms |  81.9ms | `Compiling upb/wire/decode.c [for tool]`                                        |

##### `extracting: repository @@com_google_protobuf_v25+`

|      % |  Time | Count |  Mean |   Max | Parent                 |
| -----: | ----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 3.46s |     1 | 3.46s | 3.46s | `download_and_extract` |

##### `Extracting Bazel binary`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 3.42s |     1 | 3.42s | 3.42s | `Launch Blaze` |

##### `7x various events`

|     % |    Time | Count |    Mean |     Max | Parent           |
| ----: | ------: | ----: | ------: | ------: | ---------------- |
| 30.8% | 799.7ms |     5 | 159.9ms | 255.7ms | `Action.execute` |

##### `download file: https://bcr.bazel.build/modules/rules_ruby/0.20.1/MODULE.bazel`

|      % |  Time | Count |    Mean |   Max | Parent                                 |
| -----: | ----: | ----: | ------: | ----: | -------------------------------------- |
| 100.0% | 2.54s |     3 | 847.4ms | 2.40s | `fetch module file: rules_ruby@0.20.1` |

##### `download file: https://bcr.bazel.build/modules/rules_proto/7.1.0/MODULE.bazel`

|      % |  Time | Count |  Mean |   Max | Parent                                 |
| -----: | ----: | ----: | ----: | ----: | -------------------------------------- |
| 100.0% | 2.52s |     1 | 2.52s | 2.52s | `fetch module file: rules_proto@7.1.0` |

##### `2x various events`

|     % |   Time | Count |   Mean |     Max | Parent                     |
| ----: | -----: | ----: | -----: | ------: | -------------------------- |
| 73.1% |  1.83s |    70 | 26.2ms | 334.0ms | `sandbox.createFileSystem` |
|  3.4% | 86.2ms |     3 | 28.7ms |  55.7ms | `Action.execute`           |
|  3.0% | 75.8ms |     1 | 75.8ms |  75.8ms | `actuallyCompleteAction`   |

##### `glob`

|     % |  Time | Count |    Mean |     Max | Parent           |
| ----: | ----: | ----: | ------: | ------: | ---------------- |
| 53.4% | 1.31s |     8 | 163.8ms | 291.3ms | `<toplevel>`     |
| 46.6% | 1.14s |     4 | 286.1ms | 344.2ms | `staleness_test` |

##### `download file: https://bcr.bazel.build/modules/jq.bzl/0.6.1/MODULE.bazel`

|      % |  Time | Count |  Mean |   Max | Parent                            |
| -----: | ----: | ----: | ----: | ----: | --------------------------------- |
| 100.0% | 2.38s |     1 | 2.38s | 2.38s | `fetch module file: jq.bzl@0.6.1` |

##### `download file: https://bcr.bazel.build/modules/bazel_skylib/1.9.0/MODULE.bazel`

|      % |  Time | Count |  Mean |   Max | Parent                                  |
| -----: | ----: | ----: | ----: | ----: | --------------------------------------- |
| 100.0% | 2.35s |     1 | 2.35s | 2.35s | `fetch module file: bazel_skylib@1.9.0` |

##### `download file: https://bcr.bazel.build/modules/lua/5.4.6/MODULE.bazel`

|      % |  Time | Count |  Mean |   Max | Parent                         |
| -----: | ----: | ----: | ----: | ----: | ------------------------------ |
| 100.0% | 2.35s |     1 | 2.35s | 2.35s | `fetch module file: lua@5.4.6` |

##### `checkOutputs`

|      % |  Time | Count |  Mean |     Max | Parent                   |
| -----: | ----: | ----: | ----: | ------: | ------------------------ |
| 100.0% | 2.11s |   537 | 3.9ms | 496.6ms | `actuallyCompleteAction` |

##### `5x various events`

|     % |    Time | Count |    Mean |     Max | Parent               |
| ----: | ------: | ----: | ------: | ------: | -------------------- |
| 35.5% | 527.2ms |     5 | 105.4ms | 212.1ms | `Resources acquired` |

##### `6x various events`

|     % |    Time | Count |    Mean |     Max | Parent                                               |
| ----: | ------: | ----: | ------: | ------: | ---------------------------------------------------- |
| 17.8% | 213.1ms |     1 | 213.1ms | 213.1ms | `Compiling src/google/protobuf/compiler/versions.cc` |
|  4.1% |  48.8ms |     1 |  48.8ms |  48.8ms | `Compiling src/google/protobuf/unknown_field_set.cc` |

##### `8x various events`

|     % |    Time | Count |    Mean |     Max | Parent                                                          |
| ----: | ------: | ----: | ------: | ------: | --------------------------------------------------------------- |
| 21.8% | 218.4ms |     1 | 218.4ms | 218.4ms | `Linking src/google/protobuf/compiler/rust/liboneof.a`          |
| 17.3% | 173.9ms |     1 | 173.9ms | 173.9ms | `buildTargets`                                                  |
|  1.1% |  11.3ms |     1 |  11.3ms |  11.3ms | `Linking src/google/protobuf/compiler/rust/libmessage_stage1.a` |

##### `action.prepare`

|     % |    Time | Count |    Mean |     Max | Parent                                                                                   |
| ----: | ------: | ----: | ------: | ------: | ---------------------------------------------------------------------------------------- |
| 73.6% | 472.2ms |     1 | 472.2ms | 472.2ms | `Compiling upb_generator/c/names.cc [for tool]`                                          |
|  4.9% |  31.5ms |    27 |   1.2ms |  30.3ms | `Symlinking virtual headers for //src/google/protobuf:protobuf_lite [for tool]`          |
|  2.2% |  14.4ms |     1 |  14.4ms |  14.4ms | `Linking external/abseil-cpp+/absl/synchronization/libgraphcycles_internal.a [for tool]` |
|  2.2% |  14.3ms |     1 |  14.3ms |  14.3ms | `Linking src/google/protobuf/compiler/cpp/libcpp.a`                                      |
|  2.2% |  14.0ms |     1 |  14.0ms |  14.0ms | `Linking third_party/utf8_range/libutf8_range.a [for tool]`                              |

### Total time

Thread spans with the most time, including child spans.

|      % |       Time | Count |       Mean |        Max | Span                                                                          |
| -----: | ---------: | ----: | ---------: | ---------: | ----------------------------------------------------------------------------- |
| 479.1% |     3h 11m | 1,106 |     10.38s |  9m 11.61s | `Action.execute`                                                              |
| 477.9% |     3h 10m |   760 |     15.07s |  9m 11.47s | `Resources acquired`                                                          |
| 473.8% |      3h 9m |   755 |     15.03s |  9m 11.01s | `subprocess.run`                                                              |
|  99.4% | 39m 41.98s |    21 |  1m 53.43s | 39m 18.80s | `ParallelEvaluator.eval`                                                      |
|  99.4% | 39m 41.93s |    13 |   3m 3.23s | 39m 18.80s | `Parallel Evaluator evaluation`                                               |
|  98.6% | 39m 21.22s |     1 | 39m 21.22s | 39m 21.22s | `buildTargets`                                                                |
|  98.5% | 39m 20.05s |     1 | 39m 20.05s | 39m 20.05s | `runAnalysisAndExecutionPhase`                                                |
|  98.5% | 39m 18.90s |     1 | 39m 18.90s | 39m 18.90s | `skyframeExecutor.evaluateBuildDriverKeys`                                    |
|  23.0% |  9m 11.62s |     1 |  9m 11.62s |  9m 11.62s | `Compiling src/google/protobuf/descriptor.cc [for tool]`                      |
|  10.4% |   4m 8.03s |     1 |   4m 8.03s |   4m 8.03s | `Compiling src/google/protobuf/compiler/cpp/message.cc`                       |
|   9.0% |  3m 35.85s |     1 |  3m 35.85s |  3m 35.85s | `Compiling src/google/protobuf/generated_message_reflection.cc [for tool]`    |
|   8.9% |  3m 32.27s |     1 |  3m 32.27s |  3m 32.27s | `Compiling src/google/protobuf/compiler/cpp/helpers.cc`                       |
|   8.0% |  3m 10.61s |     1 |  3m 10.61s |  3m 10.61s | `Compiling src/google/protobuf/message.cc`                                    |
|   7.0% |  2m 46.56s |     1 |  2m 46.56s |  2m 46.56s | `Compiling src/google/protobuf/compiler/cpp/field_generators/enum_field.cc`   |
|   6.8% |  2m 41.83s |     1 |  2m 41.83s |  2m 41.83s | `Compiling src/google/protobuf/compiler/java/full/map_field.cc`               |
|   6.5% |  2m 35.45s |     1 |  2m 35.45s |  2m 35.45s | `Compiling src/google/protobuf/compiler/ruby/ruby_generator.cc`               |
|   6.3% |  2m 30.58s |     1 |  2m 30.58s |  2m 30.58s | `Compiling src/google/protobuf/compiler/objectivec/map_field.cc`              |
|   6.1% |  2m 25.18s |     1 |  2m 25.18s |  2m 25.18s | `Compiling src/google/protobuf/compiler/cpp/message_layout_helper.cc`         |
|   6.0% |  2m 23.96s |     1 |  2m 23.96s |  2m 23.96s | `Compiling src/google/protobuf/compiler/java/full/message_field.cc`           |
|   5.9% |  2m 20.87s |     1 |  2m 20.87s |  2m 20.87s | `Compiling src/google/protobuf/compiler/csharp/csharp_repeated_enum_field.cc` |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|      % |       Time | Count |       Mean |        Max | Span                                                                          |
| -----: | ---------: | ----: | ---------: | ---------: | ----------------------------------------------------------------------------- |
| 479.1% |     3h 11m | 1,106 |     10.38s |  9m 11.61s | `Action.execute`                                                              |
| 477.9% |     3h 10m |   760 |     15.07s |  9m 11.47s | `Resources acquired`                                                          |
| 473.8% |      3h 9m |   755 |     15.03s |  9m 11.01s | `subprocess.run`                                                              |
|  98.6% | 39m 21.22s |     1 | 39m 21.22s | 39m 21.22s | `buildTargets`                                                                |
|  98.5% | 39m 20.05s |     1 | 39m 20.05s | 39m 20.05s | `runAnalysisAndExecutionPhase`                                                |
|  98.5% | 39m 18.90s |     1 | 39m 18.90s | 39m 18.90s | `skyframeExecutor.evaluateBuildDriverKeys`                                    |
|  23.0% |  9m 11.62s |     1 |  9m 11.62s |  9m 11.62s | `Compiling src/google/protobuf/descriptor.cc [for tool]`                      |
|  10.4% |   4m 8.03s |     1 |   4m 8.03s |   4m 8.03s | `Compiling src/google/protobuf/compiler/cpp/message.cc`                       |
|   9.0% |  3m 35.85s |     1 |  3m 35.85s |  3m 35.85s | `Compiling src/google/protobuf/generated_message_reflection.cc [for tool]`    |
|   8.9% |  3m 32.27s |     1 |  3m 32.27s |  3m 32.27s | `Compiling src/google/protobuf/compiler/cpp/helpers.cc`                       |
|   8.0% |  3m 10.61s |     1 |  3m 10.61s |  3m 10.61s | `Compiling src/google/protobuf/message.cc`                                    |
|   7.0% |  2m 46.56s |     1 |  2m 46.56s |  2m 46.56s | `Compiling src/google/protobuf/compiler/cpp/field_generators/enum_field.cc`   |
|   6.8% |  2m 41.83s |     1 |  2m 41.83s |  2m 41.83s | `Compiling src/google/protobuf/compiler/java/full/map_field.cc`               |
|   6.5% |  2m 35.45s |     1 |  2m 35.45s |  2m 35.45s | `Compiling src/google/protobuf/compiler/ruby/ruby_generator.cc`               |
|   6.3% |  2m 30.58s |     1 |  2m 30.58s |  2m 30.58s | `Compiling src/google/protobuf/compiler/objectivec/map_field.cc`              |
|   6.1% |  2m 25.18s |     1 |  2m 25.18s |  2m 25.18s | `Compiling src/google/protobuf/compiler/cpp/message_layout_helper.cc`         |
|   6.0% |  2m 23.96s |     1 |  2m 23.96s |  2m 23.96s | `Compiling src/google/protobuf/compiler/java/full/message_field.cc`           |
|   5.9% |  2m 20.87s |     1 |  2m 20.87s |  2m 20.87s | `Compiling src/google/protobuf/compiler/csharp/csharp_repeated_enum_field.cc` |
|   5.6% |  2m 14.36s |     1 |  2m 14.36s |  2m 14.36s | `Compiling src/google/protobuf/compiler/objectivec/message.cc`                |
|   5.6% |  2m 14.36s |     2 |   1m 7.18s |  2m 14.34s | `Compiling src/google/protobuf/json_enumvalue_options.pb.cc`                  |

##### Other

|     % |       Time | Count |      Mean |        Max | Span                            |
| ----: | ---------: | ----: | --------: | ---------: | ------------------------------- |
| 99.4% | 39m 41.98s |    21 | 1m 53.43s | 39m 18.80s | `ParallelEvaluator.eval`        |
| 99.4% | 39m 41.93s |    13 |  3m 3.23s | 39m 18.80s | `Parallel Evaluator evaluation` |
|  0.9% |     21.49s |   243 |    88.4ms |    482.6ms | `16x various events`            |
|  0.7% |     17.67s |   129 |   137.0ms |      1.23s | `35x various events`            |
|  0.5% |     11.78s |    46 |   256.0ms |    595.1ms | `12x various events`            |
|  0.3% |      7.12s |    20 |   356.0ms |    709.7ms | `15x various events`            |
|  0.3% |      6.58s |    74 |    89.0ms |    460.9ms | `3x various events`             |
|  0.3% |      6.23s |    21 |   296.5ms |    594.8ms | `13x various events`            |
|  0.2% |      4.57s |    20 |   228.4ms |    470.3ms | `4x various events`             |
|  0.1% |      3.07s |     6 |   511.2ms |    821.6ms | `34x various events`            |
|  0.1% |      3.06s |    14 |   218.9ms |    452.9ms | `9x various events`             |
|  0.1% |      2.60s |    23 |   112.9ms |    262.7ms | `7x various events`             |
|  0.1% |      2.50s |    79 |    31.7ms |    334.0ms | `2x various events`             |
|  0.1% |      2.19s |    10 |   219.1ms |    346.5ms | `36x various events`            |
|  0.1% |      1.97s |     3 |   656.3ms |    869.2ms | `32x various events`            |
|  0.1% |      1.64s |     5 |   327.5ms |    538.2ms | `28x various events`            |
|  0.1% |      1.49s |    11 |   135.1ms |    360.4ms | `5x various events`             |
|  0.1% |      1.39s |     5 |   278.1ms |    408.5ms | `74x various events`            |
|  0.1% |      1.20s |     7 |   171.3ms |    389.2ms | `6x various events`             |
| <0.1% |      1.00s |     7 |   143.3ms |    293.5ms | `8x various events`             |

##### I/O

|    % |   Time | Count |    Mean |     Max | Span                                                                            |
| ---: | -----: | ----: | ------: | ------: | ------------------------------------------------------------------------------- |
| 2.4% | 58.41s |   288 | 202.8ms |   2.30s | `sandbox.createFileSystem`                                                      |
| 1.9% | 45.48s |   268 | 169.7ms |   2.25s | `sandbox.filterInputsAndDirsToCreate`                                           |
| 1.1% | 27.31s |    25 |   1.09s |   6.63s | `download_and_extract`                                                          |
| 0.6% | 13.99s |   833 |  16.8ms |   1.60s | `trashPath.deleteTree`                                                          |
| 0.3% |  7.52s |    11 | 683.8ms |   7.14s | `@@com_google_protobuf_v25+`                                                    |
| 0.2% |  4.92s |     2 |   2.46s |   4.92s | `@@rules_kotlin+`                                                               |
| 0.2% |  4.17s |    49 |  85.2ms | 390.8ms | `4x trashPath.deleteTree`                                                       |
| 0.2% |  3.94s |     3 |   1.31s |   3.89s | `fetching: repository @@rules_kotlin+`                                          |
| 0.2% |  3.90s |    83 |  47.0ms | 320.5ms | `2x trashPath.deleteTree`                                                       |
| 0.1% |  3.46s |     1 |   3.46s |   3.46s | `extracting: repository @@com_google_protobuf_v25+`                             |
| 0.1% |  3.42s |     1 |   3.42s |   3.42s | `Extracting Bazel binary`                                                       |
| 0.1% |  3.25s |     3 |   1.08s |   3.14s | `@@rules_fuzzing+`                                                              |
| 0.1% |  3.08s |     1 |   3.08s |   3.08s | `fetching: repository @@com_google_protobuf_v25+`                               |
| 0.1% |  2.68s |    16 | 167.3ms | 504.2ms | `6x trashPath.deleteTree`                                                       |
| 0.1% |  2.56s |     4 | 639.8ms |   2.40s | `fetch module file: rules_ruby@0.20.1`                                          |
| 0.1% |  2.54s |     3 | 847.4ms |   2.40s | `download file: https://bcr.bazel.build/modules/rules_ruby/0.20.1/MODULE.bazel` |
| 0.1% |  2.52s |     2 |   1.26s |   2.52s | `fetch module file: rules_proto@7.1.0`                                          |
| 0.1% |  2.52s |     1 |   2.52s |   2.52s | `download file: https://bcr.bazel.build/modules/rules_proto/7.1.0/MODULE.bazel` |
| 0.1% |  2.46s |    12 | 204.6ms | 344.2ms | `glob`                                                                          |
| 0.1% |  2.38s |     2 |   1.19s |   2.38s | `fetch module file: jq.bzl@0.6.1`                                               |

#### Attribute values

Attribute values with the largest contribution to each span's total time.

##### `Compiling src/google/protobuf/descriptor.cc [for tool]`

|      % |      Time | Count |      Mean |       Max | Attribute  | Value        |
| -----: | --------: | ----: | --------: | --------: | ---------- | ------------ |
| 100.0% | 9m 11.62s |     1 | 9m 11.62s | 9m 11.62s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/cpp/message.cc`

|      % |     Time | Count |     Mean |      Max | Attribute  | Value        |
| -----: | -------: | ----: | -------: | -------: | ---------- | ------------ |
| 100.0% | 4m 8.03s |     1 | 4m 8.03s | 4m 8.03s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/generated_message_reflection.cc [for tool]`

|      % |      Time | Count |      Mean |       Max | Attribute  | Value        |
| -----: | --------: | ----: | --------: | --------: | ---------- | ------------ |
| 100.0% | 3m 35.85s |     1 | 3m 35.85s | 3m 35.85s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/cpp/helpers.cc`

|      % |      Time | Count |      Mean |       Max | Attribute  | Value        |
| -----: | --------: | ----: | --------: | --------: | ---------- | ------------ |
| 100.0% | 3m 32.27s |     1 | 3m 32.27s | 3m 32.27s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/message.cc`

|      % |      Time | Count |      Mean |       Max | Attribute  | Value        |
| -----: | --------: | ----: | --------: | --------: | ---------- | ------------ |
| 100.0% | 3m 10.61s |     1 | 3m 10.61s | 3m 10.61s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/cpp/field_generators/enum_field.cc`

|      % |      Time | Count |      Mean |       Max | Attribute  | Value        |
| -----: | --------: | ----: | --------: | --------: | ---------- | ------------ |
| 100.0% | 2m 46.56s |     1 | 2m 46.56s | 2m 46.56s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/java/full/map_field.cc`

|      % |      Time | Count |      Mean |       Max | Attribute  | Value        |
| -----: | --------: | ----: | --------: | --------: | ---------- | ------------ |
| 100.0% | 2m 41.83s |     1 | 2m 41.83s | 2m 41.83s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/ruby/ruby_generator.cc`

|      % |      Time | Count |      Mean |       Max | Attribute  | Value        |
| -----: | --------: | ----: | --------: | --------: | ---------- | ------------ |
| 100.0% | 2m 35.45s |     1 | 2m 35.45s | 2m 35.45s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/objectivec/map_field.cc`

|      % |      Time | Count |      Mean |       Max | Attribute  | Value        |
| -----: | --------: | ----: | --------: | --------: | ---------- | ------------ |
| 100.0% | 2m 30.58s |     1 | 2m 30.58s | 2m 30.58s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/cpp/message_layout_helper.cc`

|      % |      Time | Count |      Mean |       Max | Attribute  | Value        |
| -----: | --------: | ----: | --------: | --------: | ---------- | ------------ |
| 100.0% | 2m 25.18s |     1 | 2m 25.18s | 2m 25.18s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/java/full/message_field.cc`

|      % |      Time | Count |      Mean |       Max | Attribute  | Value        |
| -----: | --------: | ----: | --------: | --------: | ---------- | ------------ |
| 100.0% | 2m 23.96s |     1 | 2m 23.96s | 2m 23.96s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/csharp/csharp_repeated_enum_field.cc`

|      % |      Time | Count |      Mean |       Max | Attribute  | Value        |
| -----: | --------: | ----: | --------: | --------: | ---------- | ------------ |
| 100.0% | 2m 20.87s |     1 | 2m 20.87s | 2m 20.87s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/objectivec/message.cc`

|      % |      Time | Count |      Mean |       Max | Attribute  | Value        |
| -----: | --------: | ----: | --------: | --------: | ---------- | ------------ |
| 100.0% | 2m 14.36s |     1 | 2m 14.36s | 2m 14.36s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/json_enumvalue_options.pb.cc`

|      % |      Time | Count |      Mean |       Max | Attribute  | Value        |
| -----: | --------: | ----: | --------: | --------: | ---------- | ------------ |
| 100.0% | 2m 14.34s |     1 | 2m 14.34s | 2m 14.34s | `mnemonic` | `CppCompile` |

#### Threads

Threads with the largest contribution to each span's total time.

##### `Action.execute`

|     % |       Time | Count |   Mean |       Max | Thread                           |
| ----: | ---------: | ----: | -----: | --------: | -------------------------------- |
| 20.1% | 38m 26.97s |   196 | 11.77s | 2m 35.37s | `skyframe-evaluator-execution-4` |
| 20.1% | 38m 25.90s |   131 | 17.60s | 3m 32.25s | `skyframe-evaluator-execution-2` |
| 20.0% | 38m 17.98s |   252 |  9.12s | 3m 10.56s | `skyframe-evaluator-execution-0` |
| 20.0% | 38m 11.31s |   232 |  9.88s |  4m 7.87s | `skyframe-evaluator-execution-1` |
| 19.8% | 37m 56.63s |   295 |  7.72s | 9m 11.61s | `skyframe-evaluator-execution-3` |

##### `Resources acquired`

|     % |       Time | Count |   Mean |       Max | Thread                           |
| ----: | ---------: | ----: | -----: | --------: | -------------------------------- |
| 20.1% | 38m 20.49s |   181 | 12.71s | 2m 35.10s | `skyframe-evaluator-execution-4` |
| 20.1% | 38m 20.04s |   128 | 17.97s | 3m 32.23s | `skyframe-evaluator-execution-2` |
| 20.0% | 38m 12.93s |   148 | 15.49s | 3m 10.44s | `skyframe-evaluator-execution-0` |
| 19.9% |  38m 3.63s |   156 | 14.64s |  4m 7.76s | `skyframe-evaluator-execution-1` |
| 19.8% | 37m 52.40s |   147 | 15.46s | 9m 11.47s | `skyframe-evaluator-execution-3` |

##### `subprocess.run`

|     % |       Time | Count |   Mean |       Max | Thread                           |
| ----: | ---------: | ----: | -----: | --------: | -------------------------------- |
| 20.1% |  38m 0.46s |   127 | 17.96s | 3m 31.62s | `skyframe-evaluator-execution-2` |
| 20.1% | 37m 56.12s |   180 | 12.65s | 2m 34.02s | `skyframe-evaluator-execution-4` |
| 20.0% | 37m 54.05s |   147 | 15.47s |  3m 9.91s | `skyframe-evaluator-execution-0` |
| 20.0% | 37m 44.86s |   155 | 14.61s |  4m 6.86s | `skyframe-evaluator-execution-1` |
| 19.9% | 37m 35.51s |   146 | 15.45s | 9m 11.01s | `skyframe-evaluator-execution-3` |

##### `ParallelEvaluator.eval`

|      % |       Time | Count |      Mean |        Max | Thread        |
| -----: | ---------: | ----: | --------: | ---------: | ------------- |
| 100.0% | 39m 41.98s |    21 | 1m 53.43s | 39m 18.80s | `Main Thread` |

##### `Parallel Evaluator evaluation`

|      % |       Time | Count |     Mean |        Max | Thread        |
| -----: | ---------: | ----: | -------: | ---------: | ------------- |
| 100.0% | 39m 41.93s |    13 | 3m 3.23s | 39m 18.80s | `Main Thread` |

##### `buildTargets`

|      % |       Time | Count |       Mean |        Max | Thread        |
| -----: | ---------: | ----: | ---------: | ---------: | ------------- |
| 100.0% | 39m 21.22s |     1 | 39m 21.22s | 39m 21.22s | `Main Thread` |

##### `runAnalysisAndExecutionPhase`

|      % |       Time | Count |       Mean |        Max | Thread        |
| -----: | ---------: | ----: | ---------: | ---------: | ------------- |
| 100.0% | 39m 20.05s |     1 | 39m 20.05s | 39m 20.05s | `Main Thread` |

##### `skyframeExecutor.evaluateBuildDriverKeys`

|      % |       Time | Count |       Mean |        Max | Thread        |
| -----: | ---------: | ----: | ---------: | ---------: | ------------- |
| 100.0% | 39m 18.90s |     1 | 39m 18.90s | 39m 18.90s | `Main Thread` |

##### `Compiling src/google/protobuf/descriptor.cc [for tool]`

|      % |      Time | Count |      Mean |       Max | Thread                           |
| -----: | --------: | ----: | --------: | --------: | -------------------------------- |
| 100.0% | 9m 11.62s |     1 | 9m 11.62s | 9m 11.62s | `skyframe-evaluator-execution-3` |

##### `Compiling src/google/protobuf/compiler/cpp/message.cc`

|      % |     Time | Count |     Mean |      Max | Thread                           |
| -----: | -------: | ----: | -------: | -------: | -------------------------------- |
| 100.0% | 4m 8.03s |     1 | 4m 8.03s | 4m 8.03s | `skyframe-evaluator-execution-1` |

##### `Compiling src/google/protobuf/generated_message_reflection.cc [for tool]`

|      % |      Time | Count |      Mean |       Max | Thread                           |
| -----: | --------: | ----: | --------: | --------: | -------------------------------- |
| 100.0% | 3m 35.85s |     1 | 3m 35.85s | 3m 35.85s | `skyframe-evaluator-execution-3` |

##### `Compiling src/google/protobuf/compiler/cpp/helpers.cc`

|      % |      Time | Count |      Mean |       Max | Thread                           |
| -----: | --------: | ----: | --------: | --------: | -------------------------------- |
| 100.0% | 3m 32.27s |     1 | 3m 32.27s | 3m 32.27s | `skyframe-evaluator-execution-2` |

##### `Compiling src/google/protobuf/message.cc`

|      % |      Time | Count |      Mean |       Max | Thread                           |
| -----: | --------: | ----: | --------: | --------: | -------------------------------- |
| 100.0% | 3m 10.61s |     1 | 3m 10.61s | 3m 10.61s | `skyframe-evaluator-execution-0` |

##### `Compiling src/google/protobuf/compiler/cpp/field_generators/enum_field.cc`

|      % |      Time | Count |      Mean |       Max | Thread                           |
| -----: | --------: | ----: | --------: | --------: | -------------------------------- |
| 100.0% | 2m 46.56s |     1 | 2m 46.56s | 2m 46.56s | `skyframe-evaluator-execution-2` |

##### `Compiling src/google/protobuf/compiler/java/full/map_field.cc`

|      % |      Time | Count |      Mean |       Max | Thread                           |
| -----: | --------: | ----: | --------: | --------: | -------------------------------- |
| 100.0% | 2m 41.83s |     1 | 2m 41.83s | 2m 41.83s | `skyframe-evaluator-execution-0` |

##### `Compiling src/google/protobuf/compiler/ruby/ruby_generator.cc`

|      % |      Time | Count |      Mean |       Max | Thread                           |
| -----: | --------: | ----: | --------: | --------: | -------------------------------- |
| 100.0% | 2m 35.45s |     1 | 2m 35.45s | 2m 35.45s | `skyframe-evaluator-execution-4` |

##### `Compiling src/google/protobuf/compiler/objectivec/map_field.cc`

|      % |      Time | Count |      Mean |       Max | Thread                           |
| -----: | --------: | ----: | --------: | --------: | -------------------------------- |
| 100.0% | 2m 30.58s |     1 | 2m 30.58s | 2m 30.58s | `skyframe-evaluator-execution-4` |

##### `Compiling src/google/protobuf/compiler/cpp/message_layout_helper.cc`

|      % |      Time | Count |      Mean |       Max | Thread                           |
| -----: | --------: | ----: | --------: | --------: | -------------------------------- |
| 100.0% | 2m 25.18s |     1 | 2m 25.18s | 2m 25.18s | `skyframe-evaluator-execution-1` |

##### `Compiling src/google/protobuf/compiler/java/full/message_field.cc`

|      % |      Time | Count |      Mean |       Max | Thread                           |
| -----: | --------: | ----: | --------: | --------: | -------------------------------- |
| 100.0% | 2m 23.96s |     1 | 2m 23.96s | 2m 23.96s | `skyframe-evaluator-execution-0` |

##### `Compiling src/google/protobuf/compiler/csharp/csharp_repeated_enum_field.cc`

|      % |      Time | Count |      Mean |       Max | Thread                           |
| -----: | --------: | ----: | --------: | --------: | -------------------------------- |
| 100.0% | 2m 20.87s |     1 | 2m 20.87s | 2m 20.87s | `skyframe-evaluator-execution-1` |

##### `Compiling src/google/protobuf/compiler/objectivec/message.cc`

|      % |      Time | Count |      Mean |       Max | Thread                           |
| -----: | --------: | ----: | --------: | --------: | -------------------------------- |
| 100.0% | 2m 14.36s |     1 | 2m 14.36s | 2m 14.36s | `skyframe-evaluator-execution-4` |

##### `Compiling src/google/protobuf/json_enumvalue_options.pb.cc`

|      % |      Time | Count |     Mean |       Max | Thread                           |
| -----: | --------: | ----: | -------: | --------: | -------------------------------- |
| 100.0% | 2m 14.36s |     2 | 1m 7.18s | 2m 14.34s | `skyframe-evaluator-execution-2` |

##### `sandbox.createFileSystem`

|     % |   Time | Count |    Mean |   Max | Thread                           |
| ----: | -----: | ----: | ------: | ----: | -------------------------------- |
| 25.5% | 14.92s |    66 | 226.0ms | 2.22s | `skyframe-evaluator-execution-4` |
| 20.9% | 12.22s |    64 | 191.0ms | 1.96s | `skyframe-evaluator-execution-0` |
| 20.8% | 12.14s |    50 | 242.7ms | 1.21s | `skyframe-evaluator-execution-2` |
| 18.4% | 10.74s |    54 | 198.8ms | 2.30s | `skyframe-evaluator-execution-1` |
| 14.4% |  8.40s |    54 | 155.5ms | 1.36s | `skyframe-evaluator-execution-3` |

##### `sandbox.filterInputsAndDirsToCreate`

|     % |   Time | Count |    Mean |   Max | Thread                           |
| ----: | -----: | ----: | ------: | ----: | -------------------------------- |
| 27.6% | 12.55s |    64 | 196.0ms | 1.83s | `skyframe-evaluator-execution-4` |
| 21.6% |  9.82s |    46 | 213.4ms | 1.19s | `skyframe-evaluator-execution-2` |
| 20.2% |  9.18s |    60 | 153.0ms | 1.95s | `skyframe-evaluator-execution-0` |
| 15.8% |  7.19s |    47 | 153.0ms | 2.25s | `skyframe-evaluator-execution-1` |
| 14.8% |  6.75s |    51 | 132.4ms | 1.36s | `skyframe-evaluator-execution-3` |

##### `download_and_extract`

|     % |  Time | Count |  Mean |   Max | Thread                                                  |
| ----: | ----: | ----: | ----: | ----: | ------------------------------------------------------- |
| 24.3% | 6.63s |     1 | 6.63s | 6.63s | `starlark-repository-com_google_protobuf_v-0 (Virtual)` |
| 17.7% | 4.83s |     1 | 4.83s | 4.83s | `starlark-repository-rules_kotlin-0 (Virtual)`          |
|  8.7% | 2.38s |     1 | 2.38s | 2.38s | `starlark-repository-rules_fuzzing-0 (Virtual)`         |
|  7.0% | 1.92s |     1 | 1.92s | 1.92s | `starlark-repository-rules_go-0 (Virtual)`              |
|  6.7% | 1.83s |     1 | 1.83s | 1.83s | `starlark-repository-rules_android-0 (Virtual)`         |

##### `16x various events`

|     % |  Time | Count |    Mean |     Max | Thread                           |
| ----: | ----: | ----: | ------: | ------: | -------------------------------- |
| 25.9% | 5.58s |    42 | 132.7ms | 347.3ms | `skyframe-evaluator-execution-3` |
| 21.6% | 4.64s |    62 |  74.8ms | 425.0ms | `skyframe-evaluator-execution-4` |
| 21.2% | 4.56s |    40 | 114.0ms | 482.6ms | `skyframe-evaluator-execution-2` |
| 16.7% | 3.59s |    58 |  61.9ms | 462.7ms | `skyframe-evaluator-execution-1` |
| 14.6% | 3.13s |    41 |  76.3ms | 358.8ms | `skyframe-evaluator-execution-0` |

##### `35x various events`

|     % |  Time | Count |    Mean |     Max | Thread                           |
| ----: | ----: | ----: | ------: | ------: | -------------------------------- |
| 27.8% | 4.91s |    25 | 196.3ms | 564.2ms | `skyframe-evaluator-execution-0` |
| 22.3% | 3.94s |    34 | 116.0ms | 320.6ms | `skyframe-evaluator-execution-3` |
| 19.0% | 3.36s |    21 | 160.2ms |   1.23s | `skyframe-evaluator-execution-1` |
| 17.2% | 3.03s |    25 | 121.3ms | 415.9ms | `skyframe-evaluator-execution-4` |
| 13.7% | 2.42s |    24 | 101.0ms | 286.9ms | `skyframe-evaluator-execution-2` |

##### `trashPath.deleteTree`

|      % |   Time | Count |   Mean |   Max | Thread         |
| -----: | -----: | ----: | -----: | ----: | -------------- |
| 100.0% | 13.99s |   833 | 16.8ms | 1.60s | `tree-deleter` |

##### `12x various events`

|     % |  Time | Count |    Mean |     Max | Thread                           |
| ----: | ----: | ----: | ------: | ------: | -------------------------------- |
| 38.7% | 4.55s |    15 | 303.5ms | 595.1ms | `skyframe-evaluator-execution-4` |
| 20.0% | 2.36s |    10 | 235.6ms | 447.0ms | `skyframe-evaluator-execution-0` |
| 18.7% | 2.20s |     9 | 244.6ms | 419.8ms | `skyframe-evaluator-execution-2` |
| 13.6% | 1.60s |     7 | 228.6ms | 361.6ms | `skyframe-evaluator-execution-3` |
|  9.1% | 1.07s |     5 | 213.5ms | 312.0ms | `skyframe-evaluator-execution-1` |

##### `@@com_google_protobuf_v25+`

|     % |    Time | Count |   Mean |     Max | Thread                            |
| ----: | ------: | ----: | -----: | ------: | --------------------------------- |
| 97.7% |   7.35s |     5 |  1.47s |   7.14s | `skyframe-evaluator-memoizing-4`  |
|  1.8% | 135.0ms |     2 | 67.5ms | 127.1ms | `skyframe-evaluator-memoizing-13` |
|  0.4% |  33.0ms |     2 | 16.5ms |  31.2ms | `skyframe-evaluator-memoizing-21` |
| <0.1% |   3.7ms |     1 |  3.7ms |   3.7ms | `skyframe-evaluator-memoizing-19` |
| <0.1% |   0.9ms |     1 |  0.9ms |   0.9ms | `skyframe-evaluator-memoizing-26` |

##### `15x various events`

|     % |  Time | Count |    Mean |     Max | Thread                           |
| ----: | ----: | ----: | ------: | ------: | -------------------------------- |
| 26.1% | 1.86s |     4 | 463.8ms | 709.7ms | `skyframe-evaluator-execution-3` |
| 20.7% | 1.48s |     4 | 369.1ms | 414.4ms | `skyframe-evaluator-execution-2` |
| 19.1% | 1.36s |     3 | 452.4ms | 703.4ms | `skyframe-evaluator-execution-1` |
| 18.9% | 1.35s |     6 | 224.8ms | 338.6ms | `skyframe-evaluator-execution-0` |
| 15.2% | 1.08s |     3 | 361.0ms | 586.6ms | `skyframe-evaluator-execution-4` |

##### `3x various events`

|     % |    Time | Count |    Mean |     Max | Thread                           |
| ----: | ------: | ----: | ------: | ------: | -------------------------------- |
| 33.0% |   2.17s |    19 | 114.4ms | 343.5ms | `skyframe-evaluator-execution-4` |
| 25.6% |   1.68s |    17 |  98.9ms | 237.3ms | `skyframe-evaluator-execution-2` |
| 19.0% |   1.25s |    17 |  73.5ms | 352.4ms | `skyframe-evaluator-execution-1` |
| 12.7% | 836.1ms |    10 |  83.6ms | 194.3ms | `skyframe-evaluator-execution-3` |
|  9.8% | 642.5ms |    11 |  58.4ms | 460.9ms | `skyframe-evaluator-execution-0` |

##### `13x various events`

|     % |    Time | Count |    Mean |     Max | Thread                           |
| ----: | ------: | ----: | ------: | ------: | -------------------------------- |
| 36.6% |   2.28s |     6 | 379.3ms | 558.0ms | `skyframe-evaluator-execution-2` |
| 19.2% |   1.20s |     3 | 399.4ms | 594.8ms | `skyframe-evaluator-execution-0` |
| 16.1% |   1.00s |     5 | 200.1ms | 524.0ms | `skyframe-evaluator-execution-1` |
| 14.4% | 897.0ms |     4 | 224.3ms | 331.7ms | `skyframe-evaluator-execution-3` |
| 13.7% | 854.5ms |     3 | 284.8ms | 326.2ms | `skyframe-evaluator-execution-4` |

##### `@@rules_kotlin+`

|      % |  Time | Count |  Mean |   Max | Thread                 |
| -----: | ----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 4.92s |     2 | 2.46s | 4.92s | `skyframe-evaluator-9` |

##### `4x various events`

|     % |    Time | Count |    Mean |     Max | Thread                           |
| ----: | ------: | ----: | ------: | ------: | -------------------------------- |
| 25.4% |   1.16s |     5 | 232.1ms | 470.3ms | `skyframe-evaluator-execution-2` |
| 19.6% | 895.3ms |     3 | 298.4ms | 349.8ms | `skyframe-evaluator-execution-3` |
| 19.0% | 869.0ms |     3 | 289.7ms | 338.5ms | `skyframe-evaluator-execution-1` |
| 18.4% | 841.2ms |     4 | 210.3ms | 414.8ms | `skyframe-evaluator-execution-0` |
| 17.6% | 802.1ms |     5 | 160.4ms | 359.0ms | `skyframe-evaluator-execution-4` |

##### `4x trashPath.deleteTree`

|      % |  Time | Count |   Mean |     Max | Thread         |
| -----: | ----: | ----: | -----: | ------: | -------------- |
| 100.0% | 4.17s |    49 | 85.2ms | 390.8ms | `tree-deleter` |

##### `fetching: repository @@rules_kotlin+`

|      % |  Time | Count |  Mean |   Max | Thread                                              |
| -----: | ----: | ----: | ----: | ----: | --------------------------------------------------- |
| 100.0% | 3.94s |     3 | 1.31s | 3.89s | `downloads[repository @@rules_kotlin+]-0 (Virtual)` |

##### `2x trashPath.deleteTree`

|      % |  Time | Count |   Mean |     Max | Thread         |
| -----: | ----: | ----: | -----: | ------: | -------------- |
| 100.0% | 3.90s |    83 | 47.0ms | 320.5ms | `tree-deleter` |

##### `extracting: repository @@com_google_protobuf_v25+`

|      % |  Time | Count |  Mean |   Max | Thread                                                  |
| -----: | ----: | ----: | ----: | ----: | ------------------------------------------------------- |
| 100.0% | 3.46s |     1 | 3.46s | 3.46s | `starlark-repository-com_google_protobuf_v-0 (Virtual)` |

##### `Extracting Bazel binary`

|      % |  Time | Count |  Mean |   Max | Thread        |
| -----: | ----: | ----: | ----: | ----: | ------------- |
| 100.0% | 3.42s |     1 | 3.42s | 3.42s | `Main Thread` |

##### `@@rules_fuzzing+`

|      % |  Time | Count |  Mean |   Max | Thread                            |
| -----: | ----: | ----: | ----: | ----: | --------------------------------- |
| 100.0% | 3.25s |     2 | 1.63s | 3.14s | `skyframe-evaluator-memoizing-30` |
|  <0.1% | 0.1ms |     1 | 0.1ms | 0.1ms | `skyframe-evaluator-memoizing-0`  |

##### `fetching: repository @@com_google_protobuf_v25+`

|      % |  Time | Count |  Mean |   Max | Thread                                                         |
| -----: | ----: | ----: | ----: | ----: | -------------------------------------------------------------- |
| 100.0% | 3.08s |     1 | 3.08s | 3.08s | `downloads[repository @@com_google_protobuf_v25+]-0 (Virtual)` |

##### `34x various events`

|     % |    Time | Count |    Mean |     Max | Thread                           |
| ----: | ------: | ----: | ------: | ------: | -------------------------------- |
| 44.7% |   1.37s |     2 | 685.9ms | 821.6ms | `skyframe-evaluator-execution-0` |
| 43.2% |   1.33s |     3 | 442.2ms | 615.3ms | `skyframe-evaluator-execution-4` |
| 12.0% | 369.1ms |     1 | 369.1ms | 369.1ms | `skyframe-evaluator-execution-1` |

##### `9x various events`

|     % |    Time | Count |    Mean |     Max | Thread                           |
| ----: | ------: | ----: | ------: | ------: | -------------------------------- |
| 36.1% |   1.11s |     4 | 276.5ms | 395.9ms | `skyframe-evaluator-execution-2` |
| 22.0% | 675.4ms |     3 | 225.1ms | 452.9ms | `skyframe-evaluator-execution-4` |
| 19.9% | 610.5ms |     2 | 305.3ms | 428.5ms | `skyframe-evaluator-execution-1` |
| 14.5% | 445.0ms |     3 | 148.3ms | 235.2ms | `skyframe-evaluator-execution-0` |
|  7.4% | 227.9ms |     2 | 114.0ms | 122.7ms | `skyframe-evaluator-execution-3` |

##### `6x trashPath.deleteTree`

|      % |  Time | Count |    Mean |     Max | Thread         |
| -----: | ----: | ----: | ------: | ------: | -------------- |
| 100.0% | 2.68s |    16 | 167.3ms | 504.2ms | `tree-deleter` |

##### `7x various events`

|     % |    Time | Count |    Mean |     Max | Thread                           |
| ----: | ------: | ----: | ------: | ------: | -------------------------------- |
| 39.8% |   1.03s |     7 | 147.6ms | 255.7ms | `skyframe-evaluator-execution-1` |
| 17.7% | 459.0ms |     5 |  91.8ms | 262.7ms | `skyframe-evaluator-execution-0` |
| 15.0% | 390.5ms |     3 | 130.2ms | 220.4ms | `skyframe-evaluator-execution-3` |
| 14.4% | 374.7ms |     4 |  93.7ms | 155.1ms | `skyframe-evaluator-execution-2` |
| 13.1% | 340.0ms |     4 |  85.0ms | 159.6ms | `skyframe-evaluator-execution-4` |

##### `fetch module file: rules_ruby@0.20.1`

|      % |  Time | Count |    Mean |   Max | Thread                            |
| -----: | ----: | ----: | ------: | ----: | --------------------------------- |
| 100.0% | 2.56s |     3 | 853.0ms | 2.40s | `skyframe-evaluator-memoizing-19` |
|  <0.1% | 0.1ms |     1 |   0.1ms | 0.1ms | `skyframe-evaluator-memoizing-2`  |

##### `download file: https://bcr.bazel.build/modules/rules_ruby/0.20.1/MODULE.bazel`

|      % |  Time | Count |    Mean |   Max | Thread                            |
| -----: | ----: | ----: | ------: | ----: | --------------------------------- |
| 100.0% | 2.54s |     3 | 847.4ms | 2.40s | `skyframe-evaluator-memoizing-19` |

##### `fetch module file: rules_proto@7.1.0`

|      % |  Time | Count |  Mean |   Max | Thread                            |
| -----: | ----: | ----: | ----: | ----: | --------------------------------- |
| 100.0% | 2.52s |     1 | 2.52s | 2.52s | `skyframe-evaluator-memoizing-26` |
|  <0.1% | 1.1ms |     1 | 1.1ms | 1.1ms | `skyframe-evaluator-memoizing-1`  |

##### `download file: https://bcr.bazel.build/modules/rules_proto/7.1.0/MODULE.bazel`

|      % |  Time | Count |  Mean |   Max | Thread                            |
| -----: | ----: | ----: | ----: | ----: | --------------------------------- |
| 100.0% | 2.52s |     1 | 2.52s | 2.52s | `skyframe-evaluator-memoizing-26` |

##### `2x various events`

|     % |    Time | Count |   Mean |     Max | Thread                           |
| ----: | ------: | ----: | -----: | ------: | -------------------------------- |
| 31.7% | 794.1ms |    17 | 46.7ms | 217.7ms | `skyframe-evaluator-execution-1` |
| 29.2% | 729.8ms |    16 | 45.6ms | 334.0ms | `skyframe-evaluator-execution-0` |
| 20.3% | 508.5ms |    18 | 28.2ms | 149.5ms | `skyframe-evaluator-execution-4` |
| 13.5% | 337.0ms |    16 | 21.1ms |  95.6ms | `skyframe-evaluator-execution-2` |
|  5.3% | 133.8ms |    12 | 11.1ms |  77.3ms | `skyframe-evaluator-execution-3` |

##### `glob`

|     % |    Time | Count |    Mean |     Max | Thread                 |
| ----: | ------: | ----: | ------: | ------: | ---------------------- |
| 17.7% | 435.8ms |     3 | 145.3ms | 322.5ms | `skyframe-evaluator-1` |
| 15.1% | 369.8ms |     2 | 184.9ms | 290.6ms | `skyframe-evaluator-8` |
| 14.0% | 344.2ms |     1 | 344.2ms | 344.2ms | `skyframe-evaluator-4` |
| 11.9% | 291.3ms |     1 | 291.3ms | 291.3ms | `skyframe-evaluator-7` |
| 10.5% | 258.5ms |     1 | 258.5ms | 258.5ms | `skyframe-evaluator-3` |

##### `fetch module file: jq.bzl@0.6.1`

|      % |   Time | Count |   Mean |    Max | Thread                            |
| -----: | -----: | ----: | -----: | -----: | --------------------------------- |
| 100.0% |  2.38s |     1 |  2.38s |  2.38s | `skyframe-evaluator-memoizing-13` |
|  <0.1% | 35.0µs |     1 | 35.0µs | 35.0µs | `skyframe-evaluator-memoizing-4`  |

##### `36x various events`

|     % |    Time | Count |    Mean |     Max | Thread                           |
| ----: | ------: | ----: | ------: | ------: | -------------------------------- |
| 53.2% |   1.17s |     5 | 233.1ms | 346.5ms | `skyframe-evaluator-execution-4` |
| 33.6% | 735.9ms |     3 | 245.3ms | 276.4ms | `skyframe-evaluator-execution-3` |
|  7.0% | 153.3ms |     1 | 153.3ms | 153.3ms | `skyframe-evaluator-execution-1` |
|  6.2% | 136.8ms |     1 | 136.8ms | 136.8ms | `skyframe-evaluator-execution-0` |

##### `32x various events`

|     % |    Time | Count |    Mean |     Max | Thread                           |
| ----: | ------: | ----: | ------: | ------: | -------------------------------- |
| 44.1% | 869.2ms |     1 | 869.2ms | 869.2ms | `skyframe-evaluator-execution-1` |
| 28.4% | 558.3ms |     1 | 558.3ms | 558.3ms | `skyframe-evaluator-execution-0` |
| 27.5% | 541.3ms |     1 | 541.3ms | 541.3ms | `skyframe-evaluator-execution-4` |

##### `28x various events`

|     % |    Time | Count |    Mean |     Max | Thread                           |
| ----: | ------: | ----: | ------: | ------: | -------------------------------- |
| 63.2% |   1.04s |     3 | 345.1ms | 538.2ms | `skyframe-evaluator-execution-4` |
| 20.0% | 328.1ms |     1 | 328.1ms | 328.1ms | `skyframe-evaluator-execution-3` |
| 16.7% | 274.0ms |     1 | 274.0ms | 274.0ms | `skyframe-evaluator-execution-0` |

##### `5x various events`

|     % |    Time | Count |    Mean |     Max | Thread                           |
| ----: | ------: | ----: | ------: | ------: | -------------------------------- |
| 55.0% | 816.4ms |     5 | 163.3ms | 360.4ms | `skyframe-evaluator-execution-1` |
| 20.3% | 301.2ms |     3 | 100.4ms | 212.1ms | `skyframe-evaluator-execution-4` |
| 16.6% | 247.1ms |     1 | 247.1ms | 247.1ms | `skyframe-evaluator-execution-2` |
|  6.9% | 102.9ms |     1 | 102.9ms | 102.9ms | `skyframe-evaluator-execution-3` |
|  1.2% |  18.0ms |     1 |  18.0ms |  18.0ms | `skyframe-evaluator-execution-0` |

##### `74x various events`

|     % |    Time | Count |    Mean |     Max | Thread                           |
| ----: | ------: | ----: | ------: | ------: | -------------------------------- |
| 70.3% | 977.9ms |     3 | 326.0ms | 408.5ms | `skyframe-evaluator-execution-1` |
| 29.7% | 412.5ms |     2 | 206.3ms | 246.3ms | `skyframe-evaluator-execution-3` |

##### `6x various events`

|     % |    Time | Count |    Mean |     Max | Thread                           |
| ----: | ------: | ----: | ------: | ------: | -------------------------------- |
| 32.5% | 389.2ms |     1 | 389.2ms | 389.2ms | `skyframe-evaluator-execution-4` |
| 21.4% | 256.3ms |     2 | 128.2ms | 207.1ms | `skyframe-evaluator-execution-1` |
| 17.8% | 213.1ms |     1 | 213.1ms | 213.1ms | `skyframe-evaluator-execution-2` |
| 15.5% | 185.9ms |     1 | 185.9ms | 185.9ms | `skyframe-evaluator-execution-3` |
| 12.9% | 154.4ms |     2 |  77.2ms | 105.6ms | `skyframe-evaluator-execution-0` |

##### `8x various events`

|     % |    Time | Count |    Mean |     Max | Thread                           |
| ----: | ------: | ----: | ------: | ------: | -------------------------------- |
| 29.3% | 293.5ms |     1 | 293.5ms | 293.5ms | `skyframe-evaluator-execution-1` |
| 27.8% | 279.0ms |     2 | 139.5ms | 147.7ms | `skyframe-evaluator-execution-0` |
| 21.8% | 218.4ms |     1 | 218.4ms | 218.4ms | `skyframe-evaluator-execution-2` |
| 17.3% | 173.9ms |     1 | 173.9ms | 173.9ms | `Main Thread`                    |
|  3.8% |  38.4ms |     2 |  19.2ms |  27.1ms | `skyframe-evaluator-execution-3` |

#### Parents

Parent spans with the largest contribution to each span's total time.

##### `Action.execute`

|    % |      Time | Count |      Mean |       Max | Parent                                                                     |
| ---: | --------: | ----: | --------: | --------: | -------------------------------------------------------------------------- |
| 4.8% | 9m 11.61s |     1 | 9m 11.61s | 9m 11.61s | `Compiling src/google/protobuf/descriptor.cc [for tool]`                   |
| 2.2% |  4m 7.87s |     1 |  4m 7.87s |  4m 7.87s | `Compiling src/google/protobuf/compiler/cpp/message.cc`                    |
| 1.9% | 3m 35.71s |     1 | 3m 35.71s | 3m 35.71s | `Compiling src/google/protobuf/generated_message_reflection.cc [for tool]` |
| 1.8% | 3m 32.25s |     1 | 3m 32.25s | 3m 32.25s | `Compiling src/google/protobuf/compiler/cpp/helpers.cc`                    |
| 1.7% | 3m 10.56s |     1 | 3m 10.56s | 3m 10.56s | `Compiling src/google/protobuf/message.cc`                                 |

##### `Resources acquired`

|      % |   Time | Count |   Mean |       Max | Parent           |
| -----: | -----: | ----: | -----: | --------: | ---------------- |
| 100.0% | 3h 10m |   760 | 15.07s | 9m 11.47s | `Action.execute` |

##### `subprocess.run`

|      % |  Time | Count |   Mean |       Max | Parent               |
| -----: | ----: | ----: | -----: | --------: | -------------------- |
| 100.0% | 3h 9m |   755 | 15.03s | 9m 11.01s | `Resources acquired` |

##### `ParallelEvaluator.eval`

|     % |       Time | Count |       Mean |        Max | Parent                                     |
| ----: | ---------: | ----: | ---------: | ---------: | ------------------------------------------ |
| 99.0% | 39m 18.80s |     1 | 39m 18.80s | 39m 18.80s | `skyframeExecutor.evaluateBuildDriverKeys` |
|  0.6% |     14.31s |     2 |      7.16s |     14.31s | `compute main repo mapping`                |
|  0.3% |      7.57s |     8 |    946.7ms |      3.17s | `parse starlark options`                   |
| <0.1% |    671.7ms |     3 |    223.9ms |    576.2ms | `createConfigurations`                     |
| <0.1% |    479.0ms |     1 |    479.0ms |    479.0ms | `evaluateTargetPatterns`                   |

##### `Parallel Evaluator evaluation`

|      % |       Time | Count |     Mean |        Max | Parent                   |
| -----: | ---------: | ----: | -------: | ---------: | ------------------------ |
| 100.0% | 39m 41.93s |    13 | 3m 3.23s | 39m 18.80s | `ParallelEvaluator.eval` |

##### `runAnalysisAndExecutionPhase`

|      % |       Time | Count |       Mean |        Max | Parent         |
| -----: | ---------: | ----: | ---------: | ---------: | -------------- |
| 100.0% | 39m 20.05s |     1 | 39m 20.05s | 39m 20.05s | `buildTargets` |

##### `skyframeExecutor.evaluateBuildDriverKeys`

|      % |       Time | Count |       Mean |        Max | Parent                         |
| -----: | ---------: | ----: | ---------: | ---------: | ------------------------------ |
| 100.0% | 39m 18.90s |     1 | 39m 18.90s | 39m 18.90s | `runAnalysisAndExecutionPhase` |

##### `sandbox.createFileSystem`

|      % |   Time | Count |    Mean |   Max | Parent               |
| -----: | -----: | ----: | ------: | ----: | -------------------- |
| 100.0% | 58.41s |   288 | 202.8ms | 2.30s | `Resources acquired` |

##### `sandbox.filterInputsAndDirsToCreate`

|      % |   Time | Count |    Mean |   Max | Parent                     |
| -----: | -----: | ----: | ------: | ----: | -------------------------- |
| 100.0% | 45.48s |   268 | 169.7ms | 2.25s | `sandbox.createFileSystem` |

##### `download_and_extract`

|     % |    Time | Count |    Mean |     Max | Parent               |
| ----: | ------: | ----: | ------: | ------: | -------------------- |
| 97.5% |  26.63s |    24 |   1.11s |   6.63s | `_http_archive_impl` |
|  2.5% | 684.7ms |     1 | 684.7ms | 684.7ms | `repository @@zlib+` |

##### `3x various events`

|     % |    Time | Count |    Mean |     Max | Parent                                                           |
| ----: | ------: | ----: | ------: | ------: | ---------------------------------------------------------------- |
| 60.2% |   3.96s |    59 |  67.1ms | 310.8ms | `Resources acquired`                                             |
|  7.3% | 480.7ms |     5 |  96.1ms | 122.9ms | `Action.execute`                                                 |
|  3.7% | 246.2ms |     1 | 246.2ms | 246.2ms | `Compiling src/google/protobuf/compiler/objectivec/map_field.cc` |
|  1.8% | 120.1ms |     1 | 120.1ms | 120.1ms | `Compiling src/google/protobuf/compiler/rust/accessors/map.cc`   |
|  1.6% | 107.9ms |     1 | 107.9ms | 107.9ms | `Compiling src/google/protobuf/compiler/subprocess.cc`           |

##### `4x various events`

|    % |    Time | Count |    Mean |     Max | Parent                                                       |
| ---: | ------: | ----: | ------: | ------: | ------------------------------------------------------------ |
| 7.9% | 359.0ms |     1 | 359.0ms | 359.0ms | `sandbox.createFileSystem`                                   |
| 3.7% | 169.3ms |     1 | 169.3ms | 169.3ms | `Compiling src/google/protobuf/json_enumvalue_options.pb.cc` |
| 2.9% | 133.5ms |     1 | 133.5ms | 133.5ms | `Action.execute`                                             |

##### `extracting: repository @@com_google_protobuf_v25+`

|      % |  Time | Count |  Mean |   Max | Parent                 |
| -----: | ----: | ----: | ----: | ----: | ---------------------- |
| 100.0% | 3.46s |     1 | 3.46s | 3.46s | `download_and_extract` |

##### `Extracting Bazel binary`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 3.42s |     1 | 3.42s | 3.42s | `Launch Blaze` |

##### `7x various events`

|     % |    Time | Count |    Mean |     Max | Parent           |
| ----: | ------: | ----: | ------: | ------: | ---------------- |
| 30.8% | 799.7ms |     5 | 159.9ms | 255.7ms | `Action.execute` |

##### `download file: https://bcr.bazel.build/modules/rules_ruby/0.20.1/MODULE.bazel`

|      % |  Time | Count |    Mean |   Max | Parent                                 |
| -----: | ----: | ----: | ------: | ----: | -------------------------------------- |
| 100.0% | 2.54s |     3 | 847.4ms | 2.40s | `fetch module file: rules_ruby@0.20.1` |

##### `download file: https://bcr.bazel.build/modules/rules_proto/7.1.0/MODULE.bazel`

|      % |  Time | Count |  Mean |   Max | Parent                                 |
| -----: | ----: | ----: | ----: | ----: | -------------------------------------- |
| 100.0% | 2.52s |     1 | 2.52s | 2.52s | `fetch module file: rules_proto@7.1.0` |

##### `2x various events`

|     % |   Time | Count |   Mean |     Max | Parent                     |
| ----: | -----: | ----: | -----: | ------: | -------------------------- |
| 73.1% |  1.83s |    70 | 26.2ms | 334.0ms | `sandbox.createFileSystem` |
|  3.4% | 86.2ms |     3 | 28.7ms |  55.7ms | `Action.execute`           |
|  3.0% | 75.8ms |     1 | 75.8ms |  75.8ms | `actuallyCompleteAction`   |

##### `glob`

|     % |  Time | Count |    Mean |     Max | Parent           |
| ----: | ----: | ----: | ------: | ------: | ---------------- |
| 53.4% | 1.31s |     8 | 163.8ms | 291.3ms | `<toplevel>`     |
| 46.6% | 1.14s |     4 | 286.1ms | 344.2ms | `staleness_test` |

##### `5x various events`

|     % |    Time | Count |    Mean |     Max | Parent               |
| ----: | ------: | ----: | ------: | ------: | -------------------- |
| 35.5% | 527.2ms |     5 | 105.4ms | 212.1ms | `Resources acquired` |

##### `6x various events`

|     % |    Time | Count |    Mean |     Max | Parent                                               |
| ----: | ------: | ----: | ------: | ------: | ---------------------------------------------------- |
| 17.8% | 213.1ms |     1 | 213.1ms | 213.1ms | `Compiling src/google/protobuf/compiler/versions.cc` |
|  4.1% |  48.8ms |     1 |  48.8ms |  48.8ms | `Compiling src/google/protobuf/unknown_field_set.cc` |

##### `8x various events`

|     % |    Time | Count |    Mean |     Max | Parent                                                          |
| ----: | ------: | ----: | ------: | ------: | --------------------------------------------------------------- |
| 21.8% | 218.4ms |     1 | 218.4ms | 218.4ms | `Linking src/google/protobuf/compiler/rust/liboneof.a`          |
| 17.3% | 173.9ms |     1 | 173.9ms | 173.9ms | `buildTargets`                                                  |
|  1.1% |  11.3ms |     1 |  11.3ms |  11.3ms | `Linking src/google/protobuf/compiler/rust/libmessage_stage1.a` |

#### Children

Child spans with the largest contribution to each span's total time.

##### `Action.execute`

|     % |    Time | Count |    Mean |       Max | Child                   |
| ----: | ------: | ----: | ------: | --------: | ----------------------- |
| 99.7% |  3h 10m |   760 |  15.07s | 9m 11.47s | `Resources acquired`    |
| <0.1% | 799.7ms |     5 | 159.9ms |   255.7ms | `7x various events`     |
| <0.1% | 480.7ms |     5 |  96.1ms |   122.9ms | `3x various events`     |
| <0.1% | 326.6ms |     1 | 326.6ms |   326.6ms | `resource_set callback` |
| <0.1% | 133.5ms |     1 | 133.5ms |   133.5ms | `4x various events`     |

##### `Resources acquired`

|     % |    Time | Count |    Mean |       Max | Child                      |
| ----: | ------: | ----: | ------: | --------: | -------------------------- |
| 99.1% |   3h 9m |   755 |  15.03s | 9m 11.01s | `subprocess.run`           |
|  0.5% |  58.41s |   288 | 202.8ms |     2.30s | `sandbox.createFileSystem` |
| <0.1% |   3.96s |    59 |  67.1ms |   310.8ms | `3x various events`        |
| <0.1% | 527.2ms |     5 | 105.4ms |   212.1ms | `5x various events`        |
| <0.1% | 430.3ms |   193 |   2.2ms |   350.4ms | `sandbox.copyOutputs`      |

##### `ParallelEvaluator.eval`

|      % |       Time | Count |     Mean |        Max | Child                           |
| -----: | ---------: | ----: | -------: | ---------: | ------------------------------- |
| 100.0% | 39m 41.93s |    13 | 3m 3.23s | 39m 18.80s | `Parallel Evaluator evaluation` |

##### `buildTargets`

|      % |       Time | Count |       Mean |        Max | Child                                   |
| -----: | ---------: | ----: | ---------: | ---------: | --------------------------------------- |
| 100.0% | 39m 20.05s |     1 | 39m 20.05s | 39m 20.05s | `runAnalysisAndExecutionPhase`          |
|  <0.1% |    481.4ms |     1 |    481.4ms |    481.4ms | `evaluateTargetPatterns`                |
|  <0.1% |    173.9ms |     1 |    173.9ms |    173.9ms | `8x various events`                     |
|  <0.1% |    168.2ms |     1 |    168.2ms |    168.2ms | `BuildSummaryStatsModule.executorInit`  |
|  <0.1% |     88.8ms |     1 |     88.8ms |     88.8ms | `SandboxModule.registerSpawnStrategies` |

##### `runAnalysisAndExecutionPhase`

|      % |       Time | Count |       Mean |        Max | Child                                         |
| -----: | ---------: | ----: | ---------: | ---------: | --------------------------------------------- |
| 100.0% | 39m 18.90s |     1 | 39m 18.90s | 39m 18.90s | `skyframeExecutor.evaluateBuildDriverKeys`    |
|  <0.1% |    763.3ms |     1 |    763.3ms |    763.3ms | `createConfigurations`                        |
|  <0.1% |    181.3ms |     1 |    181.3ms |    181.3ms | `prepareForExecution`                         |
|  <0.1% |     22.7ms |     1 |     22.7ms |     22.7ms | `SkyframeExecutor.getWorkspaceStatusArtifact` |
|  <0.1% |      0.5ms |     2 |      0.2ms |      0.3ms | `ParallelEvaluator.eval`                      |

##### `skyframeExecutor.evaluateBuildDriverKeys`

|      % |       Time | Count |       Mean |        Max | Child                    |
| -----: | ---------: | ----: | ---------: | ---------: | ------------------------ |
| 100.0% | 39m 18.80s |     1 | 39m 18.80s | 39m 18.80s | `ParallelEvaluator.eval` |

##### `Compiling src/google/protobuf/descriptor.cc [for tool]`

|      % |      Time | Count |      Mean |       Max | Child            |
| -----: | --------: | ----: | --------: | --------: | ---------------- |
| 100.0% | 9m 11.61s |     1 | 9m 11.61s | 9m 11.61s | `Action.execute` |

##### `Compiling src/google/protobuf/compiler/cpp/message.cc`

|     % |     Time | Count |     Mean |      Max | Child            |
| ----: | -------: | ----: | -------: | -------: | ---------------- |
| 99.9% | 4m 7.87s |     1 | 4m 7.87s | 4m 7.87s | `Action.execute` |

##### `Compiling src/google/protobuf/generated_message_reflection.cc [for tool]`

|     % |      Time | Count |      Mean |       Max | Child            |
| ----: | --------: | ----: | --------: | --------: | ---------------- |
| 99.9% | 3m 35.71s |     1 | 3m 35.71s | 3m 35.71s | `Action.execute` |

##### `Compiling src/google/protobuf/compiler/cpp/helpers.cc`

|      % |      Time | Count |      Mean |       Max | Child            |
| -----: | --------: | ----: | --------: | --------: | ---------------- |
| 100.0% | 3m 32.25s |     1 | 3m 32.25s | 3m 32.25s | `Action.execute` |

##### `Compiling src/google/protobuf/message.cc`

|      % |      Time | Count |      Mean |       Max | Child            |
| -----: | --------: | ----: | --------: | --------: | ---------------- |
| 100.0% | 3m 10.56s |     1 | 3m 10.56s | 3m 10.56s | `Action.execute` |

##### `Compiling src/google/protobuf/compiler/cpp/field_generators/enum_field.cc`

|      % |      Time | Count |      Mean |       Max | Child            |
| -----: | --------: | ----: | --------: | --------: | ---------------- |
| 100.0% | 2m 46.50s |     1 | 2m 46.50s | 2m 46.50s | `Action.execute` |

##### `Compiling src/google/protobuf/compiler/java/full/map_field.cc`

|     % |      Time | Count |      Mean |       Max | Child            |
| ----: | --------: | ----: | --------: | --------: | ---------------- |
| 99.8% | 2m 41.54s |     1 | 2m 41.54s | 2m 41.54s | `Action.execute` |

##### `Compiling src/google/protobuf/compiler/ruby/ruby_generator.cc`

|     % |      Time | Count |      Mean |       Max | Child            |
| ----: | --------: | ----: | --------: | --------: | ---------------- |
| 99.9% | 2m 35.37s |     1 | 2m 35.37s | 2m 35.37s | `Action.execute` |

##### `Compiling src/google/protobuf/compiler/objectivec/map_field.cc`

|     % |      Time | Count |      Mean |       Max | Child               |
| ----: | --------: | ----: | --------: | --------: | ------------------- |
| 99.8% | 2m 30.20s |     1 | 2m 30.20s | 2m 30.20s | `Action.execute`    |
|  0.2% |   246.2ms |     1 |   246.2ms |   246.2ms | `3x various events` |

##### `Compiling src/google/protobuf/compiler/cpp/message_layout_helper.cc`

|     % |      Time | Count |      Mean |       Max | Child            |
| ----: | --------: | ----: | --------: | --------: | ---------------- |
| 99.8% | 2m 24.93s |     1 | 2m 24.93s | 2m 24.93s | `Action.execute` |

##### `Compiling src/google/protobuf/compiler/java/full/message_field.cc`

|      % |      Time | Count |      Mean |       Max | Child            |
| -----: | --------: | ----: | --------: | --------: | ---------------- |
| 100.0% | 2m 23.89s |     1 | 2m 23.89s | 2m 23.89s | `Action.execute` |

##### `Compiling src/google/protobuf/compiler/csharp/csharp_repeated_enum_field.cc`

|     % |      Time | Count |      Mean |       Max | Child                    |
| ----: | --------: | ----: | --------: | --------: | ------------------------ |
| 99.8% | 2m 20.56s |     1 | 2m 20.56s | 2m 20.56s | `Action.execute`         |
|  0.2% |   259.2ms |     1 |   259.2ms |   259.2ms | `actuallyCompleteAction` |

##### `Compiling src/google/protobuf/compiler/objectivec/message.cc`

|      % |      Time | Count |      Mean |       Max | Child            |
| -----: | --------: | ----: | --------: | --------: | ---------------- |
| 100.0% | 2m 14.32s |     1 | 2m 14.32s | 2m 14.32s | `Action.execute` |

##### `Compiling src/google/protobuf/json_enumvalue_options.pb.cc`

|     % |      Time | Count |      Mean |       Max | Child               |
| ----: | --------: | ----: | --------: | --------: | ------------------- |
| 99.9% | 2m 14.20s |     1 | 2m 14.20s | 2m 14.20s | `Action.execute`    |
|  0.1% |   169.3ms |     1 |   169.3ms |   169.3ms | `4x various events` |

##### `sandbox.createFileSystem`

|     % |    Time | Count |    Mean |     Max | Child                                 |
| ----: | ------: | ----: | ------: | ------: | ------------------------------------- |
| 77.9% |  45.48s |   268 | 169.7ms |   2.25s | `sandbox.filterInputsAndDirsToCreate` |
|  4.0% |   2.35s |   203 |  11.6ms | 346.1ms | `sandbox.createInputs`                |
|  3.1% |   1.83s |    70 |  26.2ms | 334.0ms | `2x various events`                   |
|  2.4% |   1.39s |   200 |   7.0ms | 354.2ms | `sandbox.createDirectories`           |
|  0.6% | 359.0ms |     1 | 359.0ms | 359.0ms | `4x various events`                   |

##### `download_and_extract`

|     % |  Time | Count |  Mean |   Max | Child                                               |
| ----: | ----: | ----: | ----: | ----: | --------------------------------------------------- |
| 12.7% | 3.46s |     1 | 3.46s | 3.46s | `extracting: repository @@com_google_protobuf_v25+` |
|  6.0% | 1.64s |     1 | 1.64s | 1.64s | `extracting: repository @@rules_go+`                |
|  5.6% | 1.52s |     1 | 1.52s | 1.52s | `extracting: repository @@rules_android+`           |
|  5.2% | 1.43s |     1 | 1.43s | 1.43s | `extracting: repository @@rules_rust+`              |
|  4.7% | 1.28s |     1 | 1.28s | 1.28s | `extracting: repository @@rules_python+`            |

##### `35x various events`

|    % |    Time | Count |    Mean |     Max | Child                                                      |
| ---: | ------: | ----: | ------: | ------: | ---------------------------------------------------------- |
| 1.8% | 325.7ms |     1 | 325.7ms | 325.7ms | `Linking upb_generator/libfile_layout_stage0.a [for tool]` |

##### `34x various events`

|    % |    Time | Count |    Mean |     Max | Child                                                                 |
| ---: | ------: | ----: | ------: | ------: | --------------------------------------------------------------------- |
| 9.2% | 282.1ms |     1 | 282.1ms | 282.1ms | `Linking src/google/protobuf/compiler/python/libnames.a`              |
| 8.6% | 263.0ms |     1 | 263.0ms | 263.0ms | `Linking src/google/protobuf/compiler/objectivec/libnames_internal.a` |

##### `fetch module file: rules_ruby@0.20.1`

|     % |  Time | Count |    Mean |   Max | Child                                                                           |
| ----: | ----: | ----: | ------: | ----: | ------------------------------------------------------------------------------- |
| 99.3% | 2.54s |     3 | 847.4ms | 2.40s | `download file: https://bcr.bazel.build/modules/rules_ruby/0.20.1/MODULE.bazel` |

##### `fetch module file: rules_proto@7.1.0`

|     % |  Time | Count |  Mean |   Max | Child                                                                           |
| ----: | ----: | ----: | ----: | ----: | ------------------------------------------------------------------------------- |
| 99.9% | 2.52s |     1 | 2.52s | 2.52s | `download file: https://bcr.bazel.build/modules/rules_proto/7.1.0/MODULE.bazel` |

##### `fetch module file: jq.bzl@0.6.1`

|      % |  Time | Count |  Mean |   Max | Child                                                                      |
| -----: | ----: | ----: | ----: | ----: | -------------------------------------------------------------------------- |
| 100.0% | 2.38s |     1 | 2.38s | 2.38s | `download file: https://bcr.bazel.build/modules/jq.bzl/0.6.1/MODULE.bazel` |

##### `32x various events`

|     % |    Time | Count |    Mean |     Max | Child                                                                 |
| ----: | ------: | ----: | ------: | ------: | --------------------------------------------------------------------- |
| 20.6% | 405.2ms |     1 | 405.2ms | 405.2ms | `Linking src/google/protobuf/compiler/java/libinternal_helpers.a`     |
| 17.2% | 339.4ms |     1 | 339.4ms | 339.4ms | `Linking src/google/protobuf/compiler/libcode_generator.a [for tool]` |

#### Longest instances

Instances of each span with the most time.

##### `Action.execute`

|    % |      Time |      Start | Thread                           |
| ---: | --------: | ---------: | -------------------------------- |
| 4.8% | 9m 11.61s |  8m 55.19s | `skyframe-evaluator-execution-3` |
| 2.2% |  4m 7.87s | 23m 52.62s | `skyframe-evaluator-execution-1` |
| 1.9% | 3m 35.71s | 23m 40.72s | `skyframe-evaluator-execution-3` |
| 1.8% | 3m 32.25s | 11m 38.98s | `skyframe-evaluator-execution-2` |
| 1.7% | 3m 10.56s |  8m 27.72s | `skyframe-evaluator-execution-0` |

##### `Resources acquired`

|    % |      Time |      Start | Thread                           |
| ---: | --------: | ---------: | -------------------------------- |
| 4.8% | 9m 11.47s |  8m 55.21s | `skyframe-evaluator-execution-3` |
| 2.2% |  4m 7.76s | 23m 52.69s | `skyframe-evaluator-execution-1` |
| 1.9% | 3m 35.41s | 23m 40.77s | `skyframe-evaluator-execution-3` |
| 1.9% | 3m 32.23s | 11m 38.98s | `skyframe-evaluator-execution-2` |
| 1.7% | 3m 10.44s |  8m 27.82s | `skyframe-evaluator-execution-0` |

##### `subprocess.run`

|    % |      Time |      Start | Thread                           |
| ---: | --------: | ---------: | -------------------------------- |
| 4.9% | 9m 11.01s |  8m 55.66s | `skyframe-evaluator-execution-3` |
| 2.2% |  4m 6.86s | 23m 53.58s | `skyframe-evaluator-execution-1` |
| 1.9% | 3m 34.81s | 23m 41.27s | `skyframe-evaluator-execution-3` |
| 1.9% | 3m 31.62s | 11m 39.56s | `skyframe-evaluator-execution-2` |
| 1.7% |  3m 9.91s |  8m 28.35s | `skyframe-evaluator-execution-0` |

##### `ParallelEvaluator.eval`

|     % |       Time |  Start | Thread        |
| ----: | ---------: | -----: | ------------- |
| 99.0% | 39m 18.80s | 36.56s | `Main Thread` |
|  0.6% |     14.31s | 12.16s | `Main Thread` |
|  0.1% |      3.17s | 30.94s | `Main Thread` |
|  0.1% |      2.18s | 28.76s | `Main Thread` |
|  0.1% |      1.49s | 27.27s | `Main Thread` |

##### `Parallel Evaluator evaluation`

|     % |       Time |  Start | Thread        |
| ----: | ---------: | -----: | ------------- |
| 99.0% | 39m 18.80s | 36.56s | `Main Thread` |
|  0.6% |     14.31s | 12.16s | `Main Thread` |
|  0.1% |      3.17s | 30.94s | `Main Thread` |
|  0.1% |      2.18s | 28.76s | `Main Thread` |
|  0.1% |      1.49s | 27.27s | `Main Thread` |

##### `buildTargets`

|      % |       Time |  Start | Thread        |
| -----: | ---------: | -----: | ------------- |
| 100.0% | 39m 21.22s | 34.35s | `Main Thread` |

##### `runAnalysisAndExecutionPhase`

|      % |       Time |  Start | Thread        |
| -----: | ---------: | -----: | ------------- |
| 100.0% | 39m 20.05s | 35.38s | `Main Thread` |

##### `skyframeExecutor.evaluateBuildDriverKeys`

|      % |       Time |  Start | Thread        |
| -----: | ---------: | -----: | ------------- |
| 100.0% | 39m 18.90s | 36.47s | `Main Thread` |

##### `Compiling src/google/protobuf/descriptor.cc [for tool]`

|      % |      Time |     Start | Thread                           | Attributes            |
| -----: | --------: | --------: | -------------------------------- | --------------------- |
| 100.0% | 9m 11.62s | 8m 55.19s | `skyframe-evaluator-execution-3` | `mnemonic=CppCompile` |

##### `Compiling src/google/protobuf/compiler/cpp/message.cc`

|      % |     Time |      Start | Thread                           | Attributes            |
| -----: | -------: | ---------: | -------------------------------- | --------------------- |
| 100.0% | 4m 8.03s | 23m 52.61s | `skyframe-evaluator-execution-1` | `mnemonic=CppCompile` |

##### `Compiling src/google/protobuf/generated_message_reflection.cc [for tool]`

|      % |      Time |      Start | Thread                           | Attributes            |
| -----: | --------: | ---------: | -------------------------------- | --------------------- |
| 100.0% | 3m 35.85s | 23m 40.72s | `skyframe-evaluator-execution-3` | `mnemonic=CppCompile` |

##### `Compiling src/google/protobuf/compiler/cpp/helpers.cc`

|      % |      Time |      Start | Thread                           | Attributes            |
| -----: | --------: | ---------: | -------------------------------- | --------------------- |
| 100.0% | 3m 32.27s | 11m 38.97s | `skyframe-evaluator-execution-2` | `mnemonic=CppCompile` |

##### `Compiling src/google/protobuf/message.cc`

|      % |      Time |     Start | Thread                           | Attributes            |
| -----: | --------: | --------: | -------------------------------- | --------------------- |
| 100.0% | 3m 10.61s | 8m 27.72s | `skyframe-evaluator-execution-0` | `mnemonic=CppCompile` |

##### `Compiling src/google/protobuf/compiler/cpp/field_generators/enum_field.cc`

|      % |      Time |      Start | Thread                           | Attributes            |
| -----: | --------: | ---------: | -------------------------------- | --------------------- |
| 100.0% | 2m 46.56s | 23m 22.78s | `skyframe-evaluator-execution-2` | `mnemonic=CppCompile` |

##### `Compiling src/google/protobuf/compiler/java/full/map_field.cc`

|      % |      Time |      Start | Thread                           | Attributes            |
| -----: | --------: | ---------: | -------------------------------- | --------------------- |
| 100.0% | 2m 41.83s | 21m 22.90s | `skyframe-evaluator-execution-0` | `mnemonic=CppCompile` |

##### `Compiling src/google/protobuf/compiler/ruby/ruby_generator.cc`

|      % |      Time |      Start | Thread                           | Attributes            |
| -----: | --------: | ---------: | -------------------------------- | --------------------- |
| 100.0% | 2m 35.45s | 23m 30.81s | `skyframe-evaluator-execution-4` | `mnemonic=CppCompile` |

##### `Compiling src/google/protobuf/compiler/objectivec/map_field.cc`

|      % |      Time |    Start | Thread                           | Attributes            |
| -----: | --------: | -------: | -------------------------------- | --------------------- |
| 100.0% | 2m 30.58s | 9m 6.70s | `skyframe-evaluator-execution-4` | `mnemonic=CppCompile` |

##### `Compiling src/google/protobuf/compiler/cpp/message_layout_helper.cc`

|      % |      Time |      Start | Thread                           | Attributes            |
| -----: | --------: | ---------: | -------------------------------- | --------------------- |
| 100.0% | 2m 25.18s | 21m 27.08s | `skyframe-evaluator-execution-1` | `mnemonic=CppCompile` |

##### `Compiling src/google/protobuf/compiler/java/full/message_field.cc`

|      % |      Time |     Start | Thread                           | Attributes            |
| -----: | --------: | --------: | -------------------------------- | --------------------- |
| 100.0% | 2m 23.96s | 24m 5.13s | `skyframe-evaluator-execution-0` | `mnemonic=CppCompile` |

##### `Compiling src/google/protobuf/compiler/csharp/csharp_repeated_enum_field.cc`

|      % |      Time |      Start | Thread                           | Attributes            |
| -----: | --------: | ---------: | -------------------------------- | --------------------- |
| 100.0% | 2m 20.87s | 10m 40.70s | `skyframe-evaluator-execution-1` | `mnemonic=CppCompile` |

##### `Compiling src/google/protobuf/compiler/objectivec/message.cc`

|      % |      Time |      Start | Thread                           | Attributes            |
| -----: | --------: | ---------: | -------------------------------- | --------------------- |
| 100.0% | 2m 14.36s | 11m 38.07s | `skyframe-evaluator-execution-4` | `mnemonic=CppCompile` |

##### `Compiling src/google/protobuf/json_enumvalue_options.pb.cc`

|      % |      Time |     Start | Thread                           | Attributes            |
| -----: | --------: | --------: | -------------------------------- | --------------------- |
| 100.0% | 2m 14.34s | 9m 24.57s | `skyframe-evaluator-execution-2` | `mnemonic=CppCompile` |
|  <0.1% |    19.4ms | 9m 24.17s | `skyframe-evaluator-execution-2` |                       |

##### `sandbox.createFileSystem`

|    % |  Time |      Start | Thread                           |
| ---: | ----: | ---------: | -------------------------------- |
| 3.9% | 2.30s | 10m 41.13s | `skyframe-evaluator-execution-1` |
| 3.8% | 2.22s | 11m 38.31s | `skyframe-evaluator-execution-4` |
| 3.3% | 1.96s |  24m 5.34s | `skyframe-evaluator-execution-0` |
| 2.7% | 1.55s | 29m 34.37s | `skyframe-evaluator-execution-4` |
| 2.3% | 1.36s | 27m 16.93s | `skyframe-evaluator-execution-3` |

##### `sandbox.filterInputsAndDirsToCreate`

|    % |  Time |      Start | Thread                           |
| ---: | ----: | ---------: | -------------------------------- |
| 4.9% | 2.25s | 10m 41.16s | `skyframe-evaluator-execution-1` |
| 4.3% | 1.95s |  24m 5.34s | `skyframe-evaluator-execution-0` |
| 4.0% | 1.83s | 11m 38.31s | `skyframe-evaluator-execution-4` |
| 3.4% | 1.53s | 29m 34.39s | `skyframe-evaluator-execution-4` |
| 3.0% | 1.36s | 27m 16.93s | `skyframe-evaluator-execution-3` |

##### `download_and_extract`

|     % |  Time |  Start | Thread                                                  |
| ----: | ----: | -----: | ------------------------------------------------------- |
| 24.3% | 6.63s | 14.06s | `starlark-repository-com_google_protobuf_v-0 (Virtual)` |
| 17.7% | 4.83s | 37.25s | `starlark-repository-rules_kotlin-0 (Virtual)`          |
|  8.7% | 2.38s | 14.05s | `starlark-repository-rules_fuzzing-0 (Virtual)`         |
|  7.0% | 1.92s | 37.80s | `starlark-repository-rules_go-0 (Virtual)`              |
|  6.7% | 1.83s | 37.80s | `starlark-repository-rules_android-0 (Virtual)`         |

##### `16x various events`

|    % |    Time |      Start | Thread                           |
| ---: | ------: | ---------: | -------------------------------- |
| 2.2% | 482.6ms | 15m 57.72s | `skyframe-evaluator-execution-2` |
| 2.2% | 462.7ms | 17m 51.14s | `skyframe-evaluator-execution-1` |
| 2.0% | 425.0ms | 16m 25.04s | `skyframe-evaluator-execution-4` |
| 1.8% | 381.8ms | 19m 44.52s | `skyframe-evaluator-execution-2` |
| 1.7% | 374.8ms | 13m 52.32s | `skyframe-evaluator-execution-4` |

##### `35x various events`

|    % |    Time |      Start | Thread                           |
| ---: | ------: | ---------: | -------------------------------- |
| 7.0% |   1.23s | 33m 25.43s | `skyframe-evaluator-execution-1` |
| 3.2% | 564.2ms | 19m 36.25s | `skyframe-evaluator-execution-0` |
| 2.5% | 445.1ms | 20m 37.66s | `skyframe-evaluator-execution-0` |
| 2.4% | 415.9ms | 27m 40.20s | `skyframe-evaluator-execution-4` |
| 2.2% | 390.9ms |  3m 46.83s | `skyframe-evaluator-execution-0` |

##### `trashPath.deleteTree`

|     % |    Time |      Start | Thread         |
| ----: | ------: | ---------: | -------------- |
| 11.5% |   1.60s | 32m 16.62s | `tree-deleter` |
|  7.5% |   1.05s | 37m 56.53s | `tree-deleter` |
|  6.6% | 927.5ms | 30m 15.15s | `tree-deleter` |
|  6.0% | 832.8ms | 36m 56.94s | `tree-deleter` |
|  5.6% | 789.5ms | 28m 21.90s | `tree-deleter` |

##### `12x various events`

|    % |    Time |      Start | Thread                           |
| ---: | ------: | ---------: | -------------------------------- |
| 5.1% | 595.1ms |  4m 10.32s | `skyframe-evaluator-execution-4` |
| 5.0% | 591.7ms | 17m 36.85s | `skyframe-evaluator-execution-4` |
| 4.5% | 530.1ms | 23m 30.35s | `skyframe-evaluator-execution-4` |
| 4.2% | 489.5ms | 37m 34.21s | `skyframe-evaluator-execution-4` |
| 4.0% | 474.6ms |  26m 7.12s | `skyframe-evaluator-execution-4` |

##### `@@com_google_protobuf_v25+`

|     % |    Time |  Start | Thread                            |
| ----: | ------: | -----: | --------------------------------- |
| 95.0% |   7.14s | 13.71s | `skyframe-evaluator-memoizing-4`  |
|  1.7% | 127.1ms | 21.02s | `skyframe-evaluator-memoizing-13` |
|  1.5% | 115.5ms | 13.58s | `skyframe-evaluator-memoizing-4`  |
|  1.1% |  85.6ms | 20.87s | `skyframe-evaluator-memoizing-4`  |
|  0.4% |  31.2ms | 20.97s | `skyframe-evaluator-memoizing-21` |

##### `15x various events`

|     % |    Time |      Start | Thread                           |
| ----: | ------: | ---------: | -------------------------------- |
| 10.0% | 709.7ms | 28m 20.91s | `skyframe-evaluator-execution-3` |
|  9.9% | 703.4ms | 28m 20.91s | `skyframe-evaluator-execution-1` |
|  8.5% | 608.2ms |   5m 4.36s | `skyframe-evaluator-execution-3` |
|  8.2% | 586.6ms | 38m 13.44s | `skyframe-evaluator-execution-4` |
|  7.1% | 506.7ms | 21m 10.91s | `skyframe-evaluator-execution-3` |

##### `3x various events`

|    % |    Time |      Start | Thread                           |
| ---: | ------: | ---------: | -------------------------------- |
| 7.0% | 460.9ms |  15m 1.87s | `skyframe-evaluator-execution-0` |
| 5.4% | 352.4ms |  13m 1.35s | `skyframe-evaluator-execution-1` |
| 5.2% | 343.5ms | 17m 16.66s | `skyframe-evaluator-execution-4` |
| 4.7% | 310.8ms | 31m 47.86s | `skyframe-evaluator-execution-4` |
| 4.1% | 270.8ms | 30m 45.33s | `skyframe-evaluator-execution-1` |

##### `13x various events`

|    % |    Time |      Start | Thread                           |
| ---: | ------: | ---------: | -------------------------------- |
| 9.6% | 594.8ms | 30m 14.68s | `skyframe-evaluator-execution-0` |
| 9.0% | 558.0ms | 15m 12.37s | `skyframe-evaluator-execution-2` |
| 8.4% | 524.0ms |  3m 16.93s | `skyframe-evaluator-execution-1` |
| 7.1% | 439.9ms | 21m 21.70s | `skyframe-evaluator-execution-2` |
| 6.6% | 412.0ms | 37m 56.16s | `skyframe-evaluator-execution-2` |

##### `@@rules_kotlin+`

|      % |  Time |  Start | Thread                 |
| -----: | ----: | -----: | ---------------------- |
| 100.0% | 4.92s | 37.23s | `skyframe-evaluator-9` |
|  <0.1% | 2.0µs | 37.23s | `skyframe-evaluator-9` |

##### `4x various events`

|     % |    Time |      Start | Thread                           |
| ----: | ------: | ---------: | -------------------------------- |
| 10.3% | 470.3ms | 23m 21.82s | `skyframe-evaluator-execution-2` |
|  9.1% | 414.8ms |  24m 4.46s | `skyframe-evaluator-execution-0` |
|  7.9% | 359.0ms |  8m 30.40s | `skyframe-evaluator-execution-4` |
|  7.7% | 349.8ms |  8m 17.23s | `skyframe-evaluator-execution-3` |
|  7.4% | 338.5ms | 10m 39.83s | `skyframe-evaluator-execution-1` |

##### `4x trashPath.deleteTree`

|    % |    Time |      Start | Thread         |
| ---: | ------: | ---------: | -------------- |
| 9.4% | 390.8ms | 37m 12.94s | `tree-deleter` |
| 5.0% | 209.6ms | 35m 55.96s | `tree-deleter` |
| 4.3% | 179.2ms |  2m 11.94s | `tree-deleter` |
| 4.2% | 175.6ms |  1m 15.45s | `tree-deleter` |
| 4.2% | 174.4ms |   2m 2.30s | `tree-deleter` |

##### `fetching: repository @@rules_kotlin+`

|     % |   Time |  Start | Thread                                              |
| ----: | -----: | -----: | --------------------------------------------------- |
| 98.7% |  3.89s | 37.25s | `downloads[repository @@rules_kotlin+]-0 (Virtual)` |
|  1.2% | 48.8ms | 42.09s | `downloads[repository @@rules_kotlin+]-0 (Virtual)` |
|  0.1% |  2.2ms | 42.14s | `downloads[repository @@rules_kotlin+]-0 (Virtual)` |

##### `2x trashPath.deleteTree`

|    % |    Time |      Start | Thread         |
| ---: | ------: | ---------: | -------------- |
| 8.2% | 320.5ms | 16m 11.85s | `tree-deleter` |
| 5.8% | 226.0ms | 17m 40.91s | `tree-deleter` |
| 4.9% | 191.8ms | 32m 50.91s | `tree-deleter` |
| 4.6% | 181.0ms | 36m 24.48s | `tree-deleter` |
| 4.3% | 166.4ms | 30m 51.63s | `tree-deleter` |

##### `extracting: repository @@com_google_protobuf_v25+`

|      % |  Time |  Start | Thread                                                  |
| -----: | ----: | -----: | ------------------------------------------------------- |
| 100.0% | 3.46s | 17.21s | `starlark-repository-com_google_protobuf_v-0 (Virtual)` |

##### `Extracting Bazel binary`

|      % |  Time | Start | Thread        |
| -----: | ----: | ----: | ------------- |
| 100.0% | 3.42s |   0ms | `Main Thread` |

##### `@@rules_fuzzing+`

|     % |    Time |  Start | Thread                            |
| ----: | ------: | -----: | --------------------------------- |
| 96.5% |   3.14s | 13.70s | `skyframe-evaluator-memoizing-30` |
|  3.5% | 114.6ms | 13.59s | `skyframe-evaluator-memoizing-30` |
| <0.1% |   0.1ms | 12.56s | `skyframe-evaluator-memoizing-0`  |

##### `fetching: repository @@com_google_protobuf_v25+`

|      % |  Time |  Start | Thread                                                         |
| -----: | ----: | -----: | -------------------------------------------------------------- |
| 100.0% | 3.08s | 14.12s | `downloads[repository @@com_google_protobuf_v25+]-0 (Virtual)` |

##### `34x various events`

|     % |    Time |      Start | Thread                           |
| ----: | ------: | ---------: | -------------------------------- |
| 26.8% | 821.6ms | 37m 57.36s | `skyframe-evaluator-execution-0` |
| 20.1% | 615.3ms | 19m 48.95s | `skyframe-evaluator-execution-4` |
| 19.1% | 585.7ms |   5m 3.56s | `skyframe-evaluator-execution-4` |
| 17.9% | 550.1ms | 39m 28.81s | `skyframe-evaluator-execution-0` |
| 12.0% | 369.1ms | 39m 16.36s | `skyframe-evaluator-execution-1` |

##### `9x various events`

|     % |    Time |      Start | Thread                           |
| ----: | ------: | ---------: | -------------------------------- |
| 14.8% | 452.9ms |   9m 6.36s | `skyframe-evaluator-execution-4` |
| 14.0% | 428.5ms |  21m 2.58s | `skyframe-evaluator-execution-1` |
| 12.9% | 395.9ms |  4m 47.79s | `skyframe-evaluator-execution-2` |
| 11.5% | 352.3ms | 38m 29.10s | `skyframe-evaluator-execution-2` |
|  7.7% | 235.2ms |   6m 1.77s | `skyframe-evaluator-execution-0` |

##### `6x trashPath.deleteTree`

|     % |    Time |      Start | Thread         |
| ----: | ------: | ---------: | -------------- |
| 18.8% | 504.2ms | 36m 56.42s | `tree-deleter` |
| 10.6% | 284.5ms | 34m 35.44s | `tree-deleter` |
| 10.4% | 279.2ms |   3m 4.52s | `tree-deleter` |
|  9.4% | 250.5ms |  1m 54.11s | `tree-deleter` |
|  8.7% | 232.2ms |   5m 5.15s | `tree-deleter` |

##### `7x various events`

|     % |    Time |      Start | Thread                           |
| ----: | ------: | ---------: | -------------------------------- |
| 10.1% | 262.7ms | 13m 24.65s | `skyframe-evaluator-execution-0` |
|  9.8% | 255.7ms |  13m 2.10s | `skyframe-evaluator-execution-1` |
|  9.6% | 250.5ms | 15m 36.42s | `skyframe-evaluator-execution-1` |
|  9.5% | 247.1ms | 14m 15.13s | `skyframe-evaluator-execution-1` |
|  8.5% | 220.4ms |  7m 42.40s | `skyframe-evaluator-execution-3` |

##### `fetch module file: rules_ruby@0.20.1`

|     % |   Time |  Start | Thread                            |
| ----: | -----: | -----: | --------------------------------- |
| 93.9% |  2.40s | 12.82s | `skyframe-evaluator-memoizing-19` |
|  3.2% | 82.5ms | 15.32s | `skyframe-evaluator-memoizing-19` |
|  2.9% | 73.4ms | 15.24s | `skyframe-evaluator-memoizing-19` |
| <0.1% |  0.1ms | 12.56s | `skyframe-evaluator-memoizing-2`  |

##### `download file: https://bcr.bazel.build/modules/rules_ruby/0.20.1/MODULE.bazel`

|     % |   Time |  Start | Thread                            |
| ----: | -----: | -----: | --------------------------------- |
| 94.5% |  2.40s | 12.82s | `skyframe-evaluator-memoizing-19` |
|  2.8% | 71.2ms | 15.24s | `skyframe-evaluator-memoizing-19` |
|  2.7% | 68.6ms | 15.32s | `skyframe-evaluator-memoizing-19` |

##### `fetch module file: rules_proto@7.1.0`

|      % |  Time |  Start | Thread                            |
| -----: | ----: | -----: | --------------------------------- |
| 100.0% | 2.52s | 12.78s | `skyframe-evaluator-memoizing-26` |
|  <0.1% | 1.1ms | 12.52s | `skyframe-evaluator-memoizing-1`  |

##### `download file: https://bcr.bazel.build/modules/rules_proto/7.1.0/MODULE.bazel`

|      % |  Time |  Start | Thread                            |
| -----: | ----: | -----: | --------------------------------- |
| 100.0% | 2.52s | 12.79s | `skyframe-evaluator-memoizing-26` |

##### `2x various events`

|     % |    Time |      Start | Thread                           |
| ----: | ------: | ---------: | -------------------------------- |
| 13.3% | 334.0ms | 13m 25.57s | `skyframe-evaluator-execution-0` |
|  9.3% | 232.9ms | 37m 17.44s | `skyframe-evaluator-execution-0` |
|  8.7% | 217.7ms | 10m 40.49s | `skyframe-evaluator-execution-1` |
|  6.3% | 157.5ms |  7m 49.69s | `skyframe-evaluator-execution-1` |
|  6.0% | 149.5ms | 17m 41.03s | `skyframe-evaluator-execution-4` |

##### `glob`

|     % |    Time |  Start | Thread                 |
| ----: | ------: | -----: | ---------------------- |
| 14.0% | 344.2ms | 45.03s | `skyframe-evaluator-4` |
| 13.1% | 322.5ms | 45.05s | `skyframe-evaluator-1` |
| 11.9% | 291.3ms | 45.05s | `skyframe-evaluator-7` |
| 11.8% | 290.6ms | 45.07s | `skyframe-evaluator-8` |
| 10.5% | 258.5ms | 45.05s | `skyframe-evaluator-3` |

##### `fetch module file: jq.bzl@0.6.1`

|      % |   Time |  Start | Thread                            |
| -----: | -----: | -----: | --------------------------------- |
| 100.0% |  2.38s | 12.82s | `skyframe-evaluator-memoizing-13` |
|  <0.1% | 35.0µs | 12.60s | `skyframe-evaluator-memoizing-4`  |

##### `36x various events`

|     % |    Time |      Start | Thread                           |
| ----: | ------: | ---------: | -------------------------------- |
| 15.8% | 346.5ms |  1m 14.86s | `skyframe-evaluator-execution-4` |
| 12.6% | 276.4ms | 39m 15.12s | `skyframe-evaluator-execution-3` |
| 12.3% | 268.5ms |  6m 35.29s | `skyframe-evaluator-execution-3` |
| 10.2% | 223.2ms |  1m 20.92s | `skyframe-evaluator-execution-4` |
| 10.0% | 219.9ms |  1m 20.41s | `skyframe-evaluator-execution-4` |

##### `32x various events`

|     % |    Time |      Start | Thread                           |
| ----: | ------: | ---------: | -------------------------------- |
| 44.1% | 869.2ms | 35m 26.28s | `skyframe-evaluator-execution-1` |
| 28.4% | 558.3ms | 20m 19.63s | `skyframe-evaluator-execution-0` |
| 27.5% | 541.3ms | 19m 21.36s | `skyframe-evaluator-execution-4` |

##### `28x various events`

|     % |    Time |      Start | Thread                           |
| ----: | ------: | ---------: | -------------------------------- |
| 32.9% | 538.2ms |  4m 26.60s | `skyframe-evaluator-execution-4` |
| 26.5% | 433.5ms | 39m 13.17s | `skyframe-evaluator-execution-4` |
| 20.0% | 328.1ms | 39m 13.18s | `skyframe-evaluator-execution-3` |
| 16.7% | 274.0ms | 39m 13.17s | `skyframe-evaluator-execution-0` |
|  3.9% |  63.8ms |  1m 27.44s | `skyframe-evaluator-execution-4` |

##### `5x various events`

|     % |    Time |      Start | Thread                           |
| ----: | ------: | ---------: | -------------------------------- |
| 24.3% | 360.4ms | 30m 47.23s | `skyframe-evaluator-execution-1` |
| 16.6% | 247.1ms |  7m 48.96s | `skyframe-evaluator-execution-2` |
| 14.3% | 212.1ms | 28m 38.48s | `skyframe-evaluator-execution-4` |
| 10.6% | 157.0ms |  32m 2.20s | `skyframe-evaluator-execution-1` |
|  7.8% | 115.8ms | 14m 15.65s | `skyframe-evaluator-execution-1` |

##### `74x various events`

|     % |    Time |     Start | Thread                           |
| ----: | ------: | --------: | -------------------------------- |
| 29.4% | 408.5ms | 1m 22.33s | `skyframe-evaluator-execution-1` |
| 25.6% | 355.8ms | 2m 13.45s | `skyframe-evaluator-execution-1` |
| 17.7% | 246.3ms | 2m 26.03s | `skyframe-evaluator-execution-3` |
| 15.4% | 213.6ms | 2m 10.79s | `skyframe-evaluator-execution-1` |
| 12.0% | 166.2ms | 2m 21.48s | `skyframe-evaluator-execution-3` |

##### `6x various events`

|     % |    Time |      Start | Thread                           |
| ----: | ------: | ---------: | -------------------------------- |
| 32.5% | 389.2ms | 31m 49.22s | `skyframe-evaluator-execution-4` |
| 17.8% | 213.1ms | 15m 56.19s | `skyframe-evaluator-execution-2` |
| 17.3% | 207.1ms | 23m 52.52s | `skyframe-evaluator-execution-1` |
| 15.5% | 185.9ms |  7m 42.02s | `skyframe-evaluator-execution-3` |
|  8.8% | 105.6ms | 29m 33.93s | `skyframe-evaluator-execution-0` |

##### `8x various events`

|     % |    Time |      Start | Thread                           |
| ----: | ------: | ---------: | -------------------------------- |
| 29.3% | 293.5ms |  37m 1.62s | `skyframe-evaluator-execution-1` |
| 21.8% | 218.4ms | 32m 49.49s | `skyframe-evaluator-execution-2` |
| 17.3% | 173.9ms | 39m 55.39s | `Main Thread`                    |
| 14.7% | 147.7ms | 13m 16.28s | `skyframe-evaluator-execution-0` |
| 13.1% | 131.3ms | 17m 20.79s | `skyframe-evaluator-execution-0` |

### Count

Thread spans with the most occurrences recorded.

|     % |  Count | Span                                    |
| ----: | -----: | --------------------------------------- |
| 43.1% | 10,156 | `Worker metrics collection`             |
|  4.7% |  1,106 | `Action.execute`                        |
|  3.5% |    833 | `trashPath.deleteTree`                  |
|  3.2% |    760 | `Resources acquired`                    |
|  3.2% |    755 | `subprocess.run`                        |
|  2.3% |    541 | `action.prepare`                        |
|  2.3% |    541 | `actuallyCompleteAction`                |
|  2.3% |    539 | `postprocessing.run`                    |
|  2.3% |    538 | `checkOutputs`                          |
|  2.3% |    534 | `outputService.finalizeAction`          |
|  1.2% |    288 | `sandbox.createFileSystem`              |
|  1.1% |    268 | `sandbox.filterInputsAndDirsToCreate`   |
|  1.0% |    243 | `16x various events`                    |
|  0.9% |    203 | `sandbox.createInputs`                  |
|  0.8% |    200 | `sandbox.createDirectories`             |
|  0.8% |    199 | `sandbox.populateInputsAndDirsToCreate` |
|  0.8% |    196 | `AbstractSpawnStrategy.getInputMapping` |
|  0.8% |    196 | `context.prefetchInputs`                |
|  0.8% |    193 | `sandbox.copyOutputs`                   |
|  0.8% |    193 | `sandbox.verifyPostCondition`           |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % |  Count | Span                                                                                       |
| ----: | -----: | ------------------------------------------------------------------------------------------ |
| 43.1% | 10,156 | `Worker metrics collection`                                                                |
|  4.7% |  1,106 | `Action.execute`                                                                           |
|  3.2% |    760 | `Resources acquired`                                                                       |
|  3.2% |    755 | `subprocess.run`                                                                           |
|  2.3% |    541 | `action.prepare`                                                                           |
|  2.3% |    541 | `actuallyCompleteAction`                                                                   |
|  2.3% |    539 | `postprocessing.run`                                                                       |
|  2.3% |    538 | `checkOutputs`                                                                             |
|  2.3% |    534 | `outputService.finalizeAction`                                                             |
|  0.8% |    196 | `AbstractSpawnStrategy.getInputMapping`                                                    |
|  0.8% |    196 | `context.prefetchInputs`                                                                   |
|  0.5% |    125 | `discoverInputs`                                                                           |
|  0.1% |     34 | `Symlinking virtual headers for //src/google/protobuf:protobuf`                            |
|  0.1% |     34 | `Symlinking virtual headers for //src/google/protobuf:protobuf [for tool]`                 |
|  0.1% |     27 | `Symlinking virtual headers for //src/google/protobuf:protobuf_lite`                       |
|  0.1% |     27 | `Symlinking virtual headers for //src/google/protobuf:protobuf_lite [for tool]`            |
|  0.1% |     15 | `Symlinking virtual headers for //src/google/protobuf/compiler/objectivec:objectivec`      |
|  0.1% |     14 | `discovery`                                                                                |
| <0.1% |      8 | `Symlinking virtual headers for //src/google/protobuf/compiler/java/lite:field_generators` |
| <0.1% |      8 | `setupDeterministicWriter`                                                                 |

##### Other

|     % | Count | Span                            |
| ----: | ----: | ------------------------------- |
|  1.0% |   243 | `16x various events`            |
|  0.5% |   129 | `35x various events`            |
|  0.3% |    79 | `2x various events`             |
|  0.3% |    74 | `3x various events`             |
|  0.2% |    46 | `12x various events`            |
|  0.1% |    23 | `7x various events`             |
|  0.1% |    21 | `13x various events`            |
|  0.1% |    21 | `ParallelEvaluator.eval`        |
|  0.1% |    20 | `15x various events`            |
|  0.1% |    20 | `4x various events`             |
|  0.1% |    14 | `9x various events`             |
|  0.1% |    13 | `Parallel Evaluator evaluation` |
| <0.1% |    11 | `5x various events`             |
| <0.1% |    10 | `36x various events`            |
| <0.1% |     7 | `6x various events`             |
| <0.1% |     7 | `8x various events`             |
| <0.1% |     7 | `execute`                       |
| <0.1% |     6 | `34x various events`            |
| <0.1% |     5 | `28x various events`            |
| <0.1% |     5 | `74x various events`            |

##### I/O

|     % | Count | Span                                    |
| ----: | ----: | --------------------------------------- |
|  3.5% |   833 | `trashPath.deleteTree`                  |
|  1.2% |   288 | `sandbox.createFileSystem`              |
|  1.1% |   268 | `sandbox.filterInputsAndDirsToCreate`   |
|  0.9% |   203 | `sandbox.createInputs`                  |
|  0.8% |   200 | `sandbox.createDirectories`             |
|  0.8% |   199 | `sandbox.populateInputsAndDirsToCreate` |
|  0.8% |   193 | `sandbox.copyOutputs`                   |
|  0.8% |   193 | `sandbox.verifyPostCondition`           |
|  0.8% |   192 | `sandbox.delete`                        |
|  0.4% |    83 | `2x trashPath.deleteTree`               |
|  0.2% |    49 | `4x trashPath.deleteTree`               |
|  0.1% |    25 | `download_and_extract`                  |
|  0.1% |    21 | `3x trashPath.deleteTree`               |
|  0.1% |    20 | `5x trashPath.deleteTree`               |
|  0.1% |    16 | `6x trashPath.deleteTree`               |
|  0.1% |    13 | `download`                              |
|  0.1% |    12 | `glob`                                  |
| <0.1% |    11 | `@@com_google_protobuf_v25+`            |
| <0.1% |     8 | `7x trashPath.deleteTree`               |
| <0.1% |     8 | `8x trashPath.deleteTree`               |

## Longest async spans

Spans of operations that stay pending while threads do other work. Async spans overlap one another, so their times can sum to more than the trace's duration.

### Elapsed time

Async spans with the most time elapsed from start to end.

|      Time | Count |      Mean |       Max | Span                                                                                        |
| --------: | ----: | --------: | --------: | ------------------------------------------------------------------------------------------- |
| 9m 11.64s |     1 | 9m 11.64s | 9m 11.64s | `action 'Compiling src/google/protobuf/descriptor.cc [for tool]'`                           |
|    18.34s |     1 |    18.34s |    18.34s | `action 'Compiling src/google/protobuf/compiler/rust/generator.cc'`                         |
|    13.63s |     1 |    13.63s |    13.63s | `action 'Linking protoc'`                                                                   |
|     5.93s |     1 |     5.93s |     5.93s | `action 'Linking upb_generator/minitable/protoc-gen-upb_minitable_stage0 [for tool]'`       |
|     2.63s |     1 |     2.63s |     2.63s | `runfiles for //upb_generator/minitable:protoc-gen-upb_minitable_stage0`                    |
|   312.9ms |     1 |   312.9ms |   312.9ms | `action 'Linking src/google/protobuf/libprotobuf.a [for tool]'`                             |
|   151.5ms |     1 |   151.5ms |   151.5ms | `action 'Executing genrule //upb/reflection:gen_descriptor_upb_proto_upb_minitable_stage1'` |
|    85.4ms |     1 |    85.4ms |    85.4ms | `action 'Linking src/google/protobuf/compiler/rust/librust_stage1.a'`                       |
|    45.1ms |     1 |    45.1ms |    45.1ms | `action 'Symlinking virtual headers for //src/google/protobuf/io:io [for tool]'`            |
|     4.2ms |     1 |     4.2ms |     4.2ms | `runfiles for //:protoc`                                                                    |

#### Threads

Threads with the largest contribution to each span's elapsed time.

##### `action 'Compiling src/google/protobuf/descriptor.cc [for tool]'`

|      % |      Time | Count |      Mean |       Max | Thread          |
| -----: | --------: | ----: | --------: | --------: | --------------- |
| 100.0% | 9m 11.64s |     1 | 9m 11.64s | 9m 11.64s | `Critical Path` |

##### `action 'Compiling src/google/protobuf/compiler/rust/generator.cc'`

|      % |   Time | Count |   Mean |    Max | Thread          |
| -----: | -----: | ----: | -----: | -----: | --------------- |
| 100.0% | 18.34s |     1 | 18.34s | 18.34s | `Critical Path` |

##### `action 'Linking protoc'`

|      % |   Time | Count |   Mean |    Max | Thread          |
| -----: | -----: | ----: | -----: | -----: | --------------- |
| 100.0% | 13.63s |     1 | 13.63s | 13.63s | `Critical Path` |

##### `action 'Linking upb_generator/minitable/protoc-gen-upb_minitable_stage0 [for tool]'`

|      % |  Time | Count |  Mean |   Max | Thread          |
| -----: | ----: | ----: | ----: | ----: | --------------- |
| 100.0% | 5.93s |     1 | 5.93s | 5.93s | `Critical Path` |

##### `runfiles for //upb_generator/minitable:protoc-gen-upb_minitable_stage0`

|      % |  Time | Count |  Mean |   Max | Thread          |
| -----: | ----: | ----: | ----: | ----: | --------------- |
| 100.0% | 2.63s |     1 | 2.63s | 2.63s | `Critical Path` |

##### `action 'Linking src/google/protobuf/libprotobuf.a [for tool]'`

|      % |    Time | Count |    Mean |     Max | Thread          |
| -----: | ------: | ----: | ------: | ------: | --------------- |
| 100.0% | 312.9ms |     1 | 312.9ms | 312.9ms | `Critical Path` |

##### `action 'Executing genrule //upb/reflection:gen_descriptor_upb_proto_upb_minitable_stage1'`

|      % |    Time | Count |    Mean |     Max | Thread          |
| -----: | ------: | ----: | ------: | ------: | --------------- |
| 100.0% | 151.5ms |     1 | 151.5ms | 151.5ms | `Critical Path` |

##### `action 'Linking src/google/protobuf/compiler/rust/librust_stage1.a'`

|      % |   Time | Count |   Mean |    Max | Thread          |
| -----: | -----: | ----: | -----: | -----: | --------------- |
| 100.0% | 85.4ms |     1 | 85.4ms | 85.4ms | `Critical Path` |

##### `action 'Symlinking virtual headers for //src/google/protobuf/io:io [for tool]'`

|      % |   Time | Count |   Mean |    Max | Thread          |
| -----: | -----: | ----: | -----: | -----: | --------------- |
| 100.0% | 45.1ms |     1 | 45.1ms | 45.1ms | `Critical Path` |

##### `runfiles for //:protoc`

|      % |  Time | Count |  Mean |   Max | Thread          |
| -----: | ----: | ----: | ----: | ----: | --------------- |
| 100.0% | 4.2ms |     1 | 4.2ms | 4.2ms | `Critical Path` |

#### Longest instances

Instances of each span with the most time.

##### `action 'Compiling src/google/protobuf/descriptor.cc [for tool]'`

|      % |      Time |     Start | Thread          |
| -----: | --------: | --------: | --------------- |
| 100.0% | 9m 11.64s | 8m 55.16s | `Critical Path` |

##### `action 'Compiling src/google/protobuf/compiler/rust/generator.cc'`

|      % |   Time |      Start | Thread          |
| -----: | -----: | ---------: | --------------- |
| 100.0% | 18.34s | 39m 23.12s | `Critical Path` |

##### `action 'Linking protoc'`

|      % |   Time |      Start | Thread          |
| -----: | -----: | ---------: | --------------- |
| 100.0% | 13.63s | 39m 41.56s | `Critical Path` |

##### `action 'Linking upb_generator/minitable/protoc-gen-upb_minitable_stage0 [for tool]'`

|      % |  Time |      Start | Thread          |
| -----: | ----: | ---------: | --------------- |
| 100.0% | 5.93s | 36m 52.99s | `Critical Path` |

##### `runfiles for //upb_generator/minitable:protoc-gen-upb_minitable_stage0`

|      % |  Time |      Start | Thread          |
| -----: | ----: | ---------: | --------------- |
| 100.0% | 2.63s | 36m 58.99s | `Critical Path` |

##### `action 'Linking src/google/protobuf/libprotobuf.a [for tool]'`

|      % |    Time |      Start | Thread          |
| -----: | ------: | ---------: | --------------- |
| 100.0% | 312.9ms | 36m 23.71s | `Critical Path` |

##### `action 'Executing genrule //upb/reflection:gen_descriptor_upb_proto_upb_minitable_stage1'`

|      % |    Time |      Start | Thread          |
| -----: | ------: | ---------: | --------------- |
| 100.0% | 151.5ms | 39m 13.17s | `Critical Path` |

##### `action 'Linking src/google/protobuf/compiler/rust/librust_stage1.a'`

|      % |   Time |      Start | Thread          |
| -----: | -----: | ---------: | --------------- |
| 100.0% | 85.4ms | 39m 41.46s | `Critical Path` |

##### `action 'Symlinking virtual headers for //src/google/protobuf/io:io [for tool]'`

|      % |   Time |  Start | Thread          |
| -----: | -----: | -----: | --------------- |
| 100.0% | 45.1ms | 49.96s | `Critical Path` |

##### `runfiles for //:protoc`

|      % |  Time |      Start | Thread          |
| -----: | ----: | ---------: | --------------- |
| 100.0% | 4.2ms | 39m 55.20s | `Critical Path` |

### Count

Async spans with the most occurrences recorded.

|     % | Count | Span                                                                                        |
| ----: | ----: | ------------------------------------------------------------------------------------------- |
| 10.0% |     1 | `action 'Compiling src/google/protobuf/compiler/rust/generator.cc'`                         |
| 10.0% |     1 | `action 'Compiling src/google/protobuf/descriptor.cc [for tool]'`                           |
| 10.0% |     1 | `action 'Executing genrule //upb/reflection:gen_descriptor_upb_proto_upb_minitable_stage1'` |
| 10.0% |     1 | `action 'Linking protoc'`                                                                   |
| 10.0% |     1 | `action 'Linking src/google/protobuf/compiler/rust/librust_stage1.a'`                       |
| 10.0% |     1 | `action 'Linking src/google/protobuf/libprotobuf.a [for tool]'`                             |
| 10.0% |     1 | `action 'Linking upb_generator/minitable/protoc-gen-upb_minitable_stage0 [for tool]'`       |
| 10.0% |     1 | `action 'Symlinking virtual headers for //src/google/protobuf/io:io [for tool]'`            |
| 10.0% |     1 | `runfiles for //:protoc`                                                                    |
| 10.0% |     1 | `runfiles for //upb_generator/minitable:protoc-gen-upb_minitable_stage0`                    |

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

| Gauge                             | Readings |                   Min |     Mean |                    Max |    First |     Last | Trend                  |
| --------------------------------- | -------: | --------------------: | -------: | ---------------------: | -------: | -------: | ---------------------- |
| `action count action`             |   11,796 |           0 at 36.88s |    4.885 |            5 at 50.88s |    0.475 |        0 | `████████████████████` |
| `action count local action cache` |   11,796 |           0 at 36.48s |        0 |     0.31 at 31m 49.08s |        0 |        0 | `▃▂▂▁▃▁▁▄▁▁▁▆▁▆▁█▁▁▄▃` |
| `action count (local)`            |   11,731 |       0 at 39m 55.28s |    4.887 |            5 at 54.88s |    0.785 |        0 | `████████████████████` |
| `CPU usage (Bazel)`               |    2,386 |        0 at 7m 11.11s |    0.208 |        6.264 at 42.11s |    2.625 |    0.414 | `█▂▃▂▂▃▂▂▂▂▂▂▂▂▃▃▂▂▂▄` |
| `CPU usage (total)`               |    2,386 |   0.493 at 39m 55.11s |    9.356 |       10 at 22m 41.11s |    4.379 |    0.493 | `████████████████████` |
| `Memory usage (Bazel)`            |    2,386 |    70.9 MiB at 10.11s |  246 MiB |   438 MiB at 9m 41.11s | 70.9 MiB | 83.7 MiB | `██▆▆█▄▄▄▄▄▄▄▄▄▄▄▄▅▆▄` |
| `Memory usage (total)`            |    2,386 | 801 MiB at 39m 55.11s | 5.71 GiB | 7.32 GiB at 16m 22.11s | 1.42 GiB |  801 MiB | `▄▆▇█▇▇▇██▇▇████▇▇▇█▆` |
| `Network Down usage (total)`      |    2,386 |           0 at 12.11s |    0.249 |      212.395 at 39.11s |    0.001 |        0 | `█▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁` |
| `System load average`             |    2,386 |    3.44 at 39m 55.11s |   15.553 |    22.854 at 6m 50.11s |    6.344 |     3.44 | `▄▅▆█▇▇▇▆▅▅▅▆▇▆▅▆▆▅▆▆` |
| `Network Up usage (total)`        |    2,383 |           0 at 17.11s |    0.001 |        0.391 at 21.11s |    0.009 |        0 | `█▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁` |
