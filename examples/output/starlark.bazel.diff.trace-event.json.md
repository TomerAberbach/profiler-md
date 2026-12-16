# Trace diff

Recorded 23,560 events over 39m 11.97s → 39m 55.68s (+43.713s, +1.9%).

| Category                 | Change |       Delta |               % |                   Time |           Count |
| ------------------------ | -----: | ----------: | --------------: | ---------------------: | --------------: |
| Compilation              |  +2.6% | +4m 51.074s | 475.1% → 478.6% |         3h 6m → 3h 11m | 17,618 → 17,791 |
| Other                    |  +1.0% |    +24.575s | 104.8% → 103.9% | 41m 3.78s → 41m 28.35s |       814 → 799 |
| I/O                      | -25.9% | -1m 58.754s |   19.5% → 14.2% |  7m 37.87s → 5m 39.12s |   3,722 → 3,813 |
| Garbage collection pause |  -0.9% |   -295.00ms |            1.4% |        33.49s → 33.19s |         79 → 73 |
| Script                   | -25.6% |     -6.654s |     1.1% → 0.8% |        26.04s → 19.39s |   1,324 → 1,079 |
| Parsing                  | +43.9% |   +174.94ms |           <0.1% |      398.5ms → 573.4ms |           3 → 5 |

Threads run concurrently, so percentages can sum to more than 100%.

## Threads

Threads with the largest change in time in spans.

|  Change |       Delta |             % |                    Time |         Count | Thread                                                                      |
| ------: | ----------: | ------------: | ----------------------: | ------------: | --------------------------------------------------------------------------- |
|   +3.9% | +1m 28.536s | 95.5% → 97.5% | 37m 26.72s → 38m 55.25s | 1,586 → 1,754 | `skyframe-evaluator-execution-4`                                            |
|   +3.3% | +1m 13.767s | 95.6% → 96.9% | 37m 27.91s → 38m 41.68s | 1,827 → 2,184 | `skyframe-evaluator-execution-0`                                            |
|  -55.5% |    -47.528s |   3.6% → 1.6% |      1m 25.58s → 38.06s | 1,136 → 1,073 | `tree-deleter`                                                              |
|   +1.9% |    +43.861s |         99.9% | 39m 10.10s → 39m 53.96s |     308 → 309 | `Main Thread`                                                               |
|   +1.8% |    +42.011s |         96.8% | 37m 57.19s → 38m 39.20s | 2,072 → 1,898 | `skyframe-evaluator-execution-1`                                            |
|   +0.9% |    +21.767s | 98.0% → 97.2% | 38m 25.72s → 38m 47.48s | 1,605 → 1,201 | `skyframe-evaluator-execution-2`                                            |
|   +0.7% |    +16.857s | 96.9% → 95.9% |  38m 0.04s → 38m 16.90s | 2,184 → 2,410 | `skyframe-evaluator-execution-3`                                            |
|  -68.3% |     -8.713s |   0.5% → 0.2% |          12.76s → 4.04s |       50 → 40 | `skyframe-evaluator-6`                                                      |
| removed |     -7.773s |   0.3% → 0.0% |             7.77s → 0ms |         6 → 0 | `starlark-repository-com_google_protobuf_previous_release-0 (Virtual)`      |
|  -60.6% |     -6.842s |   0.5% → 0.2% |          11.30s → 4.45s |       37 → 17 | `skyframe-evaluator-memoizing-10`                                           |
| +117.6% |     +5.625s |   0.2% → 0.4% |          4.78s → 10.41s |       12 → 60 | `skyframe-evaluator-memoizing-4`                                            |
| +914.3% |     +4.442s |  <0.1% → 0.2% |         485.8ms → 4.93s |        3 → 24 | `skyframe-evaluator-memoizing-26`                                           |
|  -48.4% |     -4.354s |   0.4% → 0.2% |           8.99s → 4.64s |       20 → 23 | `skyframe-evaluator-memoizing-25`                                           |
|  -47.0% |     -4.335s |   0.4% → 0.2% |           9.23s → 4.89s |             8 | `starlark-repository-rules_kotlin-0 (Virtual)`                              |
|  -50.7% |     -4.054s |   0.3% → 0.2% |           7.99s → 3.94s |             3 | `downloads[repository @@rules_kotlin+]-0 (Virtual)`                         |
| removed |     -3.906s |   0.2% → 0.0% |             3.91s → 0ms |         7 → 0 | `starlark-repository-rules_buf++buf+rules_buf_toolchain-0 (Virtual)`        |
| removed |     -3.898s |   0.2% → 0.0% |             3.90s → 0ms |         4 → 0 | `downloads[repository @@rules_buf++buf+rules_buf_toolchains]-0 (Virtual)`   |
| removed |     -3.852s |   0.2% → 0.0% |             3.85s → 0ms |         1 → 0 | `downloads[repository @@com_google_protobuf_previous_release+]-0 (Virtual)` |
|  -89.6% |     -3.595s |  0.2% → <0.1% |         4.01s → 415.3ms |        20 → 4 | `skyframe-evaluator-memoizing-29`                                           |
|  -59.4% |     -2.782s |   0.2% → 0.1% |           4.68s → 1.90s |       25 → 15 | `skyframe-evaluator-memoizing-24`                                           |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

#### Regressions

Thread spans with the largest increase in time, excluding child spans. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |      Delta |               % |                    Time |     Count |                 Mean |                     Max | Span                                                                                 |
| ------: | ---------: | --------------: | ----------------------: | --------: | -------------------: | ----------------------: | ------------------------------------------------------------------------------------ |
|   +2.7% | +5m 3.729s | 469.7% → 473.8% |           3h 4m → 3h 9m | 707 → 755 |      15.63s → 15.03s |   4m 25.06s → 9m 11.01s | `subprocess.run`                                                                     |
|   +1.9% |   +43.871s |           99.4% | 38m 58.06s → 39m 41.93s |   12 → 13 | 3m 14.84s → 3m 3.23s | 38m 35.74s → 39m 18.80s | `Parallel Evaluator evaluation`                                                      |
| +146.2% |    +3.697s |     0.1% → 0.3% |           2.53s → 6.23s |    8 → 21 |    316.2ms → 296.5ms |       538.8ms → 594.8ms | `13x various events`                                                                 |
|  +25.1% |    +2.363s |     0.4% → 0.5% |          9.41s → 11.78s |   43 → 46 |    218.9ms → 256.0ms |       686.4ms → 595.1ms | `12x various events`                                                                 |
|     new |    +2.327s |     0.0% → 0.1% |             0ms → 2.33s |     0 → 1 |          0ms → 2.33s |             0ms → 2.33s | `download file: https://bcr.bazel.build/modules/rules_python/2.3.0/MODULE.bazel`     |
|  +13.5% |    +2.060s |     0.6% → 0.7% |         15.29s → 17.35s | 123 → 129 |    124.3ms → 134.5ms |       733.9ms → 908.1ms | `35x various events`                                                                 |
| +751.3% |    +2.021s |    <0.1% → 0.1% |         269.0ms → 2.29s |         1 |      269.0ms → 2.29s |         269.0ms → 2.29s | `download file: https://bcr.bazel.build/modules/abseil-cpp/20250814.1/MODULE.bazel`  |
| +212.5% |    +1.669s |    <0.1% → 0.1% |         785.7ms → 2.46s |   10 → 12 |     78.6ms → 204.6ms |       116.3ms → 344.2ms | `glob`                                                                               |
|     new |    +1.082s |    0.0% → <0.1% |             0ms → 1.08s |     0 → 1 |          0ms → 1.08s |             0ms → 1.08s | `38x trashPath.deleteTree`                                                           |
| +155.4% |  +996.37ms |    <0.1% → 0.1% |         641.1ms → 1.64s |     3 → 5 |    213.7ms → 327.5ms |       313.2ms → 538.2ms | `28x various events`                                                                 |
|     new |  +948.41ms |    0.0% → <0.1% |           0ms → 948.4ms |     0 → 1 |        0ms → 948.4ms |           0ms → 948.4ms | `41x trashPath.deleteTree`                                                           |
|     new |  +856.79ms |    0.0% → <0.1% |           0ms → 856.8ms |     0 → 2 |        0ms → 428.4ms |           0ms → 496.0ms | `75x various events`                                                                 |
| +124.1% |  +770.01ms |    <0.1% → 0.1% |         620.4ms → 1.39s |     2 → 5 |    310.2ms → 278.1ms |       321.0ms → 408.5ms | `74x various events`                                                                 |
|     new |  +718.13ms |    0.0% → <0.1% |           0ms → 718.1ms |     0 → 1 |        0ms → 718.1ms |           0ms → 718.1ms | `116x various events`                                                                |
|  +30.5% |  +588.17ms |            0.1% |           1.93s → 2.52s |         1 |        1.93s → 2.52s |           1.93s → 2.52s | `download file: https://bcr.bazel.build/modules/rules_proto/7.1.0/MODULE.bazel`      |
|  +20.2% |  +582.70ms |            0.1% |           2.88s → 3.46s |         1 |        2.88s → 3.46s |           2.88s → 3.46s | `extracting: repository @@com_google_protobuf_v25+`                                  |
|     new |  +575.05ms |    0.0% → <0.1% |           0ms → 575.0ms |     0 → 1 |        0ms → 575.0ms |           0ms → 575.0ms | `113x various events`                                                                |
|     new |  +554.05ms |    0.0% → <0.1% |           0ms → 554.1ms |     0 → 2 |        0ms → 277.0ms |           0ms → 446.8ms | `24x various events`                                                                 |
|     new |  +549.06ms |    0.0% → <0.1% |           0ms → 549.1ms |     0 → 1 |        0ms → 549.1ms |           0ms → 549.1ms | `download file: https://bcr.bazel.build/modules/package_metadata/0.0.7/MODULE.bazel` |
|  +74.3% |  +544.42ms |    <0.1% → 0.1% |         733.2ms → 1.28s |         1 |      733.2ms → 1.28s |         733.2ms → 1.28s | `extracting: repository @@rules_python+`                                             |

##### Compilation

|    Change |      Delta |               % |              Time |     Count |             Mean |                   Max | Span                                                                        |
| --------: | ---------: | --------------: | ----------------: | --------: | ---------------: | --------------------: | --------------------------------------------------------------------------- |
|     +2.7% | +5m 3.729s | 469.7% → 473.8% |     3h 4m → 3h 9m | 707 → 755 |  15.63s → 15.03s | 4m 25.06s → 9m 11.01s | `subprocess.run`                                                            |
|   +188.5% |  +419.27ms |           <0.1% | 222.5ms → 641.7ms | 566 → 541 |    0.4ms → 1.2ms |      24.4ms → 472.2ms | `action.prepare`                                                            |
|       new |  +384.92ms |    0.0% → <0.1% |     0ms → 384.9ms |     0 → 1 |    0ms → 384.9ms |         0ms → 384.9ms | `compute repo spec: rules_python@2.3.0`                                     |
|       new |  +282.06ms |    0.0% → <0.1% |     0ms → 282.1ms |     0 → 1 |    0ms → 282.1ms |         0ms → 282.1ms | `Linking src/google/protobuf/compiler/python/libnames.a`                    |
|       new |  +263.04ms |    0.0% → <0.1% |     0ms → 263.0ms |         1 |    0ms → 263.0ms |         0ms → 263.0ms | `Linking src/google/protobuf/compiler/objectivec/libnames_internal.a`       |
|   +837.4% |  +258.63ms |           <0.1% |  30.9ms → 289.5ms |         1 | 30.9ms → 289.5ms |      30.9ms → 289.5ms | `Compiling src/google/protobuf/compiler/java/full/map_field.cc`             |
|   +547.7% |  +240.15ms |           <0.1% |  43.8ms → 284.0ms |         1 | 43.8ms → 284.0ms |      43.8ms → 284.0ms | `Compiling src/google/protobuf/compiler/rust/oneof.cc`                      |
|  +3299.2% |  +224.45ms |           <0.1% |   6.8ms → 231.3ms |         1 |  6.8ms → 231.3ms |       6.8ms → 231.3ms | `Compiling src/google/protobuf/compiler/rust/context.cc`                    |
|   +889.2% |  +222.72ms |           <0.1% |  25.0ms → 247.8ms |         1 | 25.0ms → 247.8ms |      25.0ms → 247.8ms | `Compiling src/google/protobuf/compiler/cpp/message_layout_helper.cc`       |
|   +287.6% |  +214.01ms |           <0.1% |  74.4ms → 288.4ms |         1 | 74.4ms → 288.4ms |      74.4ms → 288.4ms | `Compiling src/google/protobuf/compiler/cpp/field_generators/cord_field.cc` |
|       new |  +205.99ms |    0.0% → <0.1% |     0ms → 206.0ms |     0 → 1 |    0ms → 206.0ms |         0ms → 206.0ms | `compute repo spec: package_metadata@0.0.7`                                 |
|   +502.0% |  +182.11ms |           <0.1% |  36.3ms → 218.4ms |         1 | 36.3ms → 218.4ms |      36.3ms → 218.4ms | `Compiling src/google/protobuf/descriptor.pb.cc`                            |
|  +1764.1% |  +175.57ms |           <0.1% |  10.0ms → 185.5ms |         1 | 10.0ms → 185.5ms |      10.0ms → 185.5ms | `handleDiffsWithMissingDiffInformation`                                     |
|   +733.9% |  +172.00ms |           <0.1% |  23.4ms → 195.4ms |         1 | 23.4ms → 195.4ms |      23.4ms → 195.4ms | `Linking src/google/protobuf/compiler/java/lite/libfield_generators.a`      |
|       new |  +171.78ms |    0.0% → <0.1% |     0ms → 171.8ms |     0 → 1 |    0ms → 171.8ms |         0ms → 171.8ms | `compute repo spec: toml.bzl@0.4.1`                                         |
|   +955.8% |  +164.87ms |           <0.1% |  17.2ms → 182.1ms |         1 | 17.2ms → 182.1ms |      17.2ms → 182.1ms | `fsvc.getDirtyKeys`                                                         |
| +22121.1% |  +157.50ms |           <0.1% |   0.7ms → 158.2ms |         1 |  0.7ms → 158.2ms |       0.7ms → 158.2ms | `Compiling src/google/protobuf/naming_style.cc`                             |
|  +1333.2% |  +155.82ms |           <0.1% |  11.7ms → 167.5ms |         1 | 11.7ms → 167.5ms |      11.7ms → 167.5ms | `parse starlark options`                                                    |
|   +535.4% |  +152.18ms |           <0.1% |  28.4ms → 180.6ms |         1 | 28.4ms → 180.6ms |      28.4ms → 180.6ms | `Linking src/google/protobuf/compiler/objectivec/libobjectivec.a`           |
|   +746.9% |  +148.34ms |           <0.1% |  19.9ms → 168.2ms |         1 | 19.9ms → 168.2ms |      19.9ms → 168.2ms | `BuildSummaryStatsModule.executorInit`                                      |

##### Other

|  Change |     Delta |            % |                    Time |     Count |                 Mean |                     Max | Span                            |
| ------: | --------: | -----------: | ----------------------: | --------: | -------------------: | ----------------------: | ------------------------------- |
|   +1.9% |  +43.871s |        99.4% | 38m 58.06s → 39m 41.93s |   12 → 13 | 3m 14.84s → 3m 3.23s | 38m 35.74s → 39m 18.80s | `Parallel Evaluator evaluation` |
| +146.2% |   +3.697s |  0.1% → 0.3% |           2.53s → 6.23s |    8 → 21 |    316.2ms → 296.5ms |       538.8ms → 594.8ms | `13x various events`            |
|  +25.1% |   +2.363s |  0.4% → 0.5% |          9.41s → 11.78s |   43 → 46 |    218.9ms → 256.0ms |       686.4ms → 595.1ms | `12x various events`            |
|  +13.5% |   +2.060s |  0.6% → 0.7% |         15.29s → 17.35s | 123 → 129 |    124.3ms → 134.5ms |       733.9ms → 908.1ms | `35x various events`            |
| +155.4% | +996.37ms | <0.1% → 0.1% |         641.1ms → 1.64s |     3 → 5 |    213.7ms → 327.5ms |       313.2ms → 538.2ms | `28x various events`            |
|     new | +856.79ms | 0.0% → <0.1% |           0ms → 856.8ms |     0 → 2 |        0ms → 428.4ms |           0ms → 496.0ms | `75x various events`            |
| +124.1% | +770.01ms | <0.1% → 0.1% |         620.4ms → 1.39s |     2 → 5 |    310.2ms → 278.1ms |       321.0ms → 408.5ms | `74x various events`            |
|     new | +718.13ms | 0.0% → <0.1% |           0ms → 718.1ms |     0 → 1 |        0ms → 718.1ms |           0ms → 718.1ms | `116x various events`           |
|     new | +575.05ms | 0.0% → <0.1% |           0ms → 575.0ms |     0 → 1 |        0ms → 575.0ms |           0ms → 575.0ms | `113x various events`           |
|     new | +554.05ms | 0.0% → <0.1% |           0ms → 554.1ms |     0 → 2 |        0ms → 277.0ms |           0ms → 446.8ms | `24x various events`            |
| +492.9% | +500.35ms |        <0.1% |       101.5ms → 601.9ms |         1 |    101.5ms → 601.9ms |       101.5ms → 601.9ms | `27x various events`            |
|  +22.8% | +468.77ms |         0.1% |           2.05s → 2.52s |     4 → 6 |    513.4ms → 420.4ms |       753.8ms → 821.6ms | `34x various events`            |
| +156.6% | +458.91ms |        <0.1% |       293.0ms → 752.0ms |     1 → 4 |    293.0ms → 188.0ms |       293.0ms → 234.2ms | `26x various events`            |
|     new | +444.42ms | 0.0% → <0.1% |           0ms → 444.4ms |     0 → 1 |        0ms → 444.4ms |           0ms → 444.4ms | `47x various events`            |
|   +5.7% | +353.13ms |         0.3% |           6.23s → 6.58s |   78 → 74 |      79.9ms → 89.0ms |       303.9ms → 460.9ms | `3x various events`             |
|  +13.2% | +255.51ms |         0.1% |           1.94s → 2.19s |    8 → 10 |    242.0ms → 219.1ms |       426.0ms → 346.5ms | `36x various events`            |
| +130.5% | +251.81ms |        <0.1% |       193.0ms → 444.8ms |         1 |    193.0ms → 444.8ms |       193.0ms → 444.8ms | `29x various events`            |
|  +67.6% | +233.31ms |        <0.1% |       345.3ms → 578.6ms |         1 |    345.3ms → 578.6ms |       345.3ms → 578.6ms | `21x various events`            |
|  +45.1% | +165.73ms |        <0.1% |       367.6ms → 533.3ms |         1 |    367.6ms → 533.3ms |       367.6ms → 533.3ms | `94x various events`            |
|     new |  +87.99ms | 0.0% → <0.1% |            0ms → 88.0ms |     0 → 1 |         0ms → 88.0ms |            0ms → 88.0ms | `457x various events`           |

##### I/O

|    Change |     Delta |            % |              Time |   Count |              Mean |               Max | Span                                                                                 |
| --------: | --------: | -----------: | ----------------: | ------: | ----------------: | ----------------: | ------------------------------------------------------------------------------------ |
|       new |   +2.327s |  0.0% → 0.1% |       0ms → 2.33s |   0 → 1 |       0ms → 2.33s |       0ms → 2.33s | `download file: https://bcr.bazel.build/modules/rules_python/2.3.0/MODULE.bazel`     |
|   +751.3% |   +2.021s | <0.1% → 0.1% |   269.0ms → 2.29s |       1 |   269.0ms → 2.29s |   269.0ms → 2.29s | `download file: https://bcr.bazel.build/modules/abseil-cpp/20250814.1/MODULE.bazel`  |
|   +212.5% |   +1.669s | <0.1% → 0.1% |   785.7ms → 2.46s | 10 → 12 |  78.6ms → 204.6ms | 116.3ms → 344.2ms | `glob`                                                                               |
|       new |   +1.082s | 0.0% → <0.1% |       0ms → 1.08s |   0 → 1 |       0ms → 1.08s |       0ms → 1.08s | `38x trashPath.deleteTree`                                                           |
|       new | +948.41ms | 0.0% → <0.1% |     0ms → 948.4ms |   0 → 1 |     0ms → 948.4ms |     0ms → 948.4ms | `41x trashPath.deleteTree`                                                           |
|    +30.5% | +588.17ms |         0.1% |     1.93s → 2.52s |       1 |     1.93s → 2.52s |     1.93s → 2.52s | `download file: https://bcr.bazel.build/modules/rules_proto/7.1.0/MODULE.bazel`      |
|    +20.2% | +582.70ms |         0.1% |     2.88s → 3.46s |       1 |     2.88s → 3.46s |     2.88s → 3.46s | `extracting: repository @@com_google_protobuf_v25+`                                  |
|       new | +549.06ms | 0.0% → <0.1% |     0ms → 549.1ms |   0 → 1 |     0ms → 549.1ms |     0ms → 549.1ms | `download file: https://bcr.bazel.build/modules/package_metadata/0.0.7/MODULE.bazel` |
|    +74.3% | +544.42ms | <0.1% → 0.1% |   733.2ms → 1.28s |       1 |   733.2ms → 1.28s |   733.2ms → 1.28s | `extracting: repository @@rules_python+`                                             |
|       new | +534.90ms | 0.0% → <0.1% |     0ms → 534.9ms |   0 → 1 |     0ms → 534.9ms |     0ms → 534.9ms | `download file: https://bcr.bazel.build/modules/toml.bzl/0.4.1/MODULE.bazel`         |
|   +281.4% | +443.93ms |        <0.1% | 157.8ms → 601.7ms |       1 | 157.8ms → 601.7ms | 157.8ms → 601.7ms | `download file: https://bcr.bazel.build/modules/curl/metadata.json`                  |
|    +21.9% | +418.35ms |         0.1% |     1.91s → 2.33s |       1 |     1.91s → 2.33s |     1.91s → 2.33s | `download file: https://bcr.bazel.build/modules/zlib/1.3.1.bcr.5/MODULE.bazel`       |
|   +161.5% | +411.92ms |        <0.1% | 255.1ms → 667.0ms |       1 | 255.1ms → 667.0ms | 255.1ms → 667.0ms | `download file: https://bcr.bazel.build/modules/opentelemetry-cpp/metadata.json`     |
|       new | +377.56ms | 0.0% → <0.1% |     0ms → 377.6ms |   0 → 2 |     0ms → 188.8ms |     0ms → 277.0ms | `24x trashPath.deleteTree`                                                           |
|    +18.9% | +363.55ms |         0.1% |     1.93s → 2.29s |       1 |     1.93s → 2.29s |     1.93s → 2.29s | `download file: https://bcr.bazel.build/modules/apple_support/2.3.0/MODULE.bazel`    |
| +21584.2% | +347.51ms |        <0.1% |   1.6ms → 349.1ms |       2 |   0.8ms → 174.6ms |   1.6ms → 349.1ms | `@@rules_python++uv+uv`                                                              |
|    +17.4% | +341.56ms |         0.1% |     1.96s → 2.30s |       1 |     1.96s → 2.30s |     1.96s → 2.30s | `download file: https://bcr.bazel.build/modules/rules_rust/0.69.0/MODULE.bazel`      |
|   +261.3% | +328.82ms |        <0.1% | 125.8ms → 454.6ms |       1 | 125.8ms → 454.6ms | 125.8ms → 454.6ms | `extracting: repository @@rules_cc+`                                                 |
|    +26.0% | +328.25ms |         0.1% |     1.26s → 1.59s |       2 | 630.3ms → 794.4ms |     1.26s → 1.59s | `@@rules_python+`                                                                    |
|       new | +323.55ms | 0.0% → <0.1% |     0ms → 323.5ms |   0 → 1 |     0ms → 323.5ms |     0ms → 323.5ms | `download file: https://bcr.bazel.build/modules/toml.bzl/0.4.1/source.json`          |

#### Improvements

Thread spans with the largest decrease in time, excluding child spans. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |    Delta |           % |              Time |         Count |              Mean |               Max | Span                                                             |
| ------: | -------: | ----------: | ----------------: | ------------: | ----------------: | ----------------: | ---------------------------------------------------------------- |
|  -72.0% | -35.961s | 2.1% → 0.6% |   49.95s → 13.99s |     823 → 833 |   60.7ms → 16.8ms |     5.27s → 1.60s | `trashPath.deleteTree`                                           |
|  -25.8% | -15.794s | 2.6% → 1.9% | 1m 1.28s → 45.48s |     255 → 268 | 240.3ms → 169.7ms |     2.63s → 2.25s | `sandbox.filterInputsAndDirsToCreate`                            |
|  -42.9% | -10.123s | 1.0% → 0.6% |   23.61s → 13.49s |       26 → 25 | 908.1ms → 539.6ms |     7.66s → 3.90s | `download_and_extract`                                           |
| removed |  -8.451s | 0.4% → 0.0% |       8.45s → 0ms |         3 → 0 |       2.82s → 0ms |       8.22s → 0ms | `@@com_google_protobuf_previous_release+`                        |
|  -73.5% |  -6.955s | 0.4% → 0.1% |     9.46s → 2.50s |       98 → 79 |   96.5ms → 31.7ms | 319.6ms → 334.0ms | `2x various events`                                              |
|  -71.1% |  -5.784s | 0.3% → 0.1% |     8.13s → 2.35s |     180 → 203 |   45.2ms → 11.6ms | 985.3ms → 346.1ms | `sandbox.createInputs`                                           |
|  -68.9% |  -4.778s | 0.3% → 0.1% |     6.94s → 2.16s |       18 → 13 | 385.3ms → 166.0ms |   1.99s → 694.9ms | `download`                                                       |
|  -14.4% |  -4.615s | 1.4% → 1.1% |   31.95s → 27.34s | 1,127 → 1,106 |   28.4ms → 24.7ms | 781.7ms → 968.6ms | `Action.execute`                                                 |
|  -46.7% |  -4.314s | 0.4% → 0.2% |     9.23s → 4.92s |             2 |     4.62s → 2.46s |     9.23s → 4.92s | `@@rules_kotlin+`                                                |
|  -36.3% |  -4.066s | 0.5% → 0.3% |    11.19s → 7.12s |       35 → 20 | 319.6ms → 356.0ms | 752.7ms → 709.7ms | `15x various events`                                             |
|  -50.7% |  -4.054s | 0.3% → 0.2% |     7.99s → 3.94s |             3 |     2.66s → 1.31s |     7.63s → 3.89s | `fetching: repository @@rules_kotlin+`                           |
|  -74.1% |  -3.985s | 0.2% → 0.1% |     5.38s → 1.39s |     174 → 200 |    30.9ms → 7.0ms |   1.17s → 354.2ms | `sandbox.createDirectories`                                      |
| removed |  -3.909s | 0.2% → 0.0% |       3.91s → 0ms |         2 → 0 |       1.95s → 0ms |       3.91s → 0ms | `@@rules_buf++buf+rules_buf_toolchains`                          |
| removed |  -3.898s | 0.2% → 0.0% |       3.90s → 0ms |         4 → 0 |     974.5ms → 0ms |       1.99s → 0ms | `fetching: repository @@rules_buf++buf+rules_buf_toolchains`     |
|  -35.8% |  -3.874s | 0.5% → 0.3% |    10.83s → 6.95s |     287 → 288 |   37.7ms → 24.1ms | 500.9ms → 575.9ms | `sandbox.createFileSystem`                                       |
| removed |  -3.852s | 0.2% → 0.0% |       3.85s → 0ms |         1 → 0 |       3.85s → 0ms |       3.85s → 0ms | `fetching: repository @@com_google_protobuf_previous_release+`   |
| removed |  -3.699s | 0.2% → 0.0% |       3.70s → 0ms |         1 → 0 |       3.70s → 0ms |       3.70s → 0ms | `extracting: repository @@com_google_protobuf_previous_release+` |
|  -13.4% |  -3.330s | 1.1% → 0.9% |   24.82s → 21.49s |     216 → 243 |  114.9ms → 88.4ms | 901.5ms → 482.6ms | `16x various events`                                             |
|  -42.4% |  -2.866s | 0.3% → 0.2% |     6.76s → 3.90s |       94 → 83 |   72.0ms → 47.0ms | 357.9ms → 320.5ms | `2x trashPath.deleteTree`                                        |
|  -60.3% |  -2.667s | 0.2% → 0.1% |     4.43s → 1.76s |       43 → 21 |  102.9ms → 83.7ms | 233.9ms → 259.7ms | `3x trashPath.deleteTree`                                        |

##### Compilation

|  Change |     Delta |            % |             Time |          Count |             Mean |               Max | Span                                                                             |
| ------: | --------: | -----------: | ---------------: | -------------: | ---------------: | ----------------: | -------------------------------------------------------------------------------- |
|  -14.4% |   -4.615s |  1.4% → 1.1% |  31.95s → 27.34s |  1,127 → 1,106 |  28.4ms → 24.7ms | 781.7ms → 968.6ms | `Action.execute`                                                                 |
|   -6.5% |   -2.429s |  1.6% → 1.5% |  37.28s → 34.85s |      721 → 760 |  51.7ms → 45.9ms | 486.8ms → 444.0ms | `Resources acquired`                                                             |
|  -28.6% | -847.93ms |         0.1% |    2.96s → 2.11s |      564 → 538 |    5.3ms → 3.9ms | 786.7ms → 496.6ms | `checkOutputs`                                                                   |
|   -8.8% | -637.55ms |         0.3% |    7.21s → 6.57s | 9,983 → 10,156 |    0.7ms → 0.6ms | 715.3ms → 740.3ms | `Worker metrics collection`                                                      |
|  -94.3% | -532.25ms |        <0.1% | 564.7ms → 32.4ms |              1 | 564.7ms → 32.4ms |  564.7ms → 32.4ms | `Compiling src/google/protobuf/compiler/java/field_common.cc`                    |
|  -45.5% | -528.63ms |        <0.1% |  1.16s → 632.7ms |      107 → 125 |   10.9ms → 5.1ms | 744.3ms → 351.1ms | `discoverInputs`                                                                 |
|  -97.6% | -359.01ms |        <0.1% |  367.7ms → 8.7ms |              1 |  367.7ms → 8.7ms |   367.7ms → 8.7ms | `Compiling src/google/protobuf/compiler/plugin.cc`                               |
| removed | -298.06ms | <0.1% → 0.0% |    298.1ms → 0ms |          1 → 0 |    298.1ms → 0ms |     298.1ms → 0ms | `compute repo spec: rules_python@1.7.0`                                          |
|  -84.1% | -288.03ms |        <0.1% | 342.5ms → 54.5ms |              1 | 342.5ms → 54.5ms |  342.5ms → 54.5ms | `buildTargets`                                                                   |
|   -7.6% | -287.95ms |  0.2% → 0.1% |    3.78s → 3.49s |      569 → 541 |    6.6ms → 6.4ms |     1.49s → 2.18s | `actuallyCompleteAction`                                                         |
|  -99.7% | -277.04ms |        <0.1% |  278.0ms → 0.9ms |              1 |  278.0ms → 0.9ms |   278.0ms → 0.9ms | `Compiling upb/base/status.c`                                                    |
|  -80.8% | -264.28ms |        <0.1% | 327.1ms → 62.9ms |              1 | 327.1ms → 62.9ms |  327.1ms → 62.9ms | `Compiling src/google/protobuf/compiler/java/name_resolver.cc`                   |
|  -90.5% | -257.42ms |        <0.1% | 284.4ms → 27.0ms |              1 | 284.4ms → 27.0ms |  284.4ms → 27.0ms | `Compiling src/google/protobuf/compiler/kotlin/generator.cc`                     |
|  -95.6% | -248.41ms |        <0.1% | 259.9ms → 11.4ms |              1 | 259.9ms → 11.4ms |  259.9ms → 11.4ms | `Compiling src/google/protobuf/internal_feature_helper.cc [for tool]`            |
|  -98.4% | -235.83ms |        <0.1% |  239.6ms → 3.8ms |              1 |  239.6ms → 3.8ms |   239.6ms → 3.8ms | `Compiling src/google/protobuf/compiler/csharp/csharp_message.cc`                |
| removed | -235.25ms | <0.1% → 0.0% |    235.2ms → 0ms |          1 → 0 |    235.2ms → 0ms |     235.2ms → 0ms | `compute repo spec: rules_buf@0.3.0`                                             |
|  -97.7% | -226.14ms |        <0.1% |  231.6ms → 5.4ms |              1 |  231.6ms → 5.4ms |   231.6ms → 5.4ms | `Compiling src/google/protobuf/generated_message_reflection.cc`                  |
| removed | -197.15ms | <0.1% → 0.0% |    197.2ms → 0ms |          1 → 0 |    197.2ms → 0ms |     197.2ms → 0ms | `compute repo spec: package_metadata@0.0.5`                                      |
| removed | -195.94ms | <0.1% → 0.0% |    195.9ms → 0ms |          1 → 0 |    195.9ms → 0ms |     195.9ms → 0ms | `compute repo spec: stardoc@0.7.2`                                               |
|  -87.9% | -194.63ms |        <0.1% | 221.5ms → 26.9ms |              1 | 221.5ms → 26.9ms |  221.5ms → 26.9ms | `Compiling upb_generator/stage1/google/protobuf/compiler/plugin.upb_minitable.c` |

##### Other

|  Change |     Delta |            % |              Time |     Count |              Mean |               Max | Span                  |
| ------: | --------: | -----------: | ----------------: | --------: | ----------------: | ----------------: | --------------------- |
|  -73.5% |   -6.955s |  0.4% → 0.1% |     9.46s → 2.50s |   98 → 79 |   96.5ms → 31.7ms | 319.6ms → 334.0ms | `2x various events`   |
|  -36.3% |   -4.066s |  0.5% → 0.3% |    11.19s → 7.12s |   35 → 20 | 319.6ms → 356.0ms | 752.7ms → 709.7ms | `15x various events`  |
|  -13.4% |   -3.330s |  1.1% → 0.9% |   24.82s → 21.49s | 216 → 243 |  114.9ms → 88.4ms | 901.5ms → 482.6ms | `16x various events`  |
|  -42.6% |   -2.277s |  0.2% → 0.1% |     5.34s → 3.06s |   19 → 14 | 281.1ms → 218.9ms | 627.9ms → 452.9ms | `9x various events`   |
| removed |   -1.875s |  0.1% → 0.0% |       1.87s → 0ms |     1 → 0 |       1.87s → 0ms |       1.87s → 0ms | `330x various events` |
|  -80.0% |   -1.833s | 0.1% → <0.1% |   2.29s → 459.2ms |     6 → 2 | 382.1ms → 229.6ms | 798.9ms → 325.4ms | `11x various events`  |
|  -25.5% |   -1.560s |  0.3% → 0.2% |     6.13s → 4.57s |   27 → 20 | 227.0ms → 228.4ms | 419.3ms → 470.3ms | `4x various events`   |
|  -59.9% |   -1.362s | 0.1% → <0.1% |   2.27s → 910.0ms |     6 → 4 | 378.7ms → 227.5ms | 792.6ms → 422.4ms | `10x various events`  |
| removed |   -1.192s |  0.1% → 0.0% |       1.19s → 0ms |     1 → 0 |       1.19s → 0ms |       1.19s → 0ms | `191x various events` |
|  -51.5% |   -1.067s | 0.1% → <0.1% |     2.07s → 1.00s |    10 → 7 | 207.0ms → 143.3ms | 456.6ms → 293.5ms | `8x various events`   |
|  -40.7% |   -1.020s |         0.1% |     2.51s → 1.49s |   14 → 11 | 179.0ms → 135.1ms | 556.6ms → 360.4ms | `5x various events`   |
| removed | -995.06ms | <0.1% → 0.0% |     995.1ms → 0ms |     1 → 0 |     995.1ms → 0ms |     995.1ms → 0ms | `155x various events` |
| removed | -869.75ms | <0.1% → 0.0% |     869.7ms → 0ms |     1 → 0 |     869.7ms → 0ms |     869.7ms → 0ms | `172x various events` |
| removed | -868.94ms | <0.1% → 0.0% |     868.9ms → 0ms |     1 → 0 |     868.9ms → 0ms |     868.9ms → 0ms | `212x various events` |
| removed | -758.47ms | <0.1% → 0.0% |     758.5ms → 0ms |     1 → 0 |     758.5ms → 0ms |     758.5ms → 0ms | `210x various events` |
| removed | -717.73ms | <0.1% → 0.0% |     717.7ms → 0ms |     1 → 0 |     717.7ms → 0ms |     717.7ms → 0ms | `114x various events` |
|  -68.3% | -596.36ms |        <0.1% | 873.8ms → 277.4ms |     2 → 1 | 436.9ms → 277.4ms | 488.5ms → 277.4ms | `18x various events`  |
|  -32.0% | -564.07ms |         0.1% |     1.76s → 1.20s |    10 → 7 | 176.3ms → 171.3ms | 472.8ms → 389.2ms | `6x various events`   |
|  -16.1% | -497.08ms |         0.1% |     3.09s → 2.60s |   21 → 23 | 147.4ms → 112.9ms | 471.7ms → 262.7ms | `7x various events`   |
|  -39.8% | -405.03ms |        <0.1% |   1.02s → 613.7ms |     5 → 3 | 203.7ms → 204.6ms | 330.6ms → 275.1ms | `14x various events`  |

##### I/O

|  Change |    Delta |            % |              Time |     Count |              Mean |               Max | Span                                                                                |
| ------: | -------: | -----------: | ----------------: | --------: | ----------------: | ----------------: | ----------------------------------------------------------------------------------- |
|  -72.0% | -35.961s |  2.1% → 0.6% |   49.95s → 13.99s | 823 → 833 |   60.7ms → 16.8ms |     5.27s → 1.60s | `trashPath.deleteTree`                                                              |
|  -25.8% | -15.794s |  2.6% → 1.9% | 1m 1.28s → 45.48s | 255 → 268 | 240.3ms → 169.7ms |     2.63s → 2.25s | `sandbox.filterInputsAndDirsToCreate`                                               |
|  -42.9% | -10.123s |  1.0% → 0.6% |   23.61s → 13.49s |   26 → 25 | 908.1ms → 539.6ms |     7.66s → 3.90s | `download_and_extract`                                                              |
| removed |  -8.451s |  0.4% → 0.0% |       8.45s → 0ms |     3 → 0 |       2.82s → 0ms |       8.22s → 0ms | `@@com_google_protobuf_previous_release+`                                           |
|  -71.1% |  -5.784s |  0.3% → 0.1% |     8.13s → 2.35s | 180 → 203 |   45.2ms → 11.6ms | 985.3ms → 346.1ms | `sandbox.createInputs`                                                              |
|  -68.9% |  -4.778s |  0.3% → 0.1% |     6.94s → 2.16s |   18 → 13 | 385.3ms → 166.0ms |   1.99s → 694.9ms | `download`                                                                          |
|  -46.7% |  -4.314s |  0.4% → 0.2% |     9.23s → 4.92s |         2 |     4.62s → 2.46s |     9.23s → 4.92s | `@@rules_kotlin+`                                                                   |
|  -50.7% |  -4.054s |  0.3% → 0.2% |     7.99s → 3.94s |         3 |     2.66s → 1.31s |     7.63s → 3.89s | `fetching: repository @@rules_kotlin+`                                              |
|  -74.1% |  -3.985s |  0.2% → 0.1% |     5.38s → 1.39s | 174 → 200 |    30.9ms → 7.0ms |   1.17s → 354.2ms | `sandbox.createDirectories`                                                         |
| removed |  -3.909s |  0.2% → 0.0% |       3.91s → 0ms |     2 → 0 |       1.95s → 0ms |       3.91s → 0ms | `@@rules_buf++buf+rules_buf_toolchains`                                             |
| removed |  -3.898s |  0.2% → 0.0% |       3.90s → 0ms |     4 → 0 |     974.5ms → 0ms |       1.99s → 0ms | `fetching: repository @@rules_buf++buf+rules_buf_toolchains`                        |
|  -35.8% |  -3.874s |  0.5% → 0.3% |    10.83s → 6.95s | 287 → 288 |   37.7ms → 24.1ms | 500.9ms → 575.9ms | `sandbox.createFileSystem`                                                          |
| removed |  -3.852s |  0.2% → 0.0% |       3.85s → 0ms |     1 → 0 |       3.85s → 0ms |       3.85s → 0ms | `fetching: repository @@com_google_protobuf_previous_release+`                      |
| removed |  -3.699s |  0.2% → 0.0% |       3.70s → 0ms |     1 → 0 |       3.70s → 0ms |       3.70s → 0ms | `extracting: repository @@com_google_protobuf_previous_release+`                    |
|  -42.4% |  -2.866s |  0.3% → 0.2% |     6.76s → 3.90s |   94 → 83 |   72.0ms → 47.0ms | 357.9ms → 320.5ms | `2x trashPath.deleteTree`                                                           |
|  -60.3% |  -2.667s |  0.2% → 0.1% |     4.43s → 1.76s |   43 → 21 |  102.9ms → 83.7ms | 233.9ms → 259.7ms | `3x trashPath.deleteTree`                                                           |
| removed |  -2.120s |  0.1% → 0.0% |       2.12s → 0ms |     1 → 0 |       2.12s → 0ms |       2.12s → 0ms | `download file: https://bcr.bazel.build/modules/bazel_features/1.33.0/MODULE.bazel` |
| removed |  -2.062s |  0.1% → 0.0% |       2.06s → 0ms |     1 → 0 |       2.06s → 0ms |       2.06s → 0ms | `download file: https://bcr.bazel.build/modules/rules_buf/0.3.0/MODULE.bazel`       |
|  -93.2% |  -1.950s | 0.1% → <0.1% |   2.09s → 142.7ms |         1 |   2.09s → 142.7ms |   2.09s → 142.7ms | `download file: https://bcr.bazel.build/modules/rules_python/1.6.0/MODULE.bazel`    |
|  -89.3% |  -1.939s | 0.1% → <0.1% |   2.17s → 231.2ms |         1 |   2.17s → 231.2ms |   2.17s → 231.2ms | `download file: https://bcr.bazel.build/modules/abseil-cpp/20250512.1/MODULE.bazel` |

#### Parents

Parent spans with the largest change in contribution to each span's self time.

##### `subprocess.run`

| Change |      Delta |      % |          Time |     Count |            Mean |                   Max | Parent               |
| -----: | ---------: | -----: | ------------: | --------: | --------------: | --------------------: | -------------------- |
|  +2.7% | +5m 3.729s | 100.0% | 3h 4m → 3h 9m | 707 → 755 | 15.63s → 15.03s | 4m 25.06s → 9m 11.01s | `Resources acquired` |

##### `Parallel Evaluator evaluation`

| Change |    Delta |      % |                    Time |   Count |                 Mean |                     Max | Parent                   |
| -----: | -------: | -----: | ----------------------: | ------: | -------------------: | ----------------------: | ------------------------ |
|  +1.9% | +43.871s | 100.0% | 38m 58.06s → 39m 41.93s | 12 → 13 | 3m 14.84s → 3m 3.23s | 38m 35.74s → 39m 18.80s | `ParallelEvaluator.eval` |

##### `download file: https://bcr.bazel.build/modules/rules_python/2.3.0/MODULE.bazel`

| Change |   Delta |             % |        Time | Count |        Mean |         Max | Parent                                  |
| -----: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | --------------------------------------- |
|    new | +2.327s | 0.0% → 100.0% | 0ms → 2.33s | 0 → 1 | 0ms → 2.33s | 0ms → 2.33s | `fetch module file: rules_python@2.3.0` |

##### `download file: https://bcr.bazel.build/modules/abseil-cpp/20250814.1/MODULE.bazel`

|  Change |   Delta |      % |            Time | Count |            Mean |             Max | Parent                                     |
| ------: | ------: | -----: | --------------: | ----: | --------------: | --------------: | ------------------------------------------ |
| +751.3% | +2.021s | 100.0% | 269.0ms → 2.29s |     1 | 269.0ms → 2.29s | 269.0ms → 2.29s | `fetch module file: abseil-cpp@20250814.1` |

##### `glob`

|   Change |     Delta |             % |            Time | Count |             Mean |               Max | Parent           |
| -------: | --------: | ------------: | --------------: | ----: | ---------------: | ----------------: | ---------------- |
| +1652.9% |   +1.079s |  8.3% → 46.6% |  65.3ms → 1.14s | 1 → 4 | 65.3ms → 286.1ms |  65.3ms → 344.2ms | `staleness_test` |
|   +81.9% | +590.18ms | 91.7% → 53.4% | 720.4ms → 1.31s | 9 → 8 | 80.0ms → 163.8ms | 116.3ms → 291.3ms | `<toplevel>`     |

##### `download file: https://bcr.bazel.build/modules/rules_proto/7.1.0/MODULE.bazel`

| Change |     Delta |      % |          Time | Count |          Mean |           Max | Parent                                 |
| -----: | --------: | -----: | ------------: | ----: | ------------: | ------------: | -------------------------------------- |
| +30.5% | +588.17ms | 100.0% | 1.93s → 2.52s |     1 | 1.93s → 2.52s | 1.93s → 2.52s | `fetch module file: rules_proto@7.1.0` |

##### `extracting: repository @@com_google_protobuf_v25+`

| Change |     Delta |      % |          Time | Count |          Mean |           Max | Parent                 |
| -----: | --------: | -----: | ------------: | ----: | ------------: | ------------: | ---------------------- |
| +20.2% | +582.70ms | 100.0% | 2.88s → 3.46s |     1 | 2.88s → 3.46s | 2.88s → 3.46s | `download_and_extract` |

##### `download file: https://bcr.bazel.build/modules/package_metadata/0.0.7/MODULE.bazel`

| Change |     Delta |             % |          Time | Count |          Mean |           Max | Parent                                      |
| -----: | --------: | ------------: | ------------: | ----: | ------------: | ------------: | ------------------------------------------- |
|    new | +549.06ms | 0.0% → 100.0% | 0ms → 549.1ms | 0 → 1 | 0ms → 549.1ms | 0ms → 549.1ms | `fetch module file: package_metadata@0.0.7` |

##### `extracting: repository @@rules_python+`

| Change |     Delta |      % |            Time | Count |            Mean |             Max | Parent                 |
| -----: | --------: | -----: | --------------: | ----: | --------------: | --------------: | ---------------------- |
| +74.3% | +544.42ms | 100.0% | 733.2ms → 1.28s |     1 | 733.2ms → 1.28s | 733.2ms → 1.28s | `download_and_extract` |

##### `action.prepare`

|  Change |     Delta |            % |           Time |   Count |           Mean |             Max | Parent                                                                          |
| ------: | --------: | -----------: | -------------: | ------: | -------------: | --------------: | ------------------------------------------------------------------------------- |
|     new | +472.24ms | 0.0% → 73.6% |  0ms → 472.2ms |   0 → 1 |  0ms → 472.2ms |   0ms → 472.2ms | `Compiling upb_generator/c/names.cc [for tool]`                                 |
| +497.3% |  +26.22ms |  2.4% → 4.9% | 5.3ms → 31.5ms | 33 → 27 |  0.2ms → 1.2ms |  1.8ms → 30.3ms | `Symlinking virtual headers for //src/google/protobuf:protobuf_lite [for tool]` |
| removed |  -24.38ms | 11.0% → 0.0% |   24.4ms → 0ms |   1 → 0 |   24.4ms → 0ms |    24.4ms → 0ms | `Compiling src/google/protobuf/compiler/java/lite/enum_field.cc`                |
|  -99.3% |  -19.53ms | 8.8% → <0.1% | 19.7ms → 0.1ms |   5 → 4 | 3.9ms → 35.0µs | 19.6ms → 48.0µs | `Symlinking virtual headers for //src/google/protobuf/stubs:stubs [for tool]`   |
| removed |  -19.35ms |  8.7% → 0.0% |   19.4ms → 0ms |   4 → 0 |    4.8ms → 0ms |    18.8ms → 0ms | `Symlinking virtual headers for //src/google/protobuf:arena [for tool]`         |

##### `Linking src/google/protobuf/compiler/python/libnames.a`

| Change |     Delta |             % |          Time | Count |          Mean |           Max | Parent               |
| -----: | --------: | ------------: | ------------: | ----: | ------------: | ------------: | -------------------- |
|    new | +282.06ms | 0.0% → 100.0% | 0ms → 282.1ms | 0 → 1 | 0ms → 282.1ms | 0ms → 282.1ms | `34x various events` |

##### `Linking src/google/protobuf/compiler/objectivec/libnames_internal.a`

| Change |     Delta |             % |          Time | Count |          Mean |           Max | Parent               |
| -----: | --------: | ------------: | ------------: | ----: | ------------: | ------------: | -------------------- |
|    new | +263.04ms | 0.0% → 100.0% | 0ms → 263.0ms | 0 → 1 | 0ms → 263.0ms | 0ms → 263.0ms | `34x various events` |

##### `handleDiffsWithMissingDiffInformation`

|   Change |     Delta |      % |             Time | Count |             Mean |              Max | Parent        |
| -------: | --------: | -----: | ---------------: | ----: | ---------------: | ---------------: | ------------- |
| +1764.1% | +175.57ms | 100.0% | 10.0ms → 185.5ms |     1 | 10.0ms → 185.5ms | 10.0ms → 185.5ms | `handleDiffs` |

##### `fsvc.getDirtyKeys`

|  Change |     Delta |      % |             Time | Count |             Mean |              Max | Parent                                  |
| ------: | --------: | -----: | ---------------: | ----: | ---------------: | ---------------: | --------------------------------------- |
| +955.8% | +164.87ms | 100.0% | 17.2ms → 182.1ms |     1 | 17.2ms → 182.1ms | 17.2ms → 182.1ms | `handleDiffsWithMissingDiffInformation` |

##### `BuildSummaryStatsModule.executorInit`

|  Change |     Delta |      % |             Time | Count |             Mean |              Max | Parent         |
| ------: | --------: | -----: | ---------------: | ----: | ---------------: | ---------------: | -------------- |
| +746.9% | +148.34ms | 100.0% | 19.9ms → 168.2ms |     1 | 19.9ms → 168.2ms | 19.9ms → 168.2ms | `buildTargets` |

##### `3x various events`

|  Change |     Delta |             % |          Time |   Count |            Mean |               Max | Parent                                                            |
| ------: | --------: | ------------: | ------------: | ------: | --------------: | ----------------: | ----------------------------------------------------------------- |
|  -17.3% | -825.76ms | 76.8% → 60.2% | 4.79s → 3.96s | 63 → 59 | 76.0ms → 67.1ms | 294.0ms → 310.8ms | `Resources acquired`                                              |
|     new | +246.23ms |   0.0% → 3.7% | 0ms → 246.2ms |   0 → 1 |   0ms → 246.2ms |     0ms → 246.2ms | `Compiling src/google/protobuf/compiler/objectivec/map_field.cc`  |
| removed | -120.16ms |   1.9% → 0.0% | 120.2ms → 0ms |   1 → 0 |   120.2ms → 0ms |     120.2ms → 0ms | `Compiling src/google/protobuf/compiler/plugin.cc`                |
|     new | +120.08ms |   0.0% → 1.8% | 0ms → 120.1ms |   0 → 1 |   0ms → 120.1ms |     0ms → 120.1ms | `Compiling src/google/protobuf/compiler/rust/accessors/map.cc`    |
| removed | -114.28ms |   1.8% → 0.0% | 114.3ms → 0ms |   1 → 0 |   114.3ms → 0ms |     114.3ms → 0ms | `Compiling src/google/protobuf/extension_set_heavy.cc [for tool]` |

##### `download file: https://bcr.bazel.build/modules/toml.bzl/0.4.1/MODULE.bazel`

| Change |     Delta |             % |          Time | Count |          Mean |           Max | Parent                              |
| -----: | --------: | ------------: | ------------: | ----: | ------------: | ------------: | ----------------------------------- |
|    new | +534.90ms | 0.0% → 100.0% | 0ms → 534.9ms | 0 → 1 | 0ms → 534.9ms | 0ms → 534.9ms | `fetch module file: toml.bzl@0.4.1` |

##### `download file: https://bcr.bazel.build/modules/curl/metadata.json`

|  Change |     Delta |      % |              Time | Count |              Mean |               Max | Parent                          |
| ------: | --------: | -----: | ----------------: | ----: | ----------------: | ----------------: | ------------------------------- |
| +281.4% | +443.93ms | 100.0% | 157.8ms → 601.7ms |     1 | 157.8ms → 601.7ms | 157.8ms → 601.7ms | `getting yanked versions: curl` |

##### `download file: https://bcr.bazel.build/modules/zlib/1.3.1.bcr.5/MODULE.bazel`

| Change |     Delta |      % |          Time | Count |          Mean |           Max | Parent                                |
| -----: | --------: | -----: | ------------: | ----: | ------------: | ------------: | ------------------------------------- |
| +21.9% | +418.35ms | 100.0% | 1.91s → 2.33s |     1 | 1.91s → 2.33s | 1.91s → 2.33s | `fetch module file: zlib@1.3.1.bcr.5` |

##### `download file: https://bcr.bazel.build/modules/opentelemetry-cpp/metadata.json`

|  Change |     Delta |      % |              Time | Count |              Mean |               Max | Parent                                       |
| ------: | --------: | -----: | ----------------: | ----: | ----------------: | ----------------: | -------------------------------------------- |
| +161.5% | +411.92ms | 100.0% | 255.1ms → 667.0ms |     1 | 255.1ms → 667.0ms | 255.1ms → 667.0ms | `getting yanked versions: opentelemetry-cpp` |

##### `download file: https://bcr.bazel.build/modules/apple_support/2.3.0/MODULE.bazel`

| Change |     Delta |      % |          Time | Count |          Mean |           Max | Parent                                   |
| -----: | --------: | -----: | ------------: | ----: | ------------: | ------------: | ---------------------------------------- |
| +18.9% | +363.55ms | 100.0% | 1.93s → 2.29s |     1 | 1.93s → 2.29s | 1.93s → 2.29s | `fetch module file: apple_support@2.3.0` |

##### `download file: https://bcr.bazel.build/modules/rules_rust/0.69.0/MODULE.bazel`

| Change |     Delta |      % |          Time | Count |          Mean |           Max | Parent                                 |
| -----: | --------: | -----: | ------------: | ----: | ------------: | ------------: | -------------------------------------- |
| +17.4% | +341.56ms | 100.0% | 1.96s → 2.30s |     1 | 1.96s → 2.30s | 1.96s → 2.30s | `fetch module file: rules_rust@0.69.0` |

##### `extracting: repository @@rules_cc+`

|  Change |     Delta |      % |              Time | Count |              Mean |               Max | Parent                 |
| ------: | --------: | -----: | ----------------: | ----: | ----------------: | ----------------: | ---------------------- |
| +261.3% | +328.82ms | 100.0% | 125.8ms → 454.6ms |     1 | 125.8ms → 454.6ms | 125.8ms → 454.6ms | `download_and_extract` |

##### `download file: https://bcr.bazel.build/modules/toml.bzl/0.4.1/source.json`

| Change |     Delta |             % |          Time | Count |          Mean |           Max | Parent                              |
| -----: | --------: | ------------: | ------------: | ----: | ------------: | ------------: | ----------------------------------- |
|    new | +323.55ms | 0.0% → 100.0% | 0ms → 323.5ms | 0 → 1 | 0ms → 323.5ms | 0ms → 323.5ms | `compute repo spec: toml.bzl@0.4.1` |

##### `sandbox.filterInputsAndDirsToCreate`

|  Change |    Delta |            % |              Time |     Count |              Mean |           Max | Parent                     |
| ------: | -------: | -----------: | ----------------: | --------: | ----------------: | ------------: | -------------------------- |
|  -25.8% | -15.793s |       100.0% | 1m 1.28s → 45.48s | 254 → 268 | 241.2ms → 169.7ms | 2.63s → 2.25s | `sandbox.createFileSystem` |
| removed |  -1.10ms | <0.1% → 0.0% |       1.1ms → 0ms |     1 → 0 |       1.1ms → 0ms |   1.1ms → 0ms | `Resources acquired`       |

##### `download_and_extract`

| Change |     Delta |              % |            Time |   Count |              Mean |           Max | Parent               |
| -----: | --------: | -------------: | --------------: | ------: | ----------------: | ------------: | -------------------- |
| -43.5% |  -10.282s | 100.0% → 98.8% | 23.61s → 13.33s | 26 → 24 | 908.1ms → 555.4ms | 7.66s → 3.90s | `_http_archive_impl` |
|    new | +159.55ms |    0.0% → 1.2% |   0ms → 159.5ms |   0 → 1 |     0ms → 159.5ms | 0ms → 159.5ms | `repository @@zlib+` |

##### `2x various events`

|  Change |     Delta |             % |             Time |   Count |             Mean |               Max | Parent                     |
| ------: | --------: | ------------: | ---------------: | ------: | ---------------: | ----------------: | -------------------------- |
|  -76.7% |   -6.037s | 83.2% → 73.1% |    7.87s → 1.83s | 82 → 70 |  96.0ms → 26.2ms | 319.6ms → 334.0ms | `sandbox.createFileSystem` |
|  -69.3% | -194.91ms |   3.0% → 3.4% | 281.1ms → 86.2ms |   6 → 3 |  46.9ms → 28.7ms |  119.7ms → 55.7ms | `Action.execute`           |
|  -64.4% | -136.92ms |   2.2% → 3.0% | 212.7ms → 75.8ms |       1 | 212.7ms → 75.8ms |  212.7ms → 75.8ms | `actuallyCompleteAction`   |
| removed |  -56.11ms |   0.6% → 0.0% |     56.1ms → 0ms |   1 → 0 |     56.1ms → 0ms |      56.1ms → 0ms | `buildTargets`             |
| removed |   -0.08ms |  <0.1% → 0.0% |      0.1ms → 0ms |   1 → 0 |      0.1ms → 0ms |       0.1ms → 0ms | `Resources acquired`       |

##### `sandbox.createInputs`

| Change |   Delta |      % |          Time |     Count |            Mean |               Max | Parent                     |
| -----: | ------: | -----: | ------------: | --------: | --------------: | ----------------: | -------------------------- |
| -71.1% | -5.784s | 100.0% | 8.13s → 2.35s | 180 → 203 | 45.2ms → 11.6ms | 985.3ms → 346.1ms | `sandbox.createFileSystem` |

##### `download`

|  Change |     Delta |             % |              Time |   Count |              Mean |               Max | Parent                        |
| ------: | --------: | ------------: | ----------------: | ------: | ----------------: | ----------------: | ----------------------------- |
| removed |   -3.901s |  56.2% → 0.0% |       3.90s → 0ms |   4 → 0 |     975.4ms → 0ms |       1.99s → 0ms | `_buf_download_releases_impl` |
|  -36.1% | -828.48ms | 33.0% → 67.8% |     2.29s → 1.46s | 13 → 12 | 176.3ms → 122.0ms | 536.5ms → 290.0ms | `_download_patch`             |
|   -6.4% |  -47.71ms | 10.7% → 32.2% | 742.6ms → 694.9ms |       1 | 742.6ms → 694.9ms | 742.6ms → 694.9ms | `fetch_sdks_by_version`       |

##### `Action.execute`

|   Change |     Delta |            % |              Time | Count |              Mean |               Max | Parent                                                                        |
| -------: | --------: | -----------: | ----------------: | ----: | ----------------: | ----------------: | ----------------------------------------------------------------------------- |
| +1530.4% | +909.23ms |  0.2% → 3.5% |  59.4ms → 968.6ms |     1 |  59.4ms → 968.6ms |  59.4ms → 968.6ms | `Compiling src/google/protobuf/compiler/csharp/csharp_repeated_enum_field.cc` |
|   -97.5% | -761.94ms |  2.4% → 0.1% |  781.7ms → 19.8ms |     1 |  781.7ms → 19.8ms |  781.7ms → 19.8ms | `Compiling src/google/protobuf/compiler/plugin.cc`                            |
|   -99.8% | -747.18ms | 2.3% → <0.1% |   748.8ms → 1.6ms |     1 |   748.8ms → 1.6ms |   748.8ms → 1.6ms | `Compiling src/google/protobuf/generated_message_reflection.cc`               |
|  +196.5% | +557.60ms |  0.9% → 3.1% | 283.7ms → 841.3ms |     1 | 283.7ms → 841.3ms | 283.7ms → 841.3ms | `Compiling src/google/protobuf/compiler/objectivec/map_field.cc`              |
|   -98.8% | -536.87ms | 1.7% → <0.1% |   543.4ms → 6.5ms |     1 |   543.4ms → 6.5ms |   543.4ms → 6.5ms | `Compiling src/google/protobuf/compiler/csharp/csharp_enum.cc`                |

##### `sandbox.createDirectories`

|  Change |   Delta |            % |          Time |     Count |           Mean |             Max | Parent                     |
| ------: | ------: | -----------: | ------------: | --------: | -------------: | --------------: | -------------------------- |
|  -74.1% | -3.985s |       100.0% | 5.38s → 1.39s | 173 → 200 | 31.1ms → 7.0ms | 1.17s → 354.2ms | `sandbox.createFileSystem` |
| removed | -0.25ms | <0.1% → 0.0% |   0.3ms → 0ms |     1 → 0 |    0.3ms → 0ms |     0.3ms → 0ms | `Resources acquired`       |

##### `sandbox.createFileSystem`

| Change |   Delta |      % |           Time |     Count |            Mean |               Max | Parent               |
| -----: | ------: | -----: | -------------: | --------: | --------------: | ----------------: | -------------------- |
| -35.8% | -3.874s | 100.0% | 10.83s → 6.95s | 287 → 288 | 37.7ms → 24.1ms | 500.9ms → 575.9ms | `Resources acquired` |

##### `extracting: repository @@com_google_protobuf_previous_release+`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Parent                 |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ---------------------- |
| removed | -3.699s | 100.0% → 0.0% | 3.70s → 0ms | 1 → 0 | 3.70s → 0ms | 3.70s → 0ms | `download_and_extract` |

##### `Resources acquired`

| Change |   Delta |      % |            Time |     Count |            Mean |               Max | Parent           |
| -----: | ------: | -----: | --------------: | --------: | --------------: | ----------------: | ---------------- |
|  -6.5% | -2.429s | 100.0% | 37.28s → 34.85s | 721 → 760 | 51.7ms → 45.9ms | 486.8ms → 444.0ms | `Action.execute` |

##### `checkOutputs`

| Change |     Delta |      % |          Time |     Count |          Mean |               Max | Parent                   |
| -----: | --------: | -----: | ------------: | --------: | ------------: | ----------------: | ------------------------ |
| -28.6% | -848.25ms | 100.0% | 2.96s → 2.11s | 564 → 537 | 5.3ms → 3.9ms | 786.7ms → 496.6ms | `actuallyCompleteAction` |

##### `actuallyCompleteAction`

|  Change |     Delta |            % |          Time | Count |          Mean |           Max | Parent                                                                          |
| ------: | --------: | -----------: | ------------: | ----: | ------------: | ------------: | ------------------------------------------------------------------------------- |
|     new |   +2.178s | 0.0% → 62.5% |   0ms → 2.18s | 0 → 1 |   0ms → 2.18s |   0ms → 2.18s | `RunfilesTree upb_generator/minitable/protoc-gen-upb_minitable_stage0.runfiles` |
| removed |   -1.486s | 39.4% → 0.0% |   1.49s → 0ms | 1 → 0 |   1.49s → 0ms |   1.49s → 0ms | `RunfilesTree src/google/protobuf/compiler/protoc_minimal.runfiles`             |
| removed | -709.48ms | 18.8% → 0.0% | 709.5ms → 0ms | 1 → 0 | 709.5ms → 0ms | 709.5ms → 0ms | `Compiling src/google/protobuf/reflection_ops.cc`                               |
| removed | -539.75ms | 14.3% → 0.0% | 539.7ms → 0ms | 1 → 0 | 539.7ms → 0ms | 539.7ms → 0ms | `Compiling src/google/protobuf/wire_format.cc`                                  |
|     new | +305.72ms |  0.0% → 8.8% | 0ms → 305.7ms | 0 → 1 | 0ms → 305.7ms | 0ms → 305.7ms | `Compiling src/google/protobuf/compiler/csharp/csharp_wrapper_field.cc`         |

##### `Compiling upb/base/status.c`

|  Change |     Delta |             % |          Time | Count |          Mean |           Max | Parent                |
| ------: | --------: | ------------: | ------------: | ----: | ------------: | ------------: | --------------------- |
| removed | -277.97ms | 100.0% → 0.0% | 278.0ms → 0ms | 1 → 0 | 278.0ms → 0ms | 278.0ms → 0ms | `210x various events` |

##### `4x various events`

|  Change |     Delta |           % |              Time | Count |              Mean |               Max | Parent                                                       |
| ------: | --------: | ----------: | ----------------: | ----: | ----------------: | ----------------: | ------------------------------------------------------------ |
|     new | +359.01ms | 0.0% → 7.9% |     0ms → 359.0ms | 0 → 1 |     0ms → 359.0ms |     0ms → 359.0ms | `sandbox.createFileSystem`                                   |
|  -62.4% | -222.03ms | 5.8% → 2.9% | 355.6ms → 133.5ms |     1 | 355.6ms → 133.5ms | 355.6ms → 133.5ms | `Action.execute`                                             |
|     new | +169.30ms | 0.0% → 3.7% |     0ms → 169.3ms | 0 → 1 |     0ms → 169.3ms |     0ms → 169.3ms | `Compiling src/google/protobuf/json_enumvalue_options.pb.cc` |
| removed | -163.06ms | 2.7% → 0.0% |     163.1ms → 0ms | 1 → 0 |     163.1ms → 0ms |     163.1ms → 0ms | `Compiling src/google/protobuf/compiler/plugin.pb.cc`        |

##### `8x various events`

|  Change |     Delta |            % |          Time | Count |          Mean |           Max | Parent                                                                |
| ------: | --------: | -----------: | ------------: | ----: | ------------: | ------------: | --------------------------------------------------------------------- |
|     new | +218.44ms | 0.0% → 21.8% | 0ms → 218.4ms | 0 → 1 | 0ms → 218.4ms | 0ms → 218.4ms | `Linking src/google/protobuf/compiler/rust/liboneof.a`                |
| removed | -198.74ms |  9.6% → 0.0% | 198.7ms → 0ms | 1 → 0 | 198.7ms → 0ms | 198.7ms → 0ms | `Linking src/google/protobuf/compiler/python/libpython.a`             |
|     new | +173.87ms | 0.0% → 17.3% | 0ms → 173.9ms | 0 → 1 | 0ms → 173.9ms | 0ms → 173.9ms | `buildTargets`                                                        |
| removed | -142.35ms |  6.9% → 0.0% | 142.4ms → 0ms | 1 → 0 | 142.4ms → 0ms | 142.4ms → 0ms | `Linking src/google/protobuf/compiler/objectivec/libnames_internal.a` |
| removed | -128.35ms |  6.2% → 0.0% | 128.3ms → 0ms | 1 → 0 | 128.3ms → 0ms | 128.3ms → 0ms | `Linking upb_generator/libplugin_stage1.a`                            |

##### `5x various events`

|  Change |     Delta |             % |              Time | Count |              Mean |               Max | Parent                                                         |
| ------: | --------: | ------------: | ----------------: | ----: | ----------------: | ----------------: | -------------------------------------------------------------- |
| removed | -180.21ms |   7.2% → 0.0% |     180.2ms → 0ms | 1 → 0 |     180.2ms → 0ms |     180.2ms → 0ms | `Compiling src/google/protobuf/unknown_field_set.cc`           |
|  +41.8% | +155.40ms | 14.8% → 35.5% | 371.8ms → 527.2ms | 3 → 5 | 123.9ms → 105.4ms | 157.6ms → 212.1ms | `Resources acquired`                                           |
| removed | -139.08ms |   5.6% → 0.0% |     139.1ms → 0ms | 1 → 0 |     139.1ms → 0ms |     139.1ms → 0ms | `Linking upb_generator/libplugin_upb_proto_minitable_stage1.a` |
| removed | -120.93ms |   4.8% → 0.0% |     120.9ms → 0ms | 1 → 0 |     120.9ms → 0ms |     120.9ms → 0ms | `Action.execute`                                               |

##### `6x various events`

|  Change |     Delta |            % |          Time | Count |          Mean |           Max | Parent                                                   |
| ------: | --------: | -----------: | ------------: | ----: | ------------: | ------------: | -------------------------------------------------------- |
| removed | -472.79ms | 26.8% → 0.0% | 472.8ms → 0ms | 1 → 0 | 472.8ms → 0ms | 472.8ms → 0ms | `Compiling src/google/protobuf/reflection_mode.cc`       |
|     new | +213.07ms | 0.0% → 17.8% | 0ms → 213.1ms | 0 → 1 | 0ms → 213.1ms | 0ms → 213.1ms | `Compiling src/google/protobuf/compiler/versions.cc`     |
| removed | -106.17ms |  6.0% → 0.0% | 106.2ms → 0ms | 1 → 0 | 106.2ms → 0ms | 106.2ms → 0ms | `Compiling src/google/protobuf/compiler/java/context.cc` |
| removed | -104.41ms |  5.9% → 0.0% | 104.4ms → 0ms | 1 → 0 | 104.4ms → 0ms | 104.4ms → 0ms | `Compiling upb/reflection/message.c`                     |
| removed | -104.36ms |  5.9% → 0.0% | 104.4ms → 0ms | 1 → 0 | 104.4ms → 0ms | 104.4ms → 0ms | `Compiling src/google/protobuf/symbol_checker.cc`        |

##### `7x various events`

|  Change |     Delta |            % |              Time | Count |             Mean |              Max | Parent           |
| ------: | --------: | -----------: | ----------------: | ----: | ---------------: | ---------------: | ---------------- |
| +454.6% | +655.47ms | 4.7% → 30.8% | 144.2ms → 799.7ms | 2 → 5 | 72.1ms → 159.9ms | 72.9ms → 255.7ms | `Action.execute` |

##### `download file: https://bcr.bazel.build/modules/bazel_features/1.33.0/MODULE.bazel`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Parent                                     |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ------------------------------------------ |
| removed | -2.120s | 100.0% → 0.0% | 2.12s → 0ms | 1 → 0 | 2.12s → 0ms | 2.12s → 0ms | `fetch module file: bazel_features@1.33.0` |

##### `download file: https://bcr.bazel.build/modules/rules_buf/0.3.0/MODULE.bazel`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Parent                               |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ------------------------------------ |
| removed | -2.062s | 100.0% → 0.0% | 2.06s → 0ms | 1 → 0 | 2.06s → 0ms | 2.06s → 0ms | `fetch module file: rules_buf@0.3.0` |

##### `download file: https://bcr.bazel.build/modules/rules_python/1.6.0/MODULE.bazel`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Parent                                  |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | --------------------------------------- |
| -93.2% | -1.950s | 100.0% | 2.09s → 142.7ms |     1 | 2.09s → 142.7ms | 2.09s → 142.7ms | `fetch module file: rules_python@1.6.0` |

##### `download file: https://bcr.bazel.build/modules/abseil-cpp/20250512.1/MODULE.bazel`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Parent                                     |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | ------------------------------------------ |
| -89.3% | -1.939s | 100.0% | 2.17s → 231.2ms |     1 | 2.17s → 231.2ms | 2.17s → 231.2ms | `fetch module file: abseil-cpp@20250512.1` |

### Total time

#### Regressions

Thread spans with the largest increase in time, including child spans. Categories account for at least 1.0% of self time on the base or the current side.

##### Compilation

|  Change |       Delta |               % |                  Time |         Count |                  Mean |                   Max | Span                                                                               |
| ------: | ----------: | --------------: | --------------------: | ------------: | --------------------: | --------------------: | ---------------------------------------------------------------------------------- |
| +215.4% | +6m 16.749s |    7.4% → 23.0% | 2m 54.87s → 9m 11.62s |             1 | 2m 54.87s → 9m 11.62s | 2m 54.87s → 9m 11.62s | `Compiling src/google/protobuf/descriptor.cc [for tool]`                           |
|   +2.7% |  +5m 3.729s | 469.7% → 473.8% |         3h 4m → 3h 9m |     707 → 755 |       15.63s → 15.03s | 4m 25.06s → 9m 11.01s | `subprocess.run`                                                                   |
|   +2.4% | +4m 24.809s | 475.5% → 477.9% |        3h 6m → 3h 10m |     721 → 760 |       15.51s → 15.07s | 4m 26.09s → 9m 11.47s | `Resources acquired`                                                               |
|   +2.3% | +4m 20.463s | 477.0% → 479.1% |        3h 6m → 3h 11m | 1,127 → 1,106 |        9.95s → 10.38s | 4m 26.23s → 9m 11.61s | `Action.execute`                                                                   |
| +237.1% | +2m 29.302s |     2.7% → 8.9% |  1m 2.97s → 3m 32.27s |             1 |  1m 2.97s → 3m 32.27s |  1m 2.97s → 3m 32.27s | `Compiling src/google/protobuf/compiler/cpp/helpers.cc`                            |
|  +99.2% |  +2m 3.518s |    5.3% → 10.4% |   2m 4.51s → 4m 8.03s |             1 |   2m 4.51s → 4m 8.03s |   2m 4.51s → 4m 8.03s | `Compiling src/google/protobuf/compiler/cpp/message.cc`                            |
| +527.6% | +1m 58.422s |     1.0% → 5.9% |    22.45s → 2m 20.87s |             1 |    22.45s → 2m 20.87s |    22.45s → 2m 20.87s | `Compiling src/google/protobuf/compiler/csharp/csharp_repeated_enum_field.cc`      |
| +327.8% | +1m 42.955s |     1.3% → 5.6% |    31.41s → 2m 14.36s |             1 |    31.41s → 2m 14.36s |    31.41s → 2m 14.36s | `Compiling src/google/protobuf/compiler/objectivec/message.cc`                     |
| +109.7% | +1m 39.707s |     3.9% → 8.0% | 1m 30.90s → 3m 10.61s |             1 | 1m 30.90s → 3m 10.61s | 1m 30.90s → 3m 10.61s | `Compiling src/google/protobuf/message.cc`                                         |
| +204.8% | +1m 36.733s |     2.0% → 6.0% |    47.23s → 2m 23.96s |             1 |    47.23s → 2m 23.96s |    47.23s → 2m 23.96s | `Compiling src/google/protobuf/compiler/java/full/message_field.cc`                |
|     new | +1m 33.530s |     0.0% → 3.9% |       0ms → 1m 33.53s |         0 → 1 |       0ms → 1m 33.53s |       0ms → 1m 33.53s | `Compiling src/google/protobuf/option_interpreter.cc [for tool]`                   |
| +145.8% | +1m 32.195s |     2.7% → 6.5% |  1m 3.25s → 2m 35.45s |             1 |  1m 3.25s → 2m 35.45s |  1m 3.25s → 2m 35.45s | `Compiling src/google/protobuf/compiler/ruby/ruby_generator.cc`                    |
| +463.7% | +1m 31.477s |     0.8% → 4.6% |    19.73s → 1m 51.21s |             1 |    19.73s → 1m 51.21s |    19.73s → 1m 51.21s | `Compiling src/google/protobuf/compiler/csharp/csharp_reflection_class.cc`         |
| +242.7% | +1m 28.217s |     1.5% → 5.2% |     36.35s → 2m 4.57s |             1 |     36.35s → 2m 4.57s |     36.35s → 2m 4.57s | `Compiling src/google/protobuf/compiler/java/full/message.cc`                      |
| +256.5% | +1m 25.361s |     1.4% → 5.0% |    33.28s → 1m 58.64s |             1 |    33.28s → 1m 58.64s |    33.28s → 1m 58.64s | `Compiling src/google/protobuf/compiler/rust/oneof.cc`                             |
| +119.9% | +1m 19.162s |     2.8% → 6.1% |  1m 6.01s → 2m 25.18s |             1 |  1m 6.01s → 2m 25.18s |  1m 6.01s → 2m 25.18s | `Compiling src/google/protobuf/compiler/cpp/message_layout_helper.cc`              |
| +300.7% | +1m 13.036s |     1.0% → 4.1% |    24.29s → 1m 37.32s |             1 |    24.29s → 1m 37.32s |    24.29s → 1m 37.32s | `Compiling src/google/protobuf/compiler/csharp/csharp_wrapper_field.cc`            |
|  +93.6% | +1m 12.809s |     3.3% → 6.3% | 1m 17.77s → 2m 30.58s |             1 | 1m 17.77s → 2m 30.58s | 1m 17.77s → 2m 30.58s | `Compiling src/google/protobuf/compiler/objectivec/map_field.cc`                   |
| +142.7% | +1m 11.648s |     2.1% → 5.1% |     50.22s → 2m 1.87s |             1 |     50.22s → 2m 1.87s |     50.22s → 2m 1.87s | `Compiling src/google/protobuf/compiler/ruby/rbs_generator.cc`                     |
| +482.3% |  +1m 7.004s |     0.6% → 3.4% |    13.89s → 1m 20.90s |             1 |    13.89s → 1m 20.90s |    13.89s → 1m 20.90s | `Compiling src/google/protobuf/compiler/csharp/csharp_repeated_primitive_field.cc` |

##### Other

|  Change |     Delta |            % |                    Time |     Count |                 Mean |                     Max | Span                            |
| ------: | --------: | -----------: | ----------------------: | --------: | -------------------: | ----------------------: | ------------------------------- |
|   +1.9% |  +43.882s |        99.4% | 38m 58.10s → 39m 41.98s |   19 → 21 | 2m 3.06s → 1m 53.43s | 38m 35.74s → 39m 18.80s | `ParallelEvaluator.eval`        |
|   +1.9% |  +43.871s |        99.4% | 38m 58.06s → 39m 41.93s |   12 → 13 | 3m 14.84s → 3m 3.23s | 38m 35.74s → 39m 18.80s | `Parallel Evaluator evaluation` |
| +146.2% |   +3.697s |  0.1% → 0.3% |           2.53s → 6.23s |    8 → 21 |    316.2ms → 296.5ms |       538.8ms → 594.8ms | `13x various events`            |
|  +15.6% |   +2.386s |  0.6% → 0.7% |         15.29s → 17.67s | 123 → 129 |    124.3ms → 137.0ms |         733.9ms → 1.23s | `35x various events`            |
|  +25.1% |   +2.363s |  0.4% → 0.5% |          9.41s → 11.78s |   43 → 46 |    218.9ms → 256.0ms |       686.4ms → 595.1ms | `12x various events`            |
|  +49.4% |   +1.014s |         0.1% |           2.05s → 3.07s |     4 → 6 |    513.4ms → 511.2ms |       753.8ms → 821.6ms | `34x various events`            |
|     new | +856.79ms | 0.0% → <0.1% |           0ms → 856.8ms |     0 → 2 |        0ms → 428.4ms |           0ms → 496.0ms | `75x various events`            |
| +124.1% | +770.01ms | <0.1% → 0.1% |         620.4ms → 1.39s |     2 → 5 |    310.2ms → 278.1ms |       321.0ms → 408.5ms | `74x various events`            |
|     new | +718.13ms | 0.0% → <0.1% |           0ms → 718.1ms |     0 → 1 |        0ms → 718.1ms |           0ms → 718.1ms | `116x various events`           |
|  +61.0% | +620.21ms | <0.1% → 0.1% |           1.02s → 1.64s |     3 → 5 |    339.1ms → 327.5ms |       547.8ms → 538.2ms | `28x various events`            |
|     new | +575.05ms | 0.0% → <0.1% |           0ms → 575.0ms |     0 → 1 |        0ms → 575.0ms |           0ms → 575.0ms | `113x various events`           |
|     new | +554.05ms | 0.0% → <0.1% |           0ms → 554.1ms |     0 → 2 |        0ms → 277.0ms |           0ms → 446.8ms | `24x various events`            |
| +492.9% | +500.35ms |        <0.1% |       101.5ms → 601.9ms |         1 |    101.5ms → 601.9ms |       101.5ms → 601.9ms | `27x various events`            |
| +156.6% | +458.91ms |        <0.1% |       293.0ms → 752.0ms |     1 → 4 |    293.0ms → 188.0ms |       293.0ms → 234.2ms | `26x various events`            |
|     new | +444.42ms | 0.0% → <0.1% |           0ms → 444.4ms |     0 → 1 |        0ms → 444.4ms |           0ms → 444.4ms | `47x various events`            |
|     new | +368.47ms | 0.0% → <0.1% |           0ms → 368.5ms |     0 → 1 |        0ms → 368.5ms |           0ms → 368.5ms | `71x various events`            |
|   +5.7% | +353.13ms |         0.3% |           6.23s → 6.58s |   78 → 74 |      79.9ms → 89.0ms |       303.9ms → 460.9ms | `3x various events`             |
|  +67.6% | +233.31ms |        <0.1% |       345.3ms → 578.6ms |         1 |    345.3ms → 578.6ms |       345.3ms → 578.6ms | `21x various events`            |
|  +45.1% | +165.73ms |        <0.1% |       367.6ms → 533.3ms |         1 |    367.6ms → 533.3ms |       367.6ms → 533.3ms | `94x various events`            |
|     new |  +87.99ms | 0.0% → <0.1% |            0ms → 88.0ms |     0 → 1 |         0ms → 88.0ms |            0ms → 88.0ms | `457x various events`           |

##### I/O

|  Change |     Delta |            % |              Time |   Count |              Mean |               Max | Span                                                                                 |
| ------: | --------: | -----------: | ----------------: | ------: | ----------------: | ----------------: | ------------------------------------------------------------------------------------ |
|     new |   +2.328s |  0.0% → 0.1% |       0ms → 2.33s |   0 → 2 |       0ms → 1.16s |       0ms → 2.33s | `fetch module file: rules_python@2.3.0`                                              |
|     new |   +2.327s |  0.0% → 0.1% |       0ms → 2.33s |   0 → 1 |       0ms → 2.33s |       0ms → 2.33s | `download file: https://bcr.bazel.build/modules/rules_python/2.3.0/MODULE.bazel`     |
| +751.2% |   +2.021s | <0.1% → 0.1% |   269.1ms → 2.29s |   1 → 2 |   269.1ms → 1.15s |   269.1ms → 2.29s | `fetch module file: abseil-cpp@20250814.1`                                           |
| +751.3% |   +2.021s | <0.1% → 0.1% |   269.0ms → 2.29s |       1 |   269.0ms → 2.29s |   269.0ms → 2.29s | `download file: https://bcr.bazel.build/modules/abseil-cpp/20250814.1/MODULE.bazel`  |
| +212.5% |   +1.669s | <0.1% → 0.1% |   785.7ms → 2.46s | 10 → 12 |  78.6ms → 204.6ms | 116.3ms → 344.2ms | `glob`                                                                               |
|     new |   +1.082s | 0.0% → <0.1% |       0ms → 1.08s |   0 → 1 |       0ms → 1.08s |       0ms → 1.08s | `38x trashPath.deleteTree`                                                           |
|     new | +948.41ms | 0.0% → <0.1% |     0ms → 948.4ms |   0 → 1 |     0ms → 948.4ms |     0ms → 948.4ms | `41x trashPath.deleteTree`                                                           |
|  +30.6% | +590.26ms |         0.1% |     1.93s → 2.52s |       2 |   964.8ms → 1.26s |     1.93s → 2.52s | `fetch module file: rules_proto@7.1.0`                                               |
|  +30.5% | +588.17ms |         0.1% |     1.93s → 2.52s |       1 |     1.93s → 2.52s |     1.93s → 2.52s | `download file: https://bcr.bazel.build/modules/rules_proto/7.1.0/MODULE.bazel`      |
|  +20.2% | +582.70ms |         0.1% |     2.88s → 3.46s |       1 |     2.88s → 3.46s |     2.88s → 3.46s | `extracting: repository @@com_google_protobuf_v25+`                                  |
|     new | +549.35ms | 0.0% → <0.1% |     0ms → 549.3ms |   0 → 1 |     0ms → 549.3ms |     0ms → 549.3ms | `fetch module file: package_metadata@0.0.7`                                          |
|     new | +549.06ms | 0.0% → <0.1% |     0ms → 549.1ms |   0 → 1 |     0ms → 549.1ms |     0ms → 549.1ms | `download file: https://bcr.bazel.build/modules/package_metadata/0.0.7/MODULE.bazel` |
|  +74.3% | +544.42ms | <0.1% → 0.1% |   733.2ms → 1.28s |       1 |   733.2ms → 1.28s |   733.2ms → 1.28s | `extracting: repository @@rules_python+`                                             |
|     new | +535.09ms | 0.0% → <0.1% |     0ms → 535.1ms |   0 → 1 |     0ms → 535.1ms |     0ms → 535.1ms | `fetch module file: toml.bzl@0.4.1`                                                  |
|     new | +534.90ms | 0.0% → <0.1% |     0ms → 534.9ms |   0 → 1 |     0ms → 534.9ms |     0ms → 534.9ms | `download file: https://bcr.bazel.build/modules/toml.bzl/0.4.1/MODULE.bazel`         |
|  +23.8% | +454.75ms |         0.1% |     1.91s → 2.36s |       2 |   954.1ms → 1.18s |     1.91s → 2.33s | `fetch module file: zlib@1.3.1.bcr.5`                                                |
| +281.4% | +443.93ms |        <0.1% | 157.8ms → 601.7ms |       1 | 157.8ms → 601.7ms | 157.8ms → 601.7ms | `download file: https://bcr.bazel.build/modules/curl/metadata.json`                  |
|  +21.9% | +418.35ms |         0.1% |     1.91s → 2.33s |       1 |     1.91s → 2.33s |     1.91s → 2.33s | `download file: https://bcr.bazel.build/modules/zlib/1.3.1.bcr.5/MODULE.bazel`       |
| +161.5% | +411.92ms |        <0.1% | 255.1ms → 667.0ms |       1 | 255.1ms → 667.0ms | 255.1ms → 667.0ms | `download file: https://bcr.bazel.build/modules/opentelemetry-cpp/metadata.json`     |
|     new | +377.56ms | 0.0% → <0.1% |     0ms → 377.6ms |   0 → 2 |     0ms → 188.8ms |     0ms → 277.0ms | `24x trashPath.deleteTree`                                                           |

#### Improvements

Thread spans with the largest decrease in time, including child spans. Categories account for at least 1.0% of self time on the base or the current side.

##### Compilation

| Change |       Delta |            % |                  Time | Count |                  Mean |                   Max | Span                                                                     |
| -----: | ----------: | -----------: | --------------------: | ----: | --------------------: | --------------------: | ------------------------------------------------------------------------ |
| -86.9% | -3m 51.599s | 11.3% → 1.5% |    4m 26.53s → 34.93s |     1 |    4m 26.53s → 34.93s |    4m 26.53s → 34.93s | `Compiling src/google/protobuf/text_format.cc`                           |
| -86.9% | -1m 56.595s |  5.7% → 0.7% |    2m 14.16s → 17.57s |     1 |    2m 14.16s → 17.57s |    2m 14.16s → 17.57s | `Compiling src/google/protobuf/json_enumvalue_options.pb.cc [for tool]`  |
| -79.2% | -1m 49.003s |  5.9% → 1.2% |    2m 17.68s → 28.68s |     1 |    2m 17.68s → 28.68s |    2m 17.68s → 28.68s | `Compiling upb_generator/minitable/generator.cc [for tool]`              |
| -75.9% | -1m 47.562s |  6.0% → 1.4% |    2m 21.78s → 34.22s |     1 |    2m 21.78s → 34.22s |    2m 21.78s → 34.22s | `Compiling src/google/protobuf/compiler/cpp/parse_function_generator.cc` |
| -90.2% | -1m 38.910s |  4.7% → 0.5% |    1m 49.69s → 10.78s |     1 |    1m 49.69s → 10.78s |    1m 49.69s → 10.78s | `Compiling src/google/protobuf/compiler/code_generator.cc`               |
| -86.2% | -1m 36.527s |  4.8% → 0.6% |    1m 52.01s → 15.49s |     1 |    1m 52.01s → 15.49s |    1m 52.01s → 15.49s | `Compiling src/google/protobuf/compiler/plugin.cc`                       |
| -74.7% | -1m 30.762s |  5.2% → 1.3% |     2m 1.48s → 30.72s |     1 |     2m 1.48s → 30.72s |     2m 1.48s → 30.72s | `Compiling upb_generator/minitable/main.cc [for tool]`                   |
| -80.3% | -1m 24.931s |  4.5% → 0.9% |    1m 45.72s → 20.79s |     1 |    1m 45.72s → 20.79s |    1m 45.72s → 20.79s | `Compiling src/google/protobuf/generated_message_reflection.cc`          |
| -68.5% | -1m 23.565s |  5.2% → 1.6% |     2m 1.96s → 38.39s |     1 |     2m 1.96s → 38.39s |     2m 1.96s → 38.39s | `Compiling src/google/protobuf/compiler/java/name_resolver.cc`           |
| -41.9% | -1m 19.402s |  8.1% → 4.6% |  3m 9.70s → 1m 50.29s |     1 |  3m 9.70s → 1m 50.29s |  3m 9.70s → 1m 50.29s | `Compiling src/google/protobuf/compiler/cpp/file.cc`                     |
| -76.2% | -1m 17.966s |  4.3% → 1.0% |    1m 42.26s → 24.29s |     1 |    1m 42.26s → 24.29s |    1m 42.26s → 24.29s | `Compiling src/google/protobuf/internal_feature_helper.cc [for tool]`    |
| -84.0% | -1m 17.849s |  3.9% → 0.6% |    1m 32.63s → 14.78s |     1 |    1m 32.63s → 14.78s |    1m 32.63s → 14.78s | `Compiling src/google/protobuf/compiler/csharp/csharp_message.cc`        |
| -77.4% | -1m 17.056s |  4.2% → 0.9% |    1m 39.49s → 22.44s |     1 |    1m 39.49s → 22.44s |    1m 39.49s → 22.44s | `Compiling src/google/protobuf/compiler/plugin.pb.cc`                    |
| -70.6% | -1m 16.657s |  4.6% → 1.3% |    1m 48.60s → 31.94s |     1 |    1m 48.60s → 31.94s |    1m 48.60s → 31.94s | `Compiling src/google/protobuf/generated_message_tctable_full.cc`        |
| -69.9% | -1m 15.651s |  4.6% → 1.4% |    1m 48.22s → 32.57s |     1 |    1m 48.22s → 32.57s |    1m 48.22s → 32.57s | `Compiling src/google/protobuf/extension_set_heavy.cc [for tool]`        |
| -73.6% |  -1m 7.799s |  3.9% → 1.0% |    1m 32.18s → 24.38s | 2 → 1 |       46.09s → 24.38s |    1m 32.18s → 24.38s | `Compiling src/google/protobuf/compiler/cpp/namespace_printer.cc`        |
| -57.1% |  -1m 6.290s |  4.9% → 2.1% |    1m 56.15s → 49.86s |     1 |    1m 56.15s → 49.86s |    1m 56.15s → 49.86s | `Compiling src/google/protobuf/generated_message_tctable_gen.cc`         |
| -72.1% |  -1m 6.202s |  3.9% → 1.1% |    1m 31.87s → 25.67s |     1 |    1m 31.87s → 25.67s |    1m 31.87s → 25.67s | `Compiling src/google/protobuf/compiler/importer.cc`                     |
| -45.6% |  -1m 2.017s |  5.8% → 3.1% | 2m 16.11s → 1m 14.09s |     1 | 2m 16.11s → 1m 14.09s | 2m 16.11s → 1m 14.09s | `Compiling src/google/protobuf/feature_resolver.cc [for tool]`           |
| -63.3% |    -59.691s |  4.0% → 1.4% |    1m 34.28s → 34.59s |     1 |    1m 34.28s → 34.59s |    1m 34.28s → 34.59s | `Compiling src/google/protobuf/compiler/rust/accessors/accessors.cc`     |

##### Other

|  Change |     Delta |            % |            Time |     Count |              Mean |               Max | Span                  |
| ------: | --------: | -----------: | --------------: | --------: | ----------------: | ----------------: | --------------------- |
|  -73.5% |   -6.955s |  0.4% → 0.1% |   9.46s → 2.50s |   98 → 79 |   96.5ms → 31.7ms | 319.6ms → 334.0ms | `2x various events`   |
|  -36.3% |   -4.066s |  0.5% → 0.3% |  11.19s → 7.12s |   35 → 20 | 319.6ms → 356.0ms | 752.7ms → 709.7ms | `15x various events`  |
|  -13.4% |   -3.330s |  1.1% → 0.9% | 24.82s → 21.49s | 216 → 243 |  114.9ms → 88.4ms | 901.5ms → 482.6ms | `16x various events`  |
|  -42.6% |   -2.277s |  0.2% → 0.1% |   5.34s → 3.06s |   19 → 14 | 281.1ms → 218.9ms | 627.9ms → 452.9ms | `9x various events`   |
| removed |   -1.875s |  0.1% → 0.0% |     1.87s → 0ms |     1 → 0 |       1.87s → 0ms |       1.87s → 0ms | `330x various events` |
|  -80.0% |   -1.833s | 0.1% → <0.1% | 2.29s → 459.2ms |     6 → 2 | 382.1ms → 229.6ms | 798.9ms → 325.4ms | `11x various events`  |
|  -25.5% |   -1.560s |  0.3% → 0.2% |   6.13s → 4.57s |   27 → 20 | 227.0ms → 228.4ms | 419.3ms → 470.3ms | `4x various events`   |
| removed |   -1.465s |  0.1% → 0.0% |     1.46s → 0ms |     1 → 0 |       1.46s → 0ms |       1.46s → 0ms | `191x various events` |
|  -59.9% |   -1.362s | 0.1% → <0.1% | 2.27s → 910.0ms |     6 → 4 | 378.7ms → 227.5ms | 792.6ms → 422.4ms | `10x various events`  |
|  -51.5% |   -1.067s | 0.1% → <0.1% |   2.07s → 1.00s |    10 → 7 | 207.0ms → 143.3ms | 456.6ms → 293.5ms | `8x various events`   |
| removed |   -1.036s | <0.1% → 0.0% |     1.04s → 0ms |     1 → 0 |       1.04s → 0ms |       1.04s → 0ms | `210x various events` |
|  -40.7% |   -1.020s |         0.1% |   2.51s → 1.49s |   14 → 11 | 179.0ms → 135.1ms | 556.6ms → 360.4ms | `5x various events`   |
|  -70.1% | -998.31ms | 0.1% → <0.1% | 1.42s → 425.4ms |     2 → 1 | 711.9ms → 425.4ms | 947.9ms → 425.4ms | `30x various events`  |
| removed | -995.06ms | <0.1% → 0.0% |   995.1ms → 0ms |     1 → 0 |     995.1ms → 0ms |     995.1ms → 0ms | `155x various events` |
|  -53.1% | -944.02ms | 0.1% → <0.1% | 1.78s → 835.2ms |    15 → 7 | 118.6ms → 119.3ms | 271.5ms → 340.4ms | `execute`             |
| removed | -869.75ms | <0.1% → 0.0% |   869.7ms → 0ms |     1 → 0 |     869.7ms → 0ms |     869.7ms → 0ms | `172x various events` |
| removed | -868.94ms | <0.1% → 0.0% |   868.9ms → 0ms |     1 → 0 |     868.9ms → 0ms |     868.9ms → 0ms | `212x various events` |
| removed | -793.46ms | <0.1% → 0.0% |   793.5ms → 0ms |     1 → 0 |     793.5ms → 0ms |     793.5ms → 0ms | `102x various events` |
| removed | -717.73ms | <0.1% → 0.0% |   717.7ms → 0ms |     1 → 0 |     717.7ms → 0ms |     717.7ms → 0ms | `114x various events` |
|  -25.4% | -671.19ms |         0.1% |   2.64s → 1.97s |     4 → 3 | 660.0ms → 656.3ms | 901.1ms → 869.2ms | `32x various events`  |

##### I/O

|  Change |    Delta |           % |               Time |     Count |              Mean |               Max | Span                                                                                |
| ------: | -------: | ----------: | -----------------: | --------: | ----------------: | ----------------: | ----------------------------------------------------------------------------------- |
|  -72.0% | -35.961s | 2.1% → 0.6% |    49.95s → 13.99s | 823 → 833 |   60.7ms → 16.8ms |     5.27s → 1.60s | `trashPath.deleteTree`                                                              |
|  -37.7% | -35.297s | 4.0% → 2.4% | 1m 33.71s → 58.41s | 287 → 288 | 326.5ms → 202.8ms |     3.27s → 2.30s | `sandbox.createFileSystem`                                                          |
|  -25.8% | -15.794s | 2.6% → 1.9% |  1m 1.28s → 45.48s | 255 → 268 | 240.3ms → 169.7ms |     2.63s → 2.25s | `sandbox.filterInputsAndDirsToCreate`                                               |
|  -33.1% | -13.537s | 1.7% → 1.1% |    40.85s → 27.31s |   26 → 25 |     1.57s → 1.09s |     8.84s → 6.63s | `download_and_extract`                                                              |
| removed |  -8.451s | 0.4% → 0.0% |        8.45s → 0ms |     3 → 0 |       2.82s → 0ms |       8.22s → 0ms | `@@com_google_protobuf_previous_release+`                                           |
|  -71.1% |  -5.784s | 0.3% → 0.1% |      8.13s → 2.35s | 180 → 203 |   45.2ms → 11.6ms | 985.3ms → 346.1ms | `sandbox.createInputs`                                                              |
|  -68.9% |  -4.778s | 0.3% → 0.1% |      6.94s → 2.16s |   18 → 13 | 385.3ms → 166.0ms |   1.99s → 694.9ms | `download`                                                                          |
|  -46.7% |  -4.314s | 0.4% → 0.2% |      9.23s → 4.92s |         2 |     4.62s → 2.46s |     9.23s → 4.92s | `@@rules_kotlin+`                                                                   |
|  -50.7% |  -4.054s | 0.3% → 0.2% |      7.99s → 3.94s |         3 |     2.66s → 1.31s |     7.63s → 3.89s | `fetching: repository @@rules_kotlin+`                                              |
|  -74.1% |  -3.985s | 0.2% → 0.1% |      5.38s → 1.39s | 174 → 200 |    30.9ms → 7.0ms |   1.17s → 354.2ms | `sandbox.createDirectories`                                                         |
| removed |  -3.909s | 0.2% → 0.0% |        3.91s → 0ms |     2 → 0 |       1.95s → 0ms |       3.91s → 0ms | `@@rules_buf++buf+rules_buf_toolchains`                                             |
| removed |  -3.898s | 0.2% → 0.0% |        3.90s → 0ms |     4 → 0 |     974.5ms → 0ms |       1.99s → 0ms | `fetching: repository @@rules_buf++buf+rules_buf_toolchains`                        |
| removed |  -3.852s | 0.2% → 0.0% |        3.85s → 0ms |     1 → 0 |       3.85s → 0ms |       3.85s → 0ms | `fetching: repository @@com_google_protobuf_previous_release+`                      |
| removed |  -3.699s | 0.2% → 0.0% |        3.70s → 0ms |     1 → 0 |       3.70s → 0ms |       3.70s → 0ms | `extracting: repository @@com_google_protobuf_previous_release+`                    |
|  -42.4% |  -2.866s | 0.3% → 0.2% |      6.76s → 3.90s |   94 → 83 |   72.0ms → 47.0ms | 357.9ms → 320.5ms | `2x trashPath.deleteTree`                                                           |
|  -60.3% |  -2.667s | 0.2% → 0.1% |      4.43s → 1.76s |   43 → 21 |  102.9ms → 83.7ms | 233.9ms → 259.7ms | `3x trashPath.deleteTree`                                                           |
| removed |  -2.127s | 0.1% → 0.0% |        2.13s → 0ms |     2 → 0 |       1.06s → 0ms |       2.13s → 0ms | `fetch module file: bazel_features@1.33.0`                                          |
| removed |  -2.120s | 0.1% → 0.0% |        2.12s → 0ms |     1 → 0 |       2.12s → 0ms |       2.12s → 0ms | `download file: https://bcr.bazel.build/modules/bazel_features/1.33.0/MODULE.bazel` |
| removed |  -2.062s | 0.1% → 0.0% |        2.06s → 0ms |     2 → 0 |       1.03s → 0ms |       2.06s → 0ms | `fetch module file: rules_buf@0.3.0`                                                |
| removed |  -2.062s | 0.1% → 0.0% |        2.06s → 0ms |     1 → 0 |       2.06s → 0ms |       2.06s → 0ms | `download file: https://bcr.bazel.build/modules/rules_buf/0.3.0/MODULE.bazel`       |

#### Attribute values

Attribute values with the largest change in contribution to each span's total time.

##### `Compiling src/google/protobuf/descriptor.cc [for tool]`

|  Change |       Delta |      % |                  Time | Count |                  Mean |                   Max | Attribute  | Value        |
| ------: | ----------: | -----: | --------------------: | ----: | --------------------: | --------------------: | ---------- | ------------ |
| +215.4% | +6m 16.749s | 100.0% | 2m 54.87s → 9m 11.62s |     1 | 2m 54.87s → 9m 11.62s | 2m 54.87s → 9m 11.62s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/cpp/helpers.cc`

|  Change |       Delta |      % |                 Time | Count |                 Mean |                  Max | Attribute  | Value        |
| ------: | ----------: | -----: | -------------------: | ----: | -------------------: | -------------------: | ---------- | ------------ |
| +237.1% | +2m 29.302s | 100.0% | 1m 2.97s → 3m 32.27s |     1 | 1m 2.97s → 3m 32.27s | 1m 2.97s → 3m 32.27s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/cpp/message.cc`

| Change |      Delta |      % |                Time | Count |                Mean |                 Max | Attribute  | Value        |
| -----: | ---------: | -----: | ------------------: | ----: | ------------------: | ------------------: | ---------- | ------------ |
| +99.2% | +2m 3.518s | 100.0% | 2m 4.51s → 4m 8.03s |     1 | 2m 4.51s → 4m 8.03s | 2m 4.51s → 4m 8.03s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/csharp/csharp_repeated_enum_field.cc`

|  Change |       Delta |      % |               Time | Count |               Mean |                Max | Attribute  | Value        |
| ------: | ----------: | -----: | -----------------: | ----: | -----------------: | -----------------: | ---------- | ------------ |
| +527.6% | +1m 58.422s | 100.0% | 22.45s → 2m 20.87s |     1 | 22.45s → 2m 20.87s | 22.45s → 2m 20.87s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/objectivec/message.cc`

|  Change |       Delta |      % |               Time | Count |               Mean |                Max | Attribute  | Value        |
| ------: | ----------: | -----: | -----------------: | ----: | -----------------: | -----------------: | ---------- | ------------ |
| +327.8% | +1m 42.955s | 100.0% | 31.41s → 2m 14.36s |     1 | 31.41s → 2m 14.36s | 31.41s → 2m 14.36s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/message.cc`

|  Change |       Delta |      % |                  Time | Count |                  Mean |                   Max | Attribute  | Value        |
| ------: | ----------: | -----: | --------------------: | ----: | --------------------: | --------------------: | ---------- | ------------ |
| +109.7% | +1m 39.707s | 100.0% | 1m 30.90s → 3m 10.61s |     1 | 1m 30.90s → 3m 10.61s | 1m 30.90s → 3m 10.61s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/java/full/message_field.cc`

|  Change |       Delta |      % |               Time | Count |               Mean |                Max | Attribute  | Value        |
| ------: | ----------: | -----: | -----------------: | ----: | -----------------: | -----------------: | ---------- | ------------ |
| +204.8% | +1m 36.733s | 100.0% | 47.23s → 2m 23.96s |     1 | 47.23s → 2m 23.96s | 47.23s → 2m 23.96s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/option_interpreter.cc [for tool]`

| Change |       Delta |             % |            Time | Count |            Mean |             Max | Attribute  | Value        |
| -----: | ----------: | ------------: | --------------: | ----: | --------------: | --------------: | ---------- | ------------ |
|    new | +1m 33.530s | 0.0% → 100.0% | 0ms → 1m 33.53s | 0 → 1 | 0ms → 1m 33.53s | 0ms → 1m 33.53s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/ruby/ruby_generator.cc`

|  Change |       Delta |      % |                 Time | Count |                 Mean |                  Max | Attribute  | Value        |
| ------: | ----------: | -----: | -------------------: | ----: | -------------------: | -------------------: | ---------- | ------------ |
| +145.8% | +1m 32.195s | 100.0% | 1m 3.25s → 2m 35.45s |     1 | 1m 3.25s → 2m 35.45s | 1m 3.25s → 2m 35.45s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/csharp/csharp_reflection_class.cc`

|  Change |       Delta |      % |               Time | Count |               Mean |                Max | Attribute  | Value        |
| ------: | ----------: | -----: | -----------------: | ----: | -----------------: | -----------------: | ---------- | ------------ |
| +463.7% | +1m 31.477s | 100.0% | 19.73s → 1m 51.21s |     1 | 19.73s → 1m 51.21s | 19.73s → 1m 51.21s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/java/full/message.cc`

|  Change |       Delta |      % |              Time | Count |              Mean |               Max | Attribute  | Value        |
| ------: | ----------: | -----: | ----------------: | ----: | ----------------: | ----------------: | ---------- | ------------ |
| +242.7% | +1m 28.217s | 100.0% | 36.35s → 2m 4.57s |     1 | 36.35s → 2m 4.57s | 36.35s → 2m 4.57s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/rust/oneof.cc`

|  Change |       Delta |      % |               Time | Count |               Mean |                Max | Attribute  | Value        |
| ------: | ----------: | -----: | -----------------: | ----: | -----------------: | -----------------: | ---------- | ------------ |
| +256.5% | +1m 25.361s | 100.0% | 33.28s → 1m 58.64s |     1 | 33.28s → 1m 58.64s | 33.28s → 1m 58.64s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/cpp/message_layout_helper.cc`

|  Change |       Delta |      % |                 Time | Count |                 Mean |                  Max | Attribute  | Value        |
| ------: | ----------: | -----: | -------------------: | ----: | -------------------: | -------------------: | ---------- | ------------ |
| +119.9% | +1m 19.162s | 100.0% | 1m 6.01s → 2m 25.18s |     1 | 1m 6.01s → 2m 25.18s | 1m 6.01s → 2m 25.18s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/csharp/csharp_wrapper_field.cc`

|  Change |       Delta |      % |               Time | Count |               Mean |                Max | Attribute  | Value        |
| ------: | ----------: | -----: | -----------------: | ----: | -----------------: | -----------------: | ---------- | ------------ |
| +300.7% | +1m 13.036s | 100.0% | 24.29s → 1m 37.32s |     1 | 24.29s → 1m 37.32s | 24.29s → 1m 37.32s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/objectivec/map_field.cc`

| Change |       Delta |      % |                  Time | Count |                  Mean |                   Max | Attribute  | Value        |
| -----: | ----------: | -----: | --------------------: | ----: | --------------------: | --------------------: | ---------- | ------------ |
| +93.6% | +1m 12.809s | 100.0% | 1m 17.77s → 2m 30.58s |     1 | 1m 17.77s → 2m 30.58s | 1m 17.77s → 2m 30.58s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/ruby/rbs_generator.cc`

|  Change |       Delta |      % |              Time | Count |              Mean |               Max | Attribute  | Value        |
| ------: | ----------: | -----: | ----------------: | ----: | ----------------: | ----------------: | ---------- | ------------ |
| +142.7% | +1m 11.648s | 100.0% | 50.22s → 2m 1.87s |     1 | 50.22s → 2m 1.87s | 50.22s → 2m 1.87s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/csharp/csharp_repeated_primitive_field.cc`

|  Change |      Delta |      % |               Time | Count |               Mean |                Max | Attribute  | Value        |
| ------: | ---------: | -----: | -----------------: | ----: | -----------------: | -----------------: | ---------- | ------------ |
| +482.3% | +1m 7.004s | 100.0% | 13.89s → 1m 20.90s |     1 | 13.89s → 1m 20.90s | 13.89s → 1m 20.90s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/text_format.cc`

| Change |       Delta |      % |               Time | Count |               Mean |                Max | Attribute  | Value        |
| -----: | ----------: | -----: | -----------------: | ----: | -----------------: | -----------------: | ---------- | ------------ |
| -86.9% | -3m 51.599s | 100.0% | 4m 26.53s → 34.93s |     1 | 4m 26.53s → 34.93s | 4m 26.53s → 34.93s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/json_enumvalue_options.pb.cc [for tool]`

| Change |       Delta |      % |               Time | Count |               Mean |                Max | Attribute  | Value        |
| -----: | ----------: | -----: | -----------------: | ----: | -----------------: | -----------------: | ---------- | ------------ |
| -86.9% | -1m 56.595s | 100.0% | 2m 14.16s → 17.57s |     1 | 2m 14.16s → 17.57s | 2m 14.16s → 17.57s | `mnemonic` | `CppCompile` |

##### `Compiling upb_generator/minitable/generator.cc [for tool]`

| Change |       Delta |      % |               Time | Count |               Mean |                Max | Attribute  | Value        |
| -----: | ----------: | -----: | -----------------: | ----: | -----------------: | -----------------: | ---------- | ------------ |
| -79.2% | -1m 49.003s | 100.0% | 2m 17.68s → 28.68s |     1 | 2m 17.68s → 28.68s | 2m 17.68s → 28.68s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/cpp/parse_function_generator.cc`

| Change |       Delta |      % |               Time | Count |               Mean |                Max | Attribute  | Value        |
| -----: | ----------: | -----: | -----------------: | ----: | -----------------: | -----------------: | ---------- | ------------ |
| -75.9% | -1m 47.562s | 100.0% | 2m 21.78s → 34.22s |     1 | 2m 21.78s → 34.22s | 2m 21.78s → 34.22s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/code_generator.cc`

| Change |       Delta |      % |               Time | Count |               Mean |                Max | Attribute  | Value        |
| -----: | ----------: | -----: | -----------------: | ----: | -----------------: | -----------------: | ---------- | ------------ |
| -90.2% | -1m 38.910s | 100.0% | 1m 49.69s → 10.78s |     1 | 1m 49.69s → 10.78s | 1m 49.69s → 10.78s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/plugin.cc`

| Change |       Delta |      % |               Time | Count |               Mean |                Max | Attribute  | Value        |
| -----: | ----------: | -----: | -----------------: | ----: | -----------------: | -----------------: | ---------- | ------------ |
| -86.2% | -1m 36.527s | 100.0% | 1m 52.01s → 15.49s |     1 | 1m 52.01s → 15.49s | 1m 52.01s → 15.49s | `mnemonic` | `CppCompile` |

##### `Compiling upb_generator/minitable/main.cc [for tool]`

| Change |       Delta |      % |              Time | Count |              Mean |               Max | Attribute  | Value        |
| -----: | ----------: | -----: | ----------------: | ----: | ----------------: | ----------------: | ---------- | ------------ |
| -74.7% | -1m 30.762s | 100.0% | 2m 1.48s → 30.72s |     1 | 2m 1.48s → 30.72s | 2m 1.48s → 30.72s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/generated_message_reflection.cc`

| Change |       Delta |      % |               Time | Count |               Mean |                Max | Attribute  | Value        |
| -----: | ----------: | -----: | -----------------: | ----: | -----------------: | -----------------: | ---------- | ------------ |
| -80.3% | -1m 24.931s | 100.0% | 1m 45.72s → 20.79s |     1 | 1m 45.72s → 20.79s | 1m 45.72s → 20.79s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/java/name_resolver.cc`

| Change |       Delta |      % |              Time | Count |              Mean |               Max | Attribute  | Value        |
| -----: | ----------: | -----: | ----------------: | ----: | ----------------: | ----------------: | ---------- | ------------ |
| -68.5% | -1m 23.565s | 100.0% | 2m 1.96s → 38.39s |     1 | 2m 1.96s → 38.39s | 2m 1.96s → 38.39s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/cpp/file.cc`

| Change |       Delta |      % |                 Time | Count |                 Mean |                  Max | Attribute  | Value        |
| -----: | ----------: | -----: | -------------------: | ----: | -------------------: | -------------------: | ---------- | ------------ |
| -41.9% | -1m 19.402s | 100.0% | 3m 9.70s → 1m 50.29s |     1 | 3m 9.70s → 1m 50.29s | 3m 9.70s → 1m 50.29s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/internal_feature_helper.cc [for tool]`

| Change |       Delta |      % |               Time | Count |               Mean |                Max | Attribute  | Value        |
| -----: | ----------: | -----: | -----------------: | ----: | -----------------: | -----------------: | ---------- | ------------ |
| -76.2% | -1m 17.966s | 100.0% | 1m 42.26s → 24.29s |     1 | 1m 42.26s → 24.29s | 1m 42.26s → 24.29s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/csharp/csharp_message.cc`

| Change |       Delta |      % |               Time | Count |               Mean |                Max | Attribute  | Value        |
| -----: | ----------: | -----: | -----------------: | ----: | -----------------: | -----------------: | ---------- | ------------ |
| -84.0% | -1m 17.849s | 100.0% | 1m 32.63s → 14.78s |     1 | 1m 32.63s → 14.78s | 1m 32.63s → 14.78s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/plugin.pb.cc`

| Change |       Delta |      % |               Time | Count |               Mean |                Max | Attribute  | Value        |
| -----: | ----------: | -----: | -----------------: | ----: | -----------------: | -----------------: | ---------- | ------------ |
| -77.4% | -1m 17.056s | 100.0% | 1m 39.49s → 22.44s |     1 | 1m 39.49s → 22.44s | 1m 39.49s → 22.44s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/generated_message_tctable_full.cc`

| Change |       Delta |      % |               Time | Count |               Mean |                Max | Attribute  | Value        |
| -----: | ----------: | -----: | -----------------: | ----: | -----------------: | -----------------: | ---------- | ------------ |
| -70.6% | -1m 16.657s | 100.0% | 1m 48.60s → 31.94s |     1 | 1m 48.60s → 31.94s | 1m 48.60s → 31.94s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/extension_set_heavy.cc [for tool]`

| Change |       Delta |      % |               Time | Count |               Mean |                Max | Attribute  | Value        |
| -----: | ----------: | -----: | -----------------: | ----: | -----------------: | -----------------: | ---------- | ------------ |
| -69.9% | -1m 15.651s | 100.0% | 1m 48.22s → 32.57s |     1 | 1m 48.22s → 32.57s | 1m 48.22s → 32.57s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/cpp/namespace_printer.cc`

| Change |      Delta |      % |               Time | Count |               Mean |                Max | Attribute  | Value        |
| -----: | ---------: | -----: | -----------------: | ----: | -----------------: | -----------------: | ---------- | ------------ |
| -73.6% | -1m 7.799s | 100.0% | 1m 32.18s → 24.38s |     1 | 1m 32.18s → 24.38s | 1m 32.18s → 24.38s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/generated_message_tctable_gen.cc`

| Change |      Delta |      % |               Time | Count |               Mean |                Max | Attribute  | Value        |
| -----: | ---------: | -----: | -----------------: | ----: | -----------------: | -----------------: | ---------- | ------------ |
| -57.1% | -1m 6.290s | 100.0% | 1m 56.15s → 49.86s |     1 | 1m 56.15s → 49.86s | 1m 56.15s → 49.86s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/importer.cc`

| Change |      Delta |      % |               Time | Count |               Mean |                Max | Attribute  | Value        |
| -----: | ---------: | -----: | -----------------: | ----: | -----------------: | -----------------: | ---------- | ------------ |
| -72.1% | -1m 6.202s | 100.0% | 1m 31.87s → 25.67s |     1 | 1m 31.87s → 25.67s | 1m 31.87s → 25.67s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/feature_resolver.cc [for tool]`

| Change |      Delta |      % |                  Time | Count |                  Mean |                   Max | Attribute  | Value        |
| -----: | ---------: | -----: | --------------------: | ----: | --------------------: | --------------------: | ---------- | ------------ |
| -45.6% | -1m 2.017s | 100.0% | 2m 16.11s → 1m 14.09s |     1 | 2m 16.11s → 1m 14.09s | 2m 16.11s → 1m 14.09s | `mnemonic` | `CppCompile` |

##### `Compiling src/google/protobuf/compiler/rust/accessors/accessors.cc`

| Change |    Delta |      % |               Time | Count |               Mean |                Max | Attribute  | Value        |
| -----: | -------: | -----: | -----------------: | ----: | -----------------: | -----------------: | ---------- | ------------ |
| -63.3% | -59.691s | 100.0% | 1m 34.28s → 34.59s |     1 | 1m 34.28s → 34.59s | 1m 34.28s → 34.59s | `mnemonic` | `CppCompile` |

#### Threads

Threads with the largest change in contribution to each span's total time.

##### `Compiling src/google/protobuf/descriptor.cc [for tool]`

|  Change |       Delta |             % |            Time | Count |            Mean |             Max | Thread                           |
| ------: | ----------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------------------------- |
|     new | +9m 11.617s | 0.0% → 100.0% | 0ms → 9m 11.62s | 0 → 1 | 0ms → 9m 11.62s | 0ms → 9m 11.62s | `skyframe-evaluator-execution-3` |
| removed | -2m 54.868s | 100.0% → 0.0% | 2m 54.87s → 0ms | 1 → 0 | 2m 54.87s → 0ms | 2m 54.87s → 0ms | `skyframe-evaluator-execution-0` |

##### `subprocess.run`

| Change |       Delta |             % |                    Time |     Count |            Mean |                   Max | Thread                           |
| -----: | ----------: | ------------: | ----------------------: | --------: | --------------: | --------------------: | -------------------------------- |
|  +4.4% | +1m 36.493s | 19.7% → 20.0% | 36m 17.55s → 37m 54.05s | 155 → 147 | 14.05s → 15.47s |  2m 54.79s → 3m 9.91s | `skyframe-evaluator-execution-0` |
|  +3.9% | +1m 26.135s | 19.8% → 20.1% | 36m 29.98s → 37m 56.12s | 127 → 180 | 17.24s → 12.65s | 2m 14.33s → 2m 34.02s | `skyframe-evaluator-execution-4` |
|  +2.0% |    +43.853s | 20.1% → 20.0% |  37m 1.01s → 37m 44.86s | 137 → 155 | 16.21s → 14.61s |  2m 28.40s → 4m 6.86s | `skyframe-evaluator-execution-1` |
|  +1.9% |    +43.248s | 20.3% → 20.1% |  37m 17.21s → 38m 0.46s | 144 → 127 | 15.54s → 17.96s | 2m 12.57s → 3m 31.62s | `skyframe-evaluator-execution-2` |
|  +1.5% |    +34.001s | 20.1% → 19.9% |  37m 1.51s → 37m 35.51s | 144 → 146 | 15.43s → 15.45s | 4m 25.06s → 9m 11.01s | `skyframe-evaluator-execution-3` |

##### `Resources acquired`

| Change |       Delta |             % |                    Time |     Count |            Mean |                   Max | Thread                           |
| -----: | ----------: | ------------: | ----------------------: | --------: | --------------: | --------------------: | -------------------------------- |
|  +3.9% | +1m 26.633s | 19.7% → 20.0% | 36m 46.29s → 38m 12.93s | 157 → 148 | 14.05s → 15.49s | 2m 54.84s → 3m 10.44s | `skyframe-evaluator-execution-0` |
|  +3.7% | +1m 22.766s | 19.8% → 20.1% | 36m 57.72s → 38m 20.49s | 130 → 181 | 17.06s → 12.71s | 2m 17.62s → 2m 35.10s | `skyframe-evaluator-execution-4` |
|  +1.7% |    +38.210s | 20.1% → 19.9% |  37m 25.42s → 38m 3.63s | 137 → 156 | 16.39s → 14.64s |  2m 30.40s → 4m 7.76s | `skyframe-evaluator-execution-1` |
|  +1.4% |    +31.763s | 20.3% → 20.1% | 37m 48.28s → 38m 20.04s | 149 → 128 | 15.22s → 17.97s | 2m 13.72s → 3m 32.23s | `skyframe-evaluator-execution-2` |
|  +1.1% |    +25.438s | 20.1% → 19.8% | 37m 26.96s → 37m 52.40s | 148 → 147 | 15.18s → 15.46s | 4m 26.09s → 9m 11.47s | `skyframe-evaluator-execution-3` |

##### `Action.execute`

| Change |       Delta |             % |                    Time |     Count |            Mean |                   Max | Thread                           |
| -----: | ----------: | ------------: | ----------------------: | --------: | --------------: | --------------------: | -------------------------------- |
|  +3.7% | +1m 23.186s | 19.8% → 20.1% |  37m 3.78s → 38m 26.97s | 205 → 196 | 10.85s → 11.77s | 2m 17.66s → 2m 35.37s | `skyframe-evaluator-execution-4` |
|  +3.7% | +1m 22.089s | 19.8% → 20.0% | 36m 55.89s → 38m 17.98s | 227 → 252 |   9.76s → 9.12s | 2m 54.85s → 3m 10.56s | `skyframe-evaluator-execution-0` |
|  +1.8% |    +39.842s | 20.1% → 20.0% | 37m 31.47s → 38m 11.31s | 246 → 232 |   9.15s → 9.88s |  2m 30.54s → 4m 7.87s | `skyframe-evaluator-execution-1` |
|  +1.4% |    +31.345s | 20.3% → 20.1% | 37m 54.56s → 38m 25.90s | 177 → 131 | 12.85s → 17.60s | 2m 14.07s → 3m 32.25s | `skyframe-evaluator-execution-2` |
|  +1.1% |    +24.001s | 20.1% → 19.8% | 37m 32.62s → 37m 56.63s | 272 → 295 |   8.28s → 7.72s | 4m 26.23s → 9m 11.61s | `skyframe-evaluator-execution-3` |

##### `Compiling src/google/protobuf/compiler/cpp/helpers.cc`

|  Change |       Delta |             % |            Time | Count |            Mean |             Max | Thread                           |
| ------: | ----------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------------------------- |
|     new | +3m 32.271s | 0.0% → 100.0% | 0ms → 3m 32.27s | 0 → 1 | 0ms → 3m 32.27s | 0ms → 3m 32.27s | `skyframe-evaluator-execution-2` |
| removed |  -1m 2.970s | 100.0% → 0.0% |  1m 2.97s → 0ms | 1 → 0 |  1m 2.97s → 0ms |  1m 2.97s → 0ms | `skyframe-evaluator-execution-3` |

##### `Compiling src/google/protobuf/compiler/cpp/message.cc`

|  Change |      Delta |             % |           Time | Count |           Mean |            Max | Thread                           |
| ------: | ---------: | ------------: | -------------: | ----: | -------------: | -------------: | -------------------------------- |
|     new | +4m 8.025s | 0.0% → 100.0% | 0ms → 4m 8.03s | 0 → 1 | 0ms → 4m 8.03s | 0ms → 4m 8.03s | `skyframe-evaluator-execution-1` |
| removed | -2m 4.508s | 100.0% → 0.0% | 2m 4.51s → 0ms | 1 → 0 | 2m 4.51s → 0ms | 2m 4.51s → 0ms | `skyframe-evaluator-execution-3` |

##### `Compiling src/google/protobuf/compiler/csharp/csharp_repeated_enum_field.cc`

|  Change |       Delta |             % |            Time | Count |            Mean |             Max | Thread                           |
| ------: | ----------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------------------------- |
|     new | +2m 20.868s | 0.0% → 100.0% | 0ms → 2m 20.87s | 0 → 1 | 0ms → 2m 20.87s | 0ms → 2m 20.87s | `skyframe-evaluator-execution-1` |
| removed |    -22.446s | 100.0% → 0.0% |    22.45s → 0ms | 1 → 0 |    22.45s → 0ms |    22.45s → 0ms | `skyframe-evaluator-execution-0` |

##### `Compiling src/google/protobuf/compiler/objectivec/message.cc`

|  Change |       Delta |             % |            Time | Count |            Mean |             Max | Thread                           |
| ------: | ----------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------------------------- |
|     new | +2m 14.362s | 0.0% → 100.0% | 0ms → 2m 14.36s | 0 → 1 | 0ms → 2m 14.36s | 0ms → 2m 14.36s | `skyframe-evaluator-execution-4` |
| removed |    -31.407s | 100.0% → 0.0% |    31.41s → 0ms | 1 → 0 |    31.41s → 0ms |    31.41s → 0ms | `skyframe-evaluator-execution-0` |

##### `Compiling src/google/protobuf/message.cc`

|  Change |       Delta |             % |            Time | Count |            Mean |             Max | Thread                           |
| ------: | ----------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------------------------- |
|     new | +3m 10.611s | 0.0% → 100.0% | 0ms → 3m 10.61s | 0 → 1 | 0ms → 3m 10.61s | 0ms → 3m 10.61s | `skyframe-evaluator-execution-0` |
| removed | -1m 30.905s | 100.0% → 0.0% | 1m 30.90s → 0ms | 1 → 0 | 1m 30.90s → 0ms | 1m 30.90s → 0ms | `skyframe-evaluator-execution-1` |

##### `Compiling src/google/protobuf/compiler/java/full/message_field.cc`

|  Change |       Delta |             % |            Time | Count |            Mean |             Max | Thread                           |
| ------: | ----------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------------------------- |
|     new | +2m 23.962s | 0.0% → 100.0% | 0ms → 2m 23.96s | 0 → 1 | 0ms → 2m 23.96s | 0ms → 2m 23.96s | `skyframe-evaluator-execution-0` |
| removed |    -47.229s | 100.0% → 0.0% |    47.23s → 0ms | 1 → 0 |    47.23s → 0ms |    47.23s → 0ms | `skyframe-evaluator-execution-4` |

##### `Compiling src/google/protobuf/option_interpreter.cc [for tool]`

| Change |       Delta |             % |            Time | Count |            Mean |             Max | Thread                           |
| -----: | ----------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------------------------- |
|    new | +1m 33.530s | 0.0% → 100.0% | 0ms → 1m 33.53s | 0 → 1 | 0ms → 1m 33.53s | 0ms → 1m 33.53s | `skyframe-evaluator-execution-3` |

##### `Compiling src/google/protobuf/compiler/ruby/ruby_generator.cc`

|  Change |       Delta |             % |            Time | Count |            Mean |             Max | Thread                           |
| ------: | ----------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------------------------- |
|     new | +2m 35.447s | 0.0% → 100.0% | 0ms → 2m 35.45s | 0 → 1 | 0ms → 2m 35.45s | 0ms → 2m 35.45s | `skyframe-evaluator-execution-4` |
| removed |  -1m 3.252s | 100.0% → 0.0% |  1m 3.25s → 0ms | 1 → 0 |  1m 3.25s → 0ms |  1m 3.25s → 0ms | `skyframe-evaluator-execution-2` |

##### `Compiling src/google/protobuf/compiler/csharp/csharp_reflection_class.cc`

|  Change |       Delta |             % |            Time | Count |            Mean |             Max | Thread                           |
| ------: | ----------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------------------------- |
|     new | +1m 51.206s | 0.0% → 100.0% | 0ms → 1m 51.21s | 0 → 1 | 0ms → 1m 51.21s | 0ms → 1m 51.21s | `skyframe-evaluator-execution-1` |
| removed |    -19.729s | 100.0% → 0.0% |    19.73s → 0ms | 1 → 0 |    19.73s → 0ms |    19.73s → 0ms | `skyframe-evaluator-execution-0` |

##### `Compiling src/google/protobuf/compiler/java/full/message.cc`

|  Change |       Delta |      % |              Time | Count |              Mean |               Max | Thread                           |
| ------: | ----------: | -----: | ----------------: | ----: | ----------------: | ----------------: | -------------------------------- |
| +242.7% | +1m 28.217s | 100.0% | 36.35s → 2m 4.57s |     1 | 36.35s → 2m 4.57s | 36.35s → 2m 4.57s | `skyframe-evaluator-execution-0` |

##### `Compiling src/google/protobuf/compiler/rust/oneof.cc`

|  Change |       Delta |      % |               Time | Count |               Mean |                Max | Thread                           |
| ------: | ----------: | -----: | -----------------: | ----: | -----------------: | -----------------: | -------------------------------- |
| +256.5% | +1m 25.361s | 100.0% | 33.28s → 1m 58.64s |     1 | 33.28s → 1m 58.64s | 33.28s → 1m 58.64s | `skyframe-evaluator-execution-2` |

##### `Compiling src/google/protobuf/compiler/cpp/message_layout_helper.cc`

|  Change |       Delta |             % |            Time | Count |            Mean |             Max | Thread                           |
| ------: | ----------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------------------------- |
|     new | +2m 25.175s | 0.0% → 100.0% | 0ms → 2m 25.18s | 0 → 1 | 0ms → 2m 25.18s | 0ms → 2m 25.18s | `skyframe-evaluator-execution-1` |
| removed |  -1m 6.013s | 100.0% → 0.0% |  1m 6.01s → 0ms | 1 → 0 |  1m 6.01s → 0ms |  1m 6.01s → 0ms | `skyframe-evaluator-execution-3` |

##### `Compiling src/google/protobuf/compiler/csharp/csharp_wrapper_field.cc`

|  Change |       Delta |      % |               Time | Count |               Mean |                Max | Thread                           |
| ------: | ----------: | -----: | -----------------: | ----: | -----------------: | -----------------: | -------------------------------- |
| +300.7% | +1m 13.036s | 100.0% | 24.29s → 1m 37.32s |     1 | 24.29s → 1m 37.32s | 24.29s → 1m 37.32s | `skyframe-evaluator-execution-0` |

##### `Compiling src/google/protobuf/compiler/objectivec/map_field.cc`

|  Change |       Delta |             % |            Time | Count |            Mean |             Max | Thread                           |
| ------: | ----------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------------------------- |
|     new | +2m 30.579s | 0.0% → 100.0% | 0ms → 2m 30.58s | 0 → 1 | 0ms → 2m 30.58s | 0ms → 2m 30.58s | `skyframe-evaluator-execution-4` |
| removed | -1m 17.770s | 100.0% → 0.0% | 1m 17.77s → 0ms | 1 → 0 | 1m 17.77s → 0ms | 1m 17.77s → 0ms | `skyframe-evaluator-execution-0` |

##### `Compiling src/google/protobuf/compiler/ruby/rbs_generator.cc`

|  Change |      Delta |             % |           Time | Count |           Mean |            Max | Thread                           |
| ------: | ---------: | ------------: | -------------: | ----: | -------------: | -------------: | -------------------------------- |
|     new | +2m 1.867s | 0.0% → 100.0% | 0ms → 2m 1.87s | 0 → 1 | 0ms → 2m 1.87s | 0ms → 2m 1.87s | `skyframe-evaluator-execution-4` |
| removed |   -50.220s | 100.0% → 0.0% |   50.22s → 0ms | 1 → 0 |   50.22s → 0ms |   50.22s → 0ms | `skyframe-evaluator-execution-2` |

##### `Compiling src/google/protobuf/compiler/csharp/csharp_repeated_primitive_field.cc`

|  Change |       Delta |             % |            Time | Count |            Mean |             Max | Thread                           |
| ------: | ----------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------------------------- |
|     new | +1m 20.897s | 0.0% → 100.0% | 0ms → 1m 20.90s | 0 → 1 | 0ms → 1m 20.90s | 0ms → 1m 20.90s | `skyframe-evaluator-execution-1` |
| removed |    -13.893s | 100.0% → 0.0% |    13.89s → 0ms | 1 → 0 |    13.89s → 0ms |    13.89s → 0ms | `skyframe-evaluator-execution-0` |

##### `ParallelEvaluator.eval`

| Change |    Delta |      % |                    Time |   Count |                 Mean |                     Max | Thread        |
| -----: | -------: | -----: | ----------------------: | ------: | -------------------: | ----------------------: | ------------- |
|  +1.9% | +43.882s | 100.0% | 38m 58.10s → 39m 41.98s | 19 → 21 | 2m 3.06s → 1m 53.43s | 38m 35.74s → 39m 18.80s | `Main Thread` |

##### `Parallel Evaluator evaluation`

| Change |    Delta |      % |                    Time |   Count |                 Mean |                     Max | Thread        |
| -----: | -------: | -----: | ----------------------: | ------: | -------------------: | ----------------------: | ------------- |
|  +1.9% | +43.871s | 100.0% | 38m 58.06s → 39m 41.93s | 12 → 13 | 3m 14.84s → 3m 3.23s | 38m 35.74s → 39m 18.80s | `Main Thread` |

##### `13x various events`

|  Change |     Delta |             % |              Time | Count |              Mean |               Max | Thread                           |
| ------: | --------: | ------------: | ----------------: | ----: | ----------------: | ----------------: | -------------------------------- |
| +257.9% |   +1.640s | 25.1% → 36.6% |   635.9ms → 2.28s | 2 → 6 | 318.0ms → 379.3ms | 407.3ms → 558.0ms | `skyframe-evaluator-execution-2` |
| +600.6% |   +1.027s |  6.8% → 19.2% |   171.0ms → 1.20s | 1 → 3 | 171.0ms → 399.4ms | 171.0ms → 594.8ms | `skyframe-evaluator-execution-0` |
| +110.3% | +470.45ms | 16.9% → 14.4% | 426.6ms → 897.0ms | 1 → 4 | 426.6ms → 224.3ms | 426.6ms → 331.7ms | `skyframe-evaluator-execution-3` |
|  +41.7% | +294.56ms | 27.9% → 16.1% |   706.1ms → 1.00s | 2 → 5 | 353.0ms → 200.1ms | 538.8ms → 524.0ms | `skyframe-evaluator-execution-1` |
|  +44.9% | +264.66ms | 23.3% → 13.7% | 589.9ms → 854.5ms | 2 → 3 | 294.9ms → 284.8ms | 312.7ms → 326.2ms | `skyframe-evaluator-execution-4` |

##### `35x various events`

| Change |     Delta |             % |          Time |   Count |              Mean |               Max | Thread                           |
| -----: | --------: | ------------: | ------------: | ------: | ----------------: | ----------------: | -------------------------------- |
| -49.4% |   -2.367s | 31.3% → 13.7% | 4.79s → 2.42s | 29 → 24 | 165.2ms → 101.0ms | 733.9ms → 286.9ms | `skyframe-evaluator-execution-2` |
| +72.1% |   +2.055s | 18.7% → 27.8% | 2.85s → 4.91s | 28 → 25 | 101.9ms → 196.3ms | 278.1ms → 564.2ms | `skyframe-evaluator-execution-0` |
| +58.3% |   +1.117s | 12.5% → 17.2% | 1.92s → 3.03s | 20 → 25 |  95.8ms → 121.3ms | 328.3ms → 415.9ms | `skyframe-evaluator-execution-4` |
| +30.5% | +920.57ms | 19.8% → 22.3% | 3.02s → 3.94s | 20 → 34 | 151.2ms → 116.0ms | 390.8ms → 320.6ms | `skyframe-evaluator-execution-3` |
| +24.4% | +660.60ms | 17.7% → 19.0% | 2.70s → 3.36s | 26 → 21 | 104.0ms → 160.2ms |   253.5ms → 1.23s | `skyframe-evaluator-execution-1` |

##### `12x various events`

|  Change |     Delta |             % |            Time |  Count |              Mean |               Max | Thread                           |
| ------: | --------: | ------------: | --------------: | -----: | ----------------: | ----------------: | -------------------------------- |
| +201.4% |   +3.042s | 16.0% → 38.7% |   1.51s → 4.55s | 8 → 15 | 188.8ms → 303.5ms | 455.1ms → 595.1ms | `skyframe-evaluator-execution-4` |
| +435.4% |   +1.916s |  4.7% → 20.0% | 440.0ms → 2.36s | 4 → 10 | 110.0ms → 235.6ms | 160.5ms → 447.0ms | `skyframe-evaluator-execution-0` |
|  -49.8% |   -1.585s | 33.8% → 13.6% |   3.18s → 1.60s | 12 → 7 | 265.4ms → 228.6ms | 667.6ms → 361.6ms | `skyframe-evaluator-execution-3` |
|  -51.8% |   -1.146s |  23.5% → 9.1% |   2.21s → 1.07s |  8 → 5 | 276.7ms → 213.5ms | 686.4ms → 312.0ms | `skyframe-evaluator-execution-1` |
|   +6.6% | +135.55ms | 21.9% → 18.7% |   2.07s → 2.20s | 11 → 9 | 187.8ms → 244.6ms | 405.7ms → 419.8ms | `skyframe-evaluator-execution-2` |

##### `34x various events`

|  Change |     Delta |             % |            Time | Count |              Mean |               Max | Thread                           |
| ------: | --------: | ------------: | --------------: | ----: | ----------------: | ----------------: | -------------------------------- |
|     new |   +1.372s |  0.0% → 44.7% |     0ms → 1.37s | 0 → 2 |     0ms → 685.9ms |     0ms → 821.6ms | `skyframe-evaluator-execution-0` |
| removed |   -1.112s |  54.2% → 0.0% |     1.11s → 0ms | 2 → 0 |     556.2ms → 0ms |     753.8ms → 0ms | `skyframe-evaluator-execution-2` |
|  +41.0% | +385.52ms | 45.8% → 43.2% | 941.0ms → 1.33s | 2 → 3 | 470.5ms → 442.2ms | 486.4ms → 615.3ms | `skyframe-evaluator-execution-4` |
|     new | +369.09ms |  0.0% → 12.0% |   0ms → 369.1ms | 0 → 1 |     0ms → 369.1ms |     0ms → 369.1ms | `skyframe-evaluator-execution-1` |

##### `75x various events`

| Change |     Delta |            % |          Time | Count |          Mean |           Max | Thread                           |
| -----: | --------: | -----------: | ------------: | ----: | ------------: | ------------: | -------------------------------- |
|    new | +496.05ms | 0.0% → 57.9% | 0ms → 496.0ms | 0 → 1 | 0ms → 496.0ms | 0ms → 496.0ms | `skyframe-evaluator-execution-4` |
|    new | +360.74ms | 0.0% → 42.1% | 0ms → 360.7ms | 0 → 1 | 0ms → 360.7ms | 0ms → 360.7ms | `skyframe-evaluator-execution-1` |

##### `74x various events`

|  Change |     Delta |             % |              Time | Count |              Mean |               Max | Thread                           |
| ------: | --------: | ------------: | ----------------: | ----: | ----------------: | ----------------: | -------------------------------- |
| +204.6% | +656.90ms | 51.7% → 70.3% | 321.0ms → 977.9ms | 1 → 3 | 321.0ms → 326.0ms | 321.0ms → 408.5ms | `skyframe-evaluator-execution-1` |
|     new | +412.52ms |  0.0% → 29.7% |     0ms → 412.5ms | 0 → 2 |     0ms → 206.3ms |     0ms → 246.3ms | `skyframe-evaluator-execution-3` |
| removed | -299.41ms |  48.3% → 0.0% |     299.4ms → 0ms | 1 → 0 |     299.4ms → 0ms |     299.4ms → 0ms | `skyframe-evaluator-execution-2` |

##### `116x various events`

| Change |     Delta |             % |          Time | Count |          Mean |           Max | Thread                           |
| -----: | --------: | ------------: | ------------: | ----: | ------------: | ------------: | -------------------------------- |
|    new | +718.13ms | 0.0% → 100.0% | 0ms → 718.1ms | 0 → 1 | 0ms → 718.1ms | 0ms → 718.1ms | `skyframe-evaluator-execution-4` |

##### `28x various events`

|  Change |     Delta |             % |              Time | Count |              Mean |               Max | Thread                           |
| ------: | --------: | ------------: | ----------------: | ----: | ----------------: | ----------------: | -------------------------------- |
|     new |   +1.035s |  0.0% → 63.2% |       0ms → 1.04s | 0 → 3 |     0ms → 345.1ms |     0ms → 538.2ms | `skyframe-evaluator-execution-4` |
| removed | -861.05ms |  84.6% → 0.0% |     861.0ms → 0ms | 2 → 0 |     430.5ms → 0ms |     547.8ms → 0ms | `skyframe-evaluator-execution-2` |
|     new | +274.01ms |  0.0% → 16.7% |     0ms → 274.0ms | 0 → 1 |     0ms → 274.0ms |     0ms → 274.0ms | `skyframe-evaluator-execution-0` |
| +109.9% | +171.81ms | 15.4% → 20.0% | 156.3ms → 328.1ms |     1 | 156.3ms → 328.1ms | 156.3ms → 328.1ms | `skyframe-evaluator-execution-3` |

##### `113x various events`

| Change |     Delta |             % |          Time | Count |          Mean |           Max | Thread                           |
| -----: | --------: | ------------: | ------------: | ----: | ------------: | ------------: | -------------------------------- |
|    new | +575.05ms | 0.0% → 100.0% | 0ms → 575.0ms | 0 → 1 | 0ms → 575.0ms | 0ms → 575.0ms | `skyframe-evaluator-execution-1` |

##### `24x various events`

| Change |     Delta |            % |          Time | Count |          Mean |           Max | Thread                           |
| -----: | --------: | -----------: | ------------: | ----: | ------------: | ------------: | -------------------------------- |
|    new | +446.76ms | 0.0% → 80.6% | 0ms → 446.8ms | 0 → 1 | 0ms → 446.8ms | 0ms → 446.8ms | `skyframe-evaluator-execution-4` |
|    new | +107.29ms | 0.0% → 19.4% | 0ms → 107.3ms | 0 → 1 | 0ms → 107.3ms | 0ms → 107.3ms | `skyframe-evaluator-execution-0` |

##### `27x various events`

|  Change |     Delta |      % |              Time | Count |              Mean |               Max | Thread                           |
| ------: | --------: | -----: | ----------------: | ----: | ----------------: | ----------------: | -------------------------------- |
| +492.9% | +500.35ms | 100.0% | 101.5ms → 601.9ms |     1 | 101.5ms → 601.9ms | 101.5ms → 601.9ms | `skyframe-evaluator-execution-2` |

##### `26x various events`

| Change |     Delta |              % |              Time | Count |              Mean |               Max | Thread                           |
| -----: | --------: | -------------: | ----------------: | ----: | ----------------: | ----------------: | -------------------------------- |
|    new | +234.24ms |   0.0% → 31.2% |     0ms → 234.2ms | 0 → 1 |     0ms → 234.2ms |     0ms → 234.2ms | `skyframe-evaluator-execution-2` |
|    new | +216.14ms |   0.0% → 28.7% |     0ms → 216.1ms | 0 → 1 |     0ms → 216.1ms |     0ms → 216.1ms | `skyframe-evaluator-execution-1` |
|    new | +180.44ms |   0.0% → 24.0% |     0ms → 180.4ms | 0 → 1 |     0ms → 180.4ms |     0ms → 180.4ms | `skyframe-evaluator-execution-0` |
| -58.7% | -171.92ms | 100.0% → 16.1% | 293.0ms → 121.1ms |     1 | 293.0ms → 121.1ms | 293.0ms → 121.1ms | `skyframe-evaluator-execution-3` |

##### `47x various events`

| Change |     Delta |             % |          Time | Count |          Mean |           Max | Thread                           |
| -----: | --------: | ------------: | ------------: | ----: | ------------: | ------------: | -------------------------------- |
|    new | +444.42ms | 0.0% → 100.0% | 0ms → 444.4ms | 0 → 1 | 0ms → 444.4ms | 0ms → 444.4ms | `skyframe-evaluator-execution-1` |

##### `71x various events`

| Change |     Delta |             % |          Time | Count |          Mean |           Max | Thread                           |
| -----: | --------: | ------------: | ------------: | ----: | ------------: | ------------: | -------------------------------- |
|    new | +368.47ms | 0.0% → 100.0% | 0ms → 368.5ms | 0 → 1 | 0ms → 368.5ms | 0ms → 368.5ms | `skyframe-evaluator-execution-2` |

##### `3x various events`

|  Change |     Delta |             % |              Time |   Count |             Mean |               Max | Thread                           |
| ------: | --------: | ------------: | ----------------: | ------: | ---------------: | ----------------: | -------------------------------- |
|  -69.0% |   -1.428s |  33.2% → 9.8% |   2.07s → 642.5ms | 20 → 11 | 103.5ms → 58.4ms | 303.9ms → 460.9ms | `skyframe-evaluator-execution-0` |
| +139.5% |   +1.266s | 14.6% → 33.0% |   907.6ms → 2.17s | 13 → 19 | 69.8ms → 114.4ms | 159.5ms → 343.5ms | `skyframe-evaluator-execution-4` |
|  +73.9% | +714.82ms | 15.5% → 25.6% |   967.3ms → 1.68s | 12 → 17 |  80.6ms → 98.9ms | 294.0ms → 237.3ms | `skyframe-evaluator-execution-2` |
|   -5.7% |  -75.06ms | 21.3% → 19.0% |     1.32s → 1.25s | 14 → 17 |  94.6ms → 73.5ms | 238.2ms → 352.4ms | `skyframe-evaluator-execution-1` |
|   -7.5% |  -68.21ms | 14.5% → 12.7% | 904.3ms → 836.1ms | 17 → 10 |  53.2ms → 83.6ms | 156.1ms → 194.3ms | `skyframe-evaluator-execution-3` |

##### `21x various events`

|  Change |     Delta |             % |          Time | Count |          Mean |           Max | Thread                           |
| ------: | --------: | ------------: | ------------: | ----: | ------------: | ------------: | -------------------------------- |
|     new | +578.64ms | 0.0% → 100.0% | 0ms → 578.6ms | 0 → 1 | 0ms → 578.6ms | 0ms → 578.6ms | `skyframe-evaluator-execution-1` |
| removed | -345.34ms | 100.0% → 0.0% | 345.3ms → 0ms | 1 → 0 | 345.3ms → 0ms | 345.3ms → 0ms | `skyframe-evaluator-execution-0` |

##### `94x various events`

| Change |     Delta |      % |              Time | Count |              Mean |               Max | Thread                           |
| -----: | --------: | -----: | ----------------: | ----: | ----------------: | ----------------: | -------------------------------- |
| +45.1% | +165.73ms | 100.0% | 367.6ms → 533.3ms |     1 | 367.6ms → 533.3ms | 367.6ms → 533.3ms | `skyframe-evaluator-execution-1` |

##### `457x various events`

| Change |    Delta |             % |         Time | Count |         Mean |          Max | Thread                           |
| -----: | -------: | ------------: | -----------: | ----: | -----------: | -----------: | -------------------------------- |
|    new | +87.99ms | 0.0% → 100.0% | 0ms → 88.0ms | 0 → 1 | 0ms → 88.0ms | 0ms → 88.0ms | `skyframe-evaluator-execution-4` |

##### `fetch module file: rules_python@2.3.0`

| Change |    Delta |             % |         Time | Count |         Mean |          Max | Thread                            |
| -----: | -------: | ------------: | -----------: | ----: | -----------: | -----------: | --------------------------------- |
|    new |  +2.328s | 0.0% → 100.0% |  0ms → 2.33s | 0 → 1 |  0ms → 2.33s |  0ms → 2.33s | `skyframe-evaluator-memoizing-21` |
|    new | +34.00µs |  0.0% → <0.1% | 0ms → 34.0µs | 0 → 1 | 0ms → 34.0µs | 0ms → 34.0µs | `skyframe-evaluator-memoizing-2`  |

##### `download file: https://bcr.bazel.build/modules/rules_python/2.3.0/MODULE.bazel`

| Change |   Delta |             % |        Time | Count |        Mean |         Max | Thread                            |
| -----: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | --------------------------------- |
|    new | +2.327s | 0.0% → 100.0% | 0ms → 2.33s | 0 → 1 | 0ms → 2.33s | 0ms → 2.33s | `skyframe-evaluator-memoizing-21` |

##### `fetch module file: abseil-cpp@20250814.1`

|  Change |     Delta |             % |          Time | Count |          Mean |           Max | Thread                            |
| ------: | --------: | ------------: | ------------: | ----: | ------------: | ------------: | --------------------------------- |
|     new |   +2.290s | 0.0% → 100.0% |   0ms → 2.29s | 0 → 1 |   0ms → 2.29s |   0ms → 2.29s | `skyframe-evaluator-memoizing-8`  |
| removed | -269.06ms | 100.0% → 0.0% | 269.1ms → 0ms | 1 → 0 | 269.1ms → 0ms | 269.1ms → 0ms | `skyframe-evaluator-memoizing-62` |
|     new |   +0.12ms |  0.0% → <0.1% |   0ms → 0.1ms | 0 → 1 |   0ms → 0.1ms |   0ms → 0.1ms | `skyframe-evaluator-memoizing-2`  |

##### `download file: https://bcr.bazel.build/modules/abseil-cpp/20250814.1/MODULE.bazel`

|  Change |     Delta |             % |          Time | Count |          Mean |           Max | Thread                            |
| ------: | --------: | ------------: | ------------: | ----: | ------------: | ------------: | --------------------------------- |
|     new |   +2.290s | 0.0% → 100.0% |   0ms → 2.29s | 0 → 1 |   0ms → 2.29s |   0ms → 2.29s | `skyframe-evaluator-memoizing-8`  |
| removed | -268.96ms | 100.0% → 0.0% | 269.0ms → 0ms | 1 → 0 | 269.0ms → 0ms | 269.0ms → 0ms | `skyframe-evaluator-memoizing-62` |

##### `glob`

|  Change |     Delta |             % |              Time | Count |             Mean |               Max | Thread                 |
| ------: | --------: | ------------: | ----------------: | ----: | ---------------: | ----------------: | ---------------------- |
|     new | +369.77ms |  0.0% → 15.1% |     0ms → 369.8ms | 0 → 2 |    0ms → 184.9ms |     0ms → 290.6ms | `skyframe-evaluator-8` |
|     new | +344.18ms |  0.0% → 14.0% |     0ms → 344.2ms | 0 → 1 |    0ms → 344.2ms |     0ms → 344.2ms | `skyframe-evaluator-4` |
|     new | +291.27ms |  0.0% → 11.9% |     0ms → 291.3ms | 0 → 1 |    0ms → 291.3ms |     0ms → 291.3ms | `skyframe-evaluator-7` |
| +143.8% | +257.00ms | 22.8% → 17.7% | 178.8ms → 435.8ms | 2 → 3 | 89.4ms → 145.3ms | 116.3ms → 322.5ms | `skyframe-evaluator-1` |
|     new | +224.86ms |   0.0% → 9.2% |     0ms → 224.9ms | 0 → 1 |    0ms → 224.9ms |     0ms → 224.9ms | `skyframe-evaluator-6` |

##### `38x trashPath.deleteTree`

| Change |   Delta |             % |        Time | Count |        Mean |         Max | Thread         |
| -----: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | -------------- |
|    new | +1.082s | 0.0% → 100.0% | 0ms → 1.08s | 0 → 1 | 0ms → 1.08s | 0ms → 1.08s | `tree-deleter` |

##### `41x trashPath.deleteTree`

| Change |     Delta |             % |          Time | Count |          Mean |           Max | Thread         |
| -----: | --------: | ------------: | ------------: | ----: | ------------: | ------------: | -------------- |
|    new | +948.41ms | 0.0% → 100.0% | 0ms → 948.4ms | 0 → 1 | 0ms → 948.4ms | 0ms → 948.4ms | `tree-deleter` |

##### `fetch module file: rules_proto@7.1.0`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Thread                            |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | --------------------------------- |
|     new | +2.519s | 0.0% → 100.0% | 0ms → 2.52s | 0 → 1 | 0ms → 2.52s | 0ms → 2.52s | `skyframe-evaluator-memoizing-26` |
| removed | -1.930s | 100.0% → 0.0% | 1.93s → 0ms | 1 → 0 | 1.93s → 0ms | 1.93s → 0ms | `skyframe-evaluator-memoizing-12` |
|     new | +1.14ms |  0.0% → <0.1% | 0ms → 1.1ms | 0 → 1 | 0ms → 1.1ms | 0ms → 1.1ms | `skyframe-evaluator-memoizing-1`  |
| removed | -0.08ms |  <0.1% → 0.0% | 0.1ms → 0ms | 1 → 0 | 0.1ms → 0ms | 0.1ms → 0ms | `skyframe-evaluator-memoizing-3`  |

##### `download file: https://bcr.bazel.build/modules/rules_proto/7.1.0/MODULE.bazel`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Thread                            |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | --------------------------------- |
|     new | +2.517s | 0.0% → 100.0% | 0ms → 2.52s | 0 → 1 | 0ms → 2.52s | 0ms → 2.52s | `skyframe-evaluator-memoizing-26` |
| removed | -1.929s | 100.0% → 0.0% | 1.93s → 0ms | 1 → 0 | 1.93s → 0ms | 1.93s → 0ms | `skyframe-evaluator-memoizing-12` |

##### `extracting: repository @@com_google_protobuf_v25+`

| Change |     Delta |      % |          Time | Count |          Mean |           Max | Thread                                                  |
| -----: | --------: | -----: | ------------: | ----: | ------------: | ------------: | ------------------------------------------------------- |
| +20.2% | +582.70ms | 100.0% | 2.88s → 3.46s |     1 | 2.88s → 3.46s | 2.88s → 3.46s | `starlark-repository-com_google_protobuf_v-0 (Virtual)` |

##### `fetch module file: package_metadata@0.0.7`

| Change |     Delta |             % |          Time | Count |          Mean |           Max | Thread                            |
| -----: | --------: | ------------: | ------------: | ----: | ------------: | ------------: | --------------------------------- |
|    new | +549.35ms | 0.0% → 100.0% | 0ms → 549.3ms | 0 → 1 | 0ms → 549.3ms | 0ms → 549.3ms | `skyframe-evaluator-memoizing-36` |

##### `download file: https://bcr.bazel.build/modules/package_metadata/0.0.7/MODULE.bazel`

| Change |     Delta |             % |          Time | Count |          Mean |           Max | Thread                            |
| -----: | --------: | ------------: | ------------: | ----: | ------------: | ------------: | --------------------------------- |
|    new | +549.06ms | 0.0% → 100.0% | 0ms → 549.1ms | 0 → 1 | 0ms → 549.1ms | 0ms → 549.1ms | `skyframe-evaluator-memoizing-36` |

##### `extracting: repository @@rules_python+`

| Change |     Delta |      % |            Time | Count |            Mean |             Max | Thread                                         |
| -----: | --------: | -----: | --------------: | ----: | --------------: | --------------: | ---------------------------------------------- |
| +74.3% | +544.42ms | 100.0% | 733.2ms → 1.28s |     1 | 733.2ms → 1.28s | 733.2ms → 1.28s | `starlark-repository-rules_python-0 (Virtual)` |

##### `fetch module file: toml.bzl@0.4.1`

| Change |     Delta |             % |          Time | Count |          Mean |           Max | Thread                            |
| -----: | --------: | ------------: | ------------: | ----: | ------------: | ------------: | --------------------------------- |
|    new | +535.09ms | 0.0% → 100.0% | 0ms → 535.1ms | 0 → 1 | 0ms → 535.1ms | 0ms → 535.1ms | `skyframe-evaluator-memoizing-38` |

##### `download file: https://bcr.bazel.build/modules/toml.bzl/0.4.1/MODULE.bazel`

| Change |     Delta |             % |          Time | Count |          Mean |           Max | Thread                            |
| -----: | --------: | ------------: | ------------: | ----: | ------------: | ------------: | --------------------------------- |
|    new | +534.90ms | 0.0% → 100.0% | 0ms → 534.9ms | 0 → 1 | 0ms → 534.9ms | 0ms → 534.9ms | `skyframe-evaluator-memoizing-38` |

##### `fetch module file: zlib@1.3.1.bcr.5`

|      Change |    Delta |             % |           Time | Count |           Mean |            Max | Thread                           |
| ----------: | -------: | ------------: | -------------: | ----: | -------------: | -------------: | -------------------------------- |
| +6649925.7% |  +2.327s | <0.1% → 98.5% | 35.0µs → 2.33s |     1 | 35.0µs → 2.33s | 35.0µs → 2.33s | `skyframe-evaluator-memoizing-3` |
|     removed |  -1.908s | 100.0% → 0.0% |    1.91s → 0ms | 1 → 0 |    1.91s → 0ms |    1.91s → 0ms | `skyframe-evaluator-memoizing-4` |
|         new | +35.47ms |   0.0% → 1.5% |   0ms → 35.5ms | 0 → 1 |   0ms → 35.5ms |   0ms → 35.5ms | `skyframe-evaluator-memoizing-0` |

##### `download file: https://bcr.bazel.build/modules/curl/metadata.json`

|  Change |     Delta |             % |          Time | Count |          Mean |           Max | Thread                            |
| ------: | --------: | ------------: | ------------: | ----: | ------------: | ------------: | --------------------------------- |
|     new | +601.69ms | 0.0% → 100.0% | 0ms → 601.7ms | 0 → 1 | 0ms → 601.7ms | 0ms → 601.7ms | `skyframe-evaluator-memoizing-28` |
| removed | -157.76ms | 100.0% → 0.0% | 157.8ms → 0ms | 1 → 0 | 157.8ms → 0ms | 157.8ms → 0ms | `skyframe-evaluator-memoizing-44` |

##### `download file: https://bcr.bazel.build/modules/zlib/1.3.1.bcr.5/MODULE.bazel`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Thread                           |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | -------------------------------- |
|     new | +2.326s | 0.0% → 100.0% | 0ms → 2.33s | 0 → 1 | 0ms → 2.33s | 0ms → 2.33s | `skyframe-evaluator-memoizing-3` |
| removed | -1.908s | 100.0% → 0.0% | 1.91s → 0ms | 1 → 0 | 1.91s → 0ms | 1.91s → 0ms | `skyframe-evaluator-memoizing-4` |

##### `download file: https://bcr.bazel.build/modules/opentelemetry-cpp/metadata.json`

|  Change |     Delta |             % |          Time | Count |          Mean |           Max | Thread                            |
| ------: | --------: | ------------: | ------------: | ----: | ------------: | ------------: | --------------------------------- |
|     new | +667.04ms | 0.0% → 100.0% | 0ms → 667.0ms | 0 → 1 | 0ms → 667.0ms | 0ms → 667.0ms | `skyframe-evaluator-memoizing-24` |
| removed | -255.12ms | 100.0% → 0.0% | 255.1ms → 0ms | 1 → 0 | 255.1ms → 0ms | 255.1ms → 0ms | `skyframe-evaluator-memoizing-52` |

##### `24x trashPath.deleteTree`

| Change |     Delta |             % |          Time | Count |          Mean |           Max | Thread         |
| -----: | --------: | ------------: | ------------: | ----: | ------------: | ------------: | -------------- |
|    new | +377.56ms | 0.0% → 100.0% | 0ms → 377.6ms | 0 → 2 | 0ms → 188.8ms | 0ms → 277.0ms | `tree-deleter` |

##### `Compiling src/google/protobuf/text_format.cc`

|  Change |       Delta |             % |            Time | Count |            Mean |             Max | Thread                           |
| ------: | ----------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------------------------- |
| removed | -4m 26.526s | 100.0% → 0.0% | 4m 26.53s → 0ms | 1 → 0 | 4m 26.53s → 0ms | 4m 26.53s → 0ms | `skyframe-evaluator-execution-3` |
|     new |    +34.927s | 0.0% → 100.0% |    0ms → 34.93s | 0 → 1 |    0ms → 34.93s |    0ms → 34.93s | `skyframe-evaluator-execution-0` |

##### `Compiling src/google/protobuf/json_enumvalue_options.pb.cc [for tool]`

|  Change |       Delta |             % |            Time | Count |            Mean |             Max | Thread                           |
| ------: | ----------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------------------------- |
| removed | -2m 14.163s | 100.0% → 0.0% | 2m 14.16s → 0ms | 1 → 0 | 2m 14.16s → 0ms | 2m 14.16s → 0ms | `skyframe-evaluator-execution-2` |
|     new |    +17.568s | 0.0% → 100.0% |    0ms → 17.57s | 0 → 1 |    0ms → 17.57s |    0ms → 17.57s | `skyframe-evaluator-execution-3` |

##### `Compiling upb_generator/minitable/generator.cc [for tool]`

|  Change |       Delta |             % |            Time | Count |            Mean |             Max | Thread                           |
| ------: | ----------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------------------------- |
| removed | -2m 17.680s | 100.0% → 0.0% | 2m 17.68s → 0ms | 1 → 0 | 2m 17.68s → 0ms | 2m 17.68s → 0ms | `skyframe-evaluator-execution-4` |
|     new |    +28.677s | 0.0% → 100.0% |    0ms → 28.68s | 0 → 1 |    0ms → 28.68s |    0ms → 28.68s | `skyframe-evaluator-execution-1` |

##### `Compiling src/google/protobuf/compiler/cpp/parse_function_generator.cc`

|  Change |       Delta |             % |            Time | Count |            Mean |             Max | Thread                           |
| ------: | ----------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------------------------- |
| removed | -2m 21.778s | 100.0% → 0.0% | 2m 21.78s → 0ms | 1 → 0 | 2m 21.78s → 0ms | 2m 21.78s → 0ms | `skyframe-evaluator-execution-3` |
|     new |    +34.216s | 0.0% → 100.0% |    0ms → 34.22s | 0 → 1 |    0ms → 34.22s |    0ms → 34.22s | `skyframe-evaluator-execution-1` |

##### `Compiling src/google/protobuf/compiler/code_generator.cc`

|  Change |       Delta |             % |            Time | Count |            Mean |             Max | Thread                           |
| ------: | ----------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------------------------- |
| removed | -1m 49.692s | 100.0% → 0.0% | 1m 49.69s → 0ms | 1 → 0 | 1m 49.69s → 0ms | 1m 49.69s → 0ms | `skyframe-evaluator-execution-2` |
|     new |    +10.783s | 0.0% → 100.0% |    0ms → 10.78s | 0 → 1 |    0ms → 10.78s |    0ms → 10.78s | `skyframe-evaluator-execution-4` |

##### `Compiling src/google/protobuf/compiler/plugin.cc`

|  Change |       Delta |             % |            Time | Count |            Mean |             Max | Thread                           |
| ------: | ----------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------------------------- |
| removed | -1m 52.013s | 100.0% → 0.0% | 1m 52.01s → 0ms | 1 → 0 | 1m 52.01s → 0ms | 1m 52.01s → 0ms | `skyframe-evaluator-execution-0` |
|     new |    +15.486s | 0.0% → 100.0% |    0ms → 15.49s | 0 → 1 |    0ms → 15.49s |    0ms → 15.49s | `skyframe-evaluator-execution-4` |

##### `Compiling upb_generator/minitable/main.cc [for tool]`

|  Change |      Delta |             % |           Time | Count |           Mean |            Max | Thread                           |
| ------: | ---------: | ------------: | -------------: | ----: | -------------: | -------------: | -------------------------------- |
| removed | -2m 1.483s | 100.0% → 0.0% | 2m 1.48s → 0ms | 1 → 0 | 2m 1.48s → 0ms | 2m 1.48s → 0ms | `skyframe-evaluator-execution-4` |
|     new |   +30.722s | 0.0% → 100.0% |   0ms → 30.72s | 0 → 1 |   0ms → 30.72s |   0ms → 30.72s | `skyframe-evaluator-execution-1` |

##### `Compiling src/google/protobuf/generated_message_reflection.cc`

|  Change |       Delta |             % |            Time | Count |            Mean |             Max | Thread                           |
| ------: | ----------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------------------------- |
| removed | -1m 45.720s | 100.0% → 0.0% | 1m 45.72s → 0ms | 1 → 0 | 1m 45.72s → 0ms | 1m 45.72s → 0ms | `skyframe-evaluator-execution-1` |
|     new |    +20.789s | 0.0% → 100.0% |    0ms → 20.79s | 0 → 1 |    0ms → 20.79s |    0ms → 20.79s | `skyframe-evaluator-execution-2` |

##### `Compiling src/google/protobuf/compiler/java/name_resolver.cc`

|  Change |      Delta |             % |           Time | Count |           Mean |            Max | Thread                           |
| ------: | ---------: | ------------: | -------------: | ----: | -------------: | -------------: | -------------------------------- |
| removed | -2m 1.957s | 100.0% → 0.0% | 2m 1.96s → 0ms | 1 → 0 | 2m 1.96s → 0ms | 2m 1.96s → 0ms | `skyframe-evaluator-execution-4` |
|     new |   +38.392s | 0.0% → 100.0% |   0ms → 38.39s | 0 → 1 |   0ms → 38.39s |   0ms → 38.39s | `skyframe-evaluator-execution-1` |

##### `Compiling src/google/protobuf/compiler/cpp/file.cc`

|  Change |       Delta |             % |            Time | Count |            Mean |             Max | Thread                           |
| ------: | ----------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------------------------- |
| removed |  -3m 9.695s | 100.0% → 0.0% |  3m 9.70s → 0ms | 1 → 0 |  3m 9.70s → 0ms |  3m 9.70s → 0ms | `skyframe-evaluator-execution-3` |
|     new | +1m 50.293s | 0.0% → 100.0% | 0ms → 1m 50.29s | 0 → 1 | 0ms → 1m 50.29s | 0ms → 1m 50.29s | `skyframe-evaluator-execution-1` |

##### `Compiling src/google/protobuf/internal_feature_helper.cc [for tool]`

|  Change |       Delta |             % |            Time | Count |            Mean |             Max | Thread                           |
| ------: | ----------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------------------------- |
| removed | -1m 42.258s | 100.0% → 0.0% | 1m 42.26s → 0ms | 1 → 0 | 1m 42.26s → 0ms | 1m 42.26s → 0ms | `skyframe-evaluator-execution-2` |
|     new |    +24.292s | 0.0% → 100.0% |    0ms → 24.29s | 0 → 1 |    0ms → 24.29s |    0ms → 24.29s | `skyframe-evaluator-execution-3` |

##### `Compiling src/google/protobuf/compiler/csharp/csharp_message.cc`

|  Change |       Delta |             % |            Time | Count |            Mean |             Max | Thread                           |
| ------: | ----------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------------------------- |
| removed | -1m 32.631s | 100.0% → 0.0% | 1m 32.63s → 0ms | 1 → 0 | 1m 32.63s → 0ms | 1m 32.63s → 0ms | `skyframe-evaluator-execution-0` |
|     new |    +14.782s | 0.0% → 100.0% |    0ms → 14.78s | 0 → 1 |    0ms → 14.78s |    0ms → 14.78s | `skyframe-evaluator-execution-1` |

##### `Compiling src/google/protobuf/compiler/plugin.pb.cc`

|  Change |       Delta |             % |            Time | Count |            Mean |             Max | Thread                           |
| ------: | ----------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------------------------- |
| removed | -1m 39.493s | 100.0% → 0.0% | 1m 39.49s → 0ms | 1 → 0 | 1m 39.49s → 0ms | 1m 39.49s → 0ms | `skyframe-evaluator-execution-2` |
|     new |    +22.437s | 0.0% → 100.0% |    0ms → 22.44s | 0 → 1 |    0ms → 22.44s |    0ms → 22.44s | `skyframe-evaluator-execution-4` |

##### `Compiling src/google/protobuf/generated_message_tctable_full.cc`

|  Change |       Delta |             % |            Time | Count |            Mean |             Max | Thread                           |
| ------: | ----------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------------------------- |
| removed | -1m 48.601s | 100.0% → 0.0% | 1m 48.60s → 0ms | 1 → 0 | 1m 48.60s → 0ms | 1m 48.60s → 0ms | `skyframe-evaluator-execution-1` |
|     new |    +31.944s | 0.0% → 100.0% |    0ms → 31.94s | 0 → 1 |    0ms → 31.94s |    0ms → 31.94s | `skyframe-evaluator-execution-2` |

##### `Compiling src/google/protobuf/extension_set_heavy.cc [for tool]`

|  Change |       Delta |             % |            Time | Count |            Mean |             Max | Thread                           |
| ------: | ----------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------------------------- |
| removed | -1m 48.221s | 100.0% → 0.0% | 1m 48.22s → 0ms | 1 → 0 | 1m 48.22s → 0ms | 1m 48.22s → 0ms | `skyframe-evaluator-execution-0` |
|     new |    +32.571s | 0.0% → 100.0% |    0ms → 32.57s | 0 → 1 |    0ms → 32.57s |    0ms → 32.57s | `skyframe-evaluator-execution-3` |

##### `Compiling src/google/protobuf/compiler/cpp/namespace_printer.cc`

|  Change |       Delta |             % |            Time | Count |         Mean |             Max | Thread                           |
| ------: | ----------: | ------------: | --------------: | ----: | -----------: | --------------: | -------------------------------- |
| removed | -1m 32.180s | 100.0% → 0.0% | 1m 32.18s → 0ms | 2 → 0 | 46.09s → 0ms | 1m 32.18s → 0ms | `skyframe-evaluator-execution-3` |
|     new |    +24.380s | 0.0% → 100.0% |    0ms → 24.38s | 0 → 1 | 0ms → 24.38s |    0ms → 24.38s | `skyframe-evaluator-execution-1` |

##### `Compiling src/google/protobuf/generated_message_tctable_gen.cc`

|  Change |       Delta |             % |            Time | Count |            Mean |             Max | Thread                           |
| ------: | ----------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------------------------- |
| removed | -1m 56.153s | 100.0% → 0.0% | 1m 56.15s → 0ms | 1 → 0 | 1m 56.15s → 0ms | 1m 56.15s → 0ms | `skyframe-evaluator-execution-1` |
|     new |    +49.863s | 0.0% → 100.0% |    0ms → 49.86s | 0 → 1 |    0ms → 49.86s |    0ms → 49.86s | `skyframe-evaluator-execution-2` |

##### `Compiling src/google/protobuf/compiler/importer.cc`

|  Change |       Delta |             % |            Time | Count |            Mean |             Max | Thread                           |
| ------: | ----------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------------------------- |
| removed | -1m 31.872s | 100.0% → 0.0% | 1m 31.87s → 0ms | 1 → 0 | 1m 31.87s → 0ms | 1m 31.87s → 0ms | `skyframe-evaluator-execution-3` |
|     new |    +25.670s | 0.0% → 100.0% |    0ms → 25.67s | 0 → 1 |    0ms → 25.67s |    0ms → 25.67s | `skyframe-evaluator-execution-0` |

##### `Compiling src/google/protobuf/feature_resolver.cc [for tool]`

|  Change |       Delta |             % |            Time | Count |            Mean |             Max | Thread                           |
| ------: | ----------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------------------------- |
| removed | -2m 16.105s | 100.0% → 0.0% | 2m 16.11s → 0ms | 1 → 0 | 2m 16.11s → 0ms | 2m 16.11s → 0ms | `skyframe-evaluator-execution-0` |
|     new | +1m 14.089s | 0.0% → 100.0% | 0ms → 1m 14.09s | 0 → 1 | 0ms → 1m 14.09s | 0ms → 1m 14.09s | `skyframe-evaluator-execution-3` |

##### `Compiling src/google/protobuf/compiler/rust/accessors/accessors.cc`

|  Change |       Delta |             % |            Time | Count |            Mean |             Max | Thread                           |
| ------: | ----------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------------------------- |
| removed | -1m 34.278s | 100.0% → 0.0% | 1m 34.28s → 0ms | 1 → 0 | 1m 34.28s → 0ms | 1m 34.28s → 0ms | `skyframe-evaluator-execution-2` |
|     new |    +34.588s | 0.0% → 100.0% |    0ms → 34.59s | 0 → 1 |    0ms → 34.59s |    0ms → 34.59s | `skyframe-evaluator-execution-4` |

##### `2x various events`

| Change |   Delta |             % |            Time |   Count |             Mean |               Max | Thread                           |
| -----: | ------: | ------------: | --------------: | ------: | ---------------: | ----------------: | -------------------------------- |
| -72.9% | -1.964s | 28.5% → 29.2% | 2.69s → 729.8ms | 24 → 16 | 112.2ms → 45.6ms | 315.4ms → 334.0ms | `skyframe-evaluator-execution-0` |
| -80.3% | -1.372s | 18.1% → 13.5% | 1.71s → 337.0ms | 23 → 16 |  74.3ms → 21.1ms |  253.2ms → 95.6ms | `skyframe-evaluator-execution-2` |
| -91.0% | -1.345s |  15.6% → 5.3% | 1.48s → 133.8ms | 17 → 12 |  87.0ms → 11.1ms |  303.1ms → 77.3ms | `skyframe-evaluator-execution-3` |
| -70.2% | -1.199s | 18.1% → 20.3% | 1.71s → 508.5ms | 15 → 18 | 113.8ms → 28.2ms | 319.6ms → 149.5ms | `skyframe-evaluator-execution-4` |
| -56.2% | -1.020s | 19.2% → 31.7% | 1.81s → 794.1ms | 18 → 17 | 100.8ms → 46.7ms | 269.7ms → 217.7ms | `skyframe-evaluator-execution-1` |

##### `15x various events`

| Change |     Delta |             % |          Time |  Count |              Mean |               Max | Thread                           |
| -----: | --------: | ------------: | ------------: | -----: | ----------------: | ----------------: | -------------------------------- |
| -72.4% |   -2.843s | 35.1% → 15.2% | 3.93s → 1.08s | 11 → 3 | 356.9ms → 361.0ms | 752.7ms → 586.6ms | `skyframe-evaluator-execution-4` |
| -36.7% | -857.50ms | 20.9% → 20.7% | 2.33s → 1.48s |  7 → 4 | 333.4ms → 369.1ms | 590.4ms → 414.4ms | `skyframe-evaluator-execution-2` |
| -28.6% | -543.26ms | 17.0% → 19.1% | 1.90s → 1.36s |  5 → 3 | 380.1ms → 452.4ms | 655.7ms → 703.4ms | `skyframe-evaluator-execution-1` |
| +27.5% | +400.47ms | 13.0% → 26.1% | 1.45s → 1.86s |  6 → 4 | 242.4ms → 463.8ms | 445.5ms → 709.7ms | `skyframe-evaluator-execution-3` |
| -14.2% | -223.43ms | 14.1% → 18.9% | 1.57s → 1.35s |      6 | 262.0ms → 224.8ms | 477.1ms → 338.6ms | `skyframe-evaluator-execution-0` |

##### `16x various events`

| Change |     Delta |             % |          Time |   Count |              Mean |               Max | Thread                           |
| -----: | --------: | ------------: | ------------: | ------: | ----------------: | ----------------: | -------------------------------- |
| -59.0% |   -4.500s | 30.7% → 14.6% | 7.63s → 3.13s | 54 → 41 |  141.2ms → 76.3ms | 485.7ms → 358.8ms | `skyframe-evaluator-execution-0` |
| -31.2% |   -1.630s | 21.0% → 16.7% | 5.22s → 3.59s | 40 → 58 |  130.5ms → 61.9ms | 901.5ms → 462.7ms | `skyframe-evaluator-execution-1` |
| +43.9% |   +1.392s | 12.8% → 21.2% | 3.17s → 4.56s | 26 → 40 | 121.8ms → 114.0ms | 395.4ms → 482.6ms | `skyframe-evaluator-execution-2` |
| +18.8% | +734.12ms | 15.7% → 21.6% | 3.90s → 4.64s | 45 → 62 |   86.8ms → 74.8ms | 354.5ms → 425.0ms | `skyframe-evaluator-execution-4` |
| +13.7% | +673.67ms | 19.7% → 25.9% | 4.90s → 5.58s | 51 → 42 |  96.1ms → 132.7ms | 343.6ms → 347.3ms | `skyframe-evaluator-execution-3` |

##### `9x various events`

| Change |     Delta |             % |              Time | Count |              Mean |               Max | Thread                           |
| -----: | --------: | ------------: | ----------------: | ----: | ----------------: | ----------------: | -------------------------------- |
| -71.6% |   -1.121s | 29.3% → 14.5% |   1.57s → 445.0ms | 7 → 3 | 223.7ms → 148.3ms | 436.1ms → 235.2ms | `skyframe-evaluator-execution-0` |
| -59.0% | -879.41ms | 27.9% → 19.9% |   1.49s → 610.5ms | 4 → 2 | 372.5ms → 305.3ms | 627.9ms → 428.5ms | `skyframe-evaluator-execution-1` |
| -75.5% | -700.45ms |  17.4% → 7.4% | 928.4ms → 227.9ms | 3 → 2 | 309.5ms → 114.0ms | 331.8ms → 122.7ms | `skyframe-evaluator-execution-3` |
| +67.0% | +443.84ms | 12.4% → 36.1% |   662.1ms → 1.11s | 3 → 4 | 220.7ms → 276.5ms | 269.7ms → 395.9ms | `skyframe-evaluator-execution-2` |
|  -2.8% |  -19.42ms | 13.0% → 22.0% | 694.8ms → 675.4ms | 2 → 3 | 347.4ms → 225.1ms | 536.0ms → 452.9ms | `skyframe-evaluator-execution-4` |

##### `330x various events`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Thread                           |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | -------------------------------- |
| removed | -1.875s | 100.0% → 0.0% | 1.87s → 0ms | 1 → 0 | 1.87s → 0ms | 1.87s → 0ms | `skyframe-evaluator-execution-2` |

##### `11x various events`

|  Change |     Delta |             % |              Time | Count |              Mean |               Max | Thread                           |
| ------: | --------: | ------------: | ----------------: | ----: | ----------------: | ----------------: | -------------------------------- |
| removed |   -1.196s |  52.1% → 0.0% |       1.20s → 0ms | 2 → 0 |     597.8ms → 0ms |     798.9ms → 0ms | `skyframe-evaluator-execution-3` |
| removed | -357.28ms |  15.6% → 0.0% |     357.3ms → 0ms | 1 → 0 |     357.3ms → 0ms |     357.3ms → 0ms | `skyframe-evaluator-execution-1` |
| removed | -310.05ms |  13.5% → 0.0% |     310.0ms → 0ms | 1 → 0 |     310.0ms → 0ms |     310.0ms → 0ms | `skyframe-evaluator-execution-2` |
|     new | +133.77ms |  0.0% → 29.1% |     0ms → 133.8ms | 0 → 1 |     0ms → 133.8ms |     0ms → 133.8ms | `skyframe-evaluator-execution-4` |
|  -24.3% | -104.28ms | 18.7% → 70.9% | 429.7ms → 325.4ms | 2 → 1 | 214.9ms → 325.4ms | 234.6ms → 325.4ms | `skyframe-evaluator-execution-0` |

##### `4x various events`

| Change |     Delta |             % |              Time | Count |              Mean |               Max | Thread                           |
| -----: | --------: | ------------: | ----------------: | ----: | ----------------: | ----------------: | -------------------------------- |
| -52.6% | -933.13ms | 29.0% → 18.4% |   1.77s → 841.2ms | 6 → 4 | 295.7ms → 210.3ms | 419.3ms → 414.8ms | `skyframe-evaluator-execution-0` |
| -39.4% | -565.26ms | 23.4% → 19.0% |   1.43s → 869.0ms | 6 → 3 | 239.1ms → 289.7ms | 366.4ms → 338.5ms | `skyframe-evaluator-execution-1` |
| -17.7% | -249.83ms | 23.0% → 25.4% |     1.41s → 1.16s | 6 → 5 | 235.0ms → 232.1ms | 374.9ms → 470.3ms | `skyframe-evaluator-execution-2` |
| +35.2% | +232.90ms | 10.8% → 19.6% | 662.4ms → 895.3ms | 4 → 3 | 165.6ms → 298.4ms | 235.6ms → 349.8ms | `skyframe-evaluator-execution-3` |
|  -5.3% |  -44.95ms | 13.8% → 17.6% | 847.1ms → 802.1ms |     5 | 169.4ms → 160.4ms | 405.8ms → 359.0ms | `skyframe-evaluator-execution-4` |

##### `191x various events`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Thread                           |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | -------------------------------- |
| removed | -1.465s | 100.0% → 0.0% | 1.46s → 0ms | 1 → 0 | 1.46s → 0ms | 1.46s → 0ms | `skyframe-evaluator-execution-2` |

##### `10x various events`

|  Change |     Delta |             % |            Time | Count |              Mean |               Max | Thread                           |
| ------: | --------: | ------------: | --------------: | ----: | ----------------: | ----------------: | -------------------------------- |
|  -84.9% |   -1.255s | 65.1% → 24.6% | 1.48s → 224.0ms | 5 → 1 | 295.9ms → 224.0ms | 510.9ms → 224.0ms | `skyframe-evaluator-execution-0` |
| removed | -792.60ms |  34.9% → 0.0% |   792.6ms → 0ms | 1 → 0 |     792.6ms → 0ms |     792.6ms → 0ms | `skyframe-evaluator-execution-3` |
|     new | +422.39ms |  0.0% → 46.4% |   0ms → 422.4ms | 0 → 1 |     0ms → 422.4ms |     0ms → 422.4ms | `skyframe-evaluator-execution-4` |
|     new | +263.64ms |  0.0% → 29.0% |   0ms → 263.6ms | 0 → 2 |     0ms → 131.8ms |     0ms → 180.4ms | `skyframe-evaluator-execution-1` |

##### `8x various events`

|  Change |     Delta |             % |              Time | Count |              Mean |               Max | Thread                           |
| ------: | --------: | ------------: | ----------------: | ----: | ----------------: | ----------------: | -------------------------------- |
| removed | -912.92ms |  44.1% → 0.0% |     912.9ms → 0ms | 3 → 0 |     304.3ms → 0ms |     400.5ms → 0ms | `skyframe-evaluator-execution-4` |
|  -56.9% | -368.79ms | 31.3% → 27.8% | 647.7ms → 279.0ms | 3 → 2 | 215.9ms → 139.5ms | 456.6ms → 147.7ms | `skyframe-evaluator-execution-0` |
|     new | +173.87ms |  0.0% → 17.3% |     0ms → 173.9ms | 0 → 1 |     0ms → 173.9ms |     0ms → 173.9ms | `Main Thread`                    |
|  +86.8% | +101.48ms |  5.6% → 21.8% | 117.0ms → 218.4ms | 2 → 1 |  58.5ms → 218.4ms | 108.1ms → 218.4ms | `skyframe-evaluator-execution-2` |
|  -70.1% |  -89.92ms |   6.2% → 3.8% |  128.3ms → 38.4ms | 1 → 2 |  128.3ms → 19.2ms |  128.3ms → 27.1ms | `skyframe-evaluator-execution-3` |

##### `210x various events`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Thread                           |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | -------------------------------- |
| removed | -1.036s | 100.0% → 0.0% | 1.04s → 0ms | 1 → 0 | 1.04s → 0ms | 1.04s → 0ms | `skyframe-evaluator-execution-1` |

##### `5x various events`

| Change |     Delta |             % |              Time | Count |              Mean |               Max | Thread                           |
| -----: | --------: | ------------: | ----------------: | ----: | ----------------: | ----------------: | -------------------------------- |
| -98.5% |   -1.200s |  48.6% → 1.2% |    1.22s → 18.0ms | 6 → 1 |  203.0ms → 18.0ms |  556.6ms → 18.0ms | `skyframe-evaluator-execution-0` |
| +86.1% | +377.75ms | 17.5% → 55.0% | 438.7ms → 816.4ms | 2 → 5 | 219.3ms → 163.3ms | 304.7ms → 360.4ms | `skyframe-evaluator-execution-1` |
| -74.3% | -298.31ms |  16.0% → 6.9% | 401.2ms → 102.9ms | 3 → 1 | 133.7ms → 102.9ms | 180.2ms → 102.9ms | `skyframe-evaluator-execution-3` |
| +91.2% | +143.68ms |  6.3% → 20.3% | 157.6ms → 301.2ms | 1 → 3 | 157.6ms → 100.4ms | 157.6ms → 212.1ms | `skyframe-evaluator-execution-4` |
| -14.7% |  -42.54ms | 11.6% → 16.6% | 289.6ms → 247.1ms | 2 → 1 | 144.8ms → 247.1ms | 168.7ms → 247.1ms | `skyframe-evaluator-execution-2` |

##### `30x various events`

| Change |     Delta |      % |            Time | Count |              Mean |               Max | Thread                           |
| -----: | --------: | -----: | --------------: | ----: | ----------------: | ----------------: | -------------------------------- |
| -70.1% | -998.31ms | 100.0% | 1.42s → 425.4ms | 2 → 1 | 711.9ms → 425.4ms | 947.9ms → 425.4ms | `skyframe-evaluator-execution-4` |

##### `155x various events`

|  Change |     Delta |             % |          Time | Count |          Mean |           Max | Thread                           |
| ------: | --------: | ------------: | ------------: | ----: | ------------: | ------------: | -------------------------------- |
| removed | -995.06ms | 100.0% → 0.0% | 995.1ms → 0ms | 1 → 0 | 995.1ms → 0ms | 995.1ms → 0ms | `skyframe-evaluator-execution-1` |

##### `execute`

| Change |     Delta |             % |              Time |  Count |              Mean |               Max | Thread                                                                            |
| -----: | --------: | ------------: | ----------------: | -----: | ----------------: | ----------------: | --------------------------------------------------------------------------------- |
| -68.6% |   -1.078s | 88.4% → 59.2% |   1.57s → 494.8ms | 14 → 6 |  112.4ms → 82.5ms | 271.5ms → 110.3ms | `starlark-repository-rules_cc++cc_configure_extension+local_config_c-0 (Virtual)` |
| +65.3% | +134.44ms | 11.6% → 40.8% | 206.0ms → 340.4ms |      1 | 206.0ms → 340.4ms | 206.0ms → 340.4ms | `starlark-repository-+local_runtime_repo+local_python-0 (Virtual)`                |

##### `172x various events`

|  Change |     Delta |             % |          Time | Count |          Mean |           Max | Thread                           |
| ------: | --------: | ------------: | ------------: | ----: | ------------: | ------------: | -------------------------------- |
| removed | -869.75ms | 100.0% → 0.0% | 869.7ms → 0ms | 1 → 0 | 869.7ms → 0ms | 869.7ms → 0ms | `skyframe-evaluator-execution-2` |

##### `212x various events`

|  Change |     Delta |             % |          Time | Count |          Mean |           Max | Thread                           |
| ------: | --------: | ------------: | ------------: | ----: | ------------: | ------------: | -------------------------------- |
| removed | -868.94ms | 100.0% → 0.0% | 868.9ms → 0ms | 1 → 0 | 868.9ms → 0ms | 868.9ms → 0ms | `skyframe-evaluator-execution-2` |

##### `102x various events`

|  Change |     Delta |             % |          Time | Count |          Mean |           Max | Thread                           |
| ------: | --------: | ------------: | ------------: | ----: | ------------: | ------------: | -------------------------------- |
| removed | -793.46ms | 100.0% → 0.0% | 793.5ms → 0ms | 1 → 0 | 793.5ms → 0ms | 793.5ms → 0ms | `skyframe-evaluator-execution-3` |

##### `114x various events`

|  Change |     Delta |             % |          Time | Count |          Mean |           Max | Thread                           |
| ------: | --------: | ------------: | ------------: | ----: | ------------: | ------------: | -------------------------------- |
| removed | -717.73ms | 100.0% → 0.0% | 717.7ms → 0ms | 1 → 0 | 717.7ms → 0ms | 717.7ms → 0ms | `skyframe-evaluator-execution-2` |

##### `32x various events`

|  Change |     Delta |             % |              Time | Count |              Mean |               Max | Thread                           |
| ------: | --------: | ------------: | ----------------: | ----: | ----------------: | ----------------: | -------------------------------- |
| removed | -872.66ms |  33.1% → 0.0% |     872.7ms → 0ms | 1 → 0 |     872.7ms → 0ms |     872.7ms → 0ms | `skyframe-evaluator-execution-3` |
|     new | +869.20ms |  0.0% → 44.1% |     0ms → 869.2ms | 0 → 1 |     0ms → 869.2ms |     0ms → 869.2ms | `skyframe-evaluator-execution-1` |
| removed | -404.13ms |  15.3% → 0.0% |     404.1ms → 0ms | 1 → 0 |     404.1ms → 0ms |     404.1ms → 0ms | `skyframe-evaluator-execution-2` |
|  -39.9% | -359.81ms | 34.1% → 27.5% | 901.1ms → 541.3ms |     1 | 901.1ms → 541.3ms | 901.1ms → 541.3ms | `skyframe-evaluator-execution-4` |
|  +20.8% |  +96.20ms | 17.5% → 28.4% | 462.1ms → 558.3ms |     1 | 462.1ms → 558.3ms | 462.1ms → 558.3ms | `skyframe-evaluator-execution-0` |

##### `trashPath.deleteTree`

| Change |    Delta |      % |            Time |     Count |            Mean |           Max | Thread         |
| -----: | -------: | -----: | --------------: | --------: | --------------: | ------------: | -------------- |
| -72.0% | -35.961s | 100.0% | 49.95s → 13.99s | 823 → 833 | 60.7ms → 16.8ms | 5.27s → 1.60s | `tree-deleter` |

##### `sandbox.createFileSystem`

| Change |    Delta |             % |            Time |   Count |              Mean |           Max | Thread                           |
| -----: | -------: | ------------: | --------------: | ------: | ----------------: | ------------: | -------------------------------- |
| -45.4% | -10.109s | 23.7% → 20.8% | 22.25s → 12.14s | 69 → 50 | 322.4ms → 242.7ms | 3.10s → 1.21s | `skyframe-evaluator-execution-2` |
| -49.7% |  -8.287s | 17.8% → 14.4% |  16.68s → 8.40s | 58 → 54 | 287.6ms → 155.5ms | 1.86s → 1.36s | `skyframe-evaluator-execution-3` |
| -32.2% |  -5.807s | 19.2% → 20.9% | 18.03s → 12.22s | 53 → 64 | 340.2ms → 191.0ms | 2.66s → 1.96s | `skyframe-evaluator-execution-0` |
| -27.5% |  -5.664s | 22.0% → 25.5% | 20.58s → 14.92s | 51 → 66 | 403.6ms → 226.0ms | 3.27s → 2.22s | `skyframe-evaluator-execution-4` |
| -33.6% |  -5.429s | 17.3% → 18.4% | 16.17s → 10.74s | 56 → 54 | 288.7ms → 198.8ms | 3.21s → 2.30s | `skyframe-evaluator-execution-1` |

##### `sandbox.filterInputsAndDirsToCreate`

| Change |   Delta |             % |            Time |   Count |              Mean |           Max | Thread                           |
| -----: | ------: | ------------: | --------------: | ------: | ----------------: | ------------: | -------------------------------- |
| -35.5% | -5.413s | 24.9% → 21.6% |  15.23s → 9.82s | 61 → 46 | 249.7ms → 213.4ms | 1.95s → 1.19s | `skyframe-evaluator-execution-2` |
| -42.2% | -5.250s | 20.3% → 15.8% |  12.44s → 7.19s | 54 → 47 | 230.4ms → 153.0ms | 1.90s → 2.25s | `skyframe-evaluator-execution-1` |
| -30.8% | -4.091s | 21.7% → 20.2% |  13.27s → 9.18s | 51 → 60 | 260.2ms → 153.0ms | 2.63s → 1.95s | `skyframe-evaluator-execution-0` |
| -28.9% | -2.745s | 15.5% → 14.8% |   9.50s → 6.75s | 49 → 51 | 193.8ms → 132.4ms | 1.70s → 1.36s | `skyframe-evaluator-execution-3` |
| +15.7% | +1.704s | 17.7% → 27.6% | 10.84s → 12.55s | 40 → 64 | 271.1ms → 196.0ms | 2.13s → 1.83s | `skyframe-evaluator-execution-4` |

##### `download_and_extract`

|  Change |     Delta |             % |            Time | Count |            Mean |             Max | Thread                                                                 |
| ------: | --------: | ------------: | --------------: | ----: | --------------: | --------------: | ---------------------------------------------------------------------- |
| removed |   -7.620s |  18.7% → 0.0% |     7.62s → 0ms | 1 → 0 |     7.62s → 0ms |     7.62s → 0ms | `starlark-repository-com_google_protobuf_previous_release-0 (Virtual)` |
|  -45.3% |   -4.007s | 21.6% → 17.7% |   8.84s → 4.83s |     1 |   8.84s → 4.83s |   8.84s → 4.83s | `starlark-repository-rules_kotlin-0 (Virtual)`                         |
| removed |   -1.074s |   2.6% → 0.0% |     1.07s → 0ms | 1 → 0 |     1.07s → 0ms |     1.07s → 0ms | `starlark-repository-rules_buf-0 (Virtual)`                            |
|  -22.6% | -560.02ms |   6.1% → 7.0% |   2.48s → 1.92s |     1 |   2.48s → 1.92s |   2.48s → 1.92s | `starlark-repository-rules_go-0 (Virtual)`                             |
|  +48.1% | +460.60ms |   2.3% → 5.2% | 958.4ms → 1.42s |     1 | 958.4ms → 1.42s | 958.4ms → 1.42s | `starlark-repository-rules_python-0 (Virtual)`                         |

##### `@@com_google_protobuf_previous_release+`

|  Change |     Delta |            % |          Time | Count |          Mean |           Max | Thread                            |
| ------: | --------: | -----------: | ------------: | ----: | ------------: | ------------: | --------------------------------- |
| removed |   -8.220s | 97.3% → 0.0% |   8.22s → 0ms | 1 → 0 |   8.22s → 0ms |   8.22s → 0ms | `skyframe-evaluator-memoizing-10` |
| removed | -230.65ms |  2.7% → 0.0% | 230.6ms → 0ms | 1 → 0 | 230.6ms → 0ms | 230.6ms → 0ms | `skyframe-evaluator-memoizing-23` |
| removed |  -14.00µs | <0.1% → 0.0% |  14.0µs → 0ms | 1 → 0 |  14.0µs → 0ms |  14.0µs → 0ms | `skyframe-evaluator-memoizing-9`  |

##### `sandbox.createInputs`

| Change |     Delta |             % |              Time |   Count |            Mean |               Max | Thread                           |
| -----: | --------: | ------------: | ----------------: | ------: | --------------: | ----------------: | -------------------------------- |
| -78.7% |   -1.955s | 30.5% → 22.5% |   2.48s → 529.3ms | 28 → 47 | 88.7ms → 11.3ms | 810.6ms → 328.5ms | `skyframe-evaluator-execution-4` |
| -92.9% |   -1.742s |  23.1% → 5.7% |   1.88s → 133.7ms | 38 → 40 |  49.4ms → 3.3ms |  689.3ms → 38.1ms | `skyframe-evaluator-execution-3` |
| -78.0% |   -1.405s | 22.2% → 16.9% |   1.80s → 397.3ms | 42 → 33 | 42.9ms → 12.0ms | 985.3ms → 215.5ms | `skyframe-evaluator-execution-2` |
| -74.2% | -978.05ms | 16.2% → 14.4% |   1.32s → 339.6ms | 34 → 45 |  38.8ms → 7.5ms | 517.1ms → 277.0ms | `skyframe-evaluator-execution-0` |
| +45.2% | +295.70ms |  8.0% → 40.4% | 654.4ms → 950.1ms |      38 | 17.2ms → 25.0ms | 597.2ms → 346.1ms | `skyframe-evaluator-execution-1` |

##### `download`

|  Change |     Delta |            % |              Time | Count |              Mean |               Max | Thread                                                               |
| ------: | --------: | -----------: | ----------------: | ----: | ----------------: | ----------------: | -------------------------------------------------------------------- |
| removed |   -3.901s | 56.2% → 0.0% |       3.90s → 0ms | 4 → 0 |     975.4ms → 0ms |       1.99s → 0ms | `starlark-repository-rules_buf++buf+rules_buf_toolchain-0 (Virtual)` |
|  -86.0% | -312.37ms |  5.2% → 2.4% |  363.3ms → 50.9ms |     1 |  363.3ms → 50.9ms |  363.3ms → 50.9ms | `starlark-repository-rules_kotlin-0 (Virtual)`                       |
|  -67.3% | -264.01ms |  5.7% → 6.0% | 392.5ms → 128.5ms |     2 |  196.3ms → 64.2ms |  337.0ms → 73.1ms | `starlark-repository-zlib-0 (Virtual)`                               |
|  -31.0% | -186.87ms | 8.7% → 19.3% | 603.5ms → 416.6ms |     2 | 301.7ms → 208.3ms | 536.5ms → 290.0ms | `starlark-repository-bazel_lib-0 (Virtual)`                          |
|  -66.1% | -166.91ms |  3.6% → 4.0% |  252.3ms → 85.4ms |     1 |  252.3ms → 85.4ms |  252.3ms → 85.4ms | `starlark-repository-jq.bzl-0 (Virtual)`                             |

##### `@@rules_kotlin+`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Thread                 |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ---------------------- |
| removed | -9.232s | 100.0% → 0.0% | 9.23s → 0ms | 2 → 0 | 4.62s → 0ms | 9.23s → 0ms | `skyframe-evaluator-6` |
|     new | +4.918s | 0.0% → 100.0% | 0ms → 4.92s | 0 → 2 | 0ms → 2.46s | 0ms → 4.92s | `skyframe-evaluator-9` |

##### `fetching: repository @@rules_kotlin+`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread                                              |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | --------------------------------------------------- |
| -50.7% | -4.054s | 100.0% | 7.99s → 3.94s |     3 | 2.66s → 1.31s | 7.63s → 3.89s | `downloads[repository @@rules_kotlin+]-0 (Virtual)` |

##### `sandbox.createDirectories`

| Change |     Delta |             % |              Time |   Count |            Mean |               Max | Thread                           |
| -----: | --------: | ------------: | ----------------: | ------: | --------------: | ----------------: | -------------------------------- |
| -79.3% |   -1.646s | 38.6% → 30.8% |   2.08s → 428.9ms | 26 → 47 |  79.8ms → 9.1ms |   1.17s → 308.1ms | `skyframe-evaluator-execution-4` |
| -68.7% | -848.98ms | 23.0% → 27.7% |   1.24s → 386.1ms | 41 → 33 | 30.1ms → 11.7ms | 734.6ms → 354.2ms | `skyframe-evaluator-execution-2` |
| -95.4% | -695.03ms |  13.5% → 2.4% |  728.3ms → 33.3ms | 38 → 35 |  19.2ms → 1.0ms |  661.2ms → 20.8ms | `skyframe-evaluator-execution-1` |
| -92.4% | -677.66ms |  13.6% → 4.0% |  733.5ms → 55.8ms | 36 → 40 |  20.4ms → 1.4ms |  332.9ms → 14.2ms | `skyframe-evaluator-execution-3` |
| -19.3% | -117.32ms | 11.3% → 35.1% | 606.9ms → 489.5ms | 33 → 45 | 18.4ms → 10.9ms | 261.1ms → 282.0ms | `skyframe-evaluator-execution-0` |

##### `@@rules_buf++buf+rules_buf_toolchains`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Thread                 |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ---------------------- |
| removed | -3.909s | 100.0% → 0.0% | 3.91s → 0ms | 2 → 0 | 1.95s → 0ms | 3.91s → 0ms | `skyframe-evaluator-9` |

##### `fetching: repository @@rules_buf++buf+rules_buf_toolchains`

|  Change |   Delta |             % |        Time | Count |          Mean |         Max | Thread                                                                    |
| ------: | ------: | ------------: | ----------: | ----: | ------------: | ----------: | ------------------------------------------------------------------------- |
| removed | -3.898s | 100.0% → 0.0% | 3.90s → 0ms | 4 → 0 | 974.5ms → 0ms | 1.99s → 0ms | `downloads[repository @@rules_buf++buf+rules_buf_toolchains]-0 (Virtual)` |

##### `fetching: repository @@com_google_protobuf_previous_release+`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Thread                                                                      |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | --------------------------------------------------------------------------- |
| removed | -3.852s | 100.0% → 0.0% | 3.85s → 0ms | 1 → 0 | 3.85s → 0ms | 3.85s → 0ms | `downloads[repository @@com_google_protobuf_previous_release+]-0 (Virtual)` |

##### `extracting: repository @@com_google_protobuf_previous_release+`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Thread                                                                 |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ---------------------------------------------------------------------- |
| removed | -3.699s | 100.0% → 0.0% | 3.70s → 0ms | 1 → 0 | 3.70s → 0ms | 3.70s → 0ms | `starlark-repository-com_google_protobuf_previous_release-0 (Virtual)` |

##### `2x trashPath.deleteTree`

| Change |   Delta |      % |          Time |   Count |            Mean |               Max | Thread         |
| -----: | ------: | -----: | ------------: | ------: | --------------: | ----------------: | -------------- |
| -42.4% | -2.866s | 100.0% | 6.76s → 3.90s | 94 → 83 | 72.0ms → 47.0ms | 357.9ms → 320.5ms | `tree-deleter` |

##### `3x trashPath.deleteTree`

| Change |   Delta |      % |          Time |   Count |             Mean |               Max | Thread         |
| -----: | ------: | -----: | ------------: | ------: | ---------------: | ----------------: | -------------- |
| -60.3% | -2.667s | 100.0% | 4.43s → 1.76s | 43 → 21 | 102.9ms → 83.7ms | 233.9ms → 259.7ms | `tree-deleter` |

##### `fetch module file: bazel_features@1.33.0`

|  Change |    Delta |             % |         Time | Count |         Mean |          Max | Thread                           |
| ------: | -------: | ------------: | -----------: | ----: | -----------: | -----------: | -------------------------------- |
| removed |  -2.127s | 100.0% → 0.0% |  2.13s → 0ms | 1 → 0 |  2.13s → 0ms |  2.13s → 0ms | `skyframe-evaluator-memoizing-6` |
| removed | -44.00µs |  <0.1% → 0.0% | 44.0µs → 0ms | 1 → 0 | 44.0µs → 0ms | 44.0µs → 0ms | `skyframe-evaluator-memoizing-3` |

##### `download file: https://bcr.bazel.build/modules/bazel_features/1.33.0/MODULE.bazel`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Thread                           |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | -------------------------------- |
| removed | -2.120s | 100.0% → 0.0% | 2.12s → 0ms | 1 → 0 | 2.12s → 0ms | 2.12s → 0ms | `skyframe-evaluator-memoizing-6` |

##### `fetch module file: rules_buf@0.3.0`

|  Change |    Delta |             % |         Time | Count |         Mean |          Max | Thread                            |
| ------: | -------: | ------------: | -----------: | ----: | -----------: | -----------: | --------------------------------- |
| removed |  -2.062s | 100.0% → 0.0% |  2.06s → 0ms | 1 → 0 |  2.06s → 0ms |  2.06s → 0ms | `skyframe-evaluator-memoizing-24` |
| removed | -18.00µs |  <0.1% → 0.0% | 18.0µs → 0ms | 1 → 0 | 18.0µs → 0ms | 18.0µs → 0ms | `skyframe-evaluator-memoizing-1`  |

##### `download file: https://bcr.bazel.build/modules/rules_buf/0.3.0/MODULE.bazel`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Thread                            |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | --------------------------------- |
| removed | -2.062s | 100.0% → 0.0% | 2.06s → 0ms | 1 → 0 | 2.06s → 0ms | 2.06s → 0ms | `skyframe-evaluator-memoizing-24` |

#### Parents

Parent spans with the largest change in contribution to each span's total time.

##### `subprocess.run`

| Change |      Delta |      % |          Time |     Count |            Mean |                   Max | Parent               |
| -----: | ---------: | -----: | ------------: | --------: | --------------: | --------------------: | -------------------- |
|  +2.7% | +5m 3.729s | 100.0% | 3h 4m → 3h 9m | 707 → 755 | 15.63s → 15.03s | 4m 25.06s → 9m 11.01s | `Resources acquired` |

##### `Resources acquired`

| Change |       Delta |      % |           Time |     Count |            Mean |                   Max | Parent           |
| -----: | ----------: | -----: | -------------: | --------: | --------------: | --------------------: | ---------------- |
|  +2.4% | +4m 24.809s | 100.0% | 3h 6m → 3h 10m | 721 → 760 | 15.51s → 15.07s | 4m 26.09s → 9m 11.47s | `Action.execute` |

##### `Action.execute`

|  Change |       Delta |           % |                  Time | Count |                  Mean |                   Max | Parent                                                                        |
| ------: | ----------: | ----------: | --------------------: | ----: | --------------------: | --------------------: | ----------------------------------------------------------------------------- |
| +215.5% | +6m 16.755s | 1.6% → 4.8% | 2m 54.85s → 9m 11.61s |     1 | 2m 54.85s → 9m 11.61s | 2m 54.85s → 9m 11.61s | `Compiling src/google/protobuf/descriptor.cc [for tool]`                      |
|  -86.9% | -3m 51.312s | 2.4% → 0.3% |    4m 26.23s → 34.92s |     1 |    4m 26.23s → 34.92s |    4m 26.23s → 34.92s | `Compiling src/google/protobuf/text_format.cc`                                |
| +237.2% | +2m 29.299s | 0.6% → 1.8% |  1m 2.96s → 3m 32.25s |     1 |  1m 2.96s → 3m 32.25s |  1m 2.96s → 3m 32.25s | `Compiling src/google/protobuf/compiler/cpp/helpers.cc`                       |
|  +99.1% |  +2m 3.375s | 1.1% → 2.2% |   2m 4.50s → 4m 7.87s |     1 |   2m 4.50s → 4m 7.87s |   2m 4.50s → 4m 7.87s | `Compiling src/google/protobuf/compiler/cpp/message.cc`                       |
| +528.9% | +1m 58.207s | 0.2% → 1.2% |    22.35s → 2m 20.56s |     1 |    22.35s → 2m 20.56s |    22.35s → 2m 20.56s | `Compiling src/google/protobuf/compiler/csharp/csharp_repeated_enum_field.cc` |

##### `ParallelEvaluator.eval`

| Change |     Delta |            % |                    Time | Count |                    Mean |                     Max | Parent                                     |
| -----: | --------: | -----------: | ----------------------: | ----: | ----------------------: | ----------------------: | ------------------------------------------ |
|  +1.9% |  +43.059s |        99.0% | 38m 35.74s → 39m 18.80s |     1 | 38m 35.74s → 39m 18.80s | 38m 35.74s → 39m 18.80s | `skyframeExecutor.evaluateBuildDriverKeys` |
| +75.2% |   +3.250s |  0.2% → 0.3% |           4.32s → 7.57s | 6 → 8 |       720.5ms → 946.7ms |           3.43s → 3.17s | `parse starlark options`                   |
| -75.8% |   -1.503s | 0.1% → <0.1% |         1.98s → 479.0ms |     1 |         1.98s → 479.0ms |         1.98s → 479.0ms | `evaluateTargetPatterns`                   |
|  -4.0% | -604.01ms |         0.6% |         14.92s → 14.31s |     2 |           7.46s → 7.16s |         14.92s → 14.31s | `compute main repo mapping`                |
| -21.9% | -188.12ms |        <0.1% |       859.8ms → 671.7ms |     3 |       286.6ms → 223.9ms |       699.7ms → 576.2ms | `createConfigurations`                     |

##### `Parallel Evaluator evaluation`

| Change |    Delta |      % |                    Time |   Count |                 Mean |                     Max | Parent                   |
| -----: | -------: | -----: | ----------------------: | ------: | -------------------: | ----------------------: | ------------------------ |
|  +1.9% | +43.871s | 100.0% | 38m 58.06s → 39m 41.93s | 12 → 13 | 3m 14.84s → 3m 3.23s | 38m 35.74s → 39m 18.80s | `ParallelEvaluator.eval` |

##### `3x various events`

|  Change |     Delta |             % |          Time |   Count |            Mean |               Max | Parent                                                            |
| ------: | --------: | ------------: | ------------: | ------: | --------------: | ----------------: | ----------------------------------------------------------------- |
|  -17.3% | -825.76ms | 76.8% → 60.2% | 4.79s → 3.96s | 63 → 59 | 76.0ms → 67.1ms | 294.0ms → 310.8ms | `Resources acquired`                                              |
|     new | +246.23ms |   0.0% → 3.7% | 0ms → 246.2ms |   0 → 1 |   0ms → 246.2ms |     0ms → 246.2ms | `Compiling src/google/protobuf/compiler/objectivec/map_field.cc`  |
| removed | -120.16ms |   1.9% → 0.0% | 120.2ms → 0ms |   1 → 0 |   120.2ms → 0ms |     120.2ms → 0ms | `Compiling src/google/protobuf/compiler/plugin.cc`                |
|     new | +120.08ms |   0.0% → 1.8% | 0ms → 120.1ms |   0 → 1 |   0ms → 120.1ms |     0ms → 120.1ms | `Compiling src/google/protobuf/compiler/rust/accessors/map.cc`    |
| removed | -114.28ms |   1.8% → 0.0% | 114.3ms → 0ms |   1 → 0 |   114.3ms → 0ms |     114.3ms → 0ms | `Compiling src/google/protobuf/extension_set_heavy.cc [for tool]` |

##### `download file: https://bcr.bazel.build/modules/rules_python/2.3.0/MODULE.bazel`

| Change |   Delta |             % |        Time | Count |        Mean |         Max | Parent                                  |
| -----: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | --------------------------------------- |
|    new | +2.327s | 0.0% → 100.0% | 0ms → 2.33s | 0 → 1 | 0ms → 2.33s | 0ms → 2.33s | `fetch module file: rules_python@2.3.0` |

##### `download file: https://bcr.bazel.build/modules/abseil-cpp/20250814.1/MODULE.bazel`

|  Change |   Delta |      % |            Time | Count |            Mean |             Max | Parent                                     |
| ------: | ------: | -----: | --------------: | ----: | --------------: | --------------: | ------------------------------------------ |
| +751.3% | +2.021s | 100.0% | 269.0ms → 2.29s |     1 | 269.0ms → 2.29s | 269.0ms → 2.29s | `fetch module file: abseil-cpp@20250814.1` |

##### `glob`

|   Change |     Delta |             % |            Time | Count |             Mean |               Max | Parent           |
| -------: | --------: | ------------: | --------------: | ----: | ---------------: | ----------------: | ---------------- |
| +1652.9% |   +1.079s |  8.3% → 46.6% |  65.3ms → 1.14s | 1 → 4 | 65.3ms → 286.1ms |  65.3ms → 344.2ms | `staleness_test` |
|   +81.9% | +590.18ms | 91.7% → 53.4% | 720.4ms → 1.31s | 9 → 8 | 80.0ms → 163.8ms | 116.3ms → 291.3ms | `<toplevel>`     |

##### `download file: https://bcr.bazel.build/modules/rules_proto/7.1.0/MODULE.bazel`

| Change |     Delta |      % |          Time | Count |          Mean |           Max | Parent                                 |
| -----: | --------: | -----: | ------------: | ----: | ------------: | ------------: | -------------------------------------- |
| +30.5% | +588.17ms | 100.0% | 1.93s → 2.52s |     1 | 1.93s → 2.52s | 1.93s → 2.52s | `fetch module file: rules_proto@7.1.0` |

##### `extracting: repository @@com_google_protobuf_v25+`

| Change |     Delta |      % |          Time | Count |          Mean |           Max | Parent                 |
| -----: | --------: | -----: | ------------: | ----: | ------------: | ------------: | ---------------------- |
| +20.2% | +582.70ms | 100.0% | 2.88s → 3.46s |     1 | 2.88s → 3.46s | 2.88s → 3.46s | `download_and_extract` |

##### `download file: https://bcr.bazel.build/modules/package_metadata/0.0.7/MODULE.bazel`

| Change |     Delta |             % |          Time | Count |          Mean |           Max | Parent                                      |
| -----: | --------: | ------------: | ------------: | ----: | ------------: | ------------: | ------------------------------------------- |
|    new | +549.06ms | 0.0% → 100.0% | 0ms → 549.1ms | 0 → 1 | 0ms → 549.1ms | 0ms → 549.1ms | `fetch module file: package_metadata@0.0.7` |

##### `extracting: repository @@rules_python+`

| Change |     Delta |      % |            Time | Count |            Mean |             Max | Parent                 |
| -----: | --------: | -----: | --------------: | ----: | --------------: | --------------: | ---------------------- |
| +74.3% | +544.42ms | 100.0% | 733.2ms → 1.28s |     1 | 733.2ms → 1.28s | 733.2ms → 1.28s | `download_and_extract` |

##### `download file: https://bcr.bazel.build/modules/toml.bzl/0.4.1/MODULE.bazel`

| Change |     Delta |             % |          Time | Count |          Mean |           Max | Parent                              |
| -----: | --------: | ------------: | ------------: | ----: | ------------: | ------------: | ----------------------------------- |
|    new | +534.90ms | 0.0% → 100.0% | 0ms → 534.9ms | 0 → 1 | 0ms → 534.9ms | 0ms → 534.9ms | `fetch module file: toml.bzl@0.4.1` |

##### `download file: https://bcr.bazel.build/modules/curl/metadata.json`

|  Change |     Delta |      % |              Time | Count |              Mean |               Max | Parent                          |
| ------: | --------: | -----: | ----------------: | ----: | ----------------: | ----------------: | ------------------------------- |
| +281.4% | +443.93ms | 100.0% | 157.8ms → 601.7ms |     1 | 157.8ms → 601.7ms | 157.8ms → 601.7ms | `getting yanked versions: curl` |

##### `download file: https://bcr.bazel.build/modules/zlib/1.3.1.bcr.5/MODULE.bazel`

| Change |     Delta |      % |          Time | Count |          Mean |           Max | Parent                                |
| -----: | --------: | -----: | ------------: | ----: | ------------: | ------------: | ------------------------------------- |
| +21.9% | +418.35ms | 100.0% | 1.91s → 2.33s |     1 | 1.91s → 2.33s | 1.91s → 2.33s | `fetch module file: zlib@1.3.1.bcr.5` |

##### `download file: https://bcr.bazel.build/modules/opentelemetry-cpp/metadata.json`

|  Change |     Delta |      % |              Time | Count |              Mean |               Max | Parent                                       |
| ------: | --------: | -----: | ----------------: | ----: | ----------------: | ----------------: | -------------------------------------------- |
| +161.5% | +411.92ms | 100.0% | 255.1ms → 667.0ms |     1 | 255.1ms → 667.0ms | 255.1ms → 667.0ms | `getting yanked versions: opentelemetry-cpp` |

##### `Compiling src/google/protobuf/compiler/cpp/namespace_printer.cc`

|  Change |    Delta |            % |         Time | Count |         Mean |          Max | Parent           |
| ------: | -------: | -----------: | -----------: | ----: | -----------: | -----------: | ---------------- |
| removed | -18.88ms | <0.1% → 0.0% | 18.9ms → 0ms | 1 → 0 | 18.9ms → 0ms | 18.9ms → 0ms | `Action.execute` |

##### `2x various events`

|  Change |     Delta |             % |             Time |   Count |             Mean |               Max | Parent                     |
| ------: | --------: | ------------: | ---------------: | ------: | ---------------: | ----------------: | -------------------------- |
|  -76.7% |   -6.037s | 83.2% → 73.1% |    7.87s → 1.83s | 82 → 70 |  96.0ms → 26.2ms | 319.6ms → 334.0ms | `sandbox.createFileSystem` |
|  -69.3% | -194.91ms |   3.0% → 3.4% | 281.1ms → 86.2ms |   6 → 3 |  46.9ms → 28.7ms |  119.7ms → 55.7ms | `Action.execute`           |
|  -64.4% | -136.92ms |   2.2% → 3.0% | 212.7ms → 75.8ms |       1 | 212.7ms → 75.8ms |  212.7ms → 75.8ms | `actuallyCompleteAction`   |
| removed |  -56.11ms |   0.6% → 0.0% |     56.1ms → 0ms |   1 → 0 |     56.1ms → 0ms |      56.1ms → 0ms | `buildTargets`             |
| removed |   -0.08ms |  <0.1% → 0.0% |      0.1ms → 0ms |   1 → 0 |      0.1ms → 0ms |       0.1ms → 0ms | `Resources acquired`       |

##### `4x various events`

|  Change |     Delta |           % |              Time | Count |              Mean |               Max | Parent                                                       |
| ------: | --------: | ----------: | ----------------: | ----: | ----------------: | ----------------: | ------------------------------------------------------------ |
|     new | +359.01ms | 0.0% → 7.9% |     0ms → 359.0ms | 0 → 1 |     0ms → 359.0ms |     0ms → 359.0ms | `sandbox.createFileSystem`                                   |
|  -62.4% | -222.03ms | 5.8% → 2.9% | 355.6ms → 133.5ms |     1 | 355.6ms → 133.5ms | 355.6ms → 133.5ms | `Action.execute`                                             |
|     new | +169.30ms | 0.0% → 3.7% |     0ms → 169.3ms | 0 → 1 |     0ms → 169.3ms |     0ms → 169.3ms | `Compiling src/google/protobuf/json_enumvalue_options.pb.cc` |
| removed | -163.06ms | 2.7% → 0.0% |     163.1ms → 0ms | 1 → 0 |     163.1ms → 0ms |     163.1ms → 0ms | `Compiling src/google/protobuf/compiler/plugin.pb.cc`        |

##### `8x various events`

|  Change |     Delta |            % |          Time | Count |          Mean |           Max | Parent                                                                |
| ------: | --------: | -----------: | ------------: | ----: | ------------: | ------------: | --------------------------------------------------------------------- |
|     new | +218.44ms | 0.0% → 21.8% | 0ms → 218.4ms | 0 → 1 | 0ms → 218.4ms | 0ms → 218.4ms | `Linking src/google/protobuf/compiler/rust/liboneof.a`                |
| removed | -198.74ms |  9.6% → 0.0% | 198.7ms → 0ms | 1 → 0 | 198.7ms → 0ms | 198.7ms → 0ms | `Linking src/google/protobuf/compiler/python/libpython.a`             |
|     new | +173.87ms | 0.0% → 17.3% | 0ms → 173.9ms | 0 → 1 | 0ms → 173.9ms | 0ms → 173.9ms | `buildTargets`                                                        |
| removed | -142.35ms |  6.9% → 0.0% | 142.4ms → 0ms | 1 → 0 | 142.4ms → 0ms | 142.4ms → 0ms | `Linking src/google/protobuf/compiler/objectivec/libnames_internal.a` |
| removed | -128.35ms |  6.2% → 0.0% | 128.3ms → 0ms | 1 → 0 | 128.3ms → 0ms | 128.3ms → 0ms | `Linking upb_generator/libplugin_stage1.a`                            |

##### `5x various events`

|  Change |     Delta |             % |              Time | Count |              Mean |               Max | Parent                                                         |
| ------: | --------: | ------------: | ----------------: | ----: | ----------------: | ----------------: | -------------------------------------------------------------- |
| removed | -180.21ms |   7.2% → 0.0% |     180.2ms → 0ms | 1 → 0 |     180.2ms → 0ms |     180.2ms → 0ms | `Compiling src/google/protobuf/unknown_field_set.cc`           |
|  +41.8% | +155.40ms | 14.8% → 35.5% | 371.8ms → 527.2ms | 3 → 5 | 123.9ms → 105.4ms | 157.6ms → 212.1ms | `Resources acquired`                                           |
| removed | -139.08ms |   5.6% → 0.0% |     139.1ms → 0ms | 1 → 0 |     139.1ms → 0ms |     139.1ms → 0ms | `Linking upb_generator/libplugin_upb_proto_minitable_stage1.a` |
| removed | -120.93ms |   4.8% → 0.0% |     120.9ms → 0ms | 1 → 0 |     120.9ms → 0ms |     120.9ms → 0ms | `Action.execute`                                               |

##### `execute`

|  Change |     Delta |             % |              Time | Count |              Mean |               Max | Parent                          |
| ------: | --------: | ------------: | ----------------: | ----: | ----------------: | ----------------: | ------------------------------- |
| removed | -381.58ms |  21.4% → 0.0% |     381.6ms → 0ms | 4 → 0 |      95.4ms → 0ms |     115.8ms → 0ms | `_is_compiler_option_supported` |
|  -70.9% | -247.18ms | 19.6% → 12.2% | 348.8ms → 101.6ms | 2 → 1 | 174.4ms → 101.6ms | 271.5ms → 101.6ms | `_find_linker_path`             |
|  -45.1% | -244.13ms | 30.4% → 35.6% | 541.6ms → 297.5ms |     4 |  135.4ms → 74.4ms | 245.7ms → 110.3ms | `_is_linker_option_supported`   |
|  -68.2% | -205.57ms | 16.9% → 11.5% |  301.2ms → 95.7ms | 4 → 1 |   75.3ms → 95.7ms |  110.5ms → 95.7ms | `_get_cxx_include_directories`  |
|  +65.3% | +134.44ms | 11.6% → 40.8% | 206.0ms → 340.4ms |     1 | 206.0ms → 340.4ms | 206.0ms → 340.4ms | `_execute_internal`             |

##### `sandbox.createFileSystem`

| Change |    Delta |      % |               Time |     Count |              Mean |           Max | Parent               |
| -----: | -------: | -----: | -----------------: | --------: | ----------------: | ------------: | -------------------- |
| -37.7% | -35.297s | 100.0% | 1m 33.71s → 58.41s | 287 → 288 | 326.5ms → 202.8ms | 3.27s → 2.30s | `Resources acquired` |

##### `sandbox.filterInputsAndDirsToCreate`

|  Change |    Delta |            % |              Time |     Count |              Mean |           Max | Parent                     |
| ------: | -------: | -----------: | ----------------: | --------: | ----------------: | ------------: | -------------------------- |
|  -25.8% | -15.793s |       100.0% | 1m 1.28s → 45.48s | 254 → 268 | 241.2ms → 169.7ms | 2.63s → 2.25s | `sandbox.createFileSystem` |
| removed |  -1.10ms | <0.1% → 0.0% |       1.1ms → 0ms |     1 → 0 |       1.1ms → 0ms |   1.1ms → 0ms | `Resources acquired`       |

##### `download_and_extract`

| Change |     Delta |              % |            Time |   Count |          Mean |           Max | Parent               |
| -----: | --------: | -------------: | --------------: | ------: | ------------: | ------------: | -------------------- |
| -34.8% |  -14.222s | 100.0% → 97.5% | 40.85s → 26.63s | 26 → 24 | 1.57s → 1.11s | 8.84s → 6.63s | `_http_archive_impl` |
|    new | +684.68ms |    0.0% → 2.5% |   0ms → 684.7ms |   0 → 1 | 0ms → 684.7ms | 0ms → 684.7ms | `repository @@zlib+` |

##### `sandbox.createInputs`

| Change |   Delta |      % |          Time |     Count |            Mean |               Max | Parent                     |
| -----: | ------: | -----: | ------------: | --------: | --------------: | ----------------: | -------------------------- |
| -71.1% | -5.784s | 100.0% | 8.13s → 2.35s | 180 → 203 | 45.2ms → 11.6ms | 985.3ms → 346.1ms | `sandbox.createFileSystem` |

##### `download`

|  Change |     Delta |             % |              Time |   Count |              Mean |               Max | Parent                        |
| ------: | --------: | ------------: | ----------------: | ------: | ----------------: | ----------------: | ----------------------------- |
| removed |   -3.901s |  56.2% → 0.0% |       3.90s → 0ms |   4 → 0 |     975.4ms → 0ms |       1.99s → 0ms | `_buf_download_releases_impl` |
|  -36.1% | -828.48ms | 33.0% → 67.8% |     2.29s → 1.46s | 13 → 12 | 176.3ms → 122.0ms | 536.5ms → 290.0ms | `_download_patch`             |
|   -6.4% |  -47.71ms | 10.7% → 32.2% | 742.6ms → 694.9ms |       1 | 742.6ms → 694.9ms | 742.6ms → 694.9ms | `fetch_sdks_by_version`       |

##### `sandbox.createDirectories`

|  Change |   Delta |            % |          Time |     Count |           Mean |             Max | Parent                     |
| ------: | ------: | -----------: | ------------: | --------: | -------------: | --------------: | -------------------------- |
|  -74.1% | -3.985s |       100.0% | 5.38s → 1.39s | 173 → 200 | 31.1ms → 7.0ms | 1.17s → 354.2ms | `sandbox.createFileSystem` |
| removed | -0.25ms | <0.1% → 0.0% |   0.3ms → 0ms |     1 → 0 |    0.3ms → 0ms |     0.3ms → 0ms | `Resources acquired`       |

##### `extracting: repository @@com_google_protobuf_previous_release+`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Parent                 |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ---------------------- |
| removed | -3.699s | 100.0% → 0.0% | 3.70s → 0ms | 1 → 0 | 3.70s → 0ms | 3.70s → 0ms | `download_and_extract` |

##### `download file: https://bcr.bazel.build/modules/bazel_features/1.33.0/MODULE.bazel`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Parent                                     |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ------------------------------------------ |
| removed | -2.120s | 100.0% → 0.0% | 2.12s → 0ms | 1 → 0 | 2.12s → 0ms | 2.12s → 0ms | `fetch module file: bazel_features@1.33.0` |

##### `download file: https://bcr.bazel.build/modules/rules_buf/0.3.0/MODULE.bazel`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Parent                               |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ------------------------------------ |
| removed | -2.062s | 100.0% → 0.0% | 2.06s → 0ms | 1 → 0 | 2.06s → 0ms | 2.06s → 0ms | `fetch module file: rules_buf@0.3.0` |

#### Children

Child spans with the largest change in contribution to each span's total time.

##### `Compiling src/google/protobuf/descriptor.cc [for tool]`

|  Change |       Delta |      % |                  Time | Count |                  Mean |                   Max | Child            |
| ------: | ----------: | -----: | --------------------: | ----: | --------------------: | --------------------: | ---------------- |
| +215.5% | +6m 16.755s | 100.0% | 2m 54.85s → 9m 11.61s |     1 | 2m 54.85s → 9m 11.61s | 2m 54.85s → 9m 11.61s | `Action.execute` |

##### `Resources acquired`

| Change |      Delta |             % |               Time |     Count |              Mean |                   Max | Child                      |
| -----: | ---------: | ------------: | -----------------: | --------: | ----------------: | --------------------: | -------------------------- |
|  +2.7% | +5m 3.729s | 98.8% → 99.1% |      3h 4m → 3h 9m | 707 → 755 |   15.63s → 15.03s | 4m 25.06s → 9m 11.01s | `subprocess.run`           |
| -37.7% |   -35.297s |   0.8% → 0.5% | 1m 33.71s → 58.41s | 287 → 288 | 326.5ms → 202.8ms |         3.27s → 2.30s | `sandbox.createFileSystem` |
| -17.3% |  -825.76ms |         <0.1% |      4.79s → 3.96s |   63 → 59 |   76.0ms → 67.1ms |     294.0ms → 310.8ms | `3x various events`        |
| -44.7% |  -348.28ms |         <0.1% |  778.6ms → 430.3ms | 161 → 193 |     4.8ms → 2.2ms |     368.1ms → 350.4ms | `sandbox.copyOutputs`      |
| -35.6% |  -174.77ms |         <0.1% |  490.8ms → 316.0ms | 161 → 192 |     3.0ms → 1.6ms |      197.2ms → 79.4ms | `sandbox.delete`           |

##### `Action.execute`

|  Change |       Delta |            % |              Time |     Count |              Mean |                   Max | Child                |
| ------: | ----------: | -----------: | ----------------: | --------: | ----------------: | --------------------: | -------------------- |
|   +2.4% | +4m 24.809s |        99.7% |    3h 6m → 3h 10m | 721 → 760 |   15.51s → 15.07s | 4m 26.09s → 9m 11.47s | `Resources acquired` |
| +454.6% |   +655.47ms |        <0.1% | 144.2ms → 799.7ms |     2 → 5 |  72.1ms → 159.9ms |      72.9ms → 255.7ms | `7x various events`  |
|  -62.4% |   -222.03ms |        <0.1% | 355.6ms → 133.5ms |         1 | 355.6ms → 133.5ms |     355.6ms → 133.5ms | `4x various events`  |
|  -69.3% |   -194.91ms |        <0.1% |  281.1ms → 86.2ms |     6 → 3 |   46.9ms → 28.7ms |      119.7ms → 55.7ms | `2x various events`  |
| removed |   -120.93ms | <0.1% → 0.0% |     120.9ms → 0ms |     1 → 0 |     120.9ms → 0ms |         120.9ms → 0ms | `5x various events`  |

##### `Compiling src/google/protobuf/compiler/cpp/helpers.cc`

|  Change |       Delta |      % |                 Time | Count |                 Mean |                  Max | Child            |
| ------: | ----------: | -----: | -------------------: | ----: | -------------------: | -------------------: | ---------------- |
| +237.2% | +2m 29.299s | 100.0% | 1m 2.96s → 3m 32.25s |     1 | 1m 2.96s → 3m 32.25s | 1m 2.96s → 3m 32.25s | `Action.execute` |

##### `Compiling src/google/protobuf/compiler/cpp/message.cc`

| Change |      Delta |              % |                Time | Count |                Mean |                 Max | Child            |
| -----: | ---------: | -------------: | ------------------: | ----: | ------------------: | ------------------: | ---------------- |
| +99.1% | +2m 3.375s | 100.0% → 99.9% | 2m 4.50s → 4m 7.87s |     1 | 2m 4.50s → 4m 7.87s | 2m 4.50s → 4m 7.87s | `Action.execute` |

##### `Compiling src/google/protobuf/compiler/csharp/csharp_repeated_enum_field.cc`

|  Change |       Delta |             % |               Time | Count |               Mean |                Max | Child                    |
| ------: | ----------: | ------------: | -----------------: | ----: | -----------------: | -----------------: | ------------------------ |
| +528.9% | +1m 58.207s | 99.6% → 99.8% | 22.35s → 2m 20.56s |     1 | 22.35s → 2m 20.56s | 22.35s → 2m 20.56s | `Action.execute`         |
|     new |   +259.20ms |   0.0% → 0.2% |      0ms → 259.2ms | 0 → 1 |      0ms → 259.2ms |      0ms → 259.2ms | `actuallyCompleteAction` |

##### `Compiling src/google/protobuf/compiler/objectivec/message.cc`

|  Change |       Delta |              % |               Time | Count |               Mean |                Max | Child            |
| ------: | ----------: | -------------: | -----------------: | ----: | -----------------: | -----------------: | ---------------- |
| +328.1% | +1m 42.941s | 99.9% → 100.0% | 31.37s → 2m 14.32s |     1 | 31.37s → 2m 14.32s | 31.37s → 2m 14.32s | `Action.execute` |

##### `Compiling src/google/protobuf/message.cc`

|  Change |       Delta |              % |                  Time | Count |                  Mean |                   Max | Child            |
| ------: | ----------: | -------------: | --------------------: | ----: | --------------------: | --------------------: | ---------------- |
| +109.8% | +1m 39.715s | 99.9% → 100.0% | 1m 30.84s → 3m 10.56s |     1 | 1m 30.84s → 3m 10.56s | 1m 30.84s → 3m 10.56s | `Action.execute` |

##### `Compiling src/google/protobuf/compiler/java/full/message_field.cc`

|  Change |       Delta |      % |               Time | Count |               Mean |                Max | Child            |
| ------: | ----------: | -----: | -----------------: | ----: | -----------------: | -----------------: | ---------------- |
| +204.8% | +1m 36.679s | 100.0% | 47.22s → 2m 23.89s |     1 | 47.22s → 2m 23.89s | 47.22s → 2m 23.89s | `Action.execute` |

##### `Compiling src/google/protobuf/option_interpreter.cc [for tool]`

| Change |       Delta |            % |            Time | Count |            Mean |             Max | Child            |
| -----: | ----------: | -----------: | --------------: | ----: | --------------: | --------------: | ---------------- |
|    new | +1m 33.468s | 0.0% → 99.9% | 0ms → 1m 33.47s | 0 → 1 | 0ms → 1m 33.47s | 0ms → 1m 33.47s | `Action.execute` |

##### `Compiling src/google/protobuf/compiler/ruby/ruby_generator.cc`

|  Change |       Delta |             % |                 Time | Count |                 Mean |                  Max | Child            |
| ------: | ----------: | ------------: | -------------------: | ----: | -------------------: | -------------------: | ---------------- |
| +146.1% | +1m 32.227s | 99.8% → 99.9% | 1m 3.14s → 2m 35.37s |     1 | 1m 3.14s → 2m 35.37s | 1m 3.14s → 2m 35.37s | `Action.execute` |

##### `Compiling src/google/protobuf/compiler/csharp/csharp_reflection_class.cc`

|  Change |       Delta |     % |               Time | Count |               Mean |                Max | Child            |
| ------: | ----------: | ----: | -----------------: | ----: | -----------------: | -----------------: | ---------------- |
| +463.6% | +1m 31.356s | 99.9% | 19.71s → 1m 51.06s |     1 | 19.71s → 1m 51.06s | 19.71s → 1m 51.06s | `Action.execute` |

##### `Compiling src/google/protobuf/compiler/java/full/message.cc`

|  Change |       Delta |              % |              Time | Count |              Mean |               Max | Child            |
| ------: | ----------: | -------------: | ----------------: | ----: | ----------------: | ----------------: | ---------------- |
| +243.0% | +1m 28.225s | 99.9% → 100.0% | 36.30s → 2m 4.53s |     1 | 36.30s → 2m 4.53s | 36.30s → 2m 4.53s | `Action.execute` |

##### `Compiling src/google/protobuf/compiler/rust/oneof.cc`

|  Change |       Delta |             % |               Time | Count |               Mean |                Max | Child            |
| ------: | ----------: | ------------: | -----------------: | ----: | -----------------: | -----------------: | ---------------- |
| +256.1% | +1m 25.120s | 99.9% → 99.8% | 33.23s → 1m 58.35s |     1 | 33.23s → 1m 58.35s | 33.23s → 1m 58.35s | `Action.execute` |

##### `Compiling src/google/protobuf/compiler/cpp/message_layout_helper.cc`

|  Change |       Delta |              % |                 Time | Count |                 Mean |                  Max | Child            |
| ------: | ----------: | -------------: | -------------------: | ----: | -------------------: | -------------------: | ---------------- |
| +119.6% | +1m 18.939s | 100.0% → 99.8% | 1m 5.99s → 2m 24.93s |     1 | 1m 5.99s → 2m 24.93s | 1m 5.99s → 2m 24.93s | `Action.execute` |

##### `Compiling src/google/protobuf/compiler/csharp/csharp_wrapper_field.cc`

|  Change |       Delta |             % |               Time | Count |               Mean |                Max | Child                    |
| ------: | ----------: | ------------: | -----------------: | ----: | -----------------: | -----------------: | ------------------------ |
| +299.5% | +1m 12.687s | 99.9% → 99.6% | 24.27s → 1m 36.96s |     1 | 24.27s → 1m 36.96s | 24.27s → 1m 36.96s | `Action.execute`         |
|     new |   +305.72ms |   0.0% → 0.3% |      0ms → 305.7ms | 0 → 1 |      0ms → 305.7ms |      0ms → 305.7ms | `actuallyCompleteAction` |

##### `Compiling src/google/protobuf/compiler/objectivec/map_field.cc`

| Change |       Delta |             % |                  Time | Count |                  Mean |                   Max | Child               |
| -----: | ----------: | ------------: | --------------------: | ----: | --------------------: | --------------------: | ------------------- |
| +93.7% | +1m 12.676s | 99.7% → 99.8% | 1m 17.53s → 2m 30.20s |     1 | 1m 17.53s → 2m 30.20s | 1m 17.53s → 2m 30.20s | `Action.execute`    |
|    new |   +246.23ms |   0.0% → 0.2% |         0ms → 246.2ms | 0 → 1 |         0ms → 246.2ms |         0ms → 246.2ms | `3x various events` |

##### `Compiling src/google/protobuf/compiler/ruby/rbs_generator.cc`

|  Change |       Delta |     % |              Time | Count |              Mean |               Max | Child            |
| ------: | ----------: | ----: | ----------------: | ----: | ----------------: | ----------------: | ---------------- |
| +142.6% | +1m 11.538s | 99.9% | 50.16s → 2m 1.70s |     1 | 50.16s → 2m 1.70s | 50.16s → 2m 1.70s | `Action.execute` |

##### `Compiling src/google/protobuf/compiler/csharp/csharp_repeated_primitive_field.cc`

|  Change |      Delta |              % |               Time | Count |               Mean |                Max | Child            |
| ------: | ---------: | -------------: | -----------------: | ----: | -----------------: | -----------------: | ---------------- |
| +481.8% | +1m 6.922s | 100.0% → 99.9% | 13.89s → 1m 20.81s |     1 | 13.89s → 1m 20.81s | 13.89s → 1m 20.81s | `Action.execute` |

##### `ParallelEvaluator.eval`

| Change |    Delta |      % |                    Time |   Count |                 Mean |                     Max | Child                           |
| -----: | -------: | -----: | ----------------------: | ------: | -------------------: | ----------------------: | ------------------------------- |
|  +1.9% | +43.871s | 100.0% | 38m 58.06s → 39m 41.93s | 12 → 13 | 3m 14.84s → 3m 3.23s | 38m 35.74s → 39m 18.80s | `Parallel Evaluator evaluation` |

##### `35x various events`

| Change |     Delta |           % |          Time | Count |          Mean |           Max | Child                                                      |
| -----: | --------: | ----------: | ------------: | ----: | ------------: | ------------: | ---------------------------------------------------------- |
|    new | +325.71ms | 0.0% → 1.8% | 0ms → 325.7ms | 0 → 1 | 0ms → 325.7ms | 0ms → 325.7ms | `Linking upb_generator/libfile_layout_stage0.a [for tool]` |

##### `34x various events`

| Change |     Delta |           % |          Time | Count |          Mean |           Max | Child                                                                 |
| -----: | --------: | ----------: | ------------: | ----: | ------------: | ------------: | --------------------------------------------------------------------- |
|    new | +282.06ms | 0.0% → 9.2% | 0ms → 282.1ms | 0 → 1 | 0ms → 282.1ms | 0ms → 282.1ms | `Linking src/google/protobuf/compiler/python/libnames.a`              |
|    new | +263.04ms | 0.0% → 8.6% | 0ms → 263.0ms | 0 → 1 | 0ms → 263.0ms | 0ms → 263.0ms | `Linking src/google/protobuf/compiler/objectivec/libnames_internal.a` |

##### `28x various events`

|  Change |     Delta |            % |          Time | Count |          Mean |           Max | Child                                                        |
| ------: | --------: | -----------: | ------------: | ----: | ------------: | ------------: | ------------------------------------------------------------ |
| removed | -376.16ms | 37.0% → 0.0% | 376.2ms → 0ms | 1 → 0 | 376.2ms → 0ms | 376.2ms → 0ms | `Linking src/google/protobuf/compiler/rust/libupb_helpers.a` |

##### `71x various events`

| Change |     Delta |            % |          Time | Count |          Mean |           Max | Child                                          |
| -----: | --------: | -----------: | ------------: | ----: | ------------: | ------------: | ---------------------------------------------- |
|    new | +289.70ms | 0.0% → 78.6% | 0ms → 289.7ms | 0 → 1 | 0ms → 289.7ms | 0ms → 289.7ms | `Compiling src/google/protobuf/io/io_win32.cc` |

##### `fetch module file: rules_python@2.3.0`

| Change |   Delta |             % |        Time | Count |        Mean |         Max | Child                                                                            |
| -----: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | -------------------------------------------------------------------------------- |
|    new | +2.327s | 0.0% → 100.0% | 0ms → 2.33s | 0 → 1 | 0ms → 2.33s | 0ms → 2.33s | `download file: https://bcr.bazel.build/modules/rules_python/2.3.0/MODULE.bazel` |

##### `fetch module file: abseil-cpp@20250814.1`

|  Change |   Delta |      % |            Time | Count |            Mean |             Max | Child                                                                               |
| ------: | ------: | -----: | --------------: | ----: | --------------: | --------------: | ----------------------------------------------------------------------------------- |
| +751.3% | +2.021s | 100.0% | 269.0ms → 2.29s |     1 | 269.0ms → 2.29s | 269.0ms → 2.29s | `download file: https://bcr.bazel.build/modules/abseil-cpp/20250814.1/MODULE.bazel` |

##### `fetch module file: rules_proto@7.1.0`

| Change |     Delta |              % |          Time | Count |          Mean |           Max | Child                                                                           |
| -----: | --------: | -------------: | ------------: | ----: | ------------: | ------------: | ------------------------------------------------------------------------------- |
| +30.5% | +588.17ms | 100.0% → 99.9% | 1.93s → 2.52s |     1 | 1.93s → 2.52s | 1.93s → 2.52s | `download file: https://bcr.bazel.build/modules/rules_proto/7.1.0/MODULE.bazel` |

##### `fetch module file: package_metadata@0.0.7`

| Change |     Delta |            % |          Time | Count |          Mean |           Max | Child                                                                                |
| -----: | --------: | -----------: | ------------: | ----: | ------------: | ------------: | ------------------------------------------------------------------------------------ |
|    new | +549.06ms | 0.0% → 99.9% | 0ms → 549.1ms | 0 → 1 | 0ms → 549.1ms | 0ms → 549.1ms | `download file: https://bcr.bazel.build/modules/package_metadata/0.0.7/MODULE.bazel` |

##### `fetch module file: toml.bzl@0.4.1`

| Change |     Delta |             % |          Time | Count |          Mean |           Max | Child                                                                        |
| -----: | --------: | ------------: | ------------: | ----: | ------------: | ------------: | ---------------------------------------------------------------------------- |
|    new | +534.90ms | 0.0% → 100.0% | 0ms → 534.9ms | 0 → 1 | 0ms → 534.9ms | 0ms → 534.9ms | `download file: https://bcr.bazel.build/modules/toml.bzl/0.4.1/MODULE.bazel` |

##### `fetch module file: zlib@1.3.1.bcr.5`

| Change |     Delta |              % |          Time | Count |          Mean |           Max | Child                                                                          |
| -----: | --------: | -------------: | ------------: | ----: | ------------: | ------------: | ------------------------------------------------------------------------------ |
| +21.9% | +418.35ms | 100.0% → 98.5% | 1.91s → 2.33s |     1 | 1.91s → 2.33s | 1.91s → 2.33s | `download file: https://bcr.bazel.build/modules/zlib/1.3.1.bcr.5/MODULE.bazel` |

##### `Compiling src/google/protobuf/text_format.cc`

|  Change |       Delta |              % |               Time | Count |               Mean |                Max | Child                    |
| ------: | ----------: | -------------: | -----------------: | ----: | -----------------: | -----------------: | ------------------------ |
|  -86.9% | -3m 51.312s | 99.9% → 100.0% | 4m 26.23s → 34.92s |     1 | 4m 26.23s → 34.92s | 4m 26.23s → 34.92s | `Action.execute`         |
| removed |   -282.15ms |    0.1% → 0.0% |      282.1ms → 0ms | 1 → 0 |      282.1ms → 0ms |      282.1ms → 0ms | `actuallyCompleteAction` |

##### `Compiling src/google/protobuf/json_enumvalue_options.pb.cc [for tool]`

| Change |       Delta |              % |               Time | Count |               Mean |                Max | Child            |
| -----: | ----------: | -------------: | -----------------: | ----: | -----------------: | -----------------: | ---------------- |
| -86.9% | -1m 56.509s | 99.9% → 100.0% | 2m 14.07s → 17.57s |     1 | 2m 14.07s → 17.57s | 2m 14.07s → 17.57s | `Action.execute` |

##### `Compiling upb_generator/minitable/generator.cc [for tool]`

| Change |       Delta |              % |               Time | Count |               Mean |                Max | Child            |
| -----: | ----------: | -------------: | -----------------: | ----: | -----------------: | -----------------: | ---------------- |
| -79.2% | -1m 49.029s | 100.0% → 99.8% | 2m 17.66s → 28.63s |     1 | 2m 17.66s → 28.63s | 2m 17.66s → 28.63s | `Action.execute` |

##### `Compiling src/google/protobuf/compiler/cpp/parse_function_generator.cc`

| Change |       Delta |             % |               Time | Count |               Mean |                Max | Child            |
| -----: | ----------: | ------------: | -----------------: | ----: | -----------------: | -----------------: | ---------------- |
| -76.0% | -1m 47.640s | 99.9% → 99.4% | 2m 21.66s → 34.02s |     1 | 2m 21.66s → 34.02s | 2m 21.66s → 34.02s | `Action.execute` |

##### `Compiling src/google/protobuf/compiler/code_generator.cc`

| Change |       Delta |     % |               Time | Count |               Mean |                Max | Child            |
| -----: | ----------: | ----: | -----------------: | ----: | -----------------: | -----------------: | ---------------- |
| -90.2% | -1m 38.835s | 99.9% | 1m 49.60s → 10.77s |     1 | 1m 49.60s → 10.77s | 1m 49.60s → 10.77s | `Action.execute` |

##### `Compiling src/google/protobuf/compiler/plugin.cc`

|  Change |       Delta |             % |               Time | Count |               Mean |                Max | Child               |
| ------: | ----------: | ------------: | -----------------: | ----: | -----------------: | -----------------: | ------------------- |
|  -86.1% | -1m 36.048s | 99.6% → 99.9% | 1m 51.53s → 15.48s |     1 | 1m 51.53s → 15.48s | 1m 51.53s → 15.48s | `Action.execute`    |
| removed |   -120.16ms |   0.1% → 0.0% |      120.2ms → 0ms | 1 → 0 |      120.2ms → 0ms |      120.2ms → 0ms | `3x various events` |

##### `Compiling upb_generator/minitable/main.cc [for tool]`

| Change |       Delta |     % |              Time | Count |              Mean |               Max | Child            |
| -----: | ----------: | ----: | ----------------: | ----: | ----------------: | ----------------: | ---------------- |
| -74.7% | -1m 30.681s | 99.9% | 2m 1.37s → 30.69s |     1 | 2m 1.37s → 30.69s | 2m 1.37s → 30.69s | `Action.execute` |

##### `Compiling src/google/protobuf/generated_message_reflection.cc`

| Change |       Delta |              % |               Time | Count |               Mean |                Max | Child            |
| -----: | ----------: | -------------: | -----------------: | ----: | -----------------: | -----------------: | ---------------- |
| -80.3% | -1m 24.704s | 99.8% → 100.0% | 1m 45.49s → 20.78s |     1 | 1m 45.49s → 20.78s | 1m 45.49s → 20.78s | `Action.execute` |

##### `Compiling src/google/protobuf/compiler/java/name_resolver.cc`

| Change |       Delta |             % |              Time | Count |              Mean |               Max | Child            |
| -----: | ----------: | ------------: | ----------------: | ----: | ----------------: | ----------------: | ---------------- |
| -68.5% | -1m 23.300s | 99.7% → 99.8% | 2m 1.63s → 38.33s |     1 | 2m 1.63s → 38.33s | 2m 1.63s → 38.33s | `Action.execute` |

##### `Compiling src/google/protobuf/compiler/cpp/file.cc`

| Change |       Delta |             % |                 Time | Count |                 Mean |                  Max | Child                    |
| -----: | ----------: | ------------: | -------------------: | ----: | -------------------: | -------------------: | ------------------------ |
| -42.2% | -1m 19.977s | 99.9% → 99.4% | 3m 9.57s → 1m 49.59s |     1 | 3m 9.57s → 1m 49.59s | 3m 9.57s → 1m 49.59s | `Action.execute`         |
|    new |   +539.29ms |   0.0% → 0.5% |        0ms → 539.3ms | 0 → 1 |        0ms → 539.3ms |        0ms → 539.3ms | `actuallyCompleteAction` |

##### `Compiling src/google/protobuf/internal_feature_helper.cc [for tool]`

| Change |       Delta |              % |               Time | Count |               Mean |                Max | Child            |
| -----: | ----------: | -------------: | -----------------: | ----: | -----------------: | -----------------: | ---------------- |
| -76.2% | -1m 17.717s | 99.7% → 100.0% | 1m 42.00s → 24.28s |     1 | 1m 42.00s → 24.28s | 1m 42.00s → 24.28s | `Action.execute` |

##### `Compiling src/google/protobuf/compiler/csharp/csharp_message.cc`

| Change |       Delta |              % |               Time | Count |               Mean |                Max | Child            |
| -----: | ----------: | -------------: | -----------------: | ----: | -----------------: | -----------------: | ---------------- |
| -84.0% | -1m 17.613s | 99.7% → 100.0% | 1m 32.39s → 14.78s |     1 | 1m 32.39s → 14.78s | 1m 32.39s → 14.78s | `Action.execute` |

##### `Compiling src/google/protobuf/compiler/plugin.pb.cc`

|  Change |       Delta |             % |               Time | Count |               Mean |                Max | Child               |
| ------: | ----------: | ------------: | -----------------: | ----: | -----------------: | -----------------: | ------------------- |
|  -77.6% | -1m 17.054s | 99.9% → 99.4% | 1m 39.35s → 22.30s |     1 | 1m 39.35s → 22.30s | 1m 39.35s → 22.30s | `Action.execute`    |
| removed |   -163.06ms |   0.2% → 0.0% |      163.1ms → 0ms | 1 → 0 |      163.1ms → 0ms |      163.1ms → 0ms | `4x various events` |

##### `Compiling src/google/protobuf/generated_message_tctable_full.cc`

| Change |       Delta |     % |               Time | Count |               Mean |                Max | Child            |
| -----: | ----------: | ----: | -----------------: | ----: | -----------------: | -----------------: | ---------------- |
| -70.6% | -1m 16.580s | 99.9% | 1m 48.49s → 31.91s |     1 | 1m 48.49s → 31.91s | 1m 48.49s → 31.91s | `Action.execute` |

##### `Compiling src/google/protobuf/extension_set_heavy.cc [for tool]`

|  Change |       Delta |             % |               Time | Count |               Mean |                Max | Child               |
| ------: | ----------: | ------------: | -----------------: | ----: | -----------------: | -----------------: | ------------------- |
|  -69.9% | -1m 15.390s | 99.7% → 99.9% | 1m 47.93s → 32.54s |     1 | 1m 47.93s → 32.54s | 1m 47.93s → 32.54s | `Action.execute`    |
| removed |   -114.28ms |   0.1% → 0.0% |      114.3ms → 0ms | 1 → 0 |      114.3ms → 0ms |      114.3ms → 0ms | `3x various events` |

##### `Compiling src/google/protobuf/compiler/cpp/namespace_printer.cc`

|  Change |      Delta |             % |               Time | Count |               Mean |                Max | Child                    |
| ------: | ---------: | ------------: | -----------------: | ----: | -----------------: | -----------------: | ------------------------ |
|  -73.5% | -1m 7.309s | 99.4% → 99.8% | 1m 31.63s → 24.32s |     1 | 1m 31.63s → 24.32s | 1m 31.63s → 24.32s | `Action.execute`         |
| removed |  -482.63ms |   0.5% → 0.0% |      482.6ms → 0ms | 1 → 0 |      482.6ms → 0ms |      482.6ms → 0ms | `actuallyCompleteAction` |

##### `Compiling src/google/protobuf/generated_message_tctable_gen.cc`

| Change |      Delta |             % |               Time | Count |               Mean |                Max | Child            |
| -----: | ---------: | ------------: | -----------------: | ----: | -----------------: | -----------------: | ---------------- |
| -57.1% | -1m 6.221s | 99.8% → 99.7% | 1m 55.96s → 49.74s |     1 | 1m 55.96s → 49.74s | 1m 55.96s → 49.74s | `Action.execute` |

##### `Compiling src/google/protobuf/compiler/importer.cc`

| Change |      Delta |     % |               Time | Count |               Mean |                Max | Child            |
| -----: | ---------: | ----: | -----------------: | ----: | -----------------: | -----------------: | ---------------- |
| -72.1% | -1m 6.175s | 99.9% | 1m 31.82s → 25.64s |     1 | 1m 31.82s → 25.64s | 1m 31.82s → 25.64s | `Action.execute` |

##### `Compiling src/google/protobuf/feature_resolver.cc [for tool]`

| Change |      Delta |             % |                  Time | Count |                  Mean |                   Max | Child            |
| -----: | ---------: | ------------: | --------------------: | ----: | --------------------: | --------------------: | ---------------- |
| -45.6% | -1m 1.974s | 99.8% → 99.7% | 2m 15.82s → 1m 13.85s |     1 | 2m 15.82s → 1m 13.85s | 2m 15.82s → 1m 13.85s | `Action.execute` |

##### `Compiling src/google/protobuf/compiler/rust/accessors/accessors.cc`

| Change |    Delta |     % |               Time | Count |               Mean |                Max | Child            |
| -----: | -------: | ----: | -----------------: | ----: | -----------------: | -----------------: | ---------------- |
| -63.3% | -59.636s | 99.9% | 1m 34.20s → 34.57s |     1 | 1m 34.20s → 34.57s | 1m 34.20s → 34.57s | `Action.execute` |

##### `191x various events`

|  Change |     Delta |            % |          Time | Count |          Mean |           Max | Child                               |
| ------: | --------: | -----------: | ------------: | ----: | ------------: | ------------: | ----------------------------------- |
| removed | -272.67ms | 18.6% → 0.0% | 272.7ms → 0ms | 1 → 0 | 272.7ms → 0ms | 272.7ms → 0ms | `Compiling upb/message/accessors.c` |

##### `210x various events`

|  Change |     Delta |            % |          Time | Count |          Mean |           Max | Child                         |
| ------: | --------: | -----------: | ------------: | ----: | ------------: | ------------: | ----------------------------- |
| removed | -277.97ms | 26.8% → 0.0% | 278.0ms → 0ms | 1 → 0 | 278.0ms → 0ms | 278.0ms → 0ms | `Compiling upb/base/status.c` |

##### `30x various events`

|  Change |     Delta |            % |          Time | Count |          Mean |           Max | Child                                                                         |
| ------: | --------: | -----------: | ------------: | ----: | ------------: | ------------: | ----------------------------------------------------------------------------- |
| removed | -657.58ms | 46.2% → 0.0% | 657.6ms → 0ms | 1 → 0 | 657.6ms → 0ms | 657.6ms → 0ms | `Linking src/google/protobuf/compiler/libcommand_line_interface.a [for tool]` |

##### `execute`

|  Change |     Delta |             % |              Time | Count |              Mean |               Max | Child                                                                                                                                                                                                                                                                                                |
| ------: | --------: | ------------: | ----------------: | ----: | ----------------: | ----------------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| removed | -197.73ms |  11.1% → 0.0% |     197.7ms → 0ms | 2 → 0 |      98.9ms → 0ms |     114.7ms → 0ms | `local: /root/.cache/bazel/_bazel_root/install/c64cf0b91f59fb80eb59f00bf7f38d42/process-wrapper --timeout=600 --kill_delay=15 /usr/bin/gcc -fno-canonical-system-headers -o /dev/null -c /src/output_base/external/rules_cc++cc_configure_extension+local_config_cc/tools/cpp/empty.cc`              |
|  -73.9% | -181.18ms |  13.8% → 7.7% |  245.3ms → 64.1ms |     1 |  245.3ms → 64.1ms |  245.3ms → 64.1ms | `local: /root/.cache/bazel/_bazel_root/install/c64cf0b91f59fb80eb59f00bf7f38d42/process-wrapper --timeout=600 --kill_delay=15 /usr/bin/gcc -B/usr/bin -Wl,--push-state -o /dev/null /src/output_base/external/rules_cc++cc_configure_extension+local_config_cc/tools/cpp/empty.cc`                   |
|  -62.4% | -168.08ms | 15.1% → 12.1% | 269.5ms → 101.4ms |     1 | 269.5ms → 101.4ms | 269.5ms → 101.4ms | `local: /root/.cache/bazel/_bazel_root/install/c64cf0b91f59fb80eb59f00bf7f38d42/process-wrapper --timeout=600 --kill_delay=15 /usr/bin/gcc /src/output_base/external/rules_cc++cc_configure_extension+local_config_cc/tools/cpp/empty.cc -o /dev/null -Wl,--start-lib -Wl,--end-lib -fuse-ld=lld -v` |
| +119.0% | +151.62ms |  7.2% → 33.4% | 127.4ms → 279.1ms |     1 | 127.4ms → 279.1ms | 127.4ms → 279.1ms | `local: /root/.cache/bazel/_bazel_root/install/c64cf0b91f59fb80eb59f00bf7f38d42/process-wrapper --timeout=600 --kill_delay=15 /usr/bin/python3 /src/output_base/external/rules_python+/python/private/get_local_runtime_info.py`                                                                     |
| removed | -110.03ms |   6.2% → 0.0% |     110.0ms → 0ms | 1 → 0 |     110.0ms → 0ms |     110.0ms → 0ms | `local: /root/.cache/bazel/_bazel_root/install/c64cf0b91f59fb80eb59f00bf7f38d42/process-wrapper --timeout=600 --kill_delay=15 /usr/bin/gcc -E -xc++ - -v -std=c++17 -fno-canonical-system-headers -stdlib=libc++`                                                                                    |

##### `102x various events`

|  Change |     Delta |            % |          Time | Count |          Mean |           Max | Child                             |
| ------: | --------: | -----------: | ------------: | ----: | ------------: | ------------: | --------------------------------- |
| removed | -361.88ms | 45.6% → 0.0% | 361.9ms → 0ms | 1 → 0 | 361.9ms → 0ms | 361.9ms → 0ms | `Compiling adler32.c [for tool]`  |
| removed | -263.92ms | 33.3% → 0.0% | 263.9ms → 0ms | 1 → 0 | 263.9ms → 0ms | 263.9ms → 0ms | `Compiling compress.c [for tool]` |

##### `32x various events`

|  Change |     Delta |            % |          Time | Count |          Mean |           Max | Child                                                                 |
| ------: | --------: | -----------: | ------------: | ----: | ------------: | ------------: | --------------------------------------------------------------------- |
| removed | -438.39ms | 16.6% → 0.0% | 438.4ms → 0ms | 1 → 0 | 438.4ms → 0ms | 438.4ms → 0ms | `Linking upb_generator/libcommon_stage1.a`                            |
|     new | +405.22ms | 0.0% → 20.6% | 0ms → 405.2ms | 0 → 1 | 0ms → 405.2ms | 0ms → 405.2ms | `Linking src/google/protobuf/compiler/java/libinternal_helpers.a`     |
|     new | +339.38ms | 0.0% → 17.2% | 0ms → 339.4ms | 0 → 1 | 0ms → 339.4ms | 0ms → 339.4ms | `Linking src/google/protobuf/compiler/libcode_generator.a [for tool]` |
| removed | -317.17ms | 12.0% → 0.0% | 317.2ms → 0ms | 1 → 0 | 317.2ms → 0ms | 317.2ms → 0ms | `Linking external/abseil-cpp+/absl/log/libglobals.a`                  |
| removed | -312.86ms | 11.9% → 0.0% | 312.9ms → 0ms | 1 → 0 | 312.9ms → 0ms | 312.9ms → 0ms | `Linking src/google/protobuf/compiler/libretention.a [for tool]`      |

##### `sandbox.createFileSystem`

| Change |     Delta |             % |              Time |     Count |              Mean |               Max | Child                                 |
| -----: | --------: | ------------: | ----------------: | --------: | ----------------: | ----------------: | ------------------------------------- |
| -25.8% |  -15.793s | 65.4% → 77.9% | 1m 1.28s → 45.48s | 254 → 268 | 241.2ms → 169.7ms |     2.63s → 2.25s | `sandbox.filterInputsAndDirsToCreate` |
| -76.7% |   -6.037s |   8.4% → 3.1% |     7.87s → 1.83s |   82 → 70 |   96.0ms → 26.2ms | 319.6ms → 334.0ms | `2x various events`                   |
| -71.1% |   -5.784s |   8.7% → 4.0% |     8.13s → 2.35s | 180 → 203 |   45.2ms → 11.6ms | 985.3ms → 346.1ms | `sandbox.createInputs`                |
| -74.1% |   -3.985s |   5.7% → 2.4% |     5.38s → 1.39s | 173 → 200 |    31.1ms → 7.0ms |   1.17s → 354.2ms | `sandbox.createDirectories`           |
|    new | +359.01ms |   0.0% → 0.6% |     0ms → 359.0ms |     0 → 1 |     0ms → 359.0ms |     0ms → 359.0ms | `4x various events`                   |

##### `download_and_extract`

|  Change |     Delta |            % |              Time | Count |              Mean |               Max | Child                                                            |
| ------: | --------: | -----------: | ----------------: | ----: | ----------------: | ----------------: | ---------------------------------------------------------------- |
| removed |   -3.699s |  9.1% → 0.0% |       3.70s → 0ms | 1 → 0 |       3.70s → 0ms |       3.70s → 0ms | `extracting: repository @@com_google_protobuf_previous_release+` |
|  +20.2% | +582.70ms | 7.0% → 12.7% |     2.88s → 3.46s |     1 |     2.88s → 3.46s |     2.88s → 3.46s | `extracting: repository @@com_google_protobuf_v25+`              |
|  +74.3% | +544.42ms |  1.8% → 4.7% |   733.2ms → 1.28s |     1 |   733.2ms → 1.28s |   733.2ms → 1.28s | `extracting: repository @@rules_python+`                         |
| removed | -393.60ms |  1.0% → 0.0% |     393.6ms → 0ms | 1 → 0 |     393.6ms → 0ms |     393.6ms → 0ms | `extracting: repository @@rules_buf+`                            |
|  -65.9% | -385.86ms |  1.4% → 0.7% | 585.6ms → 199.7ms |     1 | 585.6ms → 199.7ms | 585.6ms → 199.7ms | `extracting: repository @@bazel_lib++toolchains+bats_toolchains` |

##### `fetch module file: bazel_features@1.33.0`

|  Change |   Delta |            % |        Time | Count |        Mean |         Max | Child                                                                               |
| ------: | ------: | -----------: | ----------: | ----: | ----------: | ----------: | ----------------------------------------------------------------------------------- |
| removed | -2.120s | 99.7% → 0.0% | 2.12s → 0ms | 1 → 0 | 2.12s → 0ms | 2.12s → 0ms | `download file: https://bcr.bazel.build/modules/bazel_features/1.33.0/MODULE.bazel` |

##### `fetch module file: rules_buf@0.3.0`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Child                                                                         |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | ----------------------------------------------------------------------------- |
| removed | -2.062s | 100.0% → 0.0% | 2.06s → 0ms | 1 → 0 | 2.06s → 0ms | 2.06s → 0ms | `download file: https://bcr.bazel.build/modules/rules_buf/0.3.0/MODULE.bazel` |

### Count

#### Regressions

Thread spans with the largest increase in occurrences recorded. Categories account for at least 1.0% of self time on the base or the current side.

|  Change | Delta |             % |          Count | Span                                    |
| ------: | ----: | ------------: | -------------: | --------------------------------------- |
|   +1.7% |  +173 | 42.4% → 43.1% | 9,983 → 10,156 | `Worker metrics collection`             |
|   +6.8% |   +48 |   3.0% → 3.2% |      707 → 755 | `subprocess.run`                        |
|   +5.4% |   +39 |   3.1% → 3.2% |      721 → 760 | `Resources acquired`                    |
|  +20.2% |   +33 |   0.7% → 0.8% |      163 → 196 | `context.prefetchInputs`                |
|  +20.2% |   +33 |   0.7% → 0.8% |      163 → 196 | `AbstractSpawnStrategy.getInputMapping` |
|  +19.9% |   +32 |   0.7% → 0.8% |      161 → 193 | `sandbox.verifyPostCondition`           |
|  +19.9% |   +32 |   0.7% → 0.8% |      161 → 193 | `sandbox.copyOutputs`                   |
|  +19.3% |   +31 |   0.7% → 0.8% |      161 → 192 | `sandbox.delete`                        |
|  +12.5% |   +27 |   0.9% → 1.0% |      216 → 243 | `16x various events`                    |
|  +14.9% |   +26 |   0.7% → 0.8% |      174 → 200 | `sandbox.createDirectories`             |
|  +12.8% |   +23 |   0.8% → 0.9% |      180 → 203 | `sandbox.createInputs`                  |
|  +12.4% |   +22 |          0.8% |      177 → 199 | `sandbox.populateInputsAndDirsToCreate` |
|  +16.8% |   +18 |          0.5% |      107 → 125 | `discoverInputs`                        |
|  +43.3% |   +13 |   0.1% → 0.2% |        30 → 43 | `<toplevel>`                            |
|   +5.1% |   +13 |          1.1% |      255 → 268 | `sandbox.filterInputsAndDirsToCreate`   |
| +162.5% |   +13 |  <0.1% → 0.1% |         8 → 21 | `13x various events`                    |
|   +1.2% |   +10 |          3.5% |      823 → 833 | `trashPath.deleteTree`                  |
|   +4.9% |    +6 |          0.5% |      123 → 129 | `35x various events`                    |
|  +23.8% |    +5 |          0.1% |        21 → 26 | `an initializer`                        |
|  +11.4% |    +5 |          0.2% |        44 → 49 | `4x trashPath.deleteTree`               |

##### Compilation

|  Change | Delta |             % |          Count | Span                                                                               |
| ------: | ----: | ------------: | -------------: | ---------------------------------------------------------------------------------- |
|   +1.7% |  +173 | 42.4% → 43.1% | 9,983 → 10,156 | `Worker metrics collection`                                                        |
|   +6.8% |   +48 |   3.0% → 3.2% |      707 → 755 | `subprocess.run`                                                                   |
|   +5.4% |   +39 |   3.1% → 3.2% |      721 → 760 | `Resources acquired`                                                               |
|  +20.2% |   +33 |   0.7% → 0.8% |      163 → 196 | `context.prefetchInputs`                                                           |
|  +20.2% |   +33 |   0.7% → 0.8% |      163 → 196 | `AbstractSpawnStrategy.getInputMapping`                                            |
|  +16.8% |   +18 |          0.5% |      107 → 125 | `discoverInputs`                                                                   |
|   +6.3% |    +2 |          0.1% |        32 → 34 | `Symlinking virtual headers for //src/google/protobuf:protobuf [for tool]`         |
|   +6.3% |    +2 |          0.1% |        32 → 34 | `Symlinking virtual headers for //src/google/protobuf:protobuf`                    |
|     new |    +2 |  0.0% → <0.1% |          0 → 2 | `Symlinking virtual headers for //src/google/protobuf/util:differencer [for tool]` |
|     new |    +2 |  0.0% → <0.1% |          0 → 2 | `Symlinking virtual headers for //src/google/protobuf/util:differencer`            |
|   +7.7% |    +1 |          0.1% |        13 → 14 | `discovery`                                                                        |
|  +25.0% |    +1 |         <0.1% |          4 → 5 | `Symlinking virtual headers for //src/google/protobuf/compiler/java/full:full`     |
| +100.0% |    +1 |         <0.1% |          1 → 2 | `Compiling upb/wire/decode.c [for tool]`                                           |
| +100.0% |    +1 |         <0.1% |          1 → 2 | `Compiling src/google/protobuf/micro_string.cc [for tool]`                         |
| +100.0% |    +1 |         <0.1% |          1 → 2 | `Compiling src/google/protobuf/micro_string.cc`                                    |
| +100.0% |    +1 |         <0.1% |          1 → 2 | `Compiling src/google/protobuf/json_enumvalue_options.pb.cc`                       |
|     new |    +1 |  0.0% → <0.1% |          0 → 1 | `evaluate module file: rules_python@2.3.0`                                         |
|     new |    +1 |  0.0% → <0.1% |          0 → 1 | `compute repo spec: package_metadata@0.0.7`                                        |
|     new |    +1 |  0.0% → <0.1% |          0 → 1 | `compute repo spec: rules_python@2.3.0`                                            |
|     new |    +1 |  0.0% → <0.1% |          0 → 1 | `evaluate module file: toml.bzl@0.4.1`                                             |

##### Other

|  Change | Delta |            % |     Count | Span                            |
| ------: | ----: | -----------: | --------: | ------------------------------- |
|  +12.5% |   +27 |  0.9% → 1.0% | 216 → 243 | `16x various events`            |
| +162.5% |   +13 | <0.1% → 0.1% |    8 → 21 | `13x various events`            |
|   +4.9% |    +6 |         0.5% | 123 → 129 | `35x various events`            |
|   +7.0% |    +3 |         0.2% |   43 → 46 | `12x various events`            |
| +150.0% |    +3 |        <0.1% |     2 → 5 | `74x various events`            |
| +300.0% |    +3 |        <0.1% |     1 → 4 | `26x various events`            |
|  +10.5% |    +2 |         0.1% |   19 → 21 | `ParallelEvaluator.eval`        |
|   +9.5% |    +2 |         0.1% |   21 → 23 | `7x various events`             |
|  +25.0% |    +2 |        <0.1% |    8 → 10 | `36x various events`            |
|  +50.0% |    +2 |        <0.1% |     4 → 6 | `34x various events`            |
|  +66.7% |    +2 |        <0.1% |     3 → 5 | `28x various events`            |
|     new |    +2 | 0.0% → <0.1% |     0 → 2 | `24x various events`            |
|     new |    +2 | 0.0% → <0.1% |     0 → 2 | `75x various events`            |
|   +8.3% |    +1 |         0.1% |   12 → 13 | `Parallel Evaluator evaluation` |
| +100.0% |    +1 |        <0.1% |     1 → 2 | `33x various events`            |
|     new |    +1 | 0.0% → <0.1% |     0 → 1 | `71x various events`            |
|     new |    +1 | 0.0% → <0.1% |     0 → 1 | `119x various events`           |
|     new |    +1 | 0.0% → <0.1% |     0 → 1 | `113x various events`           |
|     new |    +1 | 0.0% → <0.1% |     0 → 1 | `47x various events`            |
|     new |    +1 | 0.0% → <0.1% |     0 → 1 | `457x various events`           |

##### I/O

|  Change | Delta |            % |     Count | Span                                                                             |
| ------: | ----: | -----------: | --------: | -------------------------------------------------------------------------------- |
|  +19.9% |   +32 |  0.7% → 0.8% | 161 → 193 | `sandbox.verifyPostCondition`                                                    |
|  +19.9% |   +32 |  0.7% → 0.8% | 161 → 193 | `sandbox.copyOutputs`                                                            |
|  +19.3% |   +31 |  0.7% → 0.8% | 161 → 192 | `sandbox.delete`                                                                 |
|  +14.9% |   +26 |  0.7% → 0.8% | 174 → 200 | `sandbox.createDirectories`                                                      |
|  +12.8% |   +23 |  0.8% → 0.9% | 180 → 203 | `sandbox.createInputs`                                                           |
|  +12.4% |   +22 |         0.8% | 177 → 199 | `sandbox.populateInputsAndDirsToCreate`                                          |
|   +5.1% |   +13 |         1.1% | 255 → 268 | `sandbox.filterInputsAndDirsToCreate`                                            |
|   +1.2% |   +10 |         3.5% | 823 → 833 | `trashPath.deleteTree`                                                           |
|  +11.4% |    +5 |         0.2% |   44 → 49 | `4x trashPath.deleteTree`                                                        |
|     new |    +3 | 0.0% → <0.1% |     0 → 3 | `fetching: repository @@toml.bzl+`                                               |
|  +20.0% |    +2 | <0.1% → 0.1% |   10 → 12 | `glob`                                                                           |
|     new |    +2 | 0.0% → <0.1% |     0 → 2 | `fetch module file: rules_python@2.3.0`                                          |
|     new |    +2 | 0.0% → <0.1% |     0 → 2 | `@@+proto_bazel_features+proto_bazel_features`                                   |
|     new |    +2 | 0.0% → <0.1% |     0 → 2 | `@@toml.bzl+`                                                                    |
|     new |    +2 | 0.0% → <0.1% |     0 → 2 | `24x trashPath.deleteTree`                                                       |
| +100.0% |    +1 |        <0.1% |     1 → 2 | `fetch module file: abseil-cpp@20250814.1`                                       |
|   +0.3% |    +1 |         1.2% | 287 → 288 | `sandbox.createFileSystem`                                                       |
|  +20.0% |    +1 |        <0.1% |     5 → 6 | `12x trashPath.deleteTree`                                                       |
|  +50.0% |    +1 |        <0.1% |     2 → 3 | `16x trashPath.deleteTree`                                                       |
|     new |    +1 | 0.0% → <0.1% |     0 → 1 | `download file: https://bcr.bazel.build/modules/rules_python/2.3.0/MODULE.bazel` |

#### Improvements

Thread spans with the largest decrease in occurrences recorded. Categories account for at least 1.0% of self time on the base or the current side.

| Change | Delta |            % |         Count | Span                                                                          |
| -----: | ----: | -----------: | ------------: | ----------------------------------------------------------------------------- |
|  -4.9% |   -28 |  2.4% → 2.3% |     569 → 541 | `actuallyCompleteAction`                                                      |
|  -4.6% |   -26 |  2.4% → 2.3% |     564 → 538 | `checkOutputs`                                                                |
|  -4.6% |   -26 |  2.4% → 2.3% |     560 → 534 | `outputService.finalizeAction`                                                |
|  -4.4% |   -25 |  2.4% → 2.3% |     566 → 541 | `action.prepare`                                                              |
|  -4.4% |   -25 |  2.4% → 2.3% |     564 → 539 | `postprocessing.run`                                                          |
| -19.7% |   -24 |  0.5% → 0.4% |      122 → 98 | `proxy`                                                                       |
| -20.3% |   -24 |  0.5% → 0.4% |      118 → 94 | `_cc_library_impl`                                                            |
| -51.2% |   -22 |  0.2% → 0.1% |       43 → 21 | `3x trashPath.deleteTree`                                                     |
|  -1.9% |   -21 |  4.8% → 4.7% | 1,127 → 1,106 | `Action.execute`                                                              |
| -19.4% |   -19 |  0.4% → 0.3% |       98 → 79 | `2x various events`                                                           |
| -42.9% |   -15 |         0.1% |       35 → 20 | `15x various events`                                                          |
| -55.6% |   -15 |         0.1% |       27 → 12 | `create_cc_link_actions`                                                      |
| -48.3% |   -14 |         0.1% |       29 → 15 | `_create_linking_context_from_compilation_outputs`                            |
| -46.4% |   -13 |         0.1% |       28 → 15 | `create_linking_context_from_compilation_outputs`                             |
| -11.7% |   -11 |         0.4% |       94 → 83 | `2x trashPath.deleteTree`                                                     |
| -76.9% |   -10 | 0.1% → <0.1% |        13 → 3 | `_create_no_pic_and_pic_static_libs_actions`                                  |
| -58.8% |   -10 | 0.1% → <0.1% |        17 → 7 | `Symlinking virtual headers for //src/google/protobuf/compiler/csharp:csharp` |
| -64.3% |    -9 | 0.1% → <0.1% |        14 → 5 | `Symlinking virtual headers for //src/google/protobuf/compiler/cpp:cpp`       |
| -53.3% |    -8 | 0.1% → <0.1% |        15 → 7 | `execute`                                                                     |
| -72.7% |    -8 |        <0.1% |        11 → 3 | `_create_action_for_static_library`                                           |

##### Compilation

|  Change | Delta |            % |         Count | Span                                                                            |
| ------: | ----: | -----------: | ------------: | ------------------------------------------------------------------------------- |
|   -4.9% |   -28 |  2.4% → 2.3% |     569 → 541 | `actuallyCompleteAction`                                                        |
|   -4.6% |   -26 |  2.4% → 2.3% |     564 → 538 | `checkOutputs`                                                                  |
|   -4.6% |   -26 |  2.4% → 2.3% |     560 → 534 | `outputService.finalizeAction`                                                  |
|   -4.4% |   -25 |  2.4% → 2.3% |     566 → 541 | `action.prepare`                                                                |
|   -4.4% |   -25 |  2.4% → 2.3% |     564 → 539 | `postprocessing.run`                                                            |
|   -1.9% |   -21 |  4.8% → 4.7% | 1,127 → 1,106 | `Action.execute`                                                                |
|  -58.8% |   -10 | 0.1% → <0.1% |        17 → 7 | `Symlinking virtual headers for //src/google/protobuf/compiler/csharp:csharp`   |
|  -64.3% |    -9 | 0.1% → <0.1% |        14 → 5 | `Symlinking virtual headers for //src/google/protobuf/compiler/cpp:cpp`         |
|  -18.2% |    -6 |         0.1% |       33 → 27 | `Symlinking virtual headers for //src/google/protobuf:protobuf_lite [for tool]` |
|  -18.2% |    -6 |         0.1% |       33 → 27 | `Symlinking virtual headers for //src/google/protobuf:protobuf_lite`            |
| removed |    -4 | <0.1% → 0.0% |         4 → 0 | `Symlinking virtual headers for //src/google/protobuf:arena [for tool]`         |
| removed |    -4 | <0.1% → 0.0% |         4 → 0 | `Symlinking virtual headers for //src/google/protobuf:arena`                    |
| removed |    -3 | <0.1% → 0.0% |         3 → 0 | `Symlinking virtual headers for //src/google/protobuf:port`                     |
| removed |    -3 | <0.1% → 0.0% |         3 → 0 | `Symlinking virtual headers for //src/google/protobuf:port [for tool]`          |
| removed |    -2 | <0.1% → 0.0% |         2 → 0 | `Symlinking virtual headers for //src/google/protobuf:os_macros`                |
| removed |    -2 | <0.1% → 0.0% |         2 → 0 | `Symlinking virtual headers for //src/google/protobuf:os_macros [for tool]`     |
| removed |    -1 | <0.1% → 0.0% |         1 → 0 | `getting yanked versions: rules_buf`                                            |
| removed |    -1 | <0.1% → 0.0% |         1 → 0 | `evaluate module file: rules_apple@3.16.0`                                      |
| removed |    -1 | <0.1% → 0.0% |         1 → 0 | `compute repo spec: package_metadata@0.0.5`                                     |
| removed |    -1 | <0.1% → 0.0% |         1 → 0 | `evaluate module file: bazel_features@1.33.0`                                   |

##### Other

|  Change | Delta |            % |   Count | Span                  |
| ------: | ----: | -----------: | ------: | --------------------- |
|  -19.4% |   -19 |  0.4% → 0.3% | 98 → 79 | `2x various events`   |
|  -42.9% |   -15 |         0.1% | 35 → 20 | `15x various events`  |
|  -53.3% |    -8 | 0.1% → <0.1% |  15 → 7 | `execute`             |
|  -25.9% |    -7 |         0.1% | 27 → 20 | `4x various events`   |
|  -26.3% |    -5 |         0.1% | 19 → 14 | `9x various events`   |
|   -5.1% |    -4 |         0.3% | 78 → 74 | `3x various events`   |
|  -66.7% |    -4 |        <0.1% |   6 → 2 | `11x various events`  |
|  -30.0% |    -3 |        <0.1% |  10 → 7 | `6x various events`   |
|  -21.4% |    -3 | 0.1% → <0.1% | 14 → 11 | `5x various events`   |
|  -30.0% |    -3 |        <0.1% |  10 → 7 | `8x various events`   |
|  -33.3% |    -2 |        <0.1% |   6 → 4 | `10x various events`  |
|  -40.0% |    -2 |        <0.1% |   5 → 3 | `14x various events`  |
| removed |    -2 | <0.1% → 0.0% |   2 → 0 | `19x various events`  |
|  -50.0% |    -1 |        <0.1% |   2 → 1 | `18x various events`  |
|  -25.0% |    -1 |        <0.1% |   4 → 3 | `32x various events`  |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `114x various events` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `212x various events` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `172x various events` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `52x various events`  |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `191x various events` |

##### I/O

|  Change | Delta |            % |   Count | Span                                                         |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------ |
|  -51.2% |   -22 |  0.2% → 0.1% | 43 → 21 | `3x trashPath.deleteTree`                                    |
|  -11.7% |   -11 |         0.4% | 94 → 83 | `2x trashPath.deleteTree`                                    |
|  -70.0% |    -7 |        <0.1% |  10 → 3 | `10x trashPath.deleteTree`                                   |
|  -54.5% |    -6 |        <0.1% |  11 → 5 | `9x trashPath.deleteTree`                                    |
|  -27.8% |    -5 |         0.1% | 18 → 13 | `download`                                                   |
|  -20.0% |    -5 |         0.1% | 25 → 20 | `5x trashPath.deleteTree`                                    |
| removed |    -5 | <0.1% → 0.0% |   5 → 0 | `20x trashPath.deleteTree`                                   |
|  -55.6% |    -5 |        <0.1% |   9 → 4 | `14x trashPath.deleteTree`                                   |
|  -71.4% |    -5 |        <0.1% |   7 → 2 | `11x trashPath.deleteTree`                                   |
|  -23.8% |    -5 |         0.1% | 21 → 16 | `6x trashPath.deleteTree`                                    |
| removed |    -4 | <0.1% → 0.0% |   4 → 0 | `fetching: repository @@rules_buf++buf+rules_buf_toolchains` |
| removed |    -3 | <0.1% → 0.0% |   3 → 0 | `fetch module file: com_google_protobuf_previous_release@_`  |
| removed |    -3 | <0.1% → 0.0% |   3 → 0 | `@@com_google_protobuf_previous_release+`                    |
|  -60.0% |    -3 |        <0.1% |   5 → 2 | `13x trashPath.deleteTree`                                   |
|  -27.3% |    -3 |        <0.1% |  11 → 8 | `8x trashPath.deleteTree`                                    |
|  -75.0% |    -3 |        <0.1% |   4 → 1 | `15x trashPath.deleteTree`                                   |
| removed |    -2 | <0.1% → 0.0% |   2 → 0 | `fetch module file: bazel_features@1.33.0`                   |
| removed |    -2 | <0.1% → 0.0% |   2 → 0 | `fetch module file: rules_buf@0.3.0`                         |
|  -50.0% |    -2 |        <0.1% |   4 → 2 | `@@+local_runtime_toolchains_repo+local_toolchains`          |
| removed |    -2 | <0.1% → 0.0% |   2 → 0 | `@@rules_buf++buf+rules_buf_toolchains`                      |

## Longest async spans

Spans of operations that stay pending while threads do other work. Async spans overlap one another, so their times can sum to more than the trace's duration.

### Elapsed time

#### Regressions

Async spans with the largest increase in time elapsed from start to end.

| Change |       Delta |            Time | Count |            Mean |             Max | Span                                                                                        |
| -----: | ----------: | --------------: | ----: | --------------: | --------------: | ------------------------------------------------------------------------------------------- |
|    new | +9m 11.642s | 0ms → 9m 11.64s | 0 → 1 | 0ms → 9m 11.64s | 0ms → 9m 11.64s | `action 'Compiling src/google/protobuf/descriptor.cc [for tool]'`                           |
|    new |    +18.345s |    0ms → 18.34s | 0 → 1 |    0ms → 18.34s |    0ms → 18.34s | `action 'Compiling src/google/protobuf/compiler/rust/generator.cc'`                         |
|    new |     +5.933s |     0ms → 5.93s | 0 → 1 |     0ms → 5.93s |     0ms → 5.93s | `action 'Linking upb_generator/minitable/protoc-gen-upb_minitable_stage0 [for tool]'`       |
|    new |     +2.634s |     0ms → 2.63s | 0 → 1 |     0ms → 2.63s |     0ms → 2.63s | `runfiles for //upb_generator/minitable:protoc-gen-upb_minitable_stage0`                    |
|    new |   +312.93ms |   0ms → 312.9ms | 0 → 1 |   0ms → 312.9ms |   0ms → 312.9ms | `action 'Linking src/google/protobuf/libprotobuf.a [for tool]'`                             |
|    new |   +151.52ms |   0ms → 151.5ms | 0 → 1 |   0ms → 151.5ms |   0ms → 151.5ms | `action 'Executing genrule //upb/reflection:gen_descriptor_upb_proto_upb_minitable_stage1'` |
|    new |    +85.41ms |    0ms → 85.4ms | 0 → 1 |    0ms → 85.4ms |    0ms → 85.4ms | `action 'Linking src/google/protobuf/compiler/rust/librust_stage1.a'`                       |
|    new |    +45.15ms |    0ms → 45.1ms | 0 → 1 |    0ms → 45.1ms |    0ms → 45.1ms | `action 'Symlinking virtual headers for //src/google/protobuf/io:io [for tool]'`            |

#### Improvements

Async spans with the largest decrease in time elapsed from start to end.

|  Change |       Delta |            Time | Count |            Mean |             Max | Span                                                                          |
| ------: | ----------: | --------------: | ----: | --------------: | --------------: | ----------------------------------------------------------------------------- |
| removed | -4m 26.537s | 4m 26.54s → 0ms | 1 → 0 | 4m 26.54s → 0ms | 4m 26.54s → 0ms | `action 'Compiling src/google/protobuf/text_format.cc'`                       |
| removed |     -5.060s |     5.06s → 0ms | 1 → 0 |     5.06s → 0ms |     5.06s → 0ms | `action 'Linking src/google/protobuf/libprotobuf.a'`                          |
|  -23.3% |     -4.134s | 17.76s → 13.63s |     1 | 17.76s → 13.63s | 17.76s → 13.63s | `action 'Linking protoc'`                                                     |
| removed |    -18.46ms |    18.5ms → 0ms | 1 → 0 |    18.5ms → 0ms |    18.5ms → 0ms | `action 'Symlinking virtual headers for //src/google/protobuf:arena_cleanup'` |
|  -59.5% |     -6.17ms |  10.4ms → 4.2ms |     1 |  10.4ms → 4.2ms |  10.4ms → 4.2ms | `runfiles for //:protoc`                                                      |

#### Threads

Threads with the largest change in contribution to each span's elapsed time.

##### `action 'Compiling src/google/protobuf/descriptor.cc [for tool]'`

| Change |       Delta |             % |            Time | Count |            Mean |             Max | Thread          |
| -----: | ----------: | ------------: | --------------: | ----: | --------------: | --------------: | --------------- |
|    new | +9m 11.642s | 0.0% → 100.0% | 0ms → 9m 11.64s | 0 → 1 | 0ms → 9m 11.64s | 0ms → 9m 11.64s | `Critical Path` |

##### `action 'Compiling src/google/protobuf/compiler/rust/generator.cc'`

| Change |    Delta |             % |         Time | Count |         Mean |          Max | Thread          |
| -----: | -------: | ------------: | -----------: | ----: | -----------: | -----------: | --------------- |
|    new | +18.345s | 0.0% → 100.0% | 0ms → 18.34s | 0 → 1 | 0ms → 18.34s | 0ms → 18.34s | `Critical Path` |

##### `action 'Linking upb_generator/minitable/protoc-gen-upb_minitable_stage0 [for tool]'`

| Change |   Delta |             % |        Time | Count |        Mean |         Max | Thread          |
| -----: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | --------------- |
|    new | +5.933s | 0.0% → 100.0% | 0ms → 5.93s | 0 → 1 | 0ms → 5.93s | 0ms → 5.93s | `Critical Path` |

##### `runfiles for //upb_generator/minitable:protoc-gen-upb_minitable_stage0`

| Change |   Delta |             % |        Time | Count |        Mean |         Max | Thread          |
| -----: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | --------------- |
|    new | +2.634s | 0.0% → 100.0% | 0ms → 2.63s | 0 → 1 | 0ms → 2.63s | 0ms → 2.63s | `Critical Path` |

##### `action 'Linking src/google/protobuf/libprotobuf.a [for tool]'`

| Change |     Delta |             % |          Time | Count |          Mean |           Max | Thread          |
| -----: | --------: | ------------: | ------------: | ----: | ------------: | ------------: | --------------- |
|    new | +312.93ms | 0.0% → 100.0% | 0ms → 312.9ms | 0 → 1 | 0ms → 312.9ms | 0ms → 312.9ms | `Critical Path` |

##### `action 'Executing genrule //upb/reflection:gen_descriptor_upb_proto_upb_minitable_stage1'`

| Change |     Delta |             % |          Time | Count |          Mean |           Max | Thread          |
| -----: | --------: | ------------: | ------------: | ----: | ------------: | ------------: | --------------- |
|    new | +151.52ms | 0.0% → 100.0% | 0ms → 151.5ms | 0 → 1 | 0ms → 151.5ms | 0ms → 151.5ms | `Critical Path` |

##### `action 'Linking src/google/protobuf/compiler/rust/librust_stage1.a'`

| Change |    Delta |             % |         Time | Count |         Mean |          Max | Thread          |
| -----: | -------: | ------------: | -----------: | ----: | -----------: | -----------: | --------------- |
|    new | +85.41ms | 0.0% → 100.0% | 0ms → 85.4ms | 0 → 1 | 0ms → 85.4ms | 0ms → 85.4ms | `Critical Path` |

##### `action 'Symlinking virtual headers for //src/google/protobuf/io:io [for tool]'`

| Change |    Delta |             % |         Time | Count |         Mean |          Max | Thread          |
| -----: | -------: | ------------: | -----------: | ----: | -----------: | -----------: | --------------- |
|    new | +45.15ms | 0.0% → 100.0% | 0ms → 45.1ms | 0 → 1 | 0ms → 45.1ms | 0ms → 45.1ms | `Critical Path` |

##### `action 'Compiling src/google/protobuf/text_format.cc'`

|  Change |       Delta |             % |            Time | Count |            Mean |             Max | Thread          |
| ------: | ----------: | ------------: | --------------: | ----: | --------------: | --------------: | --------------- |
| removed | -4m 26.537s | 100.0% → 0.0% | 4m 26.54s → 0ms | 1 → 0 | 4m 26.54s → 0ms | 4m 26.54s → 0ms | `Critical Path` |

##### `action 'Linking src/google/protobuf/libprotobuf.a'`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Thread          |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | --------------- |
| removed | -5.060s | 100.0% → 0.0% | 5.06s → 0ms | 1 → 0 | 5.06s → 0ms | 5.06s → 0ms | `Critical Path` |

##### `action 'Linking protoc'`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Thread          |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | --------------- |
| -23.3% | -4.134s | 100.0% | 17.76s → 13.63s |     1 | 17.76s → 13.63s | 17.76s → 13.63s | `Critical Path` |

##### `action 'Symlinking virtual headers for //src/google/protobuf:arena_cleanup'`

|  Change |    Delta |             % |         Time | Count |         Mean |          Max | Thread          |
| ------: | -------: | ------------: | -----------: | ----: | -----------: | -----------: | --------------- |
| removed | -18.46ms | 100.0% → 0.0% | 18.5ms → 0ms | 1 → 0 | 18.5ms → 0ms | 18.5ms → 0ms | `Critical Path` |

##### `runfiles for //:protoc`

| Change |   Delta |      % |           Time | Count |           Mean |            Max | Thread          |
| -----: | ------: | -----: | -------------: | ----: | -------------: | -------------: | --------------- |
| -59.5% | -6.17ms | 100.0% | 10.4ms → 4.2ms |     1 | 10.4ms → 4.2ms | 10.4ms → 4.2ms | `Critical Path` |

### Count

#### Regressions

Async spans with the largest increase in occurrences recorded.

| Change | Delta |            % | Count | Span                                                                                        |
| -----: | ----: | -----------: | ----: | ------------------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 10.0% | 0 → 1 | `action 'Symlinking virtual headers for //src/google/protobuf/io:io [for tool]'`            |
|    new |    +1 | 0.0% → 10.0% | 0 → 1 | `action 'Compiling src/google/protobuf/descriptor.cc [for tool]'`                           |
|    new |    +1 | 0.0% → 10.0% | 0 → 1 | `action 'Linking src/google/protobuf/libprotobuf.a [for tool]'`                             |
|    new |    +1 | 0.0% → 10.0% | 0 → 1 | `action 'Linking upb_generator/minitable/protoc-gen-upb_minitable_stage0 [for tool]'`       |
|    new |    +1 | 0.0% → 10.0% | 0 → 1 | `runfiles for //upb_generator/minitable:protoc-gen-upb_minitable_stage0`                    |
|    new |    +1 | 0.0% → 10.0% | 0 → 1 | `action 'Executing genrule //upb/reflection:gen_descriptor_upb_proto_upb_minitable_stage1'` |
|    new |    +1 | 0.0% → 10.0% | 0 → 1 | `action 'Compiling src/google/protobuf/compiler/rust/generator.cc'`                         |
|    new |    +1 | 0.0% → 10.0% | 0 → 1 | `action 'Linking src/google/protobuf/compiler/rust/librust_stage1.a'`                       |

#### Improvements

Async spans with the largest decrease in occurrences recorded.

|  Change | Delta |            % | Count | Span                                                                          |
| ------: | ----: | -----------: | ----: | ----------------------------------------------------------------------------- |
| removed |    -1 | 20.0% → 0.0% | 1 → 0 | `action 'Symlinking virtual headers for //src/google/protobuf:arena_cleanup'` |
| removed |    -1 | 20.0% → 0.0% | 1 → 0 | `action 'Compiling src/google/protobuf/text_format.cc'`                       |
| removed |    -1 | 20.0% → 0.0% | 1 → 0 | `action 'Linking src/google/protobuf/libprotobuf.a'`                          |

## Most frequent instants

### Count

No instant differed in occurrences recorded.

## Gauges

Gauges with the largest relative change in their last reading. Means are weighted by how long each level lasted.

| Gauge                             | Change |        Delta |        Readings |                                         Min |                Mean |                                             Max |               First |                Last | Trend                                         |
| --------------------------------- | -----: | -----------: | --------------: | ------------------------------------------: | ------------------: | ----------------------------------------------: | ------------------: | ------------------: | --------------------------------------------- |
| `CPU usage (total)`               | -56.7% |       -0.645 |   2,342 → 2,386 |   1.138 at 39m 11.66s → 0.493 at 39m 55.11s |       9.435 → 9.356 |             10 at 18m 19.66s → 10 at 22m 41.11s |       2.981 → 4.379 |       1.138 → 0.493 | `████████████████████`                        |
| `Memory usage (Bazel)`            | +35.4% |  +21.878 MiB |   2,342 → 2,386 | 61.8 MiB at 39m 11.66s → 70.9 MiB at 10.11s |   240 MiB → 246 MiB |     395 MiB at 3m 49.66s → 438 MiB at 9m 41.11s | 71.8 MiB → 70.9 MiB | 61.8 MiB → 83.7 MiB | `▇▇▆▇▇▇▄▄▄▄▄▄▄▄▄▄▄▄▅▄ → ██▆▆█▄▄▄▄▄▄▄▄▄▄▄▄▅▆▄` |
| `Memory usage (total)`            | -22.2% | -227.862 MiB |   2,342 → 2,386 | 1 GiB at 39m 11.66s → 801 MiB at 39m 55.11s | 5.75 GiB → 5.71 GiB | 7.33 GiB at 16m 22.66s → 7.32 GiB at 16m 22.11s | 1.43 GiB → 1.42 GiB |     1 GiB → 801 MiB | `▄▆▇█▇▇▇██▇▇█████▇▇▇█ → ▄▆▇█▇▇▇██▇▇████▇▇▇█▆` |
| `CPU usage (Bazel)`               | -13.0% |       -0.062 |   2,342 → 2,386 |             0 at 6m 31.66s → 0 at 7m 11.11s |       0.242 → 0.208 |               5.038 at 50.66s → 6.264 at 42.11s |       2.325 → 2.625 |       0.476 → 0.414 | `▇▂▃▂▂▃▃▃▃▃▂▃▃▃▂▂▃▂▂▂ → █▂▃▂▂▃▂▂▂▂▂▂▂▂▃▃▂▂▂▄` |
| `System load average`             |  +5.7% |       +0.186 |   2,342 → 2,386 |    3.254 at 39m 11.66s → 3.44 at 39m 55.11s |     15.643 → 15.553 |       22.854 at 6m 51.66s → 22.854 at 6m 50.11s |        6.35 → 6.344 |        3.254 → 3.44 | `▄▅▆█▇▇▇▆▆▅▅▆▇▇▆▆▆▅▅▆ → ▄▅▆█▇▇▇▆▅▅▅▆▇▆▅▆▆▅▆▆` |
| `action count action`             |      — |            0 | 11,582 → 11,796 |                   0 at 35.75s → 0 at 36.88s |       4.866 → 4.885 |                       5 at 57.55s → 5 at 50.88s |         0.3 → 0.475 |                   0 | `████████████████████`                        |
| `action count local action cache` |      — |            0 | 11,582 → 11,796 |                   0 at 35.55s → 0 at 36.48s |                   0 |        0.175 at 31m 13.95s → 0.31 at 31m 49.08s |                   0 |                   0 | `▁▁▁▁▂▁▁▁▄▁▁▂▁▄▁▅▁▁▁▁ → ▃▂▂▁▃▁▁▄▁▁▁▆▁▆▁█▁▁▄▃` |
| `action count (local)`            |      — |            0 | 11,473 → 11,731 |           0 at 39m 10.95s → 0 at 39m 55.28s |       4.883 → 4.887 |                       5 at 57.55s → 5 at 54.88s |        4.77 → 0.785 |                   0 | `████████████████████`                        |
| `Network Up usage (total)`        |      — |            0 |   2,339 → 2,383 |                   0 at 18.66s → 0 at 17.11s |       0.002 → 0.001 |               0.351 at 23.66s → 0.391 at 21.11s |       0.134 → 0.009 |                   0 | `▇▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁ → █▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁` |
| `Network Down usage (total)`      |      — |            0 |   2,342 → 2,386 |                   0 at 12.66s → 0 at 12.11s |       0.503 → 0.249 |           195.152 at 40.66s → 212.395 at 39.11s |           0 → 0.001 |                   0 | `▇▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁ → █▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁` |
