# Trace

Recorded 163,185 events over 6.30s.

| Category    |     % |    Time |  Count |
| ----------- | ----: | ------: | -----: |
| Compilation | 91.7% |   5.77s | 73,412 |
| Parsing     |  4.6% | 288.8ms | 89,773 |

## Threads

Threads with the most time in spans.

|     % |  Time |   Count | Thread      |
| ----: | ----: | ------: | ----------- |
| 96.2% | 6.06s | 163,093 | `(unnamed)` |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

Thread spans with the most time, excluding child spans.

|     % |    Time |  Count |    Mean |     Max | Span                              |
| ----: | ------: | -----: | ------: | ------: | --------------------------------- |
| 49.8% |   3.14s |     14 | 224.2ms |   3.13s | `TerserPlugin`                    |
| 20.9% |   1.32s |      3 | 438.6ms |   1.32s | `EntryPlugin`                     |
|  9.4% | 593.9ms |     10 |  59.4ms | 593.0ms | `CssMinimizerPlugin`              |
|  3.5% | 218.8ms | 60,953 |   3.6µs |  16.5ms | `JavascriptParser`                |
|  3.1% | 193.6ms |     32 |   6.0ms |  63.4ms | `NormalModuleFactory`             |
|  2.0% | 125.0ms |      5 |  25.0ms | 124.4ms | `HtmlWebpackPlugin`               |
|  1.2% |  74.1ms | 27,829 |   2.7µs |  10.0ms | `InnerGraphPlugin`                |
|  0.7% |  46.3ms |     10 |   4.6ms |  44.7ms | `SourceMapDevToolPlugin`          |
|  0.6% |  36.7ms |    122 |   0.3ms |  27.3ms | `HtmlModulesPlugin`               |
|  0.6% |  35.3ms | 20,053 |   1.8µs |   5.2ms | `SideEffectsFlagPlugin`           |
|  0.5% |  30.0ms |  7,754 |   3.9µs |   4.9ms | `ESMImportDependencyParserPlugin` |
|  0.4% |  26.1ms |      3 |   8.7ms |  26.0ms | `CopyPlugin`                      |
|  0.4% |  25.7ms |  7,150 |   3.6µs |   3.7ms | `ConstPlugin`                     |
|  0.3% |  19.9ms | 16,079 |   1.2µs |   2.3ms | `ESMExportDependencyParserPlugin` |
|  0.3% |  17.4ms |      4 |   4.3ms |  16.4ms | `FlagDependencyUsagePlugin`       |
|  0.2% |  13.9ms |      4 |   3.5ms |  11.2ms | `FlagDependencyExportsPlugin`     |
|  0.2% |  11.9ms |     61 |   0.2ms |  10.6ms | `AssetModulesPlugin`              |
|  0.2% |  11.3ms |    137 |   0.1ms |   1.3ms | `JavascriptModulesPlugin`         |
|  0.1% |   8.8ms |      4 |   2.2ms |   7.7ms | `ModuleConcatenationPlugin`       |
|  0.1% |   8.8ms |  6,423 |   1.4µs |   1.4ms | `ImportMetaPlugin`                |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % |    Time |  Count |    Mean |     Max | Span                          |
| ----: | ------: | -----: | ------: | ------: | ----------------------------- |
| 49.8% |   3.14s |     14 | 224.2ms |   3.13s | `TerserPlugin`                |
| 20.9% |   1.32s |      3 | 438.6ms |   1.32s | `EntryPlugin`                 |
|  9.4% | 593.9ms |     10 |  59.4ms | 593.0ms | `CssMinimizerPlugin`          |
|  3.1% | 193.6ms |     32 |   6.0ms |  63.4ms | `NormalModuleFactory`         |
|  2.0% | 125.0ms |      5 |  25.0ms | 124.4ms | `HtmlWebpackPlugin`           |
|  1.2% |  74.1ms | 27,829 |   2.7µs |  10.0ms | `InnerGraphPlugin`            |
|  0.7% |  46.3ms |     10 |   4.6ms |  44.7ms | `SourceMapDevToolPlugin`      |
|  0.6% |  36.7ms |    122 |   0.3ms |  27.3ms | `HtmlModulesPlugin`           |
|  0.6% |  35.3ms | 20,053 |   1.8µs |   5.2ms | `SideEffectsFlagPlugin`       |
|  0.4% |  26.1ms |      3 |   8.7ms |  26.0ms | `CopyPlugin`                  |
|  0.4% |  25.7ms |  7,150 |   3.6µs |   3.7ms | `ConstPlugin`                 |
|  0.3% |  17.4ms |      4 |   4.3ms |  16.4ms | `FlagDependencyUsagePlugin`   |
|  0.2% |  13.9ms |      4 |   3.5ms |  11.2ms | `FlagDependencyExportsPlugin` |
|  0.2% |  11.9ms |     61 |   0.2ms |  10.6ms | `AssetModulesPlugin`          |
|  0.2% |  11.3ms |    137 |   0.1ms |   1.3ms | `JavascriptModulesPlugin`     |
|  0.1% |   8.8ms |      4 |   2.2ms |   7.7ms | `ModuleConcatenationPlugin`   |
|  0.1% |   8.8ms |  6,423 |   1.4µs |   1.4ms | `ImportMetaPlugin`            |
|  0.1% |   7.5ms |     41 |   0.2ms |   5.3ms | `UseStrictPlugin`             |
|  0.1% |   7.0ms |      2 |   3.5ms |   6.5ms | `SplitChunksPlugin`           |
|  0.1% |   6.7ms |      6 |   1.1ms |   5.9ms | `ESMModulesPlugin`            |

##### Parsing

|     % |    Time |  Count |   Mean |    Max | Span                                      |
| ----: | ------: | -----: | -----: | -----: | ----------------------------------------- |
|  3.5% | 218.8ms | 60,953 |  3.6µs | 16.5ms | `JavascriptParser`                        |
|  0.5% |  30.0ms |  7,754 |  3.9µs |  4.9ms | `ESMImportDependencyParserPlugin`         |
|  0.3% |  19.9ms | 16,079 |  1.2µs |  2.3ms | `ESMExportDependencyParserPlugin`         |
|  0.1% |   7.4ms |    398 | 18.6µs |  1.0ms | `CommonJsExportsParserPlugin`             |
|  0.1% |   6.5ms |  2,941 |  2.2µs |  1.7ms | `ImportParserPlugin`                      |
| <0.1% |   2.2ms |  1,365 |  1.6µs |  0.3ms | `CommonJsImportsParserPlugin`             |
| <0.1% |   1.8ms |     72 | 25.2µs |  0.4ms | `URLParserPlugin`                         |
| <0.1% |   1.0ms |     35 | 29.3µs |  0.2ms | `ESMDetectionParserPlugin`                |
| <0.1% |   0.5ms |      1 |  0.5ms |  0.5ms | `AMDDefineDependencyParserPlugin`         |
| <0.1% |   0.4ms |      4 |  0.1ms |  0.4ms | `AMDRequireDependenciesBlockParserPlugin` |
| <0.1% |   0.3ms |    171 |  1.7µs |  0.1ms | `ESMTopLevelThisParserPlugin`             |

#### Parents

Parent spans with the largest contribution to each span's self time.

##### `TerserPlugin`

|     % |   Time | Count |   Mean |    Max | Parent                    |
| ----: | -----: | ----: | -----: | -----: | ------------------------- |
| 99.9% |  3.13s |     3 |  1.04s |  3.13s | `TerserPlugin`            |
| <0.1% | 45.0µs |     1 | 45.0µs | 45.0µs | `NormalModuleFactory`     |
| <0.1% | 36.0µs |     1 | 36.0µs | 36.0µs | `EntryPlugin`             |
| <0.1% | 30.0µs |     4 |  7.5µs | 17.0µs | `JavascriptModulesPlugin` |
| <0.1% | 14.0µs |     1 | 14.0µs | 14.0µs | `SourceMapDevToolPlugin`  |

##### `EntryPlugin`

|     % |  Time | Count |  Mean |   Max | Parent        |
| ----: | ----: | ----: | ----: | ----: | ------------- |
| <0.1% | 3.0µs |     1 | 3.0µs | 3.0µs | `EntryPlugin` |

##### `CssMinimizerPlugin`

|     % |    Time | Count |    Mean |     Max | Parent                   |
| ----: | ------: | ----: | ------: | ------: | ------------------------ |
| 99.9% | 593.5ms |     2 | 296.8ms | 593.0ms | `CssMinimizerPlugin`     |
| <0.1% |   0.1ms |     1 |   0.1ms |   0.1ms | `NormalModuleFactory`    |
| <0.1% |   0.1ms |     1 |   0.1ms |   0.1ms | `TerserPlugin`           |
| <0.1% |   0.1ms |     1 |   0.1ms |   0.1ms | `CopyPlugin`             |
| <0.1% |  33.0µs |     1 |  33.0µs |  33.0µs | `SourceMapDevToolPlugin` |

##### `JavascriptParser`

|     % |    Time |  Count |  Mean |    Max | Parent                            |
| ----: | ------: | -----: | ----: | -----: | --------------------------------- |
| 47.7% | 104.3ms | 30,450 | 3.4µs | 16.5ms | `JavascriptParser`                |
| 25.1% |  55.0ms | 19,880 | 2.8µs | 10.5ms | `EntryPlugin`                     |
| 24.1% |  52.8ms |  7,292 | 7.2µs | 15.1ms | `ConstPlugin`                     |
|  1.1% |   2.4ms |  1,126 | 2.2µs |  0.2ms | `InnerGraphPlugin`                |
|  1.1% |   2.3ms |  1,464 | 1.6µs |  0.1ms | `ESMImportDependencyParserPlugin` |

##### `NormalModuleFactory`

|     % |    Time | Count |  Mean |    Max | Parent                |
| ----: | ------: | ----: | ----: | -----: | --------------------- |
| 99.7% | 193.0ms |    24 | 8.0ms | 63.4ms | `NormalModuleFactory` |
|  0.3% |   0.6ms |     8 | 0.1ms |  0.3ms | `EntryPlugin`         |

##### `HtmlWebpackPlugin`

|     % |    Time | Count |   Mean |     Max | Parent                |
| ----: | ------: | ----: | -----: | ------: | --------------------- |
| 99.8% | 124.8ms |     2 | 62.4ms | 124.4ms | `HtmlWebpackPlugin`   |
| <0.1% |  45.0µs |     1 | 45.0µs |  45.0µs | `NormalModuleFactory` |

##### `InnerGraphPlugin`

|     % |   Time |  Count |   Mean |    Max | Parent                            |
| ----: | -----: | -----: | -----: | -----: | --------------------------------- |
| 73.6% | 54.5ms | 24,744 |  2.2µs | 10.0ms | `EntryPlugin`                     |
| 11.7% |  8.6ms |    482 | 17.9µs |  8.1ms | `CommonJsExportsParserPlugin`     |
|  3.4% |  2.5ms |    451 |  5.6µs |  0.4ms | `NormalModuleFactory`             |
|  3.2% |  2.4ms |  1,138 |  2.1µs |  0.2ms | `InnerGraphPlugin`                |
|  1.2% |  0.9ms |    989 |  0.9µs | 21.0µs | `ESMImportDependencyParserPlugin` |

##### `SourceMapDevToolPlugin`

|     % |   Time | Count |   Mean |    Max | Parent                   |
| ----: | -----: | ----: | -----: | -----: | ------------------------ |
| 99.0% | 45.8ms |     3 | 15.3ms | 44.7ms | `SourceMapDevToolPlugin` |
|  0.2% |  0.1ms |     1 |  0.1ms |  0.1ms | `CopyPlugin`             |
|  0.1% |  0.1ms |     1 |  0.1ms |  0.1ms | `HtmlWebpackPlugin`      |
|  0.1% | 46.0µs |     1 | 46.0µs | 46.0µs | `NormalModuleFactory`    |
| <0.1% | 17.0µs |     1 | 17.0µs | 17.0µs | `EntryPlugin`            |

##### `HtmlModulesPlugin`

|     % |   Time | Count |  Mean |    Max | Parent                |
| ----: | -----: | ----: | ----: | -----: | --------------------- |
| 96.5% | 35.5ms |    40 | 0.9ms | 27.3ms | `NormalModuleFactory` |
|  1.2% |  0.4ms |     2 | 0.2ms |  0.4ms | `HtmlModulesPlugin`   |
|  1.2% |  0.4ms |    72 | 6.0µs | 48.0µs | `EntryPlugin`         |

##### `SideEffectsFlagPlugin`

|     % |   Time |  Count |  Mean |    Max | Parent                            |
| ----: | -----: | -----: | ----: | -----: | --------------------------------- |
| 77.3% | 27.2ms | 17,913 | 1.5µs |  5.2ms | `EntryPlugin`                     |
|  7.7% |  2.7ms |    449 | 6.0µs |  0.3ms | `NormalModuleFactory`             |
|  2.8% |  1.0ms |    668 | 1.5µs |  0.2ms | `InnerGraphPlugin`                |
|  1.7% |  0.6ms |    701 | 0.8µs | 11.0µs | `ESMImportDependencyParserPlugin` |
|  0.8% |  0.3ms |    294 | 0.9µs | 18.0µs | `CommonJsExportsParserPlugin`     |

##### `ESMImportDependencyParserPlugin`

|     % |   Time | Count |  Mean |   Max | Parent                            |
| ----: | -----: | ----: | ----: | ----: | --------------------------------- |
| 77.3% | 23.2ms | 6,605 | 3.5µs | 4.9ms | `EntryPlugin`                     |
| 13.3% |  4.0ms |   422 | 9.5µs | 0.4ms | `ESMImportDependencyParserPlugin` |
|  7.8% |  2.3ms |   458 | 5.1µs | 0.6ms | `InnerGraphPlugin`                |
|  1.1% |  0.3ms |   108 | 3.2µs | 0.1ms | `NormalModuleFactory`             |
|  0.5% |  0.2ms |   156 | 1.0µs | 4.0µs | `CommonJsExportsParserPlugin`     |

##### `CopyPlugin`

|     % |   Time | Count |   Mean |    Max | Parent       |
| ----: | -----: | ----: | -----: | -----: | ------------ |
| 99.4% | 26.0ms |     1 | 26.0ms | 26.0ms | `CopyPlugin` |

##### `ConstPlugin`

|     % |   Time | Count |   Mean |    Max | Parent                            |
| ----: | -----: | ----: | -----: | -----: | --------------------------------- |
| 75.4% | 19.3ms | 6,341 |  3.0µs |  3.7ms | `EntryPlugin`                     |
| 16.0% |  4.1ms |   304 | 13.5µs |  3.5ms | `ESMImportDependencyParserPlugin` |
|  4.6% |  1.2ms |    82 | 14.4µs |  0.3ms | `NormalModuleFactory`             |
|  2.5% |  0.6ms |   261 |  2.4µs | 44.0µs | `InnerGraphPlugin`                |
|  1.0% |  0.3ms |   157 |  1.7µs |  8.0µs | `CommonJsExportsParserPlugin`     |

##### `ESMExportDependencyParserPlugin`

|     % |   Time |  Count |  Mean |   Max | Parent                            |
| ----: | -----: | -----: | ----: | ----: | --------------------------------- |
| 86.6% | 17.2ms | 14,512 | 1.2µs | 2.3ms | `EntryPlugin`                     |
|  7.3% |  1.5ms |    600 | 2.4µs | 1.0ms | `ESMImportDependencyParserPlugin` |
|  3.2% |  0.6ms |    238 | 2.7µs | 0.1ms | `NormalModuleFactory`             |
|  1.9% |  0.4ms |    479 | 0.8µs | 4.0µs | `InnerGraphPlugin`                |
|  1.0% |  0.2ms |    250 | 0.8µs | 3.0µs | `CommonJsExportsParserPlugin`     |

##### `FlagDependencyUsagePlugin`

|     % |  Time | Count |  Mean |   Max | Parent                |
| ----: | ----: | ----: | ----: | ----: | --------------------- |
|  5.2% | 0.9ms |     1 | 0.9ms | 0.9ms | `NormalModuleFactory` |
| <0.1% | 5.0µs |     1 | 5.0µs | 5.0µs | `EntryPlugin`         |

##### `FlagDependencyExportsPlugin`

|     % |   Time | Count |   Mean |    Max | Parent                |
| ----: | -----: | ----: | -----: | -----: | --------------------- |
| 18.0% |  2.5ms |     1 |  2.5ms |  2.5ms | `NormalModuleFactory` |
|  0.1% | 11.0µs |     1 | 11.0µs | 11.0µs | `EntryPlugin`         |

##### `AssetModulesPlugin`

|     % |   Time | Count |  Mean |    Max | Parent                    |
| ----: | -----: | ----: | ----: | -----: | ------------------------- |
| 96.3% | 11.5ms |     6 | 1.9ms | 10.6ms | `NormalModuleFactory`     |
|  1.4% |  0.2ms |    43 | 3.8µs |  0.1ms | `EntryPlugin`             |
|  0.1% |  9.0µs |     9 | 1.0µs |  1.0µs | `JavascriptModulesPlugin` |

##### `JavascriptModulesPlugin`

|     % |  Time | Count |   Mean |   Max | Parent                    |
| ----: | ----: | ----: | -----: | ----: | ------------------------- |
| 37.4% | 4.2ms |    25 |  0.2ms | 1.3ms | `NormalModuleFactory`     |
| 30.2% | 3.4ms |    84 | 40.5µs | 1.0ms | `EntryPlugin`             |
|  4.0% | 0.4ms |     2 |  0.2ms | 0.4ms | `HtmlModulesPlugin`       |
|  3.6% | 0.4ms |    18 | 22.3µs | 0.2ms | `JavascriptModulesPlugin` |

##### `ModuleConcatenationPlugin`

|     % |  Time | Count |  Mean |   Max | Parent                |
| ----: | ----: | ----: | ----: | ----: | --------------------- |
| 10.0% | 0.9ms |     1 | 0.9ms | 0.9ms | `NormalModuleFactory` |
|  0.1% | 8.0µs |     1 | 8.0µs | 8.0µs | `EntryPlugin`         |

##### `ImportMetaPlugin`

|     % |  Time | Count |  Mean |   Max | Parent                |
| ----: | ----: | ----: | ----: | ----: | --------------------- |
| 38.0% | 3.3ms | 2,411 | 1.4µs | 1.4ms | `JavascriptParser`    |
| 29.1% | 2.5ms | 2,964 | 0.9µs | 0.1ms | `EntryPlugin`         |
| 15.4% | 1.4ms |    21 | 0.1ms | 0.9ms | `NormalModuleFactory` |
|  6.6% | 0.6ms |   346 | 1.7µs | 0.1ms | `InnerGraphPlugin`    |
|  4.0% | 0.4ms |   354 | 1.0µs | 0.1ms | `ConstPlugin`         |

##### `UseStrictPlugin`

|     % |  Time | Count |  Mean |   Max | Parent                |
| ----: | ----: | ----: | ----: | ----: | --------------------- |
| 73.6% | 5.5ms |    28 | 0.2ms | 5.3ms | `EntryPlugin`         |
| 25.9% | 1.9ms |    11 | 0.2ms | 1.7ms | `NormalModuleFactory` |
|  0.1% | 6.0µs |     1 | 6.0µs | 6.0µs | `HtmlModulesPlugin`   |

##### `CommonJsExportsParserPlugin`

|     % |   Time | Count |   Mean |    Max | Parent                        |
| ----: | -----: | ----: | -----: | -----: | ----------------------------- |
| 60.0% |  4.4ms |   343 | 12.9µs |  0.6ms | `EntryPlugin`                 |
| 39.4% |  2.9ms |    44 |  0.1ms |  1.0ms | `NormalModuleFactory`         |
|  0.4% | 30.0µs |     2 | 15.0µs | 28.0µs | `JavascriptParser`            |
|  0.1% |  7.0µs |     7 |  1.0µs |  2.0µs | `InnerGraphPlugin`            |
|  0.1% |  7.0µs |     2 |  3.5µs |  6.0µs | `CommonJsExportsParserPlugin` |

##### `ESMModulesPlugin`

|     % |  Time | Count |  Mean |   Max | Parent                |
| ----: | ----: | ----: | ----: | ----: | --------------------- |
| 91.7% | 6.2ms |     2 | 3.1ms | 5.9ms | `NormalModuleFactory` |
|  4.2% | 0.3ms |     2 | 0.1ms | 0.3ms | `EntryPlugin`         |
|  1.9% | 0.1ms |     1 | 0.1ms | 0.1ms | `HtmlModulesPlugin`   |

##### `ImportParserPlugin`

|     % |   Time | Count |   Mean |    Max | Parent                            |
| ----: | -----: | ----: | -----: | -----: | --------------------------------- |
| 68.8% |  4.5ms | 2,668 |  1.7µs |  0.6ms | `EntryPlugin`                     |
| 28.0% |  1.8ms |    59 | 30.8µs |  1.7ms | `NormalModuleFactory`             |
|  1.4% |  0.1ms |   106 |  0.9µs |  6.0µs | `ESMImportDependencyParserPlugin` |
|  1.2% |  0.1ms |    64 |  1.2µs | 26.0µs | `InnerGraphPlugin`                |
|  0.6% | 37.0µs |    44 |  0.8µs |  2.0µs | `CommonJsExportsParserPlugin`     |

##### `CommonJsImportsParserPlugin`

|     % |   Time | Count |   Mean |    Max | Parent                        |
| ----: | -----: | ----: | -----: | -----: | ----------------------------- |
| 67.7% |  1.5ms | 1,202 |  1.2µs |  0.1ms | `EntryPlugin`                 |
| 16.9% |  0.4ms |    46 |  8.1µs |  0.3ms | `InnerGraphPlugin`            |
|  6.3% |  0.1ms |    59 |  2.4µs | 45.0µs | `NormalModuleFactory`         |
|  5.9% |  0.1ms |     4 | 32.5µs |  0.1ms | `JavascriptParser`            |
|  2.0% | 44.0µs |    44 |  1.0µs |  4.0µs | `CommonJsExportsParserPlugin` |

##### `URLParserPlugin`

|     % |   Time | Count |   Mean |    Max | Parent                            |
| ----: | -----: | ----: | -----: | -----: | --------------------------------- |
| 48.3% |  0.9ms |    29 | 30.2µs |  0.4ms | `InnerGraphPlugin`                |
| 42.3% |  0.8ms |    25 | 30.7µs |  0.3ms | `EntryPlugin`                     |
|  8.1% |  0.1ms |    15 |  9.8µs |  0.1ms | `JavascriptParser`                |
|  0.8% | 15.0µs |     1 | 15.0µs | 15.0µs | `ESMImportDependencyParserPlugin` |
|  0.5% |  9.0µs |     2 |  4.5µs |  6.0µs | `SideEffectsFlagPlugin`           |

##### `ESMDetectionParserPlugin`

|     % |   Time | Count |   Mean |    Max | Parent                |
| ----: | -----: | ----: | -----: | -----: | --------------------- |
| 72.3% |  0.7ms |    25 | 29.6µs |  0.1ms | `EntryPlugin`         |
| 26.3% |  0.3ms |     8 | 33.6µs |  0.2ms | `NormalModuleFactory` |
|  1.5% | 15.0µs |     2 |  7.5µs | 13.0µs | `ConstPlugin`         |

##### `AMDDefineDependencyParserPlugin`

|      % |  Time | Count |  Mean |   Max | Parent                |
| -----: | ----: | ----: | ----: | ----: | --------------------- |
| 100.0% | 0.5ms |     1 | 0.5ms | 0.5ms | `NormalModuleFactory` |

##### `AMDRequireDependenciesBlockParserPlugin`

|      % |  Time | Count |  Mean |   Max | Parent             |
| -----: | ----: | ----: | ----: | ----: | ------------------ |
| 100.0% | 0.4ms |     4 | 0.1ms | 0.4ms | `InnerGraphPlugin` |

##### `ESMTopLevelThisParserPlugin`

|     % |   Time | Count |  Mean |   Max | Parent                            |
| ----: | -----: | ----: | ----: | ----: | --------------------------------- |
| 84.7% |  0.3ms |   122 | 2.0µs | 0.1ms | `EntryPlugin`                     |
| 13.6% | 40.0µs |    45 | 0.9µs | 3.0µs | `InnerGraphPlugin`                |
|  1.0% |  3.0µs |     3 | 1.0µs | 1.0µs | `ESMImportDependencyParserPlugin` |
|  0.7% |  2.0µs |     1 | 2.0µs | 2.0µs | `CommonJsExportsParserPlugin`     |

### Total time

Thread spans with the most time, including child spans.

|     % |    Time |  Count |    Mean |     Max | Span                              |
| ----: | ------: | -----: | ------: | ------: | --------------------------------- |
| 49.9% |   3.14s |     14 | 224.2ms |   3.13s | `TerserPlugin`                    |
| 32.6% |   2.06s |      3 | 685.1ms |   2.06s | `EntryPlugin`                     |
|  9.4% | 593.9ms |     10 |  59.4ms | 593.0ms | `CssMinimizerPlugin`              |
|  4.9% | 305.5ms |     32 |   9.5ms | 207.7ms | `NormalModuleFactory`             |
|  3.5% | 223.1ms | 60,953 |   3.7µs |  16.5ms | `JavascriptParser`                |
|  2.8% | 173.7ms |  7,150 |  24.3µs |  16.5ms | `ConstPlugin`                     |
|  2.0% | 125.1ms |      5 |  25.0ms | 124.5ms | `HtmlWebpackPlugin`               |
|  1.4% |  88.9ms | 27,829 |   3.2µs |  10.0ms | `InnerGraphPlugin`                |
|  0.7% |  46.6ms |     10 |   4.7ms |  45.1ms | `SourceMapDevToolPlugin`          |
|  0.7% |  44.5ms |  7,754 |   5.7µs |   4.9ms | `ESMImportDependencyParserPlugin` |
|  0.6% |  39.4ms |    122 |   0.3ms |  27.3ms | `HtmlModulesPlugin`               |
|  0.6% |  35.7ms | 20,053 |   1.8µs |   5.2ms | `SideEffectsFlagPlugin`           |
|  0.4% |  26.3ms |      3 |   8.8ms |  26.1ms | `CopyPlugin`                      |
|  0.3% |  20.8ms |    398 |   0.1ms |   8.2ms | `CommonJsExportsParserPlugin`     |
|  0.3% |  19.9ms | 16,079 |   1.2µs |   2.3ms | `ESMExportDependencyParserPlugin` |
|  0.3% |  17.4ms |      4 |   4.3ms |  16.4ms | `FlagDependencyUsagePlugin`       |
|  0.2% |  13.9ms |      4 |   3.5ms |  11.2ms | `FlagDependencyExportsPlugin`     |
|  0.2% |  12.0ms |     61 |   0.2ms |  10.7ms | `AssetModulesPlugin`              |
|  0.2% |  12.0ms |    137 |   0.1ms |   1.3ms | `JavascriptModulesPlugin`         |
|  0.1% |   8.8ms |      4 |   2.2ms |   7.7ms | `ModuleConcatenationPlugin`       |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % |    Time |  Count |    Mean |     Max | Span                          |
| ----: | ------: | -----: | ------: | ------: | ----------------------------- |
| 49.9% |   3.14s |     14 | 224.2ms |   3.13s | `TerserPlugin`                |
| 32.6% |   2.06s |      3 | 685.1ms |   2.06s | `EntryPlugin`                 |
|  9.4% | 593.9ms |     10 |  59.4ms | 593.0ms | `CssMinimizerPlugin`          |
|  4.9% | 305.5ms |     32 |   9.5ms | 207.7ms | `NormalModuleFactory`         |
|  2.8% | 173.7ms |  7,150 |  24.3µs |  16.5ms | `ConstPlugin`                 |
|  2.0% | 125.1ms |      5 |  25.0ms | 124.5ms | `HtmlWebpackPlugin`           |
|  1.4% |  88.9ms | 27,829 |   3.2µs |  10.0ms | `InnerGraphPlugin`            |
|  0.7% |  46.6ms |     10 |   4.7ms |  45.1ms | `SourceMapDevToolPlugin`      |
|  0.6% |  39.4ms |    122 |   0.3ms |  27.3ms | `HtmlModulesPlugin`           |
|  0.6% |  35.7ms | 20,053 |   1.8µs |   5.2ms | `SideEffectsFlagPlugin`       |
|  0.4% |  26.3ms |      3 |   8.8ms |  26.1ms | `CopyPlugin`                  |
|  0.3% |  17.4ms |      4 |   4.3ms |  16.4ms | `FlagDependencyUsagePlugin`   |
|  0.2% |  13.9ms |      4 |   3.5ms |  11.2ms | `FlagDependencyExportsPlugin` |
|  0.2% |  12.0ms |     61 |   0.2ms |  10.7ms | `AssetModulesPlugin`          |
|  0.2% |  12.0ms |    137 |   0.1ms |   1.3ms | `JavascriptModulesPlugin`     |
|  0.1% |   8.8ms |      4 |   2.2ms |   7.7ms | `ModuleConcatenationPlugin`   |
|  0.1% |   8.8ms |  6,423 |   1.4µs |   1.4ms | `ImportMetaPlugin`            |
|  0.1% |   7.5ms |     41 |   0.2ms |   5.3ms | `UseStrictPlugin`             |
|  0.1% |   7.0ms |      2 |   3.5ms |   6.5ms | `SplitChunksPlugin`           |
|  0.1% |   6.7ms |      6 |   1.1ms |   5.9ms | `ESMModulesPlugin`            |

##### Parsing

|     % |    Time |  Count |   Mean |    Max | Span                                      |
| ----: | ------: | -----: | -----: | -----: | ----------------------------------------- |
|  3.5% | 223.1ms | 60,953 |  3.7µs | 16.5ms | `JavascriptParser`                        |
|  0.7% |  44.5ms |  7,754 |  5.7µs |  4.9ms | `ESMImportDependencyParserPlugin`         |
|  0.3% |  20.8ms |    398 |  0.1ms |  8.2ms | `CommonJsExportsParserPlugin`             |
|  0.3% |  19.9ms | 16,079 |  1.2µs |  2.3ms | `ESMExportDependencyParserPlugin`         |
|  0.1% |   6.5ms |  2,941 |  2.2µs |  1.7ms | `ImportParserPlugin`                      |
| <0.1% |   2.2ms |  1,365 |  1.6µs |  0.3ms | `CommonJsImportsParserPlugin`             |
| <0.1% |   1.8ms |     72 | 25.4µs |  0.4ms | `URLParserPlugin`                         |
| <0.1% |   1.0ms |     35 | 29.3µs |  0.2ms | `ESMDetectionParserPlugin`                |
| <0.1% |   0.5ms |      1 |  0.5ms |  0.5ms | `AMDDefineDependencyParserPlugin`         |
| <0.1% |   0.4ms |      4 |  0.1ms |  0.4ms | `AMDRequireDependenciesBlockParserPlugin` |
| <0.1% |   0.3ms |    171 |  1.7µs |  0.1ms | `ESMTopLevelThisParserPlugin`             |

#### Threads

Threads with the largest contribution to each span's total time.

##### `TerserPlugin`

|      % |  Time | Count |    Mean |   Max | Thread      |
| -----: | ----: | ----: | ------: | ----: | ----------- |
| 100.0% | 3.14s |    14 | 224.2ms | 3.13s | `(unnamed)` |

##### `EntryPlugin`

|      % |  Time | Count |    Mean |   Max | Thread      |
| -----: | ----: | ----: | ------: | ----: | ----------- |
| 100.0% | 2.06s |     3 | 685.1ms | 2.06s | `(unnamed)` |

##### `CssMinimizerPlugin`

|      % |    Time | Count |   Mean |     Max | Thread      |
| -----: | ------: | ----: | -----: | ------: | ----------- |
| 100.0% | 593.9ms |    10 | 59.4ms | 593.0ms | `(unnamed)` |

##### `NormalModuleFactory`

|      % |    Time | Count |  Mean |     Max | Thread      |
| -----: | ------: | ----: | ----: | ------: | ----------- |
| 100.0% | 305.5ms |    32 | 9.5ms | 207.7ms | `(unnamed)` |

##### `JavascriptParser`

|      % |    Time |  Count |  Mean |    Max | Thread      |
| -----: | ------: | -----: | ----: | -----: | ----------- |
| 100.0% | 223.1ms | 60,953 | 3.7µs | 16.5ms | `(unnamed)` |

##### `ConstPlugin`

|      % |    Time | Count |   Mean |    Max | Thread      |
| -----: | ------: | ----: | -----: | -----: | ----------- |
| 100.0% | 173.7ms | 7,150 | 24.3µs | 16.5ms | `(unnamed)` |

##### `HtmlWebpackPlugin`

|      % |    Time | Count |   Mean |     Max | Thread      |
| -----: | ------: | ----: | -----: | ------: | ----------- |
| 100.0% | 125.1ms |     5 | 25.0ms | 124.5ms | `(unnamed)` |

##### `InnerGraphPlugin`

|      % |   Time |  Count |  Mean |    Max | Thread      |
| -----: | -----: | -----: | ----: | -----: | ----------- |
| 100.0% | 88.9ms | 27,829 | 3.2µs | 10.0ms | `(unnamed)` |

##### `SourceMapDevToolPlugin`

|      % |   Time | Count |  Mean |    Max | Thread      |
| -----: | -----: | ----: | ----: | -----: | ----------- |
| 100.0% | 46.6ms |    10 | 4.7ms | 45.1ms | `(unnamed)` |

##### `ESMImportDependencyParserPlugin`

|      % |   Time | Count |  Mean |   Max | Thread      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 44.5ms | 7,754 | 5.7µs | 4.9ms | `(unnamed)` |

##### `HtmlModulesPlugin`

|      % |   Time | Count |  Mean |    Max | Thread      |
| -----: | -----: | ----: | ----: | -----: | ----------- |
| 100.0% | 39.4ms |   122 | 0.3ms | 27.3ms | `(unnamed)` |

##### `SideEffectsFlagPlugin`

|      % |   Time |  Count |  Mean |   Max | Thread      |
| -----: | -----: | -----: | ----: | ----: | ----------- |
| 100.0% | 35.7ms | 20,053 | 1.8µs | 5.2ms | `(unnamed)` |

##### `CopyPlugin`

|      % |   Time | Count |  Mean |    Max | Thread      |
| -----: | -----: | ----: | ----: | -----: | ----------- |
| 100.0% | 26.3ms |     3 | 8.8ms | 26.1ms | `(unnamed)` |

##### `CommonJsExportsParserPlugin`

|      % |   Time | Count |  Mean |   Max | Thread      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 20.8ms |   398 | 0.1ms | 8.2ms | `(unnamed)` |

##### `ESMExportDependencyParserPlugin`

|      % |   Time |  Count |  Mean |   Max | Thread      |
| -----: | -----: | -----: | ----: | ----: | ----------- |
| 100.0% | 19.9ms | 16,079 | 1.2µs | 2.3ms | `(unnamed)` |

##### `FlagDependencyUsagePlugin`

|      % |   Time | Count |  Mean |    Max | Thread      |
| -----: | -----: | ----: | ----: | -----: | ----------- |
| 100.0% | 17.4ms |     4 | 4.3ms | 16.4ms | `(unnamed)` |

##### `FlagDependencyExportsPlugin`

|      % |   Time | Count |  Mean |    Max | Thread      |
| -----: | -----: | ----: | ----: | -----: | ----------- |
| 100.0% | 13.9ms |     4 | 3.5ms | 11.2ms | `(unnamed)` |

##### `AssetModulesPlugin`

|      % |   Time | Count |  Mean |    Max | Thread      |
| -----: | -----: | ----: | ----: | -----: | ----------- |
| 100.0% | 12.0ms |    61 | 0.2ms | 10.7ms | `(unnamed)` |

##### `JavascriptModulesPlugin`

|      % |   Time | Count |  Mean |   Max | Thread      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 12.0ms |   137 | 0.1ms | 1.3ms | `(unnamed)` |

##### `ModuleConcatenationPlugin`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 8.8ms |     4 | 2.2ms | 7.7ms | `(unnamed)` |

##### `ImportMetaPlugin`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 8.8ms | 6,423 | 1.4µs | 1.4ms | `(unnamed)` |

##### `UseStrictPlugin`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 7.5ms |    41 | 0.2ms | 5.3ms | `(unnamed)` |

##### `SplitChunksPlugin`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 7.0ms |     2 | 3.5ms | 6.5ms | `(unnamed)` |

##### `ESMModulesPlugin`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 6.7ms |     6 | 1.1ms | 5.9ms | `(unnamed)` |

##### `ImportParserPlugin`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 6.5ms | 2,941 | 2.2µs | 1.7ms | `(unnamed)` |

##### `CommonJsImportsParserPlugin`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 2.2ms | 1,365 | 1.6µs | 0.3ms | `(unnamed)` |

##### `URLParserPlugin`

|      % |  Time | Count |   Mean |   Max | Thread      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 1.8ms |    72 | 25.4µs | 0.4ms | `(unnamed)` |

##### `ESMDetectionParserPlugin`

|      % |  Time | Count |   Mean |   Max | Thread      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 1.0ms |    35 | 29.3µs | 0.2ms | `(unnamed)` |

##### `AMDDefineDependencyParserPlugin`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 0.5ms |     1 | 0.5ms | 0.5ms | `(unnamed)` |

##### `AMDRequireDependenciesBlockParserPlugin`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 0.4ms |     4 | 0.1ms | 0.4ms | `(unnamed)` |

##### `ESMTopLevelThisParserPlugin`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 0.3ms |   171 | 1.7µs | 0.1ms | `(unnamed)` |

#### Parents

Parent spans with the largest contribution to each span's total time.

##### `TerserPlugin`

|     % |   Time | Count |   Mean |    Max | Parent                    |
| ----: | -----: | ----: | -----: | -----: | ------------------------- |
| 99.9% |  3.14s |     3 |  1.05s |  3.13s | `TerserPlugin`            |
| <0.1% |  0.6ms |     1 |  0.6ms |  0.6ms | `NormalModuleFactory`     |
| <0.1% | 36.0µs |     1 | 36.0µs | 36.0µs | `EntryPlugin`             |
| <0.1% | 30.0µs |     4 |  7.5µs | 17.0µs | `JavascriptModulesPlugin` |
| <0.1% | 14.0µs |     1 | 14.0µs | 14.0µs | `SourceMapDevToolPlugin`  |

##### `EntryPlugin`

|     % |  Time | Count |  Mean |   Max | Parent        |
| ----: | ----: | ----: | ----: | ----: | ------------- |
| <0.1% | 3.0µs |     1 | 3.0µs | 3.0µs | `EntryPlugin` |

##### `CssMinimizerPlugin`

|     % |    Time | Count |    Mean |     Max | Parent                   |
| ----: | ------: | ----: | ------: | ------: | ------------------------ |
| 99.9% | 593.5ms |     2 | 296.8ms | 593.0ms | `CssMinimizerPlugin`     |
|  0.1% |   0.6ms |     1 |   0.6ms |   0.6ms | `NormalModuleFactory`    |
| <0.1% |   0.1ms |     1 |   0.1ms |   0.1ms | `TerserPlugin`           |
| <0.1% |   0.1ms |     1 |   0.1ms |   0.1ms | `CopyPlugin`             |
| <0.1% |  33.0µs |     1 |  33.0µs |  33.0µs | `SourceMapDevToolPlugin` |

##### `NormalModuleFactory`

|      % |    Time | Count |   Mean |     Max | Parent                |
| -----: | ------: | ----: | -----: | ------: | --------------------- |
| 100.0% | 305.5ms |     8 | 38.2ms | 207.7ms | `EntryPlugin`         |
|  99.6% | 304.2ms |    24 | 12.7ms | 207.3ms | `NormalModuleFactory` |

##### `JavascriptParser`

|     % |    Time |  Count |   Mean |    Max | Parent                            |
| ----: | ------: | -----: | -----: | -----: | --------------------------------- |
| 66.2% | 147.7ms |  7,292 | 20.3µs | 16.5ms | `ConstPlugin`                     |
| 47.4% | 105.8ms | 30,450 |  3.5µs | 16.5ms | `JavascriptParser`                |
| 29.7% |  66.3ms | 19,880 |  3.3µs | 10.5ms | `EntryPlugin`                     |
|  1.6% |   3.6ms |  1,464 |  2.5µs |  0.8ms | `ESMImportDependencyParserPlugin` |
|  1.4% |   3.1ms |  1,126 |  2.8µs |  0.2ms | `InnerGraphPlugin`                |

##### `ConstPlugin`

|     % |    Time | Count |   Mean |    Max | Parent                            |
| ----: | ------: | ----: | -----: | -----: | --------------------------------- |
| 90.3% | 156.9ms | 6,341 | 24.7µs | 16.5ms | `EntryPlugin`                     |
|  4.2% |   7.3ms |   304 | 24.1µs |  3.5ms | `ESMImportDependencyParserPlugin` |
|  1.9% |   3.3ms |    82 | 40.8µs |  0.8ms | `NormalModuleFactory`             |
|  1.8% |   3.1ms |   157 | 19.7µs |  1.5ms | `CommonJsExportsParserPlugin`     |
|  1.7% |   3.0ms |   261 | 11.4µs |  0.2ms | `InnerGraphPlugin`                |

##### `HtmlWebpackPlugin`

|     % |    Time | Count |   Mean |     Max | Parent                |
| ----: | ------: | ----: | -----: | ------: | --------------------- |
| 99.8% | 124.9ms |     2 | 62.4ms | 124.5ms | `HtmlWebpackPlugin`   |
|  0.3% |   0.4ms |     1 |  0.4ms |   0.4ms | `NormalModuleFactory` |

##### `InnerGraphPlugin`

|     % |   Time |  Count |   Mean |    Max | Parent                            |
| ----: | -----: | -----: | -----: | -----: | --------------------------------- |
| 80.3% | 71.4ms | 24,744 |  2.9µs | 10.0ms | `EntryPlugin`                     |
|  9.7% |  8.6ms |    482 | 17.9µs |  8.1ms | `CommonJsExportsParserPlugin`     |
|  3.4% |  3.0ms |    451 |  6.6µs |  0.5ms | `NormalModuleFactory`             |
|  2.7% |  2.4ms |  1,138 |  2.1µs |  0.2ms | `InnerGraphPlugin`                |
|  1.0% |  0.9ms |    989 |  0.9µs | 21.0µs | `ESMImportDependencyParserPlugin` |

##### `SourceMapDevToolPlugin`

|     % |   Time | Count |   Mean |    Max | Parent                   |
| ----: | -----: | ----: | -----: | -----: | ------------------------ |
| 99.0% | 46.1ms |     3 | 15.4ms | 45.1ms | `SourceMapDevToolPlugin` |
|  2.3% |  1.1ms |     1 |  1.1ms |  1.1ms | `NormalModuleFactory`    |
|  0.2% |  0.1ms |     1 |  0.1ms |  0.1ms | `CopyPlugin`             |
|  0.1% |  0.1ms |     1 |  0.1ms |  0.1ms | `HtmlWebpackPlugin`      |
| <0.1% | 17.0µs |     1 | 17.0µs | 17.0µs | `EntryPlugin`            |

##### `ESMImportDependencyParserPlugin`

|     % |   Time | Count |   Mean |   Max | Parent                            |
| ----: | -----: | ----: | -----: | ----: | --------------------------------- |
| 88.1% | 39.2ms | 6,605 |  5.9µs | 4.9ms | `EntryPlugin`                     |
| 11.8% |  5.2ms |   422 | 12.4µs | 0.5ms | `ESMImportDependencyParserPlugin` |
| 10.8% |  4.8ms |   458 | 10.5µs | 1.5ms | `InnerGraphPlugin`                |
|  0.8% |  0.3ms |   108 |  3.2µs | 0.1ms | `NormalModuleFactory`             |
|  0.3% |  0.2ms |   156 |  1.0µs | 4.0µs | `CommonJsExportsParserPlugin`     |

##### `HtmlModulesPlugin`

|     % |   Time | Count |  Mean |    Max | Parent                |
| ----: | -----: | ----: | ----: | -----: | --------------------- |
| 97.8% | 38.5ms |    40 | 1.0ms | 27.3ms | `NormalModuleFactory` |
|  1.1% |  0.4ms |     2 | 0.2ms |  0.4ms | `HtmlModulesPlugin`   |
|  1.1% |  0.4ms |    72 | 6.0µs | 48.0µs | `EntryPlugin`         |

##### `SideEffectsFlagPlugin`

|     % |   Time |  Count |  Mean |    Max | Parent                            |
| ----: | -----: | -----: | ----: | -----: | --------------------------------- |
| 77.3% | 27.6ms | 17,913 | 1.5µs |  5.2ms | `EntryPlugin`                     |
|  8.0% |  2.9ms |    449 | 6.4µs |  0.3ms | `NormalModuleFactory`             |
|  2.8% |  1.0ms |    668 | 1.5µs |  0.2ms | `InnerGraphPlugin`                |
|  1.6% |  0.6ms |    701 | 0.8µs | 11.0µs | `ESMImportDependencyParserPlugin` |
|  0.8% |  0.3ms |    294 | 0.9µs | 18.0µs | `CommonJsExportsParserPlugin`     |

##### `CopyPlugin`

|     % |   Time | Count |   Mean |    Max | Parent       |
| ----: | -----: | ----: | -----: | -----: | ------------ |
| 99.4% | 26.1ms |     1 | 26.1ms | 26.1ms | `CopyPlugin` |

##### `CommonJsExportsParserPlugin`

|     % |   Time | Count |   Mean |    Max | Parent                        |
| ----: | -----: | ----: | -----: | -----: | ----------------------------- |
| 77.8% | 16.2ms |   343 | 47.1µs |  8.2ms | `EntryPlugin`                 |
| 22.0% |  4.6ms |    44 |  0.1ms |  1.3ms | `NormalModuleFactory`         |
|  0.1% | 30.0µs |     2 | 15.0µs | 28.0µs | `JavascriptParser`            |
| <0.1% |  7.0µs |     7 |  1.0µs |  2.0µs | `InnerGraphPlugin`            |
| <0.1% |  7.0µs |     2 |  3.5µs |  6.0µs | `CommonJsExportsParserPlugin` |

##### `ESMExportDependencyParserPlugin`

|     % |   Time |  Count |  Mean |   Max | Parent                            |
| ----: | -----: | -----: | ----: | ----: | --------------------------------- |
| 86.6% | 17.3ms | 14,512 | 1.2µs | 2.3ms | `EntryPlugin`                     |
|  7.3% |  1.5ms |    600 | 2.4µs | 1.0ms | `ESMImportDependencyParserPlugin` |
|  3.2% |  0.6ms |    238 | 2.7µs | 0.1ms | `NormalModuleFactory`             |
|  1.9% |  0.4ms |    479 | 0.8µs | 4.0µs | `InnerGraphPlugin`                |
|  1.0% |  0.2ms |    250 | 0.8µs | 3.0µs | `CommonJsExportsParserPlugin`     |

##### `FlagDependencyUsagePlugin`

|     % |  Time | Count |  Mean |   Max | Parent                |
| ----: | ----: | ----: | ----: | ----: | --------------------- |
|  5.2% | 0.9ms |     1 | 0.9ms | 0.9ms | `NormalModuleFactory` |
| <0.1% | 5.0µs |     1 | 5.0µs | 5.0µs | `EntryPlugin`         |

##### `FlagDependencyExportsPlugin`

|     % |   Time | Count |   Mean |    Max | Parent                |
| ----: | -----: | ----: | -----: | -----: | --------------------- |
| 18.0% |  2.5ms |     1 |  2.5ms |  2.5ms | `NormalModuleFactory` |
|  0.1% | 11.0µs |     1 | 11.0µs | 11.0µs | `EntryPlugin`         |

##### `AssetModulesPlugin`

|     % |   Time | Count |  Mean |    Max | Parent                    |
| ----: | -----: | ----: | ----: | -----: | ------------------------- |
| 96.3% | 11.6ms |     6 | 1.9ms | 10.7ms | `NormalModuleFactory`     |
|  1.3% |  0.2ms |    43 | 3.8µs |  0.1ms | `EntryPlugin`             |
|  0.1% |  9.0µs |     9 | 1.0µs |  1.0µs | `JavascriptModulesPlugin` |

##### `JavascriptModulesPlugin`

|     % |  Time | Count |   Mean |   Max | Parent                    |
| ----: | ----: | ----: | -----: | ----: | ------------------------- |
| 39.2% | 4.7ms |    25 |  0.2ms | 1.3ms | `NormalModuleFactory`     |
| 31.8% | 3.8ms |    84 | 45.4µs | 1.0ms | `EntryPlugin`             |
|  3.7% | 0.4ms |     2 |  0.2ms | 0.4ms | `HtmlModulesPlugin`       |
|  3.3% | 0.4ms |    18 | 22.3µs | 0.2ms | `JavascriptModulesPlugin` |

##### `ModuleConcatenationPlugin`

|     % |  Time | Count |  Mean |   Max | Parent                |
| ----: | ----: | ----: | ----: | ----: | --------------------- |
| 10.0% | 0.9ms |     1 | 0.9ms | 0.9ms | `NormalModuleFactory` |
|  0.1% | 8.0µs |     1 | 8.0µs | 8.0µs | `EntryPlugin`         |

##### `ImportMetaPlugin`

|     % |  Time | Count |  Mean |   Max | Parent                |
| ----: | ----: | ----: | ----: | ----: | --------------------- |
| 38.0% | 3.3ms | 2,411 | 1.4µs | 1.4ms | `JavascriptParser`    |
| 29.1% | 2.5ms | 2,964 | 0.9µs | 0.1ms | `EntryPlugin`         |
| 15.4% | 1.4ms |    21 | 0.1ms | 0.9ms | `NormalModuleFactory` |
|  6.6% | 0.6ms |   346 | 1.7µs | 0.1ms | `InnerGraphPlugin`    |
|  4.0% | 0.4ms |   354 | 1.0µs | 0.1ms | `ConstPlugin`         |

##### `UseStrictPlugin`

|     % |  Time | Count |  Mean |   Max | Parent                |
| ----: | ----: | ----: | ----: | ----: | --------------------- |
| 73.6% | 5.5ms |    28 | 0.2ms | 5.3ms | `EntryPlugin`         |
| 25.9% | 1.9ms |    11 | 0.2ms | 1.7ms | `NormalModuleFactory` |
|  0.1% | 6.0µs |     1 | 6.0µs | 6.0µs | `HtmlModulesPlugin`   |

##### `ESMModulesPlugin`

|     % |  Time | Count |  Mean |   Max | Parent                |
| ----: | ----: | ----: | ----: | ----: | --------------------- |
| 91.7% | 6.2ms |     2 | 3.1ms | 5.9ms | `NormalModuleFactory` |
|  4.2% | 0.3ms |     2 | 0.1ms | 0.3ms | `EntryPlugin`         |
|  1.9% | 0.1ms |     1 | 0.1ms | 0.1ms | `HtmlModulesPlugin`   |

##### `ImportParserPlugin`

|     % |   Time | Count |   Mean |    Max | Parent                            |
| ----: | -----: | ----: | -----: | -----: | --------------------------------- |
| 68.8% |  4.5ms | 2,668 |  1.7µs |  0.6ms | `EntryPlugin`                     |
| 28.0% |  1.8ms |    59 | 30.8µs |  1.7ms | `NormalModuleFactory`             |
|  1.4% |  0.1ms |   106 |  0.9µs |  6.0µs | `ESMImportDependencyParserPlugin` |
|  1.2% |  0.1ms |    64 |  1.2µs | 26.0µs | `InnerGraphPlugin`                |
|  0.6% | 37.0µs |    44 |  0.8µs |  2.0µs | `CommonJsExportsParserPlugin`     |

##### `CommonJsImportsParserPlugin`

|     % |   Time | Count |   Mean |    Max | Parent                        |
| ----: | -----: | ----: | -----: | -----: | ----------------------------- |
| 67.5% |  1.5ms | 1,202 |  1.2µs |  0.1ms | `EntryPlugin`                 |
| 17.1% |  0.4ms |    46 |  8.2µs |  0.3ms | `InnerGraphPlugin`            |
|  6.3% |  0.1ms |    59 |  2.4µs | 45.0µs | `NormalModuleFactory`         |
|  5.9% |  0.1ms |     4 | 32.5µs |  0.1ms | `JavascriptParser`            |
|  2.0% | 44.0µs |    44 |  1.0µs |  4.0µs | `CommonJsExportsParserPlugin` |

##### `URLParserPlugin`

|     % |   Time | Count |   Mean |    Max | Parent                            |
| ----: | -----: | ----: | -----: | -----: | --------------------------------- |
| 48.6% |  0.9ms |    29 | 30.6µs |  0.4ms | `InnerGraphPlugin`                |
| 42.1% |  0.8ms |    25 | 30.7µs |  0.3ms | `EntryPlugin`                     |
|  8.1% |  0.1ms |    15 |  9.8µs |  0.1ms | `JavascriptParser`                |
|  0.8% | 15.0µs |     1 | 15.0µs | 15.0µs | `ESMImportDependencyParserPlugin` |
|  0.5% |  9.0µs |     2 |  4.5µs |  6.0µs | `SideEffectsFlagPlugin`           |

##### `ESMDetectionParserPlugin`

|     % |   Time | Count |   Mean |    Max | Parent                |
| ----: | -----: | ----: | -----: | -----: | --------------------- |
| 72.3% |  0.7ms |    25 | 29.6µs |  0.1ms | `EntryPlugin`         |
| 26.3% |  0.3ms |     8 | 33.6µs |  0.2ms | `NormalModuleFactory` |
|  1.5% | 15.0µs |     2 |  7.5µs | 13.0µs | `ConstPlugin`         |

##### `AMDDefineDependencyParserPlugin`

|      % |  Time | Count |  Mean |   Max | Parent                |
| -----: | ----: | ----: | ----: | ----: | --------------------- |
| 100.0% | 0.5ms |     1 | 0.5ms | 0.5ms | `NormalModuleFactory` |

##### `AMDRequireDependenciesBlockParserPlugin`

|      % |  Time | Count |  Mean |   Max | Parent             |
| -----: | ----: | ----: | ----: | ----: | ------------------ |
| 100.0% | 0.4ms |     4 | 0.1ms | 0.4ms | `InnerGraphPlugin` |

##### `ESMTopLevelThisParserPlugin`

|     % |   Time | Count |  Mean |   Max | Parent                            |
| ----: | -----: | ----: | ----: | ----: | --------------------------------- |
| 84.7% |  0.3ms |   122 | 2.0µs | 0.1ms | `EntryPlugin`                     |
| 13.6% | 40.0µs |    45 | 0.9µs | 3.0µs | `InnerGraphPlugin`                |
|  1.0% |  3.0µs |     3 | 1.0µs | 1.0µs | `ESMImportDependencyParserPlugin` |
|  0.7% |  2.0µs |     1 | 2.0µs | 2.0µs | `CommonJsExportsParserPlugin`     |

#### Children

Child spans with the largest contribution to each span's total time.

##### `TerserPlugin`

|     % |   Time | Count |   Mean |    Max | Child                    |
| ----: | -----: | ----: | -----: | -----: | ------------------------ |
| 99.9% |  3.14s |     3 |  1.05s |  3.13s | `TerserPlugin`           |
| <0.1% |  0.6ms |     1 |  0.6ms |  0.6ms | `TemplatedPathPlugin`    |
| <0.1% |  0.1ms |     1 |  0.1ms |  0.1ms | `CssMinimizerPlugin`     |
| <0.1% | 17.0µs |     1 | 17.0µs | 17.0µs | `SourceMapDevToolPlugin` |

##### `EntryPlugin`

|     % |    Time |  Count |   Mean |     Max | Child                             |
| ----: | ------: | -----: | -----: | ------: | --------------------------------- |
| 14.9% | 305.5ms |      8 | 38.2ms | 207.7ms | `NormalModuleFactory`             |
|  7.6% | 156.9ms |  6,341 | 24.7µs |  16.5ms | `ConstPlugin`                     |
|  3.5% |  71.4ms | 24,744 |  2.9µs |  10.0ms | `InnerGraphPlugin`                |
|  3.2% |  66.3ms | 19,880 |  3.3µs |  10.5ms | `JavascriptParser`                |
|  1.9% |  39.2ms |  6,605 |  5.9µs |   4.9ms | `ESMImportDependencyParserPlugin` |

##### `CssMinimizerPlugin`

|     % |    Time | Count |    Mean |     Max | Child                |
| ----: | ------: | ----: | ------: | ------: | -------------------- |
| 99.9% | 593.5ms |     2 | 296.8ms | 593.0ms | `CssMinimizerPlugin` |

##### `NormalModuleFactory`

|     % |    Time | Count |   Mean |     Max | Child                     |
| ----: | ------: | ----: | -----: | ------: | ------------------------- |
| 99.6% | 304.2ms |    24 | 12.7ms | 207.3ms | `NormalModuleFactory`     |
| 12.6% |  38.5ms |    40 |  1.0ms |  27.3ms | `HtmlModulesPlugin`       |
|  3.8% |  11.6ms |     6 |  1.9ms |  10.7ms | `AssetModulesPlugin`      |
|  2.0% |   6.2ms |     2 |  3.1ms |   5.9ms | `ESMModulesPlugin`        |
|  1.5% |   4.7ms |    25 |  0.2ms |   1.3ms | `JavascriptModulesPlugin` |

##### `JavascriptParser`

|     % |    Time |  Count |   Mean |    Max | Child              |
| ----: | ------: | -----: | -----: | -----: | ------------------ |
| 47.4% | 105.8ms | 30,450 |  3.5µs | 16.5ms | `JavascriptParser` |
|  1.5% |   3.3ms |  2,411 |  1.4µs |  1.4ms | `ImportMetaPlugin` |
|  0.2% |   0.6ms |     12 | 46.3µs |  0.3ms | `DefinePlugin`     |
|  0.1% |   0.1ms |     15 |  9.8µs |  0.1ms | `URLParserPlugin`  |
|  0.1% |   0.1ms |      8 | 18.3µs |  0.1ms | `InnerGraphPlugin` |

##### `ConstPlugin`

|     % |    Time | Count |   Mean |    Max | Child                      |
| ----: | ------: | ----: | -----: | -----: | -------------------------- |
| 85.0% | 147.7ms | 7,292 | 20.3µs | 16.5ms | `JavascriptParser`         |
|  0.2% |   0.4ms |   354 |  1.0µs |  0.1ms | `ImportMetaPlugin`         |
| <0.1% |  23.0µs |     2 | 11.5µs | 17.0µs | `ConstPlugin`              |
| <0.1% |  15.0µs |     2 |  7.5µs | 13.0µs | `ESMDetectionParserPlugin` |

##### `HtmlWebpackPlugin`

|     % |    Time | Count |   Mean |     Max | Child                    |
| ----: | ------: | ----: | -----: | ------: | ------------------------ |
| 99.8% | 124.9ms |     2 | 62.4ms | 124.5ms | `HtmlWebpackPlugin`      |
| <0.1% |   0.1ms |     1 |  0.1ms |   0.1ms | `SourceMapDevToolPlugin` |
| <0.1% |  19.0µs |     1 | 19.0µs |  19.0µs | `CssMinimizerPlugin`     |
| <0.1% |  17.0µs |     1 | 17.0µs |  17.0µs | `TemplatedPathPlugin`    |
| <0.1% |  11.0µs |     1 | 11.0µs |  11.0µs | `TerserPlugin`           |

##### `InnerGraphPlugin`

|    % |  Time | Count |   Mean |   Max | Child                             |
| ---: | ----: | ----: | -----: | ----: | --------------------------------- |
| 5.4% | 4.8ms |   458 | 10.5µs | 1.5ms | `ESMImportDependencyParserPlugin` |
| 3.5% | 3.1ms | 1,126 |  2.8µs | 0.2ms | `JavascriptParser`                |
| 3.3% | 3.0ms |   261 | 11.4µs | 0.2ms | `ConstPlugin`                     |
| 2.7% | 2.4ms | 1,138 |  2.1µs | 0.2ms | `InnerGraphPlugin`                |
| 1.1% | 1.0ms |   668 |  1.5µs | 0.2ms | `SideEffectsFlagPlugin`           |

##### `SourceMapDevToolPlugin`

|     % |   Time | Count |   Mean |    Max | Child                    |
| ----: | -----: | ----: | -----: | -----: | ------------------------ |
| 99.0% | 46.1ms |     3 | 15.4ms | 45.1ms | `SourceMapDevToolPlugin` |
|  0.6% |  0.3ms |     7 | 37.1µs |  0.1ms | `TemplatedPathPlugin`    |
|  0.1% | 33.0µs |     1 | 33.0µs | 33.0µs | `CssMinimizerPlugin`     |
| <0.1% | 14.0µs |     1 | 14.0µs | 14.0µs | `TerserPlugin`           |

##### `ESMImportDependencyParserPlugin`

|     % |  Time | Count |   Mean |    Max | Child                             |
| ----: | ----: | ----: | -----: | -----: | --------------------------------- |
| 16.4% | 7.3ms |   304 | 24.1µs |  3.5ms | `ConstPlugin`                     |
| 11.8% | 5.2ms |   422 | 12.4µs |  0.5ms | `ESMImportDependencyParserPlugin` |
|  8.1% | 3.6ms | 1,464 |  2.5µs |  0.8ms | `JavascriptParser`                |
|  3.3% | 1.5ms |   600 |  2.4µs |  1.0ms | `ESMExportDependencyParserPlugin` |
|  2.0% | 0.9ms |   989 |  0.9µs | 21.0µs | `InnerGraphPlugin`                |

##### `HtmlModulesPlugin`

|    % |  Time | Count |  Mean |   Max | Child                     |
| ---: | ----: | ----: | ----: | ----: | ------------------------- |
| 2.1% | 0.8ms |     1 | 0.8ms | 0.8ms | `CommonJsPlugin`          |
| 1.1% | 0.4ms |     2 | 0.2ms | 0.4ms | `JavascriptModulesPlugin` |
| 1.1% | 0.4ms |     2 | 0.2ms | 0.4ms | `HtmlModulesPlugin`       |
| 0.6% | 0.2ms |     1 | 0.2ms | 0.2ms | `DefinePlugin`            |
| 0.6% | 0.2ms |     1 | 0.2ms | 0.2ms | `AMDPlugin`               |

##### `SideEffectsFlagPlugin`

|     % |   Time | Count |   Mean |   Max | Child                   |
| ----: | -----: | ----: | -----: | ----: | ----------------------- |
|  0.7% |  0.3ms |     5 |  0.1ms | 0.1ms | `JavascriptParser`      |
|  0.4% |  0.1ms |    14 | 10.0µs | 0.1ms | `InnerGraphPlugin`      |
|  0.1% | 37.0µs |    15 |  2.5µs | 7.0µs | `SideEffectsFlagPlugin` |
|  0.1% | 31.0µs |    14 |  2.2µs | 5.0µs | `ImportMetaPlugin`      |
| <0.1% |  9.0µs |     2 |  4.5µs | 6.0µs | `URLParserPlugin`       |

##### `CopyPlugin`

|     % |   Time | Count |   Mean |    Max | Child                    |
| ----: | -----: | ----: | -----: | -----: | ------------------------ |
| 99.4% | 26.1ms |     1 | 26.1ms | 26.1ms | `CopyPlugin`             |
|  0.3% |  0.1ms |     1 |  0.1ms |  0.1ms | `SourceMapDevToolPlugin` |
|  0.2% |  0.1ms |     1 |  0.1ms |  0.1ms | `CssMinimizerPlugin`     |
| <0.1% |  7.0µs |     1 |  7.0µs |  7.0µs | `TerserPlugin`           |

##### `CommonJsExportsParserPlugin`

|     % |  Time | Count |   Mean |    Max | Child                             |
| ----: | ----: | ----: | -----: | -----: | --------------------------------- |
| 41.6% | 8.6ms |   482 | 17.9µs |  8.1ms | `InnerGraphPlugin`                |
| 14.9% | 3.1ms |   157 | 19.7µs |  1.5ms | `ConstPlugin`                     |
|  3.7% | 0.8ms |   384 |  2.0µs | 33.0µs | `JavascriptParser`                |
|  1.3% | 0.3ms |   294 |  0.9µs | 18.0µs | `SideEffectsFlagPlugin`           |
|  0.9% | 0.2ms |   250 |  0.8µs |  3.0µs | `ESMExportDependencyParserPlugin` |

##### `ESMExportDependencyParserPlugin`

|    % |   Time | Count |  Mean |   Max | Child              |
| ---: | -----: | ----: | ----: | ----: | ------------------ |
| 0.1% | 14.0µs |     9 | 1.6µs | 3.0µs | `JavascriptParser` |

##### `AssetModulesPlugin`

|     % |   Time | Count |   Mean |    Max | Child                                 |
| ----: | -----: | ----: | -----: | -----: | ------------------------------------- |
|  0.6% |  0.1ms |     4 | 18.8µs | 39.0µs | `ExternalModuleFactoryPlugin`         |
|  0.1% | 17.0µs |     1 | 17.0µs | 17.0µs | `DataUriPlugin`                       |
| <0.1% |  5.0µs |     1 |  5.0µs |  5.0µs | `mini-css-extract-plugin`             |
| <0.1% |  4.0µs |     1 |  4.0µs |  4.0µs | `SourceMapDevToolModuleOptionsPlugin` |
| <0.1% |  4.0µs |     1 |  4.0µs |  4.0µs | `LoaderPlugin`                        |

##### `JavascriptModulesPlugin`

|    % |  Time | Count |   Mean |    Max | Child                                |
| ---: | ----: | ----: | -----: | -----: | ------------------------------------ |
| 3.3% | 0.4ms |    18 | 22.3µs |  0.2ms | `JavascriptModulesPlugin`            |
| 2.9% | 0.3ms |     4 |  0.1ms |  0.2ms | `RuntimePlugin`                      |
| 1.4% | 0.2ms |     2 |  0.1ms |  0.1ms | `AssignLibraryPlugin`                |
| 0.8% | 0.1ms |     2 | 46.5µs |  0.1ms | `ArrayPushCallbackChunkFormatPlugin` |
| 0.5% | 0.1ms |     2 | 28.5µs | 30.0µs | `CommonJsChunkFormatPlugin`          |

##### `ImportParserPlugin`

|     % |   Time | Count |  Mean |   Max | Child              |
| ----: | -----: | ----: | ----: | ----: | ------------------ |
|  0.2% | 11.0µs |    11 | 1.0µs | 3.0µs | `JavascriptParser` |
| <0.1% |  2.0µs |     4 | 0.5µs | 1.0µs | `ImportMetaPlugin` |

##### `CommonJsImportsParserPlugin`

|    % |  Time | Count |  Mean |   Max | Child              |
| ---: | ----: | ----: | ----: | ----: | ------------------ |
| 0.3% | 7.0µs |     4 | 1.8µs | 3.0µs | `JavascriptParser` |

##### `URLParserPlugin`

|    % |   Time | Count |  Mean |   Max | Child              |
| ---: | -----: | ----: | ----: | ----: | ------------------ |
| 0.5% | 10.0µs |     2 | 5.0µs | 8.0µs | `JavascriptParser` |

##### `AMDDefineDependencyParserPlugin`

|    % |  Time | Count |  Mean |   Max | Child                   |
| ---: | ----: | ----: | ----: | ----: | ----------------------- |
| 1.5% | 7.0µs |     1 | 7.0µs | 7.0µs | `JavascriptParser`      |
| 0.2% | 1.0µs |     2 | 0.5µs | 1.0µs | `SideEffectsFlagPlugin` |
| 0.2% | 1.0µs |     1 | 1.0µs | 1.0µs | `ConstPlugin`           |

##### `AMDRequireDependenciesBlockParserPlugin`

|    % |   Time | Count |  Mean |   Max | Child              |
| ---: | -----: | ----: | ----: | ----: | ------------------ |
| 2.3% | 10.0µs |     4 | 2.5µs | 5.0µs | `JavascriptParser` |

#### Longest instances

Instances of each span with the most time.

##### `TerserPlugin`

|     % |  Time |   Start | Thread      |
| ----: | ----: | ------: | ----------- |
| 99.9% | 3.13s |   2.98s | `(unnamed)` |
| 99.9% | 3.13s |   2.98s | `(unnamed)` |
|  0.1% | 3.4ms |  35.1ms | `(unnamed)` |
| <0.1% | 0.6ms | 251.0ms | `(unnamed)` |
| <0.1% | 0.5ms | 251.0ms | `(unnamed)` |

##### `EntryPlugin`

|      % |   Time |  Start | Thread      |
| -----: | -----: | -----: | ----------- |
| 100.0% |  2.06s | 39.1ms | `(unnamed)` |
|  <0.1% | 13.0µs | 28.1ms | `(unnamed)` |
|  <0.1% |  3.0µs | 46.6ms | `(unnamed)` |

##### `CssMinimizerPlugin`

|     % |    Time |   Start | Thread      |
| ----: | ------: | ------: | ----------- |
| 99.9% | 593.0ms |   2.38s | `(unnamed)` |
| 99.9% | 593.0ms |   2.38s | `(unnamed)` |
|  0.1% |   0.6ms | 250.3ms | `(unnamed)` |
|  0.1% |   0.5ms | 250.3ms | `(unnamed)` |
| <0.1% |   0.1ms |   6.11s | `(unnamed)` |

##### `NormalModuleFactory`

|     % |    Time |  Start | Thread      |
| ----: | ------: | -----: | ----------- |
| 68.0% | 207.7ms | 55.8ms | `(unnamed)` |
| 67.9% | 207.3ms | 55.9ms | `(unnamed)` |
| 31.6% |  96.6ms | 80.7ms | `(unnamed)` |
| 30.4% |  93.0ms | 80.7ms | `(unnamed)` |
| 10.1% |  31.0ms |  1.69s | `(unnamed)` |

##### `JavascriptParser`

|    % |   Time | Start | Thread      |
| ---: | -----: | ----: | ----------- |
| 7.4% | 16.5ms | 1.24s | `(unnamed)` |
| 7.4% | 16.5ms | 1.24s | `(unnamed)` |
| 6.8% | 15.1ms | 1.12s | `(unnamed)` |
| 5.2% | 11.6ms | 1.20s | `(unnamed)` |
| 5.2% | 11.6ms | 1.20s | `(unnamed)` |

##### `ConstPlugin`

|    % |   Time | Start | Thread      |
| ---: | -----: | ----: | ----------- |
| 9.5% | 16.5ms | 1.24s | `(unnamed)` |
| 8.7% | 15.1ms | 1.12s | `(unnamed)` |
| 6.7% | 11.6ms | 1.20s | `(unnamed)` |
| 6.1% | 10.6ms | 2.02s | `(unnamed)` |
| 2.7% |  4.6ms | 1.16s | `(unnamed)` |

##### `HtmlWebpackPlugin`

|     % |    Time |   Start | Thread      |
| ----: | ------: | ------: | ----------- |
| 99.5% | 124.5ms |   6.16s | `(unnamed)` |
| 99.5% | 124.5ms |   6.16s | `(unnamed)` |
|  0.3% |   0.4ms | 249.8ms | `(unnamed)` |
|  0.3% |   0.4ms | 249.8ms | `(unnamed)` |
|  0.1% |   0.2ms |  23.7ms | `(unnamed)` |

##### `InnerGraphPlugin`

|     % |   Time | Start | Thread      |
| ----: | -----: | ----: | ----------- |
| 11.3% | 10.0ms | 1.08s | `(unnamed)` |
|  9.1% |  8.1ms | 1.58s | `(unnamed)` |
|  5.3% |  4.7ms | 2.11s | `(unnamed)` |
|  2.2% |  1.9ms | 1.23s | `(unnamed)` |
|  1.7% |  1.5ms | 1.64s | `(unnamed)` |

##### `SourceMapDevToolPlugin`

|     % |   Time |   Start | Thread      |
| ----: | -----: | ------: | ----------- |
| 96.8% | 45.1ms |   6.11s | `(unnamed)` |
| 96.8% | 45.1ms |   6.11s | `(unnamed)` |
|  2.3% |  1.1ms | 251.6ms | `(unnamed)` |
|  2.2% |  1.0ms | 251.6ms | `(unnamed)` |
|  0.5% |  0.3ms |  26.9ms | `(unnamed)` |

##### `ESMImportDependencyParserPlugin`

|     % |  Time | Start | Thread      |
| ----: | ----: | ----: | ----------- |
| 11.1% | 4.9ms | 1.96s | `(unnamed)` |
|  8.3% | 3.7ms | 2.07s | `(unnamed)` |
|  4.4% | 2.0ms | 2.05s | `(unnamed)` |
|  3.5% | 1.6ms | 2.04s | `(unnamed)` |
|  3.3% | 1.5ms | 1.64s | `(unnamed)` |

##### `HtmlModulesPlugin`

|     % |   Time |   Start | Thread      |
| ----: | -----: | ------: | ----------- |
| 69.2% | 27.3ms | 142.8ms | `(unnamed)` |
|  8.4% |  3.3ms | 173.9ms | `(unnamed)` |
|  7.5% |  3.0ms | 139.8ms | `(unnamed)` |
|  4.6% |  1.8ms | 171.8ms | `(unnamed)` |
|  3.4% |  1.4ms | 170.4ms | `(unnamed)` |

##### `SideEffectsFlagPlugin`

|     % |  Time |   Start | Thread      |
| ----: | ----: | ------: | ----------- |
| 14.5% | 5.2ms |   1.32s | `(unnamed)` |
|  8.9% | 3.2ms |   2.12s | `(unnamed)` |
|  5.7% | 2.0ms |   2.02s | `(unnamed)` |
|  1.0% | 0.4ms |   1.23s | `(unnamed)` |
|  1.0% | 0.3ms | 224.4ms | `(unnamed)` |

##### `CopyPlugin`

|     % |   Time |  Start | Thread      |
| ----: | -----: | -----: | ----------- |
| 99.5% | 26.1ms |  2.36s | `(unnamed)` |
| 99.4% | 26.1ms |  2.36s | `(unnamed)` |
|  0.5% |  0.1ms | 24.3ms | `(unnamed)` |

##### `CommonJsExportsParserPlugin`

|     % |  Time | Start | Thread      |
| ----: | ----: | ----: | ----------- |
| 39.4% | 8.2ms | 1.58s | `(unnamed)` |
| 10.0% | 2.1ms | 1.40s | `(unnamed)` |
|  6.3% | 1.3ms | 2.09s | `(unnamed)` |
|  6.2% | 1.3ms | 1.40s | `(unnamed)` |
|  2.6% | 0.5ms | 1.58s | `(unnamed)` |

##### `ESMExportDependencyParserPlugin`

|     % |  Time | Start | Thread      |
| ----: | ----: | ----: | ----------- |
| 11.6% | 2.3ms | 1.89s | `(unnamed)` |
|  5.0% | 1.0ms | 2.05s | `(unnamed)` |
|  4.8% | 1.0ms | 1.49s | `(unnamed)` |
|  1.7% | 0.3ms | 1.96s | `(unnamed)` |
|  0.8% | 0.2ms | 1.49s | `(unnamed)` |

##### `FlagDependencyUsagePlugin`

|     % |   Time |   Start | Thread      |
| ----: | -----: | ------: | ----------- |
| 94.0% | 16.4ms |   2.12s | `(unnamed)` |
|  5.2% |  0.9ms | 224.8ms | `(unnamed)` |
|  0.7% |  0.1ms |  31.9ms | `(unnamed)` |
| <0.1% |  5.0µs |  47.7ms | `(unnamed)` |

##### `FlagDependencyExportsPlugin`

|     % |   Time |   Start | Thread      |
| ----: | -----: | ------: | ----------- |
| 80.7% | 11.2ms |   2.10s | `(unnamed)` |
| 18.0% |  2.5ms | 216.2ms | `(unnamed)` |
|  1.2% |  0.2ms |  31.7ms | `(unnamed)` |
|  0.1% | 11.0µs |  47.7ms | `(unnamed)` |

##### `AssetModulesPlugin`

|     % |   Time |   Start | Thread      |
| ----: | -----: | ------: | ----------- |
| 88.9% | 10.7ms |   1.55s | `(unnamed)` |
|  4.5% |  0.5ms |   1.56s | `(unnamed)` |
|  2.2% |  0.3ms |  27.4ms | `(unnamed)` |
|  1.0% |  0.1ms | 241.7ms | `(unnamed)` |
|  0.7% |  0.1ms |   1.56s | `(unnamed)` |

##### `JavascriptModulesPlugin`

|     % |  Time |   Start | Thread      |
| ----: | ----: | ------: | ----------- |
| 10.9% | 1.3ms |  62.4ms | `(unnamed)` |
| 10.4% | 1.2ms | 238.8ms | `(unnamed)` |
|  9.8% | 1.2ms |   2.35s | `(unnamed)` |
|  8.7% | 1.0ms | 724.6ms | `(unnamed)` |
|  7.3% | 0.9ms |   6.29s | `(unnamed)` |

##### `ModuleConcatenationPlugin`

|     % |  Time |   Start | Thread      |
| ----: | ----: | ------: | ----------- |
| 87.9% | 7.7ms |   2.15s | `(unnamed)` |
| 10.0% | 0.9ms | 228.8ms | `(unnamed)` |
|  2.0% | 0.2ms |  32.4ms | `(unnamed)` |
|  0.1% | 8.0µs |  47.7ms | `(unnamed)` |

##### `ImportMetaPlugin`

|     % |  Time |   Start | Thread      |
| ----: | ----: | ------: | ----------- |
| 16.2% | 1.4ms |   1.40s | `(unnamed)` |
| 10.2% | 0.9ms |  77.4ms | `(unnamed)` |
|  4.9% | 0.4ms | 262.5ms | `(unnamed)` |
|  2.8% | 0.2ms |  30.7ms | `(unnamed)` |
|  1.5% | 0.1ms | 727.1ms | `(unnamed)` |

##### `UseStrictPlugin`

|     % |   Time |   Start | Thread      |
| ----: | -----: | ------: | ----------- |
| 70.9% |  5.3ms |   1.04s | `(unnamed)` |
| 23.1% |  1.7ms |  75.2ms | `(unnamed)` |
|  1.0% |  0.1ms |  91.0ms | `(unnamed)` |
|  0.7% |  0.1ms | 733.3ms | `(unnamed)` |
|  0.4% | 32.0µs |  30.3ms | `(unnamed)` |

##### `SplitChunksPlugin`

|     % |  Time |  Start | Thread      |
| ----: | ----: | -----: | ----------- |
| 92.5% | 6.5ms |  2.14s | `(unnamed)` |
|  7.5% | 0.5ms | 25.2ms | `(unnamed)` |

##### `ESMModulesPlugin`

|     % |  Time |   Start | Thread      |
| ----: | ----: | ------: | ----------- |
| 88.2% | 5.9ms |  64.1ms | `(unnamed)` |
|  3.9% | 0.3ms | 726.2ms | `(unnamed)` |
|  3.5% | 0.2ms | 261.6ms | `(unnamed)` |
|  2.2% | 0.1ms |  29.0ms | `(unnamed)` |
|  1.9% | 0.1ms | 174.8ms | `(unnamed)` |

##### `ImportParserPlugin`

|     % |  Time | Start | Thread      |
| ----: | ----: | ----: | ----------- |
| 26.3% | 1.7ms | 2.08s | `(unnamed)` |
|  9.3% | 0.6ms | 1.14s | `(unnamed)` |
|  8.5% | 0.6ms | 1.89s | `(unnamed)` |
|  6.3% | 0.4ms | 2.02s | `(unnamed)` |
|  2.2% | 0.1ms | 2.04s | `(unnamed)` |

##### `CommonJsImportsParserPlugin`

|     % |   Time |   Start | Thread      |
| ----: | -----: | ------: | ----------- |
| 12.7% |  0.3ms |   1.08s | `(unnamed)` |
|  5.6% |  0.1ms |   1.06s | `(unnamed)` |
|  5.1% |  0.1ms |   1.08s | `(unnamed)` |
|  2.0% | 45.0µs | 204.1ms | `(unnamed)` |
|  1.6% | 36.0µs | 836.6ms | `(unnamed)` |

##### `URLParserPlugin`

|     % |  Time | Start | Thread      |
| ----: | ----: | ----: | ----------- |
| 24.5% | 0.4ms | 1.52s | `(unnamed)` |
| 13.9% | 0.3ms | 2.01s | `(unnamed)` |
|  8.7% | 0.2ms | 1.95s | `(unnamed)` |
|  7.7% | 0.1ms | 2.02s | `(unnamed)` |
|  7.6% | 0.1ms | 1.08s | `(unnamed)` |

##### `ESMDetectionParserPlugin`

|     % |  Time |   Start | Thread      |
| ----: | ----: | ------: | ----------- |
| 16.1% | 0.2ms |  90.8ms | `(unnamed)` |
| 11.1% | 0.1ms | 803.9ms | `(unnamed)` |
| 10.8% | 0.1ms |   1.48s | `(unnamed)` |
| 10.3% | 0.1ms |   1.04s | `(unnamed)` |
|  5.8% | 0.1ms | 747.6ms | `(unnamed)` |

##### `AMDDefineDependencyParserPlugin`

|      % |  Time | Start | Thread      |
| -----: | ----: | ----: | ----------- |
| 100.0% | 0.5ms | 1.70s | `(unnamed)` |

##### `AMDRequireDependenciesBlockParserPlugin`

|     % |   Time | Start | Thread      |
| ----: | -----: | ----: | ----------- |
| 87.2% |  0.4ms | 1.08s | `(unnamed)` |
|  5.2% | 23.0µs | 1.70s | `(unnamed)` |
|  4.6% | 20.0µs | 1.08s | `(unnamed)` |
|  3.0% | 13.0µs | 1.08s | `(unnamed)` |

##### `ESMTopLevelThisParserPlugin`

|     % |   Time | Start | Thread      |
| ----: | -----: | ----: | ----------- |
| 44.4% |  0.1ms | 1.39s | `(unnamed)` |
|  7.8% | 23.0µs | 1.12s | `(unnamed)` |
|  4.1% | 12.0µs | 1.57s | `(unnamed)` |
|  1.0% |  3.0µs | 1.39s | `(unnamed)` |
|  1.0% |  3.0µs | 1.58s | `(unnamed)` |

### Count

Thread spans with the most occurrences recorded.

|     % |  Count | Span                              |
| ----: | -----: | --------------------------------- |
| 37.4% | 60,953 | `JavascriptParser`                |
| 17.1% | 27,829 | `InnerGraphPlugin`                |
| 12.3% | 20,053 | `SideEffectsFlagPlugin`           |
|  9.9% | 16,079 | `ESMExportDependencyParserPlugin` |
|  4.8% |  7,754 | `ESMImportDependencyParserPlugin` |
|  4.4% |  7,150 | `ConstPlugin`                     |
|  3.9% |  6,423 | `ImportMetaPlugin`                |
|  2.3% |  3,803 | `CompatibilityPlugin`             |
|  2.3% |  3,770 | `APIPlugin`                       |
|  1.8% |  2,941 | `ImportParserPlugin`              |
|  1.7% |  2,846 | `ConstExportsPlugin`              |
|  0.8% |  1,365 | `CommonJsImportsParserPlugin`     |
|  0.2% |    398 | `CommonJsExportsParserPlugin`     |
|  0.2% |    299 | `DefinePlugin`                    |
|  0.1% |    171 | `ESMTopLevelThisParserPlugin`     |
|  0.1% |    137 | `JavascriptModulesPlugin`         |
|  0.1% |    122 | `HtmlModulesPlugin`               |
| <0.1% |     76 | `JavascriptMetaInfoPlugin`        |
| <0.1% |     73 | `RuntimePlugin`                   |
| <0.1% |     72 | `URLParserPlugin`                 |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % |  Count | Span                                  |
| ----: | -----: | ------------------------------------- |
| 17.1% | 27,829 | `InnerGraphPlugin`                    |
| 12.3% | 20,053 | `SideEffectsFlagPlugin`               |
|  4.4% |  7,150 | `ConstPlugin`                         |
|  3.9% |  6,423 | `ImportMetaPlugin`                    |
|  2.3% |  3,803 | `CompatibilityPlugin`                 |
|  2.3% |  3,770 | `APIPlugin`                           |
|  1.7% |  2,846 | `ConstExportsPlugin`                  |
|  0.2% |    299 | `DefinePlugin`                        |
|  0.1% |    137 | `JavascriptModulesPlugin`             |
|  0.1% |    122 | `HtmlModulesPlugin`                   |
| <0.1% |     76 | `JavascriptMetaInfoPlugin`            |
| <0.1% |     73 | `RuntimePlugin`                       |
| <0.1% |     66 | `AsyncWebAssemblyModulesPlugin`       |
| <0.1% |     62 | `ExternalModuleFactoryPlugin`         |
| <0.1% |     61 | `AssetModulesPlugin`                  |
| <0.1% |     61 | `SourceMapDevToolModuleOptionsPlugin` |
| <0.1% |     41 | `mini-css-extract-plugin`             |
| <0.1% |     41 | `UseStrictPlugin`                     |
| <0.1% |     40 | `LoaderPlugin`                        |
| <0.1% |     32 | `NormalModuleFactory`                 |

##### Parsing

|     % |  Count | Span                                      |
| ----: | -----: | ----------------------------------------- |
| 37.4% | 60,953 | `JavascriptParser`                        |
|  9.9% | 16,079 | `ESMExportDependencyParserPlugin`         |
|  4.8% |  7,754 | `ESMImportDependencyParserPlugin`         |
|  1.8% |  2,941 | `ImportParserPlugin`                      |
|  0.8% |  1,365 | `CommonJsImportsParserPlugin`             |
|  0.2% |    398 | `CommonJsExportsParserPlugin`             |
|  0.1% |    171 | `ESMTopLevelThisParserPlugin`             |
| <0.1% |     72 | `URLParserPlugin`                         |
| <0.1% |     35 | `ESMDetectionParserPlugin`                |
| <0.1% |      4 | `AMDRequireDependenciesBlockParserPlugin` |
| <0.1% |      1 | `AMDDefineDependencyParserPlugin`         |

## Longest async spans

Spans of operations that stay pending while threads do other work. Async spans overlap one another, so their times can sum to more than the trace's duration.

### Elapsed time

Async spans with the most time elapsed from start to end.

|  Time | Count |   Mean |     Max | Span                  |
| ----: | ----: | -----: | ------: | --------------------- |
| 8.33s |    92 | 90.5ms | 843.5ms | `NormalModuleFactory` |

#### Longest instances

Instances of each span with the most time.

##### `NormalModuleFactory`

|     % |    Time |   Start |
| ----: | ------: | ------: |
| 10.1% | 843.5ms | 752.6ms |
| 10.1% | 843.5ms | 752.6ms |
|  7.2% | 600.4ms | 807.8ms |
|  7.2% | 600.3ms | 807.8ms |
|  6.0% | 497.1ms | 931.9ms |

### Count

Async spans with the most occurrences recorded.

|      % | Count | Span                  |
| -----: | ----: | --------------------- |
| 100.0% |    92 | `NormalModuleFactory` |

# CPU profile

Spent 6.40s over 4,046 samples (1.6ms per sample).

| Category           |     % |    Time | Samples |
| ------------------ | ----: | ------: | ------: |
| Idle               | 41.0% |   2.62s |   1,657 |
| Third-party        | 31.4% |   2.01s |   1,269 |
| Standard library   | 14.6% | 936.8ms |     592 |
| Native             |  6.8% | 433.6ms |     274 |
| Garbage collector  |  4.8% | 305.4ms |     193 |
| Unknown            |  1.2% |  79.1ms |      50 |
| Regular expression |  0.3% |  17.4ms |      11 |

Paths starting with `./` or `../` are relative to `/src/todomvc/examples/react/public/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 2.62s (41.0%) (idle)
├── … 1.24s (19.4%) iterateNormalLoaders at ../node_modules/webpack/lib/loaders/LoaderRunner.js:497:30
│   ├── … 889.3ms (13.9%, self 0.6%, self 1.2% globally) (anonymous)
│   │   ├── … 473.2ms (7.4%, self 0.9%, self 1.5% globally) (anonymous) at ../node_modules/webpack/lib/debug/ProfilingPlugin.js:647:47
│   │   │   ├── 153.5ms (2.4%) begin at ../node_modules/chrome-trace-event/dist/trace-event.js:114:10
│   │   │   │   └── 147.2ms (2.3%) (anonymous) at 127:16
│   │   │   │       ├── 93.4ms (1.5%, self 1.3%, self 2.6% globally) _pushString at 92:16
│   │   │   │       └── … 14.2ms (0.2%) hrtime
│   │   │   └── 259.5ms (4.1%) 24 more callees, led by (2.5%) end at ../node_modules/chrome-trace-event/dist/trace-event.js:117:8
│   │   └── … 367.1ms (5.7%) (anonymous) at ../node_modules/webpack/lib/module/NormalModule.js:1947:38
│   │       └── 364.0ms (5.7%) parse at ../node_modules/webpack/lib/javascript/JavascriptParser.js:6335:7
│   │           └── 360.8ms (5.6%) 5 more callees, led by (3.7%) _parse at 7598:15
│   └── 352.9ms (5.5%) runSyncOrAsync at 377:24
│       └── 352.9ms (5.5%) LOADER_EXECUTION at 426:44
│           ├── … 275.3ms (4.3%) (anonymous) at node:internal/modules/cjs/loader:1152:24
│           │   ├── … 194.6ms (3.0%) (anonymous) at node:internal/modules/cjs/loader:1638:37
│           │   │   ├── 98.1ms (1.5%, self 1.1%, self 4.2% globally) wrapSafe at 1578:18
│           │   │   └── 94.9ms (1.5%) 26 more callees, led by (0.2%) (anonymous) at ../node_modules/@babel/traverse/lib/path/index.js:1:1
│           │   └── 55.4ms (0.9%) resolveForCJSWithHooks at 1002:32 …
│           └── 53.8ms (0.8%) loader at ../node_modules/css-loader/dist/index.js:19:22 …
├── 1.06s (16.6%) processTicksAndRejections at node:internal/process/task_queues:72:35
│   ├── 436.8ms (6.8%) runMicrotasks
│   │   └── 436.8ms (6.8%) 10 more callees, led by (2.1%) (anonymous) at ../node_modules/html-webpack-plugin/index.js:1454:13
│   ├── … 278.5ms (4.3%) Readable.read at node:internal/streams/readable:647:35
│   │   ├── 69.6ms (1.1%) fromList at 1582:18
│   │   └── 180.4ms (2.8%) 2 more callees, led by (2.8%) emit at node:events:465:44
│   └── 319.7ms (5.0%) 10 more callees, led by (2.8%) (anonymous) at ../node_modules/webpack/lib/debug/ProfilingPlugin.js:636:6
├── 345.0ms (5.4%) processImmediate at node:internal/timers:437:28
│   ├── … 303.8ms (4.7%) _startProcessing2 at ../node_modules/webpack/lib/util/AsyncQueue.js:398:19
│   │   ├── … 215.2ms (3.4%) (anonymous) at node:internal/modules/cjs/loader:1152:24
│   │   │   ├── … 139.3ms (2.2%) (anonymous) at node:internal/modules/cjs/loader:1638:37
│   │   │   │   ├── 87.0ms (1.4%, self 0.9%) wrapSafe at 1578:18
│   │   │   │   │   └── 31.6ms (0.5%, self 1.3% globally) compileFunctionForCJSLoader
│   │   │   │   └── 49.1ms (0.8%) 20 more callees, led by (0.1%) (anonymous) at ../node_modules/@babel/types/lib/index.js:1:1
│   │   │   └── 47.5ms (0.7%) 2 more callees, led by (0.7%) resolveForCJSWithHooks at 1002:32
│   │   └── 58.6ms (0.9%) 6 more callees, led by (0.6%) _factorizeModule at ../node_modules/webpack/lib/Compilation.js:2330:18
│   └── 34.8ms (0.5%) 2 more callees, led by (0.5%) runNextTicks at node:internal/process/task_queues:63:22
├── 305.4ms (4.8%) (garbage collector)
├── 34.8ms (0.5%) (program)
└── 792.8ms (12.4%) 20 more root frames, led by (2.9%) async.call.result.err.err at ../node_modules/gensync/index.js:219:9
```

## Hottest functions

### Self time

Functions with the most time spent within the function body, excluding callees.

|     % |    Time | Samples | Function                      | Location                                                           |
| ----: | ------: | ------: | ----------------------------- | ------------------------------------------------------------------ |
| 41.0% |   2.62s |   1,657 | `(idle)`                      | `<unknown>`                                                        |
|  4.8% | 305.4ms |     193 | `(garbage collector)`         | `<unknown>`                                                        |
|  4.2% | 267.4ms |     169 | `wrapSafe`                    | `node:internal/modules/cjs/loader:1578:18`                         |
|  2.6% | 164.6ms |     104 | `_pushString`                 | `../node_modules/chrome-trace-event/dist/trace-event.js:92:16`     |
|  1.5% |  93.4ms |      59 | `(anonymous)`                 | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:647:47`      |
|  1.3% |  83.9ms |      53 | `compileFunctionForCJSLoader` | `<unknown>`                                                        |
|  1.2% |  79.1ms |      50 | `(anonymous)`                 | `<unknown>`                                                        |
|  1.1% |  71.2ms |      45 | `fromList`                    | `node:internal/streams/readable:1582:18`                           |
|  0.8% |  50.6ms |      32 | `internalModuleStat`          | `<unknown>`                                                        |
|  0.8% |  49.1ms |      31 | `utf8Write`                   | `node:internal/buffer:1061:39`                                     |
|  0.8% |  49.1ms |      31 | `readFileUtf8`                | `<unknown>`                                                        |
|  0.7% |  44.3ms |      28 | `(anonymous)`                 | `../node_modules/chrome-trace-event/dist/trace-event.js:127:16`    |
|  0.6% |  38.0ms |      24 | `getNearestParentPackageJSON` | `<unknown>`                                                        |
|  0.5% |  34.8ms |      22 | `(program)`                   | `<unknown>`                                                        |
|  0.5% |  34.8ms |      22 | `addNames`                    | `../node_modules/ajv/dist/compile/codegen/index.js:637:18`         |
|  0.5% |  31.6ms |      20 | `FastBuffer`                  | `node:internal/buffer:960:14`                                      |
|  0.5% |  30.1ms |      19 | `nextToken`                   | `../node_modules/webpack/lib/javascript/syntax-parser.js:10968:11` |
|  0.5% |  30.1ms |      19 | `writeBuffers`                | `<unknown>`                                                        |
|  0.4% |  28.5ms |      18 | `Readable.read`               | `node:internal/streams/readable:647:35`                            |
|  0.4% |  26.9ms |      17 | `create`                      | `../node_modules/tapable/lib/HookCodeFactory.js:14:8`              |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Idle

|     % |  Time | Samples | Function | Location    |
| ----: | ----: | ------: | -------- | ----------- |
| 41.0% | 2.62s |   1,657 | `(idle)` | `<unknown>` |

##### Third-party

|    % |    Time | Samples | Function              | Location                                                                       |
| ---: | ------: | ------: | --------------------- | ------------------------------------------------------------------------------ |
| 2.6% | 164.6ms |     104 | `_pushString`         | `../node_modules/chrome-trace-event/dist/trace-event.js:92:16`                 |
| 1.5% |  93.4ms |      59 | `(anonymous)`         | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:647:47`                  |
| 0.7% |  44.3ms |      28 | `(anonymous)`         | `../node_modules/chrome-trace-event/dist/trace-event.js:127:16`                |
| 0.5% |  34.8ms |      22 | `addNames`            | `../node_modules/ajv/dist/compile/codegen/index.js:637:18`                     |
| 0.5% |  30.1ms |      19 | `nextToken`           | `../node_modules/webpack/lib/javascript/syntax-parser.js:10968:11`             |
| 0.4% |  26.9ms |      17 | `create`              | `../node_modules/tapable/lib/HookCodeFactory.js:14:8`                          |
| 0.4% |  23.7ms |      15 | `evCommon`            | `../node_modules/chrome-trace-event/dist/trace-event.js:11:18`                 |
| 0.3% |  17.4ms |      11 | `parseStatement`      | `../node_modules/webpack/lib/javascript/syntax-parser.js:13325:16`             |
| 0.3% |  17.4ms |      11 | `_visit`              | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:745:8`                |
| 0.2% |  15.8ms |      10 | `(anonymous)`         | `../node_modules/@babel/traverse/lib/path/index.js:1:1`                        |
| 0.2% |  15.8ms |      10 | `end`                 | `../node_modules/chrome-trace-event/dist/trace-event.js:117:8`                 |
| 0.2% |  14.2ms |       9 | `process`             | `../node_modules/webpack/lib/config/WebpackOptionsApply.js:87:9`               |
| 0.2% |  14.2ms |       9 | `serialize`           | `../node_modules/terser-webpack-plugin/dist/serialize-javascript.js:82:36`     |
| 0.2% |  14.2ms |       9 | `parseMaybeAssign`    | `../node_modules/webpack/lib/javascript/syntax-parser.js:15595:18`             |
| 0.2% |  12.7ms |       8 | `(anonymous)`         | `../node_modules/webpack-sources/lib/helpers/streamAndGetSourceAndMap.js:65:3` |
| 0.2% |  12.7ms |       8 | `readWord`            | `../node_modules/webpack/lib/javascript/syntax-parser.js:12559:10`             |
| 0.2% |  11.1ms |       7 | `_resolve`            | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:1044:10`              |
| 0.2% |  11.1ms |       7 | `next`                | `../node_modules/webpack/lib/javascript/syntax-parser.js:11481:6`              |
| 0.2% |  11.1ms |       7 | `parseExprSubscripts` | `../node_modules/webpack/lib/javascript/syntax-parser.js:14884:21`             |
| 0.1% |   9.5ms |       6 | `(anonymous)`         | `../node_modules/webpack-sources/lib/ConcatSource.js:230:5`                    |

##### Standard library

|    % |    Time | Samples | Function                       | Location                                   |
| ---: | ------: | ------: | ------------------------------ | ------------------------------------------ |
| 4.2% | 267.4ms |     169 | `wrapSafe`                     | `node:internal/modules/cjs/loader:1578:18` |
| 1.1% |  71.2ms |      45 | `fromList`                     | `node:internal/streams/readable:1582:18`   |
| 0.8% |  49.1ms |      31 | `utf8Write`                    | `node:internal/buffer:1061:39`             |
| 0.5% |  31.6ms |      20 | `FastBuffer`                   | `node:internal/buffer:960:14`              |
| 0.4% |  28.5ms |      18 | `Readable.read`                | `node:internal/streams/readable:647:35`    |
| 0.3% |  22.2ms |      14 | `fromStringFast`               | `node:buffer:447:24`                       |
| 0.3% |  22.2ms |      14 | `get`                          | `node:internal/bootstrap/node:436:8`       |
| 0.3% |  19.0ms |      12 | `readFileSync`                 | `node:fs:434:22`                           |
| 0.3% |  17.4ms |      11 | `readableAddChunkPushByteMode` | `node:internal/streams/readable:463:38`    |
| 0.2% |  14.2ms |       9 | `flow`                         | `node:internal/streams/readable:1280:14`   |
| 0.2% |  14.2ms |       9 | `ondata`                       | `node:internal/streams/readable:1007:18`   |
| 0.2% |  14.2ms |       9 | `(anonymous)`                  | `node:internal/modules/cjs/loader:665:28`  |
| 0.2% |  12.7ms |       8 | `write`                        | `node:buffer:635:12`                       |
| 0.2% |  12.7ms |       8 | `normalizeString`              | `node:path:90:25`                          |
| 0.2% |  11.1ms |       7 | `writev`                       | `node:fs:940:16`                           |
| 0.2% |  11.1ms |       7 | `(anonymous)`                  | `node:internal/modules/cjs/loader:1152:24` |
| 0.1% |   9.5ms |       6 | `WriteStream._writev`          | `node:internal/fs/streams:497:41`          |
| 0.1% |   9.5ms |       6 | `_write`                       | `node:internal/streams/writable:453:16`    |
| 0.1% |   9.5ms |       6 | `writeOrBuffer`                | `node:internal/streams/writable:548:23`    |
| 0.1% |   9.5ms |       6 | `addChunk`                     | `node:internal/streams/readable:550:18`    |

##### Native

|     % |   Time | Samples | Function                      | Location    |
| ----: | -----: | ------: | ----------------------------- | ----------- |
|  1.3% | 83.9ms |      53 | `compileFunctionForCJSLoader` | `<unknown>` |
|  0.8% | 50.6ms |      32 | `internalModuleStat`          | `<unknown>` |
|  0.8% | 49.1ms |      31 | `readFileUtf8`                | `<unknown>` |
|  0.6% | 38.0ms |      24 | `getNearestParentPackageJSON` | `<unknown>` |
|  0.5% | 34.8ms |      22 | `(program)`                   | `<unknown>` |
|  0.5% | 30.1ms |      19 | `writeBuffers`                | `<unknown>` |
|  0.4% | 25.3ms |      16 | `stat`                        | `<unknown>` |
|  0.4% | 23.7ms |      15 | `hrtime`                      | `<unknown>` |
|  0.3% | 19.0ms |      12 | `lstat`                       | `<unknown>` |
|  0.3% | 17.4ms |      11 | `readlink`                    | `<unknown>` |
|  0.2% | 12.7ms |       8 | `open`                        | `<unknown>` |
|  0.2% | 12.7ms |       8 | `writeBuffer`                 | `<unknown>` |
|  0.1% |  7.9ms |       5 | `read`                        | `<unknown>` |
|  0.1% |  6.3ms |       4 | `FSReqCallback`               | `<unknown>` |
|  0.1% |  4.7ms |       3 | `existsSync`                  | `<unknown>` |
|  0.1% |  4.7ms |       3 | `close`                       | `<unknown>` |
| <0.1% |  3.2ms |       2 | `readPackageJSON`             | `<unknown>` |
| <0.1% |  1.6ms |       1 | `Instance`                    | `<unknown>` |
| <0.1% |  1.6ms |       1 | `_next2`                      | `<unknown>` |
| <0.1% |  1.6ms |       1 | `compileFunction`             | `<unknown>` |

##### Garbage collector

|    % |    Time | Samples | Function              | Location    |
| ---: | ------: | ------: | --------------------- | ----------- |
| 4.8% | 305.4ms |     193 | `(garbage collector)` | `<unknown>` |

##### Unknown

|    % |   Time | Samples | Function      | Location    |
| ---: | -----: | ------: | ------------- | ----------- |
| 1.2% | 79.1ms |      50 | `(anonymous)` | `<unknown>` |

#### Lines

Lines with the largest contribution to each function's self time.

##### `wrapSafe` (`node:internal/modules/cjs/loader:1578:18`)

|     % |    Time | Samples | Location                                |
| ----: | ------: | ------: | --------------------------------------- |
| 99.4% | 265.9ms |     168 | `node:internal/modules/cjs/loader:1620` |
|  0.6% |   1.6ms |       1 | `node:internal/modules/cjs/loader:1623` |

##### `_pushString` (`../node_modules/chrome-trace-event/dist/trace-event.js:92:16`)

|      % |    Time | Samples | Location                                                     |
| -----: | ------: | ------: | ------------------------------------------------------------ |
| 100.0% | 164.6ms |     104 | `../node_modules/chrome-trace-event/dist/trace-event.js:101` |

##### `(anonymous)` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:647:47`)

|     % |   Time | Samples | Location                                                   |
| ----: | -----: | ------: | ---------------------------------------------------------- |
| 50.8% | 47.5ms |      30 | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:663` |
| 25.4% | 23.7ms |      15 | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:672` |
| 15.3% | 14.2ms |       9 | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:655` |
|  3.4% |  3.2ms |       2 | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:647` |
|  1.7% |  1.6ms |       1 | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:130` |

##### `compileFunctionForCJSLoader` (`<unknown>`)

|      % |   Time | Samples | Location |
| -----: | -----: | ------: | -------- |
| 100.0% | 83.9ms |      53 | 1620     |

##### `(anonymous)` (`<unknown>`)

|     % |   Time | Samples | Location |
| ----: | -----: | ------: | -------- |
| 20.0% | 15.8ms |      10 | 1068     |
| 14.0% | 11.1ms |       7 | 9        |
| 10.0% |  7.9ms |       5 | 474      |
|  6.0% |  4.7ms |       3 | 27       |
|  6.0% |  4.7ms |       3 | 21       |

##### `fromList` (`node:internal/streams/readable:1582:18`)

|     % |   Time | Samples | Location                              |
| ----: | -----: | ------: | ------------------------------------- |
| 91.1% | 64.9ms |      41 | `node:internal/streams/readable:1673` |
|  2.2% |  1.6ms |       1 | `node:internal/streams/readable:1602` |
|  2.2% |  1.6ms |       1 | `node:internal/streams/readable:1671` |
|  2.2% |  1.6ms |       1 | `node:internal/streams/readable:1676` |
|  2.2% |  1.6ms |       1 | `node:internal/streams/readable:1582` |

##### `internalModuleStat` (`<unknown>`)

|      % |   Time | Samples | Location |
| -----: | -----: | ------: | -------- |
| 100.0% | 50.6ms |      32 | 258      |

##### `utf8Write` (`node:internal/buffer:1061:39`)

|      % |   Time | Samples | Location                    |
| -----: | -----: | ------: | --------------------------- |
| 100.0% | 49.1ms |      31 | `node:internal/buffer:1068` |

##### `readFileUtf8` (`<unknown>`)

|      % |   Time | Samples | Location |
| -----: | -----: | ------: | -------- |
| 100.0% | 49.1ms |      31 | 441      |

##### `(anonymous)` (`../node_modules/chrome-trace-event/dist/trace-event.js:127:16`)

|     % |   Time | Samples | Location                                                     |
| ----: | -----: | ------: | ------------------------------------------------------------ |
| 46.4% | 20.6ms |      13 | `../node_modules/chrome-trace-event/dist/trace-event.js:141` |
| 42.9% | 19.0ms |      12 | `../node_modules/chrome-trace-event/dist/trace-event.js:138` |
|  7.1% |  3.2ms |       2 | `../node_modules/chrome-trace-event/dist/trace-event.js:136` |
|  3.6% |  1.6ms |       1 | `../node_modules/chrome-trace-event/dist/trace-event.js:128` |

##### `getNearestParentPackageJSON` (`<unknown>`)

|      % |   Time | Samples | Location |
| -----: | -----: | ------: | -------- |
| 100.0% | 38.0ms |      24 | 134      |

##### `addNames` (`../node_modules/ajv/dist/compile/codegen/index.js:637:18`)

|      % |   Time | Samples | Location                                                |
| -----: | -----: | ------: | ------------------------------------------------------- |
| 100.0% | 34.8ms |      22 | `../node_modules/ajv/dist/compile/codegen/index.js:639` |

##### `FastBuffer` (`node:internal/buffer:960:14`)

|      % |   Time | Samples | Location                   |
| -----: | -----: | ------: | -------------------------- |
| 100.0% | 31.6ms |      20 | `node:internal/buffer:961` |

##### `nextToken` (`../node_modules/webpack/lib/javascript/syntax-parser.js:10968:11`)

|     % |  Time | Samples | Location                                                        |
| ----: | ----: | ------: | --------------------------------------------------------------- |
| 21.1% | 6.3ms |       4 | `../node_modules/webpack/lib/javascript/syntax-parser.js:9438`  |
| 21.1% | 6.3ms |       4 | `../node_modules/webpack/lib/javascript/syntax-parser.js:11051` |
| 15.8% | 4.7ms |       3 | `../node_modules/webpack/lib/javascript/syntax-parser.js:11006` |
| 10.5% | 3.2ms |       2 | `../node_modules/webpack/lib/javascript/syntax-parser.js:11036` |
|  5.3% | 1.6ms |       1 | `../node_modules/webpack/lib/javascript/syntax-parser.js:11133` |

##### `writeBuffers` (`<unknown>`)

|      % |   Time | Samples | Location |
| -----: | -----: | ------: | -------- |
| 100.0% | 30.1ms |      19 | 961      |

##### `Readable.read` (`node:internal/streams/readable:647:35`)

|     % |   Time | Samples | Location                             |
| ----: | -----: | ------: | ------------------------------------ |
| 50.0% | 14.2ms |       9 | `node:internal/streams/readable:782` |
| 11.1% |  3.2ms |       2 | `node:internal/streams/readable:660` |
|  5.6% |  1.6ms |       1 | `node:internal/streams/readable:468` |
|  5.6% |  1.6ms |       1 | `node:internal/streams/readable:656` |
|  5.6% |  1.6ms |       1 | `node:internal/streams/readable:518` |

##### `create` (`../node_modules/tapable/lib/HookCodeFactory.js:14:8`)

|     % |   Time | Samples | Location                                            |
| ----: | -----: | ------: | --------------------------------------------------- |
| 52.9% | 14.2ms |       9 | `../node_modules/tapable/lib/HookCodeFactory.js:19` |
| 23.5% |  6.3ms |       4 | `../node_modules/tapable/lib/HookCodeFactory.js:21` |
| 17.6% |  4.7ms |       3 | `../node_modules/tapable/lib/HookCodeFactory.js:31` |
|  5.9% |  1.6ms |       1 | `../node_modules/tapable/lib/HookCodeFactory.js:20` |

##### `stat` (`<unknown>`)

|      % |   Time | Samples | Location |
| -----: | -----: | ------: | -------- |
| 100.0% | 25.3ms |      16 | 1663     |

##### `evCommon` (`../node_modules/chrome-trace-event/dist/trace-event.js:11:18`)

|     % |   Time | Samples | Location                                                    |
| ----: | -----: | ------: | ----------------------------------------------------------- |
| 66.7% | 15.8ms |      10 | `../node_modules/chrome-trace-event/dist/trace-event.js:12` |
| 13.3% |  3.2ms |       2 | `../node_modules/chrome-trace-event/dist/trace-event.js:16` |
| 13.3% |  3.2ms |       2 | `../node_modules/chrome-trace-event/dist/trace-event.js:17` |
|  6.7% |  1.6ms |       1 | `../node_modules/chrome-trace-event/dist/trace-event.js:13` |

##### `hrtime` (`<unknown>`)

|      % |   Time | Samples | Location |
| -----: | -----: | ------: | -------- |
| 100.0% | 23.7ms |      15 | 82       |

##### `fromStringFast` (`node:buffer:447:24`)

|     % |   Time | Samples | Location          |
| ----: | -----: | ------: | ----------------- |
| 50.0% | 11.1ms |       7 | `node:buffer:466` |
| 14.3% |  3.2ms |       2 | `node:buffer:464` |
| 14.3% |  3.2ms |       2 | `node:buffer:961` |
|  7.1% |  1.6ms |       1 | `node:buffer:463` |
|  7.1% |  1.6ms |       1 | `node:buffer:166` |

##### `get` (`node:internal/bootstrap/node:436:8`)

|     % |   Time | Samples | Location                           |
| ----: | -----: | ------: | ---------------------------------- |
| 92.9% | 20.6ms |      13 | `node:internal/bootstrap/node:436` |
|  7.1% |  1.6ms |       1 | `node:internal/bootstrap/node:437` |

##### `readFileSync` (`node:fs:434:22`)

|      % |   Time | Samples | Location      |
| -----: | -----: | ------: | ------------- |
| 100.0% | 19.0ms |      12 | `node:fs:441` |

##### `lstat` (`<unknown>`)

|      % |   Time | Samples | Location |
| -----: | -----: | ------: | -------- |
| 100.0% | 19.0ms |      12 | 2786     |

##### `parseStatement` (`../node_modules/webpack/lib/javascript/syntax-parser.js:13325:16`)

|     % |  Time | Samples | Location                                                        |
| ----: | ----: | ------: | --------------------------------------------------------------- |
| 27.3% | 4.7ms |       3 | `../node_modules/webpack/lib/javascript/syntax-parser.js:13340` |
| 18.2% | 3.2ms |       2 | `../node_modules/webpack/lib/javascript/syntax-parser.js:13359` |
|  9.1% | 1.6ms |       1 | `../node_modules/webpack/lib/javascript/syntax-parser.js:13341` |
|  9.1% | 1.6ms |       1 | `../node_modules/webpack/lib/javascript/syntax-parser.js:13335` |
|  9.1% | 1.6ms |       1 | `../node_modules/webpack/lib/javascript/syntax-parser.js:13402` |

##### `readlink` (`<unknown>`)

|      % |   Time | Samples | Location |
| -----: | -----: | ------: | -------- |
| 100.0% | 17.4ms |      11 | 1772     |

##### `_visit` (`../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:745:8`)

|     % |  Time | Samples | Location                                                      |
| ----: | ----: | ------: | ------------------------------------------------------------- |
| 18.2% | 3.2ms |       2 | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:748` |
|  9.1% | 1.6ms |       1 | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:938` |
|  9.1% | 1.6ms |       1 | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:790` |
|  9.1% | 1.6ms |       1 | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:774` |
|  9.1% | 1.6ms |       1 | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:857` |

##### `readableAddChunkPushByteMode` (`node:internal/streams/readable:463:38`)

|     % |  Time | Samples | Location                             |
| ----: | ----: | ------: | ------------------------------------ |
| 54.5% | 9.5ms |       6 | `node:internal/streams/readable:512` |
| 27.3% | 4.7ms |       3 | `node:internal/streams/readable:463` |
| 18.2% | 3.2ms |       2 | `node:internal/streams/readable:472` |

##### `(anonymous)` (`../node_modules/@babel/traverse/lib/path/index.js:1:1`)

|     % |  Time | Samples | Location                                                |
| ----: | ----: | ------: | ------------------------------------------------------- |
| 60.0% | 9.5ms |       6 | `../node_modules/@babel/traverse/lib/path/index.js:276` |
| 40.0% | 6.3ms |       4 | `../node_modules/@babel/traverse/lib/path/index.js:273` |

##### `end` (`../node_modules/chrome-trace-event/dist/trace-event.js:117:8`)

|     % |  Time | Samples | Location                                                     |
| ----: | ----: | ------: | ------------------------------------------------------------ |
| 20.0% | 3.2ms |       2 | `../node_modules/chrome-trace-event/dist/trace-event.js:136` |
| 20.0% | 3.2ms |       2 | `../node_modules/chrome-trace-event/dist/trace-event.js:137` |
| 20.0% | 3.2ms |       2 | `../node_modules/chrome-trace-event/dist/trace-event.js:138` |
| 10.0% | 1.6ms |       1 | `../node_modules/chrome-trace-event/dist/trace-event.js:141` |
| 10.0% | 1.6ms |       1 | `../node_modules/chrome-trace-event/dist/trace-event.js:16`  |

##### `process` (`../node_modules/webpack/lib/config/WebpackOptionsApply.js:87:9`)

|     % |  Time | Samples | Location                                                         |
| ----: | ----: | ------: | ---------------------------------------------------------------- |
| 11.1% | 1.6ms |       1 | `../node_modules/webpack/lib/config/WebpackOptionsApply.js:677`  |
| 11.1% | 1.6ms |       1 | `../node_modules/webpack/lib/config/WebpackOptionsApply.js:1261` |
| 11.1% | 1.6ms |       1 | `../node_modules/webpack/lib/config/WebpackOptionsApply.js:637`  |
| 11.1% | 1.6ms |       1 | `../node_modules/webpack/lib/config/WebpackOptionsApply.js:623`  |
| 11.1% | 1.6ms |       1 | `../node_modules/webpack/lib/config/WebpackOptionsApply.js:606`  |

##### `serialize` (`../node_modules/terser-webpack-plugin/dist/serialize-javascript.js:82:36`)

|     % |   Time | Samples | Location                                                                 |
| ----: | -----: | ------: | ------------------------------------------------------------------------ |
| 77.8% | 11.1ms |       7 | `../node_modules/terser-webpack-plugin/dist/serialize-javascript.js:208` |
| 22.2% |  3.2ms |       2 | `../node_modules/terser-webpack-plugin/dist/serialize-javascript.js:230` |

##### `flow` (`node:internal/streams/readable:1280:14`)

|      % |   Time | Samples | Location                              |
| -----: | -----: | ------: | ------------------------------------- |
| 100.0% | 14.2ms |       9 | `node:internal/streams/readable:1283` |

##### `ondata` (`node:internal/streams/readable:1007:18`)

|     % |  Time | Samples | Location                              |
| ----: | ----: | ------: | ------------------------------------- |
| 66.7% | 9.5ms |       6 | `node:internal/streams/readable:1007` |
| 11.1% | 1.6ms |       1 | `node:internal/streams/readable:1012` |
| 11.1% | 1.6ms |       1 | `node:internal/streams/readable:488`  |
| 11.1% | 1.6ms |       1 | `node:internal/streams/readable:1009` |

##### `parseMaybeAssign` (`../node_modules/webpack/lib/javascript/syntax-parser.js:15595:18`)

|     % |  Time | Samples | Location                                                        |
| ----: | ----: | ------: | --------------------------------------------------------------- |
| 33.3% | 4.7ms |       3 | `../node_modules/webpack/lib/javascript/syntax-parser.js:15644` |
| 33.3% | 4.7ms |       3 | `../node_modules/webpack/lib/javascript/syntax-parser.js:15605` |
| 11.1% | 1.6ms |       1 | `../node_modules/webpack/lib/javascript/syntax-parser.js:15710` |
| 11.1% | 1.6ms |       1 | `../node_modules/webpack/lib/javascript/syntax-parser.js:15626` |
| 11.1% | 1.6ms |       1 | `../node_modules/webpack/lib/javascript/syntax-parser.js:15636` |

##### `(anonymous)` (`node:internal/modules/cjs/loader:665:28`)

|     % |  Time | Samples | Location                               |
| ----: | ----: | ------: | -------------------------------------- |
| 33.3% | 4.7ms |       3 | `node:internal/modules/cjs/loader:674` |
| 22.2% | 3.2ms |       2 | `node:internal/modules/cjs/loader:694` |
| 11.1% | 1.6ms |       1 | `node:internal/modules/cjs/loader:749` |
| 11.1% | 1.6ms |       1 | `node:internal/modules/cjs/loader:673` |
| 11.1% | 1.6ms |       1 | `node:internal/modules/cjs/loader:719` |

##### `(anonymous)` (`../node_modules/webpack-sources/lib/helpers/streamAndGetSourceAndMap.js:65:3`)

|     % |  Time | Samples | Location                                                                     |
| ----: | ----: | ------: | ---------------------------------------------------------------------------- |
| 37.5% | 4.7ms |       3 | `../node_modules/webpack-sources/lib/helpers/streamAndGetSourceAndMap.js:75` |
| 25.0% | 3.2ms |       2 | `../node_modules/webpack-sources/lib/helpers/streamAndGetSourceAndMap.js:91` |
| 25.0% | 3.2ms |       2 | `../node_modules/webpack-sources/lib/helpers/streamAndGetSourceAndMap.js:65` |
| 12.5% | 1.6ms |       1 | `../node_modules/webpack-sources/lib/helpers/streamAndGetSourceAndMap.js:74` |

##### `write` (`node:buffer:635:12`)

|     % |  Time | Samples | Location           |
| ----: | ----: | ------: | ------------------ |
| 62.5% | 7.9ms |       5 | `node:buffer:635`  |
| 37.5% | 4.7ms |       3 | `node:buffer:1068` |

##### `open` (`<unknown>`)

|     % |   Time | Samples | Location |
| ----: | -----: | ------: | -------- |
| 87.5% | 11.1ms |       7 | 387      |
| 12.5% |  1.6ms |       1 | 550      |

##### `writeBuffer` (`<unknown>`)

|      % |   Time | Samples | Location |
| -----: | -----: | ------: | -------- |
| 100.0% | 12.7ms |       8 | 845      |

##### `readWord` (`../node_modules/webpack/lib/javascript/syntax-parser.js:12559:10`)

|     % |  Time | Samples | Location                                                        |
| ----: | ----: | ------: | --------------------------------------------------------------- |
| 37.5% | 4.7ms |       3 | `../node_modules/webpack/lib/javascript/syntax-parser.js:12582` |
| 25.0% | 3.2ms |       2 | `../node_modules/webpack/lib/javascript/syntax-parser.js:12567` |
| 25.0% | 3.2ms |       2 | `../node_modules/webpack/lib/javascript/syntax-parser.js:12592` |
| 12.5% | 1.6ms |       1 | `../node_modules/webpack/lib/javascript/syntax-parser.js:12560` |

##### `normalizeString` (`node:path:90:25`)

|     % |  Time | Samples | Location        |
| ----: | ----: | ------: | --------------- |
| 37.5% | 4.7ms |       3 | `node:path:98`  |
| 25.0% | 3.2ms |       2 | `node:path:119` |
| 12.5% | 1.6ms |       1 | `node:path:138` |
| 12.5% | 1.6ms |       1 | `node:path:108` |
| 12.5% | 1.6ms |       1 | `node:path:90`  |

##### `_resolve` (`../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:1044:10`)

|     % |  Time | Samples | Location                                                       |
| ----: | ----: | ------: | -------------------------------------------------------------- |
| 85.7% | 9.5ms |       6 | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:1050` |
| 14.3% | 1.6ms |       1 | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:1071` |

##### `writev` (`node:fs:940:16`)

|     % |  Time | Samples | Location      |
| ----: | ----: | ------: | ------------- |
| 85.7% | 9.5ms |       6 | `node:fs:961` |
| 14.3% | 1.6ms |       1 | `node:fs:955` |

##### `next` (`../node_modules/webpack/lib/javascript/syntax-parser.js:11481:6`)

|      % |   Time | Samples | Location                                                        |
| -----: | -----: | ------: | --------------------------------------------------------------- |
| 100.0% | 11.1ms |       7 | `../node_modules/webpack/lib/javascript/syntax-parser.js:11497` |

##### `parseExprSubscripts` (`../node_modules/webpack/lib/javascript/syntax-parser.js:14884:21`)

|     % |  Time | Samples | Location                                                        |
| ----: | ----: | ------: | --------------------------------------------------------------- |
| 85.7% | 9.5ms |       6 | `../node_modules/webpack/lib/javascript/syntax-parser.js:14902` |
| 14.3% | 1.6ms |       1 | `../node_modules/webpack/lib/javascript/syntax-parser.js:14914` |

##### `(anonymous)` (`node:internal/modules/cjs/loader:1152:24`)

|     % |  Time | Samples | Location                                |
| ----: | ----: | ------: | --------------------------------------- |
| 28.6% | 3.2ms |       2 | `node:internal/modules/cjs/loader:1241` |
| 28.6% | 3.2ms |       2 | `node:internal/modules/cjs/loader:1160` |
| 14.3% | 1.6ms |       1 | `node:internal/modules/cjs/loader:1261` |
| 14.3% | 1.6ms |       1 | `node:internal/modules/cjs/loader:1161` |
| 14.3% | 1.6ms |       1 | `node:internal/modules/cjs/loader:1175` |

##### `(anonymous)` (`../node_modules/webpack-sources/lib/ConcatSource.js:230:5`)

|     % |  Time | Samples | Location                                                  |
| ----: | ----: | ------: | --------------------------------------------------------- |
| 33.3% | 3.2ms |       2 | `../node_modules/webpack-sources/lib/ConcatSource.js:281` |
| 33.3% | 3.2ms |       2 | `../node_modules/webpack-sources/lib/ConcatSource.js:230` |
| 16.7% | 1.6ms |       1 | `../node_modules/webpack-sources/lib/ConcatSource.js:239` |
| 16.7% | 1.6ms |       1 | `../node_modules/webpack-sources/lib/ConcatSource.js:259` |

##### `WriteStream._writev` (`node:internal/fs/streams:497:41`)

|     % |  Time | Samples | Location                       |
| ----: | ----: | ------: | ------------------------------ |
| 33.3% | 3.2ms |       2 | `node:internal/fs/streams:503` |
| 33.3% | 3.2ms |       2 | `node:internal/fs/streams:506` |
| 16.7% | 1.6ms |       1 | `node:internal/fs/streams:535` |
| 16.7% | 1.6ms |       1 | `node:internal/fs/streams:961` |

##### `_write` (`node:internal/streams/writable:453:16`)

|     % |  Time | Samples | Location                             |
| ----: | ----: | ------: | ------------------------------------ |
| 66.7% | 6.3ms |       4 | `node:internal/streams/writable:501` |
| 16.7% | 1.6ms |       1 | `node:internal/streams/writable:454` |
| 16.7% | 1.6ms |       1 | `node:internal/streams/writable:466` |

##### `writeOrBuffer` (`node:internal/streams/writable:548:23`)

|     % |  Time | Samples | Location                             |
| ----: | ----: | ------: | ------------------------------------ |
| 33.3% | 3.2ms |       2 | `node:internal/streams/writable:579` |
| 33.3% | 3.2ms |       2 | `node:internal/streams/writable:559` |
| 16.7% | 1.6ms |       1 | `node:internal/streams/writable:265` |
| 16.7% | 1.6ms |       1 | `node:internal/streams/writable:549` |

##### `addChunk` (`node:internal/streams/readable:550:18`)

|     % |  Time | Samples | Location                             |
| ----: | ----: | ------: | ------------------------------------ |
| 50.0% | 4.7ms |       3 | `node:internal/streams/readable:550` |
| 33.3% | 3.2ms |       2 | `node:internal/streams/readable:572` |
| 16.7% | 1.6ms |       1 | `node:internal/streams/readable:858` |

##### `read` (`<unknown>`)

|      % |  Time | Samples | Location |
| -----: | ----: | ------: | -------- |
| 100.0% | 7.9ms |       5 | 109      |

##### `FSReqCallback` (`<unknown>`)

|     % |  Time | Samples | Location |
| ----: | ----: | ------: | -------- |
| 50.0% | 3.2ms |       2 | 955      |
| 25.0% | 1.6ms |       1 | 843      |
| 25.0% | 1.6ms |       1 | 304      |

##### `existsSync` (`<unknown>`)

|      % |  Time | Samples | Location |
| -----: | ----: | ------: | -------- |
| 100.0% | 4.7ms |       3 | 291      |

##### `close` (`<unknown>`)

|      % |  Time | Samples | Location |
| -----: | ----: | ------: | -------- |
| 100.0% | 4.7ms |       3 | 125      |

##### `readPackageJSON` (`<unknown>`)

|      % |  Time | Samples | Location |
| -----: | ----: | ------: | -------- |
| 100.0% | 3.2ms |       2 | 110      |

##### `Instance` (`<unknown>`)

|      % |  Time | Samples | Location |
| -----: | ----: | ------: | -------- |
| 100.0% | 1.6ms |       1 | 227      |

##### `_next2` (`<unknown>`)

|      % |  Time | Samples | Location |
| -----: | ----: | ------: | -------- |
| 100.0% | 1.6ms |       1 | 8        |

##### `compileFunction` (`<unknown>`)

|      % |  Time | Samples | Location |
| -----: | ----: | ------: | -------- |
| 100.0% | 1.6ms |       1 | 396      |

#### Callers

Callers with the largest contribution to each function's self time. Inlining can make caller attribution imprecise.

##### `wrapSafe` (`node:internal/modules/cjs/loader:1578:18`)

|      % |    Time | Samples | Caller        | Location                                   |
| -----: | ------: | ------: | ------------- | ------------------------------------------ |
| 100.0% | 267.4ms |     169 | `(anonymous)` | `node:internal/modules/cjs/loader:1638:37` |

##### `_pushString` (`../node_modules/chrome-trace-event/dist/trace-event.js:92:16`)

|      % |    Time | Samples | Caller        | Location                                                        |
| -----: | ------: | ------: | ------------- | --------------------------------------------------------------- |
| 100.0% | 164.6ms |     104 | `(anonymous)` | `../node_modules/chrome-trace-event/dist/trace-event.js:127:16` |

##### `(anonymous)` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:647:47`)

|     % |   Time | Samples | Caller               | Location                                                             |
| ----: | -----: | ------: | -------------------- | -------------------------------------------------------------------- |
| 89.8% | 83.9ms |      53 | `(anonymous)`        | `<unknown>`                                                          |
|  3.4% |  3.2ms |       2 | `_next1`             | `<unknown>`                                                          |
|  1.7% |  1.6ms |       1 | `_next20`            | `<unknown>`                                                          |
|  1.7% |  1.6ms |       1 | `_next42`            | `<unknown>`                                                          |
|  1.7% |  1.6ms |       1 | `evaluateExpression` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:6194:20` |

##### `compileFunctionForCJSLoader` (`<unknown>`)

|      % |   Time | Samples | Caller     | Location                                   |
| -----: | -----: | ------: | ---------- | ------------------------------------------ |
| 100.0% | 83.9ms |      53 | `wrapSafe` | `node:internal/modules/cjs/loader:1578:18` |

##### `(anonymous)` (`<unknown>`)

|     % |   Time | Samples | Caller                        | Location                                                             |
| ----: | -----: | ------: | ----------------------------- | -------------------------------------------------------------------- |
| 20.0% | 15.8ms |      10 | `utf8Write`                   | `node:internal/buffer:1061:39`                                       |
| 14.0% | 11.1ms |       7 | `_preWalkVariableDeclaration` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4043:29` |
| 10.0% |  7.9ms |       5 | `createFromString`            | `node:buffer:474:26`                                                 |
| 10.0% |  7.9ms |       5 | `evaluateExpression`          | `../node_modules/webpack/lib/javascript/JavascriptParser.js:6194:20` |
|  8.0% |  6.3ms |       4 | `CALL_ASYNC_DELEGATE`         | `../node_modules/tapable/lib/Hook.js:19:29`                          |

##### `fromList` (`node:internal/streams/readable:1582:18`)

|     % |   Time | Samples | Caller          | Location                                 |
| ----: | -----: | ------: | --------------- | ---------------------------------------- |
| 97.8% | 69.6ms |      44 | `Readable.read` | `node:internal/streams/readable:647:35`  |
|  2.2% |  1.6ms |       1 | `flow`          | `node:internal/streams/readable:1280:14` |

##### `internalModuleStat` (`<unknown>`)

|      % |   Time | Samples | Caller | Location                                  |
| -----: | -----: | ------: | ------ | ----------------------------------------- |
| 100.0% | 50.6ms |      32 | `stat` | `node:internal/modules/cjs/loader:249:14` |

##### `utf8Write` (`node:internal/buffer:1061:39`)

|      % |   Time | Samples | Caller  | Location             |
| -----: | -----: | ------: | ------- | -------------------- |
| 100.0% | 49.1ms |      31 | `write` | `node:buffer:635:12` |

##### `readFileUtf8` (`<unknown>`)

|      % |   Time | Samples | Caller         | Location         |
| -----: | -----: | ------: | -------------- | ---------------- |
| 100.0% | 49.1ms |      31 | `readFileSync` | `node:fs:434:22` |

##### `(anonymous)` (`../node_modules/chrome-trace-event/dist/trace-event.js:127:16`)

|     % |   Time | Samples | Caller  | Location                                                        |
| ----: | -----: | ------: | ------- | --------------------------------------------------------------- |
| 50.0% | 22.2ms |      14 | `begin` | `../node_modules/chrome-trace-event/dist/trace-event.js:114:10` |
| 50.0% | 22.2ms |      14 | `end`   | `../node_modules/chrome-trace-event/dist/trace-event.js:117:8`  |

##### `getNearestParentPackageJSON` (`<unknown>`)

|      % |   Time | Samples | Caller                        | Location                                           |
| -----: | -----: | ------: | ----------------------------- | -------------------------------------------------- |
| 100.0% | 38.0ms |      24 | `getNearestParentPackageJSON` | `node:internal/modules/package_json_reader:133:37` |

##### `addNames` (`../node_modules/ajv/dist/compile/codegen/index.js:637:18`)

|     % |   Time | Samples | Caller         | Location                                                   |
| ----: | -----: | ------: | -------------- | ---------------------------------------------------------- |
| 50.0% | 17.4ms |      11 | `get names`    | `../node_modules/ajv/dist/compile/codegen/index.js:234:14` |
| 31.8% | 11.1ms |       7 | `(anonymous)`  | `../node_modules/ajv/dist/compile/codegen/index.js:181:34` |
| 13.6% |  4.7ms |       3 | `addExprNames` | `../node_modules/ajv/dist/compile/codegen/index.js:642:22` |
|  4.5% |  1.6ms |       1 | `get names`    | `../node_modules/ajv/dist/compile/codegen/index.js:299:14` |

##### `FastBuffer` (`node:internal/buffer:960:14`)

|     % |   Time | Samples | Caller               | Location                       |
| ----: | -----: | ------: | -------------------- | ------------------------------ |
| 90.0% | 28.5ms |      18 | `createUnsafeBuffer` | `node:internal/buffer:1094:28` |
| 10.0% |  3.2ms |       2 | `fromStringFast`     | `node:buffer:447:24`           |

##### `nextToken` (`../node_modules/webpack/lib/javascript/syntax-parser.js:10968:11`)

|      % |   Time | Samples | Caller | Location                                                          |
| -----: | -----: | ------: | ------ | ----------------------------------------------------------------- |
| 100.0% | 30.1ms |      19 | `next` | `../node_modules/webpack/lib/javascript/syntax-parser.js:11481:6` |

##### `writeBuffers` (`<unknown>`)

|      % |   Time | Samples | Caller   | Location         |
| -----: | -----: | ------: | -------- | ---------------- |
| 100.0% | 30.1ms |      19 | `writev` | `node:fs:940:16` |

##### `Readable.read` (`node:internal/streams/readable:647:35`)

|      % |   Time | Samples | Caller | Location                                 |
| -----: | -----: | ------: | ------ | ---------------------------------------- |
| 100.0% | 28.5ms |      18 | `flow` | `node:internal/streams/readable:1280:14` |

##### `create` (`../node_modules/tapable/lib/HookCodeFactory.js:14:8`)

|     % |   Time | Samples | Caller    | Location                                                   |
| ----: | -----: | ------: | --------- | ---------------------------------------------------------- |
| 41.2% | 11.1ms |       7 | `COMPILE` | `../node_modules/tapable/lib/SyncBailHook.js:35:17`        |
| 35.3% |  9.5ms |       6 | `COMPILE` | `../node_modules/tapable/lib/SyncHook.js:30:17`            |
| 11.8% |  3.2ms |       2 | `COMPILE` | `../node_modules/tapable/lib/AsyncSeriesBailHook.js:26:17` |
|  5.9% |  1.6ms |       1 | `COMPILE` | `../node_modules/tapable/lib/SyncWaterfallHook.js:39:17`   |
|  5.9% |  1.6ms |       1 | `COMPILE` | `../node_modules/tapable/lib/AsyncSeriesHook.js:21:17`     |

##### `stat` (`<unknown>`)

|      % |   Time | Samples | Caller | Location          |
| -----: | -----: | ------: | ------ | ----------------- |
| 100.0% | 25.3ms |      16 | `stat` | `node:fs:1654:14` |

##### `evCommon` (`../node_modules/chrome-trace-event/dist/trace-event.js:11:18`)

|      % |   Time | Samples | Caller        | Location                                                        |
| -----: | -----: | ------: | ------------- | --------------------------------------------------------------- |
| 100.0% | 23.7ms |      15 | `(anonymous)` | `../node_modules/chrome-trace-event/dist/trace-event.js:127:16` |

##### `hrtime` (`<unknown>`)

|      % |   Time | Samples | Caller   | Location                                 |
| -----: | -----: | ------: | -------- | ---------------------------------------- |
| 100.0% | 23.7ms |      15 | `hrtime` | `node:internal/process/per_thread:81:16` |

##### `fromStringFast` (`node:buffer:447:24`)

|      % |   Time | Samples | Caller       | Location             |
| -----: | -----: | ------: | ------------ | -------------------- |
| 100.0% | 22.2ms |      14 | `fromString` | `node:buffer:480:20` |

##### `get` (`node:internal/bootstrap/node:436:8`)

|      % |   Time | Samples | Caller     | Location                                                       |
| -----: | -----: | ------: | ---------- | -------------------------------------------------------------- |
| 100.0% | 22.2ms |      14 | `evCommon` | `../node_modules/chrome-trace-event/dist/trace-event.js:11:18` |

##### `readFileSync` (`node:fs:434:22`)

|      % |   Time | Samples | Caller            | Location                                   |
| -----: | -----: | ------: | ----------------- | ------------------------------------------ |
| 100.0% | 19.0ms |      12 | `defaultLoadImpl` | `node:internal/modules/cjs/loader:1078:25` |

##### `lstat` (`<unknown>`)

|      % |   Time | Samples | Caller         | Location          |
| -----: | -----: | ------: | -------------- | ----------------- |
| 100.0% | 19.0ms |      12 | `realpathSync` | `node:fs:2710:22` |

##### `parseStatement` (`../node_modules/webpack/lib/javascript/syntax-parser.js:13325:16`)

|     % |   Time | Samples | Caller                | Location                                                           |
| ----: | -----: | ------: | --------------------- | ------------------------------------------------------------------ |
| 63.6% | 11.1ms |       7 | `parseBlock`          | `../node_modules/webpack/lib/javascript/syntax-parser.js:13753:12` |
| 27.3% |  4.7ms |       3 | `parseTopLevel`       | `../node_modules/webpack/lib/javascript/syntax-parser.js:13261:15` |
|  9.1% |  1.6ms |       1 | `_parseIfStatementAt` | `../node_modules/webpack/lib/javascript/syntax-parser.js:13809:21` |

##### `readlink` (`<unknown>`)

|      % |   Time | Samples | Caller     | Location          |
| -----: | -----: | ------: | ---------- | ----------------- |
| 100.0% | 17.4ms |      11 | `readlink` | `node:fs:1767:18` |

##### `_visit` (`../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:745:8`)

|     % |   Time | Samples | Caller      | Location                                                         |
| ----: | -----: | ------: | ----------- | ---------------------------------------------------------------- |
| 63.6% | 11.1ms |       7 | `_visit`    | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:745:8`  |
| 36.4% |  6.3ms |       4 | `_visitAll` | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:595:11` |

##### `readableAddChunkPushByteMode` (`node:internal/streams/readable:463:38`)

|      % |   Time | Samples | Caller          | Location                                |
| -----: | -----: | ------: | --------------- | --------------------------------------- |
| 100.0% | 17.4ms |      11 | `Readable.push` | `node:internal/streams/readable:387:35` |

##### `(anonymous)` (`../node_modules/@babel/traverse/lib/path/index.js:1:1`)

|      % |   Time | Samples | Caller        | Location                                   |
| -----: | -----: | ------: | ------------- | ------------------------------------------ |
| 100.0% | 15.8ms |      10 | `(anonymous)` | `node:internal/modules/cjs/loader:1638:37` |

##### `end` (`../node_modules/chrome-trace-event/dist/trace-event.js:117:8`)

|      % |   Time | Samples | Caller        | Location                                                      |
| -----: | -----: | ------: | ------------- | ------------------------------------------------------------- |
| 100.0% | 15.8ms |      10 | `(anonymous)` | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:647:47` |

##### `process` (`../node_modules/webpack/lib/config/WebpackOptionsApply.js:87:9`)

|      % |   Time | Samples | Caller           | Location                                        |
| -----: | -----: | ------: | ---------------- | ----------------------------------------------- |
| 100.0% | 14.2ms |       9 | `createCompiler` | `../node_modules/webpack/lib/webpack.js:159:24` |

##### `serialize` (`../node_modules/terser-webpack-plugin/dist/serialize-javascript.js:82:36`)

|      % |   Time | Samples | Caller        | Location                                                     |
| -----: | -----: | ------: | ------------- | ------------------------------------------------------------ |
| 100.0% | 14.2ms |       9 | `(anonymous)` | `../node_modules/terser-webpack-plugin/dist/index.js:462:27` |

##### `flow` (`node:internal/streams/readable:1280:14`)

|      % |   Time | Samples | Caller    | Location                                 |
| -----: | -----: | ------: | --------- | ---------------------------------------- |
| 100.0% | 14.2ms |       9 | `resume_` | `node:internal/streams/readable:1254:17` |

##### `ondata` (`node:internal/streams/readable:1007:18`)

|     % |  Time | Samples | Caller          | Location                                 |
| ----: | ----: | ------: | --------------- | ---------------------------------------- |
| 44.4% | 6.3ms |       4 | `emit`          | `node:events:465:44`                     |
| 44.4% | 6.3ms |       4 | `flow`          | `node:internal/streams/readable:1280:14` |
| 11.1% | 1.6ms |       1 | `Readable.read` | `node:internal/streams/readable:647:35`  |

##### `parseMaybeAssign` (`../node_modules/webpack/lib/javascript/syntax-parser.js:15595:18`)

|     % |  Time | Samples | Caller              | Location                                                           |
| ----: | ----: | ------: | ------------------- | ------------------------------------------------------------------ |
| 55.6% | 7.9ms |       5 | `parseExpression`   | `../node_modules/webpack/lib/javascript/syntax-parser.js:15234:17` |
| 22.2% | 3.2ms |       2 | `parseExprList`     | `../node_modules/webpack/lib/javascript/syntax-parser.js:14951:15` |
| 11.1% | 1.6ms |       1 | `_parseVarInto`     | `../node_modules/webpack/lib/javascript/syntax-parser.js:13667:15` |
| 11.1% | 1.6ms |       1 | `parseFunctionBody` | `../node_modules/webpack/lib/javascript/syntax-parser.js:14549:19` |

##### `(anonymous)` (`node:internal/modules/cjs/loader:665:28`)

|     % |   Time | Samples | Caller               | Location                                   |
| ----: | -----: | ------: | -------------------- | ------------------------------------------ |
| 88.9% | 12.7ms |       8 | `(anonymous)`        | `node:internal/modules/cjs/loader:1282:35` |
| 11.1% |  1.6ms |       1 | `defaultResolveImpl` | `node:internal/modules/cjs/loader:1007:30` |

##### `(anonymous)` (`../node_modules/webpack-sources/lib/helpers/streamAndGetSourceAndMap.js:65:3`)

|     % |  Time | Samples | Caller        | Location                                                     |
| ----: | ----: | ------: | ------------- | ------------------------------------------------------------ |
| 75.0% | 9.5ms |       6 | `(anonymous)` | `../node_modules/webpack-sources/lib/ConcatSource.js:230:5`  |
| 25.0% | 3.2ms |       2 | `(anonymous)` | `../node_modules/webpack-sources/lib/ReplaceSource.js:344:4` |

##### `write` (`node:buffer:635:12`)

|     % |  Time | Samples | Caller           | Location             |
| ----: | ----: | ------: | ---------------- | -------------------- |
| 75.0% | 9.5ms |       6 | `fromStringFast` | `node:buffer:447:24` |
| 25.0% | 3.2ms |       2 | `fromString`     | `node:buffer:480:20` |

##### `open` (`<unknown>`)

|     % |   Time | Samples | Caller     | Location         |
| ----: | -----: | ------: | ---------- | ---------------- |
| 87.5% | 11.1ms |       7 | `readFile` | `node:fs:362:18` |
| 12.5% |  1.6ms |       1 | `open`     | `node:fs:532:14` |

##### `writeBuffer` (`<unknown>`)

|      % |   Time | Samples | Caller  | Location         |
| -----: | -----: | ------: | ------- | ---------------- |
| 100.0% | 12.7ms |       8 | `write` | `node:fs:811:15` |

##### `readWord` (`../node_modules/webpack/lib/javascript/syntax-parser.js:12559:10`)

|     % |   Time | Samples | Caller      | Location                                                           |
| ----: | -----: | ------: | ----------- | ------------------------------------------------------------------ |
| 87.5% | 11.1ms |       7 | `nextToken` | `../node_modules/webpack/lib/javascript/syntax-parser.js:10968:11` |
| 12.5% |  1.6ms |       1 | `next`      | `../node_modules/webpack/lib/javascript/syntax-parser.js:11481:6`  |

##### `normalizeString` (`node:path:90:25`)

|     % |  Time | Samples | Caller        | Location                                  |
| ----: | ----: | ------: | ------------- | ----------------------------------------- |
| 62.5% | 7.9ms |       5 | `resolve`     | `node:path:1210:10`                       |
| 25.0% | 3.2ms |       2 | `normalize`   | `node:path:1258:12`                       |
| 12.5% | 1.6ms |       1 | `(anonymous)` | `node:internal/modules/cjs/loader:665:28` |

##### `_resolve` (`../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:1044:10`)

|      % |   Time | Samples | Caller         | Location                                                          |
| -----: | -----: | ------: | -------------- | ----------------------------------------------------------------- |
| 100.0% | 11.1ms |       7 | `analyzeScope` | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:1109:22` |

##### `writev` (`node:fs:940:16`)

|      % |   Time | Samples | Caller      | Location                          |
| -----: | -----: | ------: | ----------- | --------------------------------- |
| 100.0% | 11.1ms |       7 | `writevAll` | `node:internal/fs/streams:451:19` |

##### `next` (`../node_modules/webpack/lib/javascript/syntax-parser.js:11481:6`)

|     % |  Time | Samples | Caller         | Location                                                           |
| ----: | ----: | ------: | -------------- | ------------------------------------------------------------------ |
| 28.6% | 3.2ms |       2 | `eat`          | `../node_modules/webpack/lib/javascript/syntax-parser.js:10280:5`  |
| 28.6% | 3.2ms |       2 | `parseIdent`   | `../node_modules/webpack/lib/javascript/syntax-parser.js:12995:12` |
| 14.3% | 1.6ms |       1 | `parseExprOp`  | `../node_modules/webpack/lib/javascript/syntax-parser.js:15728:13` |
| 14.3% | 1.6ms |       1 | `parseLiteral` | `../node_modules/webpack/lib/javascript/syntax-parser.js:16854:14` |
| 14.3% | 1.6ms |       1 | `parseBlock`   | `../node_modules/webpack/lib/javascript/syntax-parser.js:13753:12` |

##### `parseExprSubscripts` (`../node_modules/webpack/lib/javascript/syntax-parser.js:14884:21`)

|      % |   Time | Samples | Caller            | Location                                                           |
| -----: | -----: | ------: | ----------------- | ------------------------------------------------------------------ |
| 100.0% | 11.1ms |       7 | `parseMaybeUnary` | `../node_modules/webpack/lib/javascript/syntax-parser.js:15430:17` |

##### `(anonymous)` (`node:internal/modules/cjs/loader:1152:24`)

|      % |   Time | Samples | Caller      | Location                          |
| -----: | -----: | ------: | ----------- | --------------------------------- |
| 100.0% | 11.1ms |       7 | `traceSync` | `node:diagnostics_channel:320:12` |

##### `(anonymous)` (`../node_modules/webpack-sources/lib/ConcatSource.js:230:5`)

|     % |  Time | Samples | Caller             | Location                                                                              |
| ----: | ----: | ------: | ------------------ | ------------------------------------------------------------------------------------- |
| 33.3% | 3.2ms |       2 | `(anonymous)`      | `../node_modules/webpack-sources/lib/ReplaceSource.js:344:4`                          |
| 33.3% | 3.2ms |       2 | `outerSourceIndex` | `../node_modules/webpack-sources/lib/helpers/streamChunksOfCombinedSourceMap.js:96:3` |
| 16.7% | 1.6ms |       1 | `(anonymous)`      | `../node_modules/webpack-sources/lib/helpers/streamAndGetSourceAndMap.js:65:3`        |
| 16.7% | 1.6ms |       1 | `(anonymous)`      | `../node_modules/webpack-sources/lib/OriginalSource.js:153:30`                        |

##### `WriteStream._writev` (`node:internal/fs/streams:497:41`)

|      % |  Time | Samples | Caller    | Location                                |
| -----: | ----: | ------: | --------- | --------------------------------------- |
| 100.0% | 9.5ms |       6 | `doWrite` | `node:internal/streams/writable:587:17` |

##### `_write` (`node:internal/streams/writable:453:16`)

|      % |  Time | Samples | Caller           | Location                                |
| -----: | ----: | ------: | ---------------- | --------------------------------------- |
| 100.0% | 9.5ms |       6 | `Writable.write` | `node:internal/streams/writable:504:36` |

##### `writeOrBuffer` (`node:internal/streams/writable:548:23`)

|     % |  Time | Samples | Caller   | Location                                |
| ----: | ----: | ------: | -------- | --------------------------------------- |
| 83.3% | 7.9ms |       5 | `_write` | `node:internal/streams/writable:453:16` |
| 16.7% | 1.6ms |       1 | `emit`   | `node:events:465:44`                    |

##### `addChunk` (`node:internal/streams/readable:550:18`)

|     % |  Time | Samples | Caller                         | Location                                                       |
| ----: | ----: | ------: | ------------------------------ | -------------------------------------------------------------- |
| 66.7% | 6.3ms |       4 | `readableAddChunkPushByteMode` | `node:internal/streams/readable:463:38`                        |
| 16.7% | 1.6ms |       1 | `_pushString`                  | `../node_modules/chrome-trace-event/dist/trace-event.js:92:16` |
| 16.7% | 1.6ms |       1 | `Readable.push`                | `node:internal/streams/readable:387:35`                        |

##### `read` (`<unknown>`)

|      % |  Time | Samples | Caller | Location                             |
| -----: | ----: | ------: | ------ | ------------------------------------ |
| 100.0% | 7.9ms |       5 | `read` | `node:internal/fs/read/context:85:7` |

##### `FSReqCallback` (`<unknown>`)

|     % |  Time | Samples | Caller              | Location         |
| ----: | ----: | ------: | ------------------- | ---------------- |
| 50.0% | 3.2ms |       2 | `writev`            | `node:fs:940:16` |
| 25.0% | 1.6ms |       1 | `write`             | `node:fs:811:15` |
| 25.0% | 1.6ms |       1 | `readFileAfterOpen` | `node:fs:294:27` |

##### `existsSync` (`<unknown>`)

|      % |  Time | Samples | Caller       | Location         |
| -----: | ----: | ------: | ------------ | ---------------- |
| 100.0% | 4.7ms |       3 | `existsSync` | `node:fs:284:20` |

##### `close` (`<unknown>`)

|      % |  Time | Samples | Caller  | Location                              |
| -----: | ----: | ------: | ------- | ------------------------------------- |
| 100.0% | 4.7ms |       3 | `close` | `node:internal/fs/read/context:112:8` |

##### `readPackageJSON` (`<unknown>`)

|      % |  Time | Samples | Caller | Location                                           |
| -----: | ----: | ------: | ------ | -------------------------------------------------- |
| 100.0% | 3.2ms |       2 | `read` | `node:internal/modules/package_json_reader:107:14` |

##### `Instance` (`<unknown>`)

|      % |  Time | Samples | Caller   | Location                                                    |
| -----: | ----: | ------: | -------- | ----------------------------------------------------------- |
| 100.0% | 1.6ms |       1 | `create` | `../node_modules/webpack/lib/util/hash/wasm-hash.js:219:16` |

##### `_next2` (`<unknown>`)

|      % |  Time | Samples | Caller        | Location    |
| -----: | ----: | ------: | ------------- | ----------- |
| 100.0% | 1.6ms |       1 | `(anonymous)` | `<unknown>` |

##### `compileFunction` (`<unknown>`)

|      % |  Time | Samples | Caller                     | Location                               |
| -----: | ----: | ------: | -------------------------- | -------------------------------------- |
| 100.0% | 1.6ms |       1 | `compileForInternalLoader` | `node:internal/bootstrap/realm:384:27` |

### Total time

Functions with the most time spent within the function and its callees. Every value includes callees.

|     % |    Time | Samples | Function                    | Location                                                            |
| ----: | ------: | ------: | --------------------------- | ------------------------------------------------------------------- |
| 41.0% |   2.62s |   1,657 | `(idle)`                    | `<unknown>`                                                         |
| 25.8% |   1.65s |   1,044 | `(anonymous)`               | `<unknown>`                                                         |
| 20.6% |   1.32s |     833 | `iterateNormalLoaders`      | `../node_modules/webpack/lib/loaders/LoaderRunner.js:497:30`        |
| 19.7% |   1.26s |     796 | `processResource`           | `../node_modules/webpack/lib/module/NormalModule.js:1531:22`        |
| 19.6% |   1.25s |     791 | `(anonymous)`               | `../node_modules/webpack/lib/loaders/LoaderRunner.js:548:55`        |
| 17.1% |   1.09s |     691 | `processTicksAndRejections` | `node:internal/process/task_queues:72:35`                           |
| 15.1% | 965.3ms |     610 | `processResult`             | `../node_modules/webpack/lib/module/NormalModule.js:1419:25`        |
| 15.1% | 965.3ms |     610 | `(anonymous)`               | `../node_modules/webpack/lib/module/NormalModule.js:1606:4`         |
| 15.1% | 965.3ms |     610 | `(anonymous)`               | `../node_modules/webpack/lib/loaders/LoaderRunner.js:911:56`        |
| 15.1% | 963.7ms |     609 | `finishResult`              | `../node_modules/webpack/lib/module/NormalModule.js:1454:24`        |
| 15.1% | 963.7ms |     609 | `(anonymous)`               | `../node_modules/webpack/lib/module/NormalModule.js:1435:5`         |
| 15.0% | 959.0ms |     606 | `(anonymous)`               | `../node_modules/webpack/lib/module/NormalModule.js:1947:38`        |
| 15.0% | 959.0ms |     606 | `(anonymous)`               | `../node_modules/webpack/lib/module/NormalModule.js:1809:67`        |
| 14.8% | 946.3ms |     598 | `parse`                     | `../node_modules/webpack/lib/javascript/JavascriptParser.js:6335:7` |
| 13.2% | 843.4ms |     533 | `traceSync`                 | `node:diagnostics_channel:320:12`                                   |
| 13.2% | 843.4ms |     533 | `wrapModuleLoad`            | `node:internal/modules/cjs/loader:228:24`                           |
| 13.2% | 843.4ms |     533 | `(anonymous)`               | `node:internal/modules/cjs/loader:1437:36`                          |
| 13.2% | 843.4ms |     533 | `require`                   | `node:internal/modules/helpers:134:19`                              |
| 13.1% | 841.9ms |     532 | `(anonymous)`               | `node:internal/modules/cjs/loader:1152:24`                          |
| 12.8% | 821.3ms |     519 | `(anonymous)`               | `node:internal/modules/cjs/loader:1414:33`                          |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Idle

|     % |  Time | Samples | Function | Location    |
| ----: | ----: | ------: | -------- | ----------- |
| 41.0% | 2.62s |   1,657 | `(idle)` | `<unknown>` |

##### Third-party

|     % |    Time | Samples | Function                  | Location                                                             |
| ----: | ------: | ------: | ------------------------- | -------------------------------------------------------------------- |
| 20.6% |   1.32s |     833 | `iterateNormalLoaders`    | `../node_modules/webpack/lib/loaders/LoaderRunner.js:497:30`         |
| 19.7% |   1.26s |     796 | `processResource`         | `../node_modules/webpack/lib/module/NormalModule.js:1531:22`         |
| 19.6% |   1.25s |     791 | `(anonymous)`             | `../node_modules/webpack/lib/loaders/LoaderRunner.js:548:55`         |
| 15.1% | 965.3ms |     610 | `processResult`           | `../node_modules/webpack/lib/module/NormalModule.js:1419:25`         |
| 15.1% | 965.3ms |     610 | `(anonymous)`             | `../node_modules/webpack/lib/module/NormalModule.js:1606:4`          |
| 15.1% | 965.3ms |     610 | `(anonymous)`             | `../node_modules/webpack/lib/loaders/LoaderRunner.js:911:56`         |
| 15.1% | 963.7ms |     609 | `finishResult`            | `../node_modules/webpack/lib/module/NormalModule.js:1454:24`         |
| 15.1% | 963.7ms |     609 | `(anonymous)`             | `../node_modules/webpack/lib/module/NormalModule.js:1435:5`          |
| 15.0% | 959.0ms |     606 | `(anonymous)`             | `../node_modules/webpack/lib/module/NormalModule.js:1947:38`         |
| 15.0% | 959.0ms |     606 | `(anonymous)`             | `../node_modules/webpack/lib/module/NormalModule.js:1809:67`         |
| 14.8% | 946.3ms |     598 | `parse`                   | `../node_modules/webpack/lib/javascript/JavascriptParser.js:6335:7`  |
| 10.3% | 659.9ms |     417 | `(anonymous)`             | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:647:47`        |
|  9.5% | 610.8ms |     386 | `walkStatements`          | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3062:16` |
|  9.5% | 609.2ms |     385 | `walkStatement`           | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3216:15` |
|  8.3% | 531.7ms |     336 | `walkBlockStatement`      | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3312:20` |
|  8.2% | 522.2ms |     330 | `walkFunctionDeclaration` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3662:25` |
|  7.9% | 503.2ms |     318 | `step`                    | `../node_modules/gensync/index.js:258:17`                            |
|  5.8% | 373.5ms |     236 | `runSyncOrAsync`          | `../node_modules/webpack/lib/loaders/LoaderRunner.js:377:24`         |
|  5.6% | 359.2ms |     227 | `LOADER_EXECUTION`        | `../node_modules/webpack/lib/loaders/LoaderRunner.js:426:44`         |
|  5.5% | 349.7ms |     221 | `walkExpression`          | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4404:16` |

##### Standard library

|     % |    Time | Samples | Function                    | Location                                   |
| ----: | ------: | ------: | --------------------------- | ------------------------------------------ |
| 17.1% |   1.09s |     691 | `processTicksAndRejections` | `node:internal/process/task_queues:72:35`  |
| 13.2% | 843.4ms |     533 | `traceSync`                 | `node:diagnostics_channel:320:12`          |
| 13.2% | 843.4ms |     533 | `wrapModuleLoad`            | `node:internal/modules/cjs/loader:228:24`  |
| 13.2% | 843.4ms |     533 | `(anonymous)`               | `node:internal/modules/cjs/loader:1437:36` |
| 13.2% | 843.4ms |     533 | `require`                   | `node:internal/modules/helpers:134:19`     |
| 13.1% | 841.9ms |     532 | `(anonymous)`               | `node:internal/modules/cjs/loader:1152:24` |
| 12.8% | 821.3ms |     519 | `(anonymous)`               | `node:internal/modules/cjs/loader:1414:33` |
| 12.8% | 819.7ms |     518 | `(anonymous)`               | `node:internal/modules/cjs/loader:1785:37` |
| 12.6% | 803.9ms |     508 | `(anonymous)`               | `node:internal/modules/cjs/loader:1638:37` |
|  5.5% | 354.5ms |     224 | `wrapSafe`                  | `node:internal/modules/cjs/loader:1578:18` |
|  5.4% | 345.0ms |     218 | `processImmediate`          | `node:internal/timers:437:28`              |
|  4.7% | 303.8ms |     192 | `resume_`                   | `node:internal/streams/readable:1254:17`   |
|  4.7% | 300.7ms |     190 | `flow`                      | `node:internal/streams/readable:1280:14`   |
|  4.3% | 278.5ms |     176 | `Readable.read`             | `node:internal/streams/readable:647:35`    |
|  3.3% | 210.5ms |     133 | `emit`                      | `node:events:465:44`                       |
|  3.0% | 193.1ms |     122 | `ondata`                    | `node:internal/streams/readable:1007:18`   |
|  2.8% | 180.4ms |     114 | `Writable.write`            | `node:internal/streams/writable:504:36`    |
|  2.8% | 178.8ms |     113 | `_write`                    | `node:internal/streams/writable:453:16`    |
|  2.5% | 161.4ms |     102 | `resolveForCJSWithHooks`    | `node:internal/modules/cjs/loader:1002:32` |
|  2.4% | 156.7ms |      99 | `defaultResolveImpl`        | `node:internal/modules/cjs/loader:1007:30` |

##### Native

|    % |    Time | Samples | Function                      | Location    |
| ---: | ------: | ------: | ----------------------------- | ----------- |
| 7.0% | 446.3ms |     282 | `runMicrotasks`               | `<unknown>` |
| 3.3% | 208.9ms |     132 | `_next0`                      | `<unknown>` |
| 1.3% |  83.9ms |      53 | `compileFunctionForCJSLoader` | `<unknown>` |
| 0.9% |  57.0ms |      36 | `_next3`                      | `<unknown>` |
| 0.8% |  50.6ms |      32 | `internalModuleStat`          | `<unknown>` |
| 0.8% |  49.1ms |      31 | `readFileUtf8`                | `<unknown>` |
| 0.8% |  49.1ms |      31 | `_next2`                      | `<unknown>` |
| 0.6% |  38.0ms |      24 | `getNearestParentPackageJSON` | `<unknown>` |
| 0.6% |  36.4ms |      23 | `_next1`                      | `<unknown>` |
| 0.5% |  34.8ms |      22 | `(program)`                   | `<unknown>` |
| 0.5% |  30.1ms |      19 | `writeBuffers`                | `<unknown>` |
| 0.4% |  28.5ms |      18 | `runInContext`                | `<unknown>` |
| 0.4% |  25.3ms |      16 | `stat`                        | `<unknown>` |
| 0.4% |  23.7ms |      15 | `hrtime`                      | `<unknown>` |
| 0.3% |  22.2ms |      14 | `get SubtleCrypto`            | `<unknown>` |
| 0.3% |  19.0ms |      12 | `lstat`                       | `<unknown>` |
| 0.3% |  17.4ms |      11 | `readlink`                    | `<unknown>` |
| 0.2% |  14.2ms |       9 | `_next20`                     | `<unknown>` |
| 0.2% |  12.7ms |       8 | `open`                        | `<unknown>` |
| 0.2% |  12.7ms |       8 | `writeBuffer`                 | `<unknown>` |

##### Garbage collector

|    % |    Time | Samples | Function              | Location    |
| ---: | ------: | ------: | --------------------- | ----------- |
| 4.8% | 305.4ms |     193 | `(garbage collector)` | `<unknown>` |

##### Unknown

|     % |  Time | Samples | Function      | Location    |
| ----: | ----: | ------: | ------------- | ----------- |
| 25.8% | 1.65s |   1,044 | `(anonymous)` | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `(anonymous)` (`<unknown>`)

|     % |    Time | Samples | Caller                | Location                                                             |
| ----: | ------: | ------: | --------------------- | -------------------------------------------------------------------- |
| 57.4% | 947.9ms |     599 | `processResult`       | `../node_modules/webpack/lib/module/NormalModule.js:1419:25`         |
| 57.0% | 941.6ms |     595 | `(anonymous)`         | `../node_modules/webpack/lib/module/NormalModule.js:1809:67`         |
| 17.5% | 289.6ms |     183 | `(anonymous)`         | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:636:6`         |
| 16.7% | 275.3ms |     174 | `CALL_ASYNC_DELEGATE` | `../node_modules/tapable/lib/Hook.js:19:29`                          |
| 13.5% | 223.1ms |     141 | `evaluateExpression`  | `../node_modules/webpack/lib/javascript/JavascriptParser.js:6194:20` |

##### `iterateNormalLoaders` (`../node_modules/webpack/lib/loaders/LoaderRunner.js:497:30`)

|     % |   Time | Samples | Caller        | Location                                                     |
| ----: | -----: | ------: | ------------- | ------------------------------------------------------------ |
| 95.0% |  1.25s |     791 | `(anonymous)` | `../node_modules/webpack/lib/loaders/LoaderRunner.js:548:55` |
|  5.9% | 77.5ms |      49 | `(anonymous)` | `../node_modules/webpack/lib/loaders/LoaderRunner.js:523:50` |
|  0.2% |  3.2ms |       2 | `(anonymous)` | `../node_modules/webpack/lib/loaders/LoaderRunner.js:596:5`  |

##### `processResource` (`../node_modules/webpack/lib/module/NormalModule.js:1531:22`)

|    % |  Time | Samples | Caller            | Location                                                     |
| ---: | ----: | ------: | ----------------- | ------------------------------------------------------------ |
| 0.8% | 9.5ms |       6 | `runMicrotasks`   | `<unknown>`                                                  |
| 0.6% | 7.9ms |       5 | `processResource` | `../node_modules/webpack/lib/loaders/LoaderRunner.js:538:25` |

##### `(anonymous)` (`../node_modules/webpack/lib/loaders/LoaderRunner.js:548:55`)

|      % |  Time | Samples | Caller            | Location                                                     |
| -----: | ----: | ------: | ----------------- | ------------------------------------------------------------ |
| 100.0% | 1.25s |     791 | `processResource` | `../node_modules/webpack/lib/module/NormalModule.js:1531:22` |

##### `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)

|    % |   Time | Samples | Caller         | Location                                  |
| ---: | -----: | ------: | -------------- | ----------------------------------------- |
| 3.0% | 33.2ms |      21 | `runNextTicks` | `node:internal/process/task_queues:63:22` |

##### `processResult` (`../node_modules/webpack/lib/module/NormalModule.js:1419:25`)

|      % |    Time | Samples | Caller        | Location                                                    |
| -----: | ------: | ------: | ------------- | ----------------------------------------------------------- |
| 100.0% | 965.3ms |     610 | `(anonymous)` | `../node_modules/webpack/lib/module/NormalModule.js:1606:4` |

##### `(anonymous)` (`../node_modules/webpack/lib/module/NormalModule.js:1606:4`)

|      % |    Time | Samples | Caller        | Location                                                     |
| -----: | ------: | ------: | ------------- | ------------------------------------------------------------ |
| 100.0% | 965.3ms |     610 | `(anonymous)` | `../node_modules/webpack/lib/loaders/LoaderRunner.js:911:56` |

##### `(anonymous)` (`../node_modules/webpack/lib/loaders/LoaderRunner.js:911:56`)

|      % |    Time | Samples | Caller                 | Location                                                     |
| -----: | ------: | ------: | ---------------------- | ------------------------------------------------------------ |
| 100.0% | 965.3ms |     610 | `iterateNormalLoaders` | `../node_modules/webpack/lib/loaders/LoaderRunner.js:497:30` |

##### `finishResult` (`../node_modules/webpack/lib/module/NormalModule.js:1454:24`)

|      % |    Time | Samples | Caller        | Location                                                    |
| -----: | ------: | ------: | ------------- | ----------------------------------------------------------- |
| 100.0% | 963.7ms |     609 | `(anonymous)` | `../node_modules/webpack/lib/module/NormalModule.js:1435:5` |

##### `(anonymous)` (`../node_modules/webpack/lib/module/NormalModule.js:1435:5`)

|      % |    Time | Samples | Caller        | Location    |
| -----: | ------: | ------: | ------------- | ----------- |
| 100.0% | 963.7ms |     609 | `(anonymous)` | `<unknown>` |

##### `(anonymous)` (`../node_modules/webpack/lib/module/NormalModule.js:1947:38`)

|      % |    Time | Samples | Caller        | Location    |
| -----: | ------: | ------: | ------------- | ----------- |
| 100.0% | 959.0ms |     606 | `(anonymous)` | `<unknown>` |

##### `(anonymous)` (`../node_modules/webpack/lib/module/NormalModule.js:1809:67`)

|      % |    Time | Samples | Caller         | Location                                                     |
| -----: | ------: | ------: | -------------- | ------------------------------------------------------------ |
| 100.0% | 959.0ms |     606 | `finishResult` | `../node_modules/webpack/lib/module/NormalModule.js:1454:24` |

##### `parse` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:6335:7`)

|      % |    Time | Samples | Caller        | Location                                                     |
| -----: | ------: | ------: | ------------- | ------------------------------------------------------------ |
| 100.0% | 946.3ms |     598 | `(anonymous)` | `../node_modules/webpack/lib/module/NormalModule.js:1947:38` |

##### `traceSync` (`node:diagnostics_channel:320:12`)

|      % |    Time | Samples | Caller           | Location                                  |
| -----: | ------: | ------: | ---------------- | ----------------------------------------- |
| 100.0% | 843.4ms |     533 | `wrapModuleLoad` | `node:internal/modules/cjs/loader:228:24` |

##### `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`)

|      % |    Time | Samples | Caller        | Location                                   |
| -----: | ------: | ------: | ------------- | ------------------------------------------ |
| 100.0% | 843.4ms |     533 | `(anonymous)` | `node:internal/modules/cjs/loader:1437:36` |

##### `(anonymous)` (`node:internal/modules/cjs/loader:1437:36`)

|      % |    Time | Samples | Caller    | Location                               |
| -----: | ------: | ------: | --------- | -------------------------------------- |
| 100.0% | 843.4ms |     533 | `require` | `node:internal/modules/helpers:134:19` |

##### `require` (`node:internal/modules/helpers:134:19`)

|     % |    Time | Samples | Caller                        | Location                                                              |
| ----: | ------: | ------: | ----------------------------- | --------------------------------------------------------------------- |
| 32.8% | 276.9ms |     175 | `Object.defineProperty.value` | `../node_modules/@babel/core/lib/errors/rewrite-stack-trace.js:54:41` |
| 32.1% | 270.6ms |     171 | `(anonymous)`                 | `../node_modules/@babel/preset-env/lib/index.js:1:1`                  |
| 26.1% | 220.0ms |     139 | `loadLoader`                  | `../node_modules/webpack/lib/loaders/loadLoader.js:70:20`             |
| 24.4% | 205.7ms |     130 | `(anonymous)`                 | `../node_modules/@babel/preset-env/lib/available-plugins.js:1:1`      |
| 24.4% | 205.7ms |     130 | `(anonymous)`                 | `../node_modules/@babel/preset-env/lib/filter-items.js:1:1`           |

##### `(anonymous)` (`node:internal/modules/cjs/loader:1152:24`)

|      % |    Time | Samples | Caller      | Location                          |
| -----: | ------: | ------: | ----------- | --------------------------------- |
| 100.0% | 841.9ms |     532 | `traceSync` | `node:diagnostics_channel:320:12` |

##### `(anonymous)` (`node:internal/modules/cjs/loader:1414:33`)

|      % |    Time | Samples | Caller        | Location                                   |
| -----: | ------: | ------: | ------------- | ------------------------------------------ |
| 100.0% | 821.3ms |     519 | `(anonymous)` | `node:internal/modules/cjs/loader:1152:24` |

##### `(anonymous)` (`node:internal/modules/cjs/loader:1785:37`)

|      % |    Time | Samples | Caller        | Location                                   |
| -----: | ------: | ------: | ------------- | ------------------------------------------ |
| 100.0% | 819.7ms |     518 | `(anonymous)` | `node:internal/modules/cjs/loader:1414:33` |

##### `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`)

|      % |    Time | Samples | Caller        | Location                                   |
| -----: | ------: | ------: | ------------- | ------------------------------------------ |
| 100.0% | 803.9ms |     508 | `(anonymous)` | `node:internal/modules/cjs/loader:1785:37` |

##### `(anonymous)` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:647:47`)

|     % |    Time | Samples | Caller        | Location    |
| ----: | ------: | ------: | ------------- | ----------- |
| 96.2% | 634.6ms |     401 | `(anonymous)` | `<unknown>` |
|  1.7% |  11.1ms |       7 | `_next42`     | `<unknown>` |
|  0.5% |   3.2ms |       2 | `_next20`     | `<unknown>` |
|  0.5% |   3.2ms |       2 | `_next1`      | `<unknown>` |
|  0.5% |   3.2ms |       2 | `_next2`      | `<unknown>` |

##### `walkStatements` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:3062:16`)

|      % |    Time | Samples | Caller               | Location                                                             |
| -----: | ------: | ------: | -------------------- | -------------------------------------------------------------------- |
| 100.0% | 610.8ms |     386 | `parse`              | `../node_modules/webpack/lib/javascript/JavascriptParser.js:6335:7`  |
|  84.5% | 515.9ms |     326 | `walkBlockStatement` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3312:20` |
|  16.6% | 101.3ms |      64 | `walkSwitchCases`    | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4259:17` |
|   8.5% |  52.2ms |      33 | `walkForStatement`   | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3538:18` |
|   0.3% |   1.6ms |       1 | `walkForInStatement` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3575:20` |

##### `walkStatement` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:3216:15`)

|      % |    Time | Samples | Caller                        | Location                                                             |
| -----: | ------: | ------: | ----------------------------- | -------------------------------------------------------------------- |
| 100.0% | 609.2ms |     385 | `walkStatements`              | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3062:16` |
|  81.3% | 495.3ms |     313 | `walkFunctionDeclaration`     | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3662:25` |
|  42.9% | 261.1ms |     165 | `walkNestedStatement`         | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3301:21` |
|   7.8% |  47.5ms |      30 | `walkArrowFunctionExpression` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4631:29` |
|   7.8% |  47.5ms |      30 | `walkFunctionExpression`      | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4595:24` |

##### `walkBlockStatement` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:3312:20`)

|      % |    Time | Samples | Caller          | Location                                                             |
| -----: | ------: | ------: | --------------- | -------------------------------------------------------------------- |
| 100.0% | 531.7ms |     336 | `walkStatement` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3216:15` |

##### `walkFunctionDeclaration` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:3662:25`)

|      % |    Time | Samples | Caller          | Location                                                             |
| -----: | ------: | ------: | --------------- | -------------------------------------------------------------------- |
| 100.0% | 522.2ms |     330 | `walkStatement` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3216:15` |

##### `step` (`../node_modules/gensync/index.js:258:17`)

|     % |    Time | Samples | Caller          | Location                                  |
| ----: | ------: | ------: | --------------- | ----------------------------------------- |
| 65.1% | 327.6ms |     207 | `evaluateAsync` | `../node_modules/gensync/index.js:257:23` |
| 40.9% | 205.7ms |     130 | `(anonymous)`   | `../node_modules/gensync/index.js:269:30` |

##### `runMicrotasks` (`<unknown>`)

|      % |    Time | Samples | Caller                      | Location                                  |
| -----: | ------: | ------: | --------------------------- | ----------------------------------------- |
| 100.0% | 446.3ms |     282 | `processTicksAndRejections` | `node:internal/process/task_queues:72:35` |

##### `runSyncOrAsync` (`../node_modules/webpack/lib/loaders/LoaderRunner.js:377:24`)

|     % |    Time | Samples | Caller                 | Location                                                     |
| ----: | ------: | ------: | ---------------------- | ------------------------------------------------------------ |
| 98.3% | 367.1ms |     232 | `iterateNormalLoaders` | `../node_modules/webpack/lib/loaders/LoaderRunner.js:497:30` |
|  1.7% |   6.3ms |       4 | `(anonymous)`          | `../node_modules/webpack/lib/loaders/LoaderRunner.js:579:42` |

##### `LOADER_EXECUTION` (`../node_modules/webpack/lib/loaders/LoaderRunner.js:426:44`)

|      % |    Time | Samples | Caller           | Location                                                     |
| -----: | ------: | ------: | ---------------- | ------------------------------------------------------------ |
| 100.0% | 359.2ms |     227 | `runSyncOrAsync` | `../node_modules/webpack/lib/loaders/LoaderRunner.js:377:24` |

##### `wrapSafe` (`node:internal/modules/cjs/loader:1578:18`)

|      % |    Time | Samples | Caller        | Location                                   |
| -----: | ------: | ------: | ------------- | ------------------------------------------ |
| 100.0% | 354.5ms |     224 | `(anonymous)` | `node:internal/modules/cjs/loader:1638:37` |

##### `walkExpression` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:4404:16`)

|     % |    Time | Samples | Caller                     | Location                                                             |
| ----: | ------: | ------: | -------------------------- | -------------------------------------------------------------------- |
| 52.9% | 185.1ms |     117 | `walkExpressionStatement`  | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3327:25` |
| 42.1% | 147.2ms |      93 | `walkExpressions`          | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4391:17` |
| 20.8% |  72.8ms |      46 | `walkTerminatingStatement` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3444:26` |
| 18.6% |  64.9ms |      41 | `walkLeftRightExpression`  | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4961:25` |
| 16.7% |  58.6ms |      37 | `walkVariableDeclaration`  | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4197:25` |

##### `resume_` (`node:internal/streams/readable:1254:17`)

|      % |    Time | Samples | Caller                      | Location                                  |
| -----: | ------: | ------: | --------------------------- | ----------------------------------------- |
| 100.0% | 303.8ms |     192 | `processTicksAndRejections` | `node:internal/process/task_queues:72:35` |

##### `flow` (`node:internal/streams/readable:1280:14`)

|      % |    Time | Samples | Caller    | Location                                 |
| -----: | ------: | ------: | --------- | ---------------------------------------- |
| 100.0% | 300.7ms |     190 | `resume_` | `node:internal/streams/readable:1254:17` |

##### `Readable.read` (`node:internal/streams/readable:647:35`)

|      % |    Time | Samples | Caller | Location                                 |
| -----: | ------: | ------: | ------ | ---------------------------------------- |
| 100.0% | 278.5ms |     176 | `flow` | `node:internal/streams/readable:1280:14` |

##### `emit` (`node:events:465:44`)

|     % |    Time | Samples | Caller          | Location                                 |
| ----: | ------: | ------: | --------------- | ---------------------------------------- |
| 85.0% | 178.8ms |     113 | `Readable.read` | `node:internal/streams/readable:647:35`  |
|  8.3% |  17.4ms |      11 | `afterWrite`    | `node:internal/streams/writable:699:20`  |
|  4.5% |   9.5ms |       6 | `addChunk`      | `node:internal/streams/readable:550:18`  |
|  1.5% |   3.2ms |       2 | `doEmitWarning` | `node:internal/process/warning:84:23`    |
|  0.8% |   1.6ms |       1 | `resume_`       | `node:internal/streams/readable:1254:17` |

##### `_next0` (`<unknown>`)

|      % |    Time | Samples | Caller        | Location    |
| -----: | ------: | ------: | ------------- | ----------- |
| 100.0% | 208.9ms |     132 | `(anonymous)` | `<unknown>` |

##### `ondata` (`node:internal/streams/readable:1007:18`)

|     % |    Time | Samples | Caller          | Location                                 |
| ----: | ------: | ------: | --------------- | ---------------------------------------- |
| 95.9% | 185.1ms |     117 | `emit`          | `node:events:465:44`                     |
|  3.3% |   6.3ms |       4 | `flow`          | `node:internal/streams/readable:1280:14` |
|  0.8% |   1.6ms |       1 | `Readable.read` | `node:internal/streams/readable:647:35`  |

##### `Writable.write` (`node:internal/streams/writable:504:36`)

|     % |    Time | Samples | Caller   | Location                                   |
| ----: | ------: | ------: | -------- | ------------------------------------------ |
| 98.2% | 177.2ms |     112 | `ondata` | `node:internal/streams/readable:1007:18`   |
|  0.9% |   1.6ms |       1 | `value`  | `node:internal/console/constructor:270:20` |
|  0.9% |   1.6ms |       1 | `emit`   | `node:events:465:44`                       |

##### `_write` (`node:internal/streams/writable:453:16`)

|      % |    Time | Samples | Caller           | Location                                |
| -----: | ------: | ------: | ---------------- | --------------------------------------- |
| 100.0% | 178.8ms |     113 | `Writable.write` | `node:internal/streams/writable:504:36` |

##### `resolveForCJSWithHooks` (`node:internal/modules/cjs/loader:1002:32`)

|      % |    Time | Samples | Caller        | Location                                   |
| -----: | ------: | ------: | ------------- | ------------------------------------------ |
| 100.0% | 161.4ms |     102 | `(anonymous)` | `node:internal/modules/cjs/loader:1152:24` |

##### `defaultResolveImpl` (`node:internal/modules/cjs/loader:1007:30`)

|      % |    Time | Samples | Caller                   | Location                                   |
| -----: | ------: | ------: | ------------------------ | ------------------------------------------ |
| 100.0% | 156.7ms |      99 | `resolveForCJSWithHooks` | `node:internal/modules/cjs/loader:1002:32` |

##### `compileFunctionForCJSLoader` (`<unknown>`)

|      % |   Time | Samples | Caller     | Location                                   |
| -----: | -----: | ------: | ---------- | ------------------------------------------ |
| 100.0% | 83.9ms |      53 | `wrapSafe` | `node:internal/modules/cjs/loader:1578:18` |

##### `_next3` (`<unknown>`)

|      % |   Time | Samples | Caller        | Location    |
| -----: | -----: | ------: | ------------- | ----------- |
| 100.0% | 57.0ms |      36 | `(anonymous)` | `<unknown>` |

##### `internalModuleStat` (`<unknown>`)

|      % |   Time | Samples | Caller | Location                                  |
| -----: | -----: | ------: | ------ | ----------------------------------------- |
| 100.0% | 50.6ms |      32 | `stat` | `node:internal/modules/cjs/loader:249:14` |

##### `readFileUtf8` (`<unknown>`)

|      % |   Time | Samples | Caller         | Location         |
| -----: | -----: | ------: | -------------- | ---------------- |
| 100.0% | 49.1ms |      31 | `readFileSync` | `node:fs:434:22` |

##### `_next2` (`<unknown>`)

|      % |   Time | Samples | Caller        | Location    |
| -----: | -----: | ------: | ------------- | ----------- |
| 100.0% | 49.1ms |      31 | `(anonymous)` | `<unknown>` |

##### `getNearestParentPackageJSON` (`<unknown>`)

|      % |   Time | Samples | Caller                        | Location                                           |
| -----: | -----: | ------: | ----------------------------- | -------------------------------------------------- |
| 100.0% | 38.0ms |      24 | `getNearestParentPackageJSON` | `node:internal/modules/package_json_reader:133:37` |

##### `_next1` (`<unknown>`)

|      % |   Time | Samples | Caller        | Location    |
| -----: | -----: | ------: | ------------- | ----------- |
| 100.0% | 36.4ms |      23 | `(anonymous)` | `<unknown>` |

##### `writeBuffers` (`<unknown>`)

|      % |   Time | Samples | Caller   | Location         |
| -----: | -----: | ------: | -------- | ---------------- |
| 100.0% | 30.1ms |      19 | `writev` | `node:fs:940:16` |

##### `runInContext` (`<unknown>`)

|      % |   Time | Samples | Caller         | Location         |
| -----: | -----: | ------: | -------------- | ---------------- |
| 100.0% | 28.5ms |      18 | `runInContext` | `node:vm:140:15` |

##### `stat` (`<unknown>`)

|      % |   Time | Samples | Caller | Location          |
| -----: | -----: | ------: | ------ | ----------------- |
| 100.0% | 25.3ms |      16 | `stat` | `node:fs:1654:14` |

##### `hrtime` (`<unknown>`)

|      % |   Time | Samples | Caller   | Location                                 |
| -----: | -----: | ------: | -------- | ---------------------------------------- |
| 100.0% | 23.7ms |      15 | `hrtime` | `node:internal/process/per_thread:81:16` |

##### `get SubtleCrypto` (`<unknown>`)

|      % |   Time | Samples | Caller                      | Location                                              |
| -----: | -----: | ------: | --------------------------- | ----------------------------------------------------- |
| 100.0% | 22.2ms |      14 | `evaluateCompilationResult` | `../node_modules/html-webpack-plugin/index.js:618:28` |

##### `lstat` (`<unknown>`)

|      % |   Time | Samples | Caller         | Location          |
| -----: | -----: | ------: | -------------- | ----------------- |
| 100.0% | 19.0ms |      12 | `realpathSync` | `node:fs:2710:22` |

##### `readlink` (`<unknown>`)

|      % |   Time | Samples | Caller     | Location          |
| -----: | -----: | ------: | ---------- | ----------------- |
| 100.0% | 17.4ms |      11 | `readlink` | `node:fs:1767:18` |

##### `_next20` (`<unknown>`)

|      % |   Time | Samples | Caller        | Location    |
| -----: | -----: | ------: | ------------- | ----------- |
| 100.0% | 14.2ms |       9 | `(anonymous)` | `<unknown>` |

##### `open` (`<unknown>`)

|     % |   Time | Samples | Caller     | Location         |
| ----: | -----: | ------: | ---------- | ---------------- |
| 87.5% | 11.1ms |       7 | `readFile` | `node:fs:362:18` |
| 12.5% |  1.6ms |       1 | `open`     | `node:fs:532:14` |

##### `writeBuffer` (`<unknown>`)

|      % |   Time | Samples | Caller  | Location         |
| -----: | -----: | ------: | ------- | ---------------- |
| 100.0% | 12.7ms |       8 | `write` | `node:fs:811:15` |

#### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `(anonymous)` (`<unknown>`)

|     % |    Time | Samples | Callee        | Location                                                      |
| ----: | ------: | ------: | ------------- | ------------------------------------------------------------- |
| 58.3% | 963.7ms |     609 | `(anonymous)` | `../node_modules/webpack/lib/module/NormalModule.js:1435:5`   |
| 58.0% | 959.0ms |     606 | `(anonymous)` | `../node_modules/webpack/lib/module/NormalModule.js:1947:38`  |
| 38.4% | 634.6ms |     401 | `(anonymous)` | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:647:47` |
| 12.6% | 208.9ms |     132 | `_next0`      | `<unknown>`                                                   |
| 10.6% | 175.7ms |     111 | `(anonymous)` | `../node_modules/webpack/lib/Compilation.js:3984:5`           |

##### `iterateNormalLoaders` (`../node_modules/webpack/lib/loaders/LoaderRunner.js:497:30`)

|     % |    Time | Samples | Callee           | Location                                                     |
| ----: | ------: | ------: | ---------------- | ------------------------------------------------------------ |
| 73.2% | 965.3ms |     610 | `(anonymous)`    | `../node_modules/webpack/lib/loaders/LoaderRunner.js:911:56` |
| 27.9% | 367.1ms |     232 | `runSyncOrAsync` | `../node_modules/webpack/lib/loaders/LoaderRunner.js:377:24` |

##### `processResource` (`../node_modules/webpack/lib/module/NormalModule.js:1531:22`)

|     % |  Time | Samples | Callee         | Location                                                     |
| ----: | ----: | ------: | -------------- | ------------------------------------------------------------ |
| 99.4% | 1.25s |     791 | `(anonymous)`  | `../node_modules/webpack/lib/loaders/LoaderRunner.js:548:55` |
|  0.6% | 7.9ms |       5 | `readResource` | `../node_modules/webpack/lib/module/NormalModule.js:1533:27` |

##### `(anonymous)` (`../node_modules/webpack/lib/loaders/LoaderRunner.js:548:55`)

|      % |  Time | Samples | Callee                 | Location                                                     |
| -----: | ----: | ------: | ---------------------- | ------------------------------------------------------------ |
| 100.0% | 1.25s |     791 | `iterateNormalLoaders` | `../node_modules/webpack/lib/loaders/LoaderRunner.js:497:30` |

##### `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)

|     % |    Time | Samples | Callee          | Location                                                               |
| ----: | ------: | ------: | --------------- | ---------------------------------------------------------------------- |
| 40.8% | 446.3ms |     282 | `runMicrotasks` | `<unknown>`                                                            |
| 27.8% | 303.8ms |     192 | `resume_`       | `node:internal/streams/readable:1254:17`                               |
| 16.2% | 177.2ms |     112 | `(anonymous)`   | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:636:6`           |
|  6.9% |  76.0ms |      48 | `(anonymous)`   | `../node_modules/webpack/lib/Compiler.js:1610:23`                      |
|  4.9% |  53.8ms |      34 | `runDispatch`   | `../node_modules/enhanced-resolve/lib/CachedInputFileSystem.js:110:21` |

##### `processResult` (`../node_modules/webpack/lib/module/NormalModule.js:1419:25`)

|     % |    Time | Samples | Callee                | Location                                    |
| ----: | ------: | ------: | --------------------- | ------------------------------------------- |
| 98.2% | 947.9ms |     599 | `(anonymous)`         | `<unknown>`                                 |
|  1.8% |  17.4ms |      11 | `CALL_ASYNC_DELEGATE` | `../node_modules/tapable/lib/Hook.js:19:29` |

##### `(anonymous)` (`../node_modules/webpack/lib/module/NormalModule.js:1606:4`)

|      % |    Time | Samples | Callee          | Location                                                     |
| -----: | ------: | ------: | --------------- | ------------------------------------------------------------ |
| 100.0% | 965.3ms |     610 | `processResult` | `../node_modules/webpack/lib/module/NormalModule.js:1419:25` |

##### `(anonymous)` (`../node_modules/webpack/lib/loaders/LoaderRunner.js:911:56`)

|      % |    Time | Samples | Callee        | Location                                                    |
| -----: | ------: | ------: | ------------- | ----------------------------------------------------------- |
| 100.0% | 965.3ms |     610 | `(anonymous)` | `../node_modules/webpack/lib/module/NormalModule.js:1606:4` |

##### `finishResult` (`../node_modules/webpack/lib/module/NormalModule.js:1454:24`)

|     % |    Time | Samples | Callee         | Location                                                     |
| ----: | ------: | ------: | -------------- | ------------------------------------------------------------ |
| 99.5% | 959.0ms |     606 | `(anonymous)`  | `../node_modules/webpack/lib/module/NormalModule.js:1809:67` |
|  0.3% |   3.2ms |       2 | `createSource` | `../node_modules/webpack/lib/module/NormalModule.js:1365:14` |
|  0.2% |   1.6ms |       1 | `asString`     | `../node_modules/webpack/lib/module/NormalModule.js:588:18`  |

##### `(anonymous)` (`../node_modules/webpack/lib/module/NormalModule.js:1435:5`)

|      % |    Time | Samples | Callee         | Location                                                     |
| -----: | ------: | ------: | -------------- | ------------------------------------------------------------ |
| 100.0% | 963.7ms |     609 | `finishResult` | `../node_modules/webpack/lib/module/NormalModule.js:1454:24` |

##### `(anonymous)` (`../node_modules/webpack/lib/module/NormalModule.js:1947:38`)

|     % |    Time | Samples | Callee              | Location                                                            |
| ----: | ------: | ------: | ------------------- | ------------------------------------------------------------------- |
| 98.7% | 946.3ms |     598 | `parse`             | `../node_modules/webpack/lib/javascript/JavascriptParser.js:6335:7` |
|  1.3% |  12.7ms |       8 | `handleParseResult` | `../node_modules/webpack/lib/module/NormalModule.js:1837:30`        |

##### `(anonymous)` (`../node_modules/webpack/lib/module/NormalModule.js:1809:67`)

|     % |    Time | Samples | Callee                | Location                                    |
| ----: | ------: | ------: | --------------------- | ------------------------------------------- |
| 98.2% | 941.6ms |     595 | `(anonymous)`         | `<unknown>`                                 |
|  1.8% |  17.4ms |      11 | `CALL_ASYNC_DELEGATE` | `../node_modules/tapable/lib/Hook.js:19:29` |

##### `parse` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:6335:7`)

|     % |    Time | Samples | Callee                       | Location                                                             |
| ----: | ------: | ------: | ---------------------------- | -------------------------------------------------------------------- |
| 64.5% | 610.8ms |     386 | `walkStatements`             | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3062:16` |
| 27.4% | 259.5ms |     164 | `_parse`                     | `../node_modules/webpack/lib/javascript/JavascriptParser.js:7598:15` |
|  3.8% |  36.4ms |      23 | `_preWalkScope`              | `../node_modules/webpack/lib/javascript/JavascriptParser.js:2764:15` |
|  1.8% |  17.4ms |      11 | `_blockPreWalkScope`         | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3001:20` |
|  0.8% |   7.9ms |       5 | `_modulePreWalkDeclarations` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:2731:28` |

##### `traceSync` (`node:diagnostics_channel:320:12`)

|     % |    Time | Samples | Callee               | Location                                   |
| ----: | ------: | ------: | -------------------- | ------------------------------------------ |
| 99.8% | 841.9ms |     532 | `(anonymous)`        | `node:internal/modules/cjs/loader:1152:24` |
|  0.2% |   1.6ms |       1 | `get hasSubscribers` | `node:diagnostics_channel:288:21`          |

##### `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`)

|      % |    Time | Samples | Callee                       | Location                             |
| -----: | ------: | ------: | ---------------------------- | ------------------------------------ |
| 100.0% | 843.4ms |     533 | `traceSync`                  | `node:diagnostics_channel:320:12`    |
|   0.2% |   1.6ms |       1 | `ensureTimerFlagsAreUpdated` | `node:internal/util/debuglog:384:38` |

##### `(anonymous)` (`node:internal/modules/cjs/loader:1437:36`)

|      % |    Time | Samples | Callee           | Location                                  |
| -----: | ------: | ------: | ---------------- | ----------------------------------------- |
| 100.0% | 843.4ms |     533 | `wrapModuleLoad` | `node:internal/modules/cjs/loader:228:24` |

##### `require` (`node:internal/modules/helpers:134:19`)

|      % |    Time | Samples | Callee        | Location                                   |
| -----: | ------: | ------: | ------------- | ------------------------------------------ |
| 100.0% | 843.4ms |     533 | `(anonymous)` | `node:internal/modules/cjs/loader:1437:36` |
|   0.2% |   1.6ms |       1 | `wrappedFn`   | `node:internal/errors:535:21`              |

##### `(anonymous)` (`node:internal/modules/cjs/loader:1152:24`)

|     % |    Time | Samples | Callee                   | Location                                   |
| ----: | ------: | ------: | ------------------------ | ------------------------------------------ |
| 97.6% | 821.3ms |     519 | `(anonymous)`            | `node:internal/modules/cjs/loader:1414:33` |
| 19.2% | 161.4ms |     102 | `resolveForCJSWithHooks` | `node:internal/modules/cjs/loader:1002:32` |
|  0.4% |   3.2ms |       2 | `Module`                 | `node:internal/modules/cjs/loader:317:16`  |

##### `(anonymous)` (`node:internal/modules/cjs/loader:1414:33`)

|     % |    Time | Samples | Callee                           | Location                                   |
| ----: | ------: | ------: | -------------------------------- | ------------------------------------------ |
| 99.8% | 819.7ms |     518 | `(anonymous)`                    | `node:internal/modules/cjs/loader:1785:37` |
|  1.2% |   9.5ms |       6 | `(anonymous)`                    | `node:internal/modules/cjs/loader:1828:39` |
|  0.8% |   6.3ms |       4 | `(anonymous)`                    | `node:internal/modules/cjs/loader:838:37`  |
|  0.4% |   3.2ms |       2 | `findLongestRegisteredExtension` | `node:internal/modules/cjs/loader:557:40`  |

##### `(anonymous)` (`node:internal/modules/cjs/loader:1785:37`)

|     % |    Time | Samples | Callee                        | Location                                           |
| ----: | ------: | ------: | ----------------------------- | -------------------------------------------------- |
| 98.1% | 803.9ms |     508 | `(anonymous)`                 | `node:internal/modules/cjs/loader:1638:37`         |
|  7.7% |  63.3ms |      40 | `loadSource`                  | `node:internal/modules/cjs/loader:1704:20`         |
|  1.4% |  11.1ms |       7 | `getNearestParentPackageJSON` | `node:internal/modules/package_json_reader:133:37` |

##### `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`)

|     % |    Time | Samples | Callee        | Location                                                         |
| ----: | ------: | ------: | ------------- | ---------------------------------------------------------------- |
| 44.1% | 354.5ms |     224 | `wrapSafe`    | `node:internal/modules/cjs/loader:1578:18`                       |
| 33.7% | 270.6ms |     171 | `(anonymous)` | `../node_modules/@babel/preset-env/lib/index.js:1:1`             |
| 25.6% | 205.7ms |     130 | `(anonymous)` | `../node_modules/@babel/preset-env/lib/available-plugins.js:1:1` |
| 25.6% | 205.7ms |     130 | `(anonymous)` | `../node_modules/@babel/preset-env/lib/filter-items.js:1:1`      |
| 16.1% | 129.8ms |      82 | `(anonymous)` | `../node_modules/html-minifier-terser/src/htmlminifier.js:1:1`   |

##### `(anonymous)` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:647:47`)

|     % |    Time | Samples | Callee        | Location                                                             |
| ----: | ------: | ------: | ------------- | -------------------------------------------------------------------- |
| 26.6% | 175.7ms |     111 | `end`         | `../node_modules/chrome-trace-event/dist/trace-event.js:117:8`       |
| 25.7% | 169.3ms |     107 | `begin`       | `../node_modules/chrome-trace-event/dist/trace-event.js:114:10`      |
| 13.4% |  88.6ms |      56 | `(anonymous)` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1780:63` |
| 10.6% |  69.6ms |      44 | `(anonymous)` | `../node_modules/webpack/lib/javascript/ConstPlugin.js:305:7`        |
|  9.6% |  63.3ms |      40 | `(anonymous)` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1730:64` |

##### `walkStatements` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:3062:16`)

|     % |    Time | Samples | Callee          | Location                                                             |
| ----: | ------: | ------: | --------------- | -------------------------------------------------------------------- |
| 99.7% | 609.2ms |     385 | `walkStatement` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3216:15` |

##### `walkStatement` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:3216:15`)

|     % |    Time | Samples | Callee                    | Location                                                             |
| ----: | ------: | ------: | ------------------------- | -------------------------------------------------------------------- |
| 87.3% | 531.7ms |     336 | `walkBlockStatement`      | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3312:20` |
| 85.7% | 522.2ms |     330 | `walkFunctionDeclaration` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3662:25` |
| 51.4% | 313.3ms |     198 | `walkIfStatement`         | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3356:17` |
| 30.6% | 186.7ms |     118 | `walkExpressionStatement` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3327:25` |
| 20.3% | 123.4ms |      78 | `walkVariableDeclaration` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4197:25` |

##### `walkBlockStatement` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:3312:20`)

|     % |    Time | Samples | Callee               | Location                                                             |
| ----: | ------: | ------: | -------------------- | -------------------------------------------------------------------- |
| 97.0% | 515.9ms |     326 | `walkStatements`     | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3062:16` |
|  4.8% |  25.3ms |      16 | `_blockPreWalkScope` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3001:20` |
|  0.3% |   1.6ms |       1 | `walkStatement`      | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3216:15` |

##### `walkFunctionDeclaration` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:3662:25`)

|     % |    Time | Samples | Callee                | Location                                                             |
| ----: | ------: | ------: | --------------------- | -------------------------------------------------------------------- |
| 94.8% | 495.3ms |     313 | `walkStatement`       | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3216:15` |
|  4.5% |  23.7ms |      15 | `_preWalkScope`       | `../node_modules/webpack/lib/javascript/JavascriptParser.js:2764:15` |
|  0.3% |   1.6ms |       1 | `_enterFunctionScope` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5996:21` |

##### `step` (`../node_modules/gensync/index.js:258:17`)

|     % |    Time | Samples | Callee              | Location                                                              |
| ----: | ------: | ------: | ------------------- | --------------------------------------------------------------------- |
| 63.2% | 318.1ms |     201 | `(anonymous)`       | `../node_modules/@babel/core/lib/gensync-utils/async.js:20:43`        |
| 61.6% | 310.2ms |     196 | `loadPartialConfig` | `../node_modules/@babel/core/lib/config/partial.js:105:28`            |
| 57.5% | 289.6ms |     183 | `createDescriptor`  | `../node_modules/@babel/core/lib/config/config-descriptors.js:110:27` |
| 37.7% | 189.9ms |     120 | `transform`         | `../node_modules/@babel/core/lib/transform.js:19:55`                  |
| 10.7% |  53.8ms |      34 | `(anonymous)`       | `../node_modules/gensync/index.js:113:26`                             |

##### `runMicrotasks` (`<unknown>`)

|     % |    Time | Samples | Callee        | Location                                                     |
| ----: | ------: | ------: | ------------- | ------------------------------------------------------------ |
| 29.8% | 132.9ms |      84 | `(anonymous)` | `../node_modules/html-webpack-plugin/index.js:1454:13`       |
| 29.4% | 131.3ms |      83 | `optimize`    | `../node_modules/terser-webpack-plugin/dist/index.js:335:17` |
| 17.7% |  79.1ms |      50 | `(anonymous)` | `<unknown>`                                                  |
| 11.3% |  50.6ms |      32 | `(anonymous)` | `../node_modules/html-webpack-plugin/index.js:1383:62`       |
|  5.7% |  25.3ms |      16 | `(anonymous)` | `../node_modules/webpack/lib/Compilation.js:4842:10`         |

##### `runSyncOrAsync` (`../node_modules/webpack/lib/loaders/LoaderRunner.js:377:24`)

|     % |    Time | Samples | Callee             | Location                                                     |
| ----: | ------: | ------: | ------------------ | ------------------------------------------------------------ |
| 96.2% | 359.2ms |     227 | `LOADER_EXECUTION` | `../node_modules/webpack/lib/loaders/LoaderRunner.js:426:44` |
|  3.8% |  14.2ms |       9 | `(anonymous)`      | `../node_modules/webpack/lib/loaders/LoaderRunner.js:523:50` |

##### `LOADER_EXECUTION` (`../node_modules/webpack/lib/loaders/LoaderRunner.js:426:44`)

|     % |    Time | Samples | Callee          | Location                                                       |
| ----: | ------: | ------: | --------------- | -------------------------------------------------------------- |
| 83.3% | 299.1ms |     189 | `webpackLoader` | `../node_modules/babel-loader/lib/index.js:91:34`              |
| 15.0% |  53.8ms |      34 | `loader`        | `../node_modules/css-loader/dist/index.js:19:22`               |
|  1.3% |   4.7ms |       3 | `pitch`         | `../node_modules/mini-css-extract-plugin/dist/loader.js:80:15` |

##### `wrapSafe` (`node:internal/modules/cjs/loader:1578:18`)

|     % |   Time | Samples | Callee                        | Location                                           |
| ----: | -----: | ------: | ----------------------------- | -------------------------------------------------- |
| 23.7% | 83.9ms |      53 | `compileFunctionForCJSLoader` | `<unknown>`                                        |
|  0.9% |  3.2ms |       2 | `maybeCacheSourceMap`         | `node:internal/source_map/source_map_cache:153:29` |

##### `walkExpression` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:4404:16`)

|     % |    Time | Samples | Callee                      | Location                                                             |
| ----: | ------: | ------: | --------------------------- | -------------------------------------------------------------------- |
| 53.8% | 188.3ms |     119 | `walkCallExpression`        | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5295:20` |
| 32.1% | 112.4ms |      71 | `walkLogicalExpression`     | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4980:23` |
| 25.3% |  88.6ms |      56 | `walkAssignmentExpression`  | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4993:26` |
| 19.0% |  66.5ms |      42 | `walkConditionalExpression` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5081:27` |
| 18.1% |  63.3ms |      40 | `walkSequenceExpression`    | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4659:24` |

##### `processImmediate` (`node:internal/timers:437:28`)

|     % |    Time | Samples | Callee              | Location                                                |
| ----: | ------: | ------: | ------------------- | ------------------------------------------------------- |
| 89.4% | 308.6ms |     195 | `_ensureProcessing` | `../node_modules/webpack/lib/util/AsyncQueue.js:345:19` |
|  9.6% |  33.2ms |      21 | `runNextTicks`      | `node:internal/process/task_queues:63:22`               |
|  0.5% |   1.6ms |       1 | `emitAfterScript`   | `node:internal/async_hooks:517:25`                      |

##### `resume_` (`node:internal/streams/readable:1254:17`)

|     % |    Time | Samples | Callee | Location                                 |
| ----: | ------: | ------: | ------ | ---------------------------------------- |
| 99.0% | 300.7ms |     190 | `flow` | `node:internal/streams/readable:1280:14` |
|  0.5% |   1.6ms |       1 | `emit` | `node:events:465:44`                     |

##### `flow` (`node:internal/streams/readable:1280:14`)

|     % |    Time | Samples | Callee          | Location                                 |
| ----: | ------: | ------: | --------------- | ---------------------------------------- |
| 92.6% | 278.5ms |     176 | `Readable.read` | `node:internal/streams/readable:647:35`  |
|  2.1% |   6.3ms |       4 | `ondata`        | `node:internal/streams/readable:1007:18` |
|  0.5% |   1.6ms |       1 | `fromList`      | `node:internal/streams/readable:1582:18` |

##### `Readable.read` (`node:internal/streams/readable:647:35`)

|     % |    Time | Samples | Callee     | Location                                 |
| ----: | ------: | ------: | ---------- | ---------------------------------------- |
| 64.2% | 178.8ms |     113 | `emit`     | `node:events:465:44`                     |
| 25.0% |  69.6ms |      44 | `fromList` | `node:internal/streams/readable:1582:18` |
|  0.6% |   1.6ms |       1 | `ondata`   | `node:internal/streams/readable:1007:18` |

##### `emit` (`node:events:465:44`)

|     % |    Time | Samples | Callee                      | Location                                 |
| ----: | ------: | ------: | --------------------------- | ---------------------------------------- |
| 88.0% | 185.1ms |     117 | `ondata`                    | `node:internal/streams/readable:1007:18` |
|  6.8% |  14.2ms |       9 | `pipeOnDrainFunctionResult` | `node:internal/streams/readable:1070:44` |
|  1.5% |   3.2ms |       2 | `onWarning`                 | `node:internal/process/warning:90:19`    |
|  0.8% |   1.6ms |       1 | `writeOrBuffer`             | `node:internal/streams/writable:548:23`  |
|  0.8% |   1.6ms |       1 | `Writable.write`            | `node:internal/streams/writable:504:36`  |

##### `_next0` (`<unknown>`)

|     % |    Time | Samples | Callee        | Location                                                          |
| ----: | ------: | ------: | ------------- | ----------------------------------------------------------------- |
| 69.7% | 145.6ms |      92 | `(anonymous)` | `../node_modules/enhanced-resolve/lib/NextPlugin.js:28:28`        |
| 16.7% |  34.8ms |      22 | `id`          | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:621:52`     |
|  6.1% |  12.7ms |       8 | `(anonymous)` | `../node_modules/enhanced-resolve/lib/TryNextPlugin.js:30:31`     |
|  4.5% |   9.5ms |       6 | `(anonymous)` | `../node_modules/enhanced-resolve/lib/AliasFieldPlugin.js:44:34`  |
|  3.8% |   7.9ms |       5 | `(anonymous)` | `../node_modules/enhanced-resolve/lib/ConditionalPlugin.js:36:35` |

##### `ondata` (`node:internal/streams/readable:1007:18`)

|     % |    Time | Samples | Callee           | Location                                |
| ----: | ------: | ------: | ---------------- | --------------------------------------- |
| 91.8% | 177.2ms |     112 | `Writable.write` | `node:internal/streams/writable:504:36` |
|  0.8% |   1.6ms |       1 | `pause`          | `node:internal/streams/readable:980:17` |

##### `Writable.write` (`node:internal/streams/writable:504:36`)

|     % |    Time | Samples | Callee   | Location                                |
| ----: | ------: | ------: | -------- | --------------------------------------- |
| 99.1% | 178.8ms |     113 | `_write` | `node:internal/streams/writable:453:16` |

##### `_write` (`node:internal/streams/writable:453:16`)

|     % |    Time | Samples | Callee               | Location                                |
| ----: | ------: | ------: | -------------------- | --------------------------------------- |
| 76.1% | 136.1ms |      86 | `from`               | `node:buffer:298:28`                    |
| 17.7% |  31.6ms |      20 | `writeOrBuffer`      | `node:internal/streams/writable:548:23` |
|  0.9% |   1.6ms |       1 | `WriteStream._write` | `node:internal/fs/streams:480:40`       |

##### `resolveForCJSWithHooks` (`node:internal/modules/cjs/loader:1002:32`)

|     % |    Time | Samples | Callee               | Location                                   |
| ----: | ------: | ------: | -------------------- | ------------------------------------------ |
| 97.1% | 156.7ms |      99 | `defaultResolveImpl` | `node:internal/modules/cjs/loader:1007:30` |

##### `defaultResolveImpl` (`node:internal/modules/cjs/loader:1007:30`)

|     % |    Time | Samples | Callee              | Location                                   |
| ----: | ------: | ------: | ------------------- | ------------------------------------------ |
| 97.0% | 151.9ms |      96 | `(anonymous)`       | `node:internal/modules/cjs/loader:1282:35` |
|  1.0% |   1.6ms |       1 | `trySelfParentPath` | `node:internal/modules/cjs/loader:575:27`  |
|  1.0% |   1.6ms |       1 | `(anonymous)`       | `node:internal/modules/cjs/loader:665:28`  |

##### `_next3` (`<unknown>`)

|     % |   Time | Samples | Callee        | Location                                                             |
| ----: | -----: | ------: | ------------- | -------------------------------------------------------------------- |
| 88.9% | 50.6ms |      32 | `id`          | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:621:52`        |
|  8.3% |  4.7ms |       3 | `(anonymous)` | `../node_modules/enhanced-resolve/lib/ExtensionAliasPlugin.js:34:38` |
|  2.8% |  1.6ms |       1 | `id`          | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:601:56`        |

##### `_next2` (`<unknown>`)

|     % |   Time | Samples | Callee        | Location                                                             |
| ----: | -----: | ------: | ------------- | -------------------------------------------------------------------- |
| 67.7% | 33.2ms |      21 | `(anonymous)` | `../node_modules/webpack/lib/Compilation.js:3661:47`                 |
|  9.7% |  4.7ms |       3 | `(anonymous)` | `../node_modules/enhanced-resolve/lib/ExtensionAliasPlugin.js:34:38` |
|  6.5% |  3.2ms |       2 | `id`          | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:621:52`        |
|  6.5% |  3.2ms |       2 | `(anonymous)` | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:647:47`        |
|  6.5% |  3.2ms |       2 | `(anonymous)` | `../node_modules/enhanced-resolve/lib/AppendPlugin.js:30:30`         |

##### `_next1` (`<unknown>`)

|     % |   Time | Samples | Callee        | Location                                                             |
| ----: | -----: | ------: | ------------- | -------------------------------------------------------------------- |
| 34.8% | 12.7ms |       8 | `(anonymous)` | `../node_modules/webpack/lib/Compilation.js:3661:47`                 |
| 26.1% |  9.5ms |       6 | `(anonymous)` | `../node_modules/enhanced-resolve/lib/AppendPlugin.js:30:30`         |
| 21.7% |  7.9ms |       5 | `(anonymous)` | `../node_modules/enhanced-resolve/lib/ExtensionAliasPlugin.js:34:38` |
|  8.7% |  3.2ms |       2 | `(anonymous)` | `../node_modules/enhanced-resolve/lib/JoinRequestPlugin.js:28:35`    |
|  8.7% |  3.2ms |       2 | `(anonymous)` | `../node_modules/enhanced-resolve/lib/RootsPlugin.js:33:29`          |

##### `runInContext` (`<unknown>`)

|      % |   Time | Samples | Callee        | Location           |
| -----: | -----: | ------: | ------------- | ------------------ |
| 100.0% | 28.5ms |      18 | `(anonymous)` | `./index.html:1:1` |

##### `get SubtleCrypto` (`<unknown>`)

|      % |   Time | Samples | Callee           | Location                               |
| -----: | -----: | ------: | ---------------- | -------------------------------------- |
| 100.0% | 22.2ms |      14 | `requireBuiltin` | `node:internal/bootstrap/realm:421:24` |

##### `_next20` (`<unknown>`)

|     % |   Time | Samples | Callee        | Location                                                      |
| ----: | -----: | ------: | ------------- | ------------------------------------------------------------- |
| 77.8% | 11.1ms |       7 | `_next42`     | `<unknown>`                                                   |
| 22.2% |  3.2ms |       2 | `(anonymous)` | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:647:47` |

## Hottest call stacks

Call stacks with the most time spent in their leaf frame.

|    % |   Time | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ---: | -----: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1.1% | 69.6ms |      44 | `fromList` (`node:internal/streams/readable:1582:18`) ← `Readable.read` (647:35) ← `flow` (1280:14) ← `resume_` (1254:17) ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 0.7% | 44.3ms |      28 | `utf8Write` (`node:internal/buffer:1061:39`) ← `write` (`node:buffer:635:12`) ← `fromStringFast` (447:24) ← `fromString` (480:20) ← `from` (298:28) ← `_write` (`node:internal/streams/writable:453:16`) ← `Writable.write` (504:36) ← `ondata` (`node:internal/streams/readable:1007:18`) ← `emit` (`node:events:465:44`) ← `Readable.read` (`node:internal/streams/readable:647:35`) ← `flow` (1280:14) ← `resume_` (1254:17) ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 0.5% | 30.1ms |      19 | `wrapSafe` (`node:internal/modules/cjs/loader:1578:18`) ← `(anonymous)` (1638:37) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/webpack/lib/html/HtmlParser.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/webpack/lib/html/HtmlModulesPlugin.js:49:34`) ← `get` (`../node_modules/webpack/lib/util/lazyModule.js:31:14`) ← `(anonymous)` (`../node_modules/webpack/lib/util/preloadModuleType.js:28:31`) ← `(anonymous)` (27:28) ← `id` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:601:56`) ← `(anonymous)` ← `CALL_ASYNC_DELEGATE` (`../node_modules/tapable/lib/Hook.js:19:29`) ← `_prepareModuleType` (`../node_modules/webpack/lib/module/NormalModuleFactory.js:1894:20`) ← `(anonymous)` (1039:44) ← `(anonymous)` (436:40) ← `(anonymous)` (1139:7) ← `resolveRequestArray` (1755:21) ← `(anonymous)` (904:43) ← `(anonymous)` (436:40) ← `(anonymous)` (1191:8) ← `(anonymous)` (1395:4) ← `finishResolved` (`../node_modules/enhanced-resolve/lib/Resolver.js:1057:26`) ← `(anonymous)` (1146:60) ← `(anonymous)` (1281:50) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/DescriptionFilePlugin.js:90:9`) ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/DescriptionFilePlugin.js:90:9`) ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/ResultPlugin.js:30:59`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/ResultPlugin.js:25:4`) ← `(anonymous)` ← `doResolve` (`../node_modules/enhanced-resolve/lib/Resolver.js:1198:11`) ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/NextPlugin.js:28:28`) ← `_next0` ← `(anonymous)` ← `finish` (`../node_modules/enhanced-resolve/lib/SymlinkPlugin.js:81:20`) ← `walk` (154:18) ← `(anonymous)` (194:30) ← `runCallbacks` (`../node_modules/enhanced-resolve/lib/CachedInputFileSystem.js:48:22`) ← `(anonymous)` (487:5) ← `(anonymous)` (`node:fs:187:10`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 0.4% | 28.5ms |      18 | `Readable.read` (`node:internal/streams/readable:647:35`) ← `flow` (1280:14) ← `resume_` (1254:17) ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 0.4% | 28.5ms |      18 | `writeBuffers` ← `writev` (`node:fs:940:16`) ← `writevAll` (`node:internal/fs/streams:451:19`) ← `WriteStream._writev` (497:41) ← `doWrite` (`node:internal/streams/writable:587:17`) ← `clearBuffer` (744:21) ← `onwrite` (615:17) ← `(anonymous)` (`node:internal/fs/streams:482:52`) ← `(anonymous)` (423:48) ← `wrapper` (`node:fs:812:19`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 0.4% | 26.9ms |      17 | `FastBuffer` (`node:internal/buffer:960:14`) ← `createUnsafeBuffer` (1094:28) ← `createPool` (`node:buffer:155:20`) ← `fromStringFast` (447:24) ← `fromString` (480:20) ← `from` (298:28) ← `_write` (`node:internal/streams/writable:453:16`) ← `Writable.write` (504:36) ← `ondata` (`node:internal/streams/readable:1007:18`) ← `emit` (`node:events:465:44`) ← `Readable.read` (`node:internal/streams/readable:647:35`) ← `flow` (1280:14) ← `resume_` (1254:17) ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 0.3% | 22.2ms |      14 | `fromStringFast` (`node:buffer:447:24`) ← `fromString` (480:20) ← `from` (298:28) ← `_write` (`node:internal/streams/writable:453:16`) ← `Writable.write` (504:36) ← `ondata` (`node:internal/streams/readable:1007:18`) ← `emit` (`node:events:465:44`) ← `Readable.read` (`node:internal/streams/readable:647:35`) ← `flow` (1280:14) ← `resume_` (1254:17) ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 0.3% | 19.0ms |      12 | `wrapSafe` (`node:internal/modules/cjs/loader:1578:18`) ← `(anonymous)` (1638:37) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/html-minifier-terser/src/htmlminifier.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `postProcessHtml` (`../node_modules/html-webpack-plugin/index.js:817:18`) ← `(anonymous)` (1454:13) ← `runMicrotasks` ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 0.2% | 15.8ms |      10 | `(anonymous)` ← `utf8Write` (`node:internal/buffer:1061:39`) ← `write` (`node:buffer:635:12`) ← `fromStringFast` (447:24) ← `fromString` (480:20) ← `from` (298:28) ← `_write` (`node:internal/streams/writable:453:16`) ← `Writable.write` (504:36) ← `ondata` (`node:internal/streams/readable:1007:18`) ← `emit` (`node:events:465:44`) ← `Readable.read` (`node:internal/streams/readable:647:35`) ← `flow` (1280:14) ← `resume_` (1254:17) ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 0.2% | 15.8ms |      10 | `readlink` ← `readlink` (`node:fs:1767:18`) ← `provide` (`../node_modules/enhanced-resolve/lib/CachedInputFileSystem.js:431:9`) ← `read` (`../node_modules/enhanced-resolve/lib/SymlinkPlugin.js:193:18`) ← `(anonymous)` (51:31) ← `(anonymous)` ← `doResolve` (`../node_modules/enhanced-resolve/lib/Resolver.js:1198:11`) ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/FileExistsPlugin.js:32:19`) ← `runCallbacks` (`../node_modules/enhanced-resolve/lib/CachedInputFileSystem.js:48:22`) ← `(anonymous)` (487:5) ← `callback` (`../node_modules/graceful-fs/polyfills.js:301:25`) ← `(anonymous)` (`node:fs:196:10`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 0.2% | 15.8ms |      10 | `(anonymous)` (`../node_modules/@babel/traverse/lib/path/index.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/@babel/traverse/lib/context.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/@babel/traverse/lib/traverse-node.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/@babel/traverse/lib/path/context.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/@babel/traverse/lib/index.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/@babel/helper-remap-async-to-generator/lib/index.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/@babel/plugin-transform-async-generator-functions/lib/index.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/@babel/preset-env/lib/available-plugins.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/@babel/preset-env/lib/filter-items.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/@babel/preset-env/lib/index.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `Object.defineProperty.value` (`../node_modules/@babel/core/lib/errors/rewrite-stack-trace.js:54:41`) ← `loadCjsDefault` (`../node_modules/@babel/core/lib/config/files/module-types.js:49:24`) ← `loadCodeDefault` (91:26) ← `requireModule` (`../node_modules/@babel/core/lib/config/files/plugins.js:204:24`) ← `loadPreset` (64:21) ← `createDescriptor` (`../node_modules/@babel/core/lib/config/config-descriptors.js:110:27`) ← `step` (`../node_modules/gensync/index.js:258:17`) ← `evaluateAsync` (257:23) ← `(anonymous)` (43:23) ← `async` (33:22) ← `(anonymous)` (206:52) ← `createDescriptors` (`../node_modules/@babel/core/lib/config/config-descriptors.js:101:28`) ← `createPresetDescriptors` (95:34) ← `(anonymous)` (56:93) ← `(anonymous)` (`../node_modules/@babel/core/lib/gensync-utils/async.js:20:43`) ← `step` (`../node_modules/gensync/index.js:258:17`) ← `evaluateAsync` (257:23) ← `errback` (96:22) ← `errback` (`../node_modules/@babel/core/lib/gensync-utils/async.js:63:21`) ← `async` (`../node_modules/gensync/index.js:184:20`) ← `(anonymous)` (206:52) ← `cachedFunction` (`../node_modules/@babel/core/lib/config/caching.js:42:34`) ← `mergeChainOpts` (`../node_modules/@babel/core/lib/config/config-chain.js:343:25`) ← `chainWalker` (256:31) ← `buildRootChain` (53:25) ← `loadPrivatePartialConfig` (`../node_modules/@babel/core/lib/config/partial.js:47:35`) ← `loadPartialConfig` (105:28) ← `step` (`../node_modules/gensync/index.js:258:17`) ← `evaluateAsync` (257:23) ← `(anonymous)` (92:26) ← `async` (91:20) ← `Object.defineProperty.value` (`../node_modules/@babel/core/lib/errors/rewrite-stack-trace.js:45:41`) ← `loadPartialConfigAsync` (`../node_modules/@babel/core/lib/config/index.js:33:32`) ← `loader` (`../node_modules/babel-loader/lib/index.js:109:22`) ← `webpackLoader` (91:34) ← `LOADER_EXECUTION` (`../node_modules/webpack/lib/loaders/LoaderRunner.js:426:44`) ← `runSyncOrAsync` (377:24) ← `iterateNormalLoaders` (497:30) ← `(anonymous)` (548:55) ← `processResource` (`../node_modules/webpack/lib/module/NormalModule.js:1531:22`) |
| 0.2% | 14.2ms |       9 | `process` (`../node_modules/webpack/lib/config/WebpackOptionsApply.js:87:9`) ← `createCompiler` (`../node_modules/webpack/lib/webpack.js:159:24`) ← `create` (275:17) ← `webpack` (274:17) ← `f` (`../node_modules/webpack/lib/index.js:143:12`) ← `createCompiler` (`../node_modules/webpack-cli/lib/webpack-cli.js:1906:25`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 0.2% | 14.2ms |       9 | `flow` (`node:internal/streams/readable:1280:14`) ← `resume_` (1254:17) ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 0.2% | 14.2ms |       9 | `serialize` (`../node_modules/terser-webpack-plugin/dist/serialize-javascript.js:82:36`) ← `(anonymous)` (`../node_modules/terser-webpack-plugin/dist/index.js:462:27`) ← `next` (`../node_modules/terser-webpack-plugin/dist/utils.js:65:18`) ← `(anonymous)` (60:22) ← `throttleAll` (59:21) ← `optimize` (`../node_modules/terser-webpack-plugin/dist/index.js:335:17`) ← `runMicrotasks` ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 0.2% | 14.2ms |       9 | `RegExp: (\\)?"@__(F\|R\|D\|M\|S\|A\|U\|I\|B\|L)-a6f9b1ae7ed2df1777b9a8025811574-(\d+)__@"` ← `serialize` (`../node_modules/terser-webpack-plugin/dist/serialize-javascript.js:82:36`) ← `(anonymous)` (`../node_modules/terser-webpack-plugin/dist/index.js:462:27`) ← `next` (`../node_modules/terser-webpack-plugin/dist/utils.js:65:18`) ← `(anonymous)` (60:22) ← `throttleAll` (59:21) ← `optimize` (`../node_modules/terser-webpack-plugin/dist/index.js:335:17`) ← `runMicrotasks` ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 0.2% | 12.7ms |       8 | `wrapSafe` (`node:internal/modules/cjs/loader:1578:18`) ← `(anonymous)` (1638:37) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `152` (`./index.html:6:1`) ← `__webpack_require__` (30:39) ← `(anonymous)` (2:11) ← `(anonymous)` (1:1) ← `runInContext` ← `runInContext` (`node:vm:140:15`) ← `evaluateCompilationResult` (`../node_modules/html-webpack-plugin/index.js:618:28`) ← `(anonymous)` (1383:62) ← `runMicrotasks` ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 0.2% | 11.1ms |       7 | `writeBuffer` ← `write` (`node:fs:811:15`) ← `writeAll` (`node:internal/fs/streams:422:18`) ← `WriteStream._write` (480:40) ← `writeOrBuffer` (`node:internal/streams/writable:548:23`) ← `_write` (453:16) ← `Writable.write` (504:36) ← `ondata` (`node:internal/streams/readable:1007:18`) ← `emit` (`node:events:465:44`) ← `Readable.read` (`node:internal/streams/readable:647:35`) ← `flow` (1280:14) ← `resume_` (1254:17) ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 0.2% | 11.1ms |       7 | `_resolve` (`../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:1044:10`) ← `analyzeScope` (1109:22) ← `_analyseModule` (`../node_modules/webpack/lib/optimize/ConcatenatedModule.js:3091:16`) ← `codeGeneration` (1773:16) ← `_codeGenerationModule` (`../node_modules/webpack/lib/Compilation.js:4525:23`) ← `(anonymous)` (4425:5) ← `dispatch` (`../node_modules/webpack/lib/util/async.js:103:19`) ← `eachLimit` (90:19) ← `runIteration` (`../node_modules/webpack/lib/Compilation.js:4417:24`) ← `_runCodeGenerationJobs` (4398:24) ← `codeGeneration` (4215:16) ← `(anonymous)` (3984:5) ← `(anonymous)` ← `(anonymous)` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:636:6`) ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 0.2% | 11.1ms |       7 | `writev` (`node:fs:940:16`) ← `writevAll` (`node:internal/fs/streams:451:19`) ← `WriteStream._writev` (497:41) ← `doWrite` (`node:internal/streams/writable:587:17`) ← `clearBuffer` (744:21) ← `onwrite` (615:17) ← `(anonymous)` (`node:internal/fs/streams:482:52`) ← `(anonymous)` (423:48) ← `wrapper` (`node:fs:812:19`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 0.1% |  9.5ms |       6 | `write` (`node:buffer:635:12`) ← `fromStringFast` (447:24) ← `fromString` (480:20) ← `from` (298:28) ← `_write` (`node:internal/streams/writable:453:16`) ← `Writable.write` (504:36) ← `ondata` (`node:internal/streams/readable:1007:18`) ← `emit` (`node:events:465:44`) ← `Readable.read` (`node:internal/streams/readable:647:35`) ← `flow` (1280:14) ← `resume_` (1254:17) ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
