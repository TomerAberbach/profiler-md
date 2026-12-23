# Trace

Recorded 163,264 events over 5.56s.

Paths starting with `./` or `../` are relative to `/src/todomvc/examples/react/public/`.

| Category    |     % |    Time |  Count |
| ----------- | ----: | ------: | -----: |
| Compilation | 90.0% |   5.01s | 73,446 |
| Parsing     |  4.7% | 262.1ms | 89,818 |

## Threads

Threads with the most time in spans.

|     % |  Time |   Count | Thread      |
| ----: | ----: | ------: | ----------- |
| 94.7% | 5.27s | 163,174 | `(unnamed)` |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

Thread spans with the most time, excluding child spans.

|     % |    Time |  Count |    Mean |     Max | Span                              |
| ----: | ------: | -----: | ------: | ------: | --------------------------------- |
| 47.4% |   2.63s |     14 | 188.2ms |   2.63s | `TerserPlugin`                    |
| 14.8% | 821.7ms |      3 | 273.9ms | 821.6ms | `EntryPlugin`                     |
|  9.8% | 545.6ms |     10 |  54.6ms | 545.0ms | `CssMinimizerPlugin`              |
|  9.6% | 531.3ms |     34 |  15.6ms | 324.4ms | `NormalModuleFactory`             |
|  3.3% | 184.8ms | 60,953 |   3.0µs |  10.6ms | `JavascriptParser`                |
|  1.8% |  97.8ms |      5 |  19.6ms |  97.5ms | `HtmlWebpackPlugin`               |
|  1.4% |  76.1ms | 27,837 |   2.7µs |   7.3ms | `InnerGraphPlugin`                |
|  1.0% |  57.7ms |    127 |   0.5ms |  44.7ms | `HtmlModulesPlugin`               |
|  0.7% |  37.9ms | 20,061 |   1.9µs |   7.1ms | `SideEffectsFlagPlugin`           |
|  0.7% |  36.9ms |  7,739 |   4.8µs |   6.1ms | `ESMImportDependencyParserPlugin` |
|  0.5% |  28.0ms |     10 |   2.8ms |  26.9ms | `SourceMapDevToolPlugin`          |
|  0.4% |  24.8ms |  7,150 |   3.5µs |   1.7ms | `ConstPlugin`                     |
|  0.4% |  20.0ms | 16,079 |   1.2µs |   0.8ms | `ESMExportDependencyParserPlugin` |
|  0.3% |  17.9ms |      3 |   6.0ms |  17.8ms | `CopyPlugin`                      |
|  0.3% |  14.9ms |      4 |   3.7ms |  13.4ms | `FlagDependencyExportsPlugin`     |
|  0.2% |  12.9ms |    141 |   0.1ms |   1.7ms | `JavascriptModulesPlugin`         |
|  0.2% |  12.7ms |  3,770 |   3.4µs |   5.6ms | `APIPlugin`                       |
|  0.2% |   9.5ms |  6,431 |   1.5µs |   1.0ms | `ImportMetaPlugin`                |
|  0.1% |   8.0ms |  3,803 |   2.1µs |   0.7ms | `CompatibilityPlugin`             |
|  0.1% |   7.3ms |      4 |   1.8ms |   6.2ms | `ModuleConcatenationPlugin`       |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % |    Time |  Count |    Mean |     Max | Span                          |
| ----: | ------: | -----: | ------: | ------: | ----------------------------- |
| 47.4% |   2.63s |     14 | 188.2ms |   2.63s | `TerserPlugin`                |
| 14.8% | 821.7ms |      3 | 273.9ms | 821.6ms | `EntryPlugin`                 |
|  9.8% | 545.6ms |     10 |  54.6ms | 545.0ms | `CssMinimizerPlugin`          |
|  9.6% | 531.3ms |     34 |  15.6ms | 324.4ms | `NormalModuleFactory`         |
|  1.8% |  97.8ms |      5 |  19.6ms |  97.5ms | `HtmlWebpackPlugin`           |
|  1.4% |  76.1ms | 27,837 |   2.7µs |   7.3ms | `InnerGraphPlugin`            |
|  1.0% |  57.7ms |    127 |   0.5ms |  44.7ms | `HtmlModulesPlugin`           |
|  0.7% |  37.9ms | 20,061 |   1.9µs |   7.1ms | `SideEffectsFlagPlugin`       |
|  0.5% |  28.0ms |     10 |   2.8ms |  26.9ms | `SourceMapDevToolPlugin`      |
|  0.4% |  24.8ms |  7,150 |   3.5µs |   1.7ms | `ConstPlugin`                 |
|  0.3% |  17.9ms |      3 |   6.0ms |  17.8ms | `CopyPlugin`                  |
|  0.3% |  14.9ms |      4 |   3.7ms |  13.4ms | `FlagDependencyExportsPlugin` |
|  0.2% |  12.9ms |    141 |   0.1ms |   1.7ms | `JavascriptModulesPlugin`     |
|  0.2% |  12.7ms |  3,770 |   3.4µs |   5.6ms | `APIPlugin`                   |
|  0.2% |   9.5ms |  6,431 |   1.5µs |   1.0ms | `ImportMetaPlugin`            |
|  0.1% |   8.0ms |  3,803 |   2.1µs |   0.7ms | `CompatibilityPlugin`         |
|  0.1% |   7.3ms |      4 |   1.8ms |   6.2ms | `ModuleConcatenationPlugin`   |
|  0.1% |   6.6ms |    299 |  22.1µs |   2.8ms | `DefinePlugin`                |
|  0.1% |   6.4ms |      2 |   3.2ms |   6.2ms | `CleanPlugin`                 |
|  0.1% |   4.9ms |      4 |   1.2ms |   3.8ms | `FlagDependencyUsagePlugin`   |

##### Parsing

|     % |    Time |  Count |   Mean |    Max | Span                                      |
| ----: | ------: | -----: | -----: | -----: | ----------------------------------------- |
|  3.3% | 184.8ms | 60,953 |  3.0µs | 10.6ms | `JavascriptParser`                        |
|  0.7% |  36.9ms |  7,739 |  4.8µs |  6.1ms | `ESMImportDependencyParserPlugin`         |
|  0.4% |  20.0ms | 16,079 |  1.2µs |  0.8ms | `ESMExportDependencyParserPlugin`         |
|  0.1% |   6.6ms |    398 | 16.7µs |  0.6ms | `CommonJsExportsParserPlugin`             |
|  0.1% |   5.3ms |  2,941 |  1.8µs |  0.6ms | `ImportParserPlugin`                      |
|  0.1% |   3.2ms |  1,425 |  2.2µs |  0.5ms | `CommonJsImportsParserPlugin`             |
| <0.1% |   2.5ms |     72 | 35.2µs |  0.8ms | `URLParserPlugin`                         |
| <0.1% |   1.5ms |     35 | 43.4µs |  0.5ms | `ESMDetectionParserPlugin`                |
| <0.1% |   0.7ms |    171 |  4.1µs |  0.5ms | `ESMTopLevelThisParserPlugin`             |
| <0.1% |   0.5ms |      1 |  0.5ms |  0.5ms | `AMDDefineDependencyParserPlugin`         |
| <0.1% |  40.0µs |      4 | 10.0µs | 29.0µs | `AMDRequireDependenciesBlockParserPlugin` |

#### Parents

Parent spans with the largest contribution to each span's self time.

##### `TerserPlugin`

|     % |   Time | Count |    Mean |    Max | Parent                    |
| ----: | -----: | ----: | ------: | -----: | ------------------------- |
| 99.9% |  2.63s |     3 | 877.1ms |  2.63s | `TerserPlugin`            |
| <0.1% | 46.0µs |     1 |  46.0µs | 46.0µs | `EntryPlugin`             |
| <0.1% | 30.0µs |     1 |  30.0µs | 30.0µs | `HtmlWebpackPlugin`       |
| <0.1% | 26.0µs |     4 |   6.5µs | 17.0µs | `JavascriptModulesPlugin` |
| <0.1% | 23.0µs |     1 |  23.0µs | 23.0µs | `NormalModuleFactory`     |

##### `EntryPlugin`

|     % |  Time | Count |  Mean |   Max | Parent        |
| ----: | ----: | ----: | ----: | ----: | ------------- |
| <0.1% | 3.0µs |     1 | 3.0µs | 3.0µs | `EntryPlugin` |

##### `CssMinimizerPlugin`

|     % |    Time | Count |    Mean |     Max | Parent                   |
| ----: | ------: | ----: | ------: | ------: | ------------------------ |
| 99.9% | 545.3ms |     2 | 272.6ms | 545.0ms | `CssMinimizerPlugin`     |
| <0.1% |   0.1ms |     1 |   0.1ms |   0.1ms | `TerserPlugin`           |
| <0.1% |  49.0µs |     1 |  49.0µs |  49.0µs | `HtmlWebpackPlugin`      |
| <0.1% |  36.0µs |     1 |  36.0µs |  36.0µs | `SourceMapDevToolPlugin` |
| <0.1% |  25.0µs |     1 |  25.0µs |  25.0µs | `NormalModuleFactory`    |

##### `NormalModuleFactory`

|     % |    Time | Count |   Mean |     Max | Parent                |
| ----: | ------: | ----: | -----: | ------: | --------------------- |
| 99.9% | 530.8ms |    25 | 21.2ms | 324.4ms | `NormalModuleFactory` |
|  0.1% |   0.6ms |     9 |  0.1ms |   0.3ms | `EntryPlugin`         |

##### `JavascriptParser`

|     % |   Time |  Count |  Mean |    Max | Parent                |
| ----: | -----: | -----: | ----: | -----: | --------------------- |
| 40.4% | 74.6ms | 30,450 | 2.5µs |  4.3ms | `JavascriptParser`    |
| 23.7% | 43.9ms |  7,292 | 6.0µs |  6.8ms | `ConstPlugin`         |
| 15.3% | 28.3ms |  7,983 | 3.5µs | 10.6ms | `EntryPlugin`         |
| 15.2% | 28.0ms | 12,198 | 2.3µs |  3.0ms | `NormalModuleFactory` |
|  3.6% |  6.6ms |  1,120 | 5.9µs |  3.9ms | `InnerGraphPlugin`    |

##### `HtmlWebpackPlugin`

|     % |   Time | Count |   Mean |    Max | Parent                |
| ----: | -----: | ----: | -----: | -----: | --------------------- |
| 99.8% | 97.7ms |     2 | 48.8ms | 97.5ms | `HtmlWebpackPlugin`   |
| <0.1% | 18.0µs |     1 | 18.0µs | 18.0µs | `NormalModuleFactory` |

##### `InnerGraphPlugin`

|     % |   Time |  Count |  Mean |    Max | Parent                            |
| ----: | -----: | -----: | ----: | -----: | --------------------------------- |
| 60.0% | 45.7ms | 14,004 | 3.3µs |  7.3ms | `NormalModuleFactory`             |
| 28.9% | 22.0ms | 11,191 | 2.0µs |  1.5ms | `EntryPlugin`                     |
|  2.3% |  1.7ms |  1,138 | 1.5µs |  0.1ms | `InnerGraphPlugin`                |
|  1.5% |  1.1ms |    989 | 1.1µs | 18.0µs | `ESMImportDependencyParserPlugin` |
|  0.5% |  0.4ms |    482 | 0.8µs | 11.0µs | `CommonJsExportsParserPlugin`     |

##### `HtmlModulesPlugin`

|     % |   Time | Count |  Mean |    Max | Parent                |
| ----: | -----: | ----: | ----: | -----: | --------------------- |
| 97.6% | 56.3ms |    51 | 1.1ms | 44.7ms | `NormalModuleFactory` |
|  0.6% |  0.4ms |     4 | 0.1ms |  0.3ms | `HtmlModulesPlugin`   |
|  0.5% |  0.3ms |    62 | 5.0µs | 47.0µs | `EntryPlugin`         |

##### `SideEffectsFlagPlugin`

|     % |   Time | Count |  Mean |    Max | Parent                            |
| ----: | -----: | ----: | ----: | -----: | --------------------------------- |
| 51.3% | 19.5ms | 8,832 | 2.2µs |  7.1ms | `EntryPlugin`                     |
| 40.0% | 15.2ms | 9,530 | 1.6µs |  1.8ms | `NormalModuleFactory`             |
|  1.8% |  0.7ms |   701 | 1.0µs | 12.0µs | `ESMImportDependencyParserPlugin` |
|  1.8% |  0.7ms |   668 | 1.0µs | 31.0µs | `InnerGraphPlugin`                |
|  0.5% |  0.2ms |   294 | 0.7µs |  2.0µs | `CommonJsExportsParserPlugin`     |

##### `ESMImportDependencyParserPlugin`

|     % |   Time | Count |  Mean |    Max | Parent                            |
| ----: | -----: | ----: | ----: | -----: | --------------------------------- |
| 48.7% | 18.0ms | 2,549 | 7.1µs |  2.7ms | `EntryPlugin`                     |
| 34.4% | 12.7ms | 4,164 | 3.0µs |  6.1ms | `NormalModuleFactory`             |
|  9.6% |  3.6ms |   422 | 8.4µs |  0.3ms | `ESMImportDependencyParserPlugin` |
|  6.8% |  2.5ms |   427 | 5.9µs |  0.4ms | `InnerGraphPlugin`                |
|  0.4% |  0.1ms |   156 | 0.9µs | 11.0µs | `CommonJsExportsParserPlugin`     |

##### `SourceMapDevToolPlugin`

|     % |   Time | Count |   Mean |    Max | Parent                   |
| ----: | -----: | ----: | -----: | -----: | ------------------------ |
| 97.8% | 27.4ms |     3 |  9.1ms | 26.9ms | `SourceMapDevToolPlugin` |
|  0.6% |  0.2ms |     1 |  0.2ms |  0.2ms | `HtmlWebpackPlugin`      |
|  0.2% |  0.1ms |     1 |  0.1ms |  0.1ms | `TerserPlugin`           |
|  0.1% | 37.0µs |     1 | 37.0µs | 37.0µs | `CopyPlugin`             |
|  0.1% | 23.0µs |     1 | 23.0µs | 23.0µs | `EntryPlugin`            |

##### `ConstPlugin`

|     % |   Time | Count |  Mean |   Max | Parent                            |
| ----: | -----: | ----: | ----: | ----: | --------------------------------- |
| 50.2% | 12.5ms | 3,700 | 3.4µs | 0.6ms | `NormalModuleFactory`             |
| 37.2% |  9.2ms | 2,723 | 3.4µs | 1.7ms | `EntryPlugin`                     |
|  6.7% |  1.7ms |   261 | 6.4µs | 1.0ms | `InnerGraphPlugin`                |
|  4.4% |  1.1ms |   304 | 3.6µs | 0.2ms | `ESMImportDependencyParserPlugin` |
|  0.9% |  0.2ms |   157 | 1.4µs | 4.0µs | `CommonJsExportsParserPlugin`     |

##### `ESMExportDependencyParserPlugin`

|     % |  Time | Count |  Mean |   Max | Parent                            |
| ----: | ----: | ----: | ----: | ----: | --------------------------------- |
| 47.6% | 9.5ms | 6,968 | 1.4µs | 0.6ms | `EntryPlugin`                     |
| 39.5% | 7.9ms | 7,782 | 1.0µs | 0.6ms | `NormalModuleFactory`             |
|  6.1% | 1.2ms |   479 | 2.5µs | 0.8ms | `InnerGraphPlugin`                |
|  5.9% | 1.2ms |   600 | 2.0µs | 0.6ms | `ESMImportDependencyParserPlugin` |
|  0.9% | 0.2ms |   250 | 0.7µs | 9.0µs | `CommonJsExportsParserPlugin`     |

##### `CopyPlugin`

|     % |   Time | Count |   Mean |    Max | Parent       |
| ----: | -----: | ----: | -----: | -----: | ------------ |
| 99.1% | 17.8ms |     1 | 17.8ms | 17.8ms | `CopyPlugin` |

##### `FlagDependencyExportsPlugin`

|    % |   Time | Count |   Mean |    Max | Parent                |
| ---: | -----: | ----: | -----: | -----: | --------------------- |
| 8.3% |  1.2ms |     1 |  1.2ms |  1.2ms | `NormalModuleFactory` |
| 0.1% | 14.0µs |     1 | 14.0µs | 14.0µs | `EntryPlugin`         |

##### `JavascriptModulesPlugin`

|     % |  Time | Count |   Mean |   Max | Parent                    |
| ----: | ----: | ----: | -----: | ----: | ------------------------- |
| 36.1% | 4.7ms |    31 |  0.2ms | 1.7ms | `NormalModuleFactory`     |
| 35.7% | 4.6ms |    78 |  0.1ms | 1.2ms | `EntryPlugin`             |
|  6.1% | 0.8ms |     2 |  0.4ms | 0.8ms | `HtmlModulesPlugin`       |
|  5.9% | 0.8ms |    22 | 34.7µs | 0.3ms | `JavascriptModulesPlugin` |

##### `APIPlugin`

|     % |   Time | Count |  Mean |   Max | Parent                            |
| ----: | -----: | ----: | ----: | ----: | --------------------------------- |
| 77.6% |  9.9ms | 1,651 | 6.0µs | 5.6ms | `NormalModuleFactory`             |
| 17.3% |  2.2ms | 1,906 | 1.2µs | 0.3ms | `EntryPlugin`                     |
|  1.5% |  0.2ms |     1 | 0.2ms | 0.2ms | `HtmlModulesPlugin`               |
|  0.7% |  0.1ms |   101 | 0.9µs | 5.0µs | `ESMImportDependencyParserPlugin` |
|  0.3% | 44.0µs |    63 | 0.7µs | 2.0µs | `InnerGraphPlugin`                |

##### `ImportMetaPlugin`

|     % |  Time | Count |  Mean |    Max | Parent                |
| ----: | ----: | ----: | ----: | -----: | --------------------- |
| 35.4% | 3.4ms | 1,497 | 2.3µs |  1.0ms | `NormalModuleFactory` |
| 23.8% | 2.3ms | 2,411 | 0.9µs | 28.0µs | `JavascriptParser`    |
| 22.3% | 2.1ms | 1,488 | 1.4µs |  0.4ms | `EntryPlugin`         |
|  5.3% | 0.5ms |   343 | 1.5µs | 47.0µs | `InnerGraphPlugin`    |
|  4.9% | 0.5ms |   354 | 1.3µs |  0.1ms | `ConstPlugin`         |

##### `CompatibilityPlugin`

|     % |  Time | Count |  Mean |    Max | Parent                            |
| ----: | ----: | ----: | ----: | -----: | --------------------------------- |
| 48.3% | 3.9ms | 1,659 | 2.3µs |  0.7ms | `NormalModuleFactory`             |
| 44.9% | 3.6ms | 1,929 | 1.9µs |  0.3ms | `EntryPlugin`                     |
|  2.0% | 0.2ms |     2 | 0.1ms |  0.1ms | `HtmlModulesPlugin`               |
|  1.4% | 0.1ms |   101 | 1.1µs | 10.0µs | `ESMImportDependencyParserPlugin` |
|  1.3% | 0.1ms |    67 | 1.6µs |  0.1ms | `InnerGraphPlugin`                |

##### `ModuleConcatenationPlugin`

|     % |  Time | Count |  Mean |   Max | Parent                |
| ----: | ----: | ----: | ----: | ----: | --------------------- |
| 12.7% | 0.9ms |     1 | 0.9ms | 0.9ms | `NormalModuleFactory` |
|  0.1% | 6.0µs |     1 | 6.0µs | 6.0µs | `EntryPlugin`         |

##### `CommonJsExportsParserPlugin`

|     % |   Time | Count |   Mean |    Max | Parent                        |
| ----: | -----: | ----: | -----: | -----: | ----------------------------- |
| 59.9% |  4.0ms |   127 | 31.3µs |  0.2ms | `EntryPlugin`                 |
| 39.4% |  2.6ms |   260 | 10.1µs |  0.6ms | `NormalModuleFactory`         |
|  0.4% | 25.0µs |     2 | 12.5µs | 24.0µs | `JavascriptParser`            |
|  0.2% | 11.0µs |     7 |  1.6µs |  2.0µs | `InnerGraphPlugin`            |
|  0.2% | 10.0µs |     2 |  5.0µs |  9.0µs | `CommonJsExportsParserPlugin` |

##### `DefinePlugin`

|     % |   Time | Count |  Mean |   Max | Parent                            |
| ----: | -----: | ----: | ----: | ----: | --------------------------------- |
| 22.0% |  1.5ms |    12 | 0.1ms | 0.9ms | `JavascriptParser`                |
| 16.0% |  1.1ms |   250 | 4.2µs | 0.4ms | `EntryPlugin`                     |
| 14.8% |  1.0ms |    17 | 0.1ms | 0.7ms | `NormalModuleFactory`             |
|  5.2% |  0.3ms |     1 | 0.3ms | 0.3ms | `HtmlModulesPlugin`               |
|  0.3% | 18.0µs |    16 | 1.1µs | 2.0µs | `ESMImportDependencyParserPlugin` |

##### `ImportParserPlugin`

|     % |   Time | Count |  Mean |   Max | Parent                            |
| ----: | -----: | ----: | ----: | ----: | --------------------------------- |
| 57.4% |  3.0ms | 1,599 | 1.9µs | 0.5ms | `EntryPlugin`                     |
| 39.2% |  2.1ms | 1,128 | 1.8µs | 0.6ms | `NormalModuleFactory`             |
|  1.9% |  0.1ms |   106 | 0.9µs | 5.0µs | `ESMImportDependencyParserPlugin` |
|  0.9% | 48.0µs |    64 | 0.8µs | 2.0µs | `InnerGraphPlugin`                |
|  0.6% | 33.0µs |    44 | 0.8µs | 1.0µs | `CommonJsExportsParserPlugin`     |

##### `FlagDependencyUsagePlugin`

|     % |  Time | Count |  Mean |   Max | Parent                |
| ----: | ----: | ----: | ----: | ----: | --------------------- |
| 19.0% | 0.9ms |     1 | 0.9ms | 0.9ms | `NormalModuleFactory` |
|  0.1% | 6.0µs |     1 | 6.0µs | 6.0µs | `EntryPlugin`         |

##### `CommonJsImportsParserPlugin`

|     % |   Time | Count |   Mean |   Max | Parent                        |
| ----: | -----: | ----: | -----: | ----: | ----------------------------- |
| 52.2% |  1.7ms | 1,150 |  1.4µs | 0.1ms | `NormalModuleFactory`         |
| 27.8% |  0.9ms |   171 |  5.2µs | 0.5ms | `EntryPlugin`                 |
| 14.2% |  0.5ms |    46 |  9.8µs | 0.3ms | `InnerGraphPlugin`            |
|  4.0% |  0.1ms |     4 | 32.3µs | 0.1ms | `JavascriptParser`            |
|  1.3% | 41.0µs |    44 |  0.9µs | 4.0µs | `CommonJsExportsParserPlugin` |

##### `URLParserPlugin`

|     % |   Time | Count |   Mean |    Max | Parent                            |
| ----: | -----: | ----: | -----: | -----: | --------------------------------- |
| 51.3% |  1.3ms |    25 |  0.1ms |  0.8ms | `EntryPlugin`                     |
| 40.5% |  1.0ms |    29 | 35.4µs |  0.5ms | `InnerGraphPlugin`                |
|  7.2% |  0.2ms |    15 | 12.1µs |  0.1ms | `JavascriptParser`                |
|  0.7% | 18.0µs |     1 | 18.0µs | 18.0µs | `ESMImportDependencyParserPlugin` |
|  0.2% |  6.0µs |     2 |  3.0µs |  3.0µs | `SideEffectsFlagPlugin`           |

##### `ESMDetectionParserPlugin`

|     % |   Time | Count |   Mean |    Max | Parent                |
| ----: | -----: | ----: | -----: | -----: | --------------------- |
| 63.0% |  1.0ms |    11 |  0.1ms |  0.5ms | `NormalModuleFactory` |
| 35.9% |  0.5ms |    22 | 24.8µs |  0.1ms | `EntryPlugin`         |
|  1.1% | 17.0µs |     2 |  8.5µs | 15.0µs | `ConstPlugin`         |

##### `ESMTopLevelThisParserPlugin`

|     % |   Time | Count |  Mean |    Max | Parent                            |
| ----: | -----: | ----: | ----: | -----: | --------------------------------- |
| 86.6% |  0.6ms |    92 | 6.6µs |  0.5ms | `NormalModuleFactory`             |
|  9.3% |  0.1ms |    45 | 1.4µs | 16.0µs | `InnerGraphPlugin`                |
|  3.6% | 25.0µs |    30 | 0.8µs |  2.0µs | `EntryPlugin`                     |
|  0.4% |  3.0µs |     3 | 1.0µs |  1.0µs | `ESMImportDependencyParserPlugin` |
|  0.1% |  1.0µs |     1 | 1.0µs |  1.0µs | `CommonJsExportsParserPlugin`     |

##### `AMDDefineDependencyParserPlugin`

|      % |  Time | Count |  Mean |   Max | Parent        |
| -----: | ----: | ----: | ----: | ----: | ------------- |
| 100.0% | 0.5ms |     1 | 0.5ms | 0.5ms | `EntryPlugin` |

##### `AMDRequireDependenciesBlockParserPlugin`

|      % |   Time | Count |   Mean |    Max | Parent             |
| -----: | -----: | ----: | -----: | -----: | ------------------ |
| 100.0% | 40.0µs |     4 | 10.0µs | 29.0µs | `InnerGraphPlugin` |

### Total time

Thread spans with the most time, including child spans.

|     % |    Time |  Count |    Mean |     Max | Span                              |
| ----: | ------: | -----: | ------: | ------: | --------------------------------- |
| 47.4% |   2.64s |     14 | 188.3ms |   2.63s | `TerserPlugin`                    |
| 33.8% |   1.88s |      3 | 627.0ms |   1.88s | `EntryPlugin`                     |
| 15.5% | 861.8ms |     34 |  25.3ms | 647.7ms | `NormalModuleFactory`             |
|  9.8% | 545.6ms |     10 |  54.6ms | 545.1ms | `CssMinimizerPlugin`              |
|  3.4% | 189.0ms | 60,953 |   3.1µs |  10.6ms | `JavascriptParser`                |
|  2.3% | 130.7ms |  7,150 |  18.3µs |   6.9ms | `ConstPlugin`                     |
|  1.8% | 102.1ms | 27,837 |   3.7µs |   7.3ms | `InnerGraphPlugin`                |
|  1.8% |  98.1ms |      5 |  19.6ms |  97.8ms | `HtmlWebpackPlugin`               |
|  1.1% |  61.4ms |    127 |   0.5ms |  44.7ms | `HtmlModulesPlugin`               |
|  0.9% |  52.1ms |  7,739 |   6.7µs |   6.1ms | `ESMImportDependencyParserPlugin` |
|  0.7% |  39.0ms | 20,061 |   1.9µs |   7.1ms | `SideEffectsFlagPlugin`           |
|  0.5% |  28.4ms |     10 |   2.8ms |  27.4ms | `SourceMapDevToolPlugin`          |
|  0.4% |  20.0ms | 16,079 |   1.2µs |   0.8ms | `ESMExportDependencyParserPlugin` |
|  0.3% |  18.0ms |      3 |   6.0ms |  17.8ms | `CopyPlugin`                      |
|  0.3% |  14.9ms |      4 |   3.7ms |  13.4ms | `FlagDependencyExportsPlugin`     |
|  0.3% |  14.3ms |    141 |   0.1ms |   1.7ms | `JavascriptModulesPlugin`         |
|  0.2% |  12.7ms |  3,770 |   3.4µs |   5.6ms | `APIPlugin`                       |
|  0.2% |   9.8ms |    398 |  24.6µs |   0.6ms | `CommonJsExportsParserPlugin`     |
|  0.2% |   9.5ms |  6,431 |   1.5µs |   1.0ms | `ImportMetaPlugin`                |
|  0.1% |   8.0ms |  3,803 |   2.1µs |   0.7ms | `CompatibilityPlugin`             |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % |    Time |  Count |    Mean |     Max | Span                          |
| ----: | ------: | -----: | ------: | ------: | ----------------------------- |
| 47.4% |   2.64s |     14 | 188.3ms |   2.63s | `TerserPlugin`                |
| 33.8% |   1.88s |      3 | 627.0ms |   1.88s | `EntryPlugin`                 |
| 15.5% | 861.8ms |     34 |  25.3ms | 647.7ms | `NormalModuleFactory`         |
|  9.8% | 545.6ms |     10 |  54.6ms | 545.1ms | `CssMinimizerPlugin`          |
|  2.3% | 130.7ms |  7,150 |  18.3µs |   6.9ms | `ConstPlugin`                 |
|  1.8% | 102.1ms | 27,837 |   3.7µs |   7.3ms | `InnerGraphPlugin`            |
|  1.8% |  98.1ms |      5 |  19.6ms |  97.8ms | `HtmlWebpackPlugin`           |
|  1.1% |  61.4ms |    127 |   0.5ms |  44.7ms | `HtmlModulesPlugin`           |
|  0.7% |  39.0ms | 20,061 |   1.9µs |   7.1ms | `SideEffectsFlagPlugin`       |
|  0.5% |  28.4ms |     10 |   2.8ms |  27.4ms | `SourceMapDevToolPlugin`      |
|  0.3% |  18.0ms |      3 |   6.0ms |  17.8ms | `CopyPlugin`                  |
|  0.3% |  14.9ms |      4 |   3.7ms |  13.4ms | `FlagDependencyExportsPlugin` |
|  0.3% |  14.3ms |    141 |   0.1ms |   1.7ms | `JavascriptModulesPlugin`     |
|  0.2% |  12.7ms |  3,770 |   3.4µs |   5.6ms | `APIPlugin`                   |
|  0.2% |   9.5ms |  6,431 |   1.5µs |   1.0ms | `ImportMetaPlugin`            |
|  0.1% |   8.0ms |  3,803 |   2.1µs |   0.7ms | `CompatibilityPlugin`         |
|  0.1% |   7.3ms |      4 |   1.8ms |   6.2ms | `ModuleConcatenationPlugin`   |
|  0.1% |   6.7ms |    299 |  22.4µs |   2.8ms | `DefinePlugin`                |
|  0.1% |   6.4ms |      2 |   3.2ms |   6.2ms | `CleanPlugin`                 |
|  0.1% |   4.9ms |      4 |   1.2ms |   3.8ms | `FlagDependencyUsagePlugin`   |

##### Parsing

|     % |    Time |  Count |   Mean |    Max | Span                                      |
| ----: | ------: | -----: | -----: | -----: | ----------------------------------------- |
|  3.4% | 189.0ms | 60,953 |  3.1µs | 10.6ms | `JavascriptParser`                        |
|  0.9% |  52.1ms |  7,739 |  6.7µs |  6.1ms | `ESMImportDependencyParserPlugin`         |
|  0.4% |  20.0ms | 16,079 |  1.2µs |  0.8ms | `ESMExportDependencyParserPlugin`         |
|  0.2% |   9.8ms |    398 | 24.6µs |  0.6ms | `CommonJsExportsParserPlugin`             |
|  0.1% |   5.3ms |  2,941 |  1.8µs |  0.6ms | `ImportParserPlugin`                      |
|  0.1% |   3.2ms |  1,425 |  2.2µs |  0.5ms | `CommonJsImportsParserPlugin`             |
| <0.1% |   2.5ms |     72 | 35.3µs |  0.8ms | `URLParserPlugin`                         |
| <0.1% |   1.5ms |     35 | 43.4µs |  0.5ms | `ESMDetectionParserPlugin`                |
| <0.1% |   0.7ms |    171 |  4.1µs |  0.5ms | `ESMTopLevelThisParserPlugin`             |
| <0.1% |   0.5ms |      1 |  0.5ms |  0.5ms | `AMDDefineDependencyParserPlugin`         |
| <0.1% |   0.1ms |      4 | 13.0µs | 34.0µs | `AMDRequireDependenciesBlockParserPlugin` |

#### Threads

Threads with the largest contribution to each span's total time.

##### `TerserPlugin`

|      % |  Time | Count |    Mean |   Max | Thread      |
| -----: | ----: | ----: | ------: | ----: | ----------- |
| 100.0% | 2.64s |    14 | 188.3ms | 2.63s | `(unnamed)` |

##### `EntryPlugin`

|      % |  Time | Count |    Mean |   Max | Thread      |
| -----: | ----: | ----: | ------: | ----: | ----------- |
| 100.0% | 1.88s |     3 | 627.0ms | 1.88s | `(unnamed)` |

##### `NormalModuleFactory`

|      % |    Time | Count |   Mean |     Max | Thread      |
| -----: | ------: | ----: | -----: | ------: | ----------- |
| 100.0% | 861.8ms |    34 | 25.3ms | 647.7ms | `(unnamed)` |

##### `CssMinimizerPlugin`

|      % |    Time | Count |   Mean |     Max | Thread      |
| -----: | ------: | ----: | -----: | ------: | ----------- |
| 100.0% | 545.6ms |    10 | 54.6ms | 545.1ms | `(unnamed)` |

##### `JavascriptParser`

|      % |    Time |  Count |  Mean |    Max | Thread      |
| -----: | ------: | -----: | ----: | -----: | ----------- |
| 100.0% | 189.0ms | 60,953 | 3.1µs | 10.6ms | `(unnamed)` |

##### `ConstPlugin`

|      % |    Time | Count |   Mean |   Max | Thread      |
| -----: | ------: | ----: | -----: | ----: | ----------- |
| 100.0% | 130.7ms | 7,150 | 18.3µs | 6.9ms | `(unnamed)` |

##### `InnerGraphPlugin`

|      % |    Time |  Count |  Mean |   Max | Thread      |
| -----: | ------: | -----: | ----: | ----: | ----------- |
| 100.0% | 102.1ms | 27,837 | 3.7µs | 7.3ms | `(unnamed)` |

##### `HtmlWebpackPlugin`

|      % |   Time | Count |   Mean |    Max | Thread      |
| -----: | -----: | ----: | -----: | -----: | ----------- |
| 100.0% | 98.1ms |     5 | 19.6ms | 97.8ms | `(unnamed)` |

##### `HtmlModulesPlugin`

|      % |   Time | Count |  Mean |    Max | Thread      |
| -----: | -----: | ----: | ----: | -----: | ----------- |
| 100.0% | 61.4ms |   127 | 0.5ms | 44.7ms | `(unnamed)` |

##### `ESMImportDependencyParserPlugin`

|      % |   Time | Count |  Mean |   Max | Thread      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 52.1ms | 7,739 | 6.7µs | 6.1ms | `(unnamed)` |

##### `SideEffectsFlagPlugin`

|      % |   Time |  Count |  Mean |   Max | Thread      |
| -----: | -----: | -----: | ----: | ----: | ----------- |
| 100.0% | 39.0ms | 20,061 | 1.9µs | 7.1ms | `(unnamed)` |

##### `SourceMapDevToolPlugin`

|      % |   Time | Count |  Mean |    Max | Thread      |
| -----: | -----: | ----: | ----: | -----: | ----------- |
| 100.0% | 28.4ms |    10 | 2.8ms | 27.4ms | `(unnamed)` |

##### `ESMExportDependencyParserPlugin`

|      % |   Time |  Count |  Mean |   Max | Thread      |
| -----: | -----: | -----: | ----: | ----: | ----------- |
| 100.0% | 20.0ms | 16,079 | 1.2µs | 0.8ms | `(unnamed)` |

##### `CopyPlugin`

|      % |   Time | Count |  Mean |    Max | Thread      |
| -----: | -----: | ----: | ----: | -----: | ----------- |
| 100.0% | 18.0ms |     3 | 6.0ms | 17.8ms | `(unnamed)` |

##### `FlagDependencyExportsPlugin`

|      % |   Time | Count |  Mean |    Max | Thread      |
| -----: | -----: | ----: | ----: | -----: | ----------- |
| 100.0% | 14.9ms |     4 | 3.7ms | 13.4ms | `(unnamed)` |

##### `JavascriptModulesPlugin`

|      % |   Time | Count |  Mean |   Max | Thread      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 14.3ms |   141 | 0.1ms | 1.7ms | `(unnamed)` |

##### `APIPlugin`

|      % |   Time | Count |  Mean |   Max | Thread      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 12.7ms | 3,770 | 3.4µs | 5.6ms | `(unnamed)` |

##### `CommonJsExportsParserPlugin`

|      % |  Time | Count |   Mean |   Max | Thread      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 9.8ms |   398 | 24.6µs | 0.6ms | `(unnamed)` |

##### `ImportMetaPlugin`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 9.5ms | 6,431 | 1.5µs | 1.0ms | `(unnamed)` |

##### `CompatibilityPlugin`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 8.0ms | 3,803 | 2.1µs | 0.7ms | `(unnamed)` |

##### `ModuleConcatenationPlugin`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 7.3ms |     4 | 1.8ms | 6.2ms | `(unnamed)` |

##### `DefinePlugin`

|      % |  Time | Count |   Mean |   Max | Thread      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 6.7ms |   299 | 22.4µs | 2.8ms | `(unnamed)` |

##### `CleanPlugin`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 6.4ms |     2 | 3.2ms | 6.2ms | `(unnamed)` |

##### `ImportParserPlugin`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 5.3ms | 2,941 | 1.8µs | 0.6ms | `(unnamed)` |

##### `FlagDependencyUsagePlugin`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 4.9ms |     4 | 1.2ms | 3.8ms | `(unnamed)` |

##### `CommonJsImportsParserPlugin`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 3.2ms | 1,425 | 2.2µs | 0.5ms | `(unnamed)` |

##### `URLParserPlugin`

|      % |  Time | Count |   Mean |   Max | Thread      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 2.5ms |    72 | 35.3µs | 0.8ms | `(unnamed)` |

##### `ESMDetectionParserPlugin`

|      % |  Time | Count |   Mean |   Max | Thread      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 1.5ms |    35 | 43.4µs | 0.5ms | `(unnamed)` |

##### `ESMTopLevelThisParserPlugin`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 0.7ms |   171 | 4.1µs | 0.5ms | `(unnamed)` |

##### `AMDDefineDependencyParserPlugin`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 0.5ms |     1 | 0.5ms | 0.5ms | `(unnamed)` |

##### `AMDRequireDependenciesBlockParserPlugin`

|      % |  Time | Count |   Mean |    Max | Thread      |
| -----: | ----: | ----: | -----: | -----: | ----------- |
| 100.0% | 0.1ms |     4 | 13.0µs | 34.0µs | `(unnamed)` |

#### Parents

Parent spans with the largest contribution to each span's total time.

##### `TerserPlugin`

|     % |   Time | Count |    Mean |    Max | Parent                    |
| ----: | -----: | ----: | ------: | -----: | ------------------------- |
| 99.9% |  2.63s |     3 | 877.4ms |  2.63s | `TerserPlugin`            |
| <0.1% |  0.2ms |     1 |   0.2ms |  0.2ms | `NormalModuleFactory`     |
| <0.1% | 46.0µs |     1 |  46.0µs | 46.0µs | `EntryPlugin`             |
| <0.1% | 30.0µs |     1 |  30.0µs | 30.0µs | `HtmlWebpackPlugin`       |
| <0.1% | 26.0µs |     4 |   6.5µs | 17.0µs | `JavascriptModulesPlugin` |

##### `EntryPlugin`

|     % |  Time | Count |  Mean |   Max | Parent        |
| ----: | ----: | ----: | ----: | ----: | ------------- |
| <0.1% | 3.0µs |     1 | 3.0µs | 3.0µs | `EntryPlugin` |

##### `NormalModuleFactory`

|      % |    Time | Count |   Mean |     Max | Parent                |
| -----: | ------: | ----: | -----: | ------: | --------------------- |
| 100.0% | 861.8ms |     9 | 95.8ms | 647.7ms | `EntryPlugin`         |
|  99.9% | 860.9ms |    25 | 34.4ms | 647.6ms | `NormalModuleFactory` |

##### `CssMinimizerPlugin`

|     % |    Time | Count |    Mean |     Max | Parent                   |
| ----: | ------: | ----: | ------: | ------: | ------------------------ |
| 99.9% | 545.3ms |     2 | 272.6ms | 545.0ms | `CssMinimizerPlugin`     |
| <0.1% |   0.3ms |     1 |   0.3ms |   0.3ms | `NormalModuleFactory`    |
| <0.1% |   0.1ms |     1 |   0.1ms |   0.1ms | `TerserPlugin`           |
| <0.1% |  49.0µs |     1 |  49.0µs |  49.0µs | `HtmlWebpackPlugin`      |
| <0.1% |  36.0µs |     1 |  36.0µs |  36.0µs | `SourceMapDevToolPlugin` |

##### `JavascriptParser`

|     % |    Time |  Count |   Mean |    Max | Parent                |
| ----: | ------: | -----: | -----: | -----: | --------------------- |
| 55.8% | 105.5ms |  7,292 | 14.5µs |  6.8ms | `ConstPlugin`         |
| 40.8% |  77.1ms | 30,450 |  2.5µs |  4.3ms | `JavascriptParser`    |
| 19.6% |  37.0ms | 12,198 |  3.0µs |  3.0ms | `NormalModuleFactory` |
| 18.1% |  34.1ms |  7,983 |  4.3µs | 10.6ms | `EntryPlugin`         |
|  4.1% |   7.8ms |  1,120 |  6.9µs |  3.9ms | `InnerGraphPlugin`    |

##### `ConstPlugin`

|     % |   Time | Count |   Mean |   Max | Parent                            |
| ----: | -----: | ----: | -----: | ----: | --------------------------------- |
| 66.4% | 86.8ms | 3,700 | 23.5µs | 6.9ms | `NormalModuleFactory`             |
| 22.6% | 29.5ms | 2,723 | 10.9µs | 1.7ms | `EntryPlugin`                     |
|  6.4% |  8.3ms |   304 | 27.3µs | 4.3ms | `ESMImportDependencyParserPlugin` |
|  3.4% |  4.5ms |   261 | 17.1µs | 1.0ms | `InnerGraphPlugin`                |
|  1.1% |  1.4ms |   157 |  9.2µs | 0.1ms | `CommonJsExportsParserPlugin`     |

##### `InnerGraphPlugin`

|     % |   Time |  Count |  Mean |    Max | Parent                            |
| ----: | -----: | -----: | ----: | -----: | --------------------------------- |
| 54.1% | 55.2ms | 14,004 | 3.9µs |  7.3ms | `NormalModuleFactory`             |
| 39.6% | 40.4ms | 11,191 | 3.6µs |  5.3ms | `EntryPlugin`                     |
|  1.7% |  1.8ms |  1,138 | 1.6µs |  0.1ms | `InnerGraphPlugin`                |
|  1.1% |  1.1ms |    989 | 1.1µs | 18.0µs | `ESMImportDependencyParserPlugin` |
|  0.4% |  0.4ms |    482 | 0.8µs | 11.0µs | `CommonJsExportsParserPlugin`     |

##### `HtmlWebpackPlugin`

|     % |   Time | Count |   Mean |    Max | Parent                |
| ----: | -----: | ----: | -----: | -----: | --------------------- |
| 99.8% | 97.9ms |     2 | 49.0ms | 97.7ms | `HtmlWebpackPlugin`   |
|  0.2% |  0.2ms |     1 |  0.2ms |  0.2ms | `NormalModuleFactory` |

##### `HtmlModulesPlugin`

|     % |   Time | Count |  Mean |    Max | Parent                |
| ----: | -----: | ----: | ----: | -----: | --------------------- |
| 98.3% | 60.3ms |    51 | 1.2ms | 44.7ms | `NormalModuleFactory` |
|  0.6% |  0.4ms |     4 | 0.1ms |  0.3ms | `HtmlModulesPlugin`   |
|  0.5% |  0.3ms |    62 | 5.0µs | 47.0µs | `EntryPlugin`         |

##### `ESMImportDependencyParserPlugin`

|     % |   Time | Count |   Mean |    Max | Parent                            |
| ----: | -----: | ----: | -----: | -----: | --------------------------------- |
| 53.9% | 28.1ms | 2,549 | 11.0µs |  2.8ms | `EntryPlugin`                     |
| 27.2% | 14.2ms | 4,164 |  3.4µs |  6.1ms | `NormalModuleFactory`             |
| 18.6% |  9.7ms |   427 | 22.7µs |  5.2ms | `InnerGraphPlugin`                |
| 17.4% |  9.1ms |   422 | 21.5µs |  4.5ms | `ESMImportDependencyParserPlugin` |
|  0.3% |  0.1ms |   156 |  0.9µs | 11.0µs | `CommonJsExportsParserPlugin`     |

##### `SideEffectsFlagPlugin`

|     % |   Time | Count |  Mean |    Max | Parent                            |
| ----: | -----: | ----: | ----: | -----: | --------------------------------- |
| 52.2% | 20.3ms | 8,832 | 2.3µs |  7.1ms | `EntryPlugin`                     |
| 39.4% | 15.4ms | 9,530 | 1.6µs |  1.8ms | `NormalModuleFactory`             |
|  1.8% |  0.7ms |   701 | 1.0µs | 12.0µs | `ESMImportDependencyParserPlugin` |
|  1.8% |  0.7ms |   668 | 1.0µs | 31.0µs | `InnerGraphPlugin`                |
|  0.5% |  0.2ms |   294 | 0.7µs |  2.0µs | `CommonJsExportsParserPlugin`     |

##### `SourceMapDevToolPlugin`

|     % |   Time | Count |   Mean |    Max | Parent                   |
| ----: | -----: | ----: | -----: | -----: | ------------------------ |
| 97.8% | 27.8ms |     3 |  9.3ms | 27.4ms | `SourceMapDevToolPlugin` |
|  1.7% |  0.5ms |     1 |  0.5ms |  0.5ms | `NormalModuleFactory`    |
|  0.6% |  0.2ms |     1 |  0.2ms |  0.2ms | `HtmlWebpackPlugin`      |
|  0.2% |  0.1ms |     1 |  0.1ms |  0.1ms | `TerserPlugin`           |
|  0.1% | 37.0µs |     1 | 37.0µs | 37.0µs | `CopyPlugin`             |

##### `ESMExportDependencyParserPlugin`

|     % |  Time | Count |  Mean |   Max | Parent                            |
| ----: | ----: | ----: | ----: | ----: | --------------------------------- |
| 47.6% | 9.5ms | 6,968 | 1.4µs | 0.6ms | `EntryPlugin`                     |
| 39.5% | 7.9ms | 7,782 | 1.0µs | 0.6ms | `NormalModuleFactory`             |
|  6.1% | 1.2ms |   479 | 2.5µs | 0.8ms | `InnerGraphPlugin`                |
|  5.9% | 1.2ms |   600 | 2.0µs | 0.6ms | `ESMImportDependencyParserPlugin` |
|  0.9% | 0.2ms |   250 | 0.7µs | 9.0µs | `CommonJsExportsParserPlugin`     |

##### `CopyPlugin`

|     % |   Time | Count |   Mean |    Max | Parent       |
| ----: | -----: | ----: | -----: | -----: | ------------ |
| 99.1% | 17.8ms |     1 | 17.8ms | 17.8ms | `CopyPlugin` |

##### `FlagDependencyExportsPlugin`

|    % |   Time | Count |   Mean |    Max | Parent                |
| ---: | -----: | ----: | -----: | -----: | --------------------- |
| 8.3% |  1.2ms |     1 |  1.2ms |  1.2ms | `NormalModuleFactory` |
| 0.1% | 14.0µs |     1 | 14.0µs | 14.0µs | `EntryPlugin`         |

##### `JavascriptModulesPlugin`

|     % |  Time | Count |   Mean |   Max | Parent                    |
| ----: | ----: | ----: | -----: | ----: | ------------------------- |
| 37.4% | 5.4ms |    78 |  0.1ms | 1.2ms | `EntryPlugin`             |
| 35.5% | 5.1ms |    31 |  0.2ms | 1.7ms | `NormalModuleFactory`     |
|  5.6% | 0.8ms |     2 |  0.4ms | 0.8ms | `HtmlModulesPlugin`       |
|  5.3% | 0.8ms |    22 | 34.7µs | 0.3ms | `JavascriptModulesPlugin` |

##### `APIPlugin`

|     % |   Time | Count |  Mean |   Max | Parent                            |
| ----: | -----: | ----: | ----: | ----: | --------------------------------- |
| 77.6% |  9.9ms | 1,651 | 6.0µs | 5.6ms | `NormalModuleFactory`             |
| 17.3% |  2.2ms | 1,906 | 1.2µs | 0.3ms | `EntryPlugin`                     |
|  1.5% |  0.2ms |     1 | 0.2ms | 0.2ms | `HtmlModulesPlugin`               |
|  0.7% |  0.1ms |   101 | 0.9µs | 5.0µs | `ESMImportDependencyParserPlugin` |
|  0.3% | 44.0µs |    63 | 0.7µs | 2.0µs | `InnerGraphPlugin`                |

##### `CommonJsExportsParserPlugin`

|     % |   Time | Count |   Mean |    Max | Parent                        |
| ----: | -----: | ----: | -----: | -----: | ----------------------------- |
| 67.7% |  6.6ms |   127 |  0.1ms |  0.5ms | `EntryPlugin`                 |
| 31.9% |  3.1ms |   260 | 12.0µs |  0.6ms | `NormalModuleFactory`         |
|  0.3% | 25.0µs |     2 | 12.5µs | 24.0µs | `JavascriptParser`            |
|  0.1% | 11.0µs |     7 |  1.6µs |  2.0µs | `InnerGraphPlugin`            |
|  0.1% | 10.0µs |     2 |  5.0µs |  9.0µs | `CommonJsExportsParserPlugin` |

##### `ImportMetaPlugin`

|     % |  Time | Count |  Mean |    Max | Parent                |
| ----: | ----: | ----: | ----: | -----: | --------------------- |
| 35.4% | 3.4ms | 1,497 | 2.3µs |  1.0ms | `NormalModuleFactory` |
| 23.8% | 2.3ms | 2,411 | 0.9µs | 28.0µs | `JavascriptParser`    |
| 22.3% | 2.1ms | 1,488 | 1.4µs |  0.4ms | `EntryPlugin`         |
|  5.3% | 0.5ms |   343 | 1.5µs | 47.0µs | `InnerGraphPlugin`    |
|  4.9% | 0.5ms |   354 | 1.3µs |  0.1ms | `ConstPlugin`         |

##### `CompatibilityPlugin`

|     % |  Time | Count |  Mean |    Max | Parent                            |
| ----: | ----: | ----: | ----: | -----: | --------------------------------- |
| 48.3% | 3.9ms | 1,659 | 2.3µs |  0.7ms | `NormalModuleFactory`             |
| 44.9% | 3.6ms | 1,929 | 1.9µs |  0.3ms | `EntryPlugin`                     |
|  2.0% | 0.2ms |     2 | 0.1ms |  0.1ms | `HtmlModulesPlugin`               |
|  1.4% | 0.1ms |   101 | 1.1µs | 10.0µs | `ESMImportDependencyParserPlugin` |
|  1.3% | 0.1ms |    67 | 1.6µs |  0.1ms | `InnerGraphPlugin`                |

##### `ModuleConcatenationPlugin`

|     % |  Time | Count |  Mean |   Max | Parent                |
| ----: | ----: | ----: | ----: | ----: | --------------------- |
| 12.7% | 0.9ms |     1 | 0.9ms | 0.9ms | `NormalModuleFactory` |
|  0.1% | 6.0µs |     1 | 6.0µs | 6.0µs | `EntryPlugin`         |

##### `DefinePlugin`

|     % |   Time | Count |  Mean |   Max | Parent                            |
| ----: | -----: | ----: | ----: | ----: | --------------------------------- |
| 23.0% |  1.5ms |    12 | 0.1ms | 1.0ms | `JavascriptParser`                |
| 15.8% |  1.1ms |   250 | 4.2µs | 0.4ms | `EntryPlugin`                     |
| 14.6% |  1.0ms |    17 | 0.1ms | 0.7ms | `NormalModuleFactory`             |
|  5.2% |  0.3ms |     1 | 0.3ms | 0.3ms | `HtmlModulesPlugin`               |
|  0.3% | 18.0µs |    16 | 1.1µs | 2.0µs | `ESMImportDependencyParserPlugin` |

##### `ImportParserPlugin`

|     % |   Time | Count |  Mean |   Max | Parent                            |
| ----: | -----: | ----: | ----: | ----: | --------------------------------- |
| 57.6% |  3.1ms | 1,599 | 1.9µs | 0.5ms | `EntryPlugin`                     |
| 39.0% |  2.1ms | 1,128 | 1.8µs | 0.6ms | `NormalModuleFactory`             |
|  1.9% |  0.1ms |   106 | 0.9µs | 5.0µs | `ESMImportDependencyParserPlugin` |
|  0.9% | 48.0µs |    64 | 0.8µs | 2.0µs | `InnerGraphPlugin`                |
|  0.6% | 33.0µs |    44 | 0.8µs | 1.0µs | `CommonJsExportsParserPlugin`     |

##### `FlagDependencyUsagePlugin`

|     % |  Time | Count |  Mean |   Max | Parent                |
| ----: | ----: | ----: | ----: | ----: | --------------------- |
| 19.0% | 0.9ms |     1 | 0.9ms | 0.9ms | `NormalModuleFactory` |
|  0.1% | 6.0µs |     1 | 6.0µs | 6.0µs | `EntryPlugin`         |

##### `CommonJsImportsParserPlugin`

|     % |   Time | Count |   Mean |   Max | Parent                        |
| ----: | -----: | ----: | -----: | ----: | ----------------------------- |
| 52.1% |  1.7ms | 1,150 |  1.4µs | 0.1ms | `NormalModuleFactory`         |
| 27.7% |  0.9ms |   171 |  5.2µs | 0.5ms | `EntryPlugin`                 |
| 14.4% |  0.5ms |    46 | 10.0µs | 0.4ms | `InnerGraphPlugin`            |
|  4.0% |  0.1ms |     4 | 32.3µs | 0.1ms | `JavascriptParser`            |
|  1.3% | 41.0µs |    44 |  0.9µs | 4.0µs | `CommonJsExportsParserPlugin` |

##### `URLParserPlugin`

|     % |   Time | Count |   Mean |    Max | Parent                            |
| ----: | -----: | ----: | -----: | -----: | --------------------------------- |
| 51.2% |  1.3ms |    25 |  0.1ms |  0.8ms | `EntryPlugin`                     |
| 40.7% |  1.0ms |    29 | 35.7µs |  0.5ms | `InnerGraphPlugin`                |
|  7.2% |  0.2ms |    15 | 12.1µs |  0.1ms | `JavascriptParser`                |
|  0.7% | 18.0µs |     1 | 18.0µs | 18.0µs | `ESMImportDependencyParserPlugin` |
|  0.2% |  6.0µs |     2 |  3.0µs |  3.0µs | `SideEffectsFlagPlugin`           |

##### `ESMDetectionParserPlugin`

|     % |   Time | Count |   Mean |    Max | Parent                |
| ----: | -----: | ----: | -----: | -----: | --------------------- |
| 63.0% |  1.0ms |    11 |  0.1ms |  0.5ms | `NormalModuleFactory` |
| 35.9% |  0.5ms |    22 | 24.8µs |  0.1ms | `EntryPlugin`         |
|  1.1% | 17.0µs |     2 |  8.5µs | 15.0µs | `ConstPlugin`         |

##### `ESMTopLevelThisParserPlugin`

|     % |   Time | Count |  Mean |    Max | Parent                            |
| ----: | -----: | ----: | ----: | -----: | --------------------------------- |
| 86.6% |  0.6ms |    92 | 6.6µs |  0.5ms | `NormalModuleFactory`             |
|  9.3% |  0.1ms |    45 | 1.4µs | 16.0µs | `InnerGraphPlugin`                |
|  3.6% | 25.0µs |    30 | 0.8µs |  2.0µs | `EntryPlugin`                     |
|  0.4% |  3.0µs |     3 | 1.0µs |  1.0µs | `ESMImportDependencyParserPlugin` |
|  0.1% |  1.0µs |     1 | 1.0µs |  1.0µs | `CommonJsExportsParserPlugin`     |

##### `AMDDefineDependencyParserPlugin`

|      % |  Time | Count |  Mean |   Max | Parent        |
| -----: | ----: | ----: | ----: | ----: | ------------- |
| 100.0% | 0.5ms |     1 | 0.5ms | 0.5ms | `EntryPlugin` |

##### `AMDRequireDependenciesBlockParserPlugin`

|      % |  Time | Count |   Mean |    Max | Parent             |
| -----: | ----: | ----: | -----: | -----: | ------------------ |
| 100.0% | 0.1ms |     4 | 13.0µs | 34.0µs | `InnerGraphPlugin` |

#### Children

Child spans with the largest contribution to each span's total time.

##### `TerserPlugin`

|     % |  Time | Count |    Mean |   Max | Child                    |
| ----: | ----: | ----: | ------: | ----: | ------------------------ |
| 99.9% | 2.63s |     3 | 877.4ms | 2.63s | `TerserPlugin`           |
| <0.1% | 0.7ms |     1 |   0.7ms | 0.7ms | `TemplatedPathPlugin`    |
| <0.1% | 0.1ms |     1 |   0.1ms | 0.1ms | `CssMinimizerPlugin`     |
| <0.1% | 0.1ms |     1 |   0.1ms | 0.1ms | `SourceMapDevToolPlugin` |

##### `EntryPlugin`

|     % |    Time |  Count |   Mean |     Max | Child                             |
| ----: | ------: | -----: | -----: | ------: | --------------------------------- |
| 45.8% | 861.8ms |      9 | 95.8ms | 647.7ms | `NormalModuleFactory`             |
|  2.1% |  40.4ms | 11,191 |  3.6µs |   5.3ms | `InnerGraphPlugin`                |
|  1.8% |  34.1ms |  7,983 |  4.3µs |  10.6ms | `JavascriptParser`                |
|  1.6% |  29.5ms |  2,723 | 10.9µs |   1.7ms | `ConstPlugin`                     |
|  1.5% |  28.1ms |  2,549 | 11.0µs |   2.8ms | `ESMImportDependencyParserPlugin` |

##### `NormalModuleFactory`

|     % |    Time |  Count |   Mean |     Max | Child                 |
| ----: | ------: | -----: | -----: | ------: | --------------------- |
| 99.9% | 860.9ms |     25 | 34.4ms | 647.6ms | `NormalModuleFactory` |
| 10.1% |  86.8ms |  3,700 | 23.5µs |   6.9ms | `ConstPlugin`         |
|  7.0% |  60.3ms |     51 |  1.2ms |  44.7ms | `HtmlModulesPlugin`   |
|  6.4% |  55.2ms | 14,004 |  3.9µs |   7.3ms | `InnerGraphPlugin`    |
|  4.3% |  37.0ms | 12,198 |  3.0µs |   3.0ms | `JavascriptParser`    |

##### `CssMinimizerPlugin`

|     % |    Time | Count |    Mean |     Max | Child                |
| ----: | ------: | ----: | ------: | ------: | -------------------- |
| 99.9% | 545.3ms |     2 | 272.6ms | 545.0ms | `CssMinimizerPlugin` |

##### `JavascriptParser`

|     % |   Time |  Count |   Mean |    Max | Child                         |
| ----: | -----: | -----: | -----: | -----: | ----------------------------- |
| 40.8% | 77.1ms | 30,450 |  2.5µs |  4.3ms | `JavascriptParser`            |
|  1.2% |  2.3ms |  2,411 |  0.9µs | 28.0µs | `ImportMetaPlugin`            |
|  0.8% |  1.5ms |     12 |  0.1ms |  1.0ms | `DefinePlugin`                |
|  0.1% |  0.2ms |     15 | 12.1µs |  0.1ms | `URLParserPlugin`             |
|  0.1% |  0.1ms |      4 | 32.3µs |  0.1ms | `CommonJsImportsParserPlugin` |

##### `ConstPlugin`

|     % |    Time | Count |   Mean |    Max | Child                      |
| ----: | ------: | ----: | -----: | -----: | -------------------------- |
| 80.7% | 105.5ms | 7,292 | 14.5µs |  6.8ms | `JavascriptParser`         |
|  0.4% |   0.5ms |   354 |  1.3µs |  0.1ms | `ImportMetaPlugin`         |
| <0.1% |  22.0µs |     2 | 11.0µs | 16.0µs | `ConstPlugin`              |
| <0.1% |  17.0µs |     2 |  8.5µs | 15.0µs | `ESMDetectionParserPlugin` |

##### `InnerGraphPlugin`

|    % |  Time | Count |   Mean |   Max | Child                             |
| ---: | ----: | ----: | -----: | ----: | --------------------------------- |
| 9.5% | 9.7ms |   427 | 22.7µs | 5.2ms | `ESMImportDependencyParserPlugin` |
| 7.6% | 7.8ms | 1,120 |  6.9µs | 3.9ms | `JavascriptParser`                |
| 4.4% | 4.5ms |   261 | 17.1µs | 1.0ms | `ConstPlugin`                     |
| 1.7% | 1.8ms | 1,138 |  1.6µs | 0.1ms | `InnerGraphPlugin`                |
| 1.2% | 1.2ms |   479 |  2.5µs | 0.8ms | `ESMExportDependencyParserPlugin` |

##### `HtmlWebpackPlugin`

|     % |   Time | Count |   Mean |    Max | Child                    |
| ----: | -----: | ----: | -----: | -----: | ------------------------ |
| 99.8% | 97.9ms |     2 | 49.0ms | 97.7ms | `HtmlWebpackPlugin`      |
|  0.2% |  0.2ms |     1 |  0.2ms |  0.2ms | `SourceMapDevToolPlugin` |
| <0.1% | 49.0µs |     1 | 49.0µs | 49.0µs | `CssMinimizerPlugin`     |
| <0.1% | 30.0µs |     1 | 30.0µs | 30.0µs | `TerserPlugin`           |
| <0.1% | 15.0µs |     1 | 15.0µs | 15.0µs | `TemplatedPathPlugin`    |

##### `HtmlModulesPlugin`

|    % |  Time | Count |  Mean |   Max | Child                     |
| ---: | ----: | ----: | ----: | ----: | ------------------------- |
| 1.7% | 1.1ms |     1 | 1.1ms | 1.1ms | `CommonJsPlugin`          |
| 1.3% | 0.8ms |     2 | 0.4ms | 0.8ms | `JavascriptModulesPlugin` |
| 0.6% | 0.4ms |     4 | 0.1ms | 0.3ms | `HtmlModulesPlugin`       |
| 0.6% | 0.3ms |     1 | 0.3ms | 0.3ms | `DefinePlugin`            |
| 0.5% | 0.3ms |     1 | 0.3ms | 0.3ms | `AMDPlugin`               |

##### `ESMImportDependencyParserPlugin`

|     % |  Time | Count |   Mean |    Max | Child                             |
| ----: | ----: | ----: | -----: | -----: | --------------------------------- |
| 17.4% | 9.1ms |   422 | 21.5µs |  4.5ms | `ESMImportDependencyParserPlugin` |
| 15.9% | 8.3ms |   304 | 27.3µs |  4.3ms | `ConstPlugin`                     |
|  6.0% | 3.1ms | 1,464 |  2.1µs |  0.1ms | `JavascriptParser`                |
|  2.3% | 1.2ms |   600 |  2.0µs |  0.6ms | `ESMExportDependencyParserPlugin` |
|  2.2% | 1.1ms |   989 |  1.1µs | 18.0µs | `InnerGraphPlugin`                |

##### `SideEffectsFlagPlugin`

|     % |   Time | Count |  Mean |    Max | Child                             |
| ----: | -----: | ----: | ----: | -----: | --------------------------------- |
|  2.0% |  0.8ms |    11 | 0.1ms |  0.3ms | `JavascriptParser`                |
|  0.4% |  0.2ms |    22 | 6.8µs | 46.0µs | `InnerGraphPlugin`                |
|  0.1% | 49.0µs |    25 | 2.0µs |  7.0µs | `ImportMetaPlugin`                |
|  0.1% | 45.0µs |    23 | 2.0µs |  6.0µs | `SideEffectsFlagPlugin`           |
| <0.1% | 15.0µs |    17 | 0.9µs |  1.0µs | `ESMImportDependencyParserPlugin` |

##### `SourceMapDevToolPlugin`

|     % |   Time | Count |   Mean |    Max | Child                    |
| ----: | -----: | ----: | -----: | -----: | ------------------------ |
| 97.8% | 27.8ms |     3 |  9.3ms | 27.4ms | `SourceMapDevToolPlugin` |
|  1.3% |  0.4ms |     7 |  0.1ms |  0.2ms | `TemplatedPathPlugin`    |
|  0.1% | 36.0µs |     1 | 36.0µs | 36.0µs | `CssMinimizerPlugin`     |
|  0.1% | 15.0µs |     1 | 15.0µs | 15.0µs | `TerserPlugin`           |

##### `ESMExportDependencyParserPlugin`

|    % |   Time | Count |  Mean |   Max | Child              |
| ---: | -----: | ----: | ----: | ----: | ------------------ |
| 0.1% | 10.0µs |     9 | 1.1µs | 2.0µs | `JavascriptParser` |

##### `CopyPlugin`

|     % |   Time | Count |   Mean |    Max | Child                    |
| ----: | -----: | ----: | -----: | -----: | ------------------------ |
| 99.1% | 17.8ms |     1 | 17.8ms | 17.8ms | `CopyPlugin`             |
|  0.2% | 37.0µs |     1 | 37.0µs | 37.0µs | `SourceMapDevToolPlugin` |
|  0.1% | 18.0µs |     1 | 18.0µs | 18.0µs | `CssMinimizerPlugin`     |
| <0.1% |  3.0µs |     1 |  3.0µs |  3.0µs | `TerserPlugin`           |

##### `JavascriptModulesPlugin`

|    % |   Time | Count |   Mean |    Max | Child                                |
| ---: | -----: | ----: | -----: | -----: | ------------------------------------ |
| 7.5% |  1.1ms |     4 |  0.3ms |  0.9ms | `RuntimePlugin`                      |
| 5.3% |  0.8ms |    22 | 34.7µs |  0.3ms | `JavascriptModulesPlugin`            |
| 1.2% |  0.2ms |     2 |  0.1ms |  0.1ms | `AssignLibraryPlugin`                |
| 0.4% |  0.1ms |     2 | 32.0µs |  0.1ms | `ArrayPushCallbackChunkFormatPlugin` |
| 0.2% | 35.0µs |     2 | 17.5µs | 27.0µs | `CommonJsChunkFormatPlugin`          |

##### `CommonJsExportsParserPlugin`

|     % |  Time | Count |  Mean |    Max | Child                             |
| ----: | ----: | ----: | ----: | -----: | --------------------------------- |
| 14.8% | 1.4ms |   157 | 9.2µs |  0.1ms | `ConstPlugin`                     |
|  6.0% | 0.6ms |   384 | 1.5µs | 35.0µs | `JavascriptParser`                |
|  4.0% | 0.4ms |   482 | 0.8µs | 11.0µs | `InnerGraphPlugin`                |
|  2.0% | 0.2ms |   294 | 0.7µs |  2.0µs | `SideEffectsFlagPlugin`           |
|  1.9% | 0.2ms |   250 | 0.7µs |  9.0µs | `ESMExportDependencyParserPlugin` |

##### `DefinePlugin`

|    % |  Time | Count |  Mean |    Max | Child              |
| ---: | ----: | ----: | ----: | -----: | ------------------ |
| 1.3% | 0.1ms |    12 | 7.3µs | 22.0µs | `JavascriptParser` |

##### `CleanPlugin`

|    % |   Time | Count |   Mean |    Max | Child                 |
| ---: | -----: | ----: | -----: | -----: | --------------------- |
| 0.4% | 23.0µs |     1 | 23.0µs | 23.0µs | `TemplatedPathPlugin` |

##### `ImportParserPlugin`

|    % |   Time | Count |  Mean |   Max | Child              |
| ---: | -----: | ----: | ----: | ----: | ------------------ |
| 0.6% | 30.0µs |    11 | 2.7µs | 8.0µs | `JavascriptParser` |
| 0.1% |  5.0µs |     4 | 1.3µs | 2.0µs | `ImportMetaPlugin` |

##### `CommonJsImportsParserPlugin`

|    % |  Time | Count |  Mean |   Max | Child              |
| ---: | ----: | ----: | ----: | ----: | ------------------ |
| 0.3% | 9.0µs |     4 | 2.3µs | 4.0µs | `JavascriptParser` |

##### `URLParserPlugin`

|    % |  Time | Count |  Mean |   Max | Child              |
| ---: | ----: | ----: | ----: | ----: | ------------------ |
| 0.4% | 9.0µs |     2 | 4.5µs | 7.0µs | `JavascriptParser` |

##### `AMDDefineDependencyParserPlugin`

|    % |  Time | Count |  Mean |   Max | Child                   |
| ---: | ----: | ----: | ----: | ----: | ----------------------- |
| 0.8% | 4.0µs |     1 | 4.0µs | 4.0µs | `JavascriptParser`      |
| 0.4% | 2.0µs |     2 | 1.0µs | 2.0µs | `SideEffectsFlagPlugin` |
| 0.0% |   0ms |     1 |   0ms |   0ms | `ConstPlugin`           |

##### `AMDRequireDependenciesBlockParserPlugin`

|     % |   Time | Count |  Mean |   Max | Child              |
| ----: | -----: | ----: | ----: | ----: | ------------------ |
| 23.1% | 12.0µs |     4 | 3.0µs | 5.0µs | `JavascriptParser` |

#### Longest instances

Instances of each span with the most time.

##### `TerserPlugin`

|     % |  Time |   Start | Thread      |
| ----: | ----: | ------: | ----------- |
| 99.9% | 2.63s |   2.75s | `(unnamed)` |
| 99.9% | 2.63s |   2.75s | `(unnamed)` |
|  0.1% | 3.6ms |  42.0ms | `(unnamed)` |
| <0.1% | 0.2ms | 230.4ms | `(unnamed)` |
| <0.1% | 0.2ms | 230.4ms | `(unnamed)` |

##### `EntryPlugin`

|      % |   Time |  Start | Thread      |
| -----: | -----: | -----: | ----------- |
| 100.0% |  1.88s | 46.3ms | `(unnamed)` |
|  <0.1% | 19.0µs | 33.5ms | `(unnamed)` |
|  <0.1% |  3.0µs | 55.2ms | `(unnamed)` |

##### `NormalModuleFactory`

|     % |    Time |   Start | Thread      |
| ----: | ------: | ------: | ----------- |
| 75.1% | 647.7ms | 691.4ms | `(unnamed)` |
| 75.1% | 647.6ms | 691.4ms | `(unnamed)` |
| 20.3% | 174.9ms |  65.1ms | `(unnamed)` |
| 20.3% | 174.5ms |  65.2ms | `(unnamed)` |
| 11.4% |  98.3ms | 692.1ms | `(unnamed)` |

##### `CssMinimizerPlugin`

|     % |    Time |   Start | Thread      |
| ----: | ------: | ------: | ----------- |
| 99.9% | 545.1ms |   2.20s | `(unnamed)` |
| 99.9% | 545.0ms |   2.20s | `(unnamed)` |
| <0.1% |   0.3ms | 230.1ms | `(unnamed)` |
| <0.1% |   0.2ms | 230.1ms | `(unnamed)` |
| <0.1% |   0.1ms |   5.38s | `(unnamed)` |

##### `JavascriptParser`

|    % |   Time | Start | Thread      |
| ---: | -----: | ----: | ----------- |
| 5.6% | 10.6ms | 1.71s | `(unnamed)` |
| 3.6% |  6.8ms | 1.11s | `(unnamed)` |
| 2.3% |  4.3ms | 1.89s | `(unnamed)` |
| 2.3% |  4.3ms | 1.89s | `(unnamed)` |
| 2.2% |  4.1ms | 1.22s | `(unnamed)` |

##### `ConstPlugin`

|    % |  Time | Start | Thread      |
| ---: | ----: | ----: | ----------- |
| 5.3% | 6.9ms | 1.11s | `(unnamed)` |
| 3.3% | 4.3ms | 1.89s | `(unnamed)` |
| 3.1% | 4.1ms | 1.22s | `(unnamed)` |
| 2.3% | 3.0ms | 1.25s | `(unnamed)` |
| 1.9% | 2.5ms | 1.09s | `(unnamed)` |

##### `InnerGraphPlugin`

|    % |  Time | Start | Thread      |
| ---: | ----: | ----: | ----------- |
| 7.1% | 7.3ms | 1.31s | `(unnamed)` |
| 5.7% | 5.8ms | 1.18s | `(unnamed)` |
| 5.2% | 5.3ms | 1.82s | `(unnamed)` |
| 5.1% | 5.2ms | 1.89s | `(unnamed)` |
| 4.6% | 4.7ms | 1.94s | `(unnamed)` |

##### `HtmlWebpackPlugin`

|     % |   Time |   Start | Thread      |
| ----: | -----: | ------: | ----------- |
| 99.7% | 97.8ms |   5.41s | `(unnamed)` |
| 99.6% | 97.7ms |   5.41s | `(unnamed)` |
|  0.2% |  0.2ms | 229.9ms | `(unnamed)` |
|  0.2% |  0.2ms | 229.9ms | `(unnamed)` |
|  0.2% |  0.1ms |  28.2ms | `(unnamed)` |

##### `HtmlModulesPlugin`

|     % |   Time |   Start | Thread      |
| ----: | -----: | ------: | ----------- |
| 72.7% | 44.7ms | 113.0ms | `(unnamed)` |
|  9.8% |  6.0ms | 161.6ms | `(unnamed)` |
|  7.9% |  4.9ms | 108.1ms | `(unnamed)` |
|  3.2% |  2.0ms | 159.4ms | `(unnamed)` |
|  2.2% |  1.4ms | 157.9ms | `(unnamed)` |

##### `ESMImportDependencyParserPlugin`

|     % |  Time | Start | Thread      |
| ----: | ----: | ----: | ----------- |
| 11.7% | 6.1ms | 1.21s | `(unnamed)` |
|  9.9% | 5.2ms | 1.89s | `(unnamed)` |
|  8.6% | 4.5ms | 1.89s | `(unnamed)` |
|  5.3% | 2.8ms | 1.82s | `(unnamed)` |
|  5.0% | 2.6ms | 1.81s | `(unnamed)` |

##### `SideEffectsFlagPlugin`

|     % |  Time |  Start | Thread      |
| ----: | ----: | -----: | ----------- |
| 18.2% | 7.1ms |  1.77s | `(unnamed)` |
|  4.6% | 1.8ms | 93.9ms | `(unnamed)` |
|  3.6% | 1.4ms |  1.95s | `(unnamed)` |
|  1.9% | 0.7ms |  1.20s | `(unnamed)` |
|  1.5% | 0.6ms |  1.68s | `(unnamed)` |

##### `SourceMapDevToolPlugin`

|     % |   Time |   Start | Thread      |
| ----: | -----: | ------: | ----------- |
| 96.2% | 27.4ms |   5.38s | `(unnamed)` |
| 96.2% | 27.4ms |   5.38s | `(unnamed)` |
|  1.7% |  0.5ms | 230.7ms | `(unnamed)` |
|  1.7% |  0.5ms | 230.7ms | `(unnamed)` |
|  1.1% |  0.3ms |  31.8ms | `(unnamed)` |

##### `ESMExportDependencyParserPlugin`

|    % |  Time | Start | Thread      |
| ---: | ----: | ----: | ----------- |
| 4.1% | 0.8ms | 1.16s | `(unnamed)` |
| 3.2% | 0.6ms | 1.88s | `(unnamed)` |
| 3.1% | 0.6ms | 1.69s | `(unnamed)` |
| 3.0% | 0.6ms | 1.90s | `(unnamed)` |
| 2.8% | 0.6ms | 1.09s | `(unnamed)` |

##### `CopyPlugin`

|     % |   Time |  Start | Thread      |
| ----: | -----: | -----: | ----------- |
| 99.2% | 17.8ms |  2.19s | `(unnamed)` |
| 99.1% | 17.8ms |  2.19s | `(unnamed)` |
|  0.8% |  0.2ms | 28.8ms | `(unnamed)` |

##### `FlagDependencyExportsPlugin`

|     % |   Time |   Start | Thread      |
| ----: | -----: | ------: | ----------- |
| 90.2% | 13.4ms |   1.93s | `(unnamed)` |
|  8.3% |  1.2ms | 205.3ms | `(unnamed)` |
|  1.4% |  0.2ms |  37.7ms | `(unnamed)` |
|  0.1% | 14.0µs |  56.4ms | `(unnamed)` |

##### `JavascriptModulesPlugin`

|     % |  Time |   Start | Thread      |
| ----: | ----: | ------: | ----------- |
| 11.9% | 1.7ms |  72.8ms | `(unnamed)` |
|  9.6% | 1.4ms |   2.18s | `(unnamed)` |
|  8.9% | 1.3ms | 223.0ms | `(unnamed)` |
|  8.1% | 1.2ms | 651.4ms | `(unnamed)` |
|  7.1% | 1.0ms |   1.55s | `(unnamed)` |

##### `APIPlugin`

|     % |  Time |   Start | Thread      |
| ----: | ----: | ------: | ----------- |
| 44.2% | 5.6ms | 993.1ms | `(unnamed)` |
| 11.5% | 1.5ms | 986.2ms | `(unnamed)` |
|  4.3% | 0.5ms |  76.1ms | `(unnamed)` |
|  2.3% | 0.3ms | 653.9ms | `(unnamed)` |
|  2.2% | 0.3ms |  35.4ms | `(unnamed)` |

##### `CommonJsExportsParserPlugin`

|    % |  Time |   Start | Thread      |
| ---: | ----: | ------: | ----------- |
| 6.6% | 0.6ms | 197.0ms | `(unnamed)` |
| 5.3% | 0.5ms |   1.39s | `(unnamed)` |
| 5.2% | 0.5ms |   1.39s | `(unnamed)` |
| 5.0% | 0.5ms |   1.33s | `(unnamed)` |
| 4.9% | 0.5ms |   1.92s | `(unnamed)` |

##### `ImportMetaPlugin`

|     % |  Time |   Start | Thread      |
| ----: | ----: | ------: | ----------- |
| 10.1% | 1.0ms |  77.4ms | `(unnamed)` |
|  4.6% | 0.4ms |   1.73s | `(unnamed)` |
|  3.9% | 0.4ms | 239.0ms | `(unnamed)` |
|  3.2% | 0.3ms |   1.22s | `(unnamed)` |
|  3.1% | 0.3ms |  36.4ms | `(unnamed)` |

##### `CompatibilityPlugin`

|    % |  Time |   Start | Thread      |
| ---: | ----: | ------: | ----------- |
| 8.7% | 0.7ms | 985.4ms | `(unnamed)` |
| 3.5% | 0.3ms |   1.68s | `(unnamed)` |
| 2.8% | 0.2ms |  74.7ms | `(unnamed)` |
| 2.0% | 0.2ms | 657.9ms | `(unnamed)` |
| 2.0% | 0.2ms | 603.0ms | `(unnamed)` |

##### `ModuleConcatenationPlugin`

|     % |  Time |   Start | Thread      |
| ----: | ----: | ------: | ----------- |
| 84.7% | 6.2ms |   1.96s | `(unnamed)` |
| 12.7% | 0.9ms | 212.5ms | `(unnamed)` |
|  2.5% | 0.2ms |  38.4ms | `(unnamed)` |
|  0.1% | 6.0µs |  56.5ms | `(unnamed)` |

##### `DefinePlugin`

|     % |  Time |   Start | Thread      |
| ----: | ----: | ------: | ----------- |
| 41.1% | 2.8ms |  39.2ms | `(unnamed)` |
| 14.4% | 1.0ms | 660.6ms | `(unnamed)` |
| 10.8% | 0.7ms |  79.2ms | `(unnamed)` |
|  5.5% | 0.4ms | 655.2ms | `(unnamed)` |
|  5.2% | 0.3ms | 167.1ms | `(unnamed)` |

##### `CleanPlugin`

|     % |  Time | Start | Thread      |
| ----: | ----: | ----: | ----------- |
| 96.4% | 6.2ms | 5.51s | `(unnamed)` |
|  3.6% | 0.2ms | 5.56s | `(unnamed)` |

##### `ImportParserPlugin`

|     % |  Time |   Start | Thread      |
| ----: | ----: | ------: | ----------- |
| 12.1% | 0.6ms | 978.3ms | `(unnamed)` |
|  9.4% | 0.5ms |   1.86s | `(unnamed)` |
|  5.9% | 0.3ms |   1.87s | `(unnamed)` |
|  4.0% | 0.2ms |   1.87s | `(unnamed)` |
|  3.6% | 0.2ms |   1.70s | `(unnamed)` |

##### `FlagDependencyUsagePlugin`

|     % |  Time |   Start | Thread      |
| ----: | ----: | ------: | ----------- |
| 78.1% | 3.8ms |   1.95s | `(unnamed)` |
| 19.0% | 0.9ms | 208.5ms | `(unnamed)` |
|  2.8% | 0.1ms |  37.9ms | `(unnamed)` |
|  0.1% | 6.0µs |  56.4ms | `(unnamed)` |

##### `CommonJsImportsParserPlugin`

|     % |  Time |   Start | Thread      |
| ----: | ----: | ------: | ----------- |
| 16.4% | 0.5ms |   1.52s | `(unnamed)` |
| 11.0% | 0.4ms |   1.00s | `(unnamed)` |
|  3.4% | 0.1ms |   1.00s | `(unnamed)` |
|  1.8% | 0.1ms | 190.8ms | `(unnamed)` |
|  1.7% | 0.1ms | 764.4ms | `(unnamed)` |

##### `URLParserPlugin`

|     % |  Time |   Start | Thread      |
| ----: | ----: | ------: | ----------- |
| 32.8% | 0.8ms |   1.85s | `(unnamed)` |
| 19.6% | 0.5ms |   1.43s | `(unnamed)` |
|  8.6% | 0.2ms | 972.1ms | `(unnamed)` |
|  6.9% | 0.2ms |   1.43s | `(unnamed)` |
|  6.9% | 0.2ms |   1.86s | `(unnamed)` |

##### `ESMDetectionParserPlugin`

|     % |   Time |   Start | Thread      |
| ----: | -----: | ------: | ----------- |
| 32.6% |  0.5ms | 953.8ms | `(unnamed)` |
| 15.0% |  0.2ms |  93.1ms | `(unnamed)` |
|  6.1% |  0.1ms |   1.68s | `(unnamed)` |
|  3.8% |  0.1ms | 645.5ms | `(unnamed)` |
|  3.2% | 48.0µs | 603.2ms | `(unnamed)` |

##### `ESMTopLevelThisParserPlugin`

|     % |   Time | Start | Thread      |
| ----: | -----: | ----: | ----------- |
| 70.0% |  0.5ms | 1.32s | `(unnamed)` |
|  5.3% | 37.0µs | 1.03s | `(unnamed)` |
|  2.3% | 16.0µs | 1.80s | `(unnamed)` |
|  0.9% |  6.0µs | 1.32s | `(unnamed)` |
|  0.6% |  4.0µs | 1.09s | `(unnamed)` |

##### `AMDDefineDependencyParserPlugin`

|      % |  Time | Start | Thread      |
| -----: | ----: | ----: | ----------- |
| 100.0% | 0.5ms | 1.56s | `(unnamed)` |

##### `AMDRequireDependenciesBlockParserPlugin`

|     % |   Time | Start | Thread      |
| ----: | -----: | ----: | ----------- |
| 65.4% | 34.0µs | 1.00s | `(unnamed)` |
| 13.5% |  7.0µs | 1.57s | `(unnamed)` |
| 11.5% |  6.0µs | 1.00s | `(unnamed)` |
|  9.6% |  5.0µs | 1.00s | `(unnamed)` |

### Count

Thread spans with the most occurrences recorded.

|     % |  Count | Span                              |
| ----: | -----: | --------------------------------- |
| 37.4% | 60,953 | `JavascriptParser`                |
| 17.1% | 27,837 | `InnerGraphPlugin`                |
| 12.3% | 20,061 | `SideEffectsFlagPlugin`           |
|  9.9% | 16,079 | `ESMExportDependencyParserPlugin` |
|  4.7% |  7,739 | `ESMImportDependencyParserPlugin` |
|  4.4% |  7,150 | `ConstPlugin`                     |
|  3.9% |  6,431 | `ImportMetaPlugin`                |
|  2.3% |  3,803 | `CompatibilityPlugin`             |
|  2.3% |  3,770 | `APIPlugin`                       |
|  1.8% |  2,941 | `ImportParserPlugin`              |
|  1.7% |  2,846 | `ConstExportsPlugin`              |
|  0.9% |  1,425 | `CommonJsImportsParserPlugin`     |
|  0.2% |    398 | `CommonJsExportsParserPlugin`     |
|  0.2% |    299 | `DefinePlugin`                    |
|  0.1% |    171 | `ESMTopLevelThisParserPlugin`     |
|  0.1% |    141 | `JavascriptModulesPlugin`         |
|  0.1% |    127 | `HtmlModulesPlugin`               |
| <0.1% |     76 | `JavascriptMetaInfoPlugin`        |
| <0.1% |     73 | `RuntimePlugin`                   |
| <0.1% |     72 | `URLParserPlugin`                 |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % |  Count | Span                                  |
| ----: | -----: | ------------------------------------- |
| 17.1% | 27,837 | `InnerGraphPlugin`                    |
| 12.3% | 20,061 | `SideEffectsFlagPlugin`               |
|  4.4% |  7,150 | `ConstPlugin`                         |
|  3.9% |  6,431 | `ImportMetaPlugin`                    |
|  2.3% |  3,803 | `CompatibilityPlugin`                 |
|  2.3% |  3,770 | `APIPlugin`                           |
|  1.7% |  2,846 | `ConstExportsPlugin`                  |
|  0.2% |    299 | `DefinePlugin`                        |
|  0.1% |    141 | `JavascriptModulesPlugin`             |
|  0.1% |    127 | `HtmlModulesPlugin`                   |
| <0.1% |     76 | `JavascriptMetaInfoPlugin`            |
| <0.1% |     73 | `RuntimePlugin`                       |
| <0.1% |     66 | `AsyncWebAssemblyModulesPlugin`       |
| <0.1% |     62 | `ExternalModuleFactoryPlugin`         |
| <0.1% |     61 | `AssetModulesPlugin`                  |
| <0.1% |     61 | `SourceMapDevToolModuleOptionsPlugin` |
| <0.1% |     41 | `UseStrictPlugin`                     |
| <0.1% |     41 | `mini-css-extract-plugin`             |
| <0.1% |     40 | `LoaderPlugin`                        |
| <0.1% |     34 | `NormalModuleFactory`                 |

##### Parsing

|     % |  Count | Span                                      |
| ----: | -----: | ----------------------------------------- |
| 37.4% | 60,953 | `JavascriptParser`                        |
|  9.9% | 16,079 | `ESMExportDependencyParserPlugin`         |
|  4.7% |  7,739 | `ESMImportDependencyParserPlugin`         |
|  1.8% |  2,941 | `ImportParserPlugin`                      |
|  0.9% |  1,425 | `CommonJsImportsParserPlugin`             |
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

|   Time | Count |    Mean |     Max | Span                  |
| -----: | ----: | ------: | ------: | --------------------- |
| 11.01s |    90 | 122.4ms | 770.2ms | `NormalModuleFactory` |

#### Longest instances

Instances of each span with the most time.

##### `NormalModuleFactory`

|    % |    Time |   Start |
| ---: | ------: | ------: |
| 7.0% | 770.2ms | 676.6ms |
| 7.0% | 770.1ms | 676.6ms |
| 5.9% | 647.1ms | 692.1ms |
| 5.9% | 647.0ms | 692.1ms |
| 5.5% | 605.6ms | 794.9ms |

### Count

Async spans with the most occurrences recorded.

|      % | Count | Span                  |
| -----: | ----: | --------------------- |
| 100.0% |    90 | `NormalModuleFactory` |

# CPU profile

Spent 5.66s over 6,907 samples (819.2µs per sample).

| Category           |     % |    Time | Samples |
| ------------------ | ----: | ------: | ------: |
| Idle               | 44.7% |   2.53s |   3,087 |
| Third-party        | 32.6% |   1.84s |   2,252 |
| Standard library   | 13.2% | 744.7ms |     909 |
| Native             |  5.4% | 304.8ms |     372 |
| Garbage collector  |  3.2% | 183.5ms |     224 |
| Unknown            |  0.7% |  37.7ms |      46 |
| Regular expression |  0.2% |  10.7ms |      13 |
| Ours               |  0.1% |   3.3ms |       4 |

Paths starting with `./` or `../` are relative to `/src/todomvc/examples/react/public/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 2.53s (44.7%) (idle)
├── … 1.05s (18.5%) iterateNormalLoaders at ../node_modules/webpack/lib/loaders/LoaderRunner.js:551:30
│   ├── … 777.5ms (13.7%, self 0.7% globally) (anonymous)
│   │   ├── … 313.8ms (5.5%, self 1.0%, self 2.0% globally) (anonymous) at ../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47
│   │   │   ├── 103.2ms (1.8%) begin at ../node_modules/chrome-trace-event/dist/trace-event.js:114:10
│   │   │   │   └── 90.1ms (1.6%) (anonymous) at 127:16
│   │   │   │       ├── 59.8ms (1.1%, self 1.0%, self 2.6% globally) _pushString at 92:16
│   │   │   │       └── 19.7ms (0.3%) evCommon at 11:18
│   │   │   └── 156.5ms (2.8%) 28 more callees, led by (1.5%) end at ../node_modules/chrome-trace-event/dist/trace-event.js:117:8
│   │   ├── … 257.2ms (4.5%) (anonymous) at ../node_modules/webpack/lib/module/NormalModule.js:1992:38
│   │   │   └── 257.2ms (4.5%) 3 more callees, led by (4.4%) parse at ../node_modules/webpack/lib/javascript/JavascriptParser.js:8692:7
│   │   └── 190.1ms (3.4%) 14 more callees, led by (3.1%) (anonymous) at ../node_modules/webpack/lib/javascript/JavascriptParser.js:1527:4
│   └── 270.3ms (4.8%) runSyncOrAsync at 430:24
│       └── 270.3ms (4.8%) LOADER_EXECUTION at 479:44
│           └── 269.5ms (4.8%) 3 more callees, led by (4.3%) webpackLoader at ../node_modules/babel-loader/lib/index.js:91:34
├── 911.0ms (16.1%) processTicksAndRejections at node:internal/process/task_queues:72:35
│   ├── 323.6ms (5.7%) runMicrotasks
│   │   └── 322.8ms (5.7%) 16 more callees, led by (1.4%) (anonymous) at ../node_modules/html-webpack-plugin/index.js:1454:13
│   ├── … 233.5ms (4.1%) Readable.read at node:internal/streams/readable:647:35
│   │   ├── … 145.0ms (2.6%) _write at node:internal/streams/writable:453:16
│   │   │   └── … 94.2ms (1.7%, self 1.4%) utf8Write at node:internal/buffer:1061:39
│   │   └── 62.3ms (1.1%) fromList at 1582:18
│   └── 331.0ms (5.8%) 15 more callees, led by (3.6%) args.<computed> at ../node_modules/webpack/lib/debug/ProfilingPlugin.js:709:18
├── … 299.0ms (5.3%) _startProcessing2 at ../node_modules/webpack/lib/util/AsyncQueue.js:422:19
│   ├── … 205.6ms (3.6%) (anonymous) at node:internal/modules/cjs/loader:1152:24
│   │   ├── 154.8ms (2.7%) (anonymous) at 1414:33
│   │   │   └── 150.7ms (2.7%) (anonymous) at 1785:37
│   │   │       ├── 132.7ms (2.3%) (anonymous) at 1638:37
│   │   │       │   ├── 82.7ms (1.5%, self 1.1%, self 3.9% globally) wrapSafe at 1578:18
│   │   │       │   │   └── 22.9ms (0.4%, self 1.0% globally) compileFunctionForCJSLoader
│   │   │       │   └── 48.3ms (0.9%) 25 more callees, led by (0.2%) (anonymous) at ../node_modules/@babel/types/lib/index.js:1:1
│   │   │       └── … 13.1ms (0.2%, self 0.7% globally) readFileUtf8
│   │   └── … 41.8ms (0.7%) (anonymous) at node:internal/modules/cjs/loader:1282:35
│   │       ├── … 13.1ms (0.2%, self 0.9% globally) getNearestParentPackageJSON
│   │       └── … 12.3ms (0.2%) internalModuleStat
│   └── … 53.3ms (0.9%) CALL_ASYNC_DELEGATE at ../node_modules/tapable/lib/Hook.js:156:29
│       ├── … 47.5ms (0.8%) (anonymous) …
│       └── … 5.7ms (0.1%) create at ../node_modules/tapable/lib/HookCodeFactory.js:141:8
├── 183.5ms (3.2%) (garbage collector)
└── 665.2ms (11.8%) 31 more root frames, led by (2.8%) async.call.result.err.err at ../node_modules/gensync/index.js:219:9
```

## Hottest functions

### Self time

Functions with the most time spent within the function body, excluding callees.

|     % |    Time | Samples | Function                      | Location                                                          |
| ----: | ------: | ------: | ----------------------------- | ----------------------------------------------------------------- |
| 44.7% |   2.53s |   3,087 | `(idle)`                      | `<unknown>`                                                       |
|  3.9% | 221.2ms |     270 | `wrapSafe`                    | `node:internal/modules/cjs/loader:1578:18`                        |
|  3.2% | 183.5ms |     224 | `(garbage collector)`         | `<unknown>`                                                       |
|  2.6% | 145.8ms |     178 | `_pushString`                 | `../node_modules/chrome-trace-event/dist/trace-event.js:92:16`    |
|  2.0% | 112.2ms |     137 | `(anonymous)`                 | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47`     |
|  1.5% |  85.2ms |     104 | `utf8Write`                   | `node:internal/buffer:1061:39`                                    |
|  1.1% |  63.1ms |      77 | `fromList`                    | `node:internal/streams/readable:1582:18`                          |
|  1.0% |  55.7ms |      68 | `compileFunctionForCJSLoader` | `<unknown>`                                                       |
|  0.9% |  52.4ms |      64 | `getNearestParentPackageJSON` | `<unknown>`                                                       |
|  0.7% |  41.8ms |      51 | `readFileUtf8`                | `<unknown>`                                                       |
|  0.7% |  37.7ms |      46 | `(anonymous)`                 | `<unknown>`                                                       |
|  0.7% |  36.9ms |      45 | `(anonymous)`                 | `../node_modules/chrome-trace-event/dist/trace-event.js:127:16`   |
|  0.6% |  36.0ms |      44 | `internalModuleStat`          | `<unknown>`                                                       |
|  0.5% |  27.0ms |      33 | `evCommon`                    | `../node_modules/chrome-trace-event/dist/trace-event.js:11:18`    |
|  0.5% |  26.2ms |      32 | `nextToken`                   | `../node_modules/webpack/lib/javascript/syntax-parser.js:8638:11` |
|  0.4% |  25.4ms |      31 | `create`                      | `../node_modules/tapable/lib/HookCodeFactory.js:141:8`            |
|  0.4% |  24.6ms |      30 | `writeBuffers`                | `<unknown>`                                                       |
|  0.3% |  18.0ms |      22 | `FastBuffer`                  | `node:internal/buffer:960:14`                                     |
|  0.3% |  18.0ms |      22 | `get`                         | `node:internal/bootstrap/node:436:8`                              |
|  0.3% |  17.2ms |      21 | `(program)`                   | `<unknown>`                                                       |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Idle

|     % |  Time | Samples | Function | Location    |
| ----: | ----: | ------: | -------- | ----------- |
| 44.7% | 2.53s |   3,087 | `(idle)` | `<unknown>` |

##### Third-party

|    % |    Time | Samples | Function              | Location                                                                   |
| ---: | ------: | ------: | --------------------- | -------------------------------------------------------------------------- |
| 2.6% | 145.8ms |     178 | `_pushString`         | `../node_modules/chrome-trace-event/dist/trace-event.js:92:16`             |
| 2.0% | 112.2ms |     137 | `(anonymous)`         | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47`              |
| 0.7% |  36.9ms |      45 | `(anonymous)`         | `../node_modules/chrome-trace-event/dist/trace-event.js:127:16`            |
| 0.5% |  27.0ms |      33 | `evCommon`            | `../node_modules/chrome-trace-event/dist/trace-event.js:11:18`             |
| 0.5% |  26.2ms |      32 | `nextToken`           | `../node_modules/webpack/lib/javascript/syntax-parser.js:8638:11`          |
| 0.4% |  25.4ms |      31 | `create`              | `../node_modules/tapable/lib/HookCodeFactory.js:141:8`                     |
| 0.3% |  17.2ms |      21 | `begin`               | `../node_modules/chrome-trace-event/dist/trace-event.js:114:10`            |
| 0.3% |  16.4ms |      20 | `_walkExpressionNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5313:21`       |
| 0.2% |  13.9ms |      17 | `parseExprSubscripts` | `../node_modules/webpack/lib/javascript/syntax-parser.js:12749:21`         |
| 0.2% |  13.1ms |      16 | `end`                 | `../node_modules/chrome-trace-event/dist/trace-event.js:117:8`             |
| 0.2% |  12.3ms |      15 | `parseExprAtom`       | `../node_modules/webpack/lib/javascript/syntax-parser.js:13827:15`         |
| 0.2% |  12.3ms |      15 | `process`             | `../node_modules/webpack/lib/config/WebpackOptionsApply.js:104:9`          |
| 0.2% |  11.5ms |      14 | `analyzeScope`        | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:1161:22`          |
| 0.2% |  11.5ms |      14 | `findIdentifiers`     | `../node_modules/webpack/lib/optimize/ConcatenatedModule.js:153:25`        |
| 0.2% |  10.7ms |      13 | `asBool`              | `../node_modules/webpack/lib/javascript/BasicEvaluatedExpression.js:600:8` |
| 0.2% |  10.7ms |      13 | `parseMaybeAssign`    | `../node_modules/webpack/lib/javascript/syntax-parser.js:13581:18`         |
| 0.2% |   9.0ms |      11 | `(anonymous)`         | `../node_modules/webpack/lib/devtool/SourceMapDevToolPlugin.js:753:9`      |
| 0.2% |   9.0ms |      11 | `parseSubscripts`     | `../node_modules/webpack/lib/javascript/syntax-parser.js:10745:17`         |
| 0.1% |   8.2ms |      10 | `codeGeneration`      | `../node_modules/webpack/lib/optimize/ConcatenatedModule.js:1922:16`       |
| 0.1% |   8.2ms |      10 | `fn`                  | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1681:10`       |

##### Standard library

|    % |    Time | Samples | Function                       | Location                                       |
| ---: | ------: | ------: | ------------------------------ | ---------------------------------------------- |
| 3.9% | 221.2ms |     270 | `wrapSafe`                     | `node:internal/modules/cjs/loader:1578:18`     |
| 1.5% |  85.2ms |     104 | `utf8Write`                    | `node:internal/buffer:1061:39`                 |
| 1.1% |  63.1ms |      77 | `fromList`                     | `node:internal/streams/readable:1582:18`       |
| 0.3% |  18.0ms |      22 | `FastBuffer`                   | `node:internal/buffer:960:14`                  |
| 0.3% |  18.0ms |      22 | `get`                          | `node:internal/bootstrap/node:436:8`           |
| 0.3% |  15.6ms |      19 | `flow`                         | `node:internal/streams/readable:1280:14`       |
| 0.3% |  14.7ms |      18 | `Readable.read`                | `node:internal/streams/readable:647:35`        |
| 0.2% |  13.1ms |      16 | `(anonymous)`                  | `node:internal/modules/cjs/loader:1152:24`     |
| 0.2% |  13.1ms |      16 | `readableAddChunkPushByteMode` | `node:internal/streams/readable:463:38`        |
| 0.2% |  11.5ms |      14 | `_write`                       | `node:internal/streams/writable:453:16`        |
| 0.2% |  10.7ms |      13 | `(anonymous)`                  | `node:internal/modules/cjs/loader:665:28`      |
| 0.2% |  10.7ms |      13 | `readFileSync`                 | `node:fs:434:22`                               |
| 0.2% |   9.0ms |      11 | `compileForInternalLoader`     | `node:internal/bootstrap/realm:384:27`         |
| 0.2% |   9.0ms |      11 | `nextTick`                     | `node:internal/process/task_queues:113:18`     |
| 0.1% |   8.2ms |      10 | `fromStringFast`               | `node:buffer:447:24`                           |
| 0.1% |   8.2ms |      10 | `realpathSync`                 | `node:fs:2710:22`                              |
| 0.1% |   6.6ms |       8 | `Writable.write`               | `node:internal/streams/writable:504:36`        |
| 0.1% |   6.6ms |       8 | `addChunk`                     | `node:internal/streams/readable:550:18`        |
| 0.1% |   6.6ms |       8 | `createContext`                | `node:vm:225:23`                               |
| 0.1% |   5.7ms |       7 | `(anonymous)`                  | `node:internal/per_context/primordials:383:32` |

##### Native

|     % |   Time | Samples | Function                      | Location    |
| ----: | -----: | ------: | ----------------------------- | ----------- |
|  1.0% | 55.7ms |      68 | `compileFunctionForCJSLoader` | `<unknown>` |
|  0.9% | 52.4ms |      64 | `getNearestParentPackageJSON` | `<unknown>` |
|  0.7% | 41.8ms |      51 | `readFileUtf8`                | `<unknown>` |
|  0.6% | 36.0ms |      44 | `internalModuleStat`          | `<unknown>` |
|  0.4% | 24.6ms |      30 | `writeBuffers`                | `<unknown>` |
|  0.3% | 17.2ms |      21 | `(program)`                   | `<unknown>` |
|  0.2% |  9.8ms |      12 | `hrtime`                      | `<unknown>` |
|  0.2% |  9.8ms |      12 | `open`                        | `<unknown>` |
|  0.2% |  9.0ms |      11 | `lstat`                       | `<unknown>` |
|  0.1% |  8.2ms |      10 | `stat`                        | `<unknown>` |
|  0.1% |  6.6ms |       8 | `readlink`                    | `<unknown>` |
|  0.1% |  5.7ms |       7 | `FSReqCallback`               | `<unknown>` |
|  0.1% |  5.7ms |       7 | `writeBuffer`                 | `<unknown>` |
|  0.1% |  4.1ms |       5 | `fstat`                       | `<unknown>` |
|  0.1% |  4.1ms |       5 | `readPackageJSON`             | `<unknown>` |
|  0.1% |  3.3ms |       4 | `read`                        | `<unknown>` |
| <0.1% |  2.5ms |       3 | `existsSync`                  | `<unknown>` |
| <0.1% |  1.6ms |       2 | `_next1`                      | `<unknown>` |
| <0.1% |  1.6ms |       2 | `_resume`                     | `<unknown>` |
| <0.1% |  0.8ms |       1 | `_next0`                      | `<unknown>` |

##### Garbage collector

|    % |    Time | Samples | Function              | Location    |
| ---: | ------: | ------: | --------------------- | ----------- |
| 3.2% | 183.5ms |     224 | `(garbage collector)` | `<unknown>` |

#### Lines

Lines with the largest contribution to each function's self time.

##### `wrapSafe` (`node:internal/modules/cjs/loader:1578:18`)

|     % |    Time | Samples | Location                                |
| ----: | ------: | ------: | --------------------------------------- |
| 98.9% | 218.7ms |     267 | `node:internal/modules/cjs/loader:1620` |
|  1.1% |   2.5ms |       3 | `node:internal/modules/cjs/loader:1623` |

##### `_pushString` (`../node_modules/chrome-trace-event/dist/trace-event.js:92:16`)

|      % |    Time | Samples | Location                                                     |
| -----: | ------: | ------: | ------------------------------------------------------------ |
| 100.0% | 145.8ms |     178 | `../node_modules/chrome-trace-event/dist/trace-event.js:101` |

##### `(anonymous)` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47`)

|     % |   Time | Samples | Location                                                   |
| ----: | -----: | ------: | ---------------------------------------------------------- |
| 51.1% | 57.3ms |      70 | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:736` |
| 29.2% | 32.8ms |      40 | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:745` |
| 18.2% | 20.5ms |      25 | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:728` |
|  0.7% |  0.8ms |       1 | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:136` |
|  0.7% |  0.8ms |       1 | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:721` |

##### `utf8Write` (`node:internal/buffer:1061:39`)

|      % |   Time | Samples | Location                    |
| -----: | -----: | ------: | --------------------------- |
| 100.0% | 85.2ms |     104 | `node:internal/buffer:1068` |

##### `fromList` (`node:internal/streams/readable:1582:18`)

|     % |   Time | Samples | Location                              |
| ----: | -----: | ------: | ------------------------------------- |
| 97.4% | 61.4ms |      75 | `node:internal/streams/readable:1673` |
|  1.3% |  0.8ms |       1 | `node:internal/streams/readable:1582` |
|  1.3% |  0.8ms |       1 | `node:internal/streams/readable:1679` |

##### `compileFunctionForCJSLoader` (`<unknown>`)

|      % |   Time | Samples | Location |
| -----: | -----: | ------: | -------- |
| 100.0% | 55.7ms |      68 | 1620     |

##### `getNearestParentPackageJSON` (`<unknown>`)

|      % |   Time | Samples | Location |
| -----: | -----: | ------: | -------- |
| 100.0% | 52.4ms |      64 | 134      |

##### `readFileUtf8` (`<unknown>`)

|      % |   Time | Samples | Location |
| -----: | -----: | ------: | -------- |
| 100.0% | 41.8ms |      51 | 441      |

##### `(anonymous)` (`<unknown>`)

|     % |   Time | Samples | Location |
| ----: | -----: | ------: | -------- |
| 41.3% | 15.6ms |      19 | 1068     |
|  4.3% |  1.6ms |       2 | 8        |
|  4.3% |  1.6ms |       2 | 10       |
|  4.3% |  1.6ms |       2 | 112      |
|  4.3% |  1.6ms |       2 | 474      |

##### `(anonymous)` (`../node_modules/chrome-trace-event/dist/trace-event.js:127:16`)

|     % |   Time | Samples | Location                                                     |
| ----: | -----: | ------: | ------------------------------------------------------------ |
| 46.7% | 17.2ms |      21 | `../node_modules/chrome-trace-event/dist/trace-event.js:138` |
| 26.7% |  9.8ms |      12 | `../node_modules/chrome-trace-event/dist/trace-event.js:141` |
| 24.4% |  9.0ms |      11 | `../node_modules/chrome-trace-event/dist/trace-event.js:136` |
|  2.2% |  0.8ms |       1 | `../node_modules/chrome-trace-event/dist/trace-event.js:128` |

##### `internalModuleStat` (`<unknown>`)

|      % |   Time | Samples | Location |
| -----: | -----: | ------: | -------- |
| 100.0% | 36.0ms |      44 | 258      |

##### `evCommon` (`../node_modules/chrome-trace-event/dist/trace-event.js:11:18`)

|     % |   Time | Samples | Location                                                    |
| ----: | -----: | ------: | ----------------------------------------------------------- |
| 42.4% | 11.5ms |      14 | `../node_modules/chrome-trace-event/dist/trace-event.js:12` |
| 30.3% |  8.2ms |      10 | `../node_modules/chrome-trace-event/dist/trace-event.js:17` |
| 24.2% |  6.6ms |       8 | `../node_modules/chrome-trace-event/dist/trace-event.js:16` |
|  3.0% |  0.8ms |       1 | `../node_modules/chrome-trace-event/dist/trace-event.js:14` |

##### `nextToken` (`../node_modules/webpack/lib/javascript/syntax-parser.js:8638:11`)

|     % |  Time | Samples | Location                                                       |
| ----: | ----: | ------: | -------------------------------------------------------------- |
| 15.6% | 4.1ms |       5 | `../node_modules/webpack/lib/javascript/syntax-parser.js:4137` |
|  9.4% | 2.5ms |       3 | `../node_modules/webpack/lib/javascript/syntax-parser.js:8868` |
|  6.3% | 1.6ms |       2 | `../node_modules/webpack/lib/javascript/syntax-parser.js:8658` |
|  6.3% | 1.6ms |       2 | `../node_modules/webpack/lib/javascript/syntax-parser.js:8669` |
|  6.3% | 1.6ms |       2 | `../node_modules/webpack/lib/javascript/syntax-parser.js:8739` |

##### `create` (`../node_modules/tapable/lib/HookCodeFactory.js:141:8`)

|     % |   Time | Samples | Location                                             |
| ----: | -----: | ------: | ---------------------------------------------------- |
| 54.8% | 13.9ms |      17 | `../node_modules/tapable/lib/HookCodeFactory.js:159` |
| 38.7% |  9.8ms |      12 | `../node_modules/tapable/lib/HookCodeFactory.js:147` |
|  3.2% |  0.8ms |       1 | `../node_modules/tapable/lib/HookCodeFactory.js:149` |
|  3.2% |  0.8ms |       1 | `../node_modules/tapable/lib/HookCodeFactory.js:163` |

##### `writeBuffers` (`<unknown>`)

|      % |   Time | Samples | Location |
| -----: | -----: | ------: | -------- |
| 100.0% | 24.6ms |      30 | 961      |

##### `FastBuffer` (`node:internal/buffer:960:14`)

|     % |   Time | Samples | Location                   |
| ----: | -----: | ------: | -------------------------- |
| 86.4% | 15.6ms |      19 | `node:internal/buffer:961` |
| 13.6% |  2.5ms |       3 | `node:internal/buffer:960` |

##### `get` (`node:internal/bootstrap/node:436:8`)

|      % |   Time | Samples | Location                           |
| -----: | -----: | ------: | ---------------------------------- |
| 100.0% | 18.0ms |      22 | `node:internal/bootstrap/node:436` |

##### `begin` (`../node_modules/chrome-trace-event/dist/trace-event.js:114:10`)

|     % |  Time | Samples | Location                                                     |
| ----: | ----: | ------: | ------------------------------------------------------------ |
| 14.3% | 2.5ms |       3 | `../node_modules/chrome-trace-event/dist/trace-event.js:12`  |
| 14.3% | 2.5ms |       3 | `../node_modules/chrome-trace-event/dist/trace-event.js:136` |
|  9.5% | 1.6ms |       2 | `../node_modules/chrome-trace-event/dist/trace-event.js:114` |
|  9.5% | 1.6ms |       2 | `../node_modules/chrome-trace-event/dist/trace-event.js:137` |
|  9.5% | 1.6ms |       2 | `../node_modules/chrome-trace-event/dist/trace-event.js:138` |

##### `_walkExpressionNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:5313:21`)

|     % |  Time | Samples | Location                                                          |
| ----: | ----: | ------: | ----------------------------------------------------------------- |
| 25.0% | 4.1ms |       5 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5345` |
| 15.0% | 2.5ms |       3 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5336` |
| 10.0% | 1.6ms |       2 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5315` |
| 10.0% | 1.6ms |       2 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5329` |
| 10.0% | 1.6ms |       2 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5348` |

##### `flow` (`node:internal/streams/readable:1280:14`)

|      % |   Time | Samples | Location                              |
| -----: | -----: | ------: | ------------------------------------- |
| 100.0% | 15.6ms |      19 | `node:internal/streams/readable:1283` |

##### `Readable.read` (`node:internal/streams/readable:647:35`)

|     % |  Time | Samples | Location                             |
| ----: | ----: | ------: | ------------------------------------ |
| 27.8% | 4.1ms |       5 | `node:internal/streams/readable:753` |
| 11.1% | 1.6ms |       2 | `node:internal/streams/readable:465` |
| 11.1% | 1.6ms |       2 | `node:internal/streams/readable:660` |
| 11.1% | 1.6ms |       2 | `node:internal/streams/readable:782` |
|  5.6% | 0.8ms |       1 | `node:internal/streams/readable:638` |

##### `parseExprSubscripts` (`../node_modules/webpack/lib/javascript/syntax-parser.js:12749:21`)

|     % |  Time | Samples | Location                                                        |
| ----: | ----: | ------: | --------------------------------------------------------------- |
| 52.9% | 7.4ms |       9 | `../node_modules/webpack/lib/javascript/syntax-parser.js:12760` |
| 29.4% | 4.1ms |       5 | `../node_modules/webpack/lib/javascript/syntax-parser.js:12789` |
| 17.6% | 2.5ms |       3 | `../node_modules/webpack/lib/javascript/syntax-parser.js:12749` |

##### `end` (`../node_modules/chrome-trace-event/dist/trace-event.js:117:8`)

|     % |  Time | Samples | Location                                                     |
| ----: | ----: | ------: | ------------------------------------------------------------ |
| 18.8% | 2.5ms |       3 | `../node_modules/chrome-trace-event/dist/trace-event.js:138` |
| 12.5% | 1.6ms |       2 | `../node_modules/chrome-trace-event/dist/trace-event.js:117` |
| 12.5% | 1.6ms |       2 | `../node_modules/chrome-trace-event/dist/trace-event.js:118` |
| 12.5% | 1.6ms |       2 | `../node_modules/chrome-trace-event/dist/trace-event.js:390` |
|  6.3% | 0.8ms |       1 | `../node_modules/chrome-trace-event/dist/trace-event.js:12`  |

##### `(anonymous)` (`node:internal/modules/cjs/loader:1152:24`)

|     % |  Time | Samples | Location                                |
| ----: | ----: | ------: | --------------------------------------- |
| 56.3% | 7.4ms |       9 | `node:internal/modules/cjs/loader:1160` |
| 18.8% | 2.5ms |       3 | `node:internal/modules/cjs/loader:1241` |
|  6.3% | 0.8ms |       1 | `node:internal/modules/cjs/loader:1175` |
|  6.3% | 0.8ms |       1 | `node:internal/modules/cjs/loader:1189` |
|  6.3% | 0.8ms |       1 | `node:internal/modules/cjs/loader:1232` |

##### `readableAddChunkPushByteMode` (`node:internal/streams/readable:463:38`)

|     % |  Time | Samples | Location                             |
| ----: | ----: | ------: | ------------------------------------ |
| 56.3% | 7.4ms |       9 | `node:internal/streams/readable:463` |
|  6.3% | 0.8ms |       1 | `node:internal/streams/readable:465` |
|  6.3% | 0.8ms |       1 | `node:internal/streams/readable:466` |
|  6.3% | 0.8ms |       1 | `node:internal/streams/readable:472` |
|  6.3% | 0.8ms |       1 | `node:internal/streams/readable:473` |

##### `parseExprAtom` (`../node_modules/webpack/lib/javascript/syntax-parser.js:13827:15`)

|     % |  Time | Samples | Location                                                        |
| ----: | ----: | ------: | --------------------------------------------------------------- |
| 26.7% | 3.3ms |       4 | `../node_modules/webpack/lib/javascript/syntax-parser.js:13961` |
| 20.0% | 2.5ms |       3 | `../node_modules/webpack/lib/javascript/syntax-parser.js:13978` |
| 13.3% | 1.6ms |       2 | `../node_modules/webpack/lib/javascript/syntax-parser.js:13848` |
|  6.7% | 0.8ms |       1 | `../node_modules/webpack/lib/javascript/syntax-parser.js:10725` |
|  6.7% | 0.8ms |       1 | `../node_modules/webpack/lib/javascript/syntax-parser.js:13832` |

##### `process` (`../node_modules/webpack/lib/config/WebpackOptionsApply.js:104:9`)

|     % |  Time | Samples | Location                                                        |
| ----: | ----: | ------: | --------------------------------------------------------------- |
| 13.3% | 1.6ms |       2 | `../node_modules/webpack/lib/config/WebpackOptionsApply.js:733` |
|  6.7% | 0.8ms |       1 | `../node_modules/webpack/lib/config/WebpackOptionsApply.js:329` |
|  6.7% | 0.8ms |       1 | `../node_modules/webpack/lib/config/WebpackOptionsApply.js:472` |
|  6.7% | 0.8ms |       1 | `../node_modules/webpack/lib/config/WebpackOptionsApply.js:488` |
|  6.7% | 0.8ms |       1 | `../node_modules/webpack/lib/config/WebpackOptionsApply.js:523` |

##### `analyzeScope` (`../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:1161:22`)

|     % |  Time | Samples | Location                                                       |
| ----: | ----: | ------: | -------------------------------------------------------------- |
| 57.1% | 6.6ms |       8 | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:1190` |
| 14.3% | 1.6ms |       2 | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:1235` |
|  7.1% | 0.8ms |       1 | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:211`  |
|  7.1% | 0.8ms |       1 | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:1210` |
|  7.1% | 0.8ms |       1 | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:1230` |

##### `findIdentifiers` (`../node_modules/webpack/lib/optimize/ConcatenatedModule.js:153:25`)

|     % |  Time | Samples | Location                                                         |
| ----: | ----: | ------: | ---------------------------------------------------------------- |
| 64.3% | 7.4ms |       9 | `../node_modules/webpack/lib/optimize/ConcatenatedModule.js:161` |
| 35.7% | 4.1ms |       5 | `../node_modules/webpack/lib/optimize/ConcatenatedModule.js:164` |

##### `_write` (`node:internal/streams/writable:453:16`)

|     % |  Time | Samples | Location                             |
| ----: | ----: | ------: | ------------------------------------ |
| 28.6% | 3.3ms |       4 | `node:internal/streams/writable:501` |
| 14.3% | 1.6ms |       2 | `node:internal/streams/writable:473` |
|  7.1% | 0.8ms |       1 | `node:internal/streams/writable:454` |
|  7.1% | 0.8ms |       1 | `node:internal/streams/writable:463` |
|  7.1% | 0.8ms |       1 | `node:internal/streams/writable:467` |

##### `asBool` (`../node_modules/webpack/lib/javascript/BasicEvaluatedExpression.js:600:8`)

|     % |  Time | Samples | Location                                                                 |
| ----: | ----: | ------: | ------------------------------------------------------------------------ |
| 76.9% | 8.2ms |      10 | `../node_modules/webpack/lib/javascript/BasicEvaluatedExpression.js:602` |
|  7.7% | 0.8ms |       1 | `../node_modules/webpack/lib/javascript/BasicEvaluatedExpression.js:600` |
|  7.7% | 0.8ms |       1 | `../node_modules/webpack/lib/javascript/BasicEvaluatedExpression.js:605` |
|  7.7% | 0.8ms |       1 | `../node_modules/webpack/lib/javascript/BasicEvaluatedExpression.js:609` |

##### `parseMaybeAssign` (`../node_modules/webpack/lib/javascript/syntax-parser.js:13581:18`)

|     % |  Time | Samples | Location                                                        |
| ----: | ----: | ------: | --------------------------------------------------------------- |
| 30.8% | 3.3ms |       4 | `../node_modules/webpack/lib/javascript/syntax-parser.js:13583` |
| 15.4% | 1.6ms |       2 | `../node_modules/webpack/lib/javascript/syntax-parser.js:13631` |
|  7.7% | 0.8ms |       1 | `../node_modules/webpack/lib/javascript/syntax-parser.js:13637` |
|  7.7% | 0.8ms |       1 | `../node_modules/webpack/lib/javascript/syntax-parser.js:13641` |
|  7.7% | 0.8ms |       1 | `../node_modules/webpack/lib/javascript/syntax-parser.js:13651` |

##### `(anonymous)` (`node:internal/modules/cjs/loader:665:28`)

|     % |  Time | Samples | Location                               |
| ----: | ----: | ------: | -------------------------------------- |
| 46.2% | 4.9ms |       6 | `node:internal/modules/cjs/loader:674` |
| 23.1% | 2.5ms |       3 | `node:internal/modules/cjs/loader:719` |
| 15.4% | 1.6ms |       2 | `node:internal/modules/cjs/loader:673` |
|  7.7% | 0.8ms |       1 | `node:internal/modules/cjs/loader:713` |
|  7.7% | 0.8ms |       1 | `node:internal/modules/cjs/loader:764` |

##### `readFileSync` (`node:fs:434:22`)

|      % |   Time | Samples | Location      |
| -----: | -----: | ------: | ------------- |
| 100.0% | 10.7ms |      13 | `node:fs:441` |

##### `hrtime` (`<unknown>`)

|      % |  Time | Samples | Location |
| -----: | ----: | ------: | -------- |
| 100.0% | 9.8ms |      12 | 82       |

##### `open` (`<unknown>`)

|     % |  Time | Samples | Location |
| ----: | ----: | ------: | -------- |
| 83.3% | 8.2ms |      10 | 387      |
| 16.7% | 1.6ms |       2 | 550      |

##### `(anonymous)` (`../node_modules/webpack/lib/devtool/SourceMapDevToolPlugin.js:753:9`)

|     % |  Time | Samples | Location                                                            |
| ----: | ----: | ------: | ------------------------------------------------------------------- |
| 90.9% | 8.2ms |      10 | `../node_modules/webpack/lib/devtool/SourceMapDevToolPlugin.js:901` |
|  9.1% | 0.8ms |       1 | `../node_modules/webpack/lib/devtool/SourceMapDevToolPlugin.js:980` |

##### `parseSubscripts` (`../node_modules/webpack/lib/javascript/syntax-parser.js:10745:17`)

|     % |  Time | Samples | Location                                                        |
| ----: | ----: | ------: | --------------------------------------------------------------- |
| 45.5% | 4.1ms |       5 | `../node_modules/webpack/lib/javascript/syntax-parser.js:10810` |
| 18.2% | 1.6ms |       2 | `../node_modules/webpack/lib/javascript/syntax-parser.js:10745` |
| 18.2% | 1.6ms |       2 | `../node_modules/webpack/lib/javascript/syntax-parser.js:10831` |
|  9.1% | 0.8ms |       1 | `../node_modules/webpack/lib/javascript/syntax-parser.js:10789` |
|  9.1% | 0.8ms |       1 | `../node_modules/webpack/lib/javascript/syntax-parser.js:10841` |

##### `compileForInternalLoader` (`node:internal/bootstrap/realm:384:27`)

|      % |  Time | Samples | Location                            |
| -----: | ----: | ------: | ----------------------------------- |
| 100.0% | 9.0ms |      11 | `node:internal/bootstrap/realm:396` |

##### `nextTick` (`node:internal/process/task_queues:113:18`)

|     % |  Time | Samples | Location                                |
| ----: | ----: | ------: | --------------------------------------- |
| 81.8% | 7.4ms |       9 | `node:internal/process/task_queues:136` |
|  9.1% | 0.8ms |       1 | `node:internal/process/task_queues:114` |
|  9.1% | 0.8ms |       1 | `node:internal/process/task_queues:140` |

##### `lstat` (`<unknown>`)

|      % |  Time | Samples | Location |
| -----: | ----: | ------: | -------- |
| 100.0% | 9.0ms |      11 | 2786     |

##### `codeGeneration` (`../node_modules/webpack/lib/optimize/ConcatenatedModule.js:1922:16`)

|     % |  Time | Samples | Location                                                          |
| ----: | ----: | ------: | ----------------------------------------------------------------- |
| 50.0% | 4.1ms |       5 | `../node_modules/webpack/lib/optimize/ConcatenatedModule.js:2076` |
| 30.0% | 2.5ms |       3 | `../node_modules/webpack/lib/optimize/ConcatenatedModule.js:2143` |
| 10.0% | 0.8ms |       1 | `../node_modules/webpack/lib/optimize/ConcatenatedModule.js:2311` |
| 10.0% | 0.8ms |       1 | `../node_modules/webpack/lib/optimize/ConcatenatedModule.js:2333` |

##### `fn` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:1681:10`)

|     % |  Time | Samples | Location                                                          |
| ----: | ----: | ------: | ----------------------------------------------------------------- |
| 20.0% | 1.6ms |       2 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:736`  |
| 20.0% | 1.6ms |       2 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1681` |
| 20.0% | 1.6ms |       2 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1687` |
| 10.0% | 0.8ms |       1 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:724`  |
| 10.0% | 0.8ms |       1 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:730`  |

##### `fromStringFast` (`node:buffer:447:24`)

|     % |  Time | Samples | Location          |
| ----: | ----: | ------: | ----------------- |
| 50.0% | 4.1ms |       5 | `node:buffer:467` |
| 20.0% | 1.6ms |       2 | `node:buffer:466` |
| 10.0% | 0.8ms |       1 | `node:buffer:448` |
| 10.0% | 0.8ms |       1 | `node:buffer:464` |
| 10.0% | 0.8ms |       1 | `node:buffer:470` |

##### `realpathSync` (`node:fs:2710:22`)

|     % |  Time | Samples | Location       |
| ----: | ----: | ------: | -------------- |
| 70.0% | 5.7ms |       7 | `node:fs:2770` |
| 20.0% | 1.6ms |       2 | `node:fs:2720` |
| 10.0% | 0.8ms |       1 | `node:fs:2710` |

##### `stat` (`<unknown>`)

|      % |  Time | Samples | Location |
| -----: | ----: | ------: | -------- |
| 100.0% | 8.2ms |      10 | 1663     |

##### `Writable.write` (`node:internal/streams/writable:504:36`)

|     % |  Time | Samples | Location                             |
| ----: | ----: | ------: | ------------------------------------ |
| 75.0% | 4.9ms |       6 | `node:internal/streams/writable:510` |
| 12.5% | 0.8ms |       1 | `node:internal/streams/writable:448` |
| 12.5% | 0.8ms |       1 | `node:internal/streams/writable:467` |

##### `addChunk` (`node:internal/streams/readable:550:18`)

|     % |  Time | Samples | Location                             |
| ----: | ----: | ------: | ------------------------------------ |
| 62.5% | 4.1ms |       5 | `node:internal/streams/readable:572` |
| 25.0% | 1.6ms |       2 | `node:internal/streams/readable:578` |
| 12.5% | 0.8ms |       1 | `node:internal/streams/readable:561` |

##### `createContext` (`node:vm:225:23`)

|      % |  Time | Samples | Location      |
| -----: | ----: | ------: | ------------- |
| 100.0% | 6.6ms |       8 | `node:vm:262` |

##### `readlink` (`<unknown>`)

|      % |  Time | Samples | Location |
| -----: | ----: | ------: | -------- |
| 100.0% | 6.6ms |       8 | 1772     |

##### `(anonymous)` (`node:internal/per_context/primordials:383:32`)

|      % |  Time | Samples | Location                                    |
| -----: | ----: | ------: | ------------------------------------------- |
| 100.0% | 5.7ms |       7 | `node:internal/per_context/primordials:384` |

##### `FSReqCallback` (`<unknown>`)

|     % |  Time | Samples | Location |
| ----: | ----: | ------: | -------- |
| 57.1% | 3.3ms |       4 | 843      |
| 28.6% | 1.6ms |       2 | 384      |
| 14.3% | 0.8ms |       1 | 955      |

##### `writeBuffer` (`<unknown>`)

|      % |  Time | Samples | Location |
| -----: | ----: | ------: | -------- |
| 100.0% | 5.7ms |       7 | 845      |

##### `fstat` (`<unknown>`)

|      % |  Time | Samples | Location |
| -----: | ----: | ------: | -------- |
| 100.0% | 4.1ms |       5 | 307      |

##### `readPackageJSON` (`<unknown>`)

|      % |  Time | Samples | Location |
| -----: | ----: | ------: | -------- |
| 100.0% | 4.1ms |       5 | 110      |

##### `read` (`<unknown>`)

|      % |  Time | Samples | Location |
| -----: | ----: | ------: | -------- |
| 100.0% | 3.3ms |       4 | 109      |

##### `existsSync` (`<unknown>`)

|      % |  Time | Samples | Location |
| -----: | ----: | ------: | -------- |
| 100.0% | 2.5ms |       3 | 291      |

##### `_next1` (`<unknown>`)

|     % |  Time | Samples | Location |
| ----: | ----: | ------: | -------- |
| 50.0% | 0.8ms |       1 | 80       |
| 50.0% | 0.8ms |       1 | 113      |

##### `_resume` (`<unknown>`)

|     % |  Time | Samples | Location |
| ----: | ----: | ------: | -------- |
| 50.0% | 0.8ms |       1 | 16       |
| 50.0% | 0.8ms |       1 | 27       |

##### `_next0` (`<unknown>`)

|      % |  Time | Samples | Location |
| -----: | ----: | ------: | -------- |
| 100.0% | 0.8ms |       1 | 139      |

#### Callers

Callers with the largest contribution to each function's self time. Inlining can make caller attribution imprecise.

##### `wrapSafe` (`node:internal/modules/cjs/loader:1578:18`)

|      % |    Time | Samples | Caller        | Location                                   |
| -----: | ------: | ------: | ------------- | ------------------------------------------ |
| 100.0% | 221.2ms |     270 | `(anonymous)` | `node:internal/modules/cjs/loader:1638:37` |

##### `_pushString` (`../node_modules/chrome-trace-event/dist/trace-event.js:92:16`)

|      % |    Time | Samples | Caller        | Location                                                        |
| -----: | ------: | ------: | ------------- | --------------------------------------------------------------- |
| 100.0% | 145.8ms |     178 | `(anonymous)` | `../node_modules/chrome-trace-event/dist/trace-event.js:127:16` |

##### `(anonymous)` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47`)

|     % |   Time | Samples | Caller        | Location                                                            |
| ----: | -----: | ------: | ------------- | ------------------------------------------------------------------- |
| 52.6% | 59.0ms |      72 | `(anonymous)` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1621:3` |
| 26.3% | 29.5ms |      36 | `(anonymous)` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1527:4` |
| 17.5% | 19.7ms |      24 | `(anonymous)` | `<unknown>`                                                         |
|  3.6% |  4.1ms |       5 | `_next19`     | `<unknown>`                                                         |

##### `utf8Write` (`node:internal/buffer:1061:39`)

|     % |   Time | Samples | Caller  | Location              |
| ----: | -----: | ------: | ------- | --------------------- |
| 99.0% | 84.4ms |     103 | `write` | `node:buffer:635:12`  |
|  1.0% |  0.8ms |       1 | `write` | `node:buffer:1110:40` |

##### `fromList` (`node:internal/streams/readable:1582:18`)

|     % |   Time | Samples | Caller          | Location                                 |
| ----: | -----: | ------: | --------------- | ---------------------------------------- |
| 98.7% | 62.3ms |      76 | `Readable.read` | `node:internal/streams/readable:647:35`  |
|  1.3% |  0.8ms |       1 | `flow`          | `node:internal/streams/readable:1280:14` |

##### `compileFunctionForCJSLoader` (`<unknown>`)

|      % |   Time | Samples | Caller     | Location                                   |
| -----: | -----: | ------: | ---------- | ------------------------------------------ |
| 100.0% | 55.7ms |      68 | `wrapSafe` | `node:internal/modules/cjs/loader:1578:18` |

##### `getNearestParentPackageJSON` (`<unknown>`)

|      % |   Time | Samples | Caller                        | Location                                           |
| -----: | -----: | ------: | ----------------------------- | -------------------------------------------------- |
| 100.0% | 52.4ms |      64 | `getNearestParentPackageJSON` | `node:internal/modules/package_json_reader:133:37` |

##### `readFileUtf8` (`<unknown>`)

|      % |   Time | Samples | Caller         | Location         |
| -----: | -----: | ------: | -------------- | ---------------- |
| 100.0% | 41.8ms |      51 | `readFileSync` | `node:fs:434:22` |

##### `(anonymous)` (`<unknown>`)

|     % |   Time | Samples | Caller                | Location                                                             |
| ----: | -----: | ------: | --------------------- | -------------------------------------------------------------------- |
| 41.3% | 15.6ms |      19 | `utf8Write`           | `node:internal/buffer:1061:39`                                       |
|  8.7% |  3.3ms |       4 | `CALL_ASYNC_DELEGATE` | `../node_modules/tapable/lib/Hook.js:156:29`                         |
|  8.7% |  3.3ms |       4 | `CALL_DELEGATE`       | `../node_modules/tapable/lib/Hook.js:148:23`                         |
|  8.7% |  3.3ms |       4 | `_evaluateNode`       | `../node_modules/webpack/lib/javascript/JavascriptParser.js:8552:15` |
|  4.3% |  1.6ms |       2 | `(anonymous)`         | `../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`           |

##### `(anonymous)` (`../node_modules/chrome-trace-event/dist/trace-event.js:127:16`)

|     % |   Time | Samples | Caller  | Location                                                        |
| ----: | -----: | ------: | ------- | --------------------------------------------------------------- |
| 57.8% | 21.3ms |      26 | `begin` | `../node_modules/chrome-trace-event/dist/trace-event.js:114:10` |
| 42.2% | 15.6ms |      19 | `end`   | `../node_modules/chrome-trace-event/dist/trace-event.js:117:8`  |

##### `internalModuleStat` (`<unknown>`)

|      % |   Time | Samples | Caller | Location                                  |
| -----: | -----: | ------: | ------ | ----------------------------------------- |
| 100.0% | 36.0ms |      44 | `stat` | `node:internal/modules/cjs/loader:249:14` |

##### `evCommon` (`../node_modules/chrome-trace-event/dist/trace-event.js:11:18`)

|      % |   Time | Samples | Caller        | Location                                                        |
| -----: | -----: | ------: | ------------- | --------------------------------------------------------------- |
| 100.0% | 27.0ms |      33 | `(anonymous)` | `../node_modules/chrome-trace-event/dist/trace-event.js:127:16` |

##### `nextToken` (`../node_modules/webpack/lib/javascript/syntax-parser.js:8638:11`)

|     % |  Time | Samples | Caller       | Location                                                           |
| ----: | ----: | ------: | ------------ | ------------------------------------------------------------------ |
| 28.1% | 7.4ms |       9 | `eat`        | `../node_modules/webpack/lib/javascript/syntax-parser.js:5591:5`   |
| 28.1% | 7.4ms |       9 | `next`       | `../node_modules/webpack/lib/javascript/syntax-parser.js:9182:6`   |
| 25.0% | 6.6ms |       8 | `parseIdent` | `../node_modules/webpack/lib/javascript/syntax-parser.js:10698:12` |
| 15.6% | 4.1ms |       5 | `expect`     | `../node_modules/webpack/lib/javascript/syntax-parser.js:5612:8`   |
|  3.1% | 0.8ms |       1 | `parse`      | `../node_modules/webpack/lib/javascript/syntax-parser.js:11022:7`  |

##### `create` (`../node_modules/tapable/lib/HookCodeFactory.js:141:8`)

|      % |   Time | Samples | Caller    | Location                                              |
| -----: | -----: | ------: | --------- | ----------------------------------------------------- |
| 100.0% | 25.4ms |      31 | `compile` | `../node_modules/tapable/lib/defineHookType.js:98:18` |

##### `writeBuffers` (`<unknown>`)

|      % |   Time | Samples | Caller   | Location         |
| -----: | -----: | ------: | -------- | ---------------- |
| 100.0% | 24.6ms |      30 | `writev` | `node:fs:940:16` |

##### `FastBuffer` (`node:internal/buffer:960:14`)

|     % |  Time | Samples | Caller               | Location                       |
| ----: | ----: | ------: | -------------------- | ------------------------------ |
| 54.5% | 9.8ms |      12 | `createUnsafeBuffer` | `node:internal/buffer:1094:28` |
| 45.5% | 8.2ms |      10 | `fromStringFast`     | `node:buffer:447:24`           |

##### `get` (`node:internal/bootstrap/node:436:8`)

|      % |   Time | Samples | Caller     | Location                                                       |
| -----: | -----: | ------: | ---------- | -------------------------------------------------------------- |
| 100.0% | 18.0ms |      22 | `evCommon` | `../node_modules/chrome-trace-event/dist/trace-event.js:11:18` |

##### `begin` (`../node_modules/chrome-trace-event/dist/trace-event.js:114:10`)

|     % |   Time | Samples | Caller        | Location                                                      |
| ----: | -----: | ------: | ------------- | ------------------------------------------------------------- |
| 90.5% | 15.6ms |      19 | `(anonymous)` | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47` |
|  9.5% |  1.6ms |       2 | `(anonymous)` | `<unknown>`                                                   |

##### `_walkExpressionNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:5313:21`)

|     % |  Time | Samples | Caller                       | Location                                                             |
| ----: | ----: | ------: | ---------------------------- | -------------------------------------------------------------------- |
| 20.0% | 3.3ms |       4 | `_walkLogicalExpressionNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5472:28` |
| 20.0% | 3.3ms |       4 | `_walkStatementOfTypeNode`   | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4980:26` |
| 15.0% | 2.5ms |       3 | `_walkIfStatementNode`       | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5249:22` |
| 10.0% | 1.6ms |       2 | `_walkBinaryExpressionNode`  | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5459:27` |
| 10.0% | 1.6ms |       2 | `_walkExpressionsNode`       | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5297:22` |

##### `flow` (`node:internal/streams/readable:1280:14`)

|      % |   Time | Samples | Caller    | Location                                 |
| -----: | -----: | ------: | --------- | ---------------------------------------- |
| 100.0% | 15.6ms |      19 | `resume_` | `node:internal/streams/readable:1254:17` |

##### `Readable.read` (`node:internal/streams/readable:647:35`)

|     % |   Time | Samples | Caller                      | Location                                  |
| ----: | -----: | ------: | --------------------------- | ----------------------------------------- |
| 88.9% | 13.1ms |      16 | `flow`                      | `node:internal/streams/readable:1280:14`  |
|  5.6% |  0.8ms |       1 | `processTicksAndRejections` | `node:internal/process/task_queues:72:35` |
|  5.6% |  0.8ms |       1 | `resume_`                   | `node:internal/streams/readable:1254:17`  |

##### `parseExprSubscripts` (`../node_modules/webpack/lib/javascript/syntax-parser.js:12749:21`)

|     % |  Time | Samples | Caller              | Location                                                           |
| ----: | ----: | ------: | ------------------- | ------------------------------------------------------------------ |
| 52.9% | 7.4ms |       9 | `parseMaybeUnary`   | `../node_modules/webpack/lib/javascript/syntax-parser.js:13328:17` |
| 47.1% | 6.6ms |       8 | `_parseOperandTail` | `../node_modules/webpack/lib/javascript/syntax-parser.js:13506:19` |

##### `end` (`../node_modules/chrome-trace-event/dist/trace-event.js:117:8`)

|     % |   Time | Samples | Caller        | Location                                                      |
| ----: | -----: | ------: | ------------- | ------------------------------------------------------------- |
| 93.8% | 12.3ms |      15 | `(anonymous)` | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47` |
|  6.3% |  0.8ms |       1 | `(anonymous)` | `<unknown>`                                                   |

##### `(anonymous)` (`node:internal/modules/cjs/loader:1152:24`)

|      % |   Time | Samples | Caller      | Location                          |
| -----: | -----: | ------: | ----------- | --------------------------------- |
| 100.0% | 13.1ms |      16 | `traceSync` | `node:diagnostics_channel:320:12` |

##### `readableAddChunkPushByteMode` (`node:internal/streams/readable:463:38`)

|      % |   Time | Samples | Caller          | Location                                |
| -----: | -----: | ------: | --------------- | --------------------------------------- |
| 100.0% | 13.1ms |      16 | `Readable.push` | `node:internal/streams/readable:387:35` |

##### `parseExprAtom` (`../node_modules/webpack/lib/javascript/syntax-parser.js:13827:15`)

|      % |   Time | Samples | Caller                | Location                                                           |
| -----: | -----: | ------: | --------------------- | ------------------------------------------------------------------ |
| 100.0% | 12.3ms |      15 | `parseExprSubscripts` | `../node_modules/webpack/lib/javascript/syntax-parser.js:12749:21` |

##### `process` (`../node_modules/webpack/lib/config/WebpackOptionsApply.js:104:9`)

|      % |   Time | Samples | Caller           | Location                                        |
| -----: | -----: | ------: | ---------------- | ----------------------------------------------- |
| 100.0% | 12.3ms |      15 | `createCompiler` | `../node_modules/webpack/lib/webpack.js:159:24` |

##### `analyzeScope` (`../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:1161:22`)

|      % |   Time | Samples | Caller           | Location                                                             |
| -----: | -----: | ------: | ---------------- | -------------------------------------------------------------------- |
| 100.0% | 11.5ms |      14 | `_analyseModule` | `../node_modules/webpack/lib/optimize/ConcatenatedModule.js:3286:16` |

##### `findIdentifiers` (`../node_modules/webpack/lib/optimize/ConcatenatedModule.js:153:25`)

|      % |   Time | Samples | Caller           | Location                                                             |
| -----: | -----: | ------: | ---------------- | -------------------------------------------------------------------- |
| 100.0% | 11.5ms |      14 | `codeGeneration` | `../node_modules/webpack/lib/optimize/ConcatenatedModule.js:1922:16` |

##### `_write` (`node:internal/streams/writable:453:16`)

|     % |   Time | Samples | Caller           | Location                                 |
| ----: | -----: | ------: | ---------------- | ---------------------------------------- |
| 92.9% | 10.7ms |      13 | `Writable.write` | `node:internal/streams/writable:504:36`  |
|  7.1% |  0.8ms |       1 | `ondata`         | `node:internal/streams/readable:1007:18` |

##### `asBool` (`../node_modules/webpack/lib/javascript/BasicEvaluatedExpression.js:600:8`)

|     % |  Time | Samples | Caller                           | Location                                                             |
| ----: | ----: | ------: | -------------------------------- | -------------------------------------------------------------------- |
| 76.9% | 8.2ms |      10 | `handleStrictEqualityComparison` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1037:40` |
| 15.4% | 1.6ms |       2 | `(anonymous)`                    | `../node_modules/webpack/lib/javascript/JavascriptParser.js:2587:5`  |
|  7.7% | 0.8ms |       1 | `(anonymous)`                    | `../node_modules/webpack/lib/javascript/JavascriptParser.js:2648:5`  |

##### `parseMaybeAssign` (`../node_modules/webpack/lib/javascript/syntax-parser.js:13581:18`)

|     % |  Time | Samples | Caller                               | Location                                                           |
| ----: | ----: | ------: | ------------------------------------ | ------------------------------------------------------------------ |
| 46.2% | 4.9ms |       6 | `parseExpression`                    | `../node_modules/webpack/lib/javascript/syntax-parser.js:13116:17` |
| 15.4% | 1.6ms |       2 | `_readExprList`                      | `../node_modules/webpack/lib/javascript/syntax-parser.js:12830:15` |
| 15.4% | 1.6ms |       2 | `parseMaybeAssign`                   | `../node_modules/webpack/lib/javascript/syntax-parser.js:13581:18` |
|  7.7% | 0.8ms |       1 | `_parseVarStatementAt`               | `../node_modules/webpack/lib/javascript/syntax-parser.js:11375:22` |
|  7.7% | 0.8ms |       1 | `parseParenAndDistinguishExpression` | `../node_modules/webpack/lib/javascript/syntax-parser.js:12930:36` |

##### `(anonymous)` (`node:internal/modules/cjs/loader:665:28`)

|      % |   Time | Samples | Caller        | Location                                   |
| -----: | -----: | ------: | ------------- | ------------------------------------------ |
| 100.0% | 10.7ms |      13 | `(anonymous)` | `node:internal/modules/cjs/loader:1282:35` |

##### `readFileSync` (`node:fs:434:22`)

|     % |  Time | Samples | Caller            | Location                                                               |
| ----: | ----: | ------: | ----------------- | ---------------------------------------------------------------------- |
| 92.3% | 9.8ms |      12 | `defaultLoadImpl` | `node:internal/modules/cjs/loader:1078:25`                             |
|  7.7% | 0.8ms |       1 | `read`            | `../node_modules/@babel/core/lib/vendor/import-meta-resolve.js:271:14` |

##### `hrtime` (`<unknown>`)

|      % |  Time | Samples | Caller   | Location                                 |
| -----: | ----: | ------: | -------- | ---------------------------------------- |
| 100.0% | 9.8ms |      12 | `hrtime` | `node:internal/process/per_thread:81:16` |

##### `open` (`<unknown>`)

|     % |  Time | Samples | Caller     | Location         |
| ----: | ----: | ------: | ---------- | ---------------- |
| 83.3% | 8.2ms |      10 | `readFile` | `node:fs:362:18` |
| 16.7% | 1.6ms |       2 | `open`     | `node:fs:532:14` |

##### `(anonymous)` (`../node_modules/webpack/lib/devtool/SourceMapDevToolPlugin.js:753:9`)

|      % |  Time | Samples | Caller | Location                                          |
| -----: | ----: | ------: | ------ | ------------------------------------------------- |
| 100.0% | 9.0ms |      11 | `each` | `../node_modules/webpack/lib/util/async.js:45:14` |

##### `parseSubscripts` (`../node_modules/webpack/lib/javascript/syntax-parser.js:10745:17`)

|     % |  Time | Samples | Caller                | Location                                                           |
| ----: | ----: | ------: | --------------------- | ------------------------------------------------------------------ |
| 90.9% | 8.2ms |      10 | `parseExprSubscripts` | `../node_modules/webpack/lib/javascript/syntax-parser.js:12749:21` |
|  9.1% | 0.8ms |       1 | `parseNew`            | `../node_modules/webpack/lib/javascript/syntax-parser.js:13160:10` |

##### `compileForInternalLoader` (`node:internal/bootstrap/realm:384:27`)

|     % |  Time | Samples | Caller                   | Location                               |
| ----: | ----: | ------: | ------------------------ | -------------------------------------- |
| 90.9% | 8.2ms |      10 | `requireBuiltin`         | `node:internal/bootstrap/realm:421:24` |
|  9.1% | 0.8ms |       1 | `compileForPublicLoader` | `node:internal/bootstrap/realm:332:25` |

##### `nextTick` (`node:internal/process/task_queues:113:18`)

|     % |  Time | Samples | Caller             | Location                                                               |
| ----: | ----: | ------: | ------------------ | ---------------------------------------------------------------------- |
| 81.8% | 7.4ms |       9 | `resume`           | `node:internal/streams/readable:1247:16`                               |
|  9.1% | 0.8ms |       1 | `maybeReadMore`    | `node:internal/streams/readable:857:23`                                |
|  9.1% | 0.8ms |       1 | `scheduleDispatch` | `../node_modules/enhanced-resolve/lib/CachedInputFileSystem.js:182:26` |

##### `lstat` (`<unknown>`)

|      % |  Time | Samples | Caller         | Location          |
| -----: | ----: | ------: | -------------- | ----------------- |
| 100.0% | 9.0ms |      11 | `realpathSync` | `node:fs:2710:22` |

##### `codeGeneration` (`../node_modules/webpack/lib/optimize/ConcatenatedModule.js:1922:16`)

|      % |  Time | Samples | Caller                  | Location                                             |
| -----: | ----: | ------: | ----------------------- | ---------------------------------------------------- |
| 100.0% | 8.2ms |      10 | `_codeGenerationModule` | `../node_modules/webpack/lib/Compilation.js:4773:23` |

##### `fn` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:1681:10`)

|     % |  Time | Samples | Caller                            | Location                                                             |
| ----: | ----: | ------: | --------------------------------- | -------------------------------------------------------------------- |
| 90.0% | 7.4ms |       9 | `(anonymous)`                     | `<unknown>`                                                          |
| 10.0% | 0.8ms |       1 | `_preWalkVariableDeclarationNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:6908:33` |

##### `fromStringFast` (`node:buffer:447:24`)

|      % |  Time | Samples | Caller       | Location             |
| -----: | ----: | ------: | ------------ | -------------------- |
| 100.0% | 8.2ms |      10 | `fromString` | `node:buffer:480:20` |

##### `realpathSync` (`node:fs:2710:22`)

|     % |  Time | Samples | Caller       | Location                                  |
| ----: | ----: | ------: | ------------ | ----------------------------------------- |
| 90.0% | 7.4ms |       9 | `toRealPath` | `node:internal/modules/helpers:60:20`     |
| 10.0% | 0.8ms |       1 | `tryFile`    | `node:internal/modules/cjs/loader:527:17` |

##### `stat` (`<unknown>`)

|      % |  Time | Samples | Caller | Location          |
| -----: | ----: | ------: | ------ | ----------------- |
| 100.0% | 8.2ms |      10 | `stat` | `node:fs:1654:14` |

##### `Writable.write` (`node:internal/streams/writable:504:36`)

|      % |  Time | Samples | Caller   | Location                                 |
| -----: | ----: | ------: | -------- | ---------------------------------------- |
| 100.0% | 6.6ms |       8 | `ondata` | `node:internal/streams/readable:1007:18` |

##### `addChunk` (`node:internal/streams/readable:550:18`)

|      % |  Time | Samples | Caller                         | Location                                |
| -----: | ----: | ------: | ------------------------------ | --------------------------------------- |
| 100.0% | 6.6ms |       8 | `readableAddChunkPushByteMode` | `node:internal/streams/readable:463:38` |

##### `createContext` (`node:vm:225:23`)

|      % |  Time | Samples | Caller                      | Location                                                 |
| -----: | ----: | ------: | --------------------------- | -------------------------------------------------------- |
| 100.0% | 6.6ms |       8 | `createMagicCommentContext` | `../node_modules/webpack/lib/util/magicComment.js:46:35` |

##### `readlink` (`<unknown>`)

|      % |  Time | Samples | Caller     | Location          |
| -----: | ----: | ------: | ---------- | ----------------- |
| 100.0% | 6.6ms |       8 | `readlink` | `node:fs:1767:18` |

##### `(anonymous)` (`node:internal/per_context/primordials:383:32`)

|     % |  Time | Samples | Caller                      | Location                                  |
| ----: | ----: | ------: | --------------------------- | ----------------------------------------- |
| 57.1% | 3.3ms |       4 | `processPromiseRejections`  | `node:internal/process/promises:439:34`   |
| 42.9% | 2.5ms |       3 | `processTicksAndRejections` | `node:internal/process/task_queues:72:35` |

##### `FSReqCallback` (`<unknown>`)

|     % |  Time | Samples | Caller     | Location         |
| ----: | ----: | ------: | ---------- | ---------------- |
| 57.1% | 3.3ms |       4 | `write`    | `node:fs:811:15` |
| 28.6% | 1.6ms |       2 | `readFile` | `node:fs:362:18` |
| 14.3% | 0.8ms |       1 | `writev`   | `node:fs:940:16` |

##### `writeBuffer` (`<unknown>`)

|      % |  Time | Samples | Caller  | Location         |
| -----: | ----: | ------: | ------- | ---------------- |
| 100.0% | 5.7ms |       7 | `write` | `node:fs:811:15` |

##### `fstat` (`<unknown>`)

|      % |  Time | Samples | Caller              | Location         |
| -----: | ----: | ------: | ------------------- | ---------------- |
| 100.0% | 4.1ms |       5 | `readFileAfterOpen` | `node:fs:294:27` |

##### `readPackageJSON` (`<unknown>`)

|      % |  Time | Samples | Caller | Location                                           |
| -----: | ----: | ------: | ------ | -------------------------------------------------- |
| 100.0% | 4.1ms |       5 | `read` | `node:internal/modules/package_json_reader:107:14` |

##### `read` (`<unknown>`)

|      % |  Time | Samples | Caller | Location                             |
| -----: | ----: | ------: | ------ | ------------------------------------ |
| 100.0% | 3.3ms |       4 | `read` | `node:internal/fs/read/context:85:7` |

##### `existsSync` (`<unknown>`)

|      % |  Time | Samples | Caller       | Location         |
| -----: | ----: | ------: | ------------ | ---------------- |
| 100.0% | 2.5ms |       3 | `existsSync` | `node:fs:284:20` |

##### `_next1` (`<unknown>`)

|     % |  Time | Samples | Caller        | Location    |
| ----: | ----: | ------: | ------------- | ----------- |
| 50.0% | 0.8ms |       1 | `(anonymous)` | `<unknown>` |
| 50.0% | 0.8ms |       1 | `_resume`     | `<unknown>` |

##### `_resume` (`<unknown>`)

|      % |  Time | Samples | Caller        | Location    |
| -----: | ----: | ------: | ------------- | ----------- |
| 100.0% | 1.6ms |       2 | `(anonymous)` | `<unknown>` |

##### `_next0` (`<unknown>`)

|      % |  Time | Samples | Caller    | Location    |
| -----: | ----: | ------: | --------- | ----------- |
| 100.0% | 0.8ms |       1 | `_resume` | `<unknown>` |

### Total time

Functions with the most time spent within the function and its callees. Every value includes callees.

|     % |    Time | Samples | Function                    | Location                                                             |
| ----: | ------: | ------: | --------------------------- | -------------------------------------------------------------------- |
| 44.7% |   2.53s |   3,087 | `(idle)`                    | `<unknown>`                                                          |
| 26.9% |   1.52s |   1,857 | `(anonymous)`               | `<unknown>`                                                          |
| 20.3% |   1.15s |   1,404 | `iterateNormalLoaders`      | `../node_modules/webpack/lib/loaders/LoaderRunner.js:551:30`         |
| 19.3% |   1.09s |   1,331 | `processResource`           | `../node_modules/webpack/lib/module/NormalModule.js:1572:22`         |
| 19.2% |   1.08s |   1,324 | `(anonymous)`               | `../node_modules/webpack/lib/loaders/LoaderRunner.js:627:55`         |
| 16.2% | 917.5ms |   1,120 | `processTicksAndRejections` | `node:internal/process/task_queues:72:35`                            |
| 15.5% | 879.0ms |   1,073 | `(anonymous)`               | `../node_modules/webpack/lib/loaders/LoaderRunner.js:1002:56`        |
| 15.5% | 879.0ms |   1,073 | `(anonymous)`               | `../node_modules/webpack/lib/module/NormalModule.js:1652:4`          |
| 15.5% | 879.0ms |   1,073 | `processResult`             | `../node_modules/webpack/lib/module/NormalModule.js:1466:25`         |
| 15.5% | 877.4ms |   1,071 | `(anonymous)`               | `../node_modules/webpack/lib/module/NormalModule.js:1482:5`          |
| 15.5% | 877.4ms |   1,071 | `finishResult`              | `../node_modules/webpack/lib/module/NormalModule.js:1501:24`         |
| 15.5% | 874.9ms |   1,068 | `(anonymous)`               | `../node_modules/webpack/lib/module/NormalModule.js:1854:67`         |
| 15.4% | 874.1ms |   1,067 | `(anonymous)`               | `../node_modules/webpack/lib/module/NormalModule.js:1992:38`         |
| 15.1% | 856.9ms |   1,046 | `_parseAndWalk`             | `../node_modules/webpack/lib/javascript/JavascriptParser.js:8729:15` |
| 15.1% | 856.9ms |   1,046 | `parse`                     | `../node_modules/webpack/lib/javascript/JavascriptParser.js:8692:7`  |
| 12.1% | 687.3ms |     839 | `(anonymous)`               | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47`        |
| 12.0% | 677.5ms |     827 | `(anonymous)`               | `node:internal/modules/cjs/loader:1437:36`                           |
| 12.0% | 677.5ms |     827 | `require`                   | `node:internal/modules/helpers:134:19`                               |
| 12.0% | 677.5ms |     827 | `traceSync`                 | `node:diagnostics_channel:320:12`                                    |
| 12.0% | 677.5ms |     827 | `wrapModuleLoad`            | `node:internal/modules/cjs/loader:228:24`                            |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Idle

|     % |  Time | Samples | Function | Location    |
| ----: | ----: | ------: | -------- | ----------- |
| 44.7% | 2.53s |   3,087 | `(idle)` | `<unknown>` |

##### Third-party

|     % |    Time | Samples | Function                   | Location                                                             |
| ----: | ------: | ------: | -------------------------- | -------------------------------------------------------------------- |
| 20.3% |   1.15s |   1,404 | `iterateNormalLoaders`     | `../node_modules/webpack/lib/loaders/LoaderRunner.js:551:30`         |
| 19.3% |   1.09s |   1,331 | `processResource`          | `../node_modules/webpack/lib/module/NormalModule.js:1572:22`         |
| 19.2% |   1.08s |   1,324 | `(anonymous)`              | `../node_modules/webpack/lib/loaders/LoaderRunner.js:627:55`         |
| 15.5% | 879.0ms |   1,073 | `(anonymous)`              | `../node_modules/webpack/lib/loaders/LoaderRunner.js:1002:56`        |
| 15.5% | 879.0ms |   1,073 | `(anonymous)`              | `../node_modules/webpack/lib/module/NormalModule.js:1652:4`          |
| 15.5% | 879.0ms |   1,073 | `processResult`            | `../node_modules/webpack/lib/module/NormalModule.js:1466:25`         |
| 15.5% | 877.4ms |   1,071 | `(anonymous)`              | `../node_modules/webpack/lib/module/NormalModule.js:1482:5`          |
| 15.5% | 877.4ms |   1,071 | `finishResult`             | `../node_modules/webpack/lib/module/NormalModule.js:1501:24`         |
| 15.5% | 874.9ms |   1,068 | `(anonymous)`              | `../node_modules/webpack/lib/module/NormalModule.js:1854:67`         |
| 15.4% | 874.1ms |   1,067 | `(anonymous)`              | `../node_modules/webpack/lib/module/NormalModule.js:1992:38`         |
| 15.1% | 856.9ms |   1,046 | `_parseAndWalk`            | `../node_modules/webpack/lib/javascript/JavascriptParser.js:8729:15` |
| 15.1% | 856.9ms |   1,046 | `parse`                    | `../node_modules/webpack/lib/javascript/JavascriptParser.js:8692:7`  |
| 12.1% | 687.3ms |     839 | `(anonymous)`              | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47`        |
| 10.5% | 593.1ms |     724 | `_walkStatementNode`       | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4959:20` |
| 10.5% | 593.1ms |     724 | `_walkStatementsNode`      | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4933:21` |
| 10.0% | 566.9ms |     692 | `_walkStatementOfTypeNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4980:26` |
|  9.3% | 527.6ms |     644 | `_walkFunctionNode`        | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5924:19` |
|  9.0% | 511.2ms |     624 | `_walkBlockStatementNode`  | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5053:25` |
|  8.4% | 473.5ms |     578 | `fn`                       | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1681:10` |
|  8.2% | 465.3ms |     568 | `callPathTap`              | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1615:21` |

##### Standard library

|     % |    Time | Samples | Function                    | Location                                   |
| ----: | ------: | ------: | --------------------------- | ------------------------------------------ |
| 16.2% | 917.5ms |   1,120 | `processTicksAndRejections` | `node:internal/process/task_queues:72:35`  |
| 12.0% | 677.5ms |     827 | `(anonymous)`               | `node:internal/modules/cjs/loader:1437:36` |
| 12.0% | 677.5ms |     827 | `require`                   | `node:internal/modules/helpers:134:19`     |
| 12.0% | 677.5ms |     827 | `traceSync`                 | `node:diagnostics_channel:320:12`          |
| 12.0% | 677.5ms |     827 | `wrapModuleLoad`            | `node:internal/modules/cjs/loader:228:24`  |
| 12.0% | 676.7ms |     826 | `(anonymous)`               | `node:internal/modules/cjs/loader:1152:24` |
| 11.6% | 657.0ms |     802 | `(anonymous)`               | `node:internal/modules/cjs/loader:1414:33` |
| 11.6% | 654.6ms |     799 | `(anonymous)`               | `node:internal/modules/cjs/loader:1785:37` |
| 11.4% | 643.9ms |     786 | `(anonymous)`               | `node:internal/modules/cjs/loader:1638:37` |
|  5.7% | 321.1ms |     392 | `processImmediate`          | `node:internal/timers:437:28`              |
|  4.9% | 277.7ms |     339 | `wrapSafe`                  | `node:internal/modules/cjs/loader:1578:18` |
|  4.5% | 253.1ms |     309 | `resume_`                   | `node:internal/streams/readable:1254:17`   |
|  4.4% | 251.5ms |     307 | `flow`                      | `node:internal/streams/readable:1280:14`   |
|  4.2% | 235.1ms |     287 | `Readable.read`             | `node:internal/streams/readable:647:35`    |
|  3.4% | 195.0ms |     238 | `emit`                      | `node:events:465:44`                       |
|  3.0% | 171.2ms |     209 | `ondata`                    | `node:internal/streams/readable:1007:18`   |
|  2.9% | 163.0ms |     199 | `Writable.write`            | `node:internal/streams/writable:504:36`    |
|  2.8% | 155.7ms |     190 | `_write`                    | `node:internal/streams/writable:453:16`    |
|  2.5% | 140.1ms |     171 | `resolveForCJSWithHooks`    | `node:internal/modules/cjs/loader:1002:32` |
|  2.5% | 139.3ms |     170 | `defaultResolveImpl`        | `node:internal/modules/cjs/loader:1007:30` |

##### Native

|    % |    Time | Samples | Function                      | Location    |
| ---: | ------: | ------: | ----------------------------- | ----------- |
| 5.7% | 324.4ms |     396 | `runMicrotasks`               | `<unknown>` |
| 3.1% | 173.7ms |     212 | `_next0`                      | `<unknown>` |
| 2.0% | 113.9ms |     139 | `_resume`                     | `<unknown>` |
| 1.0% |  55.7ms |      68 | `compileFunctionForCJSLoader` | `<unknown>` |
| 0.9% |  52.4ms |      64 | `getNearestParentPackageJSON` | `<unknown>` |
| 0.9% |  50.0ms |      61 | `_next3`                      | `<unknown>` |
| 0.9% |  49.2ms |      60 | `_next2`                      | `<unknown>` |
| 0.7% |  41.8ms |      51 | `readFileUtf8`                | `<unknown>` |
| 0.6% |  36.0ms |      44 | `internalModuleStat`          | `<unknown>` |
| 0.5% |  27.0ms |      33 | `_next1`                      | `<unknown>` |
| 0.4% |  24.6ms |      30 | `writeBuffers`                | `<unknown>` |
| 0.3% |  17.2ms |      21 | `(program)`                   | `<unknown>` |
| 0.3% |  17.2ms |      21 | `get File`                    | `<unknown>` |
| 0.3% |  16.4ms |      20 | `_next19`                     | `<unknown>` |
| 0.3% |  16.4ms |      20 | `runInContext`                | `<unknown>` |
| 0.2% |  11.5ms |      14 | `_next4`                      | `<unknown>` |
| 0.2% |  10.7ms |      13 | `_next41`                     | `<unknown>` |
| 0.2% |   9.8ms |      12 | `hrtime`                      | `<unknown>` |
| 0.2% |   9.8ms |      12 | `open`                        | `<unknown>` |
| 0.2% |   9.0ms |      11 | `lstat`                       | `<unknown>` |

##### Garbage collector

|    % |    Time | Samples | Function              | Location    |
| ---: | ------: | ------: | --------------------- | ----------- |
| 3.2% | 183.5ms |     224 | `(garbage collector)` | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `(anonymous)` (`<unknown>`)

|     % |    Time | Samples | Caller                | Location                                                             |
| ----: | ------: | ------: | --------------------- | -------------------------------------------------------------------- |
| 54.5% | 829.1ms |   1,012 | `processResult`       | `../node_modules/webpack/lib/module/NormalModule.js:1466:25`         |
| 54.3% | 826.6ms |   1,009 | `(anonymous)`         | `../node_modules/webpack/lib/module/NormalModule.js:1854:67`         |
| 22.1% | 336.7ms |     411 | `args.<computed>`     | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:709:18`        |
| 20.2% | 308.0ms |     376 | `CALL_ASYNC_DELEGATE` | `../node_modules/tapable/lib/Hook.js:156:29`                         |
| 12.8% | 195.0ms |     238 | `_evaluateNode`       | `../node_modules/webpack/lib/javascript/JavascriptParser.js:8552:15` |

##### `iterateNormalLoaders` (`../node_modules/webpack/lib/loaders/LoaderRunner.js:551:30`)

|     % |   Time | Samples | Caller        | Location                                                     |
| ----: | -----: | ------: | ------------- | ------------------------------------------------------------ |
| 94.2% |  1.08s |   1,323 | `(anonymous)` | `../node_modules/webpack/lib/loaders/LoaderRunner.js:627:55` |
|  7.7% | 88.5ms |     108 | `(anonymous)` | `../node_modules/webpack/lib/loaders/LoaderRunner.js:601:50` |
|  0.1% |  0.8ms |       1 | `(anonymous)` | `../node_modules/webpack/lib/loaders/LoaderRunner.js:676:5`  |

##### `processResource` (`../node_modules/webpack/lib/module/NormalModule.js:1572:22`)

|    % |   Time | Samples | Caller            | Location                                                     |
| ---: | -----: | ------: | ----------------- | ------------------------------------------------------------ |
| 3.3% | 36.0ms |      44 | `runMicrotasks`   | `<unknown>`                                                  |
| 0.5% |  5.7ms |       7 | `processResource` | `../node_modules/webpack/lib/loaders/LoaderRunner.js:617:25` |

##### `(anonymous)` (`../node_modules/webpack/lib/loaders/LoaderRunner.js:627:55`)

|      % |  Time | Samples | Caller            | Location                                                     |
| -----: | ----: | ------: | ----------------- | ------------------------------------------------------------ |
| 100.0% | 1.08s |   1,324 | `processResource` | `../node_modules/webpack/lib/module/NormalModule.js:1572:22` |

##### `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)

|    % |  Time | Samples | Caller         | Location                                  |
| ---: | ----: | ------: | -------------- | ----------------------------------------- |
| 0.7% | 6.6ms |       8 | `runNextTicks` | `node:internal/process/task_queues:63:22` |

##### `(anonymous)` (`../node_modules/webpack/lib/loaders/LoaderRunner.js:1002:56`)

|      % |    Time | Samples | Caller                 | Location                                                     |
| -----: | ------: | ------: | ---------------------- | ------------------------------------------------------------ |
| 100.0% | 879.0ms |   1,073 | `iterateNormalLoaders` | `../node_modules/webpack/lib/loaders/LoaderRunner.js:551:30` |

##### `(anonymous)` (`../node_modules/webpack/lib/module/NormalModule.js:1652:4`)

|      % |    Time | Samples | Caller        | Location                                                      |
| -----: | ------: | ------: | ------------- | ------------------------------------------------------------- |
| 100.0% | 879.0ms |   1,073 | `(anonymous)` | `../node_modules/webpack/lib/loaders/LoaderRunner.js:1002:56` |

##### `processResult` (`../node_modules/webpack/lib/module/NormalModule.js:1466:25`)

|      % |    Time | Samples | Caller        | Location                                                    |
| -----: | ------: | ------: | ------------- | ----------------------------------------------------------- |
| 100.0% | 879.0ms |   1,073 | `(anonymous)` | `../node_modules/webpack/lib/module/NormalModule.js:1652:4` |

##### `(anonymous)` (`../node_modules/webpack/lib/module/NormalModule.js:1482:5`)

|      % |    Time | Samples | Caller        | Location    |
| -----: | ------: | ------: | ------------- | ----------- |
| 100.0% | 877.4ms |   1,071 | `(anonymous)` | `<unknown>` |

##### `finishResult` (`../node_modules/webpack/lib/module/NormalModule.js:1501:24`)

|      % |    Time | Samples | Caller        | Location                                                    |
| -----: | ------: | ------: | ------------- | ----------------------------------------------------------- |
| 100.0% | 877.4ms |   1,071 | `(anonymous)` | `../node_modules/webpack/lib/module/NormalModule.js:1482:5` |

##### `(anonymous)` (`../node_modules/webpack/lib/module/NormalModule.js:1854:67`)

|      % |    Time | Samples | Caller         | Location                                                     |
| -----: | ------: | ------: | -------------- | ------------------------------------------------------------ |
| 100.0% | 874.9ms |   1,068 | `finishResult` | `../node_modules/webpack/lib/module/NormalModule.js:1501:24` |

##### `(anonymous)` (`../node_modules/webpack/lib/module/NormalModule.js:1992:38`)

|      % |    Time | Samples | Caller        | Location    |
| -----: | ------: | ------: | ------------- | ----------- |
| 100.0% | 874.1ms |   1,067 | `(anonymous)` | `<unknown>` |

##### `_parseAndWalk` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:8729:15`)

|      % |    Time | Samples | Caller  | Location                                                            |
| -----: | ------: | ------: | ------- | ------------------------------------------------------------------- |
| 100.0% | 856.9ms |   1,046 | `parse` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:8692:7` |

##### `parse` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:8692:7`)

|      % |    Time | Samples | Caller        | Location                                                     |
| -----: | ------: | ------: | ------------- | ------------------------------------------------------------ |
| 100.0% | 856.9ms |   1,046 | `(anonymous)` | `../node_modules/webpack/lib/module/NormalModule.js:1992:38` |

##### `(anonymous)` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47`)

|     % |    Time | Samples | Caller        | Location                                                            |
| ----: | ------: | ------: | ------------- | ------------------------------------------------------------------- |
| 67.1% | 461.2ms |     563 | `(anonymous)` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1621:3` |
| 27.2% | 186.8ms |     228 | `(anonymous)` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1527:4` |
| 17.8% | 122.1ms |     149 | `(anonymous)` | `<unknown>`                                                         |
|  1.5% |  10.7ms |      13 | `_next2`      | `<unknown>`                                                         |
|  1.5% |  10.7ms |      13 | `_next41`     | `<unknown>`                                                         |

##### `(anonymous)` (`node:internal/modules/cjs/loader:1437:36`)

|      % |    Time | Samples | Caller    | Location                               |
| -----: | ------: | ------: | --------- | -------------------------------------- |
| 100.0% | 677.5ms |     827 | `require` | `node:internal/modules/helpers:134:19` |

##### `require` (`node:internal/modules/helpers:134:19`)

|     % |    Time | Samples | Caller                        | Location                                                              |
| ----: | ------: | ------: | ----------------------------- | --------------------------------------------------------------------- |
| 33.5% | 226.9ms |     277 | `Object.defineProperty.value` | `../node_modules/@babel/core/lib/errors/rewrite-stack-trace.js:54:41` |
| 32.2% | 217.9ms |     266 | `(anonymous)`                 | `../node_modules/@babel/preset-env/lib/index.js:1:1`                  |
| 30.7% | 208.1ms |     254 | `loadLoader`                  | `../node_modules/webpack/lib/loaders/loadLoader.js:72:20`             |
| 23.6% | 159.8ms |     195 | `(anonymous)`                 | `../node_modules/@babel/preset-env/lib/filter-items.js:1:1`           |
| 23.3% | 158.1ms |     193 | `(anonymous)`                 | `../node_modules/@babel/preset-env/lib/available-plugins.js:1:1`      |

##### `traceSync` (`node:diagnostics_channel:320:12`)

|      % |    Time | Samples | Caller           | Location                                  |
| -----: | ------: | ------: | ---------------- | ----------------------------------------- |
| 100.0% | 677.5ms |     827 | `wrapModuleLoad` | `node:internal/modules/cjs/loader:228:24` |

##### `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`)

|      % |    Time | Samples | Caller        | Location                                   |
| -----: | ------: | ------: | ------------- | ------------------------------------------ |
| 100.0% | 677.5ms |     827 | `(anonymous)` | `node:internal/modules/cjs/loader:1437:36` |

##### `(anonymous)` (`node:internal/modules/cjs/loader:1152:24`)

|      % |    Time | Samples | Caller      | Location                          |
| -----: | ------: | ------: | ----------- | --------------------------------- |
| 100.0% | 676.7ms |     826 | `traceSync` | `node:diagnostics_channel:320:12` |

##### `(anonymous)` (`node:internal/modules/cjs/loader:1414:33`)

|      % |    Time | Samples | Caller        | Location                                   |
| -----: | ------: | ------: | ------------- | ------------------------------------------ |
| 100.0% | 657.0ms |     802 | `(anonymous)` | `node:internal/modules/cjs/loader:1152:24` |

##### `(anonymous)` (`node:internal/modules/cjs/loader:1785:37`)

|      % |    Time | Samples | Caller        | Location                                   |
| -----: | ------: | ------: | ------------- | ------------------------------------------ |
| 100.0% | 654.6ms |     799 | `(anonymous)` | `node:internal/modules/cjs/loader:1414:33` |

##### `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`)

|      % |    Time | Samples | Caller        | Location                                   |
| -----: | ------: | ------: | ------------- | ------------------------------------------ |
| 100.0% | 643.9ms |     786 | `(anonymous)` | `node:internal/modules/cjs/loader:1785:37` |

##### `_walkStatementNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:4959:20`)

|      % |    Time | Samples | Caller                     | Location                                                             |
| -----: | ------: | ------: | -------------------------- | -------------------------------------------------------------------- |
| 100.0% | 593.1ms |     724 | `_walkStatementsNode`      | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4933:21` |
|  85.9% | 509.6ms |     622 | `_walkFunctionNode`        | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5924:19` |
|  39.4% | 233.5ms |     285 | `_walkNestedStatementNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5221:26` |
|   5.7% |  33.6ms |      41 | `_walkTryNode`             | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4662:14` |
|   1.7% |   9.8ms |      12 | `_walkStatementOfTypeNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4980:26` |

##### `_walkStatementsNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:4933:21`)

|      % |    Time | Samples | Caller                    | Location                                                             |
| -----: | ------: | ------: | ------------------------- | -------------------------------------------------------------------- |
| 100.0% | 593.1ms |     724 | `_parseAndWalk`           | `../node_modules/webpack/lib/javascript/JavascriptParser.js:8729:15` |
|  83.7% | 496.5ms |     606 | `_walkBlockStatementNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5053:25` |
|  11.0% |  65.5ms |      80 | `_walkSwitchNode`         | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4736:17` |
|   7.7% |  45.9ms |      56 | `_walkLoopBodyNode`       | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4588:19` |

##### `_walkStatementOfTypeNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:4980:26`)

|      % |    Time | Samples | Caller               | Location                                                             |
| -----: | ------: | ------: | -------------------- | -------------------------------------------------------------------- |
| 100.0% | 566.9ms |     692 | `_walkStatementNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4959:20` |
|   0.9% |   4.9ms |       6 | `fieldCount`         | `../node_modules/webpack/lib/javascript/syntax-parser.js:18090:12`   |

##### `_walkFunctionNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:5924:19`)

|     % |    Time | Samples | Caller                     | Location                                                             |
| ----: | ------: | ------: | -------------------------- | -------------------------------------------------------------------- |
| 92.1% | 485.8ms |     593 | `_walkStatementOfTypeNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4980:26` |
| 24.5% | 129.4ms |     158 | `_walkExpressionNode`      | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5313:21` |
|  0.2% |   0.8ms |       1 | `_walkStatementNode`       | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4959:20` |

##### `_walkBlockStatementNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:5053:25`)

|      % |    Time | Samples | Caller                     | Location                                                             |
| -----: | ------: | ------: | -------------------------- | -------------------------------------------------------------------- |
| 100.0% | 511.2ms |     624 | `_walkStatementOfTypeNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4980:26` |

##### `fn` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:1681:10`)

|     % |    Time | Samples | Caller                            | Location                                                             |
| ----: | ------: | ------: | --------------------------------- | -------------------------------------------------------------------- |
| 99.8% | 472.7ms |     577 | `(anonymous)`                     | `<unknown>`                                                          |
|  0.2% |   0.8ms |       1 | `_preWalkVariableDeclarationNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:6908:33` |

##### `callPathTap` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:1615:21`)

|      % |    Time | Samples | Caller | Location                                                             |
| -----: | ------: | ------: | ------ | -------------------------------------------------------------------- |
| 100.0% | 465.3ms |     568 | `fn`   | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1681:10` |

##### `runMicrotasks` (`<unknown>`)

|      % |    Time | Samples | Caller                      | Location                                  |
| -----: | ------: | ------: | --------------------------- | ----------------------------------------- |
| 100.0% | 324.4ms |     396 | `processTicksAndRejections` | `node:internal/process/task_queues:72:35` |

##### `wrapSafe` (`node:internal/modules/cjs/loader:1578:18`)

|      % |    Time | Samples | Caller        | Location                                   |
| -----: | ------: | ------: | ------------- | ------------------------------------------ |
| 100.0% | 277.7ms |     339 | `(anonymous)` | `node:internal/modules/cjs/loader:1638:37` |

##### `resume_` (`node:internal/streams/readable:1254:17`)

|      % |    Time | Samples | Caller                      | Location                                  |
| -----: | ------: | ------: | --------------------------- | ----------------------------------------- |
| 100.0% | 253.1ms |     309 | `processTicksAndRejections` | `node:internal/process/task_queues:72:35` |

##### `flow` (`node:internal/streams/readable:1280:14`)

|      % |    Time | Samples | Caller    | Location                                 |
| -----: | ------: | ------: | --------- | ---------------------------------------- |
| 100.0% | 251.5ms |     307 | `resume_` | `node:internal/streams/readable:1254:17` |

##### `Readable.read` (`node:internal/streams/readable:647:35`)

|     % |    Time | Samples | Caller                      | Location                                  |
| ----: | ------: | ------: | --------------------------- | ----------------------------------------- |
| 99.3% | 233.5ms |     285 | `flow`                      | `node:internal/streams/readable:1280:14`  |
|  0.3% |   0.8ms |       1 | `processTicksAndRejections` | `node:internal/process/task_queues:72:35` |
|  0.3% |   0.8ms |       1 | `resume_`                   | `node:internal/streams/readable:1254:17`  |

##### `emit` (`node:events:465:44`)

|     % |    Time | Samples | Caller          | Location                                |
| ----: | ------: | ------: | --------------- | --------------------------------------- |
| 81.1% | 158.1ms |     193 | `Readable.read` | `node:internal/streams/readable:647:35` |
| 10.1% |  19.7ms |      24 | `afterWrite`    | `node:internal/streams/writable:699:20` |
|  6.3% |  12.3ms |      15 | `addChunk`      | `node:internal/streams/readable:550:18` |
|  0.4% |   0.8ms |       1 | `(anonymous)`   | `node:internal/worker:267:35`           |
|  0.4% |   0.8ms |       1 | `(anonymous)`   | `node:internal/worker:300:12`           |

##### `_next0` (`<unknown>`)

|     % |    Time | Samples | Caller        | Location    |
| ----: | ------: | ------: | ------------- | ----------- |
| 59.4% | 103.2ms |     126 | `_resume`     | `<unknown>` |
| 44.8% |  77.8ms |      95 | `(anonymous)` | `<unknown>` |

##### `ondata` (`node:internal/streams/readable:1007:18`)

|     % |    Time | Samples | Caller     | Location                                 |
| ----: | ------: | ------: | ---------- | ---------------------------------------- |
| 98.6% | 168.8ms |     206 | `emit`     | `node:events:465:44`                     |
|  1.0% |   1.6ms |       2 | `flow`     | `node:internal/streams/readable:1280:14` |
|  0.5% |   0.8ms |       1 | `addChunk` | `node:internal/streams/readable:550:18`  |

##### `Writable.write` (`node:internal/streams/writable:504:36`)

|      % |    Time | Samples | Caller   | Location                                 |
| -----: | ------: | ------: | -------- | ---------------------------------------- |
| 100.0% | 163.0ms |     199 | `ondata` | `node:internal/streams/readable:1007:18` |

##### `_write` (`node:internal/streams/writable:453:16`)

|     % |    Time | Samples | Caller           | Location                                 |
| ----: | ------: | ------: | ---------------- | ---------------------------------------- |
| 99.5% | 154.8ms |     189 | `Writable.write` | `node:internal/streams/writable:504:36`  |
|  0.5% |   0.8ms |       1 | `ondata`         | `node:internal/streams/readable:1007:18` |

##### `resolveForCJSWithHooks` (`node:internal/modules/cjs/loader:1002:32`)

|      % |    Time | Samples | Caller        | Location                                   |
| -----: | ------: | ------: | ------------- | ------------------------------------------ |
| 100.0% | 140.1ms |     171 | `(anonymous)` | `node:internal/modules/cjs/loader:1152:24` |

##### `defaultResolveImpl` (`node:internal/modules/cjs/loader:1007:30`)

|      % |    Time | Samples | Caller                   | Location                                   |
| -----: | ------: | ------: | ------------------------ | ------------------------------------------ |
| 100.0% | 139.3ms |     170 | `resolveForCJSWithHooks` | `node:internal/modules/cjs/loader:1002:32` |

##### `_resume` (`<unknown>`)

|      % |    Time | Samples | Caller        | Location    |
| -----: | ------: | ------: | ------------- | ----------- |
| 100.0% | 113.9ms |     139 | `(anonymous)` | `<unknown>` |

##### `compileFunctionForCJSLoader` (`<unknown>`)

|      % |   Time | Samples | Caller     | Location                                   |
| -----: | -----: | ------: | ---------- | ------------------------------------------ |
| 100.0% | 55.7ms |      68 | `wrapSafe` | `node:internal/modules/cjs/loader:1578:18` |

##### `getNearestParentPackageJSON` (`<unknown>`)

|      % |   Time | Samples | Caller                        | Location                                           |
| -----: | -----: | ------: | ----------------------------- | -------------------------------------------------- |
| 100.0% | 52.4ms |      64 | `getNearestParentPackageJSON` | `node:internal/modules/package_json_reader:133:37` |

##### `_next3` (`<unknown>`)

|     % |   Time | Samples | Caller        | Location    |
| ----: | -----: | ------: | ------------- | ----------- |
| 98.4% | 49.2ms |      60 | `(anonymous)` | `<unknown>` |
|  1.6% |  0.8ms |       1 | `_resume`     | `<unknown>` |

##### `_next2` (`<unknown>`)

|     % |   Time | Samples | Caller        | Location    |
| ----: | -----: | ------: | ------------- | ----------- |
| 96.7% | 47.5ms |      58 | `(anonymous)` | `<unknown>` |
|  3.3% |  1.6ms |       2 | `_resume`     | `<unknown>` |

##### `readFileUtf8` (`<unknown>`)

|      % |   Time | Samples | Caller         | Location         |
| -----: | -----: | ------: | -------------- | ---------------- |
| 100.0% | 41.8ms |      51 | `readFileSync` | `node:fs:434:22` |

##### `internalModuleStat` (`<unknown>`)

|      % |   Time | Samples | Caller | Location                                  |
| -----: | -----: | ------: | ------ | ----------------------------------------- |
| 100.0% | 36.0ms |      44 | `stat` | `node:internal/modules/cjs/loader:249:14` |

##### `_next1` (`<unknown>`)

|     % |   Time | Samples | Caller        | Location    |
| ----: | -----: | ------: | ------------- | ----------- |
| 84.8% | 22.9ms |      28 | `(anonymous)` | `<unknown>` |
| 15.2% |  4.1ms |       5 | `_resume`     | `<unknown>` |

##### `writeBuffers` (`<unknown>`)

|      % |   Time | Samples | Caller   | Location         |
| -----: | -----: | ------: | -------- | ---------------- |
| 100.0% | 24.6ms |      30 | `writev` | `node:fs:940:16` |

##### `get File` (`<unknown>`)

|      % |   Time | Samples | Caller                      | Location                                              |
| -----: | -----: | ------: | --------------------------- | ----------------------------------------------------- |
| 100.0% | 17.2ms |      21 | `evaluateCompilationResult` | `../node_modules/html-webpack-plugin/index.js:618:28` |

##### `_next19` (`<unknown>`)

|      % |   Time | Samples | Caller        | Location    |
| -----: | -----: | ------: | ------------- | ----------- |
| 100.0% | 16.4ms |      20 | `(anonymous)` | `<unknown>` |

##### `runInContext` (`<unknown>`)

|      % |   Time | Samples | Caller         | Location         |
| -----: | -----: | ------: | -------------- | ---------------- |
| 100.0% | 16.4ms |      20 | `runInContext` | `node:vm:140:15` |

##### `_next4` (`<unknown>`)

|     % |  Time | Samples | Caller        | Location    |
| ----: | ----: | ------: | ------------- | ----------- |
| 78.6% | 9.0ms |      11 | `(anonymous)` | `<unknown>` |
| 21.4% | 2.5ms |       3 | `_resume`     | `<unknown>` |

##### `_next41` (`<unknown>`)

|      % |   Time | Samples | Caller    | Location    |
| -----: | -----: | ------: | --------- | ----------- |
| 100.0% | 10.7ms |      13 | `_next19` | `<unknown>` |

##### `hrtime` (`<unknown>`)

|      % |  Time | Samples | Caller   | Location                                 |
| -----: | ----: | ------: | -------- | ---------------------------------------- |
| 100.0% | 9.8ms |      12 | `hrtime` | `node:internal/process/per_thread:81:16` |

##### `open` (`<unknown>`)

|     % |  Time | Samples | Caller     | Location         |
| ----: | ----: | ------: | ---------- | ---------------- |
| 83.3% | 8.2ms |      10 | `readFile` | `node:fs:362:18` |
| 16.7% | 1.6ms |       2 | `open`     | `node:fs:532:14` |

##### `lstat` (`<unknown>`)

|      % |  Time | Samples | Caller         | Location          |
| -----: | ----: | ------: | -------------- | ----------------- |
| 100.0% | 9.0ms |      11 | `realpathSync` | `node:fs:2710:22` |

#### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `(anonymous)` (`<unknown>`)

|     % |    Time | Samples | Callee        | Location                                                             |
| ----: | ------: | ------: | ------------- | -------------------------------------------------------------------- |
| 57.7% | 877.4ms |   1,071 | `(anonymous)` | `../node_modules/webpack/lib/module/NormalModule.js:1482:5`          |
| 57.5% | 874.1ms |   1,067 | `(anonymous)` | `../node_modules/webpack/lib/module/NormalModule.js:1992:38`         |
| 31.1% | 472.7ms |     577 | `fn`          | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1681:10` |
| 13.6% | 206.4ms |     252 | `(anonymous)` | `../node_modules/webpack/lib/Compilation.js:4202:5`                  |
| 12.3% | 187.6ms |     229 | `(anonymous)` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1527:4`  |

##### `iterateNormalLoaders` (`../node_modules/webpack/lib/loaders/LoaderRunner.js:551:30`)

|     % |    Time | Samples | Callee           | Location                                                      |
| ----: | ------: | ------: | ---------------- | ------------------------------------------------------------- |
| 76.4% | 879.0ms |   1,073 | `(anonymous)`    | `../node_modules/webpack/lib/loaders/LoaderRunner.js:1002:56` |
| 25.5% | 293.3ms |     358 | `runSyncOrAsync` | `../node_modules/webpack/lib/loaders/LoaderRunner.js:430:24`  |

##### `processResource` (`../node_modules/webpack/lib/module/NormalModule.js:1572:22`)

|     % |  Time | Samples | Callee         | Location                                                     |
| ----: | ----: | ------: | -------------- | ------------------------------------------------------------ |
| 99.5% | 1.08s |   1,324 | `(anonymous)`  | `../node_modules/webpack/lib/loaders/LoaderRunner.js:627:55` |
|  0.5% | 5.7ms |       7 | `readResource` | `../node_modules/webpack/lib/module/NormalModule.js:1574:27` |

##### `(anonymous)` (`../node_modules/webpack/lib/loaders/LoaderRunner.js:627:55`)

|     % |  Time | Samples | Callee                 | Location                                                     |
| ----: | ----: | ------: | ---------------------- | ------------------------------------------------------------ |
| 99.9% | 1.08s |   1,323 | `iterateNormalLoaders` | `../node_modules/webpack/lib/loaders/LoaderRunner.js:551:30` |

##### `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)

|     % |    Time | Samples | Callee            | Location                                                               |
| ----: | ------: | ------: | ----------------- | ---------------------------------------------------------------------- |
| 35.4% | 324.4ms |     396 | `runMicrotasks`   | `<unknown>`                                                            |
| 27.6% | 253.1ms |     309 | `resume_`         | `node:internal/streams/readable:1254:17`                               |
| 22.5% | 206.4ms |     252 | `args.<computed>` | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:709:18`          |
|  5.9% |  54.1ms |      66 | `(anonymous)`     | `../node_modules/webpack/lib/Compiler.js:1684:23`                      |
|  4.1% |  37.7ms |      46 | `runDispatch`     | `../node_modules/enhanced-resolve/lib/CachedInputFileSystem.js:110:21` |

##### `(anonymous)` (`../node_modules/webpack/lib/loaders/LoaderRunner.js:1002:56`)

|      % |    Time | Samples | Callee        | Location                                                    |
| -----: | ------: | ------: | ------------- | ----------------------------------------------------------- |
| 100.0% | 879.0ms |   1,073 | `(anonymous)` | `../node_modules/webpack/lib/module/NormalModule.js:1652:4` |

##### `(anonymous)` (`../node_modules/webpack/lib/module/NormalModule.js:1652:4`)

|      % |    Time | Samples | Callee          | Location                                                     |
| -----: | ------: | ------: | --------------- | ------------------------------------------------------------ |
| 100.0% | 879.0ms |   1,073 | `processResult` | `../node_modules/webpack/lib/module/NormalModule.js:1466:25` |

##### `processResult` (`../node_modules/webpack/lib/module/NormalModule.js:1466:25`)

|     % |    Time | Samples | Callee                | Location                                     |
| ----: | ------: | ------: | --------------------- | -------------------------------------------- |
| 94.3% | 829.1ms |   1,012 | `(anonymous)`         | `<unknown>`                                  |
|  5.7% |  50.0ms |      61 | `CALL_ASYNC_DELEGATE` | `../node_modules/tapable/lib/Hook.js:156:29` |

##### `(anonymous)` (`../node_modules/webpack/lib/module/NormalModule.js:1482:5`)

|      % |    Time | Samples | Callee         | Location                                                     |
| -----: | ------: | ------: | -------------- | ------------------------------------------------------------ |
| 100.0% | 877.4ms |   1,071 | `finishResult` | `../node_modules/webpack/lib/module/NormalModule.js:1501:24` |

##### `finishResult` (`../node_modules/webpack/lib/module/NormalModule.js:1501:24`)

|     % |    Time | Samples | Callee         | Location                                                     |
| ----: | ------: | ------: | -------------- | ------------------------------------------------------------ |
| 99.7% | 874.9ms |   1,068 | `(anonymous)`  | `../node_modules/webpack/lib/module/NormalModule.js:1854:67` |
|  0.3% |   2.5ms |       3 | `createSource` | `../node_modules/webpack/lib/module/NormalModule.js:1411:14` |

##### `(anonymous)` (`../node_modules/webpack/lib/module/NormalModule.js:1854:67`)

|     % |    Time | Samples | Callee                | Location                                     |
| ----: | ------: | ------: | --------------------- | -------------------------------------------- |
| 94.5% | 826.6ms |   1,009 | `(anonymous)`         | `<unknown>`                                  |
|  5.5% |  48.3ms |      59 | `CALL_ASYNC_DELEGATE` | `../node_modules/tapable/lib/Hook.js:156:29` |

##### `(anonymous)` (`../node_modules/webpack/lib/module/NormalModule.js:1992:38`)

|     % |    Time | Samples | Callee                 | Location                                                            |
| ----: | ------: | ------: | ---------------------- | ------------------------------------------------------------------- |
| 98.0% | 856.9ms |   1,046 | `parse`                | `../node_modules/webpack/lib/javascript/JavascriptParser.js:8692:7` |
|  1.9% |  16.4ms |      20 | `handleParseResult`    | `../node_modules/webpack/lib/module/NormalModule.js:1882:30`        |
|  0.1% |   0.8ms |       1 | `shouldPreventParsing` | `../node_modules/webpack/lib/module/NormalModule.js:1749:22`        |

##### `_parseAndWalk` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:8729:15`)

|     % |    Time | Samples | Callee                   | Location                                                              |
| ----: | ------: | ------: | ------------------------ | --------------------------------------------------------------------- |
| 69.2% | 593.1ms |     724 | `_walkStatementsNode`    | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4933:21`  |
| 23.0% | 197.4ms |     241 | `_parseTree`             | `../node_modules/webpack/lib/javascript/JavascriptParser.js:10153:19` |
|  3.3% |  28.7ms |      35 | `_preWalkScope`          | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3802:15`  |
|  1.1% |   9.8ms |      12 | `CALL_DELEGATE`          | `../node_modules/tapable/lib/Hook.js:148:23`                          |
|  1.0% |   8.2ms |      10 | `_blockPreWalkScopeNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4410:24`  |

##### `parse` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:8692:7`)

|      % |    Time | Samples | Callee          | Location                                                             |
| -----: | ------: | ------: | --------------- | -------------------------------------------------------------------- |
| 100.0% | 856.9ms |   1,046 | `_parseAndWalk` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:8729:15` |

##### `(anonymous)` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47`)

|     % |    Time | Samples | Callee        | Location                                                            |
| ----: | ------: | ------: | ------------- | ------------------------------------------------------------------- |
| 24.0% | 164.7ms |     201 | `begin`       | `../node_modules/chrome-trace-event/dist/trace-event.js:114:10`     |
| 20.4% | 140.1ms |     171 | `end`         | `../node_modules/chrome-trace-event/dist/trace-event.js:117:8`      |
|  9.4% |  64.7ms |      79 | `(anonymous)` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:2648:5` |
|  8.3% |  57.3ms |      70 | `(anonymous)` | `../node_modules/webpack/lib/javascript/ConstPlugin.js:429:7`       |
|  7.0% |  48.3ms |      59 | `(anonymous)` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:2587:5` |

##### `(anonymous)` (`node:internal/modules/cjs/loader:1437:36`)

|      % |    Time | Samples | Callee             | Location                                  |
| -----: | ------: | ------: | ------------------ | ----------------------------------------- |
| 100.0% | 677.5ms |     827 | `wrapModuleLoad`   | `node:internal/modules/cjs/loader:228:24` |
|   0.1% |   0.8ms |       1 | `(anonymous)`      | `node:internal/validators:162:40`         |
|   0.1% |   0.8ms |       1 | `internalEndTimer` | `node:internal/util/debuglog:415:28`      |

##### `require` (`node:internal/modules/helpers:134:19`)

|      % |    Time | Samples | Callee        | Location                                   |
| -----: | ------: | ------: | ------------- | ------------------------------------------ |
| 100.0% | 677.5ms |     827 | `(anonymous)` | `node:internal/modules/cjs/loader:1437:36` |

##### `traceSync` (`node:diagnostics_channel:320:12`)

|     % |    Time | Samples | Callee                       | Location                                   |
| ----: | ------: | ------: | ---------------------------- | ------------------------------------------ |
| 99.9% | 676.7ms |     826 | `(anonymous)`                | `node:internal/modules/cjs/loader:1152:24` |
|  0.1% |   0.8ms |       1 | `canBeRequiredWithoutScheme` | `node:internal/bootstrap/realm:298:36`     |
|  0.1% |   0.8ms |       1 | `noop`                       | `node:internal/util/debuglog:57:14`        |

##### `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`)

|      % |    Time | Samples | Callee      | Location                          |
| -----: | ------: | ------: | ----------- | --------------------------------- |
| 100.0% | 677.5ms |     827 | `traceSync` | `node:diagnostics_channel:320:12` |

##### `(anonymous)` (`node:internal/modules/cjs/loader:1152:24`)

|     % |    Time | Samples | Callee                   | Location                                   |
| ----: | ------: | ------: | ------------------------ | ------------------------------------------ |
| 97.1% | 657.0ms |     802 | `(anonymous)`            | `node:internal/modules/cjs/loader:1414:33` |
| 20.7% | 140.1ms |     171 | `resolveForCJSWithHooks` | `node:internal/modules/cjs/loader:1002:32` |
|  0.4% |   2.5ms |       3 | `loadBuiltinWithHooks`   | `node:internal/modules/cjs/loader:1124:30` |
|  0.2% |   1.6ms |       2 | `Module`                 | `node:internal/modules/cjs/loader:317:16`  |
|  0.2% |   1.6ms |       2 | `updateChildren`         | `node:internal/modules/cjs/loader:284:24`  |

##### `(anonymous)` (`node:internal/modules/cjs/loader:1414:33`)

|     % |    Time | Samples | Callee                           | Location                                   |
| ----: | ------: | ------: | -------------------------------- | ------------------------------------------ |
| 99.6% | 654.6ms |     799 | `(anonymous)`                    | `node:internal/modules/cjs/loader:1785:37` |
|  0.4% |   2.5ms |       3 | `(anonymous)`                    | `node:internal/modules/cjs/loader:838:37`  |
|  0.4% |   2.5ms |       3 | `(anonymous)`                    | `node:internal/modules/cjs/loader:1828:39` |
|  0.4% |   2.5ms |       3 | `findLongestRegisteredExtension` | `node:internal/modules/cjs/loader:557:40`  |

##### `(anonymous)` (`node:internal/modules/cjs/loader:1785:37`)

|     % |    Time | Samples | Callee                        | Location                                           |
| ----: | ------: | ------: | ----------------------------- | -------------------------------------------------- |
| 98.4% | 643.9ms |     786 | `(anonymous)`                 | `node:internal/modules/cjs/loader:1638:37`         |
|  8.1% |  53.3ms |      65 | `loadSource`                  | `node:internal/modules/cjs/loader:1704:20`         |
|  2.1% |  13.9ms |      17 | `getNearestParentPackageJSON` | `node:internal/modules/package_json_reader:133:37` |

##### `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`)

|     % |    Time | Samples | Callee        | Location                                                         |
| ----: | ------: | ------: | ------------- | ---------------------------------------------------------------- |
| 43.1% | 277.7ms |     339 | `wrapSafe`    | `node:internal/modules/cjs/loader:1578:18`                       |
| 34.0% | 218.7ms |     267 | `(anonymous)` | `../node_modules/@babel/preset-env/lib/index.js:1:1`             |
| 24.8% | 159.8ms |     195 | `(anonymous)` | `../node_modules/@babel/preset-env/lib/filter-items.js:1:1`      |
| 24.6% | 158.1ms |     193 | `(anonymous)` | `../node_modules/@babel/preset-env/lib/available-plugins.js:1:1` |
| 21.9% | 140.9ms |     172 | `(anonymous)` | `../node_modules/babel-loader/lib/index.js:1:1`                  |

##### `_walkStatementNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:4959:20`)

|     % |    Time | Samples | Callee                     | Location                                                             |
| ----: | ------: | ------: | -------------------------- | -------------------------------------------------------------------- |
| 95.6% | 566.9ms |     692 | `_walkStatementOfTypeNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4980:26` |
| 25.0% | 148.3ms |     181 | `(anonymous)`              | `<unknown>`                                                          |
|  1.0% |   5.7ms |       7 | `CALL_DELEGATE`            | `../node_modules/tapable/lib/Hook.js:148:23`                         |
|  0.1% |   0.8ms |       1 | `_walkFunctionNode`        | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5924:19` |

##### `_walkStatementsNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:4933:21`)

|      % |    Time | Samples | Callee               | Location                                                             |
| -----: | ------: | ------: | -------------------- | -------------------------------------------------------------------- |
| 100.0% | 593.1ms |     724 | `_walkStatementNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4959:20` |
|   0.8% |   4.9ms |       6 | `fieldCount`         | `../node_modules/webpack/lib/javascript/syntax-parser.js:18090:12`   |

##### `_walkStatementOfTypeNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:4980:26`)

|     % |    Time | Samples | Callee                         | Location                                                             |
| ----: | ------: | ------: | ------------------------------ | -------------------------------------------------------------------- |
| 90.2% | 511.2ms |     624 | `_walkBlockStatementNode`      | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5053:25` |
| 85.7% | 485.8ms |     593 | `_walkFunctionNode`            | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5924:19` |
| 49.3% | 279.4ms |     341 | `_walkIfStatementNode`         | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5249:22` |
| 31.2% | 177.0ms |     216 | `_walkExpressionNode`          | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5313:21` |
| 23.7% | 134.4ms |     164 | `_walkVariableDeclarationNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5654:30` |

##### `_walkFunctionNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:5924:19`)

|     % |    Time | Samples | Callee                | Location                                                             |
| ----: | ------: | ------: | --------------------- | -------------------------------------------------------------------- |
| 96.6% | 509.6ms |     622 | `_walkStatementNode`  | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4959:20` |
|  3.0% |  15.6ms |      19 | `_preWalkScope`       | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3802:15` |
|  1.6% |   8.2ms |      10 | `_walkExpressionNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5313:21` |
|  0.5% |   2.5ms |       3 | `_enterNameNode`      | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5972:16` |
|  0.2% |   0.8ms |       1 | `_detectModeNode`     | `../node_modules/webpack/lib/javascript/JavascriptParser.js:8174:17` |

##### `_walkBlockStatementNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:5053:25`)

|     % |    Time | Samples | Callee                   | Location                                                             |
| ----: | ------: | ------: | ------------------------ | -------------------------------------------------------------------- |
| 97.1% | 496.5ms |     606 | `_walkStatementsNode`    | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4933:21` |
|  4.6% |  23.8ms |      29 | `_blockPreWalkScopeNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4410:24` |
|  0.2% |   0.8ms |       1 | `_enterBlockScope`       | `../node_modules/webpack/lib/javascript/JavascriptParser.js:8047:18` |

##### `fn` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:1681:10`)

|     % |    Time | Samples | Callee        | Location                                                              |
| ----: | ------: | ------: | ------------- | --------------------------------------------------------------------- |
| 98.3% | 465.3ms |     568 | `callPathTap` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1615:21`  |
|  0.2% |   0.8ms |       1 | `(anonymous)` | `../node_modules/webpack/lib/optimize/SideEffectsFlagPlugin.js:818:8` |

##### `callPathTap` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:1615:21`)

|     % |    Time | Samples | Callee         | Location                                                             |
| ----: | ------: | ------: | -------------- | -------------------------------------------------------------------- |
| 99.5% | 462.9ms |     565 | `_withNodeIds` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4003:14` |

##### `runMicrotasks` (`<unknown>`)

|     % |   Time | Samples | Callee            | Location                                                     |
| ----: | -----: | ------: | ----------------- | ------------------------------------------------------------ |
| 24.2% | 78.6ms |      96 | `(anonymous)`     | `../node_modules/html-webpack-plugin/index.js:1454:13`       |
| 20.2% | 65.5ms |      80 | `(anonymous)`     | `<unknown>`                                                  |
| 17.4% | 56.5ms |      69 | `optimize`        | `../node_modules/terser-webpack-plugin/dist/index.js:335:17` |
| 11.1% | 36.0ms |      44 | `processResource` | `../node_modules/webpack/lib/module/NormalModule.js:1572:22` |
| 10.6% | 34.4ms |      42 | `(anonymous)`     | `../node_modules/html-webpack-plugin/index.js:1383:62`       |

##### `processImmediate` (`node:internal/timers:437:28`)

|     % |    Time | Samples | Callee              | Location                                                |
| ----: | ------: | ------: | ------------------- | ------------------------------------------------------- |
| 97.7% | 313.8ms |     383 | `_ensureProcessing` | `../node_modules/webpack/lib/util/AsyncQueue.js:360:19` |
|  2.0% |   6.6ms |       8 | `runNextTicks`      | `node:internal/process/task_queues:63:22`               |

##### `wrapSafe` (`node:internal/modules/cjs/loader:1578:18`)

|     % |   Time | Samples | Callee                        | Location                                           |
| ----: | -----: | ------: | ----------------------------- | -------------------------------------------------- |
| 20.1% | 55.7ms |      68 | `compileFunctionForCJSLoader` | `<unknown>`                                        |
|  0.3% |  0.8ms |       1 | `maybeCacheSourceMap`         | `node:internal/source_map/source_map_cache:153:29` |

##### `resume_` (`node:internal/streams/readable:1254:17`)

|     % |    Time | Samples | Callee          | Location                                 |
| ----: | ------: | ------: | --------------- | ---------------------------------------- |
| 99.4% | 251.5ms |     307 | `flow`          | `node:internal/streams/readable:1280:14` |
|  0.3% |   0.8ms |       1 | `Readable.read` | `node:internal/streams/readable:647:35`  |

##### `flow` (`node:internal/streams/readable:1280:14`)

|     % |    Time | Samples | Callee          | Location                                 |
| ----: | ------: | ------: | --------------- | ---------------------------------------- |
| 92.8% | 233.5ms |     285 | `Readable.read` | `node:internal/streams/readable:647:35`  |
|  0.7% |   1.6ms |       2 | `ondata`        | `node:internal/streams/readable:1007:18` |
|  0.3% |   0.8ms |       1 | `fromList`      | `node:internal/streams/readable:1582:18` |

##### `Readable.read` (`node:internal/streams/readable:647:35`)

|     % |    Time | Samples | Callee     | Location                                 |
| ----: | ------: | ------: | ---------- | ---------------------------------------- |
| 67.2% | 158.1ms |     193 | `emit`     | `node:events:465:44`                     |
| 26.5% |  62.3ms |      76 | `fromList` | `node:internal/streams/readable:1582:18` |

##### `emit` (`node:events:465:44`)

|     % |    Time | Samples | Callee                      | Location                                             |
| ----: | ------: | ------: | --------------------------- | ---------------------------------------------------- |
| 86.6% | 168.8ms |     206 | `ondata`                    | `node:internal/streams/readable:1007:18`             |
|  8.8% |  17.2ms |      21 | `pipeOnDrainFunctionResult` | `node:internal/streams/readable:1070:44`             |
|  0.4% |   0.8ms |       1 | `Readable.resume`           | `node:internal/streams/readable:1227:37`             |
|  0.4% |   0.8ms |       1 | `_onExit`                   | `../node_modules/jest-worker/build/index.js:1277:10` |
|  0.4% |   0.8ms |       1 | `_onMessage`                | `../node_modules/jest-worker/build/index.js:1227:13` |

##### `_next0` (`<unknown>`)

|     % |   Time | Samples | Callee        | Location                                                          |
| ----: | -----: | ------: | ------------- | ----------------------------------------------------------------- |
| 57.1% | 99.1ms |     121 | `(anonymous)` | `../node_modules/enhanced-resolve/lib/NextPlugin.js:28:28`        |
| 32.1% | 55.7ms |      68 | `id`          | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:695:52`     |
|  6.6% | 11.5ms |      14 | `(anonymous)` | `../node_modules/enhanced-resolve/lib/AliasFieldPlugin.js:44:34`  |
|  4.2% |  7.4ms |       9 | `(anonymous)` | `../node_modules/enhanced-resolve/lib/ConditionalPlugin.js:36:35` |
|  3.3% |  5.7ms |       7 | `(anonymous)` | `../node_modules/enhanced-resolve/lib/TryNextPlugin.js:30:31`     |

##### `ondata` (`node:internal/streams/readable:1007:18`)

|     % |    Time | Samples | Callee           | Location                                |
| ----: | ------: | ------: | ---------------- | --------------------------------------- |
| 95.2% | 163.0ms |     199 | `Writable.write` | `node:internal/streams/writable:504:36` |
|  0.5% |   0.8ms |       1 | `_write`         | `node:internal/streams/writable:453:16` |
|  0.5% |   0.8ms |       1 | `noop`           | `node:internal/util/debuglog:57:14`     |
|  0.5% |   0.8ms |       1 | `pause`          | `node:internal/streams/readable:980:17` |

##### `Writable.write` (`node:internal/streams/writable:504:36`)

|     % |    Time | Samples | Callee   | Location                                |
| ----: | ------: | ------: | -------- | --------------------------------------- |
| 95.0% | 154.8ms |     189 | `_write` | `node:internal/streams/writable:453:16` |
|  1.0% |   1.6ms |       2 | `write`  | `node:buffer:635:12`                    |

##### `_write` (`node:internal/streams/writable:453:16`)

|     % |    Time | Samples | Callee          | Location                                |
| ----: | ------: | ------: | --------------- | --------------------------------------- |
| 81.6% | 127.0ms |     155 | `from`          | `node:buffer:298:28`                    |
| 11.1% |  17.2ms |      21 | `writeOrBuffer` | `node:internal/streams/writable:548:23` |

##### `resolveForCJSWithHooks` (`node:internal/modules/cjs/loader:1002:32`)

|     % |    Time | Samples | Callee               | Location                                   |
| ----: | ------: | ------: | -------------------- | ------------------------------------------ |
| 99.4% | 139.3ms |     170 | `defaultResolveImpl` | `node:internal/modules/cjs/loader:1007:30` |

##### `defaultResolveImpl` (`node:internal/modules/cjs/loader:1007:30`)

|     % |    Time | Samples | Callee              | Location                                   |
| ----: | ------: | ------: | ------------------- | ------------------------------------------ |
| 98.8% | 137.6ms |     168 | `(anonymous)`       | `node:internal/modules/cjs/loader:1282:35` |
|  0.6% |   0.8ms |       1 | `trySelfParentPath` | `node:internal/modules/cjs/loader:575:27`  |

##### `_resume` (`<unknown>`)

|     % |    Time | Samples | Callee   | Location    |
| ----: | ------: | ------: | -------- | ----------- |
| 90.6% | 103.2ms |     126 | `_next0` | `<unknown>` |
|  3.6% |   4.1ms |       5 | `_next1` | `<unknown>` |
|  2.2% |   2.5ms |       3 | `_next4` | `<unknown>` |
|  1.4% |   1.6ms |       2 | `_next2` | `<unknown>` |
|  0.7% |   0.8ms |       1 | `_next3` | `<unknown>` |

##### `_next3` (`<unknown>`)

|     % |   Time | Samples | Callee        | Location                                                             |
| ----: | -----: | ------: | ------------- | -------------------------------------------------------------------- |
| 78.7% | 39.3ms |      48 | `id`          | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:695:52`        |
|  9.8% |  4.9ms |       6 | `(anonymous)` | `../node_modules/enhanced-resolve/lib/ExtensionAliasPlugin.js:34:38` |
|  9.8% |  4.9ms |       6 | `(anonymous)` | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47`        |
|  1.6% |  0.8ms |       1 | `id`          | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:675:56`        |

##### `_next2` (`<unknown>`)

|     % |   Time | Samples | Callee        | Location                                                             |
| ----: | -----: | ------: | ------------- | -------------------------------------------------------------------- |
| 46.7% | 22.9ms |      28 | `(anonymous)` | `../node_modules/webpack/lib/Compilation.js:3869:47`                 |
| 21.7% | 10.7ms |      13 | `(anonymous)` | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47`        |
| 10.0% |  4.9ms |       6 | `(anonymous)` | `../node_modules/enhanced-resolve/lib/ExtensionAliasPlugin.js:34:38` |
|  8.3% |  4.1ms |       5 | `(anonymous)` | `../node_modules/enhanced-resolve/lib/JoinRequestPlugin.js:28:35`    |
|  5.0% |  2.5ms |       3 | `id`          | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:695:52`        |

##### `_next1` (`<unknown>`)

|     % |   Time | Samples | Callee        | Location                                                             |
| ----: | -----: | ------: | ------------- | -------------------------------------------------------------------- |
| 39.4% | 10.7ms |      13 | `(anonymous)` | `../node_modules/enhanced-resolve/lib/ExtensionAliasPlugin.js:34:38` |
| 27.3% |  7.4ms |       9 | `(anonymous)` | `../node_modules/webpack/lib/Compilation.js:3869:47`                 |
| 21.2% |  5.7ms |       7 | `(anonymous)` | `../node_modules/enhanced-resolve/lib/RootsPlugin.js:33:29`          |
|  9.1% |  2.5ms |       3 | `(anonymous)` | `../node_modules/enhanced-resolve/lib/AppendPlugin.js:30:30`         |
|  6.1% |  1.6ms |       2 | `(anonymous)` | `../node_modules/enhanced-resolve/lib/JoinRequestPlugin.js:28:35`    |

##### `get File` (`<unknown>`)

|      % |   Time | Samples | Callee           | Location                               |
| -----: | -----: | ------: | ---------------- | -------------------------------------- |
| 100.0% | 17.2ms |      21 | `requireBuiltin` | `node:internal/bootstrap/realm:421:24` |

##### `_next19` (`<unknown>`)

|     % |   Time | Samples | Callee        | Location                                                      |
| ----: | -----: | ------: | ------------- | ------------------------------------------------------------- |
| 65.0% | 10.7ms |      13 | `_next41`     | `<unknown>`                                                   |
| 35.0% |  5.7ms |       7 | `(anonymous)` | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47` |

##### `runInContext` (`<unknown>`)

|      % |   Time | Samples | Callee        | Location           |
| -----: | -----: | ------: | ------------- | ------------------ |
| 100.0% | 16.4ms |      20 | `(anonymous)` | `./index.html:1:1` |

##### `_next4` (`<unknown>`)

|     % |  Time | Samples | Callee        | Location                                                      |
| ----: | ----: | ------: | ------------- | ------------------------------------------------------------- |
| 42.9% | 4.9ms |       6 | `(anonymous)` | `../node_modules/enhanced-resolve/lib/NextPlugin.js:28:28`    |
| 28.6% | 3.3ms |       4 | `(anonymous)` | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47` |
| 21.4% | 2.5ms |       3 | `id`          | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:695:52` |
|  7.1% | 0.8ms |       1 | `id`          | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:675:56` |

##### `_next41` (`<unknown>`)

|      % |   Time | Samples | Callee        | Location                                                      |
| -----: | -----: | ------: | ------------- | ------------------------------------------------------------- |
| 100.0% | 10.7ms |      13 | `(anonymous)` | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47` |

## Hottest call stacks

Call stacks with the most time spent in their leaf frame.

|    % |   Time | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ---: | -----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1.4% | 80.3ms |      98 | `utf8Write` (`node:internal/buffer:1061:39`) ← `write` (`node:buffer:635:12`) ← `fromStringFast` (447:24) ← `fromString` (480:20) ← `from` (298:28) ← `_write` (`node:internal/streams/writable:453:16`) ← `Writable.write` (504:36) ← `ondata` (`node:internal/streams/readable:1007:18`) ← `emit` (`node:events:465:44`) ← `Readable.read` (`node:internal/streams/readable:647:35`) ← `flow` (1280:14) ← `resume_` (1254:17) ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 1.1% | 62.3ms |      76 | `fromList` (`node:internal/streams/readable:1582:18`) ← `Readable.read` (647:35) ← `flow` (1280:14) ← `resume_` (1254:17) ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 0.4% | 22.9ms |      28 | `writeBuffers` ← `writev` (`node:fs:940:16`) ← `writevAll` (`node:internal/fs/streams:451:19`) ← `WriteStream._writev` (497:41) ← `doWrite` (`node:internal/streams/writable:587:17`) ← `clearBuffer` (744:21) ← `onwrite` (615:17) ← `(anonymous)` (`node:internal/fs/streams:482:52`) ← `(anonymous)` (423:48) ← `wrapper` (`node:fs:812:19`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 0.3% | 18.0ms |      22 | `wrapSafe` (`node:internal/modules/cjs/loader:1578:18`) ← `(anonymous)` (1638:37) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/html-minifier-terser/src/htmlminifier.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `postProcessHtml` (`../node_modules/html-webpack-plugin/index.js:817:18`) ← `(anonymous)` (1454:13) ← `runMicrotasks` ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 0.3% | 15.6ms |      19 | `flow` (`node:internal/streams/readable:1280:14`) ← `resume_` (1254:17) ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 0.2% | 13.9ms |      17 | `(anonymous)` ← `utf8Write` (`node:internal/buffer:1061:39`) ← `write` (`node:buffer:635:12`) ← `fromStringFast` (447:24) ← `fromString` (480:20) ← `from` (298:28) ← `_write` (`node:internal/streams/writable:453:16`) ← `Writable.write` (504:36) ← `ondata` (`node:internal/streams/readable:1007:18`) ← `emit` (`node:events:465:44`) ← `Readable.read` (`node:internal/streams/readable:647:35`) ← `flow` (1280:14) ← `resume_` (1254:17) ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 0.2% | 13.1ms |      16 | `Readable.read` (`node:internal/streams/readable:647:35`) ← `flow` (1280:14) ← `resume_` (1254:17) ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 0.2% | 12.3ms |      15 | `process` (`../node_modules/webpack/lib/config/WebpackOptionsApply.js:104:9`) ← `createCompiler` (`../node_modules/webpack/lib/webpack.js:159:24`) ← `create` (282:17) ← `webpack` (281:17) ← `f` (`../node_modules/webpack/lib/index.js:150:12`) ← `createCompiler` (`../node_modules/webpack-cli/lib/webpack-cli.js:1906:25`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 0.2% | 12.3ms |      15 | `wrapSafe` (`node:internal/modules/cjs/loader:1578:18`) ← `(anonymous)` (1638:37) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `parser` (`../node_modules/webpack/lib/html/syntax.js:33:16`) ← `get parser` (63:12) ← `(anonymous)` (`../node_modules/webpack/lib/html/HtmlParser.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/webpack/lib/html/HtmlModulesPlugin.js:49:34`) ← `get` (`../node_modules/webpack/lib/util/lazyModule.js:31:14`) ← `(anonymous)` (`../node_modules/webpack/lib/util/preloadModuleType.js:28:31`) ← `(anonymous)` (27:28) ← `id` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:675:56`) ← `(anonymous)` ← `CALL_ASYNC_DELEGATE` (`../node_modules/tapable/lib/Hook.js:156:29`) ← `_prepareModuleType` (`../node_modules/webpack/lib/module/NormalModuleFactory.js:1958:20`) ← `(anonymous)` (1094:44) ← `(anonymous)` (501:40) ← `(anonymous)` (1194:7) ← `resolveRequestArray` (1813:21) ← `(anonymous)` (973:43) ← `(anonymous)` (501:40) ← `(anonymous)` (1246:8) ← `(anonymous)` (1450:4) ← `finishResolved` (`../node_modules/enhanced-resolve/lib/Resolver.js:1057:26`) ← `(anonymous)` (1146:60) ← `(anonymous)` (1281:50) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/DescriptionFilePlugin.js:90:9`) ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/DescriptionFilePlugin.js:90:9`) ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/ResultPlugin.js:30:59`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/ResultPlugin.js:25:4`) ← `(anonymous)` ← `doResolve` (`../node_modules/enhanced-resolve/lib/Resolver.js:1198:11`) ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/NextPlugin.js:28:28`) ← `_next0` ← `_resume` ← `(anonymous)` ← `finish` (`../node_modules/enhanced-resolve/lib/SymlinkPlugin.js:81:20`) ← `walk` (154:18) ← `(anonymous)` (194:30) ← `runCallbacks` (`../node_modules/enhanced-resolve/lib/CachedInputFileSystem.js:48:22`) ← `(anonymous)` (487:5) ← `(anonymous)` (`node:fs:187:10`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 0.2% | 11.5ms |      14 | `analyzeScope` (`../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:1161:22`) ← `_analyseModule` (`../node_modules/webpack/lib/optimize/ConcatenatedModule.js:3286:16`) ← `codeGeneration` (1922:16) ← `_codeGenerationModule` (`../node_modules/webpack/lib/Compilation.js:4773:23`) ← `(anonymous)` (4680:5) ← `dispatch` (`../node_modules/webpack/lib/util/async.js:109:19`) ← `eachLimit` (98:19) ← `runIteration` (`../node_modules/webpack/lib/Compilation.js:4670:24`) ← `_runCodeGenerationJobs` (4617:24) ← `codeGeneration` (4434:16) ← `(anonymous)` (4202:5) ← `(anonymous)` ← `args.<computed>` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:709:18`) ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 0.2% | 11.5ms |      14 | `findIdentifiers` (`../node_modules/webpack/lib/optimize/ConcatenatedModule.js:153:25`) ← `codeGeneration` (1922:16) ← `_codeGenerationModule` (`../node_modules/webpack/lib/Compilation.js:4773:23`) ← `(anonymous)` (4680:5) ← `dispatch` (`../node_modules/webpack/lib/util/async.js:109:19`) ← `eachLimit` (98:19) ← `runIteration` (`../node_modules/webpack/lib/Compilation.js:4670:24`) ← `_runCodeGenerationJobs` (4617:24) ← `codeGeneration` (4434:16) ← `(anonymous)` (4202:5) ← `(anonymous)` ← `args.<computed>` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:709:18`) ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 0.2% |  9.8ms |      12 | `_pushString` (`../node_modules/chrome-trace-event/dist/trace-event.js:92:16`) ← `(anonymous)` (127:16) ← `end` (117:8) ← `(anonymous)` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47`) ← `(anonymous)` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:1621:3`) ← `_withNodeIds` (4003:14) ← `callPathTap` (1615:21) ← `fn` (1681:10) ← `(anonymous)` ← `_walkStatementNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:4959:20`) ← `_walkStatementsNode` (4933:21) ← `_walkBlockStatementNode` (5053:25) ← `_walkStatementOfTypeNode` (4980:26) ← `_walkStatementNode` (4959:20) ← `_walkFunctionNode` (5924:19) ← `_walkStatementOfTypeNode` (4980:26) ← `_walkStatementNode` (4959:20) ← `_walkStatementsNode` (4933:21) ← `_parseAndWalk` (8729:15) ← `parse` (8692:7) ← `(anonymous)` (`../node_modules/webpack/lib/module/NormalModule.js:1992:38`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/webpack/lib/module/NormalModule.js:1854:67`) ← `finishResult` (1501:24) ← `(anonymous)` (1482:5) ← `(anonymous)` ← `processResult` (`../node_modules/webpack/lib/module/NormalModule.js:1466:25`) ← `(anonymous)` (1652:4) ← `(anonymous)` (`../node_modules/webpack/lib/loaders/LoaderRunner.js:1002:56`) ← `iterateNormalLoaders` (551:30) ← `(anonymous)` (627:55) ← `processResource` (`../node_modules/webpack/lib/module/NormalModule.js:1572:22`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 0.2% |  9.8ms |      12 | `wrapSafe` (`node:internal/modules/cjs/loader:1578:18`) ← `(anonymous)` (1638:37) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `process` (`../node_modules/webpack/lib/config/WebpackOptionsApply.js:104:9`) ← `createCompiler` (`../node_modules/webpack/lib/webpack.js:159:24`) ← `create` (282:17) ← `webpack` (281:17) ← `f` (`../node_modules/webpack/lib/index.js:150:12`) ← `createCompiler` (`../node_modules/webpack-cli/lib/webpack-cli.js:1906:25`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 0.2% |  9.0ms |      11 | `(anonymous)` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47`) ← `(anonymous)` ← `CALL_DELEGATE` (`../node_modules/tapable/lib/Hook.js:148:23`) ← `newCompilation` (`../node_modules/webpack/lib/Compiler.js:1621:16`) ← `(anonymous)` (1665:46) ← `(anonymous)` ← `CALL_ASYNC_DELEGATE` (`../node_modules/tapable/lib/Hook.js:156:29`) ← `compile` (`../node_modules/webpack/lib/Compiler.js:1663:9`) ← `(anonymous)` (752:23) ← `(anonymous)` ← `CALL_ASYNC_DELEGATE` (`../node_modules/tapable/lib/Hook.js:156:29`) ← `readRecords` (`../node_modules/webpack/lib/Compiler.js:1435:13`) ← `(anonymous)` (749:36) ← `(anonymous)` ← `CALL_ASYNC_DELEGATE` (`../node_modules/tapable/lib/Hook.js:156:29`) ← `(anonymous)` (`../node_modules/webpack/lib/Compiler.js:746:41`) ← `(anonymous)` ← `CALL_ASYNC_DELEGATE` (`../node_modules/tapable/lib/Hook.js:156:29`) ← `run` (`../node_modules/webpack/lib/Compiler.js:745:15`) ← `run` (633:5) ← `webpack` (`../node_modules/webpack/lib/webpack.js:281:17`) ← `f` (`../node_modules/webpack/lib/index.js:150:12`) ← `createCompiler` (`../node_modules/webpack-cli/lib/webpack-cli.js:1906:25`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 0.2% |  9.0ms |      11 | `(anonymous)` (`../node_modules/webpack/lib/devtool/SourceMapDevToolPlugin.js:753:9`) ← `each` (`../node_modules/webpack/lib/util/async.js:45:14`) ← `(anonymous)` (`../node_modules/webpack/lib/devtool/SourceMapDevToolPlugin.js:683:7`) ← `done` (`../node_modules/webpack/lib/util/async.js:53:15`) ← `(anonymous)` (18:9) ← `(anonymous)` (`../node_modules/webpack/lib/devtool/SourceMapDevToolPlugin.js:537:9`) ← `(anonymous)` (`../node_modules/webpack/lib/cache/Cache.js:101:59`) ← `(anonymous)` ← `get` (`../node_modules/webpack/lib/cache/Cache.js:98:5`) ← `get` (`../node_modules/webpack/lib/cache/CacheFacade.js:141:5`) ← `(anonymous)` (`../node_modules/webpack/lib/devtool/SourceMapDevToolPlugin.js:499:7`) ← `each` (`../node_modules/webpack/lib/util/async.js:45:14`) ← `(anonymous)` (`../node_modules/webpack/lib/devtool/SourceMapDevToolPlugin.js:457:5`) ← `fn` (`../node_modules/webpack/lib/Compilation.js:874:12`) ← `id` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:695:52`) ← `id` (695:52) ← `_next3` ← `(anonymous)` ← `runMicrotasks` ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 0.2% |  9.0ms |      11 | `FastBuffer` (`node:internal/buffer:960:14`) ← `createUnsafeBuffer` (1094:28) ← `createPool` (`node:buffer:155:20`) ← `fromStringFast` (447:24) ← `fromString` (480:20) ← `from` (298:28) ← `_write` (`node:internal/streams/writable:453:16`) ← `Writable.write` (504:36) ← `ondata` (`node:internal/streams/readable:1007:18`) ← `emit` (`node:events:465:44`) ← `Readable.read` (`node:internal/streams/readable:647:35`) ← `flow` (1280:14) ← `resume_` (1254:17) ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 0.2% |  9.0ms |      11 | `wrapSafe` (`node:internal/modules/cjs/loader:1578:18`) ← `(anonymous)` (1638:37) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/@babel/template/lib/parse.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/@babel/template/lib/string.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/@babel/template/lib/builder.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/@babel/template/lib/index.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/@babel/helper-wrap-function/lib/index.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/@babel/helper-remap-async-to-generator/lib/index.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/@babel/plugin-transform-async-generator-functions/lib/index.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/@babel/preset-env/lib/available-plugins.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/@babel/preset-env/lib/filter-items.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/@babel/preset-env/lib/index.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `Object.defineProperty.value` (`../node_modules/@babel/core/lib/errors/rewrite-stack-trace.js:54:41`) ← `loadCjsDefault` (`../node_modules/@babel/core/lib/config/files/module-types.js:49:24`) ← `loadCodeDefault` (91:26) ← `requireModule` (`../node_modules/@babel/core/lib/config/files/plugins.js:204:24`) ← `loadPreset` (64:21) ← `createDescriptor` (`../node_modules/@babel/core/lib/config/config-descriptors.js:110:27`) ← `step` (`../node_modules/gensync/index.js:258:17`) ← `evaluateAsync` (257:23) ← `(anonymous)` (43:23) ← `async` (33:22) ← `(anonymous)` (206:52) ← `createDescriptors` (`../node_modules/@babel/core/lib/config/config-descriptors.js:101:28`) ← `createPresetDescriptors` (95:34) ← `(anonymous)` (56:93) ← `(anonymous)` (`../node_modules/@babel/core/lib/gensync-utils/async.js:20:43`) ← `step` (`../node_modules/gensync/index.js:258:17`) ← `evaluateAsync` (257:23) ← `errback` (96:22) ← `errback` (`../node_modules/@babel/core/lib/gensync-utils/async.js:63:21`) ← `async` (`../node_modules/gensync/index.js:184:20`) ← `(anonymous)` (206:52) ← `cachedFunction` (`../node_modules/@babel/core/lib/config/caching.js:42:34`) ← `mergeChainOpts` (`../node_modules/@babel/core/lib/config/config-chain.js:343:25`) ← `chainWalker` (256:31) ← `buildRootChain` (53:25) ← `loadPrivatePartialConfig` (`../node_modules/@babel/core/lib/config/partial.js:47:35`) ← `loadPartialConfig` (105:28) ← `step` (`../node_modules/gensync/index.js:258:17`) ← `evaluateAsync` (257:23) ← `(anonymous)` (92:26) ← `async` (91:20) ← `Object.defineProperty.value` (`../node_modules/@babel/core/lib/errors/rewrite-stack-trace.js:45:41`) ← `loadPartialConfigAsync` (`../node_modules/@babel/core/lib/config/index.js:33:32`) ← `loader` (`../node_modules/babel-loader/lib/index.js:109:22`) ← `webpackLoader` (91:34) ← `LOADER_EXECUTION` (`../node_modules/webpack/lib/loaders/LoaderRunner.js:479:44`) ← `runSyncOrAsync` (430:24) ← `iterateNormalLoaders` (551:30) ← `(anonymous)` (627:55) ← `processResource` (`../node_modules/webpack/lib/module/NormalModule.js:1572:22`) |
| 0.2% |  9.0ms |      11 | `wrapSafe` (`node:internal/modules/cjs/loader:1578:18`) ← `(anonymous)` (1638:37) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `152` (`./index.html:6:1`) ← `__webpack_require__` (30:39) ← `(anonymous)` (2:11) ← `(anonymous)` (1:1) ← `runInContext` ← `runInContext` (`node:vm:140:15`) ← `evaluateCompilationResult` (`../node_modules/html-webpack-plugin/index.js:618:28`) ← `(anonymous)` (1383:62) ← `runMicrotasks` ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 0.1% |  8.2ms |      10 | `_write` (`node:internal/streams/writable:453:16`) ← `Writable.write` (504:36) ← `ondata` (`node:internal/streams/readable:1007:18`) ← `emit` (`node:events:465:44`) ← `Readable.read` (`node:internal/streams/readable:647:35`) ← `flow` (1280:14) ← `resume_` (1254:17) ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 0.1% |  8.2ms |      10 | `asBool` (`../node_modules/webpack/lib/javascript/BasicEvaluatedExpression.js:600:8`) ← `handleStrictEqualityComparison` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:1037:40`) ← `(anonymous)` (2648:5) ← `(anonymous)` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47`) ← `(anonymous)` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:1527:4`) ← `(anonymous)` ← `_evaluateNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:8552:15`) ← `evaluateExpression` (8408:20) ← `(anonymous)` (`../node_modules/webpack/lib/javascript/ConstPlugin.js:429:7`) ← `(anonymous)` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47`) ← `(anonymous)` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:1621:3`) ← `_withNodeIds` (4003:14) ← `callPathTap` (1615:21) ← `fn` (1681:10) ← `(anonymous)` ← `_callNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:6491:11`) ← `_walkLogicalExpressionNode` (5472:28) ← `_walkExpressionNode` (5313:21) ← `_walkIfStatementNode` (5249:22) ← `_walkStatementOfTypeNode` (4980:26) ← `_walkStatementNode` (4959:20) ← `_walkStatementsNode` (4933:21) ← `_walkBlockStatementNode` (5053:25) ← `_walkStatementOfTypeNode` (4980:26) ← `_walkStatementNode` (4959:20) ← `_walkFunctionNode` (5924:19) ← `_walkStatementOfTypeNode` (4980:26) ← `_walkStatementNode` (4959:20) ← `_walkStatementsNode` (4933:21) ← `_walkBlockStatementNode` (5053:25) ← `_walkStatementOfTypeNode` (4980:26) ← `_walkStatementNode` (4959:20) ← `_walkFunctionNode` (5924:19) ← `_walkStatementOfTypeNode` (4980:26) ← `_walkStatementNode` (4959:20) ← `_walkStatementsNode` (4933:21) ← `_parseAndWalk` (8729:15) ← `parse` (8692:7) ← `(anonymous)` (`../node_modules/webpack/lib/module/NormalModule.js:1992:38`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/webpack/lib/module/NormalModule.js:1854:67`) ← `finishResult` (1501:24) ← `(anonymous)` (1482:5) ← `(anonymous)` ← `processResult` (`../node_modules/webpack/lib/module/NormalModule.js:1466:25`) ← `(anonymous)` (1652:4) ← `(anonymous)` (`../node_modules/webpack/lib/loaders/LoaderRunner.js:1002:56`) ← `iterateNormalLoaders` (551:30) ← `(anonymous)` (627:55) ← `processResource` (`../node_modules/webpack/lib/module/NormalModule.js:1572:22`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
