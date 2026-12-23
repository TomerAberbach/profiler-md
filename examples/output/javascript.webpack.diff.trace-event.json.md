# Trace diff

Recorded 163,185 → 163,264 events (+79, ~0%) over 6.30s → 5.56s (-732.33ms, -11.6%).

Paths starting with `./` or `../` are relative to `/src/todomvc/examples/react/public/`.

| Category    | Change |     Delta |             % |              Time |           Count |
| ----------- | -----: | --------: | ------------: | ----------------: | --------------: |
| Compilation | -13.2% | -763.51ms | 91.7% → 90.0% |     5.77s → 5.01s | 73,412 → 73,446 |
| Parsing     |  -9.2% |  -26.63ms |   4.6% → 4.7% | 288.8ms → 262.1ms | 89,773 → 89,818 |

## Threads

Threads with the largest change in time in spans.

| Change |     Delta |             % |          Time |             Count | Thread      |
| -----: | --------: | ------------: | ------------: | ----------------: | ----------- |
| -13.0% | -790.15ms | 96.2% → 94.7% | 6.06s → 5.27s | 163,093 → 163,174 | `(unnamed)` |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

#### Regressions

Thread spans with the largest increase in time, excluding child spans. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |     Delta |            % |              Time |           Count |            Mean |              Max | Span                              |
| ------: | --------: | -----------: | ----------------: | --------------: | --------------: | ---------------: | --------------------------------- |
| +174.5% | +337.74ms |  3.1% → 9.6% | 193.6ms → 531.3ms |         32 → 34 |  6.0ms → 15.6ms | 63.4ms → 324.4ms | `NormalModuleFactory`             |
|  +57.0% |  +20.93ms |  0.6% → 1.0% |   36.7ms → 57.7ms |       122 → 127 |   0.3ms → 0.5ms |  27.3ms → 44.7ms | `HtmlModulesPlugin`               |
|  +23.1% |   +6.93ms |  0.5% → 0.7% |   30.0ms → 36.9ms |   7,754 → 7,739 |   3.9µs → 4.8µs |    4.9ms → 6.1ms | `ESMImportDependencyParserPlugin` |
| +103.8% |   +6.48ms |  0.1% → 0.2% |    6.2ms → 12.7ms |           3,770 |   1.7µs → 3.4µs |    0.9ms → 5.6ms | `APIPlugin`                       |
| +588.6% |   +5.49ms | <0.1% → 0.1% |     0.9ms → 6.4ms |               2 |   0.5ms → 3.2ms |    0.8ms → 6.2ms | `CleanPlugin`                     |
|   +7.6% |   +2.69ms |  0.6% → 0.7% |   35.3ms → 37.9ms | 20,053 → 20,061 |   1.8µs → 1.9µs |    5.2ms → 7.1ms | `SideEffectsFlagPlugin`           |
|  +38.3% |   +2.23ms |         0.1% |     5.8ms → 8.0ms |           3,803 |   1.5µs → 2.1µs |    0.2ms → 0.7ms | `CompatibilityPlugin`             |
|   +2.7% |   +2.02ms |  1.2% → 1.4% |   74.1ms → 76.1ms | 27,829 → 27,837 |           2.7µs |   10.0ms → 7.3ms | `InnerGraphPlugin`                |
|  +42.3% |   +1.96ms |         0.1% |     4.6ms → 6.6ms |             299 | 15.5µs → 22.1µs |    2.2ms → 2.8ms | `DefinePlugin`                    |
|  +14.6% |   +1.64ms |         0.2% |   11.3ms → 12.9ms |       137 → 141 |           0.1ms |    1.3ms → 1.7ms | `JavascriptModulesPlugin`         |
|  +44.5% |   +0.98ms | <0.1% → 0.1% |     2.2ms → 3.2ms |   1,365 → 1,425 |   1.6µs → 2.2µs |    0.3ms → 0.5ms | `CommonJsImportsParserPlugin`     |
|  +55.6% |   +0.97ms |        <0.1% |     1.7ms → 2.7ms |              73 | 23.8µs → 37.1µs |    0.5ms → 0.9ms | `RuntimePlugin`                   |
|   +6.9% |   +0.96ms |  0.2% → 0.3% |   13.9ms → 14.9ms |               4 |   3.5ms → 3.7ms |  11.2ms → 13.4ms | `FlagDependencyExportsPlugin`     |
|   +8.5% |   +0.75ms |  0.1% → 0.2% |     8.8ms → 9.5ms |   6,423 → 6,431 |   1.4µs → 1.5µs |    1.4ms → 1.0ms | `ImportMetaPlugin`                |
|  +39.4% |   +0.72ms |        <0.1% |     1.8ms → 2.5ms |              72 | 25.2µs → 35.2µs |    0.4ms → 0.8ms | `URLParserPlugin`                 |
| +162.5% |   +0.56ms |        <0.1% |     0.3ms → 0.9ms |              12 |  28.7µs → 0.1ms |    0.1ms → 0.5ms | `ChunkPrefetchPreloadPlugin`      |
|  +81.9% |   +0.52ms |        <0.1% |     0.6ms → 1.1ms |               7 |   0.1ms → 0.2ms |    0.3ms → 0.8ms | `ResourceHintPlugin`              |
|  +48.2% |   +0.49ms |        <0.1% |     1.0ms → 1.5ms |              35 | 29.3µs → 43.4µs |    0.2ms → 0.5ms | `ESMDetectionParserPlugin`        |
| +137.6% |   +0.41ms |        <0.1% |     0.3ms → 0.7ms |             171 |   1.7µs → 4.1µs |    0.1ms → 0.5ms | `ESMTopLevelThisParserPlugin`     |
|  +47.2% |   +0.27ms |        <0.1% |     0.6ms → 0.9ms |               8 |           0.1ms |    0.2ms → 0.3ms | `AMDPlugin`                       |

##### Compilation

|  Change |     Delta |            % |              Time |           Count |            Mean |              Max | Span                          |
| ------: | --------: | -----------: | ----------------: | --------------: | --------------: | ---------------: | ----------------------------- |
| +174.5% | +337.74ms |  3.1% → 9.6% | 193.6ms → 531.3ms |         32 → 34 |  6.0ms → 15.6ms | 63.4ms → 324.4ms | `NormalModuleFactory`         |
|  +57.0% |  +20.93ms |  0.6% → 1.0% |   36.7ms → 57.7ms |       122 → 127 |   0.3ms → 0.5ms |  27.3ms → 44.7ms | `HtmlModulesPlugin`           |
| +103.8% |   +6.48ms |  0.1% → 0.2% |    6.2ms → 12.7ms |           3,770 |   1.7µs → 3.4µs |    0.9ms → 5.6ms | `APIPlugin`                   |
| +588.6% |   +5.49ms | <0.1% → 0.1% |     0.9ms → 6.4ms |               2 |   0.5ms → 3.2ms |    0.8ms → 6.2ms | `CleanPlugin`                 |
|   +7.6% |   +2.69ms |  0.6% → 0.7% |   35.3ms → 37.9ms | 20,053 → 20,061 |   1.8µs → 1.9µs |    5.2ms → 7.1ms | `SideEffectsFlagPlugin`       |
|  +38.3% |   +2.23ms |         0.1% |     5.8ms → 8.0ms |           3,803 |   1.5µs → 2.1µs |    0.2ms → 0.7ms | `CompatibilityPlugin`         |
|   +2.7% |   +2.02ms |  1.2% → 1.4% |   74.1ms → 76.1ms | 27,829 → 27,837 |           2.7µs |   10.0ms → 7.3ms | `InnerGraphPlugin`            |
|  +42.3% |   +1.96ms |         0.1% |     4.6ms → 6.6ms |             299 | 15.5µs → 22.1µs |    2.2ms → 2.8ms | `DefinePlugin`                |
|  +14.6% |   +1.64ms |         0.2% |   11.3ms → 12.9ms |       137 → 141 |           0.1ms |    1.3ms → 1.7ms | `JavascriptModulesPlugin`     |
|  +55.6% |   +0.97ms |        <0.1% |     1.7ms → 2.7ms |              73 | 23.8µs → 37.1µs |    0.5ms → 0.9ms | `RuntimePlugin`               |
|   +6.9% |   +0.96ms |  0.2% → 0.3% |   13.9ms → 14.9ms |               4 |   3.5ms → 3.7ms |  11.2ms → 13.4ms | `FlagDependencyExportsPlugin` |
|   +8.5% |   +0.75ms |  0.1% → 0.2% |     8.8ms → 9.5ms |   6,423 → 6,431 |   1.4µs → 1.5µs |    1.4ms → 1.0ms | `ImportMetaPlugin`            |
| +162.5% |   +0.56ms |        <0.1% |     0.3ms → 0.9ms |              12 |  28.7µs → 0.1ms |    0.1ms → 0.5ms | `ChunkPrefetchPreloadPlugin`  |
|  +81.9% |   +0.52ms |        <0.1% |     0.6ms → 1.1ms |               7 |   0.1ms → 0.2ms |    0.3ms → 0.8ms | `ResourceHintPlugin`          |
|  +47.2% |   +0.27ms |        <0.1% |     0.6ms → 0.9ms |               8 |           0.1ms |    0.2ms → 0.3ms | `AMDPlugin`                   |
|  +38.2% |   +0.16ms |        <0.1% |     0.4ms → 0.6ms |           7 → 9 |           0.1ms |            0.2ms | `ImportPlugin`                |
|  +11.0% |   +0.09ms |        <0.1% |     0.8ms → 0.9ms |               3 |           0.3ms |            0.5ms | `WorkerAndWorkletPlugin`      |
|  +16.6% |   +0.08ms |        <0.1% |             0.5ms |               1 |           0.5ms |            0.5ms | `EntryOptionPlugin`           |
|  +30.8% |   +0.07ms |        <0.1% |     0.2ms → 0.3ms |               6 |  39.0µs → 0.1ms |    0.1ms → 0.2ms | `URLPlugin`                   |
|  +17.5% |   +0.06ms |        <0.1% |     0.3ms → 0.4ms |               6 |           0.1ms |            0.2ms | `ImportMetaContextPlugin`     |

##### Parsing

|  Change |    Delta |            % |            Time |         Count |            Mean |           Max | Span                              |
| ------: | -------: | -----------: | --------------: | ------------: | --------------: | ------------: | --------------------------------- |
|  +23.1% |  +6.93ms |  0.5% → 0.7% | 30.0ms → 36.9ms | 7,754 → 7,739 |   3.9µs → 4.8µs | 4.9ms → 6.1ms | `ESMImportDependencyParserPlugin` |
|  +44.5% |  +0.98ms | <0.1% → 0.1% |   2.2ms → 3.2ms | 1,365 → 1,425 |   1.6µs → 2.2µs | 0.3ms → 0.5ms | `CommonJsImportsParserPlugin`     |
|  +39.4% |  +0.72ms |        <0.1% |   1.8ms → 2.5ms |            72 | 25.2µs → 35.2µs | 0.4ms → 0.8ms | `URLParserPlugin`                 |
|  +48.2% |  +0.49ms |        <0.1% |   1.0ms → 1.5ms |            35 | 29.3µs → 43.4µs | 0.2ms → 0.5ms | `ESMDetectionParserPlugin`        |
| +137.6% |  +0.41ms |        <0.1% |   0.3ms → 0.7ms |           171 |   1.7µs → 4.1µs | 0.1ms → 0.5ms | `ESMTopLevelThisParserPlugin`     |
|  +14.5% |  +0.07ms |        <0.1% |           0.5ms |             1 |           0.5ms |         0.5ms | `AMDDefineDependencyParserPlugin` |
|   +0.2% | +42.00µs |  0.3% → 0.4% | 19.9ms → 20.0ms |        16,079 |           1.2µs | 2.3ms → 0.8ms | `ESMExportDependencyParserPlugin` |

#### Improvements

Thread spans with the largest decrease in time, excluding child spans. Categories account for at least 1.0% of self time on the base or the current side.

| Change |     Delta |             % |              Time |  Count |              Mean |               Max | Span                          |
| -----: | --------: | ------------: | ----------------: | -----: | ----------------: | ----------------: | ----------------------------- |
| -16.0% | -503.30ms | 49.8% → 47.4% |     3.14s → 2.63s |     14 | 224.2ms → 188.2ms |     3.13s → 2.63s | `TerserPlugin`                |
| -37.6% | -494.05ms | 20.9% → 14.8% |   1.32s → 821.7ms |      3 | 438.6ms → 273.9ms |   1.32s → 821.6ms | `EntryPlugin`                 |
|  -8.1% |  -48.27ms |   9.4% → 9.8% | 593.9ms → 545.6ms |     10 |   59.4ms → 54.6ms | 593.0ms → 545.0ms | `CssMinimizerPlugin`          |
| -15.5% |  -33.92ms |   3.5% → 3.3% | 218.8ms → 184.8ms | 60,953 |     3.6µs → 3.0µs |   16.5ms → 10.6ms | `JavascriptParser`            |
| -21.7% |  -27.19ms |   2.0% → 1.8% |  125.0ms → 97.8ms |      5 |   25.0ms → 19.6ms |  124.4ms → 97.5ms | `HtmlWebpackPlugin`           |
| -39.4% |  -18.25ms |   0.7% → 0.5% |   46.3ms → 28.0ms |     10 |     4.6ms → 2.8ms |   44.7ms → 26.9ms | `SourceMapDevToolPlugin`      |
| -71.8% |  -12.49ms |   0.3% → 0.1% |    17.4ms → 4.9ms |      4 |     4.3ms → 1.2ms |    16.4ms → 3.8ms | `FlagDependencyUsagePlugin`   |
| -72.4% |   -8.65ms |   0.2% → 0.1% |    11.9ms → 3.3ms |     61 |     0.2ms → 0.1ms |    10.6ms → 1.9ms | `AssetModulesPlugin`          |
| -31.4% |   -8.22ms |   0.4% → 0.3% |   26.1ms → 17.9ms |      3 |     8.7ms → 6.0ms |   26.0ms → 17.8ms | `CopyPlugin`                  |
| -71.8% |   -4.83ms |  0.1% → <0.1% |     6.7ms → 1.9ms |      6 |     1.1ms → 0.3ms |     5.9ms → 0.9ms | `ESMModulesPlugin`            |
| -63.9% |   -4.77ms |  0.1% → <0.1% |     7.5ms → 2.7ms |     41 |     0.2ms → 0.1ms |     5.3ms → 1.6ms | `UseStrictPlugin`             |
| -56.1% |   -3.93ms |          0.1% |     7.0ms → 3.1ms |      2 |     3.5ms → 1.5ms |     6.5ms → 2.5ms | `SplitChunksPlugin`           |
| -92.5% |   -3.73ms |  0.1% → <0.1% |     4.0ms → 0.3ms |      4 |     1.0ms → 0.1ms |     3.9ms → 0.2ms | `WasmFinalizeExportsPlugin`   |
| -80.9% |   -3.23ms |  0.1% → <0.1% |     4.0ms → 0.8ms |      7 |     0.6ms → 0.1ms |     3.6ms → 0.3ms | `NodeStuffPlugin`             |
| -17.0% |   -1.50ms |          0.1% |     8.8ms → 7.3ms |      4 |     2.2ms → 1.8ms |     7.7ms → 6.2ms | `ModuleConcatenationPlugin`   |
| -47.6% |   -1.28ms |         <0.1% |     2.7ms → 1.4ms |      6 |     0.4ms → 0.2ms |     2.3ms → 1.0ms | `CircularModulesPlugin`       |
| -18.7% |   -1.21ms |          0.1% |     6.5ms → 5.3ms |  2,941 |     2.2µs → 1.8µs |     1.7ms → 0.6ms | `ImportParserPlugin`          |
| -45.0% |   -1.16ms |         <0.1% |     2.6ms → 1.4ms |      6 |     0.4ms → 0.2ms |     1.5ms → 0.6ms | `AssignLibraryPlugin`         |
|  -3.3% |   -0.85ms |          0.4% |   25.7ms → 24.8ms |  7,150 |     3.6µs → 3.5µs |     3.7ms → 1.7ms | `ConstPlugin`                 |
| -73.2% |   -0.80ms |         <0.1% |     1.1ms → 0.3ms |      4 |     0.3ms → 0.1ms |     1.0ms → 0.1ms | `EnsureChunkConditionsPlugin` |

##### Compilation

| Change |     Delta |             % |              Time | Count |              Mean |               Max | Span                          |
| -----: | --------: | ------------: | ----------------: | ----: | ----------------: | ----------------: | ----------------------------- |
| -16.0% | -503.30ms | 49.8% → 47.4% |     3.14s → 2.63s |    14 | 224.2ms → 188.2ms |     3.13s → 2.63s | `TerserPlugin`                |
| -37.6% | -494.05ms | 20.9% → 14.8% |   1.32s → 821.7ms |     3 | 438.6ms → 273.9ms |   1.32s → 821.6ms | `EntryPlugin`                 |
|  -8.1% |  -48.27ms |   9.4% → 9.8% | 593.9ms → 545.6ms |    10 |   59.4ms → 54.6ms | 593.0ms → 545.0ms | `CssMinimizerPlugin`          |
| -21.7% |  -27.19ms |   2.0% → 1.8% |  125.0ms → 97.8ms |     5 |   25.0ms → 19.6ms |  124.4ms → 97.5ms | `HtmlWebpackPlugin`           |
| -39.4% |  -18.25ms |   0.7% → 0.5% |   46.3ms → 28.0ms |    10 |     4.6ms → 2.8ms |   44.7ms → 26.9ms | `SourceMapDevToolPlugin`      |
| -71.8% |  -12.49ms |   0.3% → 0.1% |    17.4ms → 4.9ms |     4 |     4.3ms → 1.2ms |    16.4ms → 3.8ms | `FlagDependencyUsagePlugin`   |
| -72.4% |   -8.65ms |   0.2% → 0.1% |    11.9ms → 3.3ms |    61 |     0.2ms → 0.1ms |    10.6ms → 1.9ms | `AssetModulesPlugin`          |
| -31.4% |   -8.22ms |   0.4% → 0.3% |   26.1ms → 17.9ms |     3 |     8.7ms → 6.0ms |   26.0ms → 17.8ms | `CopyPlugin`                  |
| -71.8% |   -4.83ms |  0.1% → <0.1% |     6.7ms → 1.9ms |     6 |     1.1ms → 0.3ms |     5.9ms → 0.9ms | `ESMModulesPlugin`            |
| -63.9% |   -4.77ms |  0.1% → <0.1% |     7.5ms → 2.7ms |    41 |     0.2ms → 0.1ms |     5.3ms → 1.6ms | `UseStrictPlugin`             |
| -56.1% |   -3.93ms |          0.1% |     7.0ms → 3.1ms |     2 |     3.5ms → 1.5ms |     6.5ms → 2.5ms | `SplitChunksPlugin`           |
| -92.5% |   -3.73ms |  0.1% → <0.1% |     4.0ms → 0.3ms |     4 |     1.0ms → 0.1ms |     3.9ms → 0.2ms | `WasmFinalizeExportsPlugin`   |
| -80.9% |   -3.23ms |  0.1% → <0.1% |     4.0ms → 0.8ms |     7 |     0.6ms → 0.1ms |     3.6ms → 0.3ms | `NodeStuffPlugin`             |
| -17.0% |   -1.50ms |          0.1% |     8.8ms → 7.3ms |     4 |     2.2ms → 1.8ms |     7.7ms → 6.2ms | `ModuleConcatenationPlugin`   |
| -47.6% |   -1.28ms |         <0.1% |     2.7ms → 1.4ms |     6 |     0.4ms → 0.2ms |     2.3ms → 1.0ms | `CircularModulesPlugin`       |
| -45.0% |   -1.16ms |         <0.1% |     2.6ms → 1.4ms |     6 |     0.4ms → 0.2ms |     1.5ms → 0.6ms | `AssignLibraryPlugin`         |
|  -3.3% |   -0.85ms |          0.4% |   25.7ms → 24.8ms | 7,150 |     3.6µs → 3.5µs |     3.7ms → 1.7ms | `ConstPlugin`                 |
| -73.2% |   -0.80ms |         <0.1% |     1.1ms → 0.3ms |     4 |     0.3ms → 0.1ms |     1.0ms → 0.1ms | `EnsureChunkConditionsPlugin` |
| -29.9% |   -0.62ms |         <0.1% |     2.1ms → 1.4ms |    62 |   33.3µs → 23.4µs |             0.4ms | `ExternalModuleFactoryPlugin` |
| -64.4% |   -0.49ms |         <0.1% |     0.8ms → 0.3ms |     5 |     0.2ms → 0.1ms |     0.5ms → 0.1ms | `DataUriPlugin`               |

##### Parsing

| Change |    Delta |           % |              Time |  Count |            Mean |             Max | Span                                      |
| -----: | -------: | ----------: | ----------------: | -----: | --------------: | --------------: | ----------------------------------------- |
| -15.5% | -33.92ms | 3.5% → 3.3% | 218.8ms → 184.8ms | 60,953 |   3.6µs → 3.0µs | 16.5ms → 10.6ms | `JavascriptParser`                        |
| -18.7% |  -1.21ms |        0.1% |     6.5ms → 5.3ms |  2,941 |   2.2µs → 1.8µs |   1.7ms → 0.6ms | `ImportParserPlugin`                      |
| -10.1% |  -0.75ms |        0.1% |     7.4ms → 6.6ms |    398 | 18.6µs → 16.7µs |   1.0ms → 0.6ms | `CommonJsExportsParserPlugin`             |
| -90.7% |  -0.39ms |       <0.1% |    0.4ms → 40.0µs |      4 |  0.1ms → 10.0µs |  0.4ms → 29.0µs | `AMDRequireDependenciesBlockParserPlugin` |

#### Parents

Parent spans with the largest change in contribution to each span's self time.

##### `NormalModuleFactory`

|  Change |     Delta |             % |              Time |   Count |           Mean |              Max | Parent                |
| ------: | --------: | ------------: | ----------------: | ------: | -------------: | ---------------: | --------------------- |
| +175.0% | +337.77ms | 99.7% → 99.9% | 193.0ms → 530.8ms | 24 → 25 | 8.0ms → 21.2ms | 63.4ms → 324.4ms | `NormalModuleFactory` |
|   -5.9% |  -36.00µs |   0.3% → 0.1% |             0.6ms |   8 → 9 |          0.1ms |            0.3ms | `EntryPlugin`         |

##### `HtmlModulesPlugin`

| Change |    Delta |             % |            Time |   Count |          Mean |             Max | Parent                |
| -----: | -------: | ------------: | --------------: | ------: | ------------: | --------------: | --------------------- |
| +58.8% | +20.86ms | 96.5% → 97.6% | 35.5ms → 56.3ms | 40 → 51 | 0.9ms → 1.1ms | 27.3ms → 44.7ms | `NormalModuleFactory` |
| -27.5% |  -0.12ms |   1.2% → 0.5% |   0.4ms → 0.3ms | 72 → 62 | 6.0µs → 5.0µs | 48.0µs → 47.0µs | `EntryPlugin`         |
| -17.8% |  -0.08ms |   1.2% → 0.6% |           0.4ms |   2 → 4 | 0.2ms → 0.1ms |   0.4ms → 0.3ms | `HtmlModulesPlugin`   |

##### `ESMImportDependencyParserPlugin`

|   Change |    Delta |             % |            Time |         Count |          Mean |           Max | Parent                            |
| -------: | -------: | ------------: | --------------: | ------------: | ------------: | ------------: | --------------------------------- |
| +3622.0% | +12.35ms |  1.1% → 34.4% |  0.3ms → 12.7ms |   108 → 4,164 | 3.2µs → 3.0µs | 0.1ms → 6.1ms | `NormalModuleFactory`             |
|   -22.4% |  -5.20ms | 77.3% → 48.7% | 23.2ms → 18.0ms | 6,605 → 2,549 | 3.5µs → 7.1µs | 4.9ms → 2.7ms | `EntryPlugin`                     |
|   -10.8% |  -0.43ms |  13.3% → 9.6% |   4.0ms → 3.6ms |           422 | 9.5µs → 8.4µs | 0.4ms → 0.3ms | `ESMImportDependencyParserPlugin` |
|    +8.6% |  +0.20ms |   7.8% → 6.8% |   2.3ms → 2.5ms |     458 → 427 | 5.1µs → 5.9µs | 0.6ms → 0.4ms | `InnerGraphPlugin`                |
|  +650.0% | +13.00µs |         <0.1% |  2.0µs → 15.0µs |        1 → 17 | 2.0µs → 0.9µs | 2.0µs → 1.0µs | `SideEffectsFlagPlugin`           |

##### `APIPlugin`

|  Change |   Delta |             % |            Time |         Count |           Mean |           Max | Parent                            |
| ------: | ------: | ------------: | --------------: | ------------: | -------------: | ------------: | --------------------------------- |
| +540.0% | +8.34ms | 24.7% → 77.6% |   1.5ms → 9.9ms |    82 → 1,651 | 18.8µs → 6.0µs | 0.9ms → 5.6ms | `NormalModuleFactory`             |
|  -47.2% | -1.97ms | 66.6% → 17.3% |   4.2ms → 2.2ms | 3,475 → 1,906 |          1.2µs |         0.3ms | `EntryPlugin`                     |
|  +43.1% | +0.06ms |   2.2% → 1.5% |   0.1ms → 0.2ms |             1 |  0.1ms → 0.2ms | 0.1ms → 0.2ms | `HtmlModulesPlugin`               |
|  -24.3% | -9.00µs |   0.6% → 0.2% | 37.0µs → 28.0µs |            44 |  0.8µs → 0.6µs | 3.0µs → 1.0µs | `CommonJsExportsParserPlugin`     |
|   +5.6% | +5.00µs |   1.4% → 0.7% |           0.1ms |           101 |          0.9µs | 2.0µs → 5.0µs | `ESMImportDependencyParserPlugin` |

##### `SideEffectsFlagPlugin`

|  Change |    Delta |             % |            Time |          Count |          Mean |             Max | Parent                            |
| ------: | -------: | ------------: | --------------: | -------------: | ------------: | --------------: | --------------------------------- |
| +460.2% | +12.46ms |  7.7% → 40.0% |  2.7ms → 15.2ms |    449 → 9,530 | 6.0µs → 1.6µs |   0.3ms → 1.8ms | `NormalModuleFactory`             |
|  -28.5% |  -7.78ms | 77.3% → 51.3% | 27.2ms → 19.5ms | 17,913 → 8,832 | 1.5µs → 2.2µs |   5.2ms → 7.1ms | `EntryPlugin`                     |
|  -31.7% |  -0.32ms |   2.8% → 1.8% |   1.0ms → 0.7ms |            668 | 1.5µs → 1.0µs |  0.2ms → 31.0µs | `InnerGraphPlugin`                |
|  +18.5% |  +0.11ms |   1.7% → 1.8% |   0.6ms → 0.7ms |            701 | 0.8µs → 1.0µs | 11.0µs → 12.0µs | `ESMImportDependencyParserPlugin` |
|  -26.6% |  -0.07ms |   0.8% → 0.5% |   0.3ms → 0.2ms |            294 | 0.9µs → 0.7µs |  18.0µs → 2.0µs | `CommonJsExportsParserPlugin`     |

##### `CompatibilityPlugin`

|  Change |   Delta |             % |            Time |         Count |           Mean |            Max | Parent                        |
| ------: | ------: | ------------: | --------------: | ------------: | -------------: | -------------: | ----------------------------- |
| +520.2% | +3.25ms | 10.8% → 48.3% |   0.6ms → 3.9ms |    88 → 1,659 |  7.1µs → 2.3µs |  0.1ms → 0.7ms | `NormalModuleFactory`         |
|  -23.0% | -1.08ms | 80.7% → 44.9% |   4.7ms → 3.6ms | 3,500 → 1,929 |  1.3µs → 1.9µs |  0.2ms → 0.3ms | `EntryPlugin`                 |
| +101.3% | +0.08ms |   1.4% → 2.0% |   0.1ms → 0.2ms |             2 | 39.5µs → 0.1ms | 48.0µs → 0.1ms | `HtmlModulesPlugin`           |
|  -39.8% | -0.07ms |   3.0% → 1.3% |   0.2ms → 0.1ms |            67 |  2.6µs → 1.6µs |          0.1ms | `InnerGraphPlugin`            |
|  -19.0% | -8.00µs |   0.7% → 0.4% | 42.0µs → 34.0µs |            44 |  1.0µs → 0.8µs |  3.0µs → 2.0µs | `CommonJsExportsParserPlugin` |

##### `InnerGraphPlugin`

|   Change |    Delta |             % |            Time |           Count |           Mean |             Max | Parent                            |
| -------: | -------: | ------------: | --------------: | --------------: | -------------: | --------------: | --------------------------------- |
| +1717.0% | +43.17ms |  3.4% → 60.0% |  2.5ms → 45.7ms |    451 → 14,004 |  5.6µs → 3.3µs |   0.4ms → 7.3ms | `NormalModuleFactory`             |
|   -59.6% | -32.49ms | 73.6% → 28.9% | 54.5ms → 22.0ms | 24,744 → 11,191 |  2.2µs → 2.0µs |  10.0ms → 1.5ms | `EntryPlugin`                     |
|   -95.5% |  -8.26ms |  11.7% → 0.5% |   8.6ms → 0.4ms |             482 | 17.9µs → 0.8µs |  8.1ms → 11.0µs | `CommonJsExportsParserPlugin`     |
|   -26.6% |  -0.63ms |   3.2% → 2.3% |   2.4ms → 1.7ms |           1,138 |  2.1µs → 1.5µs |   0.2ms → 0.1ms | `InnerGraphPlugin`                |
|   +26.8% |  +0.24ms |   1.2% → 1.5% |   0.9ms → 1.1ms |             989 |  0.9µs → 1.1µs | 21.0µs → 18.0µs | `ESMImportDependencyParserPlugin` |

##### `DefinePlugin`

|  Change |   Delta |             % |            Time |     Count |           Mean |           Max | Parent                            |
| ------: | ------: | ------------: | --------------: | --------: | -------------: | ------------: | --------------------------------- |
| +186.4% | +0.95ms | 10.9% → 22.0% |   0.5ms → 1.5ms |        12 | 42.3µs → 0.1ms | 0.3ms → 0.9ms | `JavascriptParser`                |
|  +22.4% | +0.19ms | 18.6% → 16.0% |   0.9ms → 1.1ms | 256 → 250 |  3.4µs → 4.2µs | 0.2ms → 0.4ms | `EntryPlugin`                     |
|  +17.7% | +0.15ms | 17.9% → 14.8% |   0.8ms → 1.0ms |   11 → 17 |          0.1ms | 0.6ms → 0.7ms | `NormalModuleFactory`             |
|  +39.5% | +0.10ms |   5.3% → 5.2% |   0.2ms → 0.3ms |         1 |  0.2ms → 0.3ms | 0.2ms → 0.3ms | `HtmlModulesPlugin`               |
|  -14.3% | -3.00µs |   0.5% → 0.3% | 21.0µs → 18.0µs |        16 |  1.3µs → 1.1µs | 3.0µs → 2.0µs | `ESMImportDependencyParserPlugin` |

##### `JavascriptModulesPlugin`

| Change |   Delta |             % |          Time |   Count |            Mean |           Max | Parent                    |
| -----: | ------: | ------------: | ------------: | ------: | --------------: | ------------: | ------------------------- |
| +35.4% | +1.21ms | 30.2% → 35.7% | 3.4ms → 4.6ms | 84 → 78 |  40.5µs → 0.1ms | 1.0ms → 1.2ms | `EntryPlugin`             |
| +10.7% | +0.45ms | 37.4% → 36.1% | 4.2ms → 4.7ms | 25 → 31 |           0.2ms | 1.3ms → 1.7ms | `NormalModuleFactory`     |
| +90.3% | +0.36ms |   3.6% → 5.9% | 0.4ms → 0.8ms | 18 → 22 | 22.3µs → 34.7µs | 0.2ms → 0.3ms | `JavascriptModulesPlugin` |
| +77.6% | +0.35ms |   4.0% → 6.1% | 0.4ms → 0.8ms |       2 |   0.2ms → 0.4ms | 0.4ms → 0.8ms | `HtmlModulesPlugin`       |

##### `CommonJsImportsParserPlugin`

|   Change |    Delta |             % |            Time |       Count |          Mean |            Max | Parent                            |
| -------: | -------: | ------------: | --------------: | ----------: | ------------: | -------------: | --------------------------------- |
| +1090.0% |  +1.53ms |  6.3% → 52.2% |   0.1ms → 1.7ms |  59 → 1,150 | 2.4µs → 1.4µs | 45.0µs → 0.1ms | `NormalModuleFactory`             |
|   -40.8% |  -0.61ms | 67.7% → 27.8% |   1.5ms → 0.9ms | 1,202 → 171 | 1.2µs → 5.2µs |  0.1ms → 0.5ms | `EntryPlugin`                     |
|   +21.5% |  +0.08ms | 16.9% → 14.2% |   0.4ms → 0.5ms |          46 | 8.1µs → 9.8µs |          0.3ms | `InnerGraphPlugin`                |
|   -40.7% | -11.00µs |   1.2% → 0.5% | 27.0µs → 16.0µs |          10 | 2.7µs → 1.6µs |  5.0µs → 3.0µs | `ESMImportDependencyParserPlugin` |
|    -6.8% |  -3.00µs |   2.0% → 1.3% | 44.0µs → 41.0µs |          44 | 1.0µs → 0.9µs |          4.0µs | `CommonJsExportsParserPlugin`     |

##### `RuntimePlugin`

|  Change |   Delta |             % |          Time | Count |            Mean |             Max | Parent                    |
| ------: | ------: | ------------: | ------------: | ----: | --------------: | --------------: | ------------------------- |
| +210.1% | +0.73ms | 19.9% → 39.7% | 0.3ms → 1.1ms |     4 |   0.1ms → 0.3ms |   0.2ms → 0.9ms | `JavascriptModulesPlugin` |
|  +15.9% | +0.12ms | 44.5% → 33.1% | 0.8ms → 0.9ms |    46 | 16.8µs → 19.5µs |           0.5ms | `EntryPlugin`             |
|   -1.0% | -1.00µs |   6.0% → 3.8% |         0.1ms |     4 | 26.3µs → 26.0µs | 42.0µs → 39.0µs | `NormalModuleFactory`     |

##### `FlagDependencyExportsPlugin`

| Change |   Delta |            % |            Time | Count |            Mean |             Max | Parent                |
| -----: | ------: | -----------: | --------------: | ----: | --------------: | --------------: | --------------------- |
| -50.7% | -1.27ms | 18.0% → 8.3% |   2.5ms → 1.2ms |     1 |   2.5ms → 1.2ms |   2.5ms → 1.2ms | `NormalModuleFactory` |
| +27.3% | +3.00µs |         0.1% | 11.0µs → 14.0µs |     1 | 11.0µs → 14.0µs | 11.0µs → 14.0µs | `EntryPlugin`         |

##### `ImportMetaPlugin`

|  Change |   Delta |             % |          Time |         Count |          Mean |            Max | Parent                            |
| ------: | ------: | ------------: | ------------: | ------------: | ------------: | -------------: | --------------------------------- |
| +149.4% | +2.02ms | 15.4% → 35.4% | 1.4ms → 3.4ms |    21 → 1,497 | 0.1ms → 2.3µs |  0.9ms → 1.0ms | `NormalModuleFactory`             |
|  -32.1% | -1.07ms | 38.0% → 23.8% | 3.3ms → 2.3ms |         2,411 | 1.4µs → 0.9µs | 1.4ms → 28.0µs | `JavascriptParser`                |
|  -16.8% | -0.43ms | 29.1% → 22.3% | 2.5ms → 2.1ms | 2,964 → 1,488 | 0.9µs → 1.4µs |  0.1ms → 0.4ms | `EntryPlugin`                     |
|  +30.1% | +0.11ms |   4.0% → 4.9% | 0.4ms → 0.5ms |           354 | 1.0µs → 1.3µs |          0.1ms | `ConstPlugin`                     |
|  +48.2% | +0.09ms |   2.2% → 3.0% | 0.2ms → 0.3ms |           243 | 0.8µs → 1.2µs |  8.0µs → 0.1ms | `ESMImportDependencyParserPlugin` |

##### `URLParserPlugin`

| Change |    Delta |             % |            Time | Count |            Mean |             Max | Parent                            |
| -----: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | --------------------------------- |
| +69.3% |  +0.53ms | 42.3% → 51.3% |   0.8ms → 1.3ms |    25 |  30.7µs → 0.1ms |   0.3ms → 0.8ms | `EntryPlugin`                     |
| +17.0% |  +0.15ms | 48.3% → 40.5% |   0.9ms → 1.0ms |    29 | 30.2µs → 35.4µs |   0.4ms → 0.5ms | `InnerGraphPlugin`                |
| +23.8% | +35.00µs |   8.1% → 7.2% |   0.1ms → 0.2ms |    15 |  9.8µs → 12.1µs |           0.1ms | `JavascriptParser`                |
| +20.0% |  +3.00µs |   0.8% → 0.7% | 15.0µs → 18.0µs |     1 | 15.0µs → 18.0µs | 15.0µs → 18.0µs | `ESMImportDependencyParserPlugin` |
| -33.3% |  -3.00µs |   0.5% → 0.2% |   9.0µs → 6.0µs |     2 |   4.5µs → 3.0µs |   6.0µs → 3.0µs | `SideEffectsFlagPlugin`           |

##### `ChunkPrefetchPreloadPlugin`

| Change |    Delta |             % |  Time | Count |           Mean |             Max | Parent                |
| -----: | -------: | ------------: | ----: | ----: | -------------: | --------------: | --------------------- |
| +38.2% | +21.00µs |  16.0% → 8.4% | 0.1ms |     7 | 7.9µs → 10.9µs | 18.0µs → 20.0µs | `EntryPlugin`         |
|  -5.4% | -11.00µs | 59.0% → 21.3% | 0.2ms |     2 |          0.1ms |           0.1ms | `NormalModuleFactory` |

##### `ResourceHintPlugin`

| Change |   Delta |             % |            Time | Count |          Mean |             Max | Parent                |
| -----: | ------: | ------------: | --------------: | ----: | ------------: | --------------: | --------------------- |
|  -2.1% | -4.00µs | 29.7% → 16.0% |           0.2ms |     1 |         0.2ms |           0.2ms | `NormalModuleFactory` |
| +17.6% | +3.00µs |   2.7% → 1.7% | 17.0µs → 20.0µs |     4 | 4.3µs → 5.0µs | 13.0µs → 14.0µs | `EntryPlugin`         |

##### `ESMDetectionParserPlugin`

|  Change |   Delta |             % |            Time |   Count |            Mean |             Max | Parent                |
| ------: | ------: | ------------: | --------------: | ------: | --------------: | --------------: | --------------------- |
| +255.4% | +0.69ms | 26.3% → 63.0% |   0.3ms → 1.0ms |  8 → 11 |  33.6µs → 0.1ms |   0.2ms → 0.5ms | `NormalModuleFactory` |
|  -26.4% | -0.20ms | 72.3% → 35.9% |   0.7ms → 0.5ms | 25 → 22 | 29.6µs → 24.8µs |           0.1ms | `EntryPlugin`         |
|  +13.3% | +2.00µs |   1.5% → 1.1% | 15.0µs → 17.0µs |       2 |   7.5µs → 8.5µs | 13.0µs → 15.0µs | `ConstPlugin`         |

##### `ESMTopLevelThisParserPlugin`

| Change |    Delta |            % |           Time |    Count |          Mean |            Max | Parent                        |
| -----: | -------: | -----------: | -------------: | -------: | ------------: | -------------: | ----------------------------- |
|    new |  +0.61ms | 0.0% → 86.6% |    0ms → 0.6ms |   0 → 92 |   0ms → 6.6µs |    0ms → 0.5ms | `NormalModuleFactory`         |
| -90.0% |  -0.23ms | 84.7% → 3.6% | 0.3ms → 25.0µs | 122 → 30 | 2.0µs → 0.8µs |  0.1ms → 2.0µs | `EntryPlugin`                 |
| +62.5% | +25.00µs | 13.6% → 9.3% | 40.0µs → 0.1ms |       45 | 0.9µs → 1.4µs | 3.0µs → 16.0µs | `InnerGraphPlugin`            |
| -50.0% |  -1.00µs |  0.7% → 0.1% |  2.0µs → 1.0µs |        1 | 2.0µs → 1.0µs |  2.0µs → 1.0µs | `CommonJsExportsParserPlugin` |

##### `AMDPlugin`

|  Change |    Delta |             % |            Time | Count |            Mean |             Max | Parent                |
| ------: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | --------------------- |
| +243.1% |  +0.18ms | 12.4% → 28.9% |   0.1ms → 0.2ms |     2 |  36.0µs → 0.1ms |  46.0µs → 0.2ms | `EntryPlugin`         |
|  +28.8% |  +0.06ms | 37.7% → 33.0% |   0.2ms → 0.3ms |     1 |   0.2ms → 0.3ms |   0.2ms → 0.3ms | `HtmlModulesPlugin`   |
|  +18.8% | +12.00µs |  11.0% → 8.9% |           0.1ms |     1 |           0.1ms |           0.1ms | `NormalModuleFactory` |
|  +21.9% |  +7.00µs |   5.5% → 4.6% | 32.0µs → 39.0µs |     3 | 10.7µs → 13.0µs | 29.0µs → 36.0µs | `JavascriptParser`    |

##### `ImportPlugin`

|  Change |    Delta |             % |            Time | Count |            Mean |             Max | Parent                |
| ------: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | --------------------- |
| +125.8% |  +0.08ms | 14.7% → 24.1% |           0.1ms |     3 | 20.7µs → 46.7µs |  29.0µs → 0.1ms | `EntryPlugin`         |
|   +9.8% | +26.00µs | 62.7% → 49.8% |           0.3ms | 2 → 3 |           0.1ms |           0.2ms | `NormalModuleFactory` |
|  +27.8% |  +5.00µs |   4.3% → 4.0% | 18.0µs → 23.0µs |     1 | 18.0µs → 23.0µs | 18.0µs → 23.0µs | `HtmlModulesPlugin`   |

##### `WorkerAndWorkletPlugin`

| Change |    Delta |             % |  Time | Count |  Mean |   Max | Parent                |
| -----: | -------: | ------------: | ----: | ----: | ----: | ----: | --------------------- |
| +28.2% | +20.00µs |   8.6% → 9.9% | 0.1ms |     1 | 0.1ms | 0.1ms | `EntryPlugin`         |
|  +0.4% |  +2.00µs | 57.5% → 52.1% | 0.5ms |     1 | 0.5ms | 0.5ms | `NormalModuleFactory` |

##### `URLPlugin`

| Change |    Delta |             % |            Time | Count |            Mean |             Max | Parent                |
| -----: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | --------------------- |
| +34.3% | +49.00µs | 61.1% → 62.7% |   0.1ms → 0.2ms |     2 |           0.1ms |   0.1ms → 0.2ms | `NormalModuleFactory` |
| +37.5% | +15.00µs | 17.1% → 18.0% |  40.0µs → 0.1ms |     2 | 20.0µs → 27.5µs | 30.0µs → 48.0µs | `EntryPlugin`         |
| +33.3% |  +5.00µs |   6.4% → 6.5% | 15.0µs → 20.0µs |     1 | 15.0µs → 20.0µs | 15.0µs → 20.0µs | `HtmlModulesPlugin`   |

##### `ImportMetaContextPlugin`

| Change |    Delta |             % |            Time | Count |            Mean |             Max | Parent                |
| -----: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | --------------------- |
| +94.6% | +35.00µs | 11.6% → 19.1% |  37.0µs → 0.1ms |     2 | 18.5µs → 36.0µs |  30.0µs → 0.1ms | `EntryPlugin`         |
| +13.2% | +29.00µs | 68.4% → 66.0% |           0.2ms |     2 |           0.1ms |           0.2ms | `NormalModuleFactory` |
| +29.4% |  +5.00µs |   5.3% → 5.9% | 17.0µs → 22.0µs |     1 | 17.0µs → 22.0µs | 17.0µs → 22.0µs | `HtmlModulesPlugin`   |

##### `AMDDefineDependencyParserPlugin`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Parent                |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | --------------------- |
|     new | +0.52ms | 0.0% → 100.0% | 0ms → 0.5ms | 0 → 1 | 0ms → 0.5ms | 0ms → 0.5ms | `EntryPlugin`         |
| removed | -0.45ms | 100.0% → 0.0% | 0.5ms → 0ms | 1 → 0 | 0.5ms → 0ms | 0.5ms → 0ms | `NormalModuleFactory` |

##### `ESMExportDependencyParserPlugin`

|   Change |    Delta |             % |           Time |          Count |          Mean |           Max | Parent                            |
| -------: | -------: | ------------: | -------------: | -------------: | ------------: | ------------: | --------------------------------- |
|   -44.9% |  -7.75ms | 86.6% → 47.6% | 17.2ms → 9.5ms | 14,512 → 6,968 | 1.2µs → 1.4µs | 2.3ms → 0.6ms | `EntryPlugin`                     |
| +1133.0% |  +7.24ms |  3.2% → 39.5% |  0.6ms → 7.9ms |    238 → 7,782 | 2.7µs → 1.0µs | 0.1ms → 0.6ms | `NormalModuleFactory`             |
|  +215.1% |  +0.83ms |   1.9% → 6.1% |  0.4ms → 1.2ms |            479 | 0.8µs → 2.5µs | 4.0µs → 0.8ms | `InnerGraphPlugin`                |
|   -18.3% |  -0.27ms |   7.3% → 5.9% |  1.5ms → 1.2ms |            600 | 2.4µs → 2.0µs | 1.0ms → 0.6ms | `ESMImportDependencyParserPlugin` |
|    -5.6% | -11.00µs |   1.0% → 0.9% |          0.2ms |            250 | 0.8µs → 0.7µs | 3.0µs → 9.0µs | `CommonJsExportsParserPlugin`     |

##### `TerserPlugin`

|  Change |     Delta |     % |            Time | Count |            Mean |             Max | Parent                |
| ------: | --------: | ----: | --------------: | ----: | --------------: | --------------: | --------------------- |
|  -16.1% | -503.47ms | 99.9% |   3.13s → 2.63s |     3 | 1.04s → 877.1ms |   3.13s → 2.63s | `TerserPlugin`        |
|  -48.9% |  -22.00µs | <0.1% | 45.0µs → 23.0µs |     1 | 45.0µs → 23.0µs | 45.0µs → 23.0µs | `NormalModuleFactory` |
| +172.7% |  +19.00µs | <0.1% | 11.0µs → 30.0µs |     1 | 11.0µs → 30.0µs | 11.0µs → 30.0µs | `HtmlWebpackPlugin`   |
|  +27.8% |  +10.00µs | <0.1% | 36.0µs → 46.0µs |     1 | 36.0µs → 46.0µs | 36.0µs → 46.0µs | `EntryPlugin`         |
|  -57.1% |   -4.00µs | <0.1% |   7.0µs → 3.0µs |     1 |   7.0µs → 3.0µs |   7.0µs → 3.0µs | `CopyPlugin`          |

##### `CssMinimizerPlugin`

|  Change |    Delta |     % |              Time | Count |              Mean |               Max | Parent                |
| ------: | -------: | ----: | ----------------: | ----: | ----------------: | ----------------: | --------------------- |
|   -8.1% | -48.25ms | 99.9% | 593.5ms → 545.3ms |     2 | 296.8ms → 272.6ms | 593.0ms → 545.0ms | `CssMinimizerPlugin`  |
|  -62.7% | -42.00µs | <0.1% |    0.1ms → 25.0µs |     1 |    0.1ms → 25.0µs |    0.1ms → 25.0µs | `NormalModuleFactory` |
|  -65.4% | -34.00µs | <0.1% |    0.1ms → 18.0µs |     1 |    0.1ms → 18.0µs |    0.1ms → 18.0µs | `CopyPlugin`          |
| +157.9% | +30.00µs | <0.1% |   19.0µs → 49.0µs |     1 |   19.0µs → 49.0µs |   19.0µs → 49.0µs | `HtmlWebpackPlugin`   |
|  +33.3% | +22.00µs | <0.1% |             0.1ms |     1 |             0.1ms |             0.1ms | `TerserPlugin`        |

##### `JavascriptParser`

|   Change |    Delta |             % |             Time |          Count |          Mean |             Max | Parent                |
| -------: | -------: | ------------: | ---------------: | -------------: | ------------: | --------------: | --------------------- |
|   -28.4% | -29.63ms | 47.7% → 40.4% | 104.3ms → 74.6ms |         30,450 | 3.4µs → 2.5µs |  16.5ms → 4.3ms | `JavascriptParser`    |
| +2408.1% | +26.90ms |  0.5% → 15.2% |   1.1ms → 28.0ms |   301 → 12,198 | 3.7µs → 2.3µs |   0.1ms → 3.0ms | `NormalModuleFactory` |
|   -48.5% | -26.68ms | 25.1% → 15.3% |  55.0ms → 28.3ms | 19,880 → 7,983 | 2.8µs → 3.5µs | 10.5ms → 10.6ms | `EntryPlugin`         |
|   -16.9% |  -8.92ms | 24.1% → 23.7% |  52.8ms → 43.9ms |          7,292 | 7.2µs → 6.0µs |  15.1ms → 6.8ms | `ConstPlugin`         |
|  +171.4% |  +4.16ms |   1.1% → 3.6% |    2.4ms → 6.6ms |  1,126 → 1,120 | 2.2µs → 5.9µs |   0.2ms → 3.9ms | `InnerGraphPlugin`    |

##### `HtmlWebpackPlugin`

| Change |    Delta |     % |             Time | Count |            Mean |              Max | Parent                |
| -----: | -------: | ----: | ---------------: | ----: | --------------: | ---------------: | --------------------- |
| -21.7% | -27.13ms | 99.8% | 124.8ms → 97.7ms |     2 | 62.4ms → 48.8ms | 124.4ms → 97.5ms | `HtmlWebpackPlugin`   |
| -60.0% | -27.00µs | <0.1% |  45.0µs → 18.0µs |     1 | 45.0µs → 18.0µs |  45.0µs → 18.0µs | `NormalModuleFactory` |

##### `SourceMapDevToolPlugin`

|  Change |    Delta |             % |            Time | Count |            Mean |             Max | Parent                   |
| ------: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | ------------------------ |
|  -40.2% | -18.40ms | 99.0% → 97.8% | 45.8ms → 27.4ms |     3 |  15.3ms → 9.1ms | 44.7ms → 26.9ms | `SourceMapDevToolPlugin` |
| +171.0% |  +0.11ms |   0.1% → 0.6% |   0.1ms → 0.2ms |     1 |   0.1ms → 0.2ms |   0.1ms → 0.2ms | `HtmlWebpackPlugin`      |
| +258.8% | +44.00µs |  <0.1% → 0.2% |  17.0µs → 0.1ms |     1 |  17.0µs → 0.1ms |  17.0µs → 0.1ms | `TerserPlugin`           |
|  -51.3% | -39.00µs |   0.2% → 0.1% |  0.1ms → 37.0µs |     1 |  0.1ms → 37.0µs |  0.1ms → 37.0µs | `CopyPlugin`             |
|  -69.6% | -32.00µs |  0.1% → <0.1% | 46.0µs → 14.0µs |     1 | 46.0µs → 14.0µs | 46.0µs → 14.0µs | `NormalModuleFactory`    |

##### `FlagDependencyUsagePlugin`

| Change |    Delta |            % |          Time | Count |          Mean |           Max | Parent                |
| -----: | -------: | -----------: | ------------: | ----: | ------------: | ------------: | --------------------- |
|  +3.2% | +29.00µs | 5.2% → 19.0% |         0.9ms |     1 |         0.9ms |         0.9ms | `NormalModuleFactory` |
| +20.0% |  +1.00µs | <0.1% → 0.1% | 5.0µs → 6.0µs |     1 | 5.0µs → 6.0µs | 5.0µs → 6.0µs | `EntryPlugin`         |

##### `AssetModulesPlugin`

| Change |   Delta |             % |           Time | Count |          Mean |            Max | Parent                    |
| -----: | ------: | ------------: | -------------: | ----: | ------------: | -------------: | ------------------------- |
| -76.2% | -8.76ms | 96.3% → 83.2% | 11.5ms → 2.7ms |     6 | 1.9ms → 0.5ms | 10.6ms → 1.9ms | `NormalModuleFactory`     |
| +43.2% | +0.07ms |   1.4% → 7.0% |          0.2ms |    43 | 3.8µs → 5.4µs |          0.1ms | `EntryPlugin`             |
| +66.7% | +6.00µs |   0.1% → 0.5% | 9.0µs → 15.0µs |     9 | 1.0µs → 1.7µs |  1.0µs → 5.0µs | `JavascriptModulesPlugin` |

##### `CopyPlugin`

| Change |   Delta |             % |            Time | Count |            Mean |             Max | Parent       |
| -----: | ------: | ------------: | --------------: | ----: | --------------: | --------------: | ------------ |
| -31.7% | -8.23ms | 99.4% → 99.1% | 26.0ms → 17.8ms |     1 | 26.0ms → 17.8ms | 26.0ms → 17.8ms | `CopyPlugin` |

##### `ESMModulesPlugin`

| Change |    Delta |             % |          Time | Count |          Mean |           Max | Parent                |
| -----: | -------: | ------------: | ------------: | ----: | ------------: | ------------: | --------------------- |
| -81.1% |  -5.01ms | 91.7% → 61.4% | 6.2ms → 1.2ms |     2 | 3.1ms → 0.6ms | 5.9ms → 0.9ms | `NormalModuleFactory` |
| +41.0% |  +0.12ms |  4.2% → 21.0% | 0.3ms → 0.4ms |     2 | 0.1ms → 0.2ms | 0.3ms → 0.4ms | `EntryPlugin`         |
| +34.9% | +44.00µs |   1.9% → 9.0% | 0.1ms → 0.2ms |     1 | 0.1ms → 0.2ms | 0.1ms → 0.2ms | `HtmlModulesPlugin`   |

##### `UseStrictPlugin`

| Change |   Delta |             % |          Time |   Count |           Mean |           Max | Parent                |
| -----: | ------: | ------------: | ------------: | ------: | -------------: | ------------: | --------------------- |
| -85.9% | -4.71ms | 73.6% → 28.8% | 5.5ms → 0.8ms | 28 → 26 | 0.2ms → 29.8µs | 5.3ms → 0.3ms | `EntryPlugin`         |
|  -3.4% | -0.07ms | 25.9% → 69.4% |         1.9ms | 11 → 13 |  0.2ms → 0.1ms | 1.7ms → 1.6ms | `NormalModuleFactory` |
| +16.7% | +1.00µs |   0.1% → 0.3% | 6.0µs → 7.0µs |       1 |  6.0µs → 7.0µs | 6.0µs → 7.0µs | `HtmlModulesPlugin`   |

##### `WasmFinalizeExportsPlugin`

| Change |   Delta |             % |          Time | Count |          Mean |           Max | Parent                |
| -----: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | --------------------- |
| -98.3% | -3.81ms | 96.3% → 22.3% | 3.9ms → 0.1ms |     1 | 3.9ms → 0.1ms | 3.9ms → 0.1ms | `NormalModuleFactory` |

##### `NodeStuffPlugin`

| Change |    Delta |             % |           Time | Count |           Mean |            Max | Parent                |
| -----: | -------: | ------------: | -------------: | ----: | -------------: | -------------: | --------------------- |
| -91.0% |  -3.32ms | 91.3% → 43.1% |  3.6ms → 0.3ms |     2 |  1.8ms → 0.2ms |  3.6ms → 0.3ms | `NormalModuleFactory` |
| +39.6% | +44.00µs |  2.8% → 20.4% |  0.1ms → 0.2ms |     3 | 37.0µs → 0.1ms |          0.1ms | `EntryPlugin`         |
| +32.7% | +16.00µs |   1.2% → 8.5% | 49.0µs → 0.1ms |     1 | 49.0µs → 0.1ms | 49.0µs → 0.1ms | `HtmlModulesPlugin`   |

##### `ModuleConcatenationPlugin`

| Change |    Delta |             % |          Time | Count |          Mean |           Max | Parent                |
| -----: | -------: | ------------: | ------------: | ----: | ------------: | ------------: | --------------------- |
|  +5.5% | +48.00µs | 10.0% → 12.7% |         0.9ms |     1 |         0.9ms |         0.9ms | `NormalModuleFactory` |
| -25.0% |  -2.00µs |          0.1% | 8.0µs → 6.0µs |     1 | 8.0µs → 6.0µs | 8.0µs → 6.0µs | `EntryPlugin`         |

##### `CircularModulesPlugin`

| Change |    Delta |             % |  Time | Count |  Mean |   Max | Parent                |
| -----: | -------: | ------------: | ----: | ----: | ----: | ----: | --------------------- |
|  -3.6% | -12.00µs | 12.3% → 22.6% | 0.3ms |     2 | 0.2ms | 0.3ms | `NormalModuleFactory` |

##### `ImportParserPlugin`

| Change |    Delta |             % |            Time |         Count |           Mean |            Max | Parent                            |
| -----: | -------: | ------------: | --------------: | ------------: | -------------: | -------------: | --------------------------------- |
| -32.2% |  -1.44ms | 68.8% → 57.4% |   4.5ms → 3.0ms | 2,668 → 1,599 |  1.7µs → 1.9µs |  0.6ms → 0.5ms | `EntryPlugin`                     |
| +13.8% |  +0.25ms | 28.0% → 39.2% |   1.8ms → 2.1ms |    59 → 1,128 | 30.8µs → 1.8µs |  1.7ms → 0.6ms | `NormalModuleFactory`             |
| -39.2% | -31.00µs |   1.2% → 0.9% |  0.1ms → 48.0µs |            64 |  1.2µs → 0.8µs | 26.0µs → 2.0µs | `InnerGraphPlugin`                |
|  +7.6% |  +7.00µs |   1.4% → 1.9% |           0.1ms |           106 |          0.9µs |  6.0µs → 5.0µs | `ESMImportDependencyParserPlugin` |
| -10.8% |  -4.00µs |          0.6% | 37.0µs → 33.0µs |            44 |          0.8µs |  2.0µs → 1.0µs | `CommonJsExportsParserPlugin`     |

##### `AssignLibraryPlugin`

| Change |    Delta |             % |          Time | Count |          Mean |           Max | Parent                    |
| -----: | -------: | ------------: | ------------: | ----: | ------------: | ------------: | ------------------------- |
| -48.0% |  -1.17ms | 94.8% → 89.8% | 2.4ms → 1.3ms |     4 | 0.6ms → 0.3ms | 1.5ms → 0.6ms | `NormalModuleFactory`     |
|  +9.0% | +12.00µs |  5.2% → 10.2% |         0.1ms |     2 |         0.1ms |         0.1ms | `JavascriptModulesPlugin` |

##### `ConstPlugin`

|  Change |    Delta |             % |           Time |         Count |           Mean |            Max | Parent                            |
| ------: | -------: | ------------: | -------------: | ------------: | -------------: | -------------: | --------------------------------- |
| +954.7% | +11.28ms |  4.6% → 50.2% | 1.2ms → 12.5ms |    82 → 3,700 | 14.4µs → 3.4µs |  0.3ms → 0.6ms | `NormalModuleFactory`             |
|  -52.3% | -10.11ms | 75.4% → 37.2% | 19.3ms → 9.2ms | 6,341 → 2,723 |  3.0µs → 3.4µs |  3.7ms → 1.7ms | `EntryPlugin`                     |
|  -73.7% |  -3.04ms |  16.0% → 4.4% |  4.1ms → 1.1ms |           304 | 13.5µs → 3.6µs |  3.5ms → 0.2ms | `ESMImportDependencyParserPlugin` |
| +162.4% |  +1.03ms |   2.5% → 6.7% |  0.6ms → 1.7ms |           261 |  2.4µs → 6.4µs | 44.0µs → 1.0ms | `InnerGraphPlugin`                |
|  -17.1% | -46.00µs |   1.0% → 0.9% |  0.3ms → 0.2ms |           157 |  1.7µs → 1.4µs |  8.0µs → 4.0µs | `CommonJsExportsParserPlugin`     |

##### `EnsureChunkConditionsPlugin`

|  Change |    Delta |            % |           Time | Count |           Mean |            Max | Parent                |
| ------: | -------: | -----------: | -------------: | ----: | -------------: | -------------: | --------------------- |
| +385.7% | +27.00µs | 0.6% → 11.6% | 7.0µs → 34.0µs |     1 | 7.0µs → 34.0µs | 7.0µs → 34.0µs | `EntryPlugin`         |
|   -5.9% |  -5.00µs | 7.8% → 27.3% |          0.1ms |     1 |          0.1ms |          0.1ms | `NormalModuleFactory` |

##### `ExternalModuleFactoryPlugin`

| Change |    Delta |             % |           Time |   Count |            Mean |             Max | Parent                |
| -----: | -------: | ------------: | -------------: | ------: | --------------: | --------------: | --------------------- |
| -38.0% |  -0.54ms | 68.8% → 60.8% |  1.4ms → 0.9ms | 25 → 20 |  0.1ms → 44.0µs |           0.4ms | `EntryPlugin`         |
| -73.3% |  -0.06ms |   3.6% → 1.4% | 0.1ms → 20.0µs |       4 |  18.8µs → 5.0µs | 39.0µs → 10.0µs | `AssetModulesPlugin`  |
|  -3.9% | -22.00µs | 27.6% → 37.8% |  0.6ms → 0.5ms | 33 → 38 | 17.3µs → 14.4µs |           0.2ms | `NormalModuleFactory` |

##### `DataUriPlugin`

| Change |    Delta |             % |            Time | Count |            Mean |             Max | Parent                |
| -----: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | --------------------- |
| -73.2% |  -0.42ms | 74.2% → 55.7% |   0.6ms → 0.2ms |     2 |   0.3ms → 0.1ms |   0.5ms → 0.1ms | `NormalModuleFactory` |
| -76.5% | -13.00µs |   2.2% → 1.5% |  17.0µs → 4.0µs |     1 |  17.0µs → 4.0µs |  17.0µs → 4.0µs | `AssetModulesPlugin`  |
| +36.4% |  +4.00µs |   1.4% → 5.5% | 11.0µs → 15.0µs |     1 | 11.0µs → 15.0µs | 11.0µs → 15.0µs | `EntryPlugin`         |

##### `CommonJsExportsParserPlugin`

| Change |   Delta |             % |            Time |     Count |            Mean |             Max | Parent                        |
| -----: | ------: | ------------: | --------------: | --------: | --------------: | --------------: | ----------------------------- |
| -10.2% | -0.45ms | 60.0% → 59.9% |   4.4ms → 4.0ms | 343 → 127 | 12.9µs → 31.3µs |   0.6ms → 0.2ms | `EntryPlugin`                 |
| -10.2% | -0.30ms |         39.4% |   2.9ms → 2.6ms |  44 → 260 |  0.1ms → 10.1µs |   1.0ms → 0.6ms | `NormalModuleFactory`         |
| -16.7% | -5.00µs |          0.4% | 30.0µs → 25.0µs |         2 | 15.0µs → 12.5µs | 28.0µs → 24.0µs | `JavascriptParser`            |
| +57.1% | +4.00µs |   0.1% → 0.2% |  7.0µs → 11.0µs |         7 |   1.0µs → 1.6µs |           2.0µs | `InnerGraphPlugin`            |
| +42.9% | +3.00µs |   0.1% → 0.2% |  7.0µs → 10.0µs |         2 |   3.5µs → 5.0µs |   6.0µs → 9.0µs | `CommonJsExportsParserPlugin` |

##### `AMDRequireDependenciesBlockParserPlugin`

| Change |   Delta |      % |           Time | Count |           Mean |            Max | Parent             |
| -----: | ------: | -----: | -------------: | ----: | -------------: | -------------: | ------------------ |
| -90.7% | -0.39ms | 100.0% | 0.4ms → 40.0µs |     4 | 0.1ms → 10.0µs | 0.4ms → 29.0µs | `InnerGraphPlugin` |

### Total time

#### Regressions

Thread spans with the largest increase in time, including child spans. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |     Delta |            % |              Time |           Count |            Mean |               Max | Span                              |
| ------: | --------: | -----------: | ----------------: | --------------: | --------------: | ----------------: | --------------------------------- |
| +182.1% | +556.31ms | 4.9% → 15.5% | 305.5ms → 861.8ms |         32 → 34 |  9.5ms → 25.3ms | 207.7ms → 647.7ms | `NormalModuleFactory`             |
|  +55.8% |  +21.99ms |  0.6% → 1.1% |   39.4ms → 61.4ms |       122 → 127 |   0.3ms → 0.5ms |   27.3ms → 44.7ms | `HtmlModulesPlugin`               |
|  +14.9% |  +13.25ms |  1.4% → 1.8% |  88.9ms → 102.1ms | 27,829 → 27,837 |   3.2µs → 3.7µs |    10.0ms → 7.3ms | `InnerGraphPlugin`                |
|  +17.1% |   +7.63ms |  0.7% → 0.9% |   44.5ms → 52.1ms |   7,754 → 7,739 |   5.7µs → 6.7µs |     4.9ms → 6.1ms | `ESMImportDependencyParserPlugin` |
| +103.8% |   +6.48ms |  0.1% → 0.2% |    6.2ms → 12.7ms |           3,770 |   1.7µs → 3.4µs |     0.9ms → 5.6ms | `APIPlugin`                       |
| +581.6% |   +5.50ms | <0.1% → 0.1% |     0.9ms → 6.4ms |               2 |   0.5ms → 3.2ms |     0.8ms → 6.2ms | `CleanPlugin`                     |
|   +9.2% |   +3.27ms |  0.6% → 0.7% |   35.7ms → 39.0ms | 20,053 → 20,061 |   1.8µs → 1.9µs |     5.2ms → 7.1ms | `SideEffectsFlagPlugin`           |
|  +19.4% |   +2.32ms |  0.2% → 0.3% |   12.0ms → 14.3ms |       137 → 141 |           0.1ms |     1.3ms → 1.7ms | `JavascriptModulesPlugin`         |
|  +38.3% |   +2.23ms |         0.1% |     5.8ms → 8.0ms |           3,803 |   1.5µs → 2.1µs |     0.2ms → 0.7ms | `CompatibilityPlugin`             |
|  +42.7% |   +2.00ms |         0.1% |     4.7ms → 6.7ms |             299 | 15.7µs → 22.4µs |     2.2ms → 2.8ms | `DefinePlugin`                    |
|  +44.4% |   +0.98ms | <0.1% → 0.1% |     2.2ms → 3.2ms |   1,365 → 1,425 |   1.6µs → 2.2µs |     0.3ms → 0.5ms | `CommonJsImportsParserPlugin`     |
|  +55.6% |   +0.97ms |        <0.1% |     1.7ms → 2.7ms |              73 | 23.8µs → 37.1µs |     0.5ms → 0.9ms | `RuntimePlugin`                   |
|   +6.9% |   +0.96ms |  0.2% → 0.3% |   13.9ms → 14.9ms |               4 |   3.5ms → 3.7ms |   11.2ms → 13.4ms | `FlagDependencyExportsPlugin`     |
|   +8.5% |   +0.75ms |  0.1% → 0.2% |     8.8ms → 9.5ms |   6,423 → 6,431 |   1.4µs → 1.5µs |     1.4ms → 1.0ms | `ImportMetaPlugin`                |
|  +39.2% |   +0.72ms |        <0.1% |     1.8ms → 2.5ms |              72 | 25.4µs → 35.3µs |     0.4ms → 0.8ms | `URLParserPlugin`                 |
| +162.5% |   +0.56ms |        <0.1% |     0.3ms → 0.9ms |              12 |  28.7µs → 0.1ms |     0.1ms → 0.5ms | `ChunkPrefetchPreloadPlugin`      |
|  +81.9% |   +0.52ms |        <0.1% |     0.6ms → 1.1ms |               7 |   0.1ms → 0.2ms |     0.3ms → 0.8ms | `ResourceHintPlugin`              |
|  +48.2% |   +0.49ms |        <0.1% |     1.0ms → 1.5ms |              35 | 29.3µs → 43.4µs |     0.2ms → 0.5ms | `ESMDetectionParserPlugin`        |
| +137.6% |   +0.41ms |        <0.1% |     0.3ms → 0.7ms |             171 |   1.7µs → 4.1µs |     0.1ms → 0.5ms | `ESMTopLevelThisParserPlugin`     |
|  +47.2% |   +0.27ms |        <0.1% |     0.6ms → 0.9ms |               8 |           0.1ms |     0.2ms → 0.3ms | `AMDPlugin`                       |

##### Compilation

|  Change |     Delta |            % |              Time |           Count |            Mean |               Max | Span                          |
| ------: | --------: | -----------: | ----------------: | --------------: | --------------: | ----------------: | ----------------------------- |
| +182.1% | +556.31ms | 4.9% → 15.5% | 305.5ms → 861.8ms |         32 → 34 |  9.5ms → 25.3ms | 207.7ms → 647.7ms | `NormalModuleFactory`         |
|  +55.8% |  +21.99ms |  0.6% → 1.1% |   39.4ms → 61.4ms |       122 → 127 |   0.3ms → 0.5ms |   27.3ms → 44.7ms | `HtmlModulesPlugin`           |
|  +14.9% |  +13.25ms |  1.4% → 1.8% |  88.9ms → 102.1ms | 27,829 → 27,837 |   3.2µs → 3.7µs |    10.0ms → 7.3ms | `InnerGraphPlugin`            |
| +103.8% |   +6.48ms |  0.1% → 0.2% |    6.2ms → 12.7ms |           3,770 |   1.7µs → 3.4µs |     0.9ms → 5.6ms | `APIPlugin`                   |
| +581.6% |   +5.50ms | <0.1% → 0.1% |     0.9ms → 6.4ms |               2 |   0.5ms → 3.2ms |     0.8ms → 6.2ms | `CleanPlugin`                 |
|   +9.2% |   +3.27ms |  0.6% → 0.7% |   35.7ms → 39.0ms | 20,053 → 20,061 |   1.8µs → 1.9µs |     5.2ms → 7.1ms | `SideEffectsFlagPlugin`       |
|  +19.4% |   +2.32ms |  0.2% → 0.3% |   12.0ms → 14.3ms |       137 → 141 |           0.1ms |     1.3ms → 1.7ms | `JavascriptModulesPlugin`     |
|  +38.3% |   +2.23ms |         0.1% |     5.8ms → 8.0ms |           3,803 |   1.5µs → 2.1µs |     0.2ms → 0.7ms | `CompatibilityPlugin`         |
|  +42.7% |   +2.00ms |         0.1% |     4.7ms → 6.7ms |             299 | 15.7µs → 22.4µs |     2.2ms → 2.8ms | `DefinePlugin`                |
|  +55.6% |   +0.97ms |        <0.1% |     1.7ms → 2.7ms |              73 | 23.8µs → 37.1µs |     0.5ms → 0.9ms | `RuntimePlugin`               |
|   +6.9% |   +0.96ms |  0.2% → 0.3% |   13.9ms → 14.9ms |               4 |   3.5ms → 3.7ms |   11.2ms → 13.4ms | `FlagDependencyExportsPlugin` |
|   +8.5% |   +0.75ms |  0.1% → 0.2% |     8.8ms → 9.5ms |   6,423 → 6,431 |   1.4µs → 1.5µs |     1.4ms → 1.0ms | `ImportMetaPlugin`            |
| +162.5% |   +0.56ms |        <0.1% |     0.3ms → 0.9ms |              12 |  28.7µs → 0.1ms |     0.1ms → 0.5ms | `ChunkPrefetchPreloadPlugin`  |
|  +81.9% |   +0.52ms |        <0.1% |     0.6ms → 1.1ms |               7 |   0.1ms → 0.2ms |     0.3ms → 0.8ms | `ResourceHintPlugin`          |
|  +47.2% |   +0.27ms |        <0.1% |     0.6ms → 0.9ms |               8 |           0.1ms |     0.2ms → 0.3ms | `AMDPlugin`                   |
|  +38.2% |   +0.16ms |        <0.1% |     0.4ms → 0.6ms |           7 → 9 |           0.1ms |             0.2ms | `ImportPlugin`                |
|  +11.0% |   +0.09ms |        <0.1% |     0.8ms → 0.9ms |               3 |           0.3ms |             0.5ms | `WorkerAndWorkletPlugin`      |
|  +16.6% |   +0.08ms |        <0.1% |             0.5ms |               1 |           0.5ms |             0.5ms | `EntryOptionPlugin`           |
|  +30.8% |   +0.07ms |        <0.1% |     0.2ms → 0.3ms |               6 |  39.0µs → 0.1ms |     0.1ms → 0.2ms | `URLPlugin`                   |
|  +17.5% |   +0.06ms |        <0.1% |     0.3ms → 0.4ms |               6 |           0.1ms |             0.2ms | `ImportMetaContextPlugin`     |

##### Parsing

|  Change |    Delta |            % |            Time |         Count |            Mean |           Max | Span                              |
| ------: | -------: | -----------: | --------------: | ------------: | --------------: | ------------: | --------------------------------- |
|  +17.1% |  +7.63ms |  0.7% → 0.9% | 44.5ms → 52.1ms | 7,754 → 7,739 |   5.7µs → 6.7µs | 4.9ms → 6.1ms | `ESMImportDependencyParserPlugin` |
|  +44.4% |  +0.98ms | <0.1% → 0.1% |   2.2ms → 3.2ms | 1,365 → 1,425 |   1.6µs → 2.2µs | 0.3ms → 0.5ms | `CommonJsImportsParserPlugin`     |
|  +39.2% |  +0.72ms |        <0.1% |   1.8ms → 2.5ms |            72 | 25.4µs → 35.3µs | 0.4ms → 0.8ms | `URLParserPlugin`                 |
|  +48.2% |  +0.49ms |        <0.1% |   1.0ms → 1.5ms |            35 | 29.3µs → 43.4µs | 0.2ms → 0.5ms | `ESMDetectionParserPlugin`        |
| +137.6% |  +0.41ms |        <0.1% |   0.3ms → 0.7ms |           171 |   1.7µs → 4.1µs | 0.1ms → 0.5ms | `ESMTopLevelThisParserPlugin`     |
|  +13.6% |  +0.06ms |        <0.1% |           0.5ms |             1 |           0.5ms |         0.5ms | `AMDDefineDependencyParserPlugin` |
|   +0.2% | +38.00µs |  0.3% → 0.4% | 19.9ms → 20.0ms |        16,079 |           1.2µs | 2.3ms → 0.8ms | `ESMExportDependencyParserPlugin` |

#### Improvements

Thread spans with the largest decrease in time, including child spans. Categories account for at least 1.0% of self time on the base or the current side.

| Change |     Delta |             % |              Time |  Count |              Mean |               Max | Span                          |
| -----: | --------: | ------------: | ----------------: | -----: | ----------------: | ----------------: | ----------------------------- |
| -16.0% | -503.13ms | 49.9% → 47.4% |     3.14s → 2.64s |     14 | 224.2ms → 188.3ms |     3.13s → 2.63s | `TerserPlugin`                |
|  -8.5% | -174.40ms | 32.6% → 33.8% |     2.06s → 1.88s |      3 | 685.1ms → 627.0ms |     2.06s → 1.88s | `EntryPlugin`                 |
|  -8.1% |  -48.27ms |   9.4% → 9.8% | 593.9ms → 545.6ms |     10 |   59.4ms → 54.6ms | 593.0ms → 545.1ms | `CssMinimizerPlugin`          |
| -24.8% |  -43.01ms |   2.8% → 2.3% | 173.7ms → 130.7ms |  7,150 |   24.3µs → 18.3µs |    16.5ms → 6.9ms | `ConstPlugin`                 |
| -15.3% |  -34.11ms |   3.5% → 3.4% | 223.1ms → 189.0ms | 60,953 |     3.7µs → 3.1µs |   16.5ms → 10.6ms | `JavascriptParser`            |
| -21.6% |  -27.03ms |   2.0% → 1.8% |  125.1ms → 98.1ms |      5 |   25.0ms → 19.6ms |  124.5ms → 97.8ms | `HtmlWebpackPlugin`           |
| -38.9% |  -18.14ms |   0.7% → 0.5% |   46.6ms → 28.4ms |     10 |     4.7ms → 2.8ms |   45.1ms → 27.4ms | `SourceMapDevToolPlugin`      |
| -71.8% |  -12.49ms |   0.3% → 0.1% |    17.4ms → 4.9ms |      4 |     4.3ms → 1.2ms |    16.4ms → 3.8ms | `FlagDependencyUsagePlugin`   |
| -52.8% |  -10.98ms |   0.3% → 0.2% |    20.8ms → 9.8ms |    398 |    0.1ms → 24.6µs |     8.2ms → 0.6ms | `CommonJsExportsParserPlugin` |
| -72.4% |   -8.73ms |   0.2% → 0.1% |    12.0ms → 3.3ms |     61 |     0.2ms → 0.1ms |    10.7ms → 1.9ms | `AssetModulesPlugin`          |
| -31.6% |   -8.30ms |   0.4% → 0.3% |   26.3ms → 18.0ms |      3 |     8.8ms → 6.0ms |   26.1ms → 17.8ms | `CopyPlugin`                  |
| -71.8% |   -4.83ms |  0.1% → <0.1% |     6.7ms → 1.9ms |      6 |     1.1ms → 0.3ms |     5.9ms → 0.9ms | `ESMModulesPlugin`            |
| -63.9% |   -4.77ms |  0.1% → <0.1% |     7.5ms → 2.7ms |     41 |     0.2ms → 0.1ms |     5.3ms → 1.6ms | `UseStrictPlugin`             |
| -56.1% |   -3.93ms |          0.1% |     7.0ms → 3.1ms |      2 |     3.5ms → 1.5ms |     6.5ms → 2.5ms | `SplitChunksPlugin`           |
| -92.5% |   -3.73ms |  0.1% → <0.1% |     4.0ms → 0.3ms |      4 |     1.0ms → 0.1ms |     3.9ms → 0.2ms | `WasmFinalizeExportsPlugin`   |
| -80.9% |   -3.23ms |  0.1% → <0.1% |     4.0ms → 0.8ms |      7 |     0.6ms → 0.1ms |     3.6ms → 0.3ms | `NodeStuffPlugin`             |
| -17.0% |   -1.50ms |          0.1% |     8.8ms → 7.3ms |      4 |     2.2ms → 1.8ms |     7.7ms → 6.2ms | `ModuleConcatenationPlugin`   |
| -47.6% |   -1.28ms |         <0.1% |     2.7ms → 1.4ms |      6 |     0.4ms → 0.2ms |     2.3ms → 1.0ms | `CircularModulesPlugin`       |
| -45.2% |   -1.20ms |         <0.1% |     2.7ms → 1.5ms |      6 |     0.4ms → 0.2ms |     1.5ms → 0.6ms | `AssignLibraryPlugin`         |
| -18.3% |   -1.19ms |          0.1% |     6.5ms → 5.3ms |  2,941 |     2.2µs → 1.8µs |     1.7ms → 0.6ms | `ImportParserPlugin`          |

##### Compilation

| Change |     Delta |             % |              Time | Count |              Mean |               Max | Span                          |
| -----: | --------: | ------------: | ----------------: | ----: | ----------------: | ----------------: | ----------------------------- |
| -16.0% | -503.13ms | 49.9% → 47.4% |     3.14s → 2.64s |    14 | 224.2ms → 188.3ms |     3.13s → 2.63s | `TerserPlugin`                |
|  -8.5% | -174.40ms | 32.6% → 33.8% |     2.06s → 1.88s |     3 | 685.1ms → 627.0ms |     2.06s → 1.88s | `EntryPlugin`                 |
|  -8.1% |  -48.27ms |   9.4% → 9.8% | 593.9ms → 545.6ms |    10 |   59.4ms → 54.6ms | 593.0ms → 545.1ms | `CssMinimizerPlugin`          |
| -24.8% |  -43.01ms |   2.8% → 2.3% | 173.7ms → 130.7ms | 7,150 |   24.3µs → 18.3µs |    16.5ms → 6.9ms | `ConstPlugin`                 |
| -21.6% |  -27.03ms |   2.0% → 1.8% |  125.1ms → 98.1ms |     5 |   25.0ms → 19.6ms |  124.5ms → 97.8ms | `HtmlWebpackPlugin`           |
| -38.9% |  -18.14ms |   0.7% → 0.5% |   46.6ms → 28.4ms |    10 |     4.7ms → 2.8ms |   45.1ms → 27.4ms | `SourceMapDevToolPlugin`      |
| -71.8% |  -12.49ms |   0.3% → 0.1% |    17.4ms → 4.9ms |     4 |     4.3ms → 1.2ms |    16.4ms → 3.8ms | `FlagDependencyUsagePlugin`   |
| -72.4% |   -8.73ms |   0.2% → 0.1% |    12.0ms → 3.3ms |    61 |     0.2ms → 0.1ms |    10.7ms → 1.9ms | `AssetModulesPlugin`          |
| -31.6% |   -8.30ms |   0.4% → 0.3% |   26.3ms → 18.0ms |     3 |     8.8ms → 6.0ms |   26.1ms → 17.8ms | `CopyPlugin`                  |
| -71.8% |   -4.83ms |  0.1% → <0.1% |     6.7ms → 1.9ms |     6 |     1.1ms → 0.3ms |     5.9ms → 0.9ms | `ESMModulesPlugin`            |
| -63.9% |   -4.77ms |  0.1% → <0.1% |     7.5ms → 2.7ms |    41 |     0.2ms → 0.1ms |     5.3ms → 1.6ms | `UseStrictPlugin`             |
| -56.1% |   -3.93ms |          0.1% |     7.0ms → 3.1ms |     2 |     3.5ms → 1.5ms |     6.5ms → 2.5ms | `SplitChunksPlugin`           |
| -92.5% |   -3.73ms |  0.1% → <0.1% |     4.0ms → 0.3ms |     4 |     1.0ms → 0.1ms |     3.9ms → 0.2ms | `WasmFinalizeExportsPlugin`   |
| -80.9% |   -3.23ms |  0.1% → <0.1% |     4.0ms → 0.8ms |     7 |     0.6ms → 0.1ms |     3.6ms → 0.3ms | `NodeStuffPlugin`             |
| -17.0% |   -1.50ms |          0.1% |     8.8ms → 7.3ms |     4 |     2.2ms → 1.8ms |     7.7ms → 6.2ms | `ModuleConcatenationPlugin`   |
| -47.6% |   -1.28ms |         <0.1% |     2.7ms → 1.4ms |     6 |     0.4ms → 0.2ms |     2.3ms → 1.0ms | `CircularModulesPlugin`       |
| -45.2% |   -1.20ms |         <0.1% |     2.7ms → 1.5ms |     6 |     0.4ms → 0.2ms |     1.5ms → 0.6ms | `AssignLibraryPlugin`         |
| -73.2% |   -0.80ms |         <0.1% |     1.1ms → 0.3ms |     4 |     0.3ms → 0.1ms |     1.0ms → 0.1ms | `EnsureChunkConditionsPlugin` |
| -29.9% |   -0.62ms |         <0.1% |     2.1ms → 1.4ms |    62 |   33.3µs → 23.4µs |             0.4ms | `ExternalModuleFactoryPlugin` |
| -64.4% |   -0.49ms |         <0.1% |     0.8ms → 0.3ms |     5 |     0.2ms → 0.1ms |     0.5ms → 0.1ms | `DataUriPlugin`               |

##### Parsing

| Change |    Delta |           % |              Time |  Count |           Mean |             Max | Span                                      |
| -----: | -------: | ----------: | ----------------: | -----: | -------------: | --------------: | ----------------------------------------- |
| -15.3% | -34.11ms | 3.5% → 3.4% | 223.1ms → 189.0ms | 60,953 |  3.7µs → 3.1µs | 16.5ms → 10.6ms | `JavascriptParser`                        |
| -52.8% | -10.98ms | 0.3% → 0.2% |    20.8ms → 9.8ms |    398 | 0.1ms → 24.6µs |   8.2ms → 0.6ms | `CommonJsExportsParserPlugin`             |
| -18.3% |  -1.19ms |        0.1% |     6.5ms → 5.3ms |  2,941 |  2.2µs → 1.8µs |   1.7ms → 0.6ms | `ImportParserPlugin`                      |
| -88.2% |  -0.39ms |       <0.1% |     0.4ms → 0.1ms |      4 | 0.1ms → 13.0µs |  0.4ms → 34.0µs | `AMDRequireDependenciesBlockParserPlugin` |

#### Threads

Threads with the largest change in contribution to each span's total time.

##### `NormalModuleFactory`

|  Change |     Delta |      % |              Time |   Count |           Mean |               Max | Thread      |
| ------: | --------: | -----: | ----------------: | ------: | -------------: | ----------------: | ----------- |
| +182.1% | +556.31ms | 100.0% | 305.5ms → 861.8ms | 32 → 34 | 9.5ms → 25.3ms | 207.7ms → 647.7ms | `(unnamed)` |

##### `HtmlModulesPlugin`

| Change |    Delta |      % |            Time |     Count |          Mean |             Max | Thread      |
| -----: | -------: | -----: | --------------: | --------: | ------------: | --------------: | ----------- |
| +55.8% | +21.99ms | 100.0% | 39.4ms → 61.4ms | 122 → 127 | 0.3ms → 0.5ms | 27.3ms → 44.7ms | `(unnamed)` |

##### `InnerGraphPlugin`

| Change |    Delta |      % |             Time |           Count |          Mean |            Max | Thread      |
| -----: | -------: | -----: | ---------------: | --------------: | ------------: | -------------: | ----------- |
| +14.9% | +13.25ms | 100.0% | 88.9ms → 102.1ms | 27,829 → 27,837 | 3.2µs → 3.7µs | 10.0ms → 7.3ms | `(unnamed)` |

##### `ESMImportDependencyParserPlugin`

| Change |   Delta |      % |            Time |         Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | --------------: | ------------: | ------------: | ------------: | ----------- |
| +17.1% | +7.63ms | 100.0% | 44.5ms → 52.1ms | 7,754 → 7,739 | 5.7µs → 6.7µs | 4.9ms → 6.1ms | `(unnamed)` |

##### `APIPlugin`

|  Change |   Delta |      % |           Time | Count |          Mean |           Max | Thread      |
| ------: | ------: | -----: | -------------: | ----: | ------------: | ------------: | ----------- |
| +103.8% | +6.48ms | 100.0% | 6.2ms → 12.7ms | 3,770 | 1.7µs → 3.4µs | 0.9ms → 5.6ms | `(unnamed)` |

##### `CleanPlugin`

|  Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| +581.6% | +5.50ms | 100.0% | 0.9ms → 6.4ms |     2 | 0.5ms → 3.2ms | 0.8ms → 6.2ms | `(unnamed)` |

##### `SideEffectsFlagPlugin`

| Change |   Delta |      % |            Time |           Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | --------------: | --------------: | ------------: | ------------: | ----------- |
|  +9.2% | +3.27ms | 100.0% | 35.7ms → 39.0ms | 20,053 → 20,061 | 1.8µs → 1.9µs | 5.2ms → 7.1ms | `(unnamed)` |

##### `JavascriptModulesPlugin`

| Change |   Delta |      % |            Time |     Count |  Mean |           Max | Thread      |
| -----: | ------: | -----: | --------------: | --------: | ----: | ------------: | ----------- |
| +19.4% | +2.32ms | 100.0% | 12.0ms → 14.3ms | 137 → 141 | 0.1ms | 1.3ms → 1.7ms | `(unnamed)` |

##### `CompatibilityPlugin`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| +38.3% | +2.23ms | 100.0% | 5.8ms → 8.0ms | 3,803 | 1.5µs → 2.1µs | 0.2ms → 0.7ms | `(unnamed)` |

##### `DefinePlugin`

| Change |   Delta |      % |          Time | Count |            Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | --------------: | ------------: | ----------- |
| +42.7% | +2.00ms | 100.0% | 4.7ms → 6.7ms |   299 | 15.7µs → 22.4µs | 2.2ms → 2.8ms | `(unnamed)` |

##### `CommonJsImportsParserPlugin`

| Change |   Delta |      % |          Time |         Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ------------: | ------------: | ------------: | ----------- |
| +44.4% | +0.98ms | 100.0% | 2.2ms → 3.2ms | 1,365 → 1,425 | 1.6µs → 2.2µs | 0.3ms → 0.5ms | `(unnamed)` |

##### `RuntimePlugin`

| Change |   Delta |      % |          Time | Count |            Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | --------------: | ------------: | ----------- |
| +55.6% | +0.97ms | 100.0% | 1.7ms → 2.7ms |    73 | 23.8µs → 37.1µs | 0.5ms → 0.9ms | `(unnamed)` |

##### `FlagDependencyExportsPlugin`

| Change |   Delta |      % |            Time | Count |          Mean |             Max | Thread      |
| -----: | ------: | -----: | --------------: | ----: | ------------: | --------------: | ----------- |
|  +6.9% | +0.96ms | 100.0% | 13.9ms → 14.9ms |     4 | 3.5ms → 3.7ms | 11.2ms → 13.4ms | `(unnamed)` |

##### `ImportMetaPlugin`

| Change |   Delta |      % |          Time |         Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ------------: | ------------: | ------------: | ----------- |
|  +8.5% | +0.75ms | 100.0% | 8.8ms → 9.5ms | 6,423 → 6,431 | 1.4µs → 1.5µs | 1.4ms → 1.0ms | `(unnamed)` |

##### `URLParserPlugin`

| Change |   Delta |      % |          Time | Count |            Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | --------------: | ------------: | ----------- |
| +39.2% | +0.72ms | 100.0% | 1.8ms → 2.5ms |    72 | 25.4µs → 35.3µs | 0.4ms → 0.8ms | `(unnamed)` |

##### `ChunkPrefetchPreloadPlugin`

|  Change |   Delta |      % |          Time | Count |           Mean |           Max | Thread      |
| ------: | ------: | -----: | ------------: | ----: | -------------: | ------------: | ----------- |
| +162.5% | +0.56ms | 100.0% | 0.3ms → 0.9ms |    12 | 28.7µs → 0.1ms | 0.1ms → 0.5ms | `(unnamed)` |

##### `ResourceHintPlugin`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| +81.9% | +0.52ms | 100.0% | 0.6ms → 1.1ms |     7 | 0.1ms → 0.2ms | 0.3ms → 0.8ms | `(unnamed)` |

##### `ESMDetectionParserPlugin`

| Change |   Delta |      % |          Time | Count |            Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | --------------: | ------------: | ----------- |
| +48.2% | +0.49ms | 100.0% | 1.0ms → 1.5ms |    35 | 29.3µs → 43.4µs | 0.2ms → 0.5ms | `(unnamed)` |

##### `ESMTopLevelThisParserPlugin`

|  Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| +137.6% | +0.41ms | 100.0% | 0.3ms → 0.7ms |   171 | 1.7µs → 4.1µs | 0.1ms → 0.5ms | `(unnamed)` |

##### `AMDPlugin`

| Change |   Delta |      % |          Time | Count |  Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ----: | ------------: | ----------- |
| +47.2% | +0.27ms | 100.0% | 0.6ms → 0.9ms |     8 | 0.1ms | 0.2ms → 0.3ms | `(unnamed)` |

##### `ImportPlugin`

| Change |   Delta |      % |          Time | Count |  Mean |   Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ----: | ----: | ----------- |
| +38.2% | +0.16ms | 100.0% | 0.4ms → 0.6ms | 7 → 9 | 0.1ms | 0.2ms | `(unnamed)` |

##### `WorkerAndWorkletPlugin`

| Change |   Delta |      % |          Time | Count |  Mean |   Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ----: | ----: | ----------- |
| +11.0% | +0.09ms | 100.0% | 0.8ms → 0.9ms |     3 | 0.3ms | 0.5ms | `(unnamed)` |

##### `EntryOptionPlugin`

| Change |   Delta |      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ------: | -----: | ----: | ----: | ----: | ----: | ----------- |
| +16.6% | +0.08ms | 100.0% | 0.5ms |     1 | 0.5ms | 0.5ms | `(unnamed)` |

##### `URLPlugin`

| Change |   Delta |      % |          Time | Count |           Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | -------------: | ------------: | ----------- |
| +30.8% | +0.07ms | 100.0% | 0.2ms → 0.3ms |     6 | 39.0µs → 0.1ms | 0.1ms → 0.2ms | `(unnamed)` |

##### `ImportMetaContextPlugin`

| Change |   Delta |      % |          Time | Count |  Mean |   Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ----: | ----: | ----------- |
| +17.5% | +0.06ms | 100.0% | 0.3ms → 0.4ms |     6 | 0.1ms | 0.2ms | `(unnamed)` |

##### `AMDDefineDependencyParserPlugin`

| Change |   Delta |      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ------: | -----: | ----: | ----: | ----: | ----: | ----------- |
| +13.6% | +0.06ms | 100.0% | 0.5ms |     1 | 0.5ms | 0.5ms | `(unnamed)` |

##### `ESMExportDependencyParserPlugin`

| Change |    Delta |      % |            Time |  Count |  Mean |           Max | Thread      |
| -----: | -------: | -----: | --------------: | -----: | ----: | ------------: | ----------- |
|  +0.2% | +38.00µs | 100.0% | 19.9ms → 20.0ms | 16,079 | 1.2µs | 2.3ms → 0.8ms | `(unnamed)` |

##### `TerserPlugin`

| Change |     Delta |      % |          Time | Count |              Mean |           Max | Thread      |
| -----: | --------: | -----: | ------------: | ----: | ----------------: | ------------: | ----------- |
| -16.0% | -503.13ms | 100.0% | 3.14s → 2.64s |    14 | 224.2ms → 188.3ms | 3.13s → 2.63s | `(unnamed)` |

##### `EntryPlugin`

| Change |     Delta |      % |          Time | Count |              Mean |           Max | Thread      |
| -----: | --------: | -----: | ------------: | ----: | ----------------: | ------------: | ----------- |
|  -8.5% | -174.40ms | 100.0% | 2.06s → 1.88s |     3 | 685.1ms → 627.0ms | 2.06s → 1.88s | `(unnamed)` |

##### `CssMinimizerPlugin`

| Change |    Delta |      % |              Time | Count |            Mean |               Max | Thread      |
| -----: | -------: | -----: | ----------------: | ----: | --------------: | ----------------: | ----------- |
|  -8.1% | -48.27ms | 100.0% | 593.9ms → 545.6ms |    10 | 59.4ms → 54.6ms | 593.0ms → 545.1ms | `(unnamed)` |

##### `ConstPlugin`

| Change |    Delta |      % |              Time | Count |            Mean |            Max | Thread      |
| -----: | -------: | -----: | ----------------: | ----: | --------------: | -------------: | ----------- |
| -24.8% | -43.01ms | 100.0% | 173.7ms → 130.7ms | 7,150 | 24.3µs → 18.3µs | 16.5ms → 6.9ms | `(unnamed)` |

##### `JavascriptParser`

| Change |    Delta |      % |              Time |  Count |          Mean |             Max | Thread      |
| -----: | -------: | -----: | ----------------: | -----: | ------------: | --------------: | ----------- |
| -15.3% | -34.11ms | 100.0% | 223.1ms → 189.0ms | 60,953 | 3.7µs → 3.1µs | 16.5ms → 10.6ms | `(unnamed)` |

##### `HtmlWebpackPlugin`

| Change |    Delta |      % |             Time | Count |            Mean |              Max | Thread      |
| -----: | -------: | -----: | ---------------: | ----: | --------------: | ---------------: | ----------- |
| -21.6% | -27.03ms | 100.0% | 125.1ms → 98.1ms |     5 | 25.0ms → 19.6ms | 124.5ms → 97.8ms | `(unnamed)` |

##### `SourceMapDevToolPlugin`

| Change |    Delta |      % |            Time | Count |          Mean |             Max | Thread      |
| -----: | -------: | -----: | --------------: | ----: | ------------: | --------------: | ----------- |
| -38.9% | -18.14ms | 100.0% | 46.6ms → 28.4ms |    10 | 4.7ms → 2.8ms | 45.1ms → 27.4ms | `(unnamed)` |

##### `FlagDependencyUsagePlugin`

| Change |    Delta |      % |           Time | Count |          Mean |            Max | Thread      |
| -----: | -------: | -----: | -------------: | ----: | ------------: | -------------: | ----------- |
| -71.8% | -12.49ms | 100.0% | 17.4ms → 4.9ms |     4 | 4.3ms → 1.2ms | 16.4ms → 3.8ms | `(unnamed)` |

##### `CommonJsExportsParserPlugin`

| Change |    Delta |      % |           Time | Count |           Mean |           Max | Thread      |
| -----: | -------: | -----: | -------------: | ----: | -------------: | ------------: | ----------- |
| -52.8% | -10.98ms | 100.0% | 20.8ms → 9.8ms |   398 | 0.1ms → 24.6µs | 8.2ms → 0.6ms | `(unnamed)` |

##### `AssetModulesPlugin`

| Change |   Delta |      % |           Time | Count |          Mean |            Max | Thread      |
| -----: | ------: | -----: | -------------: | ----: | ------------: | -------------: | ----------- |
| -72.4% | -8.73ms | 100.0% | 12.0ms → 3.3ms |    61 | 0.2ms → 0.1ms | 10.7ms → 1.9ms | `(unnamed)` |

##### `CopyPlugin`

| Change |   Delta |      % |            Time | Count |          Mean |             Max | Thread      |
| -----: | ------: | -----: | --------------: | ----: | ------------: | --------------: | ----------- |
| -31.6% | -8.30ms | 100.0% | 26.3ms → 18.0ms |     3 | 8.8ms → 6.0ms | 26.1ms → 17.8ms | `(unnamed)` |

##### `ESMModulesPlugin`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| -71.8% | -4.83ms | 100.0% | 6.7ms → 1.9ms |     6 | 1.1ms → 0.3ms | 5.9ms → 0.9ms | `(unnamed)` |

##### `UseStrictPlugin`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| -63.9% | -4.77ms | 100.0% | 7.5ms → 2.7ms |    41 | 0.2ms → 0.1ms | 5.3ms → 1.6ms | `(unnamed)` |

##### `SplitChunksPlugin`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| -56.1% | -3.93ms | 100.0% | 7.0ms → 3.1ms |     2 | 3.5ms → 1.5ms | 6.5ms → 2.5ms | `(unnamed)` |

##### `WasmFinalizeExportsPlugin`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| -92.5% | -3.73ms | 100.0% | 4.0ms → 0.3ms |     4 | 1.0ms → 0.1ms | 3.9ms → 0.2ms | `(unnamed)` |

##### `NodeStuffPlugin`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| -80.9% | -3.23ms | 100.0% | 4.0ms → 0.8ms |     7 | 0.6ms → 0.1ms | 3.6ms → 0.3ms | `(unnamed)` |

##### `ModuleConcatenationPlugin`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| -17.0% | -1.50ms | 100.0% | 8.8ms → 7.3ms |     4 | 2.2ms → 1.8ms | 7.7ms → 6.2ms | `(unnamed)` |

##### `CircularModulesPlugin`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| -47.6% | -1.28ms | 100.0% | 2.7ms → 1.4ms |     6 | 0.4ms → 0.2ms | 2.3ms → 1.0ms | `(unnamed)` |

##### `AssignLibraryPlugin`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| -45.2% | -1.20ms | 100.0% | 2.7ms → 1.5ms |     6 | 0.4ms → 0.2ms | 1.5ms → 0.6ms | `(unnamed)` |

##### `ImportParserPlugin`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| -18.3% | -1.19ms | 100.0% | 6.5ms → 5.3ms | 2,941 | 2.2µs → 1.8µs | 1.7ms → 0.6ms | `(unnamed)` |

##### `EnsureChunkConditionsPlugin`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| -73.2% | -0.80ms | 100.0% | 1.1ms → 0.3ms |     4 | 0.3ms → 0.1ms | 1.0ms → 0.1ms | `(unnamed)` |

##### `ExternalModuleFactoryPlugin`

| Change |   Delta |      % |          Time | Count |            Mean |   Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | --------------: | ----: | ----------- |
| -29.9% | -0.62ms | 100.0% | 2.1ms → 1.4ms |    62 | 33.3µs → 23.4µs | 0.4ms | `(unnamed)` |

##### `DataUriPlugin`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| -64.4% | -0.49ms | 100.0% | 0.8ms → 0.3ms |     5 | 0.2ms → 0.1ms | 0.5ms → 0.1ms | `(unnamed)` |

##### `AMDRequireDependenciesBlockParserPlugin`

| Change |   Delta |      % |          Time | Count |           Mean |            Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | -------------: | -------------: | ----------- |
| -88.2% | -0.39ms | 100.0% | 0.4ms → 0.1ms |     4 | 0.1ms → 13.0µs | 0.4ms → 34.0µs | `(unnamed)` |

#### Parents

Parent spans with the largest change in contribution to each span's total time.

##### `NormalModuleFactory`

|  Change |     Delta |             % |              Time |   Count |            Mean |               Max | Parent                |
| ------: | --------: | ------------: | ----------------: | ------: | --------------: | ----------------: | --------------------- |
| +183.0% | +556.66ms | 99.6% → 99.9% | 304.2ms → 860.9ms | 24 → 25 | 12.7ms → 34.4ms | 207.3ms → 647.6ms | `NormalModuleFactory` |
| +182.1% | +556.31ms |        100.0% | 305.5ms → 861.8ms |   8 → 9 | 38.2ms → 95.8ms | 207.7ms → 647.7ms | `EntryPlugin`         |

##### `HtmlModulesPlugin`

| Change |    Delta |             % |            Time |   Count |          Mean |             Max | Parent                |
| -----: | -------: | ------------: | --------------: | ------: | ------------: | --------------: | --------------------- |
| +56.5% | +21.79ms | 97.8% → 98.3% | 38.5ms → 60.3ms | 40 → 51 | 1.0ms → 1.2ms | 27.3ms → 44.7ms | `NormalModuleFactory` |
| -27.5% |  -0.12ms |   1.1% → 0.5% |   0.4ms → 0.3ms | 72 → 62 | 6.0µs → 5.0µs | 48.0µs → 47.0µs | `EntryPlugin`         |
| -17.8% |  -0.08ms |   1.1% → 0.6% |           0.4ms |   2 → 4 | 0.2ms → 0.1ms |   0.4ms → 0.3ms | `HtmlModulesPlugin`   |

##### `InnerGraphPlugin`

|   Change |    Delta |             % |            Time |           Count |           Mean |             Max | Parent                            |
| -------: | -------: | ------------: | --------------: | --------------: | -------------: | --------------: | --------------------------------- |
| +1748.3% | +52.26ms |  3.4% → 54.1% |  3.0ms → 55.2ms |    451 → 14,004 |  6.6µs → 3.9µs |   0.5ms → 7.3ms | `NormalModuleFactory`             |
|   -43.4% | -30.98ms | 80.3% → 39.6% | 71.4ms → 40.4ms | 24,744 → 11,191 |  2.9µs → 3.6µs |  10.0ms → 5.3ms | `EntryPlugin`                     |
|   -95.5% |  -8.26ms |   9.7% → 0.4% |   8.6ms → 0.4ms |             482 | 17.9µs → 0.8µs |  8.1ms → 11.0µs | `CommonJsExportsParserPlugin`     |
|   -25.8% |  -0.62ms |   2.7% → 1.7% |   2.4ms → 1.8ms |           1,138 |  2.1µs → 1.6µs |   0.2ms → 0.1ms | `InnerGraphPlugin`                |
|   +26.8% |  +0.24ms |   1.0% → 1.1% |   0.9ms → 1.1ms |             989 |  0.9µs → 1.1µs | 21.0µs → 18.0µs | `ESMImportDependencyParserPlugin` |

##### `ESMImportDependencyParserPlugin`

|   Change |    Delta |             % |            Time |         Count |            Mean |           Max | Parent                            |
| -------: | -------: | ------------: | --------------: | ------------: | --------------: | ------------: | --------------------------------- |
| +4054.8% | +13.83ms |  0.8% → 27.2% |  0.3ms → 14.2ms |   108 → 4,164 |   3.2µs → 3.4µs | 0.1ms → 6.1ms | `NormalModuleFactory`             |
|   -28.3% | -11.10ms | 88.1% → 53.9% | 39.2ms → 28.1ms | 6,605 → 2,549 |  5.9µs → 11.0µs | 4.9ms → 2.8ms | `EntryPlugin`                     |
|  +102.0% |  +4.89ms | 10.8% → 18.6% |   4.8ms → 9.7ms |     458 → 427 | 10.5µs → 22.7µs | 1.5ms → 5.2ms | `InnerGraphPlugin`                |
|   +72.9% |  +3.82ms | 11.8% → 17.4% |   5.2ms → 9.1ms |           422 | 12.4µs → 21.5µs | 0.5ms → 4.5ms | `ESMImportDependencyParserPlugin` |
|  +650.0% | +13.00µs |         <0.1% |  2.0µs → 15.0µs |        1 → 17 |   2.0µs → 0.9µs | 2.0µs → 1.0µs | `SideEffectsFlagPlugin`           |

##### `APIPlugin`

|  Change |   Delta |             % |            Time |         Count |           Mean |           Max | Parent                            |
| ------: | ------: | ------------: | --------------: | ------------: | -------------: | ------------: | --------------------------------- |
| +540.0% | +8.34ms | 24.7% → 77.6% |   1.5ms → 9.9ms |    82 → 1,651 | 18.8µs → 6.0µs | 0.9ms → 5.6ms | `NormalModuleFactory`             |
|  -47.2% | -1.97ms | 66.6% → 17.3% |   4.2ms → 2.2ms | 3,475 → 1,906 |          1.2µs |         0.3ms | `EntryPlugin`                     |
|  +43.1% | +0.06ms |   2.2% → 1.5% |   0.1ms → 0.2ms |             1 |  0.1ms → 0.2ms | 0.1ms → 0.2ms | `HtmlModulesPlugin`               |
|  -24.3% | -9.00µs |   0.6% → 0.2% | 37.0µs → 28.0µs |            44 |  0.8µs → 0.6µs | 3.0µs → 1.0µs | `CommonJsExportsParserPlugin`     |
|   +5.6% | +5.00µs |   1.4% → 0.7% |           0.1ms |           101 |          0.9µs | 2.0µs → 5.0µs | `ESMImportDependencyParserPlugin` |

##### `SideEffectsFlagPlugin`

|  Change |    Delta |             % |            Time |          Count |          Mean |             Max | Parent                            |
| ------: | -------: | ------------: | --------------: | -------------: | ------------: | --------------: | --------------------------------- |
| +437.8% | +12.50ms |  8.0% → 39.4% |  2.9ms → 15.4ms |    449 → 9,530 | 6.4µs → 1.6µs |   0.3ms → 1.8ms | `NormalModuleFactory`             |
|  -26.2% |  -7.23ms | 77.3% → 52.2% | 27.6ms → 20.3ms | 17,913 → 8,832 | 1.5µs → 2.3µs |   5.2ms → 7.1ms | `EntryPlugin`                     |
|  -31.7% |  -0.32ms |   2.8% → 1.8% |   1.0ms → 0.7ms |            668 | 1.5µs → 1.0µs |  0.2ms → 31.0µs | `InnerGraphPlugin`                |
|  +18.5% |  +0.11ms |   1.6% → 1.8% |   0.6ms → 0.7ms |            701 | 0.8µs → 1.0µs | 11.0µs → 12.0µs | `ESMImportDependencyParserPlugin` |
|  -26.6% |  -0.07ms |   0.8% → 0.5% |   0.3ms → 0.2ms |            294 | 0.9µs → 0.7µs |  18.0µs → 2.0µs | `CommonJsExportsParserPlugin`     |

##### `JavascriptModulesPlugin`

| Change |   Delta |             % |          Time |   Count |            Mean |           Max | Parent                    |
| -----: | ------: | ------------: | ------------: | ------: | --------------: | ------------: | ------------------------- |
| +40.3% | +1.54ms | 31.8% → 37.4% | 3.8ms → 5.4ms | 84 → 78 |  45.4µs → 0.1ms | 1.0ms → 1.2ms | `EntryPlugin`             |
|  +8.3% | +0.39ms | 39.2% → 35.5% | 4.7ms → 5.1ms | 25 → 31 |           0.2ms | 1.3ms → 1.7ms | `NormalModuleFactory`     |
| +90.3% | +0.36ms |   3.3% → 5.3% | 0.4ms → 0.8ms | 18 → 22 | 22.3µs → 34.7µs | 0.2ms → 0.3ms | `JavascriptModulesPlugin` |
| +77.6% | +0.35ms |   3.7% → 5.6% | 0.4ms → 0.8ms |       2 |   0.2ms → 0.4ms | 0.4ms → 0.8ms | `HtmlModulesPlugin`       |

##### `CompatibilityPlugin`

|  Change |   Delta |             % |            Time |         Count |           Mean |            Max | Parent                        |
| ------: | ------: | ------------: | --------------: | ------------: | -------------: | -------------: | ----------------------------- |
| +520.2% | +3.25ms | 10.8% → 48.3% |   0.6ms → 3.9ms |    88 → 1,659 |  7.1µs → 2.3µs |  0.1ms → 0.7ms | `NormalModuleFactory`         |
|  -23.0% | -1.08ms | 80.7% → 44.9% |   4.7ms → 3.6ms | 3,500 → 1,929 |  1.3µs → 1.9µs |  0.2ms → 0.3ms | `EntryPlugin`                 |
| +101.3% | +0.08ms |   1.4% → 2.0% |   0.1ms → 0.2ms |             2 | 39.5µs → 0.1ms | 48.0µs → 0.1ms | `HtmlModulesPlugin`           |
|  -39.8% | -0.07ms |   3.0% → 1.3% |   0.2ms → 0.1ms |            67 |  2.6µs → 1.6µs |          0.1ms | `InnerGraphPlugin`            |
|  -19.0% | -8.00µs |   0.7% → 0.4% | 42.0µs → 34.0µs |            44 |  1.0µs → 0.8µs |  3.0µs → 2.0µs | `CommonJsExportsParserPlugin` |

##### `DefinePlugin`

|  Change |   Delta |             % |            Time |     Count |           Mean |           Max | Parent                            |
| ------: | ------: | ------------: | --------------: | --------: | -------------: | ------------: | --------------------------------- |
| +177.3% | +0.99ms | 11.9% → 23.0% |   0.6ms → 1.5ms |        12 | 46.3µs → 0.1ms | 0.3ms → 1.0ms | `JavascriptParser`                |
|  +22.4% | +0.19ms | 18.4% → 15.8% |   0.9ms → 1.1ms | 256 → 250 |  3.4µs → 4.2µs | 0.2ms → 0.4ms | `EntryPlugin`                     |
|  +17.7% | +0.15ms | 17.7% → 14.6% |   0.8ms → 1.0ms |   11 → 17 |          0.1ms | 0.6ms → 0.7ms | `NormalModuleFactory`             |
|  +39.5% | +0.10ms |   5.3% → 5.2% |   0.2ms → 0.3ms |         1 |  0.2ms → 0.3ms | 0.2ms → 0.3ms | `HtmlModulesPlugin`               |
|  -14.3% | -3.00µs |   0.4% → 0.3% | 21.0µs → 18.0µs |        16 |  1.3µs → 1.1µs | 3.0µs → 2.0µs | `ESMImportDependencyParserPlugin` |

##### `CommonJsImportsParserPlugin`

|   Change |    Delta |             % |            Time |       Count |           Mean |            Max | Parent                            |
| -------: | -------: | ------------: | --------------: | ----------: | -------------: | -------------: | --------------------------------- |
| +1090.0% |  +1.53ms |  6.3% → 52.1% |   0.1ms → 1.7ms |  59 → 1,150 |  2.4µs → 1.4µs | 45.0µs → 0.1ms | `NormalModuleFactory`             |
|   -40.8% |  -0.61ms | 67.5% → 27.7% |   1.5ms → 0.9ms | 1,202 → 171 |  1.2µs → 5.2µs |  0.1ms → 0.5ms | `EntryPlugin`                     |
|   +21.6% |  +0.08ms | 17.1% → 14.4% |   0.4ms → 0.5ms |          46 | 8.2µs → 10.0µs |  0.3ms → 0.4ms | `InnerGraphPlugin`                |
|   -40.7% | -11.00µs |   1.2% → 0.5% | 27.0µs → 16.0µs |          10 |  2.7µs → 1.6µs |  5.0µs → 3.0µs | `ESMImportDependencyParserPlugin` |
|    -6.8% |  -3.00µs |   2.0% → 1.3% | 44.0µs → 41.0µs |          44 |  1.0µs → 0.9µs |          4.0µs | `CommonJsExportsParserPlugin`     |

##### `RuntimePlugin`

|  Change |   Delta |             % |          Time | Count |            Mean |             Max | Parent                    |
| ------: | ------: | ------------: | ------------: | ----: | --------------: | --------------: | ------------------------- |
| +210.1% | +0.73ms | 19.9% → 39.7% | 0.3ms → 1.1ms |     4 |   0.1ms → 0.3ms |   0.2ms → 0.9ms | `JavascriptModulesPlugin` |
|  +15.9% | +0.12ms | 44.5% → 33.1% | 0.8ms → 0.9ms |    46 | 16.8µs → 19.5µs |           0.5ms | `EntryPlugin`             |
|   -1.0% | -1.00µs |   6.0% → 3.8% |         0.1ms |     4 | 26.3µs → 26.0µs | 42.0µs → 39.0µs | `NormalModuleFactory`     |

##### `FlagDependencyExportsPlugin`

| Change |   Delta |            % |            Time | Count |            Mean |             Max | Parent                |
| -----: | ------: | -----------: | --------------: | ----: | --------------: | --------------: | --------------------- |
| -50.7% | -1.27ms | 18.0% → 8.3% |   2.5ms → 1.2ms |     1 |   2.5ms → 1.2ms |   2.5ms → 1.2ms | `NormalModuleFactory` |
| +27.3% | +3.00µs |         0.1% | 11.0µs → 14.0µs |     1 | 11.0µs → 14.0µs | 11.0µs → 14.0µs | `EntryPlugin`         |

##### `ImportMetaPlugin`

|  Change |   Delta |             % |          Time |         Count |          Mean |            Max | Parent                            |
| ------: | ------: | ------------: | ------------: | ------------: | ------------: | -------------: | --------------------------------- |
| +149.4% | +2.02ms | 15.4% → 35.4% | 1.4ms → 3.4ms |    21 → 1,497 | 0.1ms → 2.3µs |  0.9ms → 1.0ms | `NormalModuleFactory`             |
|  -32.1% | -1.07ms | 38.0% → 23.8% | 3.3ms → 2.3ms |         2,411 | 1.4µs → 0.9µs | 1.4ms → 28.0µs | `JavascriptParser`                |
|  -16.8% | -0.43ms | 29.1% → 22.3% | 2.5ms → 2.1ms | 2,964 → 1,488 | 0.9µs → 1.4µs |  0.1ms → 0.4ms | `EntryPlugin`                     |
|  +30.1% | +0.11ms |   4.0% → 4.9% | 0.4ms → 0.5ms |           354 | 1.0µs → 1.3µs |          0.1ms | `ConstPlugin`                     |
|  +48.2% | +0.09ms |   2.2% → 3.0% | 0.2ms → 0.3ms |           243 | 0.8µs → 1.2µs |  8.0µs → 0.1ms | `ESMImportDependencyParserPlugin` |

##### `URLParserPlugin`

| Change |    Delta |             % |            Time | Count |            Mean |             Max | Parent                            |
| -----: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | --------------------------------- |
| +69.3% |  +0.53ms | 42.1% → 51.2% |   0.8ms → 1.3ms |    25 |  30.7µs → 0.1ms |   0.3ms → 0.8ms | `EntryPlugin`                     |
| +16.7% |  +0.15ms | 48.6% → 40.7% |   0.9ms → 1.0ms |    29 | 30.6µs → 35.7µs |   0.4ms → 0.5ms | `InnerGraphPlugin`                |
| +23.8% | +35.00µs |   8.1% → 7.2% |   0.1ms → 0.2ms |    15 |  9.8µs → 12.1µs |           0.1ms | `JavascriptParser`                |
| +20.0% |  +3.00µs |   0.8% → 0.7% | 15.0µs → 18.0µs |     1 | 15.0µs → 18.0µs | 15.0µs → 18.0µs | `ESMImportDependencyParserPlugin` |
| -33.3% |  -3.00µs |   0.5% → 0.2% |   9.0µs → 6.0µs |     2 |   4.5µs → 3.0µs |   6.0µs → 3.0µs | `SideEffectsFlagPlugin`           |

##### `ChunkPrefetchPreloadPlugin`

| Change |    Delta |             % |  Time | Count |           Mean |             Max | Parent                |
| -----: | -------: | ------------: | ----: | ----: | -------------: | --------------: | --------------------- |
| +38.2% | +21.00µs |  16.0% → 8.4% | 0.1ms |     7 | 7.9µs → 10.9µs | 18.0µs → 20.0µs | `EntryPlugin`         |
|  -5.4% | -11.00µs | 59.0% → 21.3% | 0.2ms |     2 |          0.1ms |           0.1ms | `NormalModuleFactory` |

##### `ResourceHintPlugin`

| Change |   Delta |             % |            Time | Count |          Mean |             Max | Parent                |
| -----: | ------: | ------------: | --------------: | ----: | ------------: | --------------: | --------------------- |
|  -2.1% | -4.00µs | 29.7% → 16.0% |           0.2ms |     1 |         0.2ms |           0.2ms | `NormalModuleFactory` |
| +17.6% | +3.00µs |   2.7% → 1.7% | 17.0µs → 20.0µs |     4 | 4.3µs → 5.0µs | 13.0µs → 14.0µs | `EntryPlugin`         |

##### `ESMDetectionParserPlugin`

|  Change |   Delta |             % |            Time |   Count |            Mean |             Max | Parent                |
| ------: | ------: | ------------: | --------------: | ------: | --------------: | --------------: | --------------------- |
| +255.4% | +0.69ms | 26.3% → 63.0% |   0.3ms → 1.0ms |  8 → 11 |  33.6µs → 0.1ms |   0.2ms → 0.5ms | `NormalModuleFactory` |
|  -26.4% | -0.20ms | 72.3% → 35.9% |   0.7ms → 0.5ms | 25 → 22 | 29.6µs → 24.8µs |           0.1ms | `EntryPlugin`         |
|  +13.3% | +2.00µs |   1.5% → 1.1% | 15.0µs → 17.0µs |       2 |   7.5µs → 8.5µs | 13.0µs → 15.0µs | `ConstPlugin`         |

##### `ESMTopLevelThisParserPlugin`

| Change |    Delta |            % |           Time |    Count |          Mean |            Max | Parent                        |
| -----: | -------: | -----------: | -------------: | -------: | ------------: | -------------: | ----------------------------- |
|    new |  +0.61ms | 0.0% → 86.6% |    0ms → 0.6ms |   0 → 92 |   0ms → 6.6µs |    0ms → 0.5ms | `NormalModuleFactory`         |
| -90.0% |  -0.23ms | 84.7% → 3.6% | 0.3ms → 25.0µs | 122 → 30 | 2.0µs → 0.8µs |  0.1ms → 2.0µs | `EntryPlugin`                 |
| +62.5% | +25.00µs | 13.6% → 9.3% | 40.0µs → 0.1ms |       45 | 0.9µs → 1.4µs | 3.0µs → 16.0µs | `InnerGraphPlugin`            |
| -50.0% |  -1.00µs |  0.7% → 0.1% |  2.0µs → 1.0µs |        1 | 2.0µs → 1.0µs |  2.0µs → 1.0µs | `CommonJsExportsParserPlugin` |

##### `AMDPlugin`

|  Change |    Delta |             % |            Time | Count |            Mean |             Max | Parent                |
| ------: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | --------------------- |
| +243.1% |  +0.18ms | 12.4% → 28.9% |   0.1ms → 0.2ms |     2 |  36.0µs → 0.1ms |  46.0µs → 0.2ms | `EntryPlugin`         |
|  +28.8% |  +0.06ms | 37.7% → 33.0% |   0.2ms → 0.3ms |     1 |   0.2ms → 0.3ms |   0.2ms → 0.3ms | `HtmlModulesPlugin`   |
|  +18.8% | +12.00µs |  11.0% → 8.9% |           0.1ms |     1 |           0.1ms |           0.1ms | `NormalModuleFactory` |
|  +21.9% |  +7.00µs |   5.5% → 4.6% | 32.0µs → 39.0µs |     3 | 10.7µs → 13.0µs | 29.0µs → 36.0µs | `JavascriptParser`    |

##### `ImportPlugin`

|  Change |    Delta |             % |            Time | Count |            Mean |             Max | Parent                |
| ------: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | --------------------- |
| +125.8% |  +0.08ms | 14.7% → 24.1% |           0.1ms |     3 | 20.7µs → 46.7µs |  29.0µs → 0.1ms | `EntryPlugin`         |
|   +9.8% | +26.00µs | 62.7% → 49.8% |           0.3ms | 2 → 3 |           0.1ms |           0.2ms | `NormalModuleFactory` |
|  +27.8% |  +5.00µs |   4.3% → 4.0% | 18.0µs → 23.0µs |     1 | 18.0µs → 23.0µs | 18.0µs → 23.0µs | `HtmlModulesPlugin`   |

##### `WorkerAndWorkletPlugin`

| Change |    Delta |             % |  Time | Count |  Mean |   Max | Parent                |
| -----: | -------: | ------------: | ----: | ----: | ----: | ----: | --------------------- |
| +28.2% | +20.00µs |   8.6% → 9.9% | 0.1ms |     1 | 0.1ms | 0.1ms | `EntryPlugin`         |
|  +0.4% |  +2.00µs | 57.5% → 52.1% | 0.5ms |     1 | 0.5ms | 0.5ms | `NormalModuleFactory` |

##### `URLPlugin`

| Change |    Delta |             % |            Time | Count |            Mean |             Max | Parent                |
| -----: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | --------------------- |
| +34.3% | +49.00µs | 61.1% → 62.7% |   0.1ms → 0.2ms |     2 |           0.1ms |   0.1ms → 0.2ms | `NormalModuleFactory` |
| +37.5% | +15.00µs | 17.1% → 18.0% |  40.0µs → 0.1ms |     2 | 20.0µs → 27.5µs | 30.0µs → 48.0µs | `EntryPlugin`         |
| +33.3% |  +5.00µs |   6.4% → 6.5% | 15.0µs → 20.0µs |     1 | 15.0µs → 20.0µs | 15.0µs → 20.0µs | `HtmlModulesPlugin`   |

##### `ImportMetaContextPlugin`

| Change |    Delta |             % |            Time | Count |            Mean |             Max | Parent                |
| -----: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | --------------------- |
| +94.6% | +35.00µs | 11.6% → 19.1% |  37.0µs → 0.1ms |     2 | 18.5µs → 36.0µs |  30.0µs → 0.1ms | `EntryPlugin`         |
| +13.2% | +29.00µs | 68.4% → 66.0% |           0.2ms |     2 |           0.1ms |           0.2ms | `NormalModuleFactory` |
| +29.4% |  +5.00µs |   5.3% → 5.9% | 17.0µs → 22.0µs |     1 | 17.0µs → 22.0µs | 17.0µs → 22.0µs | `HtmlModulesPlugin`   |

##### `AMDDefineDependencyParserPlugin`

|  Change |   Delta |             % |        Time | Count |        Mean |         Max | Parent                |
| ------: | ------: | ------------: | ----------: | ----: | ----------: | ----------: | --------------------- |
|     new | +0.53ms | 0.0% → 100.0% | 0ms → 0.5ms | 0 → 1 | 0ms → 0.5ms | 0ms → 0.5ms | `EntryPlugin`         |
| removed | -0.46ms | 100.0% → 0.0% | 0.5ms → 0ms | 1 → 0 | 0.5ms → 0ms | 0.5ms → 0ms | `NormalModuleFactory` |

##### `ESMExportDependencyParserPlugin`

|   Change |    Delta |             % |           Time |          Count |          Mean |           Max | Parent                            |
| -------: | -------: | ------------: | -------------: | -------------: | ------------: | ------------: | --------------------------------- |
|   -44.9% |  -7.75ms | 86.6% → 47.6% | 17.3ms → 9.5ms | 14,512 → 6,968 | 1.2µs → 1.4µs | 2.3ms → 0.6ms | `EntryPlugin`                     |
| +1133.0% |  +7.24ms |  3.2% → 39.5% |  0.6ms → 7.9ms |    238 → 7,782 | 2.7µs → 1.0µs | 0.1ms → 0.6ms | `NormalModuleFactory`             |
|  +215.1% |  +0.83ms |   1.9% → 6.1% |  0.4ms → 1.2ms |            479 | 0.8µs → 2.5µs | 4.0µs → 0.8ms | `InnerGraphPlugin`                |
|   -18.3% |  -0.27ms |   7.3% → 5.9% |  1.5ms → 1.2ms |            600 | 2.4µs → 2.0µs | 1.0ms → 0.6ms | `ESMImportDependencyParserPlugin` |
|    -5.6% | -11.00µs |   1.0% → 0.9% |          0.2ms |            250 | 0.8µs → 0.7µs | 3.0µs → 9.0µs | `CommonJsExportsParserPlugin`     |

##### `TerserPlugin`

|  Change |     Delta |     % |            Time | Count |            Mean |             Max | Parent                |
| ------: | --------: | ----: | --------------: | ----: | --------------: | --------------: | --------------------- |
|  -16.1% | -503.30ms | 99.9% |   3.14s → 2.63s |     3 | 1.05s → 877.4ms |   3.13s → 2.63s | `TerserPlugin`        |
|  -55.4% |   -0.31ms | <0.1% |   0.6ms → 0.2ms |     1 |   0.6ms → 0.2ms |   0.6ms → 0.2ms | `NormalModuleFactory` |
| +172.7% |  +19.00µs | <0.1% | 11.0µs → 30.0µs |     1 | 11.0µs → 30.0µs | 11.0µs → 30.0µs | `HtmlWebpackPlugin`   |
|  +27.8% |  +10.00µs | <0.1% | 36.0µs → 46.0µs |     1 | 36.0µs → 46.0µs | 36.0µs → 46.0µs | `EntryPlugin`         |
|  -57.1% |   -4.00µs | <0.1% |   7.0µs → 3.0µs |     1 |   7.0µs → 3.0µs |   7.0µs → 3.0µs | `CopyPlugin`          |

##### `CssMinimizerPlugin`

|  Change |    Delta |            % |              Time | Count |              Mean |               Max | Parent                |
| ------: | -------: | -----------: | ----------------: | ----: | ----------------: | ----------------: | --------------------- |
|   -8.1% | -48.25ms |        99.9% | 593.5ms → 545.3ms |     2 | 296.8ms → 272.6ms | 593.0ms → 545.0ms | `CssMinimizerPlugin`  |
|  -57.1% |  -0.34ms | 0.1% → <0.1% |     0.6ms → 0.3ms |     1 |     0.6ms → 0.3ms |     0.6ms → 0.3ms | `NormalModuleFactory` |
|  -65.4% | -34.00µs |        <0.1% |    0.1ms → 18.0µs |     1 |    0.1ms → 18.0µs |    0.1ms → 18.0µs | `CopyPlugin`          |
| +157.9% | +30.00µs |        <0.1% |   19.0µs → 49.0µs |     1 |   19.0µs → 49.0µs |   19.0µs → 49.0µs | `HtmlWebpackPlugin`   |
|  +33.3% | +22.00µs |        <0.1% |             0.1ms |     1 |             0.1ms |             0.1ms | `TerserPlugin`        |

##### `ConstPlugin`

|   Change |     Delta |             % |             Time |         Count |            Mean |            Max | Parent                            |
| -------: | --------: | ------------: | ---------------: | ------------: | --------------: | -------------: | --------------------------------- |
|   -81.2% | -127.36ms | 90.3% → 22.6% | 156.9ms → 29.5ms | 6,341 → 2,723 | 24.7µs → 10.9µs | 16.5ms → 1.7ms | `EntryPlugin`                     |
| +2495.6% |  +83.48ms |  1.9% → 66.4% |   3.3ms → 86.8ms |    82 → 3,700 | 40.8µs → 23.5µs |  0.8ms → 6.9ms | `NormalModuleFactory`             |
|   -53.2% |   -1.65ms |   1.8% → 1.1% |    3.1ms → 1.4ms |           157 |  19.7µs → 9.2µs |  1.5ms → 0.1ms | `CommonJsExportsParserPlugin`     |
|   +50.6% |   +1.50ms |   1.7% → 3.4% |    3.0ms → 4.5ms |           261 | 11.4µs → 17.1µs |  0.2ms → 1.0ms | `InnerGraphPlugin`                |
|   +13.6% |   +1.00ms |   4.2% → 6.4% |    7.3ms → 8.3ms |           304 | 24.1µs → 27.3µs |  3.5ms → 4.3ms | `ESMImportDependencyParserPlugin` |

##### `JavascriptParser`

|   Change |    Delta |             % |              Time |          Count |            Mean |             Max | Parent                |
| -------: | -------: | ------------: | ----------------: | -------------: | --------------: | --------------: | --------------------- |
|   -28.6% | -42.26ms | 66.2% → 55.8% | 147.7ms → 105.5ms |          7,292 | 20.3µs → 14.5µs |  16.5ms → 6.8ms | `ConstPlugin`         |
| +2832.2% | +35.77ms |  0.6% → 19.6% |    1.3ms → 37.0ms |   301 → 12,198 |   4.2µs → 3.0µs |   0.1ms → 3.0ms | `NormalModuleFactory` |
|   -48.5% | -32.17ms | 29.7% → 18.1% |   66.3ms → 34.1ms | 19,880 → 7,983 |   3.3µs → 4.3µs | 10.5ms → 10.6ms | `EntryPlugin`         |
|   -27.1% | -28.69ms | 47.4% → 40.8% |  105.8ms → 77.1ms |         30,450 |   3.5µs → 2.5µs |  16.5ms → 4.3ms | `JavascriptParser`    |
|  +149.4% |  +4.65ms |   1.4% → 4.1% |     3.1ms → 7.8ms |  1,126 → 1,120 |   2.8µs → 6.9µs |   0.2ms → 3.9ms | `InnerGraphPlugin`    |

##### `HtmlWebpackPlugin`

| Change |    Delta |           % |             Time | Count |            Mean |              Max | Parent                |
| -----: | -------: | ----------: | ---------------: | ----: | --------------: | ---------------: | --------------------- |
| -21.6% | -26.98ms |       99.8% | 124.9ms → 97.9ms |     2 | 62.4ms → 49.0ms | 124.5ms → 97.7ms | `HtmlWebpackPlugin`   |
| -56.8% |  -0.25ms | 0.3% → 0.2% |    0.4ms → 0.2ms |     1 |   0.4ms → 0.2ms |    0.4ms → 0.2ms | `NormalModuleFactory` |

##### `SourceMapDevToolPlugin`

|  Change |    Delta |             % |            Time | Count |           Mean |             Max | Parent                   |
| ------: | -------: | ------------: | --------------: | ----: | -------------: | --------------: | ------------------------ |
|  -39.7% | -18.28ms | 99.0% → 97.8% | 46.1ms → 27.8ms |     3 | 15.4ms → 9.3ms | 45.1ms → 27.4ms | `SourceMapDevToolPlugin` |
|  -54.3% |  -0.58ms |   2.3% → 1.7% |   1.1ms → 0.5ms |     1 |  1.1ms → 0.5ms |   1.1ms → 0.5ms | `NormalModuleFactory`    |
| +171.0% |  +0.11ms |   0.1% → 0.6% |   0.1ms → 0.2ms |     1 |  0.1ms → 0.2ms |   0.1ms → 0.2ms | `HtmlWebpackPlugin`      |
| +258.8% | +44.00µs |  <0.1% → 0.2% |  17.0µs → 0.1ms |     1 | 17.0µs → 0.1ms |  17.0µs → 0.1ms | `TerserPlugin`           |
|  -51.3% | -39.00µs |   0.2% → 0.1% |  0.1ms → 37.0µs |     1 | 0.1ms → 37.0µs |  0.1ms → 37.0µs | `CopyPlugin`             |

##### `FlagDependencyUsagePlugin`

| Change |    Delta |            % |          Time | Count |          Mean |           Max | Parent                |
| -----: | -------: | -----------: | ------------: | ----: | ------------: | ------------: | --------------------- |
|  +3.2% | +29.00µs | 5.2% → 19.0% |         0.9ms |     1 |         0.9ms |         0.9ms | `NormalModuleFactory` |
| +20.0% |  +1.00µs | <0.1% → 0.1% | 5.0µs → 6.0µs |     1 | 5.0µs → 6.0µs | 5.0µs → 6.0µs | `EntryPlugin`         |

##### `CommonJsExportsParserPlugin`

| Change |   Delta |             % |            Time |     Count |            Mean |             Max | Parent                        |
| -----: | ------: | ------------: | --------------: | --------: | --------------: | --------------: | ----------------------------- |
| -58.9% | -9.52ms | 77.8% → 67.7% |  16.2ms → 6.6ms | 343 → 127 |  47.1µs → 0.1ms |   8.2ms → 0.5ms | `EntryPlugin`                 |
| -31.7% | -1.45ms | 22.0% → 31.9% |   4.6ms → 3.1ms |  44 → 260 |  0.1ms → 12.0µs |   1.3ms → 0.6ms | `NormalModuleFactory`         |
| -16.7% | -5.00µs |   0.1% → 0.3% | 30.0µs → 25.0µs |         2 | 15.0µs → 12.5µs | 28.0µs → 24.0µs | `JavascriptParser`            |
| +57.1% | +4.00µs |  <0.1% → 0.1% |  7.0µs → 11.0µs |         7 |   1.0µs → 1.6µs |           2.0µs | `InnerGraphPlugin`            |
| +42.9% | +3.00µs |  <0.1% → 0.1% |  7.0µs → 10.0µs |         2 |   3.5µs → 5.0µs |   6.0µs → 9.0µs | `CommonJsExportsParserPlugin` |

##### `AssetModulesPlugin`

| Change |   Delta |             % |           Time | Count |          Mean |            Max | Parent                    |
| -----: | ------: | ------------: | -------------: | ----: | ------------: | -------------: | ------------------------- |
| -76.2% | -8.84ms | 96.3% → 83.3% | 11.6ms → 2.8ms |     6 | 1.9ms → 0.5ms | 10.7ms → 1.9ms | `NormalModuleFactory`     |
| +43.2% | +0.07ms |   1.3% → 7.0% |          0.2ms |    43 | 3.8µs → 5.4µs |          0.1ms | `EntryPlugin`             |
| +66.7% | +6.00µs |   0.1% → 0.5% | 9.0µs → 15.0µs |     9 | 1.0µs → 1.7µs |  1.0µs → 5.0µs | `JavascriptModulesPlugin` |

##### `CopyPlugin`

| Change |   Delta |             % |            Time | Count |            Mean |             Max | Parent       |
| -----: | ------: | ------------: | --------------: | ----: | --------------: | --------------: | ------------ |
| -31.8% | -8.31ms | 99.4% → 99.1% | 26.1ms → 17.8ms |     1 | 26.1ms → 17.8ms | 26.1ms → 17.8ms | `CopyPlugin` |

##### `ESMModulesPlugin`

| Change |    Delta |             % |          Time | Count |          Mean |           Max | Parent                |
| -----: | -------: | ------------: | ------------: | ----: | ------------: | ------------: | --------------------- |
| -81.1% |  -5.01ms | 91.7% → 61.4% | 6.2ms → 1.2ms |     2 | 3.1ms → 0.6ms | 5.9ms → 0.9ms | `NormalModuleFactory` |
| +41.0% |  +0.12ms |  4.2% → 21.0% | 0.3ms → 0.4ms |     2 | 0.1ms → 0.2ms | 0.3ms → 0.4ms | `EntryPlugin`         |
| +34.9% | +44.00µs |   1.9% → 9.0% | 0.1ms → 0.2ms |     1 | 0.1ms → 0.2ms | 0.1ms → 0.2ms | `HtmlModulesPlugin`   |

##### `UseStrictPlugin`

| Change |   Delta |             % |          Time |   Count |           Mean |           Max | Parent                |
| -----: | ------: | ------------: | ------------: | ------: | -------------: | ------------: | --------------------- |
| -85.9% | -4.71ms | 73.6% → 28.8% | 5.5ms → 0.8ms | 28 → 26 | 0.2ms → 29.8µs | 5.3ms → 0.3ms | `EntryPlugin`         |
|  -3.4% | -0.07ms | 25.9% → 69.4% |         1.9ms | 11 → 13 |  0.2ms → 0.1ms | 1.7ms → 1.6ms | `NormalModuleFactory` |
| +16.7% | +1.00µs |   0.1% → 0.3% | 6.0µs → 7.0µs |       1 |  6.0µs → 7.0µs | 6.0µs → 7.0µs | `HtmlModulesPlugin`   |

##### `WasmFinalizeExportsPlugin`

| Change |   Delta |             % |          Time | Count |          Mean |           Max | Parent                |
| -----: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | --------------------- |
| -98.3% | -3.81ms | 96.3% → 22.3% | 3.9ms → 0.1ms |     1 | 3.9ms → 0.1ms | 3.9ms → 0.1ms | `NormalModuleFactory` |

##### `NodeStuffPlugin`

| Change |    Delta |             % |           Time | Count |           Mean |            Max | Parent                |
| -----: | -------: | ------------: | -------------: | ----: | -------------: | -------------: | --------------------- |
| -91.0% |  -3.32ms | 91.3% → 43.1% |  3.6ms → 0.3ms |     2 |  1.8ms → 0.2ms |  3.6ms → 0.3ms | `NormalModuleFactory` |
| +39.6% | +44.00µs |  2.8% → 20.4% |  0.1ms → 0.2ms |     3 | 37.0µs → 0.1ms |          0.1ms | `EntryPlugin`         |
| +32.7% | +16.00µs |   1.2% → 8.5% | 49.0µs → 0.1ms |     1 | 49.0µs → 0.1ms | 49.0µs → 0.1ms | `HtmlModulesPlugin`   |

##### `ModuleConcatenationPlugin`

| Change |    Delta |             % |          Time | Count |          Mean |           Max | Parent                |
| -----: | -------: | ------------: | ------------: | ----: | ------------: | ------------: | --------------------- |
|  +5.5% | +48.00µs | 10.0% → 12.7% |         0.9ms |     1 |         0.9ms |         0.9ms | `NormalModuleFactory` |
| -25.0% |  -2.00µs |          0.1% | 8.0µs → 6.0µs |     1 | 8.0µs → 6.0µs | 8.0µs → 6.0µs | `EntryPlugin`         |

##### `CircularModulesPlugin`

| Change |    Delta |             % |  Time | Count |  Mean |   Max | Parent                |
| -----: | -------: | ------------: | ----: | ----: | ----: | ----: | --------------------- |
|  -3.6% | -12.00µs | 12.3% → 22.6% | 0.3ms |     2 | 0.2ms | 0.3ms | `NormalModuleFactory` |

##### `AssignLibraryPlugin`

| Change |   Delta |             % |          Time | Count |          Mean |           Max | Parent                    |
| -----: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | ------------------------- |
| -48.2% | -1.20ms | 93.8% → 88.6% | 2.5ms → 1.3ms |     4 | 0.6ms → 0.3ms | 1.5ms → 0.6ms | `NormalModuleFactory`     |
|  +0.6% | +1.00µs |  6.2% → 11.4% |         0.2ms |     2 |         0.1ms |         0.1ms | `JavascriptModulesPlugin` |

##### `ImportParserPlugin`

| Change |    Delta |             % |            Time |         Count |           Mean |            Max | Parent                            |
| -----: | -------: | ------------: | --------------: | ------------: | -------------: | -------------: | --------------------------------- |
| -31.6% |  -1.41ms | 68.8% → 57.6% |   4.5ms → 3.1ms | 2,668 → 1,599 |  1.7µs → 1.9µs |  0.6ms → 0.5ms | `EntryPlugin`                     |
| +13.8% |  +0.25ms | 28.0% → 39.0% |   1.8ms → 2.1ms |    59 → 1,128 | 30.8µs → 1.8µs |  1.7ms → 0.6ms | `NormalModuleFactory`             |
| -39.2% | -31.00µs |   1.2% → 0.9% |  0.1ms → 48.0µs |            64 |  1.2µs → 0.8µs | 26.0µs → 2.0µs | `InnerGraphPlugin`                |
|  +7.6% |  +7.00µs |   1.4% → 1.9% |           0.1ms |           106 |          0.9µs |  6.0µs → 5.0µs | `ESMImportDependencyParserPlugin` |
| -10.8% |  -4.00µs |          0.6% | 37.0µs → 33.0µs |            44 |          0.8µs |  2.0µs → 1.0µs | `CommonJsExportsParserPlugin`     |

##### `EnsureChunkConditionsPlugin`

|  Change |    Delta |            % |           Time | Count |           Mean |            Max | Parent                |
| ------: | -------: | -----------: | -------------: | ----: | -------------: | -------------: | --------------------- |
| +385.7% | +27.00µs | 0.6% → 11.6% | 7.0µs → 34.0µs |     1 | 7.0µs → 34.0µs | 7.0µs → 34.0µs | `EntryPlugin`         |
|   -5.9% |  -5.00µs | 7.8% → 27.3% |          0.1ms |     1 |          0.1ms |          0.1ms | `NormalModuleFactory` |

##### `ExternalModuleFactoryPlugin`

| Change |    Delta |             % |           Time |   Count |            Mean |             Max | Parent                |
| -----: | -------: | ------------: | -------------: | ------: | --------------: | --------------: | --------------------- |
| -38.0% |  -0.54ms | 68.8% → 60.8% |  1.4ms → 0.9ms | 25 → 20 |  0.1ms → 44.0µs |           0.4ms | `EntryPlugin`         |
| -73.3% |  -0.06ms |   3.6% → 1.4% | 0.1ms → 20.0µs |       4 |  18.8µs → 5.0µs | 39.0µs → 10.0µs | `AssetModulesPlugin`  |
|  -3.9% | -22.00µs | 27.6% → 37.8% |  0.6ms → 0.5ms | 33 → 38 | 17.3µs → 14.4µs |           0.2ms | `NormalModuleFactory` |

##### `DataUriPlugin`

| Change |    Delta |             % |            Time | Count |            Mean |             Max | Parent                |
| -----: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | --------------------- |
| -73.2% |  -0.42ms | 74.2% → 55.7% |   0.6ms → 0.2ms |     2 |   0.3ms → 0.1ms |   0.5ms → 0.1ms | `NormalModuleFactory` |
| -76.5% | -13.00µs |   2.2% → 1.5% |  17.0µs → 4.0µs |     1 |  17.0µs → 4.0µs |  17.0µs → 4.0µs | `AssetModulesPlugin`  |
| +36.4% |  +4.00µs |   1.4% → 5.5% | 11.0µs → 15.0µs |     1 | 11.0µs → 15.0µs | 11.0µs → 15.0µs | `EntryPlugin`         |

##### `AMDRequireDependenciesBlockParserPlugin`

| Change |   Delta |      % |          Time | Count |           Mean |            Max | Parent             |
| -----: | ------: | -----: | ------------: | ----: | -------------: | -------------: | ------------------ |
| -88.2% | -0.39ms | 100.0% | 0.4ms → 0.1ms |     4 | 0.1ms → 13.0µs | 0.4ms → 34.0µs | `InnerGraphPlugin` |

#### Children

Child spans with the largest change in contribution to each span's total time.

##### `NormalModuleFactory`

|   Change |     Delta |             % |              Time |        Count |            Mean |               Max | Child                 |
| -------: | --------: | ------------: | ----------------: | -----------: | --------------: | ----------------: | --------------------- |
|  +183.0% | +556.66ms | 99.6% → 99.9% | 304.2ms → 860.9ms |      24 → 25 | 12.7ms → 34.4ms | 207.3ms → 647.6ms | `NormalModuleFactory` |
| +2495.6% |  +83.48ms |  1.1% → 10.1% |    3.3ms → 86.8ms |   82 → 3,700 | 40.8µs → 23.5µs |     0.8ms → 6.9ms | `ConstPlugin`         |
| +1748.3% |  +52.26ms |   1.0% → 6.4% |    3.0ms → 55.2ms | 451 → 14,004 |   6.6µs → 3.9µs |     0.5ms → 7.3ms | `InnerGraphPlugin`    |
| +2832.2% |  +35.77ms |   0.4% → 4.3% |    1.3ms → 37.0ms | 301 → 12,198 |   4.2µs → 3.0µs |     0.1ms → 3.0ms | `JavascriptParser`    |
|   +56.5% |  +21.79ms |  12.6% → 7.0% |   38.5ms → 60.3ms |      40 → 51 |   1.0ms → 1.2ms |   27.3ms → 44.7ms | `HtmlModulesPlugin`   |

##### `HtmlModulesPlugin`

|  Change |   Delta |           % |          Time | Count |           Mean |            Max | Child                     |
| ------: | ------: | ----------: | ------------: | ----: | -------------: | -------------: | ------------------------- |
|  +77.6% | +0.35ms | 1.1% → 1.3% | 0.4ms → 0.8ms |     2 |  0.2ms → 0.4ms |  0.4ms → 0.8ms | `JavascriptModulesPlugin` |
|  +26.6% | +0.22ms | 2.1% → 1.7% | 0.8ms → 1.1ms |     1 |  0.8ms → 1.1ms |  0.8ms → 1.1ms | `CommonJsPlugin`          |
|  +39.5% | +0.10ms |        0.6% | 0.2ms → 0.3ms |     1 |  0.2ms → 0.3ms |  0.2ms → 0.3ms | `DefinePlugin`            |
| +101.3% | +0.08ms | 0.2% → 0.3% | 0.1ms → 0.2ms |     2 | 39.5µs → 0.1ms | 48.0µs → 0.1ms | `CompatibilityPlugin`     |
|  -17.8% | -0.08ms | 1.1% → 0.6% |         0.4ms | 2 → 4 |  0.2ms → 0.1ms |  0.4ms → 0.3ms | `HtmlModulesPlugin`       |

##### `InnerGraphPlugin`

|  Change |   Delta |           % |          Time |         Count |            Mean |           Max | Child                             |
| ------: | ------: | ----------: | ------------: | ------------: | --------------: | ------------: | --------------------------------- |
| +102.0% | +4.89ms | 5.4% → 9.5% | 4.8ms → 9.7ms |     458 → 427 | 10.5µs → 22.7µs | 1.5ms → 5.2ms | `ESMImportDependencyParserPlugin` |
| +149.4% | +4.65ms | 3.5% → 7.6% | 3.1ms → 7.8ms | 1,126 → 1,120 |   2.8µs → 6.9µs | 0.2ms → 3.9ms | `JavascriptParser`                |
|  +50.6% | +1.50ms | 3.3% → 4.4% | 3.0ms → 4.5ms |           261 | 11.4µs → 17.1µs | 0.2ms → 1.0ms | `ConstPlugin`                     |
| +215.1% | +0.83ms | 0.4% → 1.2% | 0.4ms → 1.2ms |           479 |   0.8µs → 2.5µs | 4.0µs → 0.8ms | `ESMExportDependencyParserPlugin` |
|  -25.8% | -0.62ms | 2.7% → 1.7% | 2.4ms → 1.8ms |         1,138 |   2.1µs → 1.6µs | 0.2ms → 0.1ms | `InnerGraphPlugin`                |

##### `ESMImportDependencyParserPlugin`

| Change |   Delta |             % |          Time | Count |            Mean |             Max | Child                             |
| -----: | ------: | ------------: | ------------: | ----: | --------------: | --------------: | --------------------------------- |
| +72.9% | +3.82ms | 11.8% → 17.4% | 5.2ms → 9.1ms |   422 | 12.4µs → 21.5µs |   0.5ms → 4.5ms | `ESMImportDependencyParserPlugin` |
| +13.6% | +1.00ms | 16.4% → 15.9% | 7.3ms → 8.3ms |   304 | 24.1µs → 27.3µs |   3.5ms → 4.3ms | `ConstPlugin`                     |
| -12.9% | -0.47ms |   8.1% → 6.0% | 3.6ms → 3.1ms | 1,464 |   2.5µs → 2.1µs |   0.8ms → 0.1ms | `JavascriptParser`                |
| -18.3% | -0.27ms |   3.3% → 2.3% | 1.5ms → 1.2ms |   600 |   2.4µs → 2.0µs |   1.0ms → 0.6ms | `ESMExportDependencyParserPlugin` |
| +26.8% | +0.24ms |   2.0% → 2.2% | 0.9ms → 1.1ms |   989 |   0.9µs → 1.1µs | 21.0µs → 18.0µs | `InnerGraphPlugin`                |

##### `CleanPlugin`

| Change |    Delta |           % |            Time | Count |            Mean |             Max | Child                 |
| -----: | -------: | ----------: | --------------: | ----: | --------------: | --------------: | --------------------- |
| +76.9% | +10.00µs | 1.4% → 0.4% | 13.0µs → 23.0µs |     1 | 13.0µs → 23.0µs | 13.0µs → 23.0µs | `TemplatedPathPlugin` |

##### `SideEffectsFlagPlugin`

|  Change |    Delta |           % |            Time |   Count |           Mean |            Max | Child                             |
| ------: | -------: | ----------: | --------------: | ------: | -------------: | -------------: | --------------------------------- |
| +212.2% |  +0.54ms | 0.7% → 2.0% |   0.3ms → 0.8ms |  5 → 11 |          0.1ms |  0.1ms → 0.3ms | `JavascriptParser`                |
|  +58.1% | +18.00µs |        0.1% | 31.0µs → 49.0µs | 14 → 25 |  2.2µs → 2.0µs |  5.0µs → 7.0µs | `ImportMetaPlugin`                |
| +650.0% | +13.00µs |       <0.1% |  2.0µs → 15.0µs |  1 → 17 |  2.0µs → 0.9µs |  2.0µs → 1.0µs | `ESMImportDependencyParserPlugin` |
|   +7.1% | +10.00µs |        0.4% |   0.1ms → 0.2ms | 14 → 22 | 10.0µs → 6.8µs | 0.1ms → 46.0µs | `InnerGraphPlugin`                |
|  +21.6% |  +8.00µs |        0.1% | 37.0µs → 45.0µs | 15 → 23 |  2.5µs → 2.0µs |  7.0µs → 6.0µs | `SideEffectsFlagPlugin`           |

##### `JavascriptModulesPlugin`

|  Change |    Delta |           % |           Time |   Count |            Mean |             Max | Child                                |
| ------: | -------: | ----------: | -------------: | ------: | --------------: | --------------: | ------------------------------------ |
| +210.1% |  +0.73ms | 2.9% → 7.5% |  0.3ms → 1.1ms |       4 |   0.1ms → 0.3ms |   0.2ms → 0.9ms | `RuntimePlugin`                      |
|  +90.3% |  +0.36ms | 3.3% → 5.3% |  0.4ms → 0.8ms | 18 → 22 | 22.3µs → 34.7µs |   0.2ms → 0.3ms | `JavascriptModulesPlugin`            |
|  -31.2% | -29.00µs | 0.8% → 0.4% |          0.1ms |       2 | 46.5µs → 32.0µs |           0.1ms | `ArrayPushCallbackChunkFormatPlugin` |
|  -38.6% | -22.00µs | 0.5% → 0.2% | 0.1ms → 35.0µs |       2 | 28.5µs → 17.5µs | 30.0µs → 27.0µs | `CommonJsChunkFormatPlugin`          |
|  +66.7% |  +6.00µs |        0.1% | 9.0µs → 15.0µs |       9 |   1.0µs → 1.7µs |   1.0µs → 5.0µs | `AssetModulesPlugin`                 |

##### `DefinePlugin`

| Change |    Delta |           % |           Time | Count |          Mean |             Max | Child              |
| -----: | -------: | ----------: | -------------: | ----: | ------------: | --------------: | ------------------ |
| +81.3% | +39.00µs | 1.0% → 1.3% | 48.0µs → 0.1ms |    12 | 4.0µs → 7.3µs | 10.0µs → 22.0µs | `JavascriptParser` |

##### `CommonJsImportsParserPlugin`

| Change |   Delta |    % |          Time | Count |          Mean |           Max | Child              |
| -----: | ------: | ---: | ------------: | ----: | ------------: | ------------: | ------------------ |
| +28.6% | +2.00µs | 0.3% | 7.0µs → 9.0µs |     4 | 1.8µs → 2.3µs | 3.0µs → 4.0µs | `JavascriptParser` |

##### `URLParserPlugin`

| Change |   Delta |           % |           Time | Count |          Mean |           Max | Child              |
| -----: | ------: | ----------: | -------------: | ----: | ------------: | ------------: | ------------------ |
| -10.0% | -1.00µs | 0.5% → 0.4% | 10.0µs → 9.0µs |     2 | 5.0µs → 4.5µs | 8.0µs → 7.0µs | `JavascriptParser` |

##### `AMDDefineDependencyParserPlugin`

|  Change |   Delta |           % |          Time | Count |          Mean |           Max | Child                   |
| ------: | ------: | ----------: | ------------: | ----: | ------------: | ------------: | ----------------------- |
|  -42.9% | -3.00µs | 1.5% → 0.8% | 7.0µs → 4.0µs |     1 | 7.0µs → 4.0µs | 7.0µs → 4.0µs | `JavascriptParser`      |
| removed | -1.00µs | 0.2% → 0.0% |   1.0µs → 0ms |     1 |   1.0µs → 0ms |   1.0µs → 0ms | `ConstPlugin`           |
| +100.0% | +1.00µs | 0.2% → 0.4% | 1.0µs → 2.0µs |     2 | 0.5µs → 1.0µs | 1.0µs → 2.0µs | `SideEffectsFlagPlugin` |

##### `ESMExportDependencyParserPlugin`

| Change |   Delta |    % |            Time | Count |          Mean |           Max | Child              |
| -----: | ------: | ---: | --------------: | ----: | ------------: | ------------: | ------------------ |
| -28.6% | -4.00µs | 0.1% | 14.0µs → 10.0µs |     9 | 1.6µs → 1.1µs | 3.0µs → 2.0µs | `JavascriptParser` |

##### `TerserPlugin`

|  Change |     Delta |     % |           Time | Count |            Mean |            Max | Child                    |
| ------: | --------: | ----: | -------------: | ----: | --------------: | -------------: | ------------------------ |
|  -16.1% | -503.30ms | 99.9% |  3.14s → 2.63s |     3 | 1.05s → 877.4ms |  3.13s → 2.63s | `TerserPlugin`           |
|  +17.6% |   +0.10ms | <0.1% |  0.6ms → 0.7ms |     1 |   0.6ms → 0.7ms |  0.6ms → 0.7ms | `TemplatedPathPlugin`    |
| +258.8% |  +44.00µs | <0.1% | 17.0µs → 0.1ms |     1 |  17.0µs → 0.1ms | 17.0µs → 0.1ms | `SourceMapDevToolPlugin` |
|  +33.3% |  +22.00µs | <0.1% |          0.1ms |     1 |           0.1ms |          0.1ms | `CssMinimizerPlugin`     |

##### `EntryPlugin`

|  Change |     Delta |             % |              Time |           Count |            Mean |               Max | Child                             |
| ------: | --------: | ------------: | ----------------: | --------------: | --------------: | ----------------: | --------------------------------- |
| +182.1% | +556.31ms | 14.9% → 45.8% | 305.5ms → 861.8ms |           8 → 9 | 38.2ms → 95.8ms | 207.7ms → 647.7ms | `NormalModuleFactory`             |
|  -81.2% | -127.36ms |   7.6% → 1.6% |  156.9ms → 29.5ms |   6,341 → 2,723 | 24.7µs → 10.9µs |    16.5ms → 1.7ms | `ConstPlugin`                     |
|  -48.5% |  -32.17ms |   3.2% → 1.8% |   66.3ms → 34.1ms |  19,880 → 7,983 |   3.3µs → 4.3µs |   10.5ms → 10.6ms | `JavascriptParser`                |
|  -43.4% |  -30.98ms |   3.5% → 2.1% |   71.4ms → 40.4ms | 24,744 → 11,191 |   2.9µs → 3.6µs |    10.0ms → 5.3ms | `InnerGraphPlugin`                |
|  -28.3% |  -11.10ms |   1.9% → 1.5% |   39.2ms → 28.1ms |   6,605 → 2,549 |  5.9µs → 11.0µs |     4.9ms → 2.8ms | `ESMImportDependencyParserPlugin` |

##### `CssMinimizerPlugin`

| Change |    Delta |     % |              Time | Count |              Mean |               Max | Child                |
| -----: | -------: | ----: | ----------------: | ----: | ----------------: | ----------------: | -------------------- |
|  -8.1% | -48.25ms | 99.9% | 593.5ms → 545.3ms |     2 | 296.8ms → 272.6ms | 593.0ms → 545.0ms | `CssMinimizerPlugin` |

##### `ConstPlugin`

| Change |    Delta |             % |              Time | Count |            Mean |             Max | Child                      |
| -----: | -------: | ------------: | ----------------: | ----: | --------------: | --------------: | -------------------------- |
| -28.6% | -42.26ms | 85.0% → 80.7% | 147.7ms → 105.5ms | 7,292 | 20.3µs → 14.5µs |  16.5ms → 6.8ms | `JavascriptParser`         |
| +30.1% |  +0.11ms |   0.2% → 0.4% |     0.4ms → 0.5ms |   354 |   1.0µs → 1.3µs |           0.1ms | `ImportMetaPlugin`         |
| +13.3% |  +2.00µs |         <0.1% |   15.0µs → 17.0µs |     2 |   7.5µs → 8.5µs | 13.0µs → 15.0µs | `ESMDetectionParserPlugin` |
|  -4.3% |  -1.00µs |         <0.1% |   23.0µs → 22.0µs |     2 | 11.5µs → 11.0µs | 17.0µs → 16.0µs | `ConstPlugin`              |

##### `JavascriptParser`

|  Change |    Delta |             % |             Time |  Count |           Mean |            Max | Child              |
| ------: | -------: | ------------: | ---------------: | -----: | -------------: | -------------: | ------------------ |
|  -27.1% | -28.69ms | 47.4% → 40.8% | 105.8ms → 77.1ms | 30,450 |  3.5µs → 2.5µs | 16.5ms → 4.3ms | `JavascriptParser` |
|  -32.1% |  -1.07ms |   1.5% → 1.2% |    3.3ms → 2.3ms |  2,411 |  1.4µs → 0.9µs | 1.4ms → 28.0µs | `ImportMetaPlugin` |
| +177.3% |  +0.99ms |   0.2% → 0.8% |    0.6ms → 1.5ms |     12 | 46.3µs → 0.1ms |  0.3ms → 1.0ms | `DefinePlugin`     |
|  -83.6% |  -0.12ms |  0.1% → <0.1% |   0.1ms → 24.0µs |      8 | 18.3µs → 3.0µs |  0.1ms → 5.0µs | `InnerGraphPlugin` |
|  +23.8% | +35.00µs |          0.1% |    0.1ms → 0.2ms |     15 | 9.8µs → 12.1µs |          0.1ms | `URLParserPlugin`  |

##### `HtmlWebpackPlugin`

|  Change |    Delta |            % |             Time | Count |            Mean |              Max | Child                    |
| ------: | -------: | -----------: | ---------------: | ----: | --------------: | ---------------: | ------------------------ |
|  -21.6% | -26.98ms |        99.8% | 124.9ms → 97.9ms |     2 | 62.4ms → 49.0ms | 124.5ms → 97.7ms | `HtmlWebpackPlugin`      |
| +171.0% |  +0.11ms | <0.1% → 0.2% |    0.1ms → 0.2ms |     1 |   0.1ms → 0.2ms |    0.1ms → 0.2ms | `SourceMapDevToolPlugin` |
| +157.9% | +30.00µs |        <0.1% |  19.0µs → 49.0µs |     1 | 19.0µs → 49.0µs |  19.0µs → 49.0µs | `CssMinimizerPlugin`     |
| +172.7% | +19.00µs |        <0.1% |  11.0µs → 30.0µs |     1 | 11.0µs → 30.0µs |  11.0µs → 30.0µs | `TerserPlugin`           |
|  -11.8% |  -2.00µs |        <0.1% |  17.0µs → 15.0µs |     1 | 17.0µs → 15.0µs |  17.0µs → 15.0µs | `TemplatedPathPlugin`    |

##### `SourceMapDevToolPlugin`

| Change |    Delta |             % |            Time | Count |            Mean |             Max | Child                    |
| -----: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | ------------------------ |
| -39.7% | -18.28ms | 99.0% → 97.8% | 46.1ms → 27.8ms |     3 |  15.4ms → 9.3ms | 45.1ms → 27.4ms | `SourceMapDevToolPlugin` |
| +42.3% |  +0.11ms |   0.6% → 1.3% |   0.3ms → 0.4ms |     7 |  37.1µs → 0.1ms |   0.1ms → 0.2ms | `TemplatedPathPlugin`    |
|  +9.1% |  +3.00µs |          0.1% | 33.0µs → 36.0µs |     1 | 33.0µs → 36.0µs | 33.0µs → 36.0µs | `CssMinimizerPlugin`     |
|  +7.1% |  +1.00µs |  <0.1% → 0.1% | 14.0µs → 15.0µs |     1 | 14.0µs → 15.0µs | 14.0µs → 15.0µs | `TerserPlugin`           |

##### `CommonJsExportsParserPlugin`

| Change |    Delta |             % |          Time | Count |           Mean |             Max | Child                             |
| -----: | -------: | ------------: | ------------: | ----: | -------------: | --------------: | --------------------------------- |
| -95.5% |  -8.26ms |  41.6% → 4.0% | 8.6ms → 0.4ms |   482 | 17.9µs → 0.8µs |  8.1ms → 11.0µs | `InnerGraphPlugin`                |
| -53.2% |  -1.65ms | 14.9% → 14.8% | 3.1ms → 1.4ms |   157 | 19.7µs → 9.2µs |   1.5ms → 0.1ms | `ConstPlugin`                     |
| -24.7% |  -0.19ms |   3.7% → 6.0% | 0.8ms → 0.6ms |   384 |  2.0µs → 1.5µs | 33.0µs → 35.0µs | `JavascriptParser`                |
| -26.6% |  -0.07ms |   1.3% → 2.0% | 0.3ms → 0.2ms |   294 |  0.9µs → 0.7µs |  18.0µs → 2.0µs | `SideEffectsFlagPlugin`           |
|  -5.6% | -11.00µs |   0.9% → 1.9% |         0.2ms |   250 |  0.8µs → 0.7µs |   3.0µs → 9.0µs | `ESMExportDependencyParserPlugin` |

##### `AssetModulesPlugin`

|  Change |    Delta |            % |           Time | Count |           Mean |             Max | Child                                 |
| ------: | -------: | -----------: | -------------: | ----: | -------------: | --------------: | ------------------------------------- |
|  -73.3% |  -0.06ms |         0.6% | 0.1ms → 20.0µs |     4 | 18.8µs → 5.0µs | 39.0µs → 10.0µs | `ExternalModuleFactoryPlugin`         |
|  -76.5% | -13.00µs |         0.1% | 17.0µs → 4.0µs |     1 | 17.0µs → 4.0µs |  17.0µs → 4.0µs | `DataUriPlugin`                       |
| removed |  -5.00µs | <0.1% → 0.0% |    5.0µs → 0ms | 1 → 0 |    5.0µs → 0ms |     5.0µs → 0ms | `mini-css-extract-plugin`             |
| removed |  -4.00µs | <0.1% → 0.0% |    4.0µs → 0ms | 1 → 0 |    4.0µs → 0ms |     4.0µs → 0ms | `LoaderPlugin`                        |
| removed |  -4.00µs | <0.1% → 0.0% |    4.0µs → 0ms | 1 → 0 |    4.0µs → 0ms |     4.0µs → 0ms | `SourceMapDevToolModuleOptionsPlugin` |

##### `CopyPlugin`

| Change |    Delta |             % |            Time | Count |            Mean |             Max | Child                    |
| -----: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | ------------------------ |
| -31.8% |  -8.31ms | 99.4% → 99.1% | 26.1ms → 17.8ms |     1 | 26.1ms → 17.8ms | 26.1ms → 17.8ms | `CopyPlugin`             |
| -51.3% | -39.00µs |   0.3% → 0.2% |  0.1ms → 37.0µs |     1 |  0.1ms → 37.0µs |  0.1ms → 37.0µs | `SourceMapDevToolPlugin` |
| -65.4% | -34.00µs |   0.2% → 0.1% |  0.1ms → 18.0µs |     1 |  0.1ms → 18.0µs |  0.1ms → 18.0µs | `CssMinimizerPlugin`     |
| -57.1% |  -4.00µs |         <0.1% |   7.0µs → 3.0µs |     1 |   7.0µs → 3.0µs |   7.0µs → 3.0µs | `TerserPlugin`           |

##### `AssignLibraryPlugin`

| Change |    Delta |           % |           Time | Count |            Mean |             Max | Child                 |
| -----: | -------: | ----------: | -------------: | ----: | --------------: | --------------: | --------------------- |
| -50.0% | -44.00µs | 3.3% → 3.0% | 0.1ms → 44.0µs |     4 | 22.0µs → 11.0µs | 31.0µs → 14.0µs | `TemplatedPathPlugin` |

##### `ImportParserPlugin`

|  Change |    Delta |            % |            Time | Count |          Mean |           Max | Child              |
| ------: | -------: | -----------: | --------------: | ----: | ------------: | ------------: | ------------------ |
| +172.7% | +19.00µs |  0.2% → 0.6% | 11.0µs → 30.0µs |    11 | 1.0µs → 2.7µs | 3.0µs → 8.0µs | `JavascriptParser` |
| +150.0% |  +3.00µs | <0.1% → 0.1% |   2.0µs → 5.0µs |     4 | 0.5µs → 1.3µs | 1.0µs → 2.0µs | `ImportMetaPlugin` |

##### `AMDRequireDependenciesBlockParserPlugin`

| Change |   Delta |            % |            Time | Count |          Mean |   Max | Child              |
| -----: | ------: | -----------: | --------------: | ----: | ------------: | ----: | ------------------ |
| +20.0% | +2.00µs | 2.3% → 23.1% | 10.0µs → 12.0µs |     4 | 2.5µs → 3.0µs | 5.0µs | `JavascriptParser` |

### Count

#### Regressions

Thread spans with the largest increase in occurrences recorded. Categories account for at least 1.0% of self time on the base or the current side.

| Change | Delta |           % |           Count | Span                          |
| -----: | ----: | ----------: | --------------: | ----------------------------- |
|  +4.4% |   +60 | 0.8% → 0.9% |   1,365 → 1,425 | `CommonJsImportsParserPlugin` |
|  +0.1% |    +8 |        3.9% |   6,423 → 6,431 | `ImportMetaPlugin`            |
|    ~0% |    +8 |       17.1% | 27,829 → 27,837 | `InnerGraphPlugin`            |
|    ~0% |    +8 |       12.3% | 20,053 → 20,061 | `SideEffectsFlagPlugin`       |
|  +4.1% |    +5 |        0.1% |       122 → 127 | `HtmlModulesPlugin`           |
|  +2.9% |    +4 |        0.1% |       137 → 141 | `JavascriptModulesPlugin`     |
| +28.6% |    +2 |       <0.1% |           7 → 9 | `ImportPlugin`                |
|  +6.3% |    +2 |       <0.1% |         32 → 34 | `NormalModuleFactory`         |
| +33.3% |    +1 |       <0.1% |           3 → 4 | `CommonJsChunkFormatPlugin`   |

##### Compilation

| Change | Delta |     % |           Count | Span                        |
| -----: | ----: | ----: | --------------: | --------------------------- |
|  +0.1% |    +8 |  3.9% |   6,423 → 6,431 | `ImportMetaPlugin`          |
|    ~0% |    +8 | 17.1% | 27,829 → 27,837 | `InnerGraphPlugin`          |
|    ~0% |    +8 | 12.3% | 20,053 → 20,061 | `SideEffectsFlagPlugin`     |
|  +4.1% |    +5 |  0.1% |       122 → 127 | `HtmlModulesPlugin`         |
|  +2.9% |    +4 |  0.1% |       137 → 141 | `JavascriptModulesPlugin`   |
| +28.6% |    +2 | <0.1% |           7 → 9 | `ImportPlugin`              |
|  +6.3% |    +2 | <0.1% |         32 → 34 | `NormalModuleFactory`       |
| +33.3% |    +1 | <0.1% |           3 → 4 | `CommonJsChunkFormatPlugin` |

##### Parsing

| Change | Delta |           % |         Count | Span                          |
| -----: | ----: | ----------: | ------------: | ----------------------------- |
|  +4.4% |   +60 | 0.8% → 0.9% | 1,365 → 1,425 | `CommonJsImportsParserPlugin` |

#### Improvements

Thread spans with the largest decrease in occurrences recorded. Categories account for at least 1.0% of self time on the base or the current side.

|  Change | Delta |            % |         Count | Span                              |
| ------: | ----: | -----------: | ------------: | --------------------------------- |
|   -0.2% |   -15 |  4.8% → 4.7% | 7,754 → 7,739 | `ESMImportDependencyParserPlugin` |
| removed |    -2 | <0.1% → 0.0% |         2 → 0 | `TypeScriptPlugin`                |

##### Compilation

|  Change | Delta |            % | Count | Span               |
| ------: | ----: | -----------: | ----: | ------------------ |
| removed |    -2 | <0.1% → 0.0% | 2 → 0 | `TypeScriptPlugin` |

##### Parsing

| Change | Delta |           % |         Count | Span                              |
| -----: | ----: | ----------: | ------------: | --------------------------------- |
|  -0.2% |   -15 | 4.8% → 4.7% | 7,754 → 7,739 | `ESMImportDependencyParserPlugin` |

## Longest async spans

Spans of operations that stay pending while threads do other work. Async spans overlap one another, so their times can sum to more than the trace's duration.

### Elapsed time

#### Regressions

Async spans with the largest increase in time elapsed from start to end.

| Change |   Delta |           Time |   Count |             Mean |               Max | Span                  |
| -----: | ------: | -------------: | ------: | ---------------: | ----------------: | --------------------- |
| +32.3% | +2.686s | 8.33s → 11.01s | 92 → 90 | 90.5ms → 122.4ms | 843.5ms → 770.2ms | `NormalModuleFactory` |

### Count

#### Improvements

Async spans with the largest decrease in occurrences recorded.

| Change | Delta |      % |   Count | Span                  |
| -----: | ----: | -----: | ------: | --------------------- |
|  -2.2% |    -2 | 100.0% | 92 → 90 | `NormalModuleFactory` |

# CPU profile diff

Spent 6.40s → 5.66s (-744.13ms, -11.6%) over 4,046 → 6,907 samples (1.6ms → 819.2µs per sample).

| Category           | Change |     Delta |             % |              Time |       Samples |
| ------------------ | -----: | --------: | ------------: | ----------------: | ------------: |
| Idle               |  -3.6% |  -93.14ms | 41.0% → 44.7% |     2.62s → 2.53s | 1,657 → 3,087 |
| Third-party        |  -8.1% | -163.21ms | 31.4% → 32.6% |     2.01s → 1.84s | 1,269 → 2,252 |
| Standard library   | -20.5% | -192.13ms | 14.6% → 13.2% | 936.8ms → 744.7ms |     592 → 909 |
| Native             | -29.7% | -128.84ms |   6.8% → 5.4% | 433.6ms → 304.8ms |     274 → 372 |
| Garbage collector  | -39.9% | -121.90ms |   4.8% → 3.2% | 305.4ms → 183.5ms |     193 → 224 |
| Unknown            | -52.4% |  -41.44ms |   1.2% → 0.7% |   79.1ms → 37.7ms |       50 → 46 |
| Regular expression | -38.8% |   -6.76ms |   0.3% → 0.2% |   17.4ms → 10.7ms |       11 → 13 |
| Ours               |    new |   +3.28ms |   0.0% → 0.1% |       0ms → 3.3ms |         0 → 4 |

Paths starting with `./` or `../` are relative to `/src/todomvc/examples/react/public/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
├── 2.62s → 2.53s (41.0% → 44.7%) (idle)
├── … 1.24s → 1.05s (19.4% → 18.5%) iterateNormalLoaders at ../node_modules/webpack/lib/loaders/LoaderRunner.js:497:30 → 551:30
│   ├── … 889.3ms → 0ms (13.9% → 0.0%, self 0.6% → 0.0%, self 1.2% → 0.7% globally) (anonymous)
│   │   ├── … 473.2ms → 0ms (7.4% → 0.0%, self 0.9% → 0.0%, self 1.5% → 0.0% globally) (anonymous) at ../node_modules/webpack/lib/debug/ProfilingPlugin.js:647:47
│   │   │   └── 413.0ms → 0ms (6.5% → 0.0%) 25 more callees, led by (2.5% → 0.0%) end at ../node_modules/chrome-trace-event/dist/trace-event.js:117:8
│   │   └── 376.6ms → 0ms (5.9% → 0.0%) 5 more callees, led by (5.7% → 0.0%) (anonymous) at ../node_modules/webpack/lib/module/NormalModule.js:1947:38 → 1992:38
│   ├── … 0ms → 777.5ms (0.0% → 13.7%) (anonymous)
│   │   ├── … 0ms → 313.8ms (0.0% → 5.5%, self 0.0% → 1.0%, self 0.0% → 2.0% globally) (anonymous) at ../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47
│   │   │   └── 0ms → 259.7ms (0.0% → 4.6%) 29 more callees, led by (0.0% → 1.8%) begin at ../node_modules/chrome-trace-event/dist/trace-event.js:114:10
│   │   └── 0ms → 447.3ms (0.0% → 7.9%) 15 more callees, led by (0.0% → 4.5%) (anonymous) at ../node_modules/webpack/lib/module/NormalModule.js:1947:38 → 1992:38
│   └── 352.9ms → 270.3ms (5.5% → 4.8%) runSyncOrAsync at 377:24 → 430:24
│       └── 352.9ms → 270.3ms (5.5% → 4.8%) LOADER_EXECUTION at 426:44 → 479:44
│           ├── … 22.2ms → 0ms (0.3% → 0.0%) get names at ../node_modules/ajv/dist/compile/codegen/index.js:234:14
│           │   └── 17.4ms → 0ms (0.3% → 0.0%) addNames at 637:18
│           └── 299.1ms → 242.5ms (4.7% → 4.3%) 2 more callees, led by (4.7% → 4.3%) webpackLoader at ../node_modules/babel-loader/lib/index.js:91:34
├── 1.06s → 911.0ms (16.6% → 16.1%) processTicksAndRejections at node:internal/process/task_queues:72:35
│   ├── 436.8ms → 323.6ms (6.8% → 5.7%) runMicrotasks
│   │   └── 436.8ms → 322.8ms (6.8% → 5.7%) 17 more callees, led by (2.1% → 1.4%) (anonymous) at ../node_modules/html-webpack-plugin/index.js:1454:13
│   ├── … 278.5ms → 233.5ms (4.3% → 4.1%) Readable.read at node:internal/streams/readable:647:35
│   │   ├── … 169.3ms → 145.0ms (2.6%) _write at node:internal/streams/writable:453:16
│   │   │   └── … 126.6ms → 119.6ms (2.0% → 2.1%) fromStringFast at node:buffer:447:24
│   │   │       ├── 69.6ms → 95.0ms (1.1% → 1.7%) write at 635:12
│   │   │       │   └── 60.1ms → 94.2ms (0.9% → 1.7%, self 0.7% → 1.4%) utf8Write at node:internal/buffer:1061:39
│   │   │       └── … 26.9ms → 9.0ms (0.4% → 0.2%) FastBuffer at node:internal/buffer:960:14
│   │   └── 69.6ms → 62.3ms (1.1%) fromList at 1582:18
│   └── 319.7ms → 331.0ms (5.0% → 5.8%) 17 more callees, led by (0.0% → 3.6%) args.<computed> at ../node_modules/webpack/lib/debug/ProfilingPlugin.js:709:18
├── 345.0ms → 321.1ms (5.4% → 5.7%) processImmediate at node:internal/timers:437:28
│   ├── 308.6ms → 313.8ms (4.8% → 5.5%) _ensureProcessing at ../node_modules/webpack/lib/util/AsyncQueue.js:345:19 → 360:19
│   │   ├── 305.4ms → 10.7ms (4.8% → 0.2%) _startProcessing at 375:18 → 399:18
│   │   │   └── 303.8ms → 10.7ms (4.7% → 0.2%) _startProcessing2 at 398:19 → 422:19
│   │   │       ├── … 215.2ms → 0ms (3.4% → 0.0%) (anonymous) at node:internal/modules/cjs/loader:1152:24
│   │   │       │   ├── … 139.3ms → 0ms (2.2% → 0.0%) (anonymous) at node:internal/modules/cjs/loader:1638:37
│   │   │       │   │   ├── 87.0ms → 0ms (1.4% → 0.0%, self 0.9% → 0.0%, self 4.2% → 3.9% globally) wrapSafe at 1578:18
│   │   │       │   │   └── 49.1ms → 0ms (0.8% → 0.0%) 20 more callees, led by (0.1% → 0.0%) (anonymous) at ../node_modules/@babel/types/lib/index.js:1:1
│   │   │       │   └── 47.5ms → 0ms (0.7% → 0.0%) 2 more callees, led by (0.7% → 0.0%) resolveForCJSWithHooks at 1002:32
│   │   │       └── 58.6ms → 9.8ms (0.9% → 0.2%) 8 more callees, led by (0.6% → 0.0%) _factorizeModule at ../node_modules/webpack/lib/Compilation.js:2330:18 → 2434:18
│   │   └── 1.6ms → 301.5ms (<0.1% → 5.3%) 2 more callees, led by (0.0% → 5.3%) _startQueued at 385:14
│   └── 34.8ms → 6.6ms (0.5% → 0.1%) 2 more callees, led by (0.5% → 0.1%) runNextTicks at node:internal/process/task_queues:63:22
├── 305.4ms → 183.5ms (4.8% → 3.2%) (garbage collector)
└── 827.6ms → 665.2ms (12.9% → 11.8%) 31 more root frames, led by (2.9% → 2.8%) async.call.result.err.err at ../node_modules/gensync/index.js:219:9
```

## Hottest functions

### Self time

#### Regressions

Functions with the largest increase in time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |     Delta |            % |            Time |  Samples | Function                      | Location                                                                           |
| ------: | --------: | -----------: | --------------: | -------: | ----------------------------- | ---------------------------------------------------------------------------------- |
|     new | +112.24ms |  0.0% → 2.0% |   0ms → 112.2ms |  0 → 137 | `(anonymous)`                 | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47`                      |
|  +73.7% |  +36.14ms |  0.8% → 1.5% | 49.1ms → 85.2ms | 31 → 104 | `utf8Write`                   | `node:internal/buffer:1061:39`                                                     |
|     new |  +16.38ms |  0.0% → 0.3% |    0ms → 16.4ms |   0 → 20 | `_walkExpressionNode`         | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5313:21`               |
|  +38.1% |  +14.45ms |  0.6% → 0.9% | 38.0ms → 52.4ms |  24 → 64 | `getNearestParentPackageJSON` | `<unknown>`                                                                        |
|     new |  +10.65ms |  0.0% → 0.2% |    0ms → 10.7ms |   0 → 13 | `asBool`                      | `../node_modules/webpack/lib/javascript/BasicEvaluatedExpression.js:541:8 → 600:8` |
| +624.8% |   +9.89ms | <0.1% → 0.2% |  1.6ms → 11.5ms |   1 → 14 | `analyzeScope`                | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:1109:22 → 1161:22`        |
| +117.4% |   +9.29ms |  0.1% → 0.3% |  7.9ms → 17.2ms |   5 → 21 | `begin`                       | `../node_modules/chrome-trace-event/dist/trace-event.js:114:10`                    |
|     new |   +9.01ms |  0.0% → 0.2% |     0ms → 9.0ms |   0 → 11 | `(anonymous)`                 | `../node_modules/webpack/lib/devtool/SourceMapDevToolPlugin.js:753:9`              |
|     new |   +8.19ms |  0.0% → 0.1% |     0ms → 8.2ms |   0 → 10 | `fn`                          | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1681:10`               |
| +158.9% |   +7.54ms |  0.1% → 0.2% |  4.7ms → 12.3ms |   3 → 15 | `parseExprAtom`               | `../node_modules/webpack/lib/javascript/syntax-parser.js:15840:15 → 13827:15`      |
| +469.5% |   +7.43ms | <0.1% → 0.2% |   1.6ms → 9.0ms |   1 → 11 | `parseSubscripts`             | `../node_modules/webpack/lib/javascript/syntax-parser.js:13041:17 → 10745:17`      |
|     new |   +7.37ms |  0.0% → 0.1% |     0ms → 7.4ms |    0 → 9 | `sortEvents`                  | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:788:20`                   |
|     new |   +6.55ms |  0.0% → 0.1% |     0ms → 6.6ms |    0 → 8 | `_walkStatementOfTypeNode`    | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4980:26`               |
|     new |   +5.73ms |  0.0% → 0.1% |     0ms → 5.7ms |    0 → 7 | `(anonymous)`                 | `node:internal/per_context/primordials:383:32`                                     |
|     new |   +5.73ms |  0.0% → 0.1% |     0ms → 5.7ms |    0 → 7 | `foldNameEvents`              | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:922:24`                   |
| +314.2% |   +4.97ms | <0.1% → 0.1% |   1.6ms → 6.6ms |    1 → 8 | `Writable.write`              | `node:internal/streams/writable:504:36`                                            |
|     new |   +4.92ms |  0.0% → 0.1% |     0ms → 4.9ms |    0 → 6 | `(anonymous)`                 | `../node_modules/webpack/lib/optimize/InnerGraphPlugin.js:588:54`                  |
|     new |   +4.92ms |  0.0% → 0.1% |     0ms → 4.9ms |    0 → 6 | `type`                        | `../node_modules/webpack/lib/javascript/syntax-parser.js:18035:6`                  |
|     new |   +4.10ms |  0.0% → 0.1% |     0ms → 4.1ms |    0 → 5 | `(anonymous)`                 | `../node_modules/@babel/types/lib/definitions/core.js:1:1`                         |
|     new |   +4.10ms |  0.0% → 0.1% |     0ms → 4.1ms |    0 → 5 | `(anonymous)`                 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1527:4`                |

##### Third-party

|  Change |     Delta |            % |           Time | Samples | Function                       | Location                                                                           |
| ------: | --------: | -----------: | -------------: | ------: | ------------------------------ | ---------------------------------------------------------------------------------- |
|     new | +112.24ms |  0.0% → 2.0% |  0ms → 112.2ms | 0 → 137 | `(anonymous)`                  | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47`                      |
|     new |  +16.38ms |  0.0% → 0.3% |   0ms → 16.4ms |  0 → 20 | `_walkExpressionNode`          | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5313:21`               |
|     new |  +10.65ms |  0.0% → 0.2% |   0ms → 10.7ms |  0 → 13 | `asBool`                       | `../node_modules/webpack/lib/javascript/BasicEvaluatedExpression.js:541:8 → 600:8` |
| +624.8% |   +9.89ms | <0.1% → 0.2% | 1.6ms → 11.5ms |  1 → 14 | `analyzeScope`                 | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:1109:22 → 1161:22`        |
| +117.4% |   +9.29ms |  0.1% → 0.3% | 7.9ms → 17.2ms |  5 → 21 | `begin`                        | `../node_modules/chrome-trace-event/dist/trace-event.js:114:10`                    |
|     new |   +9.01ms |  0.0% → 0.2% |    0ms → 9.0ms |  0 → 11 | `(anonymous)`                  | `../node_modules/webpack/lib/devtool/SourceMapDevToolPlugin.js:753:9`              |
|     new |   +8.19ms |  0.0% → 0.1% |    0ms → 8.2ms |  0 → 10 | `fn`                           | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1681:10`               |
| +158.9% |   +7.54ms |  0.1% → 0.2% | 4.7ms → 12.3ms |  3 → 15 | `parseExprAtom`                | `../node_modules/webpack/lib/javascript/syntax-parser.js:15840:15 → 13827:15`      |
| +469.5% |   +7.43ms | <0.1% → 0.2% |  1.6ms → 9.0ms |  1 → 11 | `parseSubscripts`              | `../node_modules/webpack/lib/javascript/syntax-parser.js:13041:17 → 10745:17`      |
|     new |   +7.37ms |  0.0% → 0.1% |    0ms → 7.4ms |   0 → 9 | `sortEvents`                   | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:788:20`                   |
|     new |   +6.55ms |  0.0% → 0.1% |    0ms → 6.6ms |   0 → 8 | `_walkStatementOfTypeNode`     | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4980:26`               |
|     new |   +5.73ms |  0.0% → 0.1% |    0ms → 5.7ms |   0 → 7 | `foldNameEvents`               | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:922:24`                   |
|     new |   +4.92ms |  0.0% → 0.1% |    0ms → 4.9ms |   0 → 6 | `(anonymous)`                  | `../node_modules/webpack/lib/optimize/InnerGraphPlugin.js:588:54`                  |
|     new |   +4.92ms |  0.0% → 0.1% |    0ms → 4.9ms |   0 → 6 | `type`                         | `../node_modules/webpack/lib/javascript/syntax-parser.js:18035:6`                  |
|     new |   +4.10ms |  0.0% → 0.1% |    0ms → 4.1ms |   0 → 5 | `(anonymous)`                  | `../node_modules/@babel/types/lib/definitions/core.js:1:1`                         |
|     new |   +4.10ms |  0.0% → 0.1% |    0ms → 4.1ms |   0 → 5 | `(anonymous)`                  | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1527:4`                |
|     new |   +4.10ms |  0.0% → 0.1% |    0ms → 4.1ms |   0 → 5 | `(anonymous)`                  | `../node_modules/webpack/lib/javascript/JavascriptParser.js:2648:5`                |
|     new |   +4.10ms |  0.0% → 0.1% |    0ms → 4.1ms |   0 → 5 | `SyncHookType`                 | `../node_modules/tapable/lib/defineHookType.js:147:23`                             |
|     new |   +4.10ms |  0.0% → 0.1% |    0ms → 4.1ms |   0 → 5 | `_parseAndWalk`                | `../node_modules/webpack/lib/javascript/JavascriptParser.js:8729:15`               |
|     new |   +4.10ms |  0.0% → 0.1% |    0ms → 4.1ms |   0 → 5 | `_resolveMemberExpressionNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:6078:30`               |

##### Standard library

|  Change |    Delta |            % |            Time |  Samples | Function                    | Location                                       |
| ------: | -------: | -----------: | --------------: | -------: | --------------------------- | ---------------------------------------------- |
|  +73.7% | +36.14ms |  0.8% → 1.5% | 49.1ms → 85.2ms | 31 → 104 | `utf8Write`                 | `node:internal/buffer:1061:39`                 |
|     new |  +5.73ms |  0.0% → 0.1% |     0ms → 5.7ms |    0 → 7 | `(anonymous)`               | `node:internal/per_context/primordials:383:32` |
| +314.2% |  +4.97ms | <0.1% → 0.1% |   1.6ms → 6.6ms |    1 → 8 | `Writable.write`            | `node:internal/streams/writable:504:36`        |
|     new |  +4.10ms |  0.0% → 0.1% |     0ms → 4.1ms |    0 → 5 | `(anonymous)`               | `node:internal/modules/cjs/loader:884:38`      |
| +107.1% |  +3.39ms | <0.1% → 0.1% |   3.2ms → 6.6ms |    2 → 8 | `createContext`             | `node:vm:225:23`                               |
|     new |  +3.28ms |  0.0% → 0.1% |     0ms → 3.3ms |    0 → 4 | `processTicksAndRejections` | `node:internal/process/task_queues:72:35`      |
|     new |  +3.28ms |  0.0% → 0.1% |     0ms → 3.3ms |    0 → 4 | `resolve`                   | `node:path:1210:10`                            |
|     new |  +2.46ms | 0.0% → <0.1% |     0ms → 2.5ms |    0 → 3 | `Script`                    | `node:vm:85:14`                                |
|     new |  +2.46ms | 0.0% → <0.1% |     0ms → 2.5ms |    0 → 3 | `isEmpty`                   | `node:internal/fixed_queue:68:10`              |
|     new |  +2.46ms | 0.0% → <0.1% |     0ms → 2.5ms |    0 → 3 | `push`                      | `node:internal/fixed_queue:76:7`               |
|     new |  +2.46ms | 0.0% → <0.1% |     0ms → 2.5ms |    0 → 3 | `resolveExports`            | `node:internal/modules/cjs/loader:636:24`      |
|     new |  +2.46ms | 0.0% → <0.1% |     0ms → 2.5ms |    0 → 3 | `updateChildren`            | `node:internal/modules/cjs/loader:284:24`      |
|     new |  +2.46ms | 0.0% → <0.1% |     0ms → 2.5ms |    0 → 3 | `writeAll`                  | `node:internal/fs/streams:422:18`              |
|  +18.3% |  +2.03ms |         0.2% | 11.1ms → 13.1ms |   7 → 16 | `(anonymous)`               | `node:internal/modules/cjs/loader:1152:24`     |
|  +20.8% |  +1.97ms |  0.1% → 0.2% |  9.5ms → 11.5ms |   6 → 14 | `_write`                    | `node:internal/streams/writable:453:16`        |
|  +29.4% |  +1.86ms |         0.1% |   6.3ms → 8.2ms |   4 → 10 | `realpathSync`              | `node:fs:2710:22`                              |
|     new |  +1.64ms | 0.0% → <0.1% |     0ms → 1.6ms |    0 → 2 | `extname`                   | `node:path:1516:10`                            |
|     new |  +1.64ms | 0.0% → <0.1% |     0ms → 1.6ms |    0 → 2 | `isEmpty`                   | `node:internal/fixed_queue:96:10`              |
|     new |  +1.64ms | 0.0% → <0.1% |     0ms → 1.6ms |    0 → 2 | `isEncoding`                | `node:buffer:572:40`                           |
|     new |  +1.64ms | 0.0% → <0.1% |     0ms → 1.6ms |    0 → 2 | `noop`                      | `node:internal/util/debuglog:57:14`            |

##### Native

|  Change |    Delta |            % |            Time | Samples | Function                      | Location    |
| ------: | -------: | -----------: | --------------: | ------: | ----------------------------- | ----------- |
|  +38.1% | +14.45ms |  0.6% → 0.9% | 38.0ms → 52.4ms | 24 → 64 | `getNearestParentPackageJSON` | `<unknown>` |
| +158.9% |  +2.51ms | <0.1% → 0.1% |   1.6ms → 4.1ms |   1 → 5 | `fstat`                       | `<unknown>` |
|     new |  +1.64ms | 0.0% → <0.1% |     0ms → 1.6ms |   0 → 2 | `_next1`                      | `<unknown>` |
|     new |  +1.64ms | 0.0% → <0.1% |     0ms → 1.6ms |   0 → 2 | `_resume`                     | `<unknown>` |
|  +29.4% |  +0.93ms | <0.1% → 0.1% |   3.2ms → 4.1ms |   2 → 5 | `readPackageJSON`             | `<unknown>` |
|     new |  +0.82ms | 0.0% → <0.1% |     0ms → 0.8ms |   0 → 1 | `_next0`                      | `<unknown>` |
|     new |  +0.82ms | 0.0% → <0.1% |     0ms → 0.8ms |   0 → 1 | `consoleCall`                 | `<unknown>` |
|     new |  +0.82ms | 0.0% → <0.1% |     0ms → 0.8ms |   0 → 1 | `latin1Slice`                 | `<unknown>` |
|     new |  +0.82ms | 0.0% → <0.1% |     0ms → 0.8ms |   0 → 1 | `runMicrotasks`               | `<unknown>` |
|     new |  +0.82ms | 0.0% → <0.1% |     0ms → 0.8ms |   0 → 1 | `set File`                    | `<unknown>` |

#### Improvements

Functions with the largest decrease in time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |     Delta |             % |              Time |       Samples | Function                      | Location                                                           |
| ------: | --------: | ------------: | ----------------: | ------------: | ----------------------------- | ------------------------------------------------------------------ |
|  -39.9% | -121.90ms |   4.8% → 3.2% | 305.4ms → 183.5ms |     193 → 224 | `(garbage collector)`         | `<unknown>`                                                        |
| removed |  -93.36ms |   1.5% → 0.0% |      93.4ms → 0ms |        59 → 0 | `(anonymous)`                 | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:647:47`      |
|   -3.6% |  -93.14ms | 41.0% → 44.7% |     2.62s → 2.53s | 1,657 → 3,087 | `(idle)`                      | `<unknown>`                                                        |
|  -17.3% |  -46.24ms |   4.2% → 3.9% | 267.4ms → 221.2ms |     169 → 270 | `wrapSafe`                    | `node:internal/modules/cjs/loader:1578:18`                         |
|  -52.4% |  -41.44ms |   1.2% → 0.7% |   79.1ms → 37.7ms |       50 → 46 | `(anonymous)`                 | `<unknown>`                                                        |
|  -85.9% |  -29.90ms |   0.5% → 0.1% |    34.8ms → 4.9ms |        22 → 6 | `addNames`                    | `../node_modules/ajv/dist/compile/codegen/index.js:637:18`         |
|  -33.6% |  -28.16ms |   1.3% → 1.0% |   83.9ms → 55.7ms |       53 → 68 | `compileFunctionForCJSLoader` | `<unknown>`                                                        |
|  -11.4% |  -18.75ms |          2.6% | 164.6ms → 145.8ms |     104 → 178 | `_pushString`                 | `../node_modules/chrome-trace-event/dist/trace-event.js:92:16`     |
|  -50.6% |  -17.61ms |   0.5% → 0.3% |   34.8ms → 17.2ms |       22 → 21 | `(program)`                   | `<unknown>`                                                        |
| removed |  -17.41ms |   0.3% → 0.0% |      17.4ms → 0ms |        11 → 0 | `_visit`                      | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:745:8`    |
|  -67.6% |  -17.13ms |   0.4% → 0.1% |    25.3ms → 8.2ms |       16 → 10 | `stat`                        | `<unknown>`                                                        |
|  -28.8% |  -14.59ms |   0.8% → 0.6% |   50.6ms → 36.0ms |       32 → 44 | `internalModuleStat`          | `<unknown>`                                                        |
|  -63.0% |  -13.96ms |   0.3% → 0.1% |    22.2ms → 8.2ms |       14 → 10 | `fromStringFast`              | `node:buffer:447:24`                                               |
|  -58.6% |  -13.91ms |   0.4% → 0.2% |    23.7ms → 9.8ms |       15 → 12 | `hrtime`                      | `<unknown>`                                                        |
|  -48.2% |  -13.74ms |   0.4% → 0.3% |   28.5ms → 14.7ms |            18 | `Readable.read`               | `node:internal/streams/readable:647:35`                            |
|  -43.1% |  -13.63ms |   0.5% → 0.3% |   31.6ms → 18.0ms |       20 → 22 | `FastBuffer`                  | `node:internal/buffer:960:14`                                      |
| removed |  -12.66ms |   0.2% → 0.0% |      12.7ms → 0ms |         8 → 0 | `readWord`                    | `../node_modules/webpack/lib/javascript/syntax-parser.js:12559:10` |
| removed |  -11.08ms |   0.2% → 0.0% |      11.1ms → 0ms |         7 → 0 | `_resolve`                    | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:1044:10`  |
|  -87.1% |  -11.02ms |  0.2% → <0.1% |    12.7ms → 1.6ms |         8 → 2 | `normalizeString`             | `node:path:90:25`                                                  |
|  -62.3% |  -10.85ms |   0.3% → 0.1% |    17.4ms → 6.6ms |        11 → 8 | `readlink`                    | `<unknown>`                                                        |

##### Idle

| Change |    Delta |             % |          Time |       Samples | Function | Location    |
| -----: | -------: | ------------: | ------------: | ------------: | -------- | ----------- |
|  -3.6% | -93.14ms | 41.0% → 44.7% | 2.62s → 2.53s | 1,657 → 3,087 | `(idle)` | `<unknown>` |

##### Third-party

|  Change |    Delta |            % |              Time |   Samples | Function                   | Location                                                                       |
| ------: | -------: | -----------: | ----------------: | --------: | -------------------------- | ------------------------------------------------------------------------------ |
| removed | -93.36ms |  1.5% → 0.0% |      93.4ms → 0ms |    59 → 0 | `(anonymous)`              | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:647:47`                  |
|  -85.9% | -29.90ms |  0.5% → 0.1% |    34.8ms → 4.9ms |    22 → 6 | `addNames`                 | `../node_modules/ajv/dist/compile/codegen/index.js:637:18`                     |
|  -11.4% | -18.75ms |         2.6% | 164.6ms → 145.8ms | 104 → 178 | `_pushString`              | `../node_modules/chrome-trace-event/dist/trace-event.js:92:16`                 |
| removed | -17.41ms |  0.3% → 0.0% |      17.4ms → 0ms |    11 → 0 | `_visit`                   | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:745:8`                |
| removed | -12.66ms |  0.2% → 0.0% |      12.7ms → 0ms |     8 → 0 | `readWord`                 | `../node_modules/webpack/lib/javascript/syntax-parser.js:12559:10`             |
| removed | -11.08ms |  0.2% → 0.0% |      11.1ms → 0ms |     7 → 0 | `_resolve`                 | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:1044:10`              |
|  -57.6% | -10.03ms |  0.3% → 0.1% |    17.4ms → 7.4ms |    11 → 9 | `parseStatement`           | `../node_modules/webpack/lib/javascript/syntax-parser.js:13325:16 → 11121:16`  |
| removed |  -9.49ms |  0.1% → 0.0% |       9.5ms → 0ms |     6 → 0 | `walkExpression`           | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4404:16 → 7231:16` |
|  -58.6% |  -9.27ms |  0.2% → 0.1% |    15.8ms → 6.6ms |    10 → 8 | `(anonymous)`              | `../node_modules/@babel/traverse/lib/path/index.js:1:1`                        |
|  -91.4% |  -8.68ms | 0.1% → <0.1% |     9.5ms → 0.8ms |     6 → 1 | `base64VLQ_encode`         | `../node_modules/source-map-js/lib/base64-vlq.js:92:43`                        |
| removed |  -7.91ms |  0.1% → 0.0% |       7.9ms → 0ms |     5 → 0 | `_resolveMemberExpression` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:7343:26`           |
| removed |  -7.91ms |  0.1% → 0.0% |       7.9ms → 0ms |     5 → 0 | `_visitAll`                | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:595:11`               |
|  -82.7% |  -7.86ms | 0.1% → <0.1% |     9.5ms → 1.6ms |     6 → 2 | `parseSubscript`           | `../node_modules/webpack/lib/javascript/syntax-parser.js:13106:16 → 10858:16`  |
|  -70.4% |  -7.80ms |  0.2% → 0.1% |    11.1ms → 3.3ms |     7 → 4 | `next`                     | `../node_modules/webpack/lib/javascript/syntax-parser.js:11481:6 → 9182:6`     |
|  -54.0% |  -7.69ms |  0.2% → 0.1% |    14.2ms → 6.6ms |     9 → 8 | `serialize`                | `../node_modules/terser-webpack-plugin/dist/serialize-javascript.js:82:36`     |
|  -16.8% |  -7.44ms |         0.7% |   44.3ms → 36.9ms |   28 → 45 | `(anonymous)`              | `../node_modules/chrome-trace-event/dist/trace-event.js:127:16`                |
|  -89.6% |  -7.09ms | 0.1% → <0.1% |     7.9ms → 0.8ms |     5 → 1 | `curPosition`              | `../node_modules/@babel/parser/lib/index.js:5324:14`                           |
| removed |  -6.33ms |  0.1% → 0.0% |       6.3ms → 0ms |     4 → 0 | `(anonymous)`              | `../node_modules/webpack/lib/javascript/JavascriptParser.js:2129:54`           |
| removed |  -6.33ms |  0.1% → 0.0% |       6.3ms → 0ms |     4 → 0 | `get`                      | `../node_modules/@babel/traverse/lib/path/index.js:72:13`                      |
| removed |  -6.33ms |  0.1% → 0.0% |       6.3ms → 0ms |     4 → 0 | `get range`                | `../node_modules/webpack/lib/javascript/syntax-parser.js:7686:11`              |

##### Standard library

|  Change |    Delta |            % |              Time |   Samples | Function                       | Location                                   |
| ------: | -------: | -----------: | ----------------: | --------: | ------------------------------ | ------------------------------------------ |
|  -17.3% | -46.24ms |  4.2% → 3.9% | 267.4ms → 221.2ms | 169 → 270 | `wrapSafe`                     | `node:internal/modules/cjs/loader:1578:18` |
|  -63.0% | -13.96ms |  0.3% → 0.1% |    22.2ms → 8.2ms |   14 → 10 | `fromStringFast`               | `node:buffer:447:24`                       |
|  -48.2% | -13.74ms |  0.4% → 0.3% |   28.5ms → 14.7ms |        18 | `Readable.read`                | `node:internal/streams/readable:647:35`    |
|  -43.1% | -13.63ms |  0.5% → 0.3% |   31.6ms → 18.0ms |   20 → 22 | `FastBuffer`                   | `node:internal/buffer:960:14`              |
|  -87.1% | -11.02ms | 0.2% → <0.1% |    12.7ms → 1.6ms |     8 → 2 | `normalizeString`              | `node:path:90:25`                          |
|  -74.1% |  -9.38ms |  0.2% → 0.1% |    12.7ms → 3.3ms |     8 → 4 | `write`                        | `node:buffer:635:12`                       |
|  -59.7% |  -8.51ms |  0.2% → 0.1% |    14.2ms → 5.7ms |     9 → 7 | `ondata`                       | `node:internal/streams/readable:1007:18`   |
|  -43.9% |  -8.34ms |  0.3% → 0.2% |   19.0ms → 10.7ms |   12 → 13 | `readFileSync`                 | `node:fs:434:22`                           |
|  -11.4% |  -8.13ms |         1.1% |   71.2ms → 63.1ms |   45 → 77 | `fromList`                     | `node:internal/streams/readable:1582:18`   |
|  -82.7% |  -7.86ms | 0.1% → <0.1% |     9.5ms → 1.6ms |     6 → 2 | `setOwnProperty`               | `node:internal/util:713:24`                |
|  -82.7% |  -7.86ms | 0.1% → <0.1% |     9.5ms → 1.6ms |     6 → 2 | `writeOrBuffer`                | `node:internal/streams/writable:548:23`    |
|  -89.6% |  -7.09ms | 0.1% → <0.1% |     7.9ms → 0.8ms |     5 → 1 | `onwrite`                      | `node:internal/streams/writable:615:17`    |
|  -89.6% |  -7.09ms | 0.1% → <0.1% |     7.9ms → 0.8ms |     5 → 1 | `toRealPath`                   | `node:internal/modules/helpers:60:20`      |
|  -63.0% |  -6.98ms |  0.2% → 0.1% |    11.1ms → 4.1ms |     7 → 5 | `writev`                       | `node:fs:940:16`                           |
| removed |  -6.33ms |  0.1% → 0.0% |       6.3ms → 0ms |     4 → 0 | `fromString`                   | `node:buffer:480:20`                       |
|  -87.1% |  -5.51ms | 0.1% → <0.1% |     6.3ms → 0.8ms |     4 → 1 | `(anonymous)`                  | `node:internal/fs/streams:423:48`          |
|  -68.9% |  -5.45ms | 0.1% → <0.1% |     7.9ms → 2.5ms |     5 → 3 | `(anonymous)`                  | `node:internal/modules/cjs/loader:1638:37` |
|  -56.9% |  -5.40ms |         0.1% |     9.5ms → 4.1ms |     6 → 5 | `WriteStream._writev`          | `node:internal/fs/streams:497:41`          |
|  -24.7% |  -4.30ms |  0.3% → 0.2% |   17.4ms → 13.1ms |   11 → 16 | `readableAddChunkPushByteMode` | `node:internal/streams/readable:463:38`    |
|  -18.6% |  -4.13ms |         0.3% |   22.2ms → 18.0ms |   14 → 22 | `get`                          | `node:internal/bootstrap/node:436:8`       |

##### Native

|  Change |    Delta |            % |            Time | Samples | Function                      | Location    |
| ------: | -------: | -----------: | --------------: | ------: | ----------------------------- | ----------- |
|  -33.6% | -28.16ms |  1.3% → 1.0% | 83.9ms → 55.7ms | 53 → 68 | `compileFunctionForCJSLoader` | `<unknown>` |
|  -50.6% | -17.61ms |  0.5% → 0.3% | 34.8ms → 17.2ms | 22 → 21 | `(program)`                   | `<unknown>` |
|  -67.6% | -17.13ms |  0.4% → 0.1% |  25.3ms → 8.2ms | 16 → 10 | `stat`                        | `<unknown>` |
|  -28.8% | -14.59ms |  0.8% → 0.6% | 50.6ms → 36.0ms | 32 → 44 | `internalModuleStat`          | `<unknown>` |
|  -58.6% | -13.91ms |  0.4% → 0.2% |  23.7ms → 9.8ms | 15 → 12 | `hrtime`                      | `<unknown>` |
|  -62.3% | -10.85ms |  0.3% → 0.1% |  17.4ms → 6.6ms |  11 → 8 | `readlink`                    | `<unknown>` |
|  -52.5% |  -9.98ms |  0.3% → 0.2% |  19.0ms → 9.0ms | 12 → 11 | `lstat`                       | `<unknown>` |
|  -14.8% |  -7.27ms |  0.8% → 0.7% | 49.1ms → 41.8ms | 31 → 51 | `readFileUtf8`                | `<unknown>` |
|  -54.7% |  -6.92ms |  0.2% → 0.1% |  12.7ms → 5.7ms |   8 → 7 | `writeBuffer`                 | `<unknown>` |
|  -18.3% |  -5.49ms |  0.5% → 0.4% | 30.1ms → 24.6ms | 19 → 30 | `writeBuffers`                | `<unknown>` |
| removed |  -4.75ms |  0.1% → 0.0% |     4.7ms → 0ms |   3 → 0 | `close`                       | `<unknown>` |
|  -58.6% |  -4.64ms |         0.1% |   7.9ms → 3.3ms |   5 → 4 | `read`                        | `<unknown>` |
|  -22.3% |  -2.83ms |         0.2% |  12.7ms → 9.8ms |  8 → 12 | `open`                        | `<unknown>` |
|  -48.2% |  -2.29ms | 0.1% → <0.1% |   4.7ms → 2.5ms |       3 | `existsSync`                  | `<unknown>` |
| removed |  -1.58ms | <0.1% → 0.0% |     1.6ms → 0ms |   1 → 0 | `Instance`                    | `<unknown>` |
| removed |  -1.58ms | <0.1% → 0.0% |     1.6ms → 0ms |   1 → 0 | `compileFunction`             | `<unknown>` |
| removed |  -1.58ms | <0.1% → 0.0% |     1.6ms → 0ms |   1 → 0 | `set SubtleCrypto`            | `<unknown>` |
| removed |  -1.58ms | <0.1% → 0.0% |     1.6ms → 0ms |   1 → 0 | `validate24`                  | `<unknown>` |
|  -48.2% |  -0.76ms |        <0.1% |   1.6ms → 0.8ms |       1 | `_next2`                      | `<unknown>` |
|   -9.4% |  -0.60ms |         0.1% |   6.3ms → 5.7ms |   4 → 7 | `FSReqCallback`               | `<unknown>` |

##### Garbage collector

| Change |     Delta |           % |              Time |   Samples | Function              | Location    |
| -----: | --------: | ----------: | ----------------: | --------: | --------------------- | ----------- |
| -39.9% | -121.90ms | 4.8% → 3.2% | 305.4ms → 183.5ms | 193 → 224 | `(garbage collector)` | `<unknown>` |

##### Unknown

| Change |    Delta |           % |            Time | Samples | Function      | Location    |
| -----: | -------: | ----------: | --------------: | ------: | ------------- | ----------- |
| -52.4% | -41.44ms | 1.2% → 0.7% | 79.1ms → 37.7ms | 50 → 46 | `(anonymous)` | `<unknown>` |

#### Lines

Lines with the largest change in contribution to each function's self time.

##### `(anonymous)` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47`)

| Change |    Delta |            % |         Time | Samples | Location                                                   |
| -----: | -------: | -----------: | -----------: | ------: | ---------------------------------------------------------- |
|    new | +57.35ms | 0.0% → 51.1% | 0ms → 57.3ms |  0 → 70 | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:736` |
|    new | +32.77ms | 0.0% → 29.2% | 0ms → 32.8ms |  0 → 40 | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:745` |
|    new | +20.48ms | 0.0% → 18.2% | 0ms → 20.5ms |  0 → 25 | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:728` |
|    new |  +0.82ms |  0.0% → 0.7% |  0ms → 0.8ms |   0 → 1 | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:136` |
|    new |  +0.82ms |  0.0% → 0.7% |  0ms → 0.8ms |   0 → 1 | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:721` |

##### `utf8Write` (`node:internal/buffer:1061:39`)

| Change |    Delta |      % |            Time |  Samples | Location                    |
| -----: | -------: | -----: | --------------: | -------: | --------------------------- |
| +73.7% | +36.14ms | 100.0% | 49.1ms → 85.2ms | 31 → 104 | `node:internal/buffer:1068` |

##### `_walkExpressionNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:5313:21`)

| Change |   Delta |            % |        Time | Samples | Location                                                          |
| -----: | ------: | -----------: | ----------: | ------: | ----------------------------------------------------------------- |
|    new | +4.10ms | 0.0% → 25.0% | 0ms → 4.1ms |   0 → 5 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5345` |
|    new | +2.46ms | 0.0% → 15.0% | 0ms → 2.5ms |   0 → 3 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5336` |
|    new | +1.64ms | 0.0% → 10.0% | 0ms → 1.6ms |   0 → 2 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5315` |
|    new | +1.64ms | 0.0% → 10.0% | 0ms → 1.6ms |   0 → 2 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5329` |
|    new | +1.64ms | 0.0% → 10.0% | 0ms → 1.6ms |   0 → 2 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5348` |

##### `getNearestParentPackageJSON` (`<unknown>`)

| Change |    Delta |      % |            Time | Samples | Location |
| -----: | -------: | -----: | --------------: | ------: | -------- |
| +38.1% | +14.45ms | 100.0% | 38.0ms → 52.4ms | 24 → 64 | 134      |

##### `asBool` (`../node_modules/webpack/lib/javascript/BasicEvaluatedExpression.js:600:8`)

| Change |   Delta |            % |        Time | Samples | Location                                                                 |
| -----: | ------: | -----------: | ----------: | ------: | ------------------------------------------------------------------------ |
|    new | +8.19ms | 0.0% → 76.9% | 0ms → 8.2ms |  0 → 10 | `../node_modules/webpack/lib/javascript/BasicEvaluatedExpression.js:602` |
|    new | +0.82ms |  0.0% → 7.7% | 0ms → 0.8ms |   0 → 1 | `../node_modules/webpack/lib/javascript/BasicEvaluatedExpression.js:600` |
|    new | +0.82ms |  0.0% → 7.7% | 0ms → 0.8ms |   0 → 1 | `../node_modules/webpack/lib/javascript/BasicEvaluatedExpression.js:605` |
|    new | +0.82ms |  0.0% → 7.7% | 0ms → 0.8ms |   0 → 1 | `../node_modules/webpack/lib/javascript/BasicEvaluatedExpression.js:609` |

##### `analyzeScope` (`../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:1161:22`)

|  Change |   Delta |             % |        Time | Samples | Location                                                       |
| ------: | ------: | ------------: | ----------: | ------: | -------------------------------------------------------------- |
|     new | +6.55ms |  0.0% → 57.1% | 0ms → 6.6ms |   0 → 8 | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:1190` |
|     new | +1.64ms |  0.0% → 14.3% | 0ms → 1.6ms |   0 → 2 | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:1235` |
| removed | -1.58ms | 100.0% → 0.0% | 1.6ms → 0ms |   1 → 0 | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:1114` |
|     new | +0.82ms |   0.0% → 7.1% | 0ms → 0.8ms |   0 → 1 | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:211`  |
|     new | +0.82ms |   0.0% → 7.1% | 0ms → 0.8ms |   0 → 1 | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:1210` |

##### `begin` (`../node_modules/chrome-trace-event/dist/trace-event.js:114:10`)

|  Change |   Delta |             % |          Time | Samples | Location                                                     |
| ------: | ------: | ------------: | ------------: | ------: | ------------------------------------------------------------ |
|     new | +2.46ms |  0.0% → 14.3% |   0ms → 2.5ms |   0 → 3 | `../node_modules/chrome-trace-event/dist/trace-event.js:12`  |
|     new | +1.64ms |   0.0% → 9.5% |   0ms → 1.6ms |   0 → 2 | `../node_modules/chrome-trace-event/dist/trace-event.js:114` |
|     new | +1.64ms |   0.0% → 9.5% |   0ms → 1.6ms |   0 → 2 | `../node_modules/chrome-trace-event/dist/trace-event.js:141` |
| removed | -1.58ms |  20.0% → 0.0% |   1.6ms → 0ms |   1 → 0 | `../node_modules/chrome-trace-event/dist/trace-event.js:115` |
|  +55.3% | +0.88ms | 20.0% → 14.3% | 1.6ms → 2.5ms |   1 → 3 | `../node_modules/chrome-trace-event/dist/trace-event.js:136` |

##### `(anonymous)` (`../node_modules/webpack/lib/devtool/SourceMapDevToolPlugin.js:753:9`)

| Change |   Delta |            % |        Time | Samples | Location                                                            |
| -----: | ------: | -----------: | ----------: | ------: | ------------------------------------------------------------------- |
|    new | +8.19ms | 0.0% → 90.9% | 0ms → 8.2ms |  0 → 10 | `../node_modules/webpack/lib/devtool/SourceMapDevToolPlugin.js:901` |
|    new | +0.82ms |  0.0% → 9.1% | 0ms → 0.8ms |   0 → 1 | `../node_modules/webpack/lib/devtool/SourceMapDevToolPlugin.js:980` |

##### `fn` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:1681:10`)

| Change |   Delta |            % |        Time | Samples | Location                                                          |
| -----: | ------: | -----------: | ----------: | ------: | ----------------------------------------------------------------- |
|    new | +1.64ms | 0.0% → 20.0% | 0ms → 1.6ms |   0 → 2 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:736`  |
|    new | +1.64ms | 0.0% → 20.0% | 0ms → 1.6ms |   0 → 2 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1681` |
|    new | +1.64ms | 0.0% → 20.0% | 0ms → 1.6ms |   0 → 2 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1687` |
|    new | +0.82ms | 0.0% → 10.0% | 0ms → 0.8ms |   0 → 1 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:724`  |
|    new | +0.82ms | 0.0% → 10.0% | 0ms → 0.8ms |   0 → 1 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:730`  |

##### `parseExprAtom` (`../node_modules/webpack/lib/javascript/syntax-parser.js:13827:15`)

|  Change |   Delta |            % |        Time | Samples | Location                                                        |
| ------: | ------: | -----------: | ----------: | ------: | --------------------------------------------------------------- |
|     new | +3.28ms | 0.0% → 26.7% | 0ms → 3.3ms |   0 → 4 | `../node_modules/webpack/lib/javascript/syntax-parser.js:13961` |
| removed | -3.16ms | 66.7% → 0.0% | 3.2ms → 0ms |   2 → 0 | `../node_modules/webpack/lib/javascript/syntax-parser.js:15953` |
|     new | +2.46ms | 0.0% → 20.0% | 0ms → 2.5ms |   0 → 3 | `../node_modules/webpack/lib/javascript/syntax-parser.js:13978` |
|     new | +1.64ms | 0.0% → 13.3% | 0ms → 1.6ms |   0 → 2 | `../node_modules/webpack/lib/javascript/syntax-parser.js:13848` |
| removed | -1.58ms | 33.3% → 0.0% | 1.6ms → 0ms |   1 → 0 | `../node_modules/webpack/lib/javascript/syntax-parser.js:15841` |

##### `parseSubscripts` (`../node_modules/webpack/lib/javascript/syntax-parser.js:10745:17`)

|  Change |   Delta |             % |        Time | Samples | Location                                                        |
| ------: | ------: | ------------: | ----------: | ------: | --------------------------------------------------------------- |
|     new | +4.10ms |  0.0% → 45.5% | 0ms → 4.1ms |   0 → 5 | `../node_modules/webpack/lib/javascript/syntax-parser.js:10810` |
|     new | +1.64ms |  0.0% → 18.2% | 0ms → 1.6ms |   0 → 2 | `../node_modules/webpack/lib/javascript/syntax-parser.js:10745` |
|     new | +1.64ms |  0.0% → 18.2% | 0ms → 1.6ms |   0 → 2 | `../node_modules/webpack/lib/javascript/syntax-parser.js:10831` |
| removed | -1.58ms | 100.0% → 0.0% | 1.6ms → 0ms |   1 → 0 | `../node_modules/webpack/lib/javascript/syntax-parser.js:13075` |
|     new | +0.82ms |   0.0% → 9.1% | 0ms → 0.8ms |   0 → 1 | `../node_modules/webpack/lib/javascript/syntax-parser.js:10789` |

##### `sortEvents` (`../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:788:20`)

| Change |   Delta |            % |        Time | Samples | Location                                                      |
| -----: | ------: | -----------: | ----------: | ------: | ------------------------------------------------------------- |
|    new | +4.92ms | 0.0% → 66.7% | 0ms → 4.9ms |   0 → 6 | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:791` |
|    new | +0.82ms | 0.0% → 11.1% | 0ms → 0.8ms |   0 → 1 | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:792` |
|    new | +0.82ms | 0.0% → 11.1% | 0ms → 0.8ms |   0 → 1 | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:800` |
|    new | +0.82ms | 0.0% → 11.1% | 0ms → 0.8ms |   0 → 1 | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:802` |

##### `_walkStatementOfTypeNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:4980:26`)

| Change |   Delta |            % |        Time | Samples | Location                                                          |
| -----: | ------: | -----------: | ----------: | ------: | ----------------------------------------------------------------- |
|    new | +1.64ms | 0.0% → 25.0% | 0ms → 1.6ms |   0 → 2 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4984` |
|    new | +0.82ms | 0.0% → 12.5% | 0ms → 0.8ms |   0 → 1 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4980` |
|    new | +0.82ms | 0.0% → 12.5% | 0ms → 0.8ms |   0 → 1 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4991` |
|    new | +0.82ms | 0.0% → 12.5% | 0ms → 0.8ms |   0 → 1 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4996` |
|    new | +0.82ms | 0.0% → 12.5% | 0ms → 0.8ms |   0 → 1 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5000` |

##### `(anonymous)` (`node:internal/per_context/primordials:383:32`)

| Change |   Delta |             % |        Time | Samples | Location                                    |
| -----: | ------: | ------------: | ----------: | ------: | ------------------------------------------- |
|    new | +5.73ms | 0.0% → 100.0% | 0ms → 5.7ms |   0 → 7 | `node:internal/per_context/primordials:384` |

##### `foldNameEvents` (`../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:922:24`)

| Change |   Delta |            % |        Time | Samples | Location                                                      |
| -----: | ------: | -----------: | ----------: | ------: | ------------------------------------------------------------- |
|    new | +2.46ms | 0.0% → 42.9% | 0ms → 2.5ms |   0 → 3 | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:924` |
|    new | +0.82ms | 0.0% → 14.3% | 0ms → 0.8ms |   0 → 1 | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:934` |
|    new | +0.82ms | 0.0% → 14.3% | 0ms → 0.8ms |   0 → 1 | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:945` |
|    new | +0.82ms | 0.0% → 14.3% | 0ms → 0.8ms |   0 → 1 | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:960` |
|    new | +0.82ms | 0.0% → 14.3% | 0ms → 0.8ms |   0 → 1 | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:961` |

##### `Writable.write` (`node:internal/streams/writable:504:36`)

|  Change |   Delta |             % |        Time | Samples | Location                             |
| ------: | ------: | ------------: | ----------: | ------: | ------------------------------------ |
|     new | +4.92ms |  0.0% → 75.0% | 0ms → 4.9ms |   0 → 6 | `node:internal/streams/writable:510` |
| removed | -1.58ms | 100.0% → 0.0% | 1.6ms → 0ms |   1 → 0 | `node:internal/streams/writable:505` |
|     new | +0.82ms |  0.0% → 12.5% | 0ms → 0.8ms |   0 → 1 | `node:internal/streams/writable:448` |
|     new | +0.82ms |  0.0% → 12.5% | 0ms → 0.8ms |   0 → 1 | `node:internal/streams/writable:467` |

##### `(anonymous)` (`../node_modules/webpack/lib/optimize/InnerGraphPlugin.js:588:54`)

| Change |   Delta |             % |        Time | Samples | Location                                                       |
| -----: | ------: | ------------: | ----------: | ------: | -------------------------------------------------------------- |
|    new | +4.92ms | 0.0% → 100.0% | 0ms → 4.9ms |   0 → 6 | `../node_modules/webpack/lib/optimize/InnerGraphPlugin.js:591` |

##### `type` (`../node_modules/webpack/lib/javascript/syntax-parser.js:18035:6`)

| Change |   Delta |             % |        Time | Samples | Location                                                        |
| -----: | ------: | ------------: | ----------: | ------: | --------------------------------------------------------------- |
|    new | +4.92ms | 0.0% → 100.0% | 0ms → 4.9ms |   0 → 6 | `../node_modules/webpack/lib/javascript/syntax-parser.js:18035` |

##### `(anonymous)` (`../node_modules/@babel/types/lib/definitions/core.js:1:1`)

| Change |   Delta |            % |        Time | Samples | Location                                                    |
| -----: | ------: | -----------: | ----------: | ------: | ----------------------------------------------------------- |
|    new | +0.82ms | 0.0% → 20.0% | 0ms → 0.8ms |   0 → 1 | `../node_modules/@babel/types/lib/definitions/core.js:41`   |
|    new | +0.82ms | 0.0% → 20.0% | 0ms → 0.8ms |   0 → 1 | `../node_modules/@babel/types/lib/definitions/core.js:89`   |
|    new | +0.82ms | 0.0% → 20.0% | 0ms → 0.8ms |   0 → 1 | `../node_modules/@babel/types/lib/definitions/core.js:583`  |
|    new | +0.82ms | 0.0% → 20.0% | 0ms → 0.8ms |   0 → 1 | `../node_modules/@babel/types/lib/definitions/core.js:781`  |
|    new | +0.82ms | 0.0% → 20.0% | 0ms → 0.8ms |   0 → 1 | `../node_modules/@babel/types/lib/definitions/core.js:1638` |

##### `(anonymous)` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:1527:4`)

| Change |   Delta |            % |        Time | Samples | Location                                                          |
| -----: | ------: | -----------: | ----------: | ------: | ----------------------------------------------------------------- |
|    new | +1.64ms | 0.0% → 40.0% | 0ms → 1.6ms |   0 → 2 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1527` |
|    new | +1.64ms | 0.0% → 40.0% | 0ms → 1.6ms |   0 → 2 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1535` |
|    new | +0.82ms | 0.0% → 20.0% | 0ms → 0.8ms |   0 → 1 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:738`  |

##### `(anonymous)` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:2648:5`)

| Change |   Delta |            % |        Time | Samples | Location                                                          |
| -----: | ------: | -----------: | ----------: | ------: | ----------------------------------------------------------------- |
|    new | +2.46ms | 0.0% → 60.0% | 0ms → 2.5ms |   0 → 3 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:2836` |
|    new | +0.82ms | 0.0% → 20.0% | 0ms → 0.8ms |   0 → 1 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:2832` |
|    new | +0.82ms | 0.0% → 20.0% | 0ms → 0.8ms |   0 → 1 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:2854` |

##### `SyncHookType` (`../node_modules/tapable/lib/defineHookType.js:147:23`)

| Change |   Delta |            % |        Time | Samples | Location                                            |
| -----: | ------: | -----------: | ----------: | ------: | --------------------------------------------------- |
|    new | +3.28ms | 0.0% → 80.0% | 0ms → 3.3ms |   0 → 4 | `../node_modules/tapable/lib/defineHookType.js:153` |
|    new | +0.82ms | 0.0% → 20.0% | 0ms → 0.8ms |   0 → 1 | `../node_modules/tapable/lib/defineHookType.js:147` |

##### `_parseAndWalk` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:8729:15`)

| Change |   Delta |            % |        Time | Samples | Location                                                          |
| -----: | ------: | -----------: | ----------: | ------: | ----------------------------------------------------------------- |
|    new | +0.82ms | 0.0% → 20.0% | 0ms → 0.8ms |   0 → 1 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:8794` |
|    new | +0.82ms | 0.0% → 20.0% | 0ms → 0.8ms |   0 → 1 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:8897` |
|    new | +0.82ms | 0.0% → 20.0% | 0ms → 0.8ms |   0 → 1 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:8901` |
|    new | +0.82ms | 0.0% → 20.0% | 0ms → 0.8ms |   0 → 1 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:8903` |
|    new | +0.82ms | 0.0% → 20.0% | 0ms → 0.8ms |   0 → 1 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:8919` |

##### `_resolveMemberExpressionNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:6078:30`)

| Change |   Delta |            % |        Time | Samples | Location                                                          |
| -----: | ------: | -----------: | ----------: | ------: | ----------------------------------------------------------------- |
|    new | +1.64ms | 0.0% → 40.0% | 0ms → 1.6ms |   0 → 2 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:6097` |
|    new | +0.82ms | 0.0% → 20.0% | 0ms → 0.8ms |   0 → 1 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:6133` |
|    new | +0.82ms | 0.0% → 20.0% | 0ms → 0.8ms |   0 → 1 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:6135` |
|    new | +0.82ms | 0.0% → 20.0% | 0ms → 0.8ms |   0 → 1 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:6143` |

##### `(anonymous)` (`node:internal/modules/cjs/loader:884:38`)

| Change |   Delta |            % |        Time | Samples | Location                                |
| -----: | ------: | -----------: | ----------: | ------: | --------------------------------------- |
|    new | +3.28ms | 0.0% → 80.0% | 0ms → 3.3ms |   0 → 4 | `node:internal/modules/cjs/loader:901`  |
|    new | +0.82ms | 0.0% → 20.0% | 0ms → 0.8ms |   0 → 1 | `node:internal/modules/cjs/loader:1413` |

##### `createContext` (`node:vm:225:23`)

|  Change |   Delta |      % |          Time | Samples | Location      |
| ------: | ------: | -----: | ------------: | ------: | ------------- |
| +107.1% | +3.39ms | 100.0% | 3.2ms → 6.6ms |   2 → 8 | `node:vm:262` |

##### `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)

| Change |   Delta |            % |        Time | Samples | Location                                |
| -----: | ------: | -----------: | ----------: | ------: | --------------------------------------- |
|    new | +0.82ms | 0.0% → 25.0% | 0ms → 0.8ms |   0 → 1 | `node:internal/process/task_queues:85`  |
|    new | +0.82ms | 0.0% → 25.0% | 0ms → 0.8ms |   0 → 1 | `node:internal/process/task_queues:89`  |
|    new | +0.82ms | 0.0% → 25.0% | 0ms → 0.8ms |   0 → 1 | `node:internal/process/task_queues:106` |
|    new | +0.82ms | 0.0% → 25.0% | 0ms → 0.8ms |   0 → 1 | `node:internal/process/task_queues:108` |

##### `resolve` (`node:path:1210:10`)

| Change |   Delta |            % |        Time | Samples | Location         |
| -----: | ------: | -----------: | ----------: | ------: | ---------------- |
|    new | +1.64ms | 0.0% → 50.0% | 0ms → 1.6ms |   0 → 2 | `node:path:1245` |
|    new | +0.82ms | 0.0% → 25.0% | 0ms → 0.8ms |   0 → 1 | `node:path:98`   |
|    new | +0.82ms | 0.0% → 25.0% | 0ms → 0.8ms |   0 → 1 | `node:path:1222` |

##### `Script` (`node:vm:85:14`)

| Change |   Delta |             % |        Time | Samples | Location      |
| -----: | ------: | ------------: | ----------: | ------: | ------------- |
|    new | +2.46ms | 0.0% → 100.0% | 0ms → 2.5ms |   0 → 3 | `node:vm:117` |

##### `isEmpty` (`node:internal/fixed_queue:68:10`)

| Change |   Delta |            % |        Time | Samples | Location                       |
| -----: | ------: | -----------: | ----------: | ------: | ------------------------------ |
|    new | +1.64ms | 0.0% → 66.7% | 0ms → 1.6ms |   0 → 2 | `node:internal/fixed_queue:69` |
|    new | +0.82ms | 0.0% → 33.3% | 0ms → 0.8ms |   0 → 1 | `node:internal/fixed_queue:68` |

##### `push` (`node:internal/fixed_queue:76:7`)

| Change |   Delta |            % |        Time | Samples | Location                       |
| -----: | ------: | -----------: | ----------: | ------: | ------------------------------ |
|    new | +1.64ms | 0.0% → 66.7% | 0ms → 1.6ms |   0 → 2 | `node:internal/fixed_queue:77` |
|    new | +0.82ms | 0.0% → 33.3% | 0ms → 0.8ms |   0 → 1 | `node:internal/fixed_queue:78` |

##### `resolveExports` (`node:internal/modules/cjs/loader:636:24`)

| Change |   Delta |            % |        Time | Samples | Location                               |
| -----: | ------: | -----------: | ----------: | ------: | -------------------------------------- |
|    new | +0.82ms | 0.0% → 33.3% | 0ms → 0.8ms |   0 → 1 | `node:internal/modules/cjs/loader:639` |
|    new | +0.82ms | 0.0% → 33.3% | 0ms → 0.8ms |   0 → 1 | `node:internal/modules/cjs/loader:645` |
|    new | +0.82ms | 0.0% → 33.3% | 0ms → 0.8ms |   0 → 1 | `node:internal/modules/cjs/loader:647` |

##### `updateChildren` (`node:internal/modules/cjs/loader:284:24`)

| Change |   Delta |            % |        Time | Samples | Location                               |
| -----: | ------: | -----------: | ----------: | ------: | -------------------------------------- |
|    new | +1.64ms | 0.0% → 66.7% | 0ms → 1.6ms |   0 → 2 | `node:internal/modules/cjs/loader:286` |
|    new | +0.82ms | 0.0% → 33.3% | 0ms → 0.8ms |   0 → 1 | `node:internal/modules/cjs/loader:287` |

##### `writeAll` (`node:internal/fs/streams:422:18`)

| Change |   Delta |             % |        Time | Samples | Location                       |
| -----: | ------: | ------------: | ----------: | ------: | ------------------------------ |
|    new | +2.46ms | 0.0% → 100.0% | 0ms → 2.5ms |   0 → 3 | `node:internal/fs/streams:423` |

##### `(anonymous)` (`node:internal/modules/cjs/loader:1152:24`)

|  Change |   Delta |             % |          Time | Samples | Location                                |
| ------: | ------: | ------------: | ------------: | ------: | --------------------------------------- |
| +133.0% | +4.21ms | 28.6% → 56.3% | 3.2ms → 7.4ms |   2 → 9 | `node:internal/modules/cjs/loader:1160` |
| removed | -1.58ms |  14.3% → 0.0% |   1.6ms → 0ms |   1 → 0 | `node:internal/modules/cjs/loader:1161` |
| removed | -1.58ms |  14.3% → 0.0% |   1.6ms → 0ms |   1 → 0 | `node:internal/modules/cjs/loader:1261` |
|     new | +0.82ms |   0.0% → 6.3% |   0ms → 0.8ms |   0 → 1 | `node:internal/modules/cjs/loader:1189` |
|     new | +0.82ms |   0.0% → 6.3% |   0ms → 0.8ms |   0 → 1 | `node:internal/modules/cjs/loader:1232` |

##### `_write` (`node:internal/streams/writable:453:16`)

|  Change |   Delta |             % |          Time | Samples | Location                             |
| ------: | ------: | ------------: | ------------: | ------: | ------------------------------------ |
|  -48.2% | -3.05ms | 66.7% → 28.6% | 6.3ms → 3.3ms |       4 | `node:internal/streams/writable:501` |
|     new | +1.64ms |  0.0% → 14.3% |   0ms → 1.6ms |   0 → 2 | `node:internal/streams/writable:473` |
| removed | -1.58ms |  16.7% → 0.0% |   1.6ms → 0ms |   1 → 0 | `node:internal/streams/writable:466` |
|     new | +0.82ms |   0.0% → 7.1% |   0ms → 0.8ms |   0 → 1 | `node:internal/streams/writable:463` |
|     new | +0.82ms |   0.0% → 7.1% |   0ms → 0.8ms |   0 → 1 | `node:internal/streams/writable:467` |

##### `realpathSync` (`node:fs:2710:22`)

|  Change |   Delta |             % |          Time | Samples | Location       |
| ------: | ------: | ------------: | ------------: | ------: | -------------- |
| +262.4% | +4.15ms | 25.0% → 70.0% | 1.6ms → 5.7ms |   1 → 7 | `node:fs:2770` |
|  -48.2% | -1.53ms | 50.0% → 20.0% | 3.2ms → 1.6ms |       2 | `node:fs:2720` |
|  -48.2% | -0.76ms | 25.0% → 10.0% | 1.6ms → 0.8ms |       1 | `node:fs:2710` |

##### `extname` (`node:path:1516:10`)

| Change |   Delta |             % |        Time | Samples | Location         |
| -----: | ------: | ------------: | ----------: | ------: | ---------------- |
|    new | +1.64ms | 0.0% → 100.0% | 0ms → 1.6ms |   0 → 2 | `node:path:1526` |

##### `isEmpty` (`node:internal/fixed_queue:96:10`)

| Change |   Delta |             % |        Time | Samples | Location                       |
| -----: | ------: | ------------: | ----------: | ------: | ------------------------------ |
|    new | +1.64ms | 0.0% → 100.0% | 0ms → 1.6ms |   0 → 2 | `node:internal/fixed_queue:97` |

##### `isEncoding` (`node:buffer:572:40`)

| Change |   Delta |             % |        Time | Samples | Location          |
| -----: | ------: | ------------: | ----------: | ------: | ----------------- |
|    new | +1.64ms | 0.0% → 100.0% | 0ms → 1.6ms |   0 → 2 | `node:buffer:573` |

##### `noop` (`node:internal/util/debuglog:57:14`)

| Change |   Delta |             % |        Time | Samples | Location                         |
| -----: | ------: | ------------: | ----------: | ------: | -------------------------------- |
|    new | +1.64ms | 0.0% → 100.0% | 0ms → 1.6ms |   0 → 2 | `node:internal/util/debuglog:57` |

##### `fstat` (`<unknown>`)

|  Change |   Delta |      % |          Time | Samples | Location |
| ------: | ------: | -----: | ------------: | ------: | -------- |
| +158.9% | +2.51ms | 100.0% | 1.6ms → 4.1ms |   1 → 5 | 307      |

##### `_next1` (`<unknown>`)

| Change |   Delta |            % |        Time | Samples | Location |
| -----: | ------: | -----------: | ----------: | ------: | -------- |
|    new | +0.82ms | 0.0% → 50.0% | 0ms → 0.8ms |   0 → 1 | 80       |
|    new | +0.82ms | 0.0% → 50.0% | 0ms → 0.8ms |   0 → 1 | 113      |

##### `_resume` (`<unknown>`)

| Change |   Delta |            % |        Time | Samples | Location |
| -----: | ------: | -----------: | ----------: | ------: | -------- |
|    new | +0.82ms | 0.0% → 50.0% | 0ms → 0.8ms |   0 → 1 | 16       |
|    new | +0.82ms | 0.0% → 50.0% | 0ms → 0.8ms |   0 → 1 | 27       |

##### `readPackageJSON` (`<unknown>`)

| Change |   Delta |      % |          Time | Samples | Location |
| -----: | ------: | -----: | ------------: | ------: | -------- |
| +29.4% | +0.93ms | 100.0% | 3.2ms → 4.1ms |   2 → 5 | 110      |

##### `_next0` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Location |
| -----: | ------: | ------------: | ----------: | ------: | -------- |
|    new | +0.82ms | 0.0% → 100.0% | 0ms → 0.8ms |   0 → 1 | 139      |

##### `latin1Slice` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Location |
| -----: | ------: | ------------: | ----------: | ------: | -------- |
|    new | +0.82ms | 0.0% → 100.0% | 0ms → 0.8ms |   0 → 1 | 663      |

##### `set File` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Location |
| -----: | ------: | ------------: | ----------: | ------: | -------- |
|    new | +0.82ms | 0.0% → 100.0% | 0ms → 0.8ms |   0 → 1 | 4        |

##### `(anonymous)` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:647:47`)

|  Change |    Delta |            % |         Time | Samples | Location                                                   |
| ------: | -------: | -----------: | -----------: | ------: | ---------------------------------------------------------- |
| removed | -47.47ms | 50.8% → 0.0% | 47.5ms → 0ms |  30 → 0 | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:663` |
| removed | -23.74ms | 25.4% → 0.0% | 23.7ms → 0ms |  15 → 0 | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:672` |
| removed | -14.24ms | 15.3% → 0.0% | 14.2ms → 0ms |   9 → 0 | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:655` |
| removed |  -3.16ms |  3.4% → 0.0% |  3.2ms → 0ms |   2 → 0 | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:647` |
| removed |  -1.58ms |  1.7% → 0.0% |  1.6ms → 0ms |   1 → 0 | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:13`  |

##### `wrapSafe` (`node:internal/modules/cjs/loader:1578:18`)

| Change |    Delta |             % |              Time |   Samples | Location                                |
| -----: | -------: | ------------: | ----------------: | --------: | --------------------------------------- |
| -17.7% | -47.12ms | 99.4% → 98.9% | 265.9ms → 218.7ms | 168 → 267 | `node:internal/modules/cjs/loader:1620` |
| +55.3% |  +0.88ms |   0.6% → 1.1% |     1.6ms → 2.5ms |     1 → 3 | `node:internal/modules/cjs/loader:1623` |

##### `(anonymous)` (`<unknown>`)

|  Change |    Delta |            % |           Time | Samples | Location |
| ------: | -------: | -----------: | -------------: | ------: | -------- |
|  -92.6% | -10.26ms | 14.0% → 2.2% | 11.1ms → 0.8ms |   7 → 1 | 9        |
|  -79.3% |  -6.27ms | 10.0% → 4.3% |  7.9ms → 1.6ms |   5 → 2 | 474      |
| removed |  -4.75ms |  6.0% → 0.0% |    4.7ms → 0ms |   3 → 0 | 15       |
| removed |  -4.75ms |  6.0% → 0.0% |    4.7ms → 0ms |   3 → 0 | 27       |
|  -82.7% |  -3.93ms |  6.0% → 2.2% |  4.7ms → 0.8ms |   3 → 1 | 21       |

##### `addNames` (`../node_modules/ajv/dist/compile/codegen/index.js:637:18`)

| Change |    Delta |      % |           Time | Samples | Location                                                |
| -----: | -------: | -----: | -------------: | ------: | ------------------------------------------------------- |
| -85.9% | -29.90ms | 100.0% | 34.8ms → 4.9ms |  22 → 6 | `../node_modules/ajv/dist/compile/codegen/index.js:639` |

##### `compileFunctionForCJSLoader` (`<unknown>`)

| Change |    Delta |      % |            Time | Samples | Location |
| -----: | -------: | -----: | --------------: | ------: | -------- |
| -33.6% | -28.16ms | 100.0% | 83.9ms → 55.7ms | 53 → 68 | 1620     |

##### `_pushString` (`../node_modules/chrome-trace-event/dist/trace-event.js:92:16`)

| Change |    Delta |      % |              Time |   Samples | Location                                                     |
| -----: | -------: | -----: | ----------------: | --------: | ------------------------------------------------------------ |
| -11.4% | -18.75ms | 100.0% | 164.6ms → 145.8ms | 104 → 178 | `../node_modules/chrome-trace-event/dist/trace-event.js:101` |

##### `_visit` (`../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:745:8`)

|  Change |   Delta |            % |        Time | Samples | Location                                                      |
| ------: | ------: | -----------: | ----------: | ------: | ------------------------------------------------------------- |
| removed | -3.16ms | 18.2% → 0.0% | 3.2ms → 0ms |   2 → 0 | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:748` |
| removed | -1.58ms |  9.1% → 0.0% | 1.6ms → 0ms |   1 → 0 | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:750` |
| removed | -1.58ms |  9.1% → 0.0% | 1.6ms → 0ms |   1 → 0 | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:762` |
| removed | -1.58ms |  9.1% → 0.0% | 1.6ms → 0ms |   1 → 0 | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:774` |
| removed | -1.58ms |  9.1% → 0.0% | 1.6ms → 0ms |   1 → 0 | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:780` |

##### `stat` (`<unknown>`)

| Change |    Delta |      % |           Time | Samples | Location |
| -----: | -------: | -----: | -------------: | ------: | -------- |
| -67.6% | -17.13ms | 100.0% | 25.3ms → 8.2ms | 16 → 10 | 1663     |

##### `internalModuleStat` (`<unknown>`)

| Change |    Delta |      % |            Time | Samples | Location |
| -----: | -------: | -----: | --------------: | ------: | -------- |
| -28.8% | -14.59ms | 100.0% | 50.6ms → 36.0ms | 32 → 44 | 258      |

##### `fromStringFast` (`node:buffer:447:24`)

|  Change |   Delta |             % |           Time | Samples | Location          |
| ------: | ------: | ------------: | -------------: | ------: | ----------------- |
|  -85.2% | -9.44ms | 50.0% → 20.0% | 11.1ms → 1.6ms |   7 → 2 | `node:buffer:466` |
|     new | +4.10ms |  0.0% → 50.0% |    0ms → 4.1ms |   0 → 5 | `node:buffer:467` |
| removed | -3.16ms |  14.3% → 0.0% |    3.2ms → 0ms |   2 → 0 | `node:buffer:961` |
|  -74.1% | -2.35ms | 14.3% → 10.0% |  3.2ms → 0.8ms |   2 → 1 | `node:buffer:464` |
| removed | -1.58ms |   7.1% → 0.0% |    1.6ms → 0ms |   1 → 0 | `node:buffer:166` |

##### `hrtime` (`<unknown>`)

| Change |    Delta |      % |           Time | Samples | Location |
| -----: | -------: | -----: | -------------: | ------: | -------- |
| -58.6% | -13.91ms | 100.0% | 23.7ms → 9.8ms | 15 → 12 | 82       |

##### `Readable.read` (`node:internal/streams/readable:647:35`)

|  Change |    Delta |             % |           Time | Samples | Location                             |
| ------: | -------: | ------------: | -------------: | ------: | ------------------------------------ |
|  -88.5% | -12.60ms | 50.0% → 11.1% | 14.2ms → 1.6ms |   9 → 2 | `node:internal/streams/readable:782` |
|     new |  +4.10ms |  0.0% → 27.8% |    0ms → 4.1ms |   0 → 5 | `node:internal/streams/readable:753` |
|     new |  +1.64ms |  0.0% → 11.1% |    0ms → 1.6ms |   0 → 2 | `node:internal/streams/readable:465` |
| removed |  -1.58ms |   5.6% → 0.0% |    1.6ms → 0ms |   1 → 0 | `node:internal/streams/readable:468` |
| removed |  -1.58ms |   5.6% → 0.0% |    1.6ms → 0ms |   1 → 0 | `node:internal/streams/readable:518` |

##### `FastBuffer` (`node:internal/buffer:960:14`)

| Change |    Delta |              % |            Time | Samples | Location                   |
| -----: | -------: | -------------: | --------------: | ------: | -------------------------- |
| -50.8% | -16.08ms | 100.0% → 86.4% | 31.6ms → 15.6ms | 20 → 19 | `node:internal/buffer:961` |
|    new |  +2.46ms |   0.0% → 13.6% |     0ms → 2.5ms |   0 → 3 | `node:internal/buffer:960` |

##### `readWord` (`../node_modules/webpack/lib/javascript/syntax-parser.js:12559:10`)

|  Change |   Delta |            % |        Time | Samples | Location                                                        |
| ------: | ------: | -----------: | ----------: | ------: | --------------------------------------------------------------- |
| removed | -4.75ms | 37.5% → 0.0% | 4.7ms → 0ms |   3 → 0 | `../node_modules/webpack/lib/javascript/syntax-parser.js:12582` |
| removed | -3.16ms | 25.0% → 0.0% | 3.2ms → 0ms |   2 → 0 | `../node_modules/webpack/lib/javascript/syntax-parser.js:12567` |
| removed | -3.16ms | 25.0% → 0.0% | 3.2ms → 0ms |   2 → 0 | `../node_modules/webpack/lib/javascript/syntax-parser.js:12592` |
| removed | -1.58ms | 12.5% → 0.0% | 1.6ms → 0ms |   1 → 0 | `../node_modules/webpack/lib/javascript/syntax-parser.js:12560` |

##### `_resolve` (`../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:1044:10`)

|  Change |   Delta |            % |        Time | Samples | Location                                                       |
| ------: | ------: | -----------: | ----------: | ------: | -------------------------------------------------------------- |
| removed | -9.49ms | 85.7% → 0.0% | 9.5ms → 0ms |   6 → 0 | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:1050` |
| removed | -1.58ms | 14.3% → 0.0% | 1.6ms → 0ms |   1 → 0 | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:1071` |

##### `normalizeString` (`node:path:90:25`)

|  Change |   Delta |            % |        Time | Samples | Location        |
| ------: | ------: | -----------: | ----------: | ------: | --------------- |
| removed | -4.75ms | 37.5% → 0.0% | 4.7ms → 0ms |   3 → 0 | `node:path:98`  |
| removed | -3.16ms | 25.0% → 0.0% | 3.2ms → 0ms |   2 → 0 | `node:path:119` |
| removed | -1.58ms | 12.5% → 0.0% | 1.6ms → 0ms |   1 → 0 | `node:path:90`  |
| removed | -1.58ms | 12.5% → 0.0% | 1.6ms → 0ms |   1 → 0 | `node:path:108` |
| removed | -1.58ms | 12.5% → 0.0% | 1.6ms → 0ms |   1 → 0 | `node:path:138` |

##### `readlink` (`<unknown>`)

| Change |    Delta |      % |           Time | Samples | Location |
| -----: | -------: | -----: | -------------: | ------: | -------- |
| -62.3% | -10.85ms | 100.0% | 17.4ms → 6.6ms |  11 → 8 | 1772     |

##### `parseStatement` (`../node_modules/webpack/lib/javascript/syntax-parser.js:11121:16`)

|  Change |   Delta |             % |          Time | Samples | Location                                                                |
| ------: | ------: | ------------: | ------------: | ------: | ----------------------------------------------------------------------- |
|  -82.7% | -3.93ms | 27.3% → 11.1% | 4.7ms → 0.8ms |   3 → 1 | `../node_modules/webpack/lib/javascript/syntax-parser.js:13340 → 11147` |
| removed | -1.58ms |   9.1% → 0.0% |   1.6ms → 0ms |   1 → 0 | `../node_modules/webpack/lib/javascript/syntax-parser.js:13326`         |
| removed | -1.58ms |   9.1% → 0.0% |   1.6ms → 0ms |   1 → 0 | `../node_modules/webpack/lib/javascript/syntax-parser.js:13331`         |
| removed | -1.58ms |   9.1% → 0.0% |   1.6ms → 0ms |   1 → 0 | `../node_modules/webpack/lib/javascript/syntax-parser.js:13335`         |
| removed | -1.58ms |   9.1% → 0.0% |   1.6ms → 0ms |   1 → 0 | `../node_modules/webpack/lib/javascript/syntax-parser.js:13341`         |

##### `walkExpression` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:7231:16`)

|  Change |   Delta |            % |        Time | Samples | Location                                                          |
| ------: | ------: | -----------: | ----------: | ------: | ----------------------------------------------------------------- |
| removed | -3.16ms | 33.3% → 0.0% | 3.2ms → 0ms |   2 → 0 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4421` |
| removed | -1.58ms | 16.7% → 0.0% | 1.6ms → 0ms |   1 → 0 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4413` |
| removed | -1.58ms | 16.7% → 0.0% | 1.6ms → 0ms |   1 → 0 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4427` |
| removed | -1.58ms | 16.7% → 0.0% | 1.6ms → 0ms |   1 → 0 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4442` |
| removed | -1.58ms | 16.7% → 0.0% | 1.6ms → 0ms |   1 → 0 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4463` |

##### `(anonymous)` (`../node_modules/@babel/traverse/lib/path/index.js:1:1`)

| Change |   Delta |             % |          Time | Samples | Location                                                |
| -----: | ------: | ------------: | ------------: | ------: | ------------------------------------------------------- |
| -74.1% | -7.04ms | 60.0% → 37.5% | 9.5ms → 2.5ms |   6 → 3 | `../node_modules/@babel/traverse/lib/path/index.js:276` |
| -35.3% | -2.23ms | 40.0% → 62.5% | 6.3ms → 4.1ms |   4 → 5 | `../node_modules/@babel/traverse/lib/path/index.js:273` |

##### `base64VLQ_encode` (`../node_modules/source-map-js/lib/base64-vlq.js:92:43`)

| Change |   Delta |      % |          Time | Samples | Location                                             |
| -----: | ------: | -----: | ------------: | ------: | ---------------------------------------------------- |
| -91.4% | -8.68ms | 100.0% | 9.5ms → 0.8ms |   6 → 1 | `../node_modules/source-map-js/lib/base64-vlq.js:96` |

##### `_resolveMemberExpression` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:7343:26`)

|  Change |   Delta |            % |        Time | Samples | Location                                                          |
| ------: | ------: | -----------: | ----------: | ------: | ----------------------------------------------------------------- |
| removed | -3.16ms | 40.0% → 0.0% | 3.2ms → 0ms |   2 → 0 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:7407` |
| removed | -1.58ms | 20.0% → 0.0% | 1.6ms → 0ms |   1 → 0 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:7343` |
| removed | -1.58ms | 20.0% → 0.0% | 1.6ms → 0ms |   1 → 0 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:7403` |
| removed | -1.58ms | 20.0% → 0.0% | 1.6ms → 0ms |   1 → 0 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:7405` |

##### `_visitAll` (`../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:595:11`)

|  Change |   Delta |            % |        Time | Samples | Location                                                      |
| ------: | ------: | -----------: | ----------: | ------: | ------------------------------------------------------------- |
| removed | -6.33ms | 80.0% → 0.0% | 6.3ms → 0ms |   4 → 0 | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:598` |
| removed | -1.58ms | 20.0% → 0.0% | 1.6ms → 0ms |   1 → 0 | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:595` |

##### `parseSubscript` (`../node_modules/webpack/lib/javascript/syntax-parser.js:10858:16`)

|  Change |   Delta |            % |        Time | Samples | Location                                                        |
| ------: | ------: | -----------: | ----------: | ------: | --------------------------------------------------------------- |
| removed | -1.58ms | 16.7% → 0.0% | 1.6ms → 0ms |   1 → 0 | `../node_modules/webpack/lib/javascript/syntax-parser.js:13106` |
| removed | -1.58ms | 16.7% → 0.0% | 1.6ms → 0ms |   1 → 0 | `../node_modules/webpack/lib/javascript/syntax-parser.js:13115` |
| removed | -1.58ms | 16.7% → 0.0% | 1.6ms → 0ms |   1 → 0 | `../node_modules/webpack/lib/javascript/syntax-parser.js:13141` |
| removed | -1.58ms | 16.7% → 0.0% | 1.6ms → 0ms |   1 → 0 | `../node_modules/webpack/lib/javascript/syntax-parser.js:13157` |
| removed | -1.58ms | 16.7% → 0.0% | 1.6ms → 0ms |   1 → 0 | `../node_modules/webpack/lib/javascript/syntax-parser.js:13166` |

##### `next` (`../node_modules/webpack/lib/javascript/syntax-parser.js:9182:6`)

|  Change |    Delta |             % |         Time | Samples | Location                                                        |
| ------: | -------: | ------------: | -----------: | ------: | --------------------------------------------------------------- |
| removed | -11.08ms | 100.0% → 0.0% | 11.1ms → 0ms |   7 → 0 | `../node_modules/webpack/lib/javascript/syntax-parser.js:11497` |
|     new |  +2.46ms |  0.0% → 75.0% |  0ms → 2.5ms |   0 → 3 | `../node_modules/webpack/lib/javascript/syntax-parser.js:9199`  |
|     new |  +0.82ms |  0.0% → 25.0% |  0ms → 0.8ms |   0 → 1 | `../node_modules/webpack/lib/javascript/syntax-parser.js:9182`  |

##### `serialize` (`../node_modules/terser-webpack-plugin/dist/serialize-javascript.js:82:36`)

| Change |   Delta |             % |           Time | Samples | Location                                                                 |
| -----: | ------: | ------------: | -------------: | ------: | ------------------------------------------------------------------------ |
| -70.4% | -7.80ms | 77.8% → 50.0% | 11.1ms → 3.3ms |   7 → 4 | `../node_modules/terser-webpack-plugin/dist/serialize-javascript.js:208` |
|    new | +1.64ms |  0.0% → 25.0% |    0ms → 1.6ms |   0 → 2 | `../node_modules/terser-webpack-plugin/dist/serialize-javascript.js:221` |
| -48.2% | -1.53ms | 22.2% → 25.0% |  3.2ms → 1.6ms |       2 | `../node_modules/terser-webpack-plugin/dist/serialize-javascript.js:230` |

##### `(anonymous)` (`../node_modules/chrome-trace-event/dist/trace-event.js:127:16`)

|  Change |    Delta |             % |            Time | Samples | Location                                                     |
| ------: | -------: | ------------: | --------------: | ------: | ------------------------------------------------------------ |
|  -52.2% | -10.74ms | 46.4% → 26.7% |  20.6ms → 9.8ms | 13 → 12 | `../node_modules/chrome-trace-event/dist/trace-event.js:141` |
| +184.7% |  +5.85ms |  7.1% → 24.4% |   3.2ms → 9.0ms |  2 → 11 | `../node_modules/chrome-trace-event/dist/trace-event.js:136` |
|   -9.4% |  -1.79ms | 42.9% → 46.7% | 19.0ms → 17.2ms | 12 → 21 | `../node_modules/chrome-trace-event/dist/trace-event.js:138` |
|  -48.2% |  -0.76ms |   3.6% → 2.2% |   1.6ms → 0.8ms |       1 | `../node_modules/chrome-trace-event/dist/trace-event.js:128` |

##### `curPosition` (`../node_modules/@babel/parser/lib/index.js:5324:14`)

| Change |   Delta |      % |          Time | Samples | Location                                          |
| -----: | ------: | -----: | ------------: | ------: | ------------------------------------------------- |
| -89.6% | -7.09ms | 100.0% | 7.9ms → 0.8ms |   5 → 1 | `../node_modules/@babel/parser/lib/index.js:5325` |

##### `(anonymous)` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:2129:54`)

|  Change |   Delta |            % |        Time | Samples | Location                                                          |
| ------: | ------: | -----------: | ----------: | ------: | ----------------------------------------------------------------- |
| removed | -3.16ms | 50.0% → 0.0% | 3.2ms → 0ms |   2 → 0 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:2133` |
| removed | -1.58ms | 25.0% → 0.0% | 1.6ms → 0ms |   1 → 0 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:2129` |
| removed | -1.58ms | 25.0% → 0.0% | 1.6ms → 0ms |   1 → 0 | `../node_modules/webpack/lib/javascript/JavascriptParser.js:2131` |

##### `get` (`../node_modules/@babel/traverse/lib/path/index.js:72:13`)

|  Change |   Delta |            % |        Time | Samples | Location                                               |
| ------: | ------: | -----------: | ----------: | ------: | ------------------------------------------------------ |
| removed | -3.16ms | 50.0% → 0.0% | 3.2ms → 0ms |   2 → 0 | `../node_modules/@babel/traverse/lib/path/index.js:93` |
| removed | -1.58ms | 25.0% → 0.0% | 1.6ms → 0ms |   1 → 0 | `../node_modules/@babel/traverse/lib/path/index.js:77` |
| removed | -1.58ms | 25.0% → 0.0% | 1.6ms → 0ms |   1 → 0 | `../node_modules/@babel/traverse/lib/path/index.js:90` |

##### `get range` (`../node_modules/webpack/lib/javascript/syntax-parser.js:7686:11`)

|  Change |   Delta |            % |        Time | Samples | Location                                                       |
| ------: | ------: | -----------: | ----------: | ------: | -------------------------------------------------------------- |
| removed | -4.75ms | 75.0% → 0.0% | 4.7ms → 0ms |   3 → 0 | `../node_modules/webpack/lib/javascript/syntax-parser.js:7686` |
| removed | -1.58ms | 25.0% → 0.0% | 1.6ms → 0ms |   1 → 0 | `../node_modules/webpack/lib/javascript/syntax-parser.js:7687` |

##### `write` (`node:buffer:635:12`)

|  Change |   Delta |             % |          Time | Samples | Location           |
| ------: | ------: | ------------: | ------------: | ------: | ------------------ |
|  -68.9% | -5.45ms | 62.5% → 75.0% | 7.9ms → 2.5ms |   5 → 3 | `node:buffer:635`  |
| removed | -4.75ms |  37.5% → 0.0% |   4.7ms → 0ms |   3 → 0 | `node:buffer:1068` |
|     new | +0.82ms |  0.0% → 25.0% |   0ms → 0.8ms |   0 → 1 | `node:buffer:1062` |

##### `ondata` (`node:internal/streams/readable:1007:18`)

|  Change |   Delta |             % |          Time | Samples | Location                              |
| ------: | ------: | ------------: | ------------: | ------: | ------------------------------------- |
|  -65.5% | -6.22ms | 66.7% → 57.1% | 9.5ms → 3.3ms |   6 → 4 | `node:internal/streams/readable:1007` |
| removed | -1.58ms |  11.1% → 0.0% |   1.6ms → 0ms |   1 → 0 | `node:internal/streams/readable:488`  |
|     new | +0.82ms |  0.0% → 14.3% |   0ms → 0.8ms |   0 → 1 | `node:internal/streams/readable:1008` |
|  -48.2% | -0.76ms | 11.1% → 14.3% | 1.6ms → 0.8ms |       1 | `node:internal/streams/readable:1009` |
|  -48.2% | -0.76ms | 11.1% → 14.3% | 1.6ms → 0.8ms |       1 | `node:internal/streams/readable:1012` |

##### `readFileSync` (`node:fs:434:22`)

| Change |   Delta |      % |            Time | Samples | Location      |
| -----: | ------: | -----: | --------------: | ------: | ------------- |
| -43.9% | -8.34ms | 100.0% | 19.0ms → 10.7ms | 12 → 13 | `node:fs:441` |

##### `fromList` (`node:internal/streams/readable:1582:18`)

|  Change |   Delta |             % |            Time | Samples | Location                              |
| ------: | ------: | ------------: | --------------: | ------: | ------------------------------------- |
|   -5.3% | -3.44ms | 91.1% → 97.4% | 64.9ms → 61.4ms | 41 → 75 | `node:internal/streams/readable:1673` |
| removed | -1.58ms |   2.2% → 0.0% |     1.6ms → 0ms |   1 → 0 | `node:internal/streams/readable:1602` |
| removed | -1.58ms |   2.2% → 0.0% |     1.6ms → 0ms |   1 → 0 | `node:internal/streams/readable:1671` |
| removed | -1.58ms |   2.2% → 0.0% |     1.6ms → 0ms |   1 → 0 | `node:internal/streams/readable:1676` |
|     new | +0.82ms |   0.0% → 1.3% |     0ms → 0.8ms |   0 → 1 | `node:internal/streams/readable:1679` |

##### `setOwnProperty` (`node:internal/util:713:24`)

| Change |   Delta |              % |          Time | Samples | Location                 |
| -----: | ------: | -------------: | ------------: | ------: | ------------------------ |
| -91.4% | -8.68ms | 100.0% → 50.0% | 9.5ms → 0.8ms |   6 → 1 | `node:internal/util:714` |
|    new | +0.82ms |   0.0% → 50.0% |   0ms → 0.8ms |   0 → 1 | `node:internal/util:718` |

##### `writeOrBuffer` (`node:internal/streams/writable:548:23`)

|  Change |   Delta |             % |          Time | Samples | Location                             |
| ------: | ------: | ------------: | ------------: | ------: | ------------------------------------ |
| removed | -3.16ms |  33.3% → 0.0% |   3.2ms → 0ms |   2 → 0 | `node:internal/streams/writable:579` |
|  -74.1% | -2.35ms | 33.3% → 50.0% | 3.2ms → 0.8ms |   2 → 1 | `node:internal/streams/writable:559` |
| removed | -1.58ms |  16.7% → 0.0% |   1.6ms → 0ms |   1 → 0 | `node:internal/streams/writable:549` |
|  -48.2% | -0.76ms | 16.7% → 50.0% | 1.6ms → 0.8ms |       1 | `node:internal/streams/writable:265` |

##### `onwrite` (`node:internal/streams/writable:615:17`)

|  Change |   Delta |             % |        Time | Samples | Location                             |
| ------: | ------: | ------------: | ----------: | ------: | ------------------------------------ |
| removed | -4.75ms |  60.0% → 0.0% | 4.7ms → 0ms |   3 → 0 | `node:internal/streams/writable:626` |
| removed | -1.58ms |  20.0% → 0.0% | 1.6ms → 0ms |   1 → 0 | `node:internal/streams/writable:653` |
| removed | -1.58ms |  20.0% → 0.0% | 1.6ms → 0ms |   1 → 0 | `node:internal/streams/writable:688` |
|     new | +0.82ms | 0.0% → 100.0% | 0ms → 0.8ms |   0 → 1 | `node:internal/streams/writable:649` |

##### `toRealPath` (`node:internal/modules/helpers:60:20`)

|  Change |   Delta |              % |          Time | Samples | Location                           |
| ------: | ------: | -------------: | ------------: | ------: | ---------------------------------- |
|  -87.1% | -5.51ms | 80.0% → 100.0% | 6.3ms → 0.8ms |   4 → 1 | `node:internal/modules/helpers:61` |
| removed | -1.58ms |   20.0% → 0.0% |   1.6ms → 0ms |   1 → 0 | `node:internal/modules/helpers:62` |

##### `writev` (`node:fs:940:16`)

|  Change |   Delta |              % |          Time | Samples | Location      |
| ------: | ------: | -------------: | ------------: | ------: | ------------- |
|  -56.9% | -5.40ms | 85.7% → 100.0% | 9.5ms → 4.1ms |   6 → 5 | `node:fs:961` |
| removed | -1.58ms |   14.3% → 0.0% |   1.6ms → 0ms |   1 → 0 | `node:fs:955` |

##### `fromString` (`node:buffer:480:20`)

|  Change |   Delta |             % |        Time | Samples | Location          |
| ------: | ------: | ------------: | ----------: | ------: | ----------------- |
| removed | -6.33ms | 100.0% → 0.0% | 6.3ms → 0ms |   4 → 0 | `node:buffer:490` |

##### `(anonymous)` (`node:internal/fs/streams:423:48`)

|  Change |   Delta |              % |          Time | Samples | Location                       |
| ------: | ------: | -------------: | ------------: | ------: | ------------------------------ |
|  -74.1% | -2.35ms | 50.0% → 100.0% | 3.2ms → 0.8ms |   2 → 1 | `node:internal/fs/streams:430` |
| removed | -1.58ms |   25.0% → 0.0% |   1.6ms → 0ms |   1 → 0 | `node:internal/fs/streams:436` |
| removed | -1.58ms |   25.0% → 0.0% |   1.6ms → 0ms |   1 → 0 | `node:internal/fs/streams:446` |

##### `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`)

|  Change |   Delta |             % |          Time | Samples | Location                                |
| ------: | ------: | ------------: | ------------: | ------: | --------------------------------------- |
| removed | -3.16ms |  40.0% → 0.0% |   3.2ms → 0ms |   2 → 0 | `node:internal/modules/cjs/loader:1663` |
|     new | +1.64ms |  0.0% → 66.7% |   0ms → 1.6ms |   0 → 2 | `node:internal/modules/cjs/loader:1688` |
| removed | -1.58ms |  20.0% → 0.0% |   1.6ms → 0ms |   1 → 0 | `node:internal/modules/cjs/loader:1639` |
| removed | -1.58ms |  20.0% → 0.0% |   1.6ms → 0ms |   1 → 0 | `node:internal/modules/cjs/loader:1662` |
|  -48.2% | -0.76ms | 20.0% → 33.3% | 1.6ms → 0.8ms |       1 | `node:internal/modules/cjs/loader:1675` |

##### `WriteStream._writev` (`node:internal/fs/streams:497:41`)

|  Change |   Delta |             % |          Time | Samples | Location                       |
| ------: | ------: | ------------: | ------------: | ------: | ------------------------------ |
|  -74.1% | -2.35ms | 33.3% → 20.0% | 3.2ms → 0.8ms |   2 → 1 | `node:internal/fs/streams:506` |
| removed | -1.58ms |  16.7% → 0.0% |   1.6ms → 0ms |   1 → 0 | `node:internal/fs/streams:961` |
|  -48.2% | -1.53ms | 33.3% → 40.0% | 3.2ms → 1.6ms |       2 | `node:internal/fs/streams:503` |
|     new | +0.82ms |  0.0% → 20.0% |   0ms → 0.8ms |   0 → 1 | `node:internal/fs/streams:502` |
|  -48.2% | -0.76ms | 16.7% → 20.0% | 1.6ms → 0.8ms |       1 | `node:internal/fs/streams:535` |

##### `readableAddChunkPushByteMode` (`node:internal/streams/readable:463:38`)

|  Change |   Delta |             % |          Time | Samples | Location                             |
| ------: | ------: | ------------: | ------------: | ------: | ------------------------------------ |
| removed | -9.49ms |  54.5% → 0.0% |   9.5ms → 0ms |   6 → 0 | `node:internal/streams/readable:512` |
|  +55.3% | +2.63ms | 27.3% → 56.3% | 4.7ms → 7.4ms |   3 → 9 | `node:internal/streams/readable:463` |
|  -74.1% | -2.35ms |  18.2% → 6.3% | 3.2ms → 0.8ms |   2 → 1 | `node:internal/streams/readable:472` |
|     new | +0.82ms |   0.0% → 6.3% |   0ms → 0.8ms |   0 → 1 | `node:internal/streams/readable:465` |
|     new | +0.82ms |   0.0% → 6.3% |   0ms → 0.8ms |   0 → 1 | `node:internal/streams/readable:466` |

##### `get` (`node:internal/bootstrap/node:436:8`)

|  Change |   Delta |              % |            Time | Samples | Location                           |
| ------: | ------: | -------------: | --------------: | ------: | ---------------------------------- |
|  -12.4% | -2.55ms | 92.9% → 100.0% | 20.6ms → 18.0ms | 13 → 22 | `node:internal/bootstrap/node:436` |
| removed | -1.58ms |    7.1% → 0.0% |     1.6ms → 0ms |   1 → 0 | `node:internal/bootstrap/node:437` |

##### `lstat` (`<unknown>`)

| Change |   Delta |      % |           Time | Samples | Location |
| -----: | ------: | -----: | -------------: | ------: | -------- |
| -52.5% | -9.98ms | 100.0% | 19.0ms → 9.0ms | 12 → 11 | 2786     |

##### `readFileUtf8` (`<unknown>`)

| Change |   Delta |      % |            Time | Samples | Location |
| -----: | ------: | -----: | --------------: | ------: | -------- |
| -14.8% | -7.27ms | 100.0% | 49.1ms → 41.8ms | 31 → 51 | 441      |

##### `writeBuffer` (`<unknown>`)

| Change |   Delta |      % |           Time | Samples | Location |
| -----: | ------: | -----: | -------------: | ------: | -------- |
| -54.7% | -6.92ms | 100.0% | 12.7ms → 5.7ms |   8 → 7 | 845      |

##### `writeBuffers` (`<unknown>`)

| Change |   Delta |      % |            Time | Samples | Location |
| -----: | ------: | -----: | --------------: | ------: | -------- |
| -18.3% | -5.49ms | 100.0% | 30.1ms → 24.6ms | 19 → 30 | 961      |

##### `close` (`<unknown>`)

|  Change |   Delta |             % |        Time | Samples | Location |
| ------: | ------: | ------------: | ----------: | ------: | -------- |
| removed | -4.75ms | 100.0% → 0.0% | 4.7ms → 0ms |   3 → 0 | 125      |

##### `read` (`<unknown>`)

| Change |   Delta |      % |          Time | Samples | Location |
| -----: | ------: | -----: | ------------: | ------: | -------- |
| -58.6% | -4.64ms | 100.0% | 7.9ms → 3.3ms |   5 → 4 | 109      |

##### `open` (`<unknown>`)

| Change |   Delta |             % |           Time | Samples | Location |
| -----: | ------: | ------------: | -------------: | ------: | -------- |
| -26.0% | -2.88ms | 87.5% → 83.3% | 11.1ms → 8.2ms |  7 → 10 | 387      |
|  +3.5% | +0.06ms | 12.5% → 16.7% |          1.6ms |   1 → 2 | 550      |

##### `existsSync` (`<unknown>`)

| Change |   Delta |      % |          Time | Samples | Location |
| -----: | ------: | -----: | ------------: | ------: | -------- |
| -48.2% | -2.29ms | 100.0% | 4.7ms → 2.5ms |       3 | 291      |

##### `Instance` (`<unknown>`)

|  Change |   Delta |             % |        Time | Samples | Location |
| ------: | ------: | ------------: | ----------: | ------: | -------- |
| removed | -1.58ms | 100.0% → 0.0% | 1.6ms → 0ms |   1 → 0 | 227      |

##### `compileFunction` (`<unknown>`)

|  Change |   Delta |             % |        Time | Samples | Location |
| ------: | ------: | ------------: | ----------: | ------: | -------- |
| removed | -1.58ms | 100.0% → 0.0% | 1.6ms → 0ms |   1 → 0 | 396      |

##### `set SubtleCrypto` (`<unknown>`)

|  Change |   Delta |             % |        Time | Samples | Location |
| ------: | ------: | ------------: | ----------: | ------: | -------- |
| removed | -1.58ms | 100.0% → 0.0% | 1.6ms → 0ms |   1 → 0 | 347      |

##### `validate24` (`<unknown>`)

|  Change |   Delta |             % |        Time | Samples | Location |
| ------: | ------: | ------------: | ----------: | ------: | -------- |
| removed | -1.58ms | 100.0% → 0.0% | 1.6ms → 0ms |   1 → 0 | 3        |

##### `_next2` (`<unknown>`)

|  Change |   Delta |             % |        Time | Samples | Location |
| ------: | ------: | ------------: | ----------: | ------: | -------- |
| removed | -1.58ms | 100.0% → 0.0% | 1.6ms → 0ms |   1 → 0 | 8        |
|     new | +0.82ms | 0.0% → 100.0% | 0ms → 0.8ms |   0 → 1 | 106      |

##### `FSReqCallback` (`<unknown>`)

|  Change |   Delta |             % |          Time | Samples | Location |
| ------: | ------: | ------------: | ------------: | ------: | -------- |
|  -74.1% | -2.35ms | 50.0% → 14.3% | 3.2ms → 0.8ms |   2 → 1 | 955      |
| +107.1% | +1.69ms | 25.0% → 57.1% | 1.6ms → 3.3ms |   1 → 4 | 843      |
|     new | +1.64ms |  0.0% → 28.6% |   0ms → 1.6ms |   0 → 2 | 384      |
| removed | -1.58ms |  25.0% → 0.0% |   1.6ms → 0ms |   1 → 0 | 304      |

#### Callers

Callers with the largest change in contribution to each function's self time. Inlining can make caller attribution imprecise.

##### `(anonymous)` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47`)

| Change |    Delta |            % |         Time | Samples | Caller        | Location                                                            |
| -----: | -------: | -----------: | -----------: | ------: | ------------- | ------------------------------------------------------------------- |
|    new | +58.99ms | 0.0% → 52.6% | 0ms → 59.0ms |  0 → 72 | `(anonymous)` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1621:3` |
|    new | +29.49ms | 0.0% → 26.3% | 0ms → 29.5ms |  0 → 36 | `(anonymous)` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1527:4` |
|    new | +19.66ms | 0.0% → 17.5% | 0ms → 19.7ms |  0 → 24 | `(anonymous)` | `<unknown>`                                                         |
|    new |  +4.10ms |  0.0% → 3.6% |  0ms → 4.1ms |   0 → 5 | `_next19`     | `<unknown>`                                                         |

##### `utf8Write` (`node:internal/buffer:1061:39`)

| Change |    Delta |              % |            Time |  Samples | Caller  | Location              |
| -----: | -------: | -------------: | --------------: | -------: | ------- | --------------------- |
| +72.0% | +35.33ms | 100.0% → 99.0% | 49.1ms → 84.4ms | 31 → 103 | `write` | `node:buffer:635:12`  |
|    new |  +0.82ms |    0.0% → 1.0% |     0ms → 0.8ms |    0 → 1 | `write` | `node:buffer:1110:40` |

##### `_walkExpressionNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:5313:21`)

| Change |   Delta |            % |        Time | Samples | Caller                       | Location                                                             |
| -----: | ------: | -----------: | ----------: | ------: | ---------------------------- | -------------------------------------------------------------------- |
|    new | +3.28ms | 0.0% → 20.0% | 0ms → 3.3ms |   0 → 4 | `_walkLogicalExpressionNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5472:28` |
|    new | +3.28ms | 0.0% → 20.0% | 0ms → 3.3ms |   0 → 4 | `_walkStatementOfTypeNode`   | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4980:26` |
|    new | +2.46ms | 0.0% → 15.0% | 0ms → 2.5ms |   0 → 3 | `_walkIfStatementNode`       | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5249:22` |
|    new | +1.64ms | 0.0% → 10.0% | 0ms → 1.6ms |   0 → 2 | `_walkBinaryExpressionNode`  | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5459:27` |
|    new | +1.64ms | 0.0% → 10.0% | 0ms → 1.6ms |   0 → 2 | `_walkExpressionsNode`       | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5297:22` |

##### `getNearestParentPackageJSON` (`<unknown>`)

| Change |    Delta |      % |            Time | Samples | Caller                        | Location                                           |
| -----: | -------: | -----: | --------------: | ------: | ----------------------------- | -------------------------------------------------- |
| +38.1% | +14.45ms | 100.0% | 38.0ms → 52.4ms | 24 → 64 | `getNearestParentPackageJSON` | `node:internal/modules/package_json_reader:133:37` |

##### `asBool` (`../node_modules/webpack/lib/javascript/BasicEvaluatedExpression.js:600:8`)

| Change |   Delta |            % |        Time | Samples | Caller                           | Location                                                                      |
| -----: | ------: | -----------: | ----------: | ------: | -------------------------------- | ----------------------------------------------------------------------------- |
|    new | +8.19ms | 0.0% → 76.9% | 0ms → 8.2ms |  0 → 10 | `handleStrictEqualityComparison` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:812:40 → 1037:40` |
|    new | +1.64ms | 0.0% → 15.4% | 0ms → 1.6ms |   0 → 2 | `(anonymous)`                    | `../node_modules/webpack/lib/javascript/JavascriptParser.js:2587:5`           |
|    new | +0.82ms |  0.0% → 7.7% | 0ms → 0.8ms |   0 → 1 | `(anonymous)`                    | `../node_modules/webpack/lib/javascript/JavascriptParser.js:2648:5`           |

##### `analyzeScope` (`../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:1161:22`)

|  Change |   Delta |      % |           Time | Samples | Caller           | Location                                                                       |
| ------: | ------: | -----: | -------------: | ------: | ---------------- | ------------------------------------------------------------------------------ |
| +624.8% | +9.89ms | 100.0% | 1.6ms → 11.5ms |  1 → 14 | `_analyseModule` | `../node_modules/webpack/lib/optimize/ConcatenatedModule.js:3091:16 → 3286:16` |

##### `begin` (`../node_modules/chrome-trace-event/dist/trace-event.js:114:10`)

|  Change |    Delta |             % |         Time | Samples | Caller        | Location                                                      |
| ------: | -------: | ------------: | -----------: | ------: | ------------- | ------------------------------------------------------------- |
|     new | +15.57ms |  0.0% → 90.5% | 0ms → 15.6ms |  0 → 19 | `(anonymous)` | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47` |
| removed |  -7.91ms | 100.0% → 0.0% |  7.9ms → 0ms |   5 → 0 | `(anonymous)` | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:647:47` |
|     new |  +1.64ms |   0.0% → 9.5% |  0ms → 1.6ms |   0 → 2 | `(anonymous)` | `<unknown>`                                                   |

##### `(anonymous)` (`../node_modules/webpack/lib/devtool/SourceMapDevToolPlugin.js:753:9`)

| Change |   Delta |             % |        Time | Samples | Caller | Location                                          |
| -----: | ------: | ------------: | ----------: | ------: | ------ | ------------------------------------------------- |
|    new | +9.01ms | 0.0% → 100.0% | 0ms → 9.0ms |  0 → 11 | `each` | `../node_modules/webpack/lib/util/async.js:45:14` |

##### `fn` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:1681:10`)

| Change |   Delta |            % |        Time | Samples | Caller                            | Location                                                             |
| -----: | ------: | -----------: | ----------: | ------: | --------------------------------- | -------------------------------------------------------------------- |
|    new | +7.37ms | 0.0% → 90.0% | 0ms → 7.4ms |   0 → 9 | `(anonymous)`                     | `<unknown>`                                                          |
|    new | +0.82ms | 0.0% → 10.0% | 0ms → 0.8ms |   0 → 1 | `_preWalkVariableDeclarationNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:6908:33` |

##### `parseExprAtom` (`../node_modules/webpack/lib/javascript/syntax-parser.js:13827:15`)

|  Change |   Delta |      % |           Time | Samples | Caller                | Location                                                                      |
| ------: | ------: | -----: | -------------: | ------: | --------------------- | ----------------------------------------------------------------------------- |
| +158.9% | +7.54ms | 100.0% | 4.7ms → 12.3ms |  3 → 15 | `parseExprSubscripts` | `../node_modules/webpack/lib/javascript/syntax-parser.js:14884:21 → 12749:21` |

##### `parseSubscripts` (`../node_modules/webpack/lib/javascript/syntax-parser.js:10745:17`)

|  Change |   Delta |              % |          Time | Samples | Caller                | Location                                                                      |
| ------: | ------: | -------------: | ------------: | ------: | --------------------- | ----------------------------------------------------------------------------- |
| +417.7% | +6.61ms | 100.0% → 90.9% | 1.6ms → 8.2ms |  1 → 10 | `parseExprSubscripts` | `../node_modules/webpack/lib/javascript/syntax-parser.js:14884:21 → 12749:21` |
|     new | +0.82ms |    0.0% → 9.1% |   0ms → 0.8ms |   0 → 1 | `parseNew`            | `../node_modules/webpack/lib/javascript/syntax-parser.js:13160:10`            |

##### `sortEvents` (`../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:788:20`)

| Change |   Delta |             % |        Time | Samples | Caller           | Location                                                         |
| -----: | ------: | ------------: | ----------: | ------: | ---------------- | ---------------------------------------------------------------- |
|    new | +7.37ms | 0.0% → 100.0% | 0ms → 7.4ms |   0 → 9 | `foldNameEvents` | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:922:24` |

##### `_walkStatementOfTypeNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:4980:26`)

| Change |   Delta |             % |        Time | Samples | Caller               | Location                                                             |
| -----: | ------: | ------------: | ----------: | ------: | -------------------- | -------------------------------------------------------------------- |
|    new | +6.55ms | 0.0% → 100.0% | 0ms → 6.6ms |   0 → 8 | `_walkStatementNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4959:20` |

##### `(anonymous)` (`node:internal/per_context/primordials:383:32`)

| Change |   Delta |            % |        Time | Samples | Caller                      | Location                                  |
| -----: | ------: | -----------: | ----------: | ------: | --------------------------- | ----------------------------------------- |
|    new | +3.28ms | 0.0% → 57.1% | 0ms → 3.3ms |   0 → 4 | `processPromiseRejections`  | `node:internal/process/promises:439:34`   |
|    new | +2.46ms | 0.0% → 42.9% | 0ms → 2.5ms |   0 → 3 | `processTicksAndRejections` | `node:internal/process/task_queues:72:35` |

##### `foldNameEvents` (`../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:922:24`)

| Change |   Delta |             % |        Time | Samples | Caller         | Location                                                          |
| -----: | ------: | ------------: | ----------: | ------: | -------------- | ----------------------------------------------------------------- |
|    new | +5.73ms | 0.0% → 100.0% | 0ms → 5.7ms |   0 → 7 | `analyzeScope` | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:1161:22` |

##### `Writable.write` (`node:internal/streams/writable:504:36`)

|  Change |   Delta |             % |        Time | Samples | Caller   | Location                                 |
| ------: | ------: | ------------: | ----------: | ------: | -------- | ---------------------------------------- |
|     new | +6.55ms | 0.0% → 100.0% | 0ms → 6.6ms |   0 → 8 | `ondata` | `node:internal/streams/readable:1007:18` |
| removed | -1.58ms | 100.0% → 0.0% | 1.6ms → 0ms |   1 → 0 | `emit`   | `node:events:465:44`                     |

##### `(anonymous)` (`../node_modules/webpack/lib/optimize/InnerGraphPlugin.js:588:54`)

| Change |   Delta |             % |        Time | Samples | Caller        | Location                                                      |
| -----: | ------: | ------------: | ----------: | ------: | ------------- | ------------------------------------------------------------- |
|    new | +4.92ms | 0.0% → 100.0% | 0ms → 4.9ms |   0 → 6 | `(anonymous)` | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47` |

##### `type` (`../node_modules/webpack/lib/javascript/syntax-parser.js:18035:6`)

| Change |   Delta |            % |        Time | Samples | Caller                          | Location                                                                                |
| -----: | ------: | -----------: | ----------: | ------: | ------------------------------- | --------------------------------------------------------------------------------------- |
|    new | +0.82ms | 0.0% → 16.7% | 0ms → 0.8ms |   0 → 1 | `(anonymous)`                   | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47`                           |
|    new | +0.82ms | 0.0% → 16.7% | 0ms → 0.8ms |   0 → 1 | `(anonymous)`                   | `../node_modules/webpack/lib/dependencies/esm/ESMImportDependencyParserPlugin.js:849:4` |
|    new | +0.82ms | 0.0% → 16.7% | 0ms → 0.8ms |   0 → 1 | `_toAssignableTree`             | `../node_modules/webpack/lib/javascript/syntax-parser.js:5136:19`                       |
|    new | +0.82ms | 0.0% → 16.7% | 0ms → 0.8ms |   0 → 1 | `_walkAssignmentExpressionNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5697:31`                    |
|    new | +0.82ms | 0.0% → 16.7% | 0ms → 0.8ms |   0 → 1 | `_walkExpressionNode`           | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5313:21`                    |

##### `(anonymous)` (`../node_modules/@babel/types/lib/definitions/core.js:1:1`)

| Change |   Delta |             % |        Time | Samples | Caller        | Location                                   |
| -----: | ------: | ------------: | ----------: | ------: | ------------- | ------------------------------------------ |
|    new | +4.10ms | 0.0% → 100.0% | 0ms → 4.1ms |   0 → 5 | `(anonymous)` | `node:internal/modules/cjs/loader:1638:37` |

##### `(anonymous)` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:1527:4`)

| Change |   Delta |            % |        Time | Samples | Caller          | Location                                                             |
| -----: | ------: | -----------: | ----------: | ------: | --------------- | -------------------------------------------------------------------- |
|    new | +2.46ms | 0.0% → 60.0% | 0ms → 2.5ms |   0 → 3 | `(anonymous)`   | `<unknown>`                                                          |
|    new | +1.64ms | 0.0% → 40.0% | 0ms → 1.6ms |   0 → 2 | `_evaluateNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:8552:15` |

##### `(anonymous)` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:2648:5`)

| Change |   Delta |             % |        Time | Samples | Caller        | Location                                                      |
| -----: | ------: | ------------: | ----------: | ------: | ------------- | ------------------------------------------------------------- |
|    new | +4.10ms | 0.0% → 100.0% | 0ms → 4.1ms |   0 → 5 | `(anonymous)` | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47` |

##### `SyncHookType` (`../node_modules/tapable/lib/defineHookType.js:147:23`)

| Change |   Delta |            % |        Time | Samples | Caller                                                     | Location                                                            |
| -----: | ------: | -----------: | ----------: | ------: | ---------------------------------------------------------- | ------------------------------------------------------------------- |
|    new | +1.64ms | 0.0% → 40.0% | 0ms → 1.6ms |   0 → 2 | `Compilation.hooks.Object.freeze.runtimeRequirementInTree` | `../node_modules/webpack/lib/Compilation.js:1121:5`                 |
|    new | +1.64ms | 0.0% → 40.0% | 0ms → 1.6ms |   0 → 2 | `JavascriptParser.hooks.Object.freeze.expression`          | `../node_modules/webpack/lib/javascript/JavascriptParser.js:2213:5` |
|    new | +0.82ms | 0.0% → 20.0% | 0ms → 0.8ms |   0 → 1 | `ResolverFactory.hooks.Object.freeze.resolveOptions`       | `../node_modules/webpack/lib/resolve/ResolverFactory.js:103:5`      |

##### `_parseAndWalk` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:8729:15`)

| Change |   Delta |             % |        Time | Samples | Caller  | Location                                                            |
| -----: | ------: | ------------: | ----------: | ------: | ------- | ------------------------------------------------------------------- |
|    new | +4.10ms | 0.0% → 100.0% | 0ms → 4.1ms |   0 → 5 | `parse` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:8692:7` |

##### `_resolveMemberExpressionNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:6078:30`)

| Change |   Delta |            % |        Time | Samples | Caller                          | Location                                                              |
| -----: | ------: | -----------: | ----------: | ------: | ------------------------------- | --------------------------------------------------------------------- |
|    new | +1.64ms | 0.0% → 40.0% | 0ms → 1.6ms |   0 → 2 | `_walkMemberExpressionNode`     | `../node_modules/webpack/lib/javascript/JavascriptParser.js:6151:27`  |
|    new | +1.64ms | 0.0% → 40.0% | 0ms → 1.6ms |   0 → 2 | `getMemberExpressionInfo`       | `../node_modules/webpack/lib/javascript/JavascriptParser.js:10021:25` |
|    new | +0.82ms | 0.0% → 20.0% | 0ms → 0.8ms |   0 → 1 | `_walkAssignmentExpressionNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5697:31`  |

##### `(anonymous)` (`node:internal/modules/cjs/loader:884:38`)

| Change |   Delta |             % |        Time | Samples | Caller        | Location                                   |
| -----: | ------: | ------------: | ----------: | ------: | ------------- | ------------------------------------------ |
|    new | +4.10ms | 0.0% → 100.0% | 0ms → 4.1ms |   0 → 5 | `(anonymous)` | `node:internal/modules/cjs/loader:1282:35` |

##### `createContext` (`node:vm:225:23`)

|  Change |   Delta |      % |          Time | Samples | Caller                      | Location                                                         |
| ------: | ------: | -----: | ------------: | ------: | --------------------------- | ---------------------------------------------------------------- |
| +107.1% | +3.39ms | 100.0% | 3.2ms → 6.6ms |   2 → 8 | `createMagicCommentContext` | `../node_modules/webpack/lib/util/magicComment.js:38:35 → 46:35` |

##### `resolve` (`node:path:1210:10`)

| Change |   Delta |            % |        Time | Samples | Caller           | Location                                  |
| -----: | ------: | -----------: | ----------: | ------: | ---------------- | ----------------------------------------- |
|    new | +1.64ms | 0.0% → 50.0% | 0ms → 1.6ms |   0 → 2 | `(anonymous)`    | `node:internal/modules/cjs/loader:665:28` |
|    new | +0.82ms | 0.0% → 25.0% | 0ms → 0.8ms |   0 → 1 | `(anonymous)`    | `node:internal/modules/cjs/loader:838:37` |
|    new | +0.82ms | 0.0% → 25.0% | 0ms → 0.8ms |   0 → 1 | `resolveExports` | `node:internal/modules/cjs/loader:636:24` |

##### `Script` (`node:vm:85:14`)

| Change |   Delta |             % |        Time | Samples | Caller         | Location         |
| -----: | ------: | ------------: | ----------: | ------: | -------------- | ---------------- |
|    new | +2.46ms | 0.0% → 100.0% | 0ms → 2.5ms |   0 → 3 | `createScript` | `node:vm:268:22` |

##### `isEmpty` (`node:internal/fixed_queue:68:10`)

| Change |   Delta |             % |        Time | Samples | Caller     | Location                                   |
| -----: | ------: | ------------: | ----------: | ------: | ---------- | ------------------------------------------ |
|    new | +2.46ms | 0.0% → 100.0% | 0ms → 2.5ms |   0 → 3 | `nextTick` | `node:internal/process/task_queues:113:18` |

##### `push` (`node:internal/fixed_queue:76:7`)

| Change |   Delta |            % |        Time | Samples | Caller     | Location                                   |
| -----: | ------: | -----------: | ----------: | ------: | ---------- | ------------------------------------------ |
|    new | +1.64ms | 0.0% → 66.7% | 0ms → 1.6ms |   0 → 2 | `push`     | `node:internal/fixed_queue:100:7`          |
|    new | +0.82ms | 0.0% → 33.3% | 0ms → 0.8ms |   0 → 1 | `nextTick` | `node:internal/process/task_queues:113:18` |

##### `resolveExports` (`node:internal/modules/cjs/loader:636:24`)

| Change |   Delta |             % |        Time | Samples | Caller        | Location                                  |
| -----: | ------: | ------------: | ----------: | ------: | ------------- | ----------------------------------------- |
|    new | +2.46ms | 0.0% → 100.0% | 0ms → 2.5ms |   0 → 3 | `(anonymous)` | `node:internal/modules/cjs/loader:665:28` |

##### `updateChildren` (`node:internal/modules/cjs/loader:284:24`)

| Change |   Delta |            % |        Time | Samples | Caller        | Location                                   |
| -----: | ------: | -----------: | ----------: | ------: | ------------- | ------------------------------------------ |
|    new | +1.64ms | 0.0% → 66.7% | 0ms → 1.6ms |   0 → 2 | `(anonymous)` | `node:internal/modules/cjs/loader:1152:24` |
|    new | +0.82ms | 0.0% → 33.3% | 0ms → 0.8ms |   0 → 1 | `Module`      | `node:internal/modules/cjs/loader:317:16`  |

##### `writeAll` (`node:internal/fs/streams:422:18`)

| Change |   Delta |             % |        Time | Samples | Caller               | Location                          |
| -----: | ------: | ------------: | ----------: | ------: | -------------------- | --------------------------------- |
|    new | +2.46ms | 0.0% → 100.0% | 0ms → 2.5ms |   0 → 3 | `WriteStream._write` | `node:internal/fs/streams:480:40` |

##### `(anonymous)` (`node:internal/modules/cjs/loader:1152:24`)

| Change |   Delta |      % |            Time | Samples | Caller      | Location                          |
| -----: | ------: | -----: | --------------: | ------: | ----------- | --------------------------------- |
| +18.3% | +2.03ms | 100.0% | 11.1ms → 13.1ms |  7 → 16 | `traceSync` | `node:diagnostics_channel:320:12` |

##### `_write` (`node:internal/streams/writable:453:16`)

| Change |   Delta |              % |           Time | Samples | Caller           | Location                                 |
| -----: | ------: | -------------: | -------------: | ------: | ---------------- | ---------------------------------------- |
| +12.2% | +1.16ms | 100.0% → 92.9% | 9.5ms → 10.7ms |  6 → 13 | `Writable.write` | `node:internal/streams/writable:504:36`  |
|    new | +0.82ms |    0.0% → 7.1% |    0ms → 0.8ms |   0 → 1 | `ondata`         | `node:internal/streams/readable:1007:18` |

##### `realpathSync` (`node:fs:2710:22`)

|  Change |   Delta |             % |          Time | Samples | Caller        | Location                                  |
| ------: | ------: | ------------: | ------------: | ------: | ------------- | ----------------------------------------- |
|  +55.3% | +2.63ms | 75.0% → 90.0% | 4.7ms → 7.4ms |   3 → 9 | `toRealPath`  | `node:internal/modules/helpers:60:20`     |
| removed | -1.58ms |  25.0% → 0.0% |   1.6ms → 0ms |   1 → 0 | `(anonymous)` | `node:internal/modules/cjs/loader:665:28` |
|     new | +0.82ms |  0.0% → 10.0% |   0ms → 0.8ms |   0 → 1 | `tryFile`     | `node:internal/modules/cjs/loader:527:17` |

##### `extname` (`node:path:1516:10`)

| Change |   Delta |             % |        Time | Samples | Caller       | Location                                                               |
| -----: | ------: | ------------: | ----------: | ------: | ------------ | ---------------------------------------------------------------------- |
|    new | +1.64ms | 0.0% → 100.0% | 0ms → 1.6ms |   0 → 2 | `readConfig` | `../node_modules/@babel/core/lib/config/files/configuration.js:223:20` |

##### `isEmpty` (`node:internal/fixed_queue:96:10`)

| Change |   Delta |             % |        Time | Samples | Caller     | Location                                   |
| -----: | ------: | ------------: | ----------: | ------: | ---------- | ------------------------------------------ |
|    new | +1.64ms | 0.0% → 100.0% | 0ms → 1.6ms |   0 → 2 | `nextTick` | `node:internal/process/task_queues:113:18` |

##### `isEncoding` (`node:buffer:572:40`)

| Change |   Delta |             % |        Time | Samples | Caller       | Location                        |
| -----: | ------: | ------------: | ----------: | ------: | ------------ | ------------------------------- |
|    new | +1.64ms | 0.0% → 100.0% | 0ms → 1.6ms |   0 → 2 | `getOptions` | `node:internal/fs/utils:320:20` |

##### `noop` (`node:internal/util/debuglog:57:14`)

| Change |   Delta |            % |        Time | Samples | Caller      | Location                                 |
| -----: | ------: | -----------: | ----------: | ------: | ----------- | ---------------------------------------- |
|    new | +0.82ms | 0.0% → 50.0% | 0ms → 0.8ms |   0 → 1 | `ondata`    | `node:internal/streams/readable:1007:18` |
|    new | +0.82ms | 0.0% → 50.0% | 0ms → 0.8ms |   0 → 1 | `traceSync` | `node:diagnostics_channel:320:12`        |

##### `fstat` (`<unknown>`)

|  Change |   Delta |      % |          Time | Samples | Caller              | Location         |
| ------: | ------: | -----: | ------------: | ------: | ------------------- | ---------------- |
| +158.9% | +2.51ms | 100.0% | 1.6ms → 4.1ms |   1 → 5 | `readFileAfterOpen` | `node:fs:294:27` |

##### `_next1` (`<unknown>`)

| Change |   Delta |            % |        Time | Samples | Caller        | Location    |
| -----: | ------: | -----------: | ----------: | ------: | ------------- | ----------- |
|    new | +0.82ms | 0.0% → 50.0% | 0ms → 0.8ms |   0 → 1 | `(anonymous)` | `<unknown>` |
|    new | +0.82ms | 0.0% → 50.0% | 0ms → 0.8ms |   0 → 1 | `_resume`     | `<unknown>` |

##### `_resume` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Caller        | Location    |
| -----: | ------: | ------------: | ----------: | ------: | ------------- | ----------- |
|    new | +1.64ms | 0.0% → 100.0% | 0ms → 1.6ms |   0 → 2 | `(anonymous)` | `<unknown>` |

##### `readPackageJSON` (`<unknown>`)

| Change |   Delta |      % |          Time | Samples | Caller | Location                                           |
| -----: | ------: | -----: | ------------: | ------: | ------ | -------------------------------------------------- |
| +29.4% | +0.93ms | 100.0% | 3.2ms → 4.1ms |   2 → 5 | `read` | `node:internal/modules/package_json_reader:107:14` |

##### `_next0` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Caller    | Location    |
| -----: | ------: | ------------: | ----------: | ------: | --------- | ----------- |
|    new | +0.82ms | 0.0% → 100.0% | 0ms → 0.8ms |   0 → 1 | `_resume` | `<unknown>` |

##### `consoleCall` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Caller           | Location                                      |
| -----: | ------: | ------------: | ----------: | ------: | ---------------- | --------------------------------------------- |
|    new | +0.82ms | 0.0% → 100.0% | 0ms → 0.8ms |   0 → 1 | `oldDataWarning` | `../node_modules/browserslist/node.js:471:42` |

##### `latin1Slice` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Caller  | Location             |
| -----: | ------: | ------------: | ----------: | ------: | ------- | -------------------- |
|    new | +0.82ms | 0.0% → 100.0% | 0ms → 0.8ms |   0 → 1 | `slice` | `node:buffer:663:12` |

##### `runMicrotasks` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Caller                      | Location                                  |
| -----: | ------: | ------------: | ----------: | ------: | --------------------------- | ----------------------------------------- |
|    new | +0.82ms | 0.0% → 100.0% | 0ms → 0.8ms |   0 → 1 | `processTicksAndRejections` | `node:internal/process/task_queues:72:35` |

##### `set File` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Caller   | Location                                |
| -----: | ------: | ------------: | ----------: | ------: | -------- | --------------------------------------- |
|    new | +0.82ms | 0.0% → 100.0% | 0ms → 0.8ms |   0 → 1 | `__name` | `node:internal/deps/undici/undici:4:14` |

##### `(anonymous)` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:647:47`)

|  Change |    Delta |            % |         Time | Samples | Caller               | Location                                                             |
| ------: | -------: | -----------: | -----------: | ------: | -------------------- | -------------------------------------------------------------------- |
| removed | -83.87ms | 89.8% → 0.0% | 83.9ms → 0ms |  53 → 0 | `(anonymous)`        | `<unknown>`                                                          |
| removed |  -3.16ms |  3.4% → 0.0% |  3.2ms → 0ms |   2 → 0 | `_next1`             | `<unknown>`                                                          |
| removed |  -1.58ms |  1.7% → 0.0% |  1.6ms → 0ms |   1 → 0 | `_next20`            | `<unknown>`                                                          |
| removed |  -1.58ms |  1.7% → 0.0% |  1.6ms → 0ms |   1 → 0 | `_next42`            | `<unknown>`                                                          |
| removed |  -1.58ms |  1.7% → 0.0% |  1.6ms → 0ms |   1 → 0 | `evaluateExpression` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:6194:20` |

##### `wrapSafe` (`node:internal/modules/cjs/loader:1578:18`)

| Change |    Delta |      % |              Time |   Samples | Caller        | Location                                   |
| -----: | -------: | -----: | ----------------: | --------: | ------------- | ------------------------------------------ |
| -17.3% | -46.24ms | 100.0% | 267.4ms → 221.2ms | 169 → 270 | `(anonymous)` | `node:internal/modules/cjs/loader:1638:37` |

##### `(anonymous)` (`<unknown>`)

|  Change |    Delta |            % |          Time | Samples | Caller                        | Location                                                             |
| ------: | -------: | -----------: | ------------: | ------: | ----------------------------- | -------------------------------------------------------------------- |
| removed | -11.08ms | 14.0% → 0.0% |  11.1ms → 0ms |   7 → 0 | `_preWalkVariableDeclaration` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4043:29` |
| removed |  -7.91ms | 10.0% → 0.0% |   7.9ms → 0ms |   5 → 0 | `evaluateExpression`          | `../node_modules/webpack/lib/javascript/JavascriptParser.js:6194:20` |
| removed |  -6.33ms |  8.0% → 0.0% |   6.3ms → 0ms |   4 → 0 | `preWalkStatement`            | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3088:18` |
|  -79.3% |  -6.27ms | 10.0% → 4.3% | 7.9ms → 1.6ms |   5 → 2 | `createFromString`            | `node:buffer:474:26`                                                 |
| removed |  -4.75ms |  6.0% → 0.0% |   4.7ms → 0ms |   3 → 0 | `walkVariableDeclaration`     | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4197:25` |

##### `addNames` (`../node_modules/ajv/dist/compile/codegen/index.js:637:18`)

|  Change |    Delta |             % |           Time | Samples | Caller         | Location                                                   |
| ------: | -------: | ------------: | -------------: | ------: | -------------- | ---------------------------------------------------------- |
|  -85.9% | -14.95ms |         50.0% | 17.4ms → 2.5ms |  11 → 3 | `get names`    | `../node_modules/ajv/dist/compile/codegen/index.js:234:14` |
|  -77.8% |  -8.62ms | 31.8% → 50.0% | 11.1ms → 2.5ms |   7 → 3 | `(anonymous)`  | `../node_modules/ajv/dist/compile/codegen/index.js:181:34` |
| removed |  -4.75ms |  13.6% → 0.0% |    4.7ms → 0ms |   3 → 0 | `addExprNames` | `../node_modules/ajv/dist/compile/codegen/index.js:642:22` |
| removed |  -1.58ms |   4.5% → 0.0% |    1.6ms → 0ms |   1 → 0 | `get names`    | `../node_modules/ajv/dist/compile/codegen/index.js:299:14` |

##### `compileFunctionForCJSLoader` (`<unknown>`)

| Change |    Delta |      % |            Time | Samples | Caller     | Location                                   |
| -----: | -------: | -----: | --------------: | ------: | ---------- | ------------------------------------------ |
| -33.6% | -28.16ms | 100.0% | 83.9ms → 55.7ms | 53 → 68 | `wrapSafe` | `node:internal/modules/cjs/loader:1578:18` |

##### `_pushString` (`../node_modules/chrome-trace-event/dist/trace-event.js:92:16`)

| Change |    Delta |      % |              Time |   Samples | Caller        | Location                                                        |
| -----: | -------: | -----: | ----------------: | --------: | ------------- | --------------------------------------------------------------- |
| -11.4% | -18.75ms | 100.0% | 164.6ms → 145.8ms | 104 → 178 | `(anonymous)` | `../node_modules/chrome-trace-event/dist/trace-event.js:127:16` |

##### `_visit` (`../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:745:8`)

|  Change |    Delta |            % |         Time | Samples | Caller      | Location                                                         |
| ------: | -------: | -----------: | -----------: | ------: | ----------- | ---------------------------------------------------------------- |
| removed | -11.08ms | 63.6% → 0.0% | 11.1ms → 0ms |   7 → 0 | `_visit`    | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:745:8`  |
| removed |  -6.33ms | 36.4% → 0.0% |  6.3ms → 0ms |   4 → 0 | `_visitAll` | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:595:11` |

##### `stat` (`<unknown>`)

| Change |    Delta |      % |           Time | Samples | Caller | Location          |
| -----: | -------: | -----: | -------------: | ------: | ------ | ----------------- |
| -67.6% | -17.13ms | 100.0% | 25.3ms → 8.2ms | 16 → 10 | `stat` | `node:fs:1654:14` |

##### `internalModuleStat` (`<unknown>`)

| Change |    Delta |      % |            Time | Samples | Caller | Location                                  |
| -----: | -------: | -----: | --------------: | ------: | ------ | ----------------------------------------- |
| -28.8% | -14.59ms | 100.0% | 50.6ms → 36.0ms | 32 → 44 | `stat` | `node:internal/modules/cjs/loader:249:14` |

##### `fromStringFast` (`node:buffer:447:24`)

| Change |    Delta |      % |           Time | Samples | Caller       | Location             |
| -----: | -------: | -----: | -------------: | ------: | ------------ | -------------------- |
| -63.0% | -13.96ms | 100.0% | 22.2ms → 8.2ms | 14 → 10 | `fromString` | `node:buffer:480:20` |

##### `hrtime` (`<unknown>`)

| Change |    Delta |      % |           Time | Samples | Caller   | Location                                 |
| -----: | -------: | -----: | -------------: | ------: | -------- | ---------------------------------------- |
| -58.6% | -13.91ms | 100.0% | 23.7ms → 9.8ms | 15 → 12 | `hrtime` | `node:internal/process/per_thread:81:16` |

##### `Readable.read` (`node:internal/streams/readable:647:35`)

| Change |    Delta |              % |            Time | Samples | Caller                      | Location                                  |
| -----: | -------: | -------------: | --------------: | ------: | --------------------------- | ----------------------------------------- |
| -54.0% | -15.38ms | 100.0% → 88.9% | 28.5ms → 13.1ms | 18 → 16 | `flow`                      | `node:internal/streams/readable:1280:14`  |
|    new |  +0.82ms |    0.0% → 5.6% |     0ms → 0.8ms |   0 → 1 | `processTicksAndRejections` | `node:internal/process/task_queues:72:35` |
|    new |  +0.82ms |    0.0% → 5.6% |     0ms → 0.8ms |   0 → 1 | `resume_`                   | `node:internal/streams/readable:1254:17`  |

##### `FastBuffer` (`node:internal/buffer:960:14`)

|  Change |    Delta |             % |           Time | Samples | Caller               | Location                       |
| ------: | -------: | ------------: | -------------: | ------: | -------------------- | ------------------------------ |
|  -65.5% | -18.65ms | 90.0% → 54.5% | 28.5ms → 9.8ms | 18 → 12 | `createUnsafeBuffer` | `node:internal/buffer:1094:28` |
| +158.9% |  +5.03ms | 10.0% → 45.5% |  3.2ms → 8.2ms |  2 → 10 | `fromStringFast`     | `node:buffer:447:24`           |

##### `readWord` (`../node_modules/webpack/lib/javascript/syntax-parser.js:12559:10`)

|  Change |    Delta |            % |         Time | Samples | Caller      | Location                                                           |
| ------: | -------: | -----------: | -----------: | ------: | ----------- | ------------------------------------------------------------------ |
| removed | -11.08ms | 87.5% → 0.0% | 11.1ms → 0ms |   7 → 0 | `nextToken` | `../node_modules/webpack/lib/javascript/syntax-parser.js:10968:11` |
| removed |  -1.58ms | 12.5% → 0.0% |  1.6ms → 0ms |   1 → 0 | `next`      | `../node_modules/webpack/lib/javascript/syntax-parser.js:11481:6`  |

##### `_resolve` (`../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:1044:10`)

|  Change |    Delta |             % |         Time | Samples | Caller         | Location                                                          |
| ------: | -------: | ------------: | -----------: | ------: | -------------- | ----------------------------------------------------------------- |
| removed | -11.08ms | 100.0% → 0.0% | 11.1ms → 0ms |   7 → 0 | `analyzeScope` | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:1109:22` |

##### `normalizeString` (`node:path:90:25`)

|  Change |   Delta |              % |          Time | Samples | Caller        | Location                                  |
| ------: | ------: | -------------: | ------------: | ------: | ------------- | ----------------------------------------- |
|  -79.3% | -6.27ms | 62.5% → 100.0% | 7.9ms → 1.6ms |   5 → 2 | `resolve`     | `node:path:1210:10`                       |
| removed | -3.16ms |   25.0% → 0.0% |   3.2ms → 0ms |   2 → 0 | `normalize`   | `node:path:1258:12`                       |
| removed | -1.58ms |   12.5% → 0.0% |   1.6ms → 0ms |   1 → 0 | `(anonymous)` | `node:internal/modules/cjs/loader:665:28` |

##### `readlink` (`<unknown>`)

| Change |    Delta |      % |           Time | Samples | Caller     | Location          |
| -----: | -------: | -----: | -------------: | ------: | ---------- | ----------------- |
| -62.3% | -10.85ms | 100.0% | 17.4ms → 6.6ms |  11 → 8 | `readlink` | `node:fs:1767:18` |

##### `parseStatement` (`../node_modules/webpack/lib/javascript/syntax-parser.js:11121:16`)

| Change |   Delta |             % |           Time | Samples | Caller                | Location                                                                      |
| -----: | ------: | ------------: | -------------: | ------: | --------------------- | ----------------------------------------------------------------------------- |
| -70.4% | -7.80ms | 63.6% → 44.4% | 11.1ms → 3.3ms |   7 → 4 | `parseBlock`          | `../node_modules/webpack/lib/javascript/syntax-parser.js:13753:12 → 11524:12` |
| -48.2% | -2.29ms | 27.3% → 33.3% |  4.7ms → 2.5ms |       3 | `parseTopLevel`       | `../node_modules/webpack/lib/javascript/syntax-parser.js:13261:15 → 11077:15` |
|  +3.5% | +0.06ms |  9.1% → 22.2% |          1.6ms |   1 → 2 | `_parseIfStatementAt` | `../node_modules/webpack/lib/javascript/syntax-parser.js:13809:21 → 11580:21` |

##### `walkExpression` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:7231:16`)

|  Change |   Delta |            % |        Time | Samples | Caller                        | Location                                                             |
| ------: | ------: | -----------: | ----------: | ------: | ----------------------------- | -------------------------------------------------------------------- |
| removed | -1.58ms | 16.7% → 0.0% | 1.6ms → 0ms |   1 → 0 | `walkArrowFunctionExpression` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4631:29` |
| removed | -1.58ms | 16.7% → 0.0% | 1.6ms → 0ms |   1 → 0 | `walkAssignmentExpression`    | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4993:26` |
| removed | -1.58ms | 16.7% → 0.0% | 1.6ms → 0ms |   1 → 0 | `walkConditionalExpression`   | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5081:27` |
| removed | -1.58ms | 16.7% → 0.0% | 1.6ms → 0ms |   1 → 0 | `walkExpressionStatement`     | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3327:25` |
| removed | -1.58ms | 16.7% → 0.0% | 1.6ms → 0ms |   1 → 0 | `walkIfStatement`             | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3356:17` |

##### `(anonymous)` (`../node_modules/@babel/traverse/lib/path/index.js:1:1`)

| Change |   Delta |      % |           Time | Samples | Caller        | Location                                   |
| -----: | ------: | -----: | -------------: | ------: | ------------- | ------------------------------------------ |
| -58.6% | -9.27ms | 100.0% | 15.8ms → 6.6ms |  10 → 8 | `(anonymous)` | `node:internal/modules/cjs/loader:1638:37` |

##### `base64VLQ_encode` (`../node_modules/source-map-js/lib/base64-vlq.js:92:43`)

| Change |   Delta |      % |          Time | Samples | Caller                                 | Location                                                           |
| -----: | ------: | -----: | ------------: | ------: | -------------------------------------- | ------------------------------------------------------------------ |
| -91.4% | -8.68ms | 100.0% | 9.5ms → 0.8ms |   6 → 1 | `SourceMapGenerator_serializeMappings` | `../node_modules/source-map-js/lib/source-map-generator.js:331:48` |

##### `_resolveMemberExpression` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:7343:26`)

|  Change |   Delta |            % |        Time | Samples | Caller                     | Location                                                             |
| ------: | ------: | -----------: | ----------: | ------: | -------------------------- | -------------------------------------------------------------------- |
| removed | -3.16ms | 40.0% → 0.0% | 3.2ms → 0ms |   2 → 0 | `getMemberExpressionInfo`  | `../node_modules/webpack/lib/javascript/JavascriptParser.js:7506:25` |
| removed | -3.16ms | 40.0% → 0.0% | 3.2ms → 0ms |   2 → 0 | `walkAssignmentExpression` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4993:26` |
| removed | -1.58ms | 20.0% → 0.0% | 1.6ms → 0ms |   1 → 0 | `walkExpression`           | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4404:16` |

##### `_visitAll` (`../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:595:11`)

|  Change |   Delta |            % |        Time | Samples | Caller           | Location                                                         |
| ------: | ------: | -----------: | ----------: | ------: | ---------------- | ---------------------------------------------------------------- |
| removed | -4.75ms | 60.0% → 0.0% | 4.7ms → 0ms |   3 → 0 | `_visit`         | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:745:8`  |
| removed | -3.16ms | 40.0% → 0.0% | 3.2ms → 0ms |   2 → 0 | `_visitFunction` | `../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:608:16` |

##### `parseSubscript` (`../node_modules/webpack/lib/javascript/syntax-parser.js:10858:16`)

| Change |   Delta |      % |          Time | Samples | Caller            | Location                                                                      |
| -----: | ------: | -----: | ------------: | ------: | ----------------- | ----------------------------------------------------------------------------- |
| -82.7% | -7.86ms | 100.0% | 9.5ms → 1.6ms |   6 → 2 | `parseSubscripts` | `../node_modules/webpack/lib/javascript/syntax-parser.js:13041:17 → 10745:17` |

##### `next` (`../node_modules/webpack/lib/javascript/syntax-parser.js:9182:6`)

|  Change |   Delta |            % |        Time | Samples | Caller         | Location                                                                      |
| ------: | ------: | -----------: | ----------: | ------: | -------------- | ----------------------------------------------------------------------------- |
| removed | -3.16ms | 28.6% → 0.0% | 3.2ms → 0ms |   2 → 0 | `eat`          | `../node_modules/webpack/lib/javascript/syntax-parser.js:10280:5`             |
| removed | -3.16ms | 28.6% → 0.0% | 3.2ms → 0ms |   2 → 0 | `parseIdent`   | `../node_modules/webpack/lib/javascript/syntax-parser.js:12995:12`            |
|     new | +1.64ms | 0.0% → 50.0% | 0ms → 1.6ms |   0 → 2 | `parseObj`     | `../node_modules/webpack/lib/javascript/syntax-parser.js:16049:10 → 14064:10` |
| removed | -1.58ms | 14.3% → 0.0% | 1.6ms → 0ms |   1 → 0 | `parseExprOp`  | `../node_modules/webpack/lib/javascript/syntax-parser.js:15728:13 → 13732:13` |
| removed | -1.58ms | 14.3% → 0.0% | 1.6ms → 0ms |   1 → 0 | `parseLiteral` | `../node_modules/webpack/lib/javascript/syntax-parser.js:16854:14`            |

##### `serialize` (`../node_modules/terser-webpack-plugin/dist/serialize-javascript.js:82:36`)

| Change |   Delta |      % |           Time | Samples | Caller        | Location                                                     |
| -----: | ------: | -----: | -------------: | ------: | ------------- | ------------------------------------------------------------ |
| -54.0% | -7.69ms | 100.0% | 14.2ms → 6.6ms |   9 → 8 | `(anonymous)` | `../node_modules/terser-webpack-plugin/dist/index.js:462:27` |

##### `(anonymous)` (`../node_modules/chrome-trace-event/dist/trace-event.js:127:16`)

| Change |   Delta |             % |            Time | Samples | Caller  | Location                                                        |
| -----: | ------: | ------------: | --------------: | ------: | ------- | --------------------------------------------------------------- |
| -29.7% | -6.59ms | 50.0% → 42.2% | 22.2ms → 15.6ms | 14 → 19 | `end`   | `../node_modules/chrome-trace-event/dist/trace-event.js:117:8`  |
|  -3.9% | -0.85ms | 50.0% → 57.8% | 22.2ms → 21.3ms | 14 → 26 | `begin` | `../node_modules/chrome-trace-event/dist/trace-event.js:114:10` |

##### `curPosition` (`../node_modules/@babel/parser/lib/index.js:5324:14`)

|  Change |   Delta |             % |        Time | Samples | Caller        | Location                                             |
| ------: | ------: | ------------: | ----------: | ------: | ------------- | ---------------------------------------------------- |
| removed | -7.91ms | 100.0% → 0.0% | 7.9ms → 0ms |   5 → 0 | `finishToken` | `../node_modules/@babel/parser/lib/index.js:5938:14` |
|     new | +0.82ms | 0.0% → 100.0% | 0ms → 0.8ms |   0 → 1 | `nextToken`   | `../node_modules/@babel/parser/lib/index.js:5791:12` |

##### `(anonymous)` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:2129:54`)

|  Change |   Delta |            % |        Time | Samples | Caller               | Location                                                             |
| ------: | ------: | -----------: | ----------: | ------: | -------------------- | -------------------------------------------------------------------- |
| removed | -3.16ms | 50.0% → 0.0% | 3.2ms → 0ms |   2 → 0 | `(anonymous)`        | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:647:47`        |
| removed | -1.58ms | 25.0% → 0.0% | 1.6ms → 0ms |   1 → 0 | `(anonymous)`        | `<unknown>`                                                          |
| removed | -1.58ms | 25.0% → 0.0% | 1.6ms → 0ms |   1 → 0 | `evaluateExpression` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:6194:20` |

##### `get` (`../node_modules/@babel/traverse/lib/path/index.js:72:13`)

|  Change |   Delta |            % |        Time | Samples | Caller    | Location                                                    |
| ------: | ------: | -----------: | ----------: | ------: | --------- | ----------------------------------------------------------- |
| removed | -4.75ms | 75.0% → 0.0% | 4.7ms → 0ms |   3 → 0 | `create`  | `../node_modules/@babel/traverse/lib/context.js:36:9`       |
| removed | -1.58ms | 25.0% → 0.0% | 1.6ms → 0ms |   1 → 0 | `_getKey` | `../node_modules/@babel/traverse/lib/path/family.js:248:17` |

##### `get range` (`../node_modules/webpack/lib/javascript/syntax-parser.js:7686:11`)

|  Change |   Delta |            % |        Time | Samples | Caller          | Location                                                                                 |
| ------: | ------: | -----------: | ----------: | ------: | --------------- | ---------------------------------------------------------------------------------------- |
| removed | -1.58ms | 25.0% → 0.0% | 1.6ms → 0ms |   1 → 0 | `(anonymous)`   | `../node_modules/webpack/lib/dependencies/esm/ESMImportDependencyParserPlugin.js:302:40` |
| removed | -1.58ms | 25.0% → 0.0% | 1.6ms → 0ms |   1 → 0 | `(anonymous)`   | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1631:54`                     |
| removed | -1.58ms | 25.0% → 0.0% | 1.6ms → 0ms |   1 → 0 | `(anonymous)`   | `../node_modules/webpack/lib/optimize/InnerGraphPlugin.js:311:50`                        |
| removed | -1.58ms | 25.0% → 0.0% | 1.6ms → 0ms |   1 → 0 | `isAsiPosition` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:6973:15`                     |

##### `write` (`node:buffer:635:12`)

|  Change |   Delta |             % |          Time | Samples | Caller           | Location                                |
| ------: | ------: | ------------: | ------------: | ------: | ---------------- | --------------------------------------- |
|  -82.7% | -7.86ms | 75.0% → 50.0% | 9.5ms → 1.6ms |   6 → 2 | `fromStringFast` | `node:buffer:447:24`                    |
| removed | -3.16ms |  25.0% → 0.0% |   3.2ms → 0ms |   2 → 0 | `fromString`     | `node:buffer:480:20`                    |
|     new | +1.64ms |  0.0% → 50.0% |   0ms → 1.6ms |   0 → 2 | `Writable.write` | `node:internal/streams/writable:504:36` |

##### `ondata` (`node:internal/streams/readable:1007:18`)

|  Change |   Delta |             % |          Time | Samples | Caller          | Location                                 |
| ------: | ------: | ------------: | ------------: | ------: | --------------- | ---------------------------------------- |
|  -74.1% | -4.69ms | 44.4% → 28.6% | 6.3ms → 1.6ms |   4 → 2 | `flow`          | `node:internal/streams/readable:1280:14` |
|  -48.2% | -3.05ms | 44.4% → 57.1% | 6.3ms → 3.3ms |       4 | `emit`          | `node:events:465:44`                     |
| removed | -1.58ms |  11.1% → 0.0% |   1.6ms → 0ms |   1 → 0 | `Readable.read` | `node:internal/streams/readable:647:35`  |
|     new | +0.82ms |  0.0% → 14.3% |   0ms → 0.8ms |   0 → 1 | `addChunk`      | `node:internal/streams/readable:550:18`  |

##### `readFileSync` (`node:fs:434:22`)

| Change |   Delta |              % |           Time | Samples | Caller            | Location                                                               |
| -----: | ------: | -------------: | -------------: | ------: | ----------------- | ---------------------------------------------------------------------- |
| -48.2% | -9.16ms | 100.0% → 92.3% | 19.0ms → 9.8ms |      12 | `defaultLoadImpl` | `node:internal/modules/cjs/loader:1078:25`                             |
|    new | +0.82ms |    0.0% → 7.7% |    0ms → 0.8ms |   0 → 1 | `read`            | `../node_modules/@babel/core/lib/vendor/import-meta-resolve.js:271:14` |

##### `fromList` (`node:internal/streams/readable:1582:18`)

| Change |   Delta |             % |            Time | Samples | Caller          | Location                                 |
| -----: | ------: | ------------: | --------------: | ------: | --------------- | ---------------------------------------- |
| -10.6% | -7.37ms | 97.8% → 98.7% | 69.6ms → 62.3ms | 44 → 76 | `Readable.read` | `node:internal/streams/readable:647:35`  |
| -48.2% | -0.76ms |   2.2% → 1.3% |   1.6ms → 0.8ms |       1 | `flow`          | `node:internal/streams/readable:1280:14` |

##### `setOwnProperty` (`node:internal/util:713:24`)

|  Change |   Delta |              % |          Time | Samples | Caller                | Location                                  |
| ------: | ------: | -------------: | ------------: | ------: | --------------------- | ----------------------------------------- |
|  -74.1% | -4.69ms | 66.7% → 100.0% | 6.3ms → 1.6ms |   4 → 2 | `makeRequireFunction` | `node:internal/modules/helpers:127:29`    |
| removed | -3.16ms |   33.3% → 0.0% |   3.2ms → 0ms |   2 → 0 | `Module`              | `node:internal/modules/cjs/loader:317:16` |

##### `writeOrBuffer` (`node:internal/streams/writable:548:23`)

|  Change |   Delta |              % |          Time | Samples | Caller   | Location                                |
| ------: | ------: | -------------: | ------------: | ------: | -------- | --------------------------------------- |
|  -79.3% | -6.27ms | 83.3% → 100.0% | 7.9ms → 1.6ms |   5 → 2 | `_write` | `node:internal/streams/writable:453:16` |
| removed | -1.58ms |   16.7% → 0.0% |   1.6ms → 0ms |   1 → 0 | `emit`   | `node:events:465:44`                    |

##### `onwrite` (`node:internal/streams/writable:615:17`)

|  Change |   Delta |              % |          Time | Samples | Caller        | Location                          |
| ------: | ------: | -------------: | ------------: | ------: | ------------- | --------------------------------- |
| removed | -6.33ms |   80.0% → 0.0% |   6.3ms → 0ms |   4 → 0 | `(anonymous)` | `node:internal/fs/streams:510:48` |
|  -48.2% | -0.76ms | 20.0% → 100.0% | 1.6ms → 0.8ms |       1 | `(anonymous)` | `node:internal/fs/streams:482:52` |

##### `toRealPath` (`node:internal/modules/helpers:60:20`)

|  Change |   Delta |              % |          Time | Samples | Caller        | Location                                  |
| ------: | ------: | -------------: | ------------: | ------: | ------------- | ----------------------------------------- |
|  -82.7% | -3.93ms | 60.0% → 100.0% | 4.7ms → 0.8ms |   3 → 1 | `tryFile`     | `node:internal/modules/cjs/loader:527:17` |
| removed | -3.16ms |   40.0% → 0.0% |   3.2ms → 0ms |   2 → 0 | `(anonymous)` | `node:internal/modules/cjs/loader:665:28` |

##### `writev` (`node:fs:940:16`)

| Change |   Delta |      % |           Time | Samples | Caller      | Location                          |
| -----: | ------: | -----: | -------------: | ------: | ----------- | --------------------------------- |
| -63.0% | -6.98ms | 100.0% | 11.1ms → 4.1ms |   7 → 5 | `writevAll` | `node:internal/fs/streams:451:19` |

##### `fromString` (`node:buffer:480:20`)

|  Change |   Delta |             % |        Time | Samples | Caller | Location             |
| ------: | ------: | ------------: | ----------: | ------: | ------ | -------------------- |
| removed | -6.33ms | 100.0% → 0.0% | 6.3ms → 0ms |   4 → 0 | `from` | `node:buffer:298:28` |

##### `(anonymous)` (`node:internal/fs/streams:423:48`)

| Change |   Delta |      % |          Time | Samples | Caller    | Location         |
| -----: | ------: | -----: | ------------: | ------: | --------- | ---------------- |
| -87.1% | -5.51ms | 100.0% | 6.3ms → 0.8ms |   4 → 1 | `wrapper` | `node:fs:812:19` |

##### `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`)

| Change |   Delta |      % |          Time | Samples | Caller        | Location                                   |
| -----: | ------: | -----: | ------------: | ------: | ------------- | ------------------------------------------ |
| -68.9% | -5.45ms | 100.0% | 7.9ms → 2.5ms |   5 → 3 | `(anonymous)` | `node:internal/modules/cjs/loader:1785:37` |

##### `WriteStream._writev` (`node:internal/fs/streams:497:41`)

| Change |   Delta |      % |          Time | Samples | Caller    | Location                                |
| -----: | ------: | -----: | ------------: | ------: | --------- | --------------------------------------- |
| -56.9% | -5.40ms | 100.0% | 9.5ms → 4.1ms |   6 → 5 | `doWrite` | `node:internal/streams/writable:587:17` |

##### `readableAddChunkPushByteMode` (`node:internal/streams/readable:463:38`)

| Change |   Delta |      % |            Time | Samples | Caller          | Location                                |
| -----: | ------: | -----: | --------------: | ------: | --------------- | --------------------------------------- |
| -24.7% | -4.30ms | 100.0% | 17.4ms → 13.1ms | 11 → 16 | `Readable.push` | `node:internal/streams/readable:387:35` |

##### `get` (`node:internal/bootstrap/node:436:8`)

| Change |   Delta |      % |            Time | Samples | Caller     | Location                                                       |
| -----: | ------: | -----: | --------------: | ------: | ---------- | -------------------------------------------------------------- |
| -18.6% | -4.13ms | 100.0% | 22.2ms → 18.0ms | 14 → 22 | `evCommon` | `../node_modules/chrome-trace-event/dist/trace-event.js:11:18` |

##### `lstat` (`<unknown>`)

| Change |   Delta |      % |           Time | Samples | Caller         | Location          |
| -----: | ------: | -----: | -------------: | ------: | -------------- | ----------------- |
| -52.5% | -9.98ms | 100.0% | 19.0ms → 9.0ms | 12 → 11 | `realpathSync` | `node:fs:2710:22` |

##### `readFileUtf8` (`<unknown>`)

| Change |   Delta |      % |            Time | Samples | Caller         | Location         |
| -----: | ------: | -----: | --------------: | ------: | -------------- | ---------------- |
| -14.8% | -7.27ms | 100.0% | 49.1ms → 41.8ms | 31 → 51 | `readFileSync` | `node:fs:434:22` |

##### `writeBuffer` (`<unknown>`)

| Change |   Delta |      % |           Time | Samples | Caller  | Location         |
| -----: | ------: | -----: | -------------: | ------: | ------- | ---------------- |
| -54.7% | -6.92ms | 100.0% | 12.7ms → 5.7ms |   8 → 7 | `write` | `node:fs:811:15` |

##### `writeBuffers` (`<unknown>`)

| Change |   Delta |      % |            Time | Samples | Caller   | Location         |
| -----: | ------: | -----: | --------------: | ------: | -------- | ---------------- |
| -18.3% | -5.49ms | 100.0% | 30.1ms → 24.6ms | 19 → 30 | `writev` | `node:fs:940:16` |

##### `close` (`<unknown>`)

|  Change |   Delta |             % |        Time | Samples | Caller  | Location                              |
| ------: | ------: | ------------: | ----------: | ------: | ------- | ------------------------------------- |
| removed | -4.75ms | 100.0% → 0.0% | 4.7ms → 0ms |   3 → 0 | `close` | `node:internal/fs/read/context:112:8` |

##### `read` (`<unknown>`)

| Change |   Delta |      % |          Time | Samples | Caller | Location                             |
| -----: | ------: | -----: | ------------: | ------: | ------ | ------------------------------------ |
| -58.6% | -4.64ms | 100.0% | 7.9ms → 3.3ms |   5 → 4 | `read` | `node:internal/fs/read/context:85:7` |

##### `open` (`<unknown>`)

| Change |   Delta |             % |           Time | Samples | Caller     | Location         |
| -----: | ------: | ------------: | -------------: | ------: | ---------- | ---------------- |
| -26.0% | -2.88ms | 87.5% → 83.3% | 11.1ms → 8.2ms |  7 → 10 | `readFile` | `node:fs:362:18` |
|  +3.5% | +0.06ms | 12.5% → 16.7% |          1.6ms |   1 → 2 | `open`     | `node:fs:532:14` |

##### `existsSync` (`<unknown>`)

| Change |   Delta |      % |          Time | Samples | Caller       | Location         |
| -----: | ------: | -----: | ------------: | ------: | ------------ | ---------------- |
| -48.2% | -2.29ms | 100.0% | 4.7ms → 2.5ms |       3 | `existsSync` | `node:fs:284:20` |

##### `Instance` (`<unknown>`)

|  Change |   Delta |             % |        Time | Samples | Caller   | Location                                                    |
| ------: | ------: | ------------: | ----------: | ------: | -------- | ----------------------------------------------------------- |
| removed | -1.58ms | 100.0% → 0.0% | 1.6ms → 0ms |   1 → 0 | `create` | `../node_modules/webpack/lib/util/hash/wasm-hash.js:219:16` |

##### `compileFunction` (`<unknown>`)

|  Change |   Delta |             % |        Time | Samples | Caller                     | Location                               |
| ------: | ------: | ------------: | ----------: | ------: | -------------------------- | -------------------------------------- |
| removed | -1.58ms | 100.0% → 0.0% | 1.6ms → 0ms |   1 → 0 | `compileForInternalLoader` | `node:internal/bootstrap/realm:384:27` |

##### `set SubtleCrypto` (`<unknown>`)

|  Change |   Delta |             % |        Time | Samples | Caller                | Location                                  |
| ------: | ------: | ------------: | ----------: | ------: | --------------------- | ----------------------------------------- |
| removed | -1.58ms | 100.0% → 0.0% | 1.6ms → 0ms |   1 → 0 | `setFunctionMetadata` | `../node_modules/gensync/index.js:340:29` |

##### `validate24` (`<unknown>`)

|  Change |   Delta |             % |        Time | Samples | Caller           | Location                                               |
| ------: | ------: | ------------: | ----------: | ------: | ---------------- | ------------------------------------------------------ |
| removed | -1.58ms | 100.0% → 0.0% | 1.6ms → 0ms |   1 → 0 | `validateObject` | `../node_modules/schema-utils/dist/validate.js:487:24` |

##### `_next2` (`<unknown>`)

| Change |   Delta |      % |          Time | Samples | Caller        | Location    |
| -----: | ------: | -----: | ------------: | ------: | ------------- | ----------- |
| -48.2% | -0.76ms | 100.0% | 1.6ms → 0.8ms |       1 | `(anonymous)` | `<unknown>` |

##### `FSReqCallback` (`<unknown>`)

|  Change |   Delta |             % |          Time | Samples | Caller              | Location         |
| ------: | ------: | ------------: | ------------: | ------: | ------------------- | ---------------- |
|  -74.1% | -2.35ms | 50.0% → 14.3% | 3.2ms → 0.8ms |   2 → 1 | `writev`            | `node:fs:940:16` |
| +107.1% | +1.69ms | 25.0% → 57.1% | 1.6ms → 3.3ms |   1 → 4 | `write`             | `node:fs:811:15` |
|     new | +1.64ms |  0.0% → 28.6% |   0ms → 1.6ms |   0 → 2 | `readFile`          | `node:fs:362:18` |
| removed | -1.58ms |  25.0% → 0.0% |   1.6ms → 0ms |   1 → 0 | `readFileAfterOpen` | `node:fs:294:27` |

### Total time

Every value includes callees.

#### Regressions

Functions with the largest increase in time spent within the function and its callees. Categories account for at least 1.0% of self time on the base or the current side.

##### Third-party

| Change |     Delta |            % |          Time |   Samples | Function                   | Location                                                             |
| -----: | --------: | -----------: | ------------: | --------: | -------------------------- | -------------------------------------------------------------------- |
|    new | +879.04ms | 0.0% → 15.5% | 0ms → 879.0ms | 0 → 1,073 | `(anonymous)`              | `../node_modules/webpack/lib/loaders/LoaderRunner.js:1002:56`        |
|    new | +856.92ms | 0.0% → 15.1% | 0ms → 856.9ms | 0 → 1,046 | `_parseAndWalk`            | `../node_modules/webpack/lib/javascript/JavascriptParser.js:8729:15` |
|    new | +687.34ms | 0.0% → 12.1% | 0ms → 687.3ms |   0 → 839 | `(anonymous)`              | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47`        |
|    new | +593.13ms | 0.0% → 10.5% | 0ms → 593.1ms |   0 → 724 | `_walkStatementNode`       | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4959:20` |
|    new | +593.13ms | 0.0% → 10.5% | 0ms → 593.1ms |   0 → 724 | `_walkStatementsNode`      | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4933:21` |
|    new | +566.91ms | 0.0% → 10.0% | 0ms → 566.9ms |   0 → 692 | `_walkStatementOfTypeNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4980:26` |
|    new | +527.59ms |  0.0% → 9.3% | 0ms → 527.6ms |   0 → 644 | `_walkFunctionNode`        | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5924:19` |
|    new | +511.20ms |  0.0% → 9.0% | 0ms → 511.2ms |   0 → 624 | `_walkBlockStatementNode`  | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5053:25` |
|    new | +473.52ms |  0.0% → 8.4% | 0ms → 473.5ms |   0 → 578 | `fn`                       | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1681:10` |
|    new | +465.33ms |  0.0% → 8.2% | 0ms → 465.3ms |   0 → 568 | `callPathTap`              | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1615:21` |
|    new | +462.87ms |  0.0% → 8.2% | 0ms → 462.9ms |   0 → 565 | `(anonymous)`              | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1621:3`  |
|    new | +462.87ms |  0.0% → 8.2% | 0ms → 462.9ms |   0 → 565 | `_withNodeIds`             | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4003:14` |
|    new | +340.80ms |  0.0% → 6.0% | 0ms → 340.8ms |   0 → 416 | `_walkExpressionNode`      | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5313:21` |
|    new | +337.53ms |  0.0% → 6.0% | 0ms → 337.5ms |   0 → 412 | `args.<computed>`          | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:709:18`        |
|    new | +301.48ms |  0.0% → 5.3% | 0ms → 301.5ms |   0 → 368 | `_startQueued`             | `../node_modules/webpack/lib/util/AsyncQueue.js:385:14`              |
|    new | +279.36ms |  0.0% → 4.9% | 0ms → 279.4ms |   0 → 341 | `_walkIfStatementNode`     | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5249:22` |
|    new | +269.53ms |  0.0% → 4.8% | 0ms → 269.5ms |   0 → 329 | `parseProgram`             | `../node_modules/webpack/lib/javascript/syntax-parser.js:19799:22`   |
|    new | +268.71ms |  0.0% → 4.7% | 0ms → 268.7ms |   0 → 328 | `parseAsGoal`              | `../node_modules/webpack/lib/javascript/syntax-parser.js:19862:22`   |
|    new | +268.71ms |  0.0% → 4.7% | 0ms → 268.7ms |   0 → 328 | `parseIntoTree`            | `../node_modules/webpack/lib/javascript/syntax-parser.js:19962:23`   |
|    new | +260.52ms |  0.0% → 4.6% | 0ms → 260.5ms |   0 → 318 | `parse`                    | `../node_modules/webpack/lib/javascript/syntax-parser.js:11022:7`    |

##### Standard library

|  Change |    Delta |            % |             Time |  Samples | Function                      | Location                                           |
| ------: | -------: | -----------: | ---------------: | -------: | ----------------------------- | -------------------------------------------------- |
|  +55.3% | +35.89ms |  1.0% → 1.8% | 64.9ms → 100.8ms | 41 → 123 | `utf8Write`                   | `node:internal/buffer:1061:39`                     |
|  +33.1% | +25.68ms |  1.2% → 1.8% | 77.5ms → 103.2ms | 49 → 126 | `write`                       | `node:buffer:635:12`                               |
|  +28.5% | +12.16ms |  0.7% → 1.0% |  42.7ms → 54.9ms |  27 → 67 | `getNearestParentPackageJSON` | `node:internal/modules/package_json_reader:133:37` |
|  +32.0% | +10.13ms |  0.5% → 0.7% |  31.6ms → 41.8ms |  20 → 51 | `trySelf`                     | `node:internal/modules/cjs/loader:594:17`          |
|  +70.1% |  +7.77ms |  0.2% → 0.3% |  11.1ms → 18.8ms |   7 → 23 | `resolveExports`              | `node:internal/modules/cjs/loader:636:24`          |
|     new |  +5.73ms |  0.0% → 0.1% |      0ms → 5.7ms |    0 → 7 | `(anonymous)`                 | `node:internal/per_context/primordials:383:32`     |
|  +42.4% |  +5.36ms |  0.2% → 0.3% |  12.7ms → 18.0ms |   8 → 22 | `nextTick`                    | `node:internal/process/task_queues:113:18`         |
|  +40.5% |  +4.49ms |  0.2% → 0.3% |  11.1ms → 15.6ms |   7 → 19 | `resume`                      | `node:internal/streams/readable:1247:16`           |
|     new |  +4.10ms |  0.0% → 0.1% |      0ms → 4.1ms |    0 → 5 | `(anonymous)`                 | `node:internal/modules/cjs/loader:884:38`          |
| +107.1% |  +3.39ms | <0.1% → 0.1% |    3.2ms → 6.6ms |    2 → 8 | `createContext`               | `node:vm:225:23`                                   |
|     new |  +3.28ms |  0.0% → 0.1% |      0ms → 3.3ms |    0 → 4 | `(anonymous)`                 | `node:internal/http2/core:1:1`                     |
|     new |  +3.28ms |  0.0% → 0.1% |      0ms → 3.3ms |    0 → 4 | `Worker`                      | `node:internal/worker:133:14`                      |
|     new |  +3.28ms |  0.0% → 0.1% |      0ms → 3.3ms |    0 → 4 | `Worker.<computed>.onexit`    | `node:internal/worker:228:28`                      |
|     new |  +3.28ms |  0.0% → 0.1% |      0ms → 3.3ms |    0 → 4 | `getOptions`                  | `node:internal/fs/utils:320:20`                    |
|  +20.8% |  +2.96ms |  0.2% → 0.3% |  14.2ms → 17.2ms |   9 → 21 | `pipeOnDrainFunctionResult`   | `node:internal/streams/readable:1070:44`           |
|  +29.4% |  +2.79ms |  0.1% → 0.2% |   9.5ms → 12.3ms |   6 → 15 | `_readPackage`                | `node:internal/modules/cjs/loader:466:20`          |
|     new |  +2.46ms | 0.0% → <0.1% |      0ms → 2.5ms |    0 → 3 | `(anonymous)`                 | `node:internal/worker:300:12`                      |
|     new |  +2.46ms | 0.0% → <0.1% |      0ms → 2.5ms |    0 → 3 | `(anonymous)`                 | `node:perf_hooks:1:1`                              |
|     new |  +2.46ms | 0.0% → <0.1% |      0ms → 2.5ms |    0 → 3 | `(anonymous)`                 | `node:tls:1:1`                                     |
|     new |  +2.46ms | 0.0% → <0.1% |      0ms → 2.5ms |    0 → 3 | `Script`                      | `node:vm:85:14`                                    |

##### Native

|  Change |     Delta |            % |            Time | Samples | Function                      | Location    |
| ------: | --------: | -----------: | --------------: | ------: | ----------------------------- | ----------- |
|     new | +113.87ms |  0.0% → 2.0% |   0ms → 113.9ms | 0 → 139 | `_resume`                     | `<unknown>` |
|     new |  +17.20ms |  0.0% → 0.3% |    0ms → 17.2ms |  0 → 21 | `get File`                    | `<unknown>` |
|     new |  +16.38ms |  0.0% → 0.3% |    0ms → 16.4ms |  0 → 20 | `_next19`                     | `<unknown>` |
|  +38.1% |  +14.45ms |  0.6% → 0.9% | 38.0ms → 52.4ms | 24 → 64 | `getNearestParentPackageJSON` | `<unknown>` |
|     new |  +10.65ms |  0.0% → 0.2% |    0ms → 10.7ms |  0 → 13 | `_next41`                     | `<unknown>` |
|  +45.0% |   +3.56ms |  0.1% → 0.2% |  7.9ms → 11.5ms |  5 → 14 | `_next4`                      | `<unknown>` |
|     new |   +3.28ms |  0.0% → 0.1% |     0ms → 3.3ms |   0 → 4 | `_next5`                      | `<unknown>` |
|     new |   +3.28ms |  0.0% → 0.1% |     0ms → 3.3ms |   0 → 4 | `js-to-wasm`                  | `<unknown>` |
| +158.9% |   +2.51ms | <0.1% → 0.1% |   1.6ms → 4.1ms |   1 → 5 | `fstat`                       | `<unknown>` |
|     new |   +2.46ms | 0.0% → <0.1% |     0ms → 2.5ms |   0 → 3 | `MessageChannel`              | `<unknown>` |
|     new |   +1.64ms | 0.0% → <0.1% |     0ms → 1.6ms |   0 → 2 | `_next21`                     | `<unknown>` |
|  +29.4% |   +0.93ms | <0.1% → 0.1% |   3.2ms → 4.1ms |   2 → 5 | `readPackageJSON`             | `<unknown>` |
|     new |   +0.82ms | 0.0% → <0.1% |     0ms → 0.8ms |   0 → 1 | `_next7`                      | `<unknown>` |
|     new |   +0.82ms | 0.0% → <0.1% |     0ms → 0.8ms |   0 → 1 | `latin1Slice`                 | `<unknown>` |
|     new |   +0.82ms | 0.0% → <0.1% |     0ms → 0.8ms |   0 → 1 | `set File`                    | `<unknown>` |
|   +0.2% |   +0.10ms |  0.8% → 0.9% | 49.1ms → 49.2ms | 31 → 60 | `_next2`                      | `<unknown>` |

#### Improvements

Functions with the largest decrease in time spent within the function and its callees. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |     Delta |             % |             Time |     Samples | Function                    | Location                                                                       |
| ------: | --------: | ------------: | ---------------: | ----------: | --------------------------- | ------------------------------------------------------------------------------ |
| removed | -965.30ms |  15.1% → 0.0% |    965.3ms → 0ms |     610 → 0 | `(anonymous)`               | `../node_modules/webpack/lib/loaders/LoaderRunner.js:911:56`                   |
| removed | -659.88ms |  10.3% → 0.0% |    659.9ms → 0ms |     417 → 0 | `(anonymous)`               | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:647:47`                  |
| removed | -610.83ms |   9.5% → 0.0% |    610.8ms → 0ms |     386 → 0 | `walkStatements`            | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3062:16`           |
| removed | -609.25ms |   9.5% → 0.0% |    609.2ms → 0ms |     385 → 0 | `walkStatement`             | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3216:15`           |
| removed | -531.70ms |   8.3% → 0.0% |    531.7ms → 0ms |     336 → 0 | `walkBlockStatement`        | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3312:20`           |
| removed | -522.21ms |   8.2% → 0.0% |    522.2ms → 0ms |     330 → 0 | `walkFunctionDeclaration`   | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3662:25`           |
| removed | -313.33ms |   4.9% → 0.0% |    313.3ms → 0ms |     198 → 0 | `walkIfStatement`           | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3356:17`           |
| removed | -303.83ms |   4.7% → 0.0% |    303.8ms → 0ms |     192 → 0 | `_parse`                    | `../node_modules/webpack/lib/javascript/JavascriptParser.js:7598:15`           |
| removed | -303.83ms |   4.7% → 0.0% |    303.8ms → 0ms |     192 → 0 | `internalParse`             | `../node_modules/webpack/lib/javascript/JavascriptParser.js:7634:25`           |
| removed | -303.83ms |   4.7% → 0.0% |    303.8ms → 0ms |     192 → 0 | `parse`                     | `../node_modules/webpack/lib/javascript/syntax-parser.js:1553:14`              |
| removed | -300.67ms |   4.7% → 0.0% |    300.7ms → 0ms |     190 → 0 | `parse`                     | `../node_modules/webpack/lib/javascript/syntax-parser.js:13234:7`              |
| removed | -291.17ms |   4.5% → 0.0% |    291.2ms → 0ms |     184 → 0 | `(anonymous)`               | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:636:6`                   |
|  -79.2% | -276.81ms |   5.5% → 1.3% | 349.7ms → 72.9ms |    221 → 89 | `walkExpression`            | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4404:16 → 7231:16` |
| removed | -261.11ms |   4.1% → 0.0% |    261.1ms → 0ms |     165 → 0 | `walkNestedStatement`       | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3301:21`           |
| removed | -188.31ms |   2.9% → 0.0% |    188.3ms → 0ms |     119 → 0 | `walkCallExpression`        | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5295:20`           |
| removed | -186.73ms |   2.9% → 0.0% |    186.7ms → 0ms |     118 → 0 | `walkExpressionStatement`   | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3327:25`           |
|  -16.1% | -175.93ms | 17.1% → 16.2% |  1.09s → 917.5ms | 691 → 1,120 | `processTicksAndRejections` | `node:internal/process/task_queues:72:35`                                      |
|  -13.4% | -169.23ms | 19.7% → 19.3% |    1.26s → 1.09s | 796 → 1,331 | `processResource`           | `../node_modules/webpack/lib/module/NormalModule.js:1531:22 → 1572:22`         |
|  -12.7% | -167.97ms | 20.6% → 20.3% |    1.32s → 1.15s | 833 → 1,404 | `iterateNormalLoaders`      | `../node_modules/webpack/lib/loaders/LoaderRunner.js:497:30 → 551:30`          |
|  -13.3% | -167.05ms | 19.6% → 19.2% |    1.25s → 1.08s | 791 → 1,324 | `(anonymous)`               | `../node_modules/webpack/lib/loaders/LoaderRunner.js:548:55 → 627:55`          |

##### Idle

| Change |    Delta |             % |          Time |       Samples | Function | Location    |
| -----: | -------: | ------------: | ------------: | ------------: | -------- | ----------- |
|  -3.6% | -93.14ms | 41.0% → 44.7% | 2.62s → 2.53s | 1,657 → 3,087 | `(idle)` | `<unknown>` |

##### Third-party

|  Change |     Delta |             % |             Time |     Samples | Function                  | Location                                                                       |
| ------: | --------: | ------------: | ---------------: | ----------: | ------------------------- | ------------------------------------------------------------------------------ |
| removed | -965.30ms |  15.1% → 0.0% |    965.3ms → 0ms |     610 → 0 | `(anonymous)`             | `../node_modules/webpack/lib/loaders/LoaderRunner.js:911:56`                   |
| removed | -659.88ms |  10.3% → 0.0% |    659.9ms → 0ms |     417 → 0 | `(anonymous)`             | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:647:47`                  |
| removed | -610.83ms |   9.5% → 0.0% |    610.8ms → 0ms |     386 → 0 | `walkStatements`          | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3062:16`           |
| removed | -609.25ms |   9.5% → 0.0% |    609.2ms → 0ms |     385 → 0 | `walkStatement`           | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3216:15`           |
| removed | -531.70ms |   8.3% → 0.0% |    531.7ms → 0ms |     336 → 0 | `walkBlockStatement`      | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3312:20`           |
| removed | -522.21ms |   8.2% → 0.0% |    522.2ms → 0ms |     330 → 0 | `walkFunctionDeclaration` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3662:25`           |
| removed | -313.33ms |   4.9% → 0.0% |    313.3ms → 0ms |     198 → 0 | `walkIfStatement`         | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3356:17`           |
| removed | -303.83ms |   4.7% → 0.0% |    303.8ms → 0ms |     192 → 0 | `_parse`                  | `../node_modules/webpack/lib/javascript/JavascriptParser.js:7598:15`           |
| removed | -303.83ms |   4.7% → 0.0% |    303.8ms → 0ms |     192 → 0 | `internalParse`           | `../node_modules/webpack/lib/javascript/JavascriptParser.js:7634:25`           |
| removed | -303.83ms |   4.7% → 0.0% |    303.8ms → 0ms |     192 → 0 | `parse`                   | `../node_modules/webpack/lib/javascript/syntax-parser.js:1553:14`              |
| removed | -300.67ms |   4.7% → 0.0% |    300.7ms → 0ms |     190 → 0 | `parse`                   | `../node_modules/webpack/lib/javascript/syntax-parser.js:13234:7`              |
| removed | -291.17ms |   4.5% → 0.0% |    291.2ms → 0ms |     184 → 0 | `(anonymous)`             | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:636:6`                   |
|  -79.2% | -276.81ms |   5.5% → 1.3% | 349.7ms → 72.9ms |    221 → 89 | `walkExpression`          | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4404:16 → 7231:16` |
| removed | -261.11ms |   4.1% → 0.0% |    261.1ms → 0ms |     165 → 0 | `walkNestedStatement`     | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3301:21`           |
| removed | -188.31ms |   2.9% → 0.0% |    188.3ms → 0ms |     119 → 0 | `walkCallExpression`      | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5295:20`           |
| removed | -186.73ms |   2.9% → 0.0% |    186.7ms → 0ms |     118 → 0 | `walkExpressionStatement` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3327:25`           |
|  -13.4% | -169.23ms | 19.7% → 19.3% |    1.26s → 1.09s | 796 → 1,331 | `processResource`         | `../node_modules/webpack/lib/module/NormalModule.js:1531:22 → 1572:22`         |
|  -12.7% | -167.97ms | 20.6% → 20.3% |    1.32s → 1.15s | 833 → 1,404 | `iterateNormalLoaders`    | `../node_modules/webpack/lib/loaders/LoaderRunner.js:497:30 → 551:30`          |
|  -13.3% | -167.05ms | 19.6% → 19.2% |    1.25s → 1.08s | 791 → 1,324 | `(anonymous)`             | `../node_modules/webpack/lib/loaders/LoaderRunner.js:548:55 → 627:55`          |
| removed | -147.17ms |   2.3% → 0.0% |    147.2ms → 0ms |      93 → 0 | `walkExpressions`         | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4391:17`           |

##### Standard library

| Change |     Delta |             % |              Time |     Samples | Function                    | Location                                   |
| -----: | --------: | ------------: | ----------------: | ----------: | --------------------------- | ------------------------------------------ |
| -16.1% | -175.93ms | 17.1% → 16.2% |   1.09s → 917.5ms | 691 → 1,120 | `processTicksAndRejections` | `node:internal/process/task_queues:72:35`  |
| -19.7% | -165.94ms | 13.2% → 12.0% | 843.4ms → 677.5ms |   533 → 827 | `(anonymous)`               | `node:internal/modules/cjs/loader:1437:36` |
| -19.7% | -165.94ms | 13.2% → 12.0% | 843.4ms → 677.5ms |   533 → 827 | `require`                   | `node:internal/modules/helpers:134:19`     |
| -19.7% | -165.94ms | 13.2% → 12.0% | 843.4ms → 677.5ms |   533 → 827 | `traceSync`                 | `node:diagnostics_channel:320:12`          |
| -19.7% | -165.94ms | 13.2% → 12.0% | 843.4ms → 677.5ms |   533 → 827 | `wrapModuleLoad`            | `node:internal/modules/cjs/loader:228:24`  |
| -19.6% | -165.17ms | 13.1% → 12.0% | 841.9ms → 676.7ms |   532 → 826 | `(anonymous)`               | `node:internal/modules/cjs/loader:1152:24` |
| -20.1% | -165.14ms | 12.8% → 11.6% | 819.7ms → 654.6ms |   518 → 799 | `(anonymous)`               | `node:internal/modules/cjs/loader:1785:37` |
| -20.0% | -164.26ms | 12.8% → 11.6% | 821.3ms → 657.0ms |   519 → 802 | `(anonymous)`               | `node:internal/modules/cjs/loader:1414:33` |
| -19.9% | -159.97ms | 12.6% → 11.4% | 803.9ms → 643.9ms |   508 → 786 | `(anonymous)`               | `node:internal/modules/cjs/loader:1638:37` |
| -21.7% |  -76.75ms |   5.5% → 4.9% | 354.5ms → 277.7ms |   224 → 339 | `wrapSafe`                  | `node:internal/modules/cjs/loader:1578:18` |
| -16.7% |  -50.69ms |   4.7% → 4.5% | 303.8ms → 253.1ms |   192 → 309 | `resume_`                   | `node:internal/streams/readable:1254:17`   |
| -16.4% |  -49.16ms |   4.7% → 4.4% | 300.7ms → 251.5ms |   190 → 307 | `flow`                      | `node:internal/streams/readable:1280:14`   |
| -15.6% |  -43.39ms |   4.3% → 4.2% | 278.5ms → 235.1ms |   176 → 287 | `Readable.read`             | `node:internal/streams/readable:647:35`    |
| -30.1% |  -39.59ms |   2.1% → 1.6% |  131.3ms → 91.8ms |    83 → 112 | `(anonymous)`               | `node:fs:187:10`                           |
| -47.0% |  -32.00ms |   1.1% → 0.6% |   68.0ms → 36.0ms |     43 → 44 | `wrapper`                   | `node:fs:812:19`                           |
| -25.8% |  -30.26ms |   1.8% → 1.5% |  117.1ms → 86.8ms |    74 → 106 | `(anonymous)`               | `node:internal/modules/cjs/loader:665:28`  |
| -45.7% |  -29.65ms |   1.0% → 0.6% |   64.9ms → 35.2ms |     41 → 43 | `(anonymous)`               | `node:internal/fs/streams:423:48`          |
| -52.7% |  -29.17ms |   0.9% → 0.5% |   55.4ms → 26.2ms |     35 → 32 | `(anonymous)`               | `node:fs:196:10`                           |
| -32.2% |  -28.05ms |   1.4% → 1.0% |   87.0ms → 59.0ms |     55 → 72 | `onwrite`                   | `node:internal/streams/writable:615:17`    |
| -80.3% |  -26.68ms |   0.5% → 0.1% |    33.2ms → 6.6ms |      21 → 8 | `runNextTicks`              | `node:internal/process/task_queues:63:22`  |

##### Native

|  Change |     Delta |           % |              Time |   Samples | Function                      | Location    |
| ------: | --------: | ----------: | ----------------: | --------: | ----------------------------- | ----------- |
|  -27.3% | -121.83ms | 7.0% → 5.7% | 446.3ms → 324.4ms | 282 → 396 | `runMicrotasks`               | `<unknown>` |
|  -16.9% |  -35.21ms | 3.3% → 3.1% | 208.9ms → 173.7ms | 132 → 212 | `_next0`                      | `<unknown>` |
|  -33.6% |  -28.16ms | 1.3% → 1.0% |   83.9ms → 55.7ms |   53 → 68 | `compileFunctionForCJSLoader` | `<unknown>` |
| removed |  -22.15ms | 0.3% → 0.0% |      22.2ms → 0ms |    14 → 0 | `get SubtleCrypto`            | `<unknown>` |
|  -50.6% |  -17.61ms | 0.5% → 0.3% |   34.8ms → 17.2ms |   22 → 21 | `(program)`                   | `<unknown>` |
|  -67.6% |  -17.13ms | 0.4% → 0.1% |    25.3ms → 8.2ms |   16 → 10 | `stat`                        | `<unknown>` |
|  -28.8% |  -14.59ms | 0.8% → 0.6% |   50.6ms → 36.0ms |   32 → 44 | `internalModuleStat`          | `<unknown>` |
| removed |  -14.24ms | 0.2% → 0.0% |      14.2ms → 0ms |     9 → 0 | `_next20`                     | `<unknown>` |
|  -58.6% |  -13.91ms | 0.4% → 0.2% |    23.7ms → 9.8ms |   15 → 12 | `hrtime`                      | `<unknown>` |
|  -42.5% |  -12.10ms | 0.4% → 0.3% |   28.5ms → 16.4ms |   18 → 20 | `runInContext`                | `<unknown>` |
| removed |  -11.08ms | 0.2% → 0.0% |      11.1ms → 0ms |     7 → 0 | `_next42`                     | `<unknown>` |
|  -62.3% |  -10.85ms | 0.3% → 0.1% |    17.4ms → 6.6ms |    11 → 8 | `readlink`                    | `<unknown>` |
|  -52.5% |   -9.98ms | 0.3% → 0.2% |    19.0ms → 9.0ms |   12 → 11 | `lstat`                       | `<unknown>` |
|  -25.7% |   -9.36ms | 0.6% → 0.5% |   36.4ms → 27.0ms |   23 → 33 | `_next1`                      | `<unknown>` |
|  -14.8% |   -7.27ms | 0.8% → 0.7% |   49.1ms → 41.8ms |   31 → 51 | `readFileUtf8`                | `<unknown>` |
|  -12.3% |   -6.99ms |        0.9% |   57.0ms → 50.0ms |   36 → 61 | `_next3`                      | `<unknown>` |
|  -54.7% |   -6.92ms | 0.2% → 0.1% |    12.7ms → 5.7ms |     8 → 7 | `writeBuffer`                 | `<unknown>` |
|  -18.3% |   -5.49ms | 0.5% → 0.4% |   30.1ms → 24.6ms |   19 → 30 | `writeBuffers`                | `<unknown>` |
| removed |   -4.75ms | 0.1% → 0.0% |       4.7ms → 0ms |     3 → 0 | `close`                       | `<unknown>` |
|  -58.6% |   -4.64ms |        0.1% |     7.9ms → 3.3ms |     5 → 4 | `read`                        | `<unknown>` |

##### Garbage collector

| Change |     Delta |           % |              Time |   Samples | Function              | Location    |
| -----: | --------: | ----------: | ----------------: | --------: | --------------------- | ----------- |
| -39.9% | -121.90ms | 4.8% → 3.2% | 305.4ms → 183.5ms | 193 → 224 | `(garbage collector)` | `<unknown>` |

##### Unknown

| Change |     Delta |             % |          Time |       Samples | Function      | Location    |
| -----: | --------: | ------------: | ------------: | ------------: | ------------- | ----------- |
|  -7.9% | -130.76ms | 25.8% → 26.9% | 1.65s → 1.52s | 1,044 → 1,857 | `(anonymous)` | `<unknown>` |

#### Callers

Callers with the largest change in contribution to each function's total time. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `(anonymous)` (`../node_modules/webpack/lib/loaders/LoaderRunner.js:1002:56`)

| Change |     Delta |             % |          Time |   Samples | Caller                 | Location                                                     |
| -----: | --------: | ------------: | ------------: | --------: | ---------------------- | ------------------------------------------------------------ |
|    new | +879.04ms | 0.0% → 100.0% | 0ms → 879.0ms | 0 → 1,073 | `iterateNormalLoaders` | `../node_modules/webpack/lib/loaders/LoaderRunner.js:551:30` |

##### `_parseAndWalk` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:8729:15`)

| Change |     Delta |             % |          Time |   Samples | Caller  | Location                                                            |
| -----: | --------: | ------------: | ------------: | --------: | ------- | ------------------------------------------------------------------- |
|    new | +856.92ms | 0.0% → 100.0% | 0ms → 856.9ms | 0 → 1,046 | `parse` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:8692:7` |

##### `(anonymous)` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47`)

| Change |     Delta |            % |          Time | Samples | Caller        | Location                                                            |
| -----: | --------: | -----------: | ------------: | ------: | ------------- | ------------------------------------------------------------------- |
|    new | +461.23ms | 0.0% → 67.1% | 0ms → 461.2ms | 0 → 563 | `(anonymous)` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1621:3` |
|    new | +186.79ms | 0.0% → 27.2% | 0ms → 186.8ms | 0 → 228 | `(anonymous)` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1527:4` |
|    new | +122.07ms | 0.0% → 17.8% | 0ms → 122.1ms | 0 → 149 | `(anonymous)` | `<unknown>`                                                         |
|    new |  +10.65ms |  0.0% → 1.5% |  0ms → 10.7ms |  0 → 13 | `_next2`      | `<unknown>`                                                         |
|    new |  +10.65ms |  0.0% → 1.5% |  0ms → 10.7ms |  0 → 13 | `_next41`     | `<unknown>`                                                         |

##### `_walkStatementNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:4959:20`)

| Change |     Delta |             % |          Time | Samples | Caller                     | Location                                                             |
| -----: | --------: | ------------: | ------------: | ------: | -------------------------- | -------------------------------------------------------------------- |
|    new | +593.13ms | 0.0% → 100.0% | 0ms → 593.1ms | 0 → 724 | `_walkStatementsNode`      | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4933:21` |
|    new | +509.57ms |  0.0% → 85.9% | 0ms → 509.6ms | 0 → 622 | `_walkFunctionNode`        | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5924:19` |
|    new | +233.48ms |  0.0% → 39.4% | 0ms → 233.5ms | 0 → 285 | `_walkNestedStatementNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5221:26` |
|    new |  +33.59ms |   0.0% → 5.7% |  0ms → 33.6ms |  0 → 41 | `_walkTryNode`             | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4662:14` |
|    new |   +9.83ms |   0.0% → 1.7% |   0ms → 9.8ms |  0 → 12 | `_walkStatementOfTypeNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4980:26` |

##### `_walkStatementsNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:4933:21`)

| Change |     Delta |             % |          Time | Samples | Caller                    | Location                                                             |
| -----: | --------: | ------------: | ------------: | ------: | ------------------------- | -------------------------------------------------------------------- |
|    new | +593.13ms | 0.0% → 100.0% | 0ms → 593.1ms | 0 → 724 | `_parseAndWalk`           | `../node_modules/webpack/lib/javascript/JavascriptParser.js:8729:15` |
|    new | +496.46ms |  0.0% → 83.7% | 0ms → 496.5ms | 0 → 606 | `_walkBlockStatementNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5053:25` |
|    new |  +65.54ms |  0.0% → 11.0% |  0ms → 65.5ms |  0 → 80 | `_walkSwitchNode`         | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4736:17` |
|    new |  +45.88ms |   0.0% → 7.7% |  0ms → 45.9ms |  0 → 56 | `_walkLoopBodyNode`       | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4588:19` |

##### `_walkStatementOfTypeNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:4980:26`)

| Change |     Delta |             % |          Time | Samples | Caller               | Location                                                             |
| -----: | --------: | ------------: | ------------: | ------: | -------------------- | -------------------------------------------------------------------- |
|    new | +566.91ms | 0.0% → 100.0% | 0ms → 566.9ms | 0 → 692 | `_walkStatementNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4959:20` |
|    new |   +4.92ms |   0.0% → 0.9% |   0ms → 4.9ms |   0 → 6 | `fieldCount`         | `../node_modules/webpack/lib/javascript/syntax-parser.js:18090:12`   |

##### `_walkFunctionNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:5924:19`)

| Change |     Delta |            % |          Time | Samples | Caller                     | Location                                                             |
| -----: | --------: | -----------: | ------------: | ------: | -------------------------- | -------------------------------------------------------------------- |
|    new | +485.81ms | 0.0% → 92.1% | 0ms → 485.8ms | 0 → 593 | `_walkStatementOfTypeNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4980:26` |
|    new | +129.44ms | 0.0% → 24.5% | 0ms → 129.4ms | 0 → 158 | `_walkExpressionNode`      | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5313:21` |
|    new |   +0.82ms |  0.0% → 0.2% |   0ms → 0.8ms |   0 → 1 | `_walkStatementNode`       | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4959:20` |

##### `_walkBlockStatementNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:5053:25`)

| Change |     Delta |             % |          Time | Samples | Caller                     | Location                                                             |
| -----: | --------: | ------------: | ------------: | ------: | -------------------------- | -------------------------------------------------------------------- |
|    new | +511.20ms | 0.0% → 100.0% | 0ms → 511.2ms | 0 → 624 | `_walkStatementOfTypeNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4980:26` |

##### `fn` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:1681:10`)

| Change |     Delta |            % |          Time | Samples | Caller                            | Location                                                             |
| -----: | --------: | -----------: | ------------: | ------: | --------------------------------- | -------------------------------------------------------------------- |
|    new | +472.70ms | 0.0% → 99.8% | 0ms → 472.7ms | 0 → 577 | `(anonymous)`                     | `<unknown>`                                                          |
|    new |   +0.82ms |  0.0% → 0.2% |   0ms → 0.8ms |   0 → 1 | `_preWalkVariableDeclarationNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:6908:33` |

##### `callPathTap` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:1615:21`)

| Change |     Delta |             % |          Time | Samples | Caller | Location                                                             |
| -----: | --------: | ------------: | ------------: | ------: | ------ | -------------------------------------------------------------------- |
|    new | +465.33ms | 0.0% → 100.0% | 0ms → 465.3ms | 0 → 568 | `fn`   | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1681:10` |

##### `(anonymous)` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:1621:3`)

| Change |     Delta |             % |          Time | Samples | Caller         | Location                                                             |
| -----: | --------: | ------------: | ------------: | ------: | -------------- | -------------------------------------------------------------------- |
|    new | +462.87ms | 0.0% → 100.0% | 0ms → 462.9ms | 0 → 565 | `_withNodeIds` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4003:14` |

##### `_withNodeIds` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:4003:14`)

| Change |     Delta |             % |          Time | Samples | Caller        | Location                                                             |
| -----: | --------: | ------------: | ------------: | ------: | ------------- | -------------------------------------------------------------------- |
|    new | +462.87ms | 0.0% → 100.0% | 0ms → 462.9ms | 0 → 565 | `callPathTap` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1615:21` |

##### `_walkExpressionNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:5313:21`)

| Change |     Delta |            % |          Time | Samples | Caller                          | Location                                                             |
| -----: | --------: | -----------: | ------------: | ------: | ------------------------------- | -------------------------------------------------------------------- |
|    new | +176.96ms | 0.0% → 51.9% | 0ms → 177.0ms | 0 → 216 | `_walkStatementOfTypeNode`      | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4980:26` |
|    new | +119.61ms | 0.0% → 35.1% | 0ms → 119.6ms | 0 → 146 | `_walkExpressionsNode`          | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5297:22` |
|    new |  +72.91ms | 0.0% → 21.4% |  0ms → 72.9ms |  0 → 89 | `walkExpression`                | `../node_modules/webpack/lib/javascript/JavascriptParser.js:7231:16` |
|    new |  +68.82ms | 0.0% → 20.2% |  0ms → 68.8ms |  0 → 84 | `_walkLogicalExpressionNode`    | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5472:28` |
|    new |  +63.90ms | 0.0% → 18.8% |  0ms → 63.9ms |  0 → 78 | `_walkTerminatingStatementNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5231:31` |

##### `args.<computed>` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:709:18`)

| Change |     Delta |            % |          Time | Samples | Caller                      | Location                                                                      |
| -----: | --------: | -----------: | ------------: | ------: | --------------------------- | ----------------------------------------------------------------------------- |
|    new | +206.45ms | 0.0% → 61.2% | 0ms → 206.4ms | 0 → 252 | `processTicksAndRejections` | `node:internal/process/task_queues:72:35`                                     |
|    new |  +40.96ms | 0.0% → 12.1% |  0ms → 41.0ms |  0 → 50 | `(anonymous)`               | `../node_modules/webpack/lib/optimize/FlagDependencyExportsPlugin.js:576:9`   |
|    new |  +31.13ms |  0.0% → 9.2% |  0ms → 31.1ms |  0 → 38 | `next`                      | `../node_modules/webpack/lib/externals/ExternalModuleFactoryPlugin.js:438:20` |
|    new |  +23.76ms |  0.0% → 7.0% |  0ms → 23.8ms |  0 → 29 | `cb`                        | `../node_modules/webpack/lib/externals/ExternalModuleFactoryPlugin.js:513:18` |
|    new |  +17.20ms |  0.0% → 5.1% |  0ms → 17.2ms |  0 → 21 | `applyCreateData`           | `../node_modules/webpack/lib/module/NormalModuleFactory.js:1125:31`           |

##### `_startQueued` (`../node_modules/webpack/lib/util/AsyncQueue.js:385:14`)

| Change |     Delta |             % |          Time | Samples | Caller              | Location                                                |
| -----: | --------: | ------------: | ------------: | ------: | ------------------- | ------------------------------------------------------- |
|    new | +301.48ms | 0.0% → 100.0% | 0ms → 301.5ms | 0 → 368 | `_ensureProcessing` | `../node_modules/webpack/lib/util/AsyncQueue.js:360:19` |

##### `_walkIfStatementNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:5249:22`)

| Change |     Delta |             % |          Time | Samples | Caller                     | Location                                                             |
| -----: | --------: | ------------: | ------------: | ------: | -------------------------- | -------------------------------------------------------------------- |
|    new | +279.36ms | 0.0% → 100.0% | 0ms → 279.4ms | 0 → 341 | `_walkStatementOfTypeNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4980:26` |

##### `parseProgram` (`../node_modules/webpack/lib/javascript/syntax-parser.js:19799:22`)

| Change |     Delta |            % |          Time | Samples | Caller         | Location                                                              |
| -----: | --------: | -----------: | ------------: | ------: | -------------- | --------------------------------------------------------------------- |
|    new | +194.98ms | 0.0% → 72.3% | 0ms → 195.0ms | 0 → 238 | `_parseTree`   | `../node_modules/webpack/lib/javascript/JavascriptParser.js:10153:19` |
|    new |  +74.55ms | 0.0% → 27.7% |  0ms → 74.6ms |  0 → 91 | `_parseScopes` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:10184:21` |

##### `parseAsGoal` (`../node_modules/webpack/lib/javascript/syntax-parser.js:19862:22`)

| Change |     Delta |             % |          Time | Samples | Caller         | Location                                                           |
| -----: | --------: | ------------: | ------------: | ------: | -------------- | ------------------------------------------------------------------ |
|    new | +268.71ms | 0.0% → 100.0% | 0ms → 268.7ms | 0 → 328 | `parseProgram` | `../node_modules/webpack/lib/javascript/syntax-parser.js:19799:22` |

##### `parseIntoTree` (`../node_modules/webpack/lib/javascript/syntax-parser.js:19962:23`)

| Change |     Delta |             % |          Time | Samples | Caller        | Location                                                           |
| -----: | --------: | ------------: | ------------: | ------: | ------------- | ------------------------------------------------------------------ |
|    new | +268.71ms | 0.0% → 100.0% | 0ms → 268.7ms | 0 → 328 | `parseAsGoal` | `../node_modules/webpack/lib/javascript/syntax-parser.js:19862:22` |

##### `parse` (`../node_modules/webpack/lib/javascript/syntax-parser.js:11022:7`)

| Change |     Delta |             % |          Time | Samples | Caller          | Location                                                           |
| -----: | --------: | ------------: | ------------: | ------: | --------------- | ------------------------------------------------------------------ |
|    new | +260.52ms | 0.0% → 100.0% | 0ms → 260.5ms | 0 → 318 | `parseIntoTree` | `../node_modules/webpack/lib/javascript/syntax-parser.js:19962:23` |

##### `utf8Write` (`node:internal/buffer:1061:39`)

| Change |    Delta |              % |            Time |  Samples | Caller  | Location              |
| -----: | -------: | -------------: | --------------: | -------: | ------- | --------------------- |
| +54.0% | +35.07ms | 100.0% → 99.2% | 64.9ms → 99.9ms | 41 → 122 | `write` | `node:buffer:635:12`  |
|    new |  +0.82ms |    0.0% → 0.8% |     0ms → 0.8ms |    0 → 1 | `write` | `node:buffer:1110:40` |

##### `write` (`node:buffer:635:12`)

|  Change |    Delta |             % |            Time |  Samples | Caller             | Location                                |
| ------: | -------: | ------------: | --------------: | -------: | ------------------ | --------------------------------------- |
|  +43.5% | +30.32ms | 89.8% → 96.8% | 69.6ms → 99.9ms | 44 → 122 | `fromStringFast`   | `node:buffer:447:24`                    |
| removed |  -3.16ms |   4.1% → 0.0% |     3.2ms → 0ms |    2 → 0 | `fromString`       | `node:buffer:480:20`                    |
|  -65.5% |  -3.11ms |   6.1% → 1.6% |   4.7ms → 1.6ms |    3 → 2 | `createFromString` | `node:buffer:474:26`                    |
|     new |  +1.64ms |   0.0% → 1.6% |     0ms → 1.6ms |    0 → 2 | `Writable.write`   | `node:internal/streams/writable:504:36` |

##### `getNearestParentPackageJSON` (`node:internal/modules/package_json_reader:133:37`)

| Change |   Delta |             % |            Time | Samples | Caller        | Location                                   |
| -----: | ------: | ------------: | --------------: | ------: | ------------- | ------------------------------------------ |
| +29.4% | +9.31ms | 74.1% → 74.6% | 31.6ms → 41.0ms | 20 → 50 | `trySelf`     | `node:internal/modules/cjs/loader:594:17`  |
| +25.7% | +2.85ms | 25.9% → 25.4% | 11.1ms → 13.9ms |  7 → 17 | `(anonymous)` | `node:internal/modules/cjs/loader:1785:37` |

##### `trySelf` (`node:internal/modules/cjs/loader:594:17`)

| Change |    Delta |      % |            Time | Samples | Caller        | Location                                   |
| -----: | -------: | -----: | --------------: | ------: | ------------- | ------------------------------------------ |
| +32.0% | +10.13ms | 100.0% | 31.6ms → 41.8ms | 20 → 51 | `(anonymous)` | `node:internal/modules/cjs/loader:1282:35` |

##### `resolveExports` (`node:internal/modules/cjs/loader:636:24`)

| Change |   Delta |      % |            Time | Samples | Caller        | Location                                  |
| -----: | ------: | -----: | --------------: | ------: | ------------- | ----------------------------------------- |
| +70.1% | +7.77ms | 100.0% | 11.1ms → 18.8ms |  7 → 23 | `(anonymous)` | `node:internal/modules/cjs/loader:665:28` |

##### `(anonymous)` (`node:internal/per_context/primordials:383:32`)

| Change |   Delta |            % |        Time | Samples | Caller                      | Location                                  |
| -----: | ------: | -----------: | ----------: | ------: | --------------------------- | ----------------------------------------- |
|    new | +3.28ms | 0.0% → 57.1% | 0ms → 3.3ms |   0 → 4 | `processPromiseRejections`  | `node:internal/process/promises:439:34`   |
|    new | +2.46ms | 0.0% → 42.9% | 0ms → 2.5ms |   0 → 3 | `processTicksAndRejections` | `node:internal/process/task_queues:72:35` |

##### `nextTick` (`node:internal/process/task_queues:113:18`)

|  Change |   Delta |             % |           Time | Samples | Caller             | Location                                                               |
| ------: | ------: | ------------: | -------------: | ------: | ------------------ | ---------------------------------------------------------------------- |
| +107.1% | +6.78ms | 50.0% → 72.7% | 6.3ms → 13.1ms |  4 → 16 | `resume`           | `node:internal/streams/readable:1247:16`                               |
| removed | -1.58ms |  12.5% → 0.0% |    1.6ms → 0ms |   1 → 0 | `Readable.resume`  | `node:internal/streams/readable:1227:37`                               |
|  +55.3% | +0.88ms | 12.5% → 13.6% |  1.6ms → 2.5ms |   1 → 3 | `maybeReadMore`    | `node:internal/streams/readable:857:23`                                |
|  -22.3% | -0.71ms | 25.0% → 13.6% |  3.2ms → 2.5ms |   2 → 3 | `scheduleDispatch` | `../node_modules/enhanced-resolve/lib/CachedInputFileSystem.js:182:26` |

##### `resume` (`node:internal/streams/readable:1247:16`)

| Change |   Delta |              % |            Time | Samples | Caller                      | Location                                 |
| -----: | ------: | -------------: | --------------: | ------: | --------------------------- | ---------------------------------------- |
| +33.1% | +3.67ms | 100.0% → 94.7% | 11.1ms → 14.7ms |  7 → 18 | `Readable.resume`           | `node:internal/streams/readable:1227:37` |
|    new | +0.82ms |    0.0% → 5.3% |     0ms → 0.8ms |   0 → 1 | `pipeOnDrainFunctionResult` | `node:internal/streams/readable:1070:44` |

##### `(anonymous)` (`node:internal/modules/cjs/loader:884:38`)

| Change |   Delta |             % |        Time | Samples | Caller        | Location                                   |
| -----: | ------: | ------------: | ----------: | ------: | ------------- | ------------------------------------------ |
|    new | +4.10ms | 0.0% → 100.0% | 0ms → 4.1ms |   0 → 5 | `(anonymous)` | `node:internal/modules/cjs/loader:1282:35` |

##### `createContext` (`node:vm:225:23`)

|  Change |   Delta |      % |          Time | Samples | Caller                      | Location                                                         |
| ------: | ------: | -----: | ------------: | ------: | --------------------------- | ---------------------------------------------------------------- |
| +107.1% | +3.39ms | 100.0% | 3.2ms → 6.6ms |   2 → 8 | `createMagicCommentContext` | `../node_modules/webpack/lib/util/magicComment.js:38:35 → 46:35` |

##### `(anonymous)` (`node:internal/http2/core:1:1`)

| Change |   Delta |             % |        Time | Samples | Caller                     | Location                               |
| -----: | ------: | ------------: | ----------: | ------: | -------------------------- | -------------------------------------- |
|    new | +3.28ms | 0.0% → 100.0% | 0ms → 3.3ms |   0 → 4 | `compileForInternalLoader` | `node:internal/bootstrap/realm:384:27` |

##### `Worker` (`node:internal/worker:133:14`)

| Change |   Delta |            % |        Time | Samples | Caller       | Location                                                                                                   |
| -----: | ------: | -----------: | ----------: | ------: | ------------ | ---------------------------------------------------------------------------------------------------------- |
|    new | +1.64ms | 0.0% → 50.0% | 0ms → 1.6ms |   0 → 2 | `initialize` | `../node_modules/jest-worker/build/index.js:1155:13`                                                       |
|    new | +1.64ms | 0.0% → 50.0% | 0ms → 1.6ms |   0 → 2 | `initialize` | `../node_modules/terser-webpack-plugin/node_modules/jest-worker/build/workers/NodeThreadsWorker.js:148:13` |

##### `getOptions` (`node:internal/fs/utils:320:20`)

| Change |   Delta |             % |        Time | Samples | Caller         | Location         |
| -----: | ------: | ------------: | ----------: | ------: | -------------- | ---------------- |
|    new | +3.28ms | 0.0% → 100.0% | 0ms → 3.3ms |   0 → 4 | `readFileSync` | `node:fs:434:22` |

##### `pipeOnDrainFunctionResult` (`node:internal/streams/readable:1070:44`)

| Change |   Delta |      % |            Time | Samples | Caller | Location             |
| -----: | ------: | -----: | --------------: | ------: | ------ | -------------------- |
| +20.8% | +2.96ms | 100.0% | 14.2ms → 17.2ms |  9 → 21 | `emit` | `node:events:465:44` |

##### `_readPackage` (`node:internal/modules/cjs/loader:466:20`)

| Change |   Delta |             % |           Time | Samples | Caller           | Location                                  |
| -----: | ------: | ------------: | -------------: | ------: | ---------------- | ----------------------------------------- |
| +45.0% | +3.56ms | 83.3% → 93.3% | 7.9ms → 11.5ms |  5 → 14 | `resolveExports` | `node:internal/modules/cjs/loader:636:24` |
| -48.2% | -0.76ms |  16.7% → 6.7% |  1.6ms → 0.8ms |       1 | `tryPackage`     | `node:internal/modules/cjs/loader:485:20` |

##### `(anonymous)` (`node:internal/worker:300:12`)

| Change |   Delta |             % |        Time | Samples | Caller                     | Location                      |
| -----: | ------: | ------------: | ----------: | ------: | -------------------------- | ----------------------------- |
|    new | +2.46ms | 0.0% → 100.0% | 0ms → 2.5ms |   0 → 3 | `Worker.<computed>.onexit` | `node:internal/worker:228:28` |

##### `(anonymous)` (`node:perf_hooks:1:1`)

| Change |   Delta |             % |        Time | Samples | Caller                     | Location                               |
| -----: | ------: | ------------: | ----------: | ------: | -------------------------- | -------------------------------------- |
|    new | +2.46ms | 0.0% → 100.0% | 0ms → 2.5ms |   0 → 3 | `compileForInternalLoader` | `node:internal/bootstrap/realm:384:27` |

##### `(anonymous)` (`node:tls:1:1`)

| Change |   Delta |             % |        Time | Samples | Caller                     | Location                               |
| -----: | ------: | ------------: | ----------: | ------: | -------------------------- | -------------------------------------- |
|    new | +2.46ms | 0.0% → 100.0% | 0ms → 2.5ms |   0 → 3 | `compileForInternalLoader` | `node:internal/bootstrap/realm:384:27` |

##### `Script` (`node:vm:85:14`)

| Change |   Delta |             % |        Time | Samples | Caller         | Location         |
| -----: | ------: | ------------: | ----------: | ------: | -------------- | ---------------- |
|    new | +2.46ms | 0.0% → 100.0% | 0ms → 2.5ms |   0 → 3 | `createScript` | `node:vm:268:22` |

##### `_resume` (`<unknown>`)

| Change |     Delta |             % |          Time | Samples | Caller        | Location    |
| -----: | --------: | ------------: | ------------: | ------: | ------------- | ----------- |
|    new | +113.87ms | 0.0% → 100.0% | 0ms → 113.9ms | 0 → 139 | `(anonymous)` | `<unknown>` |

##### `get File` (`<unknown>`)

| Change |    Delta |             % |         Time | Samples | Caller                      | Location                                              |
| -----: | -------: | ------------: | -----------: | ------: | --------------------------- | ----------------------------------------------------- |
|    new | +17.20ms | 0.0% → 100.0% | 0ms → 17.2ms |  0 → 21 | `evaluateCompilationResult` | `../node_modules/html-webpack-plugin/index.js:618:28` |

##### `_next19` (`<unknown>`)

| Change |    Delta |             % |         Time | Samples | Caller        | Location    |
| -----: | -------: | ------------: | -----------: | ------: | ------------- | ----------- |
|    new | +16.38ms | 0.0% → 100.0% | 0ms → 16.4ms |  0 → 20 | `(anonymous)` | `<unknown>` |

##### `getNearestParentPackageJSON` (`<unknown>`)

| Change |    Delta |      % |            Time | Samples | Caller                        | Location                                           |
| -----: | -------: | -----: | --------------: | ------: | ----------------------------- | -------------------------------------------------- |
| +38.1% | +14.45ms | 100.0% | 38.0ms → 52.4ms | 24 → 64 | `getNearestParentPackageJSON` | `node:internal/modules/package_json_reader:133:37` |

##### `_next41` (`<unknown>`)

| Change |    Delta |             % |         Time | Samples | Caller    | Location    |
| -----: | -------: | ------------: | -----------: | ------: | --------- | ----------- |
|    new | +10.65ms | 0.0% → 100.0% | 0ms → 10.7ms |  0 → 13 | `_next19` | `<unknown>` |

##### `_next4` (`<unknown>`)

| Change |   Delta |              % |          Time | Samples | Caller        | Location    |
| -----: | ------: | -------------: | ------------: | ------: | ------------- | ----------- |
|    new | +2.46ms |   0.0% → 21.4% |   0ms → 2.5ms |   0 → 3 | `_resume`     | `<unknown>` |
| +13.9% | +1.10ms | 100.0% → 78.6% | 7.9ms → 9.0ms |  5 → 11 | `(anonymous)` | `<unknown>` |

##### `_next5` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Caller        | Location    |
| -----: | ------: | ------------: | ----------: | ------: | ------------- | ----------- |
|    new | +3.28ms | 0.0% → 100.0% | 0ms → 3.3ms |   0 → 4 | `(anonymous)` | `<unknown>` |

##### `js-to-wasm` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Caller                   | Location                                                    |
| -----: | ------: | ------------: | ----------: | ------: | ------------------------ | ----------------------------------------------------------- |
|    new | +3.28ms | 0.0% → 100.0% | 0ms → 3.3ms |   0 → 4 | `_updateWithShortString` | `../node_modules/webpack/lib/util/hash/wasm-hash.js:102:24` |

##### `fstat` (`<unknown>`)

|  Change |   Delta |      % |          Time | Samples | Caller              | Location         |
| ------: | ------: | -----: | ------------: | ------: | ------------------- | ---------------- |
| +158.9% | +2.51ms | 100.0% | 1.6ms → 4.1ms |   1 → 5 | `readFileAfterOpen` | `node:fs:294:27` |

##### `MessageChannel` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Caller   | Location                      |
| -----: | ------: | ------------: | ----------: | ------: | -------- | ----------------------------- |
|    new | +2.46ms | 0.0% → 100.0% | 0ms → 2.5ms |   0 → 3 | `Worker` | `node:internal/worker:133:14` |

##### `_next21` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Caller        | Location    |
| -----: | ------: | ------------: | ----------: | ------: | ------------- | ----------- |
|    new | +1.64ms | 0.0% → 100.0% | 0ms → 1.6ms |   0 → 2 | `(anonymous)` | `<unknown>` |

##### `readPackageJSON` (`<unknown>`)

| Change |   Delta |      % |          Time | Samples | Caller | Location                                           |
| -----: | ------: | -----: | ------------: | ------: | ------ | -------------------------------------------------- |
| +29.4% | +0.93ms | 100.0% | 3.2ms → 4.1ms |   2 → 5 | `read` | `node:internal/modules/package_json_reader:107:14` |

##### `_next7` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Caller        | Location    |
| -----: | ------: | ------------: | ----------: | ------: | ------------- | ----------- |
|    new | +0.82ms | 0.0% → 100.0% | 0ms → 0.8ms |   0 → 1 | `(anonymous)` | `<unknown>` |

##### `latin1Slice` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Caller  | Location             |
| -----: | ------: | ------------: | ----------: | ------: | ------- | -------------------- |
|    new | +0.82ms | 0.0% → 100.0% | 0ms → 0.8ms |   0 → 1 | `slice` | `node:buffer:663:12` |

##### `set File` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Caller   | Location                                |
| -----: | ------: | ------------: | ----------: | ------: | -------- | --------------------------------------- |
|    new | +0.82ms | 0.0% → 100.0% | 0ms → 0.8ms |   0 → 1 | `__name` | `node:internal/deps/undici/undici:4:14` |

##### `_next2` (`<unknown>`)

| Change |   Delta |              % |            Time | Samples | Caller        | Location    |
| -----: | ------: | -------------: | --------------: | ------: | ------------- | ----------- |
|    new | +1.64ms |    0.0% → 3.3% |     0ms → 1.6ms |   0 → 2 | `_resume`     | `<unknown>` |
|  -3.1% | -1.54ms | 100.0% → 96.7% | 49.1ms → 47.5ms | 31 → 58 | `(anonymous)` | `<unknown>` |

##### `(anonymous)` (`../node_modules/webpack/lib/loaders/LoaderRunner.js:911:56`)

|  Change |     Delta |             % |          Time | Samples | Caller                 | Location                                                     |
| ------: | --------: | ------------: | ------------: | ------: | ---------------------- | ------------------------------------------------------------ |
| removed | -965.30ms | 100.0% → 0.0% | 965.3ms → 0ms | 610 → 0 | `iterateNormalLoaders` | `../node_modules/webpack/lib/loaders/LoaderRunner.js:497:30` |

##### `(anonymous)` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:647:47`)

|  Change |     Delta |            % |          Time | Samples | Caller        | Location    |
| ------: | --------: | -----------: | ------------: | ------: | ------------- | ----------- |
| removed | -634.56ms | 96.2% → 0.0% | 634.6ms → 0ms | 401 → 0 | `(anonymous)` | `<unknown>` |
| removed |  -11.08ms |  1.7% → 0.0% |  11.1ms → 0ms |   7 → 0 | `_next42`     | `<unknown>` |
| removed |   -3.16ms |  0.5% → 0.0% |   3.2ms → 0ms |   2 → 0 | `_next1`      | `<unknown>` |
| removed |   -3.16ms |  0.5% → 0.0% |   3.2ms → 0ms |   2 → 0 | `_next2`      | `<unknown>` |
| removed |   -3.16ms |  0.5% → 0.0% |   3.2ms → 0ms |   2 → 0 | `_next20`     | `<unknown>` |

##### `walkStatements` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:3062:16`)

|  Change |     Delta |             % |          Time | Samples | Caller               | Location                                                             |
| ------: | --------: | ------------: | ------------: | ------: | -------------------- | -------------------------------------------------------------------- |
| removed | -610.83ms | 100.0% → 0.0% | 610.8ms → 0ms | 386 → 0 | `parse`              | `../node_modules/webpack/lib/javascript/JavascriptParser.js:6335:7`  |
| removed | -515.88ms |  84.5% → 0.0% | 515.9ms → 0ms | 326 → 0 | `walkBlockStatement` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3312:20` |
| removed | -101.28ms |  16.6% → 0.0% | 101.3ms → 0ms |  64 → 0 | `walkSwitchCases`    | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4259:17` |
| removed |  -52.22ms |   8.5% → 0.0% |  52.2ms → 0ms |  33 → 0 | `walkForStatement`   | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3538:18` |
| removed |   -1.58ms |   0.3% → 0.0% |   1.6ms → 0ms |   1 → 0 | `walkForInStatement` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3575:20` |

##### `walkStatement` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:3216:15`)

|  Change |     Delta |             % |          Time | Samples | Caller                        | Location                                                             |
| ------: | --------: | ------------: | ------------: | ------: | ----------------------------- | -------------------------------------------------------------------- |
| removed | -609.25ms | 100.0% → 0.0% | 609.2ms → 0ms | 385 → 0 | `walkStatements`              | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3062:16` |
| removed | -495.31ms |  81.3% → 0.0% | 495.3ms → 0ms | 313 → 0 | `walkFunctionDeclaration`     | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3662:25` |
| removed | -261.11ms |  42.9% → 0.0% | 261.1ms → 0ms | 165 → 0 | `walkNestedStatement`         | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3301:21` |
| removed |  -47.47ms |   7.8% → 0.0% |  47.5ms → 0ms |  30 → 0 | `walkArrowFunctionExpression` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4631:29` |
| removed |  -47.47ms |   7.8% → 0.0% |  47.5ms → 0ms |  30 → 0 | `walkFunctionExpression`      | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4595:24` |

##### `walkBlockStatement` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:3312:20`)

|  Change |     Delta |             % |          Time | Samples | Caller          | Location                                                             |
| ------: | --------: | ------------: | ------------: | ------: | --------------- | -------------------------------------------------------------------- |
| removed | -531.70ms | 100.0% → 0.0% | 531.7ms → 0ms | 336 → 0 | `walkStatement` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3216:15` |

##### `walkFunctionDeclaration` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:3662:25`)

|  Change |     Delta |             % |          Time | Samples | Caller          | Location                                                             |
| ------: | --------: | ------------: | ------------: | ------: | --------------- | -------------------------------------------------------------------- |
| removed | -522.21ms | 100.0% → 0.0% | 522.2ms → 0ms | 330 → 0 | `walkStatement` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3216:15` |

##### `walkIfStatement` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:3356:17`)

|  Change |     Delta |             % |          Time | Samples | Caller          | Location                                                             |
| ------: | --------: | ------------: | ------------: | ------: | --------------- | -------------------------------------------------------------------- |
| removed | -313.33ms | 100.0% → 0.0% | 313.3ms → 0ms | 198 → 0 | `walkStatement` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3216:15` |

##### `_parse` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:7598:15`)

|  Change |     Delta |            % |          Time | Samples | Caller                    | Location                                                                    |
| ------: | --------: | -----------: | ------------: | ------: | ------------------------- | --------------------------------------------------------------------------- |
| removed | -259.52ms | 85.4% → 0.0% | 259.5ms → 0ms | 164 → 0 | `parse`                   | `../node_modules/webpack/lib/javascript/JavascriptParser.js:6335:7`         |
| removed |  -42.73ms | 14.1% → 0.0% |  42.7ms → 0ms |  27 → 0 | `_analyseModule`          | `../node_modules/webpack/lib/optimize/ConcatenatedModule.js:3091:16`        |
| removed |   -1.58ms |  0.5% → 0.0% |   1.6ms → 0ms |   1 → 0 | `_getRenamedInlineModule` | `../node_modules/webpack/lib/javascript/JavascriptModulesPlugin.js:2298:25` |

##### `internalParse` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:7634:25`)

|  Change |     Delta |             % |          Time | Samples | Caller   | Location                                                             |
| ------: | --------: | ------------: | ------------: | ------: | -------- | -------------------------------------------------------------------- |
| removed | -303.83ms | 100.0% → 0.0% | 303.8ms → 0ms | 192 → 0 | `_parse` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:7598:15` |

##### `parse` (`../node_modules/webpack/lib/javascript/syntax-parser.js:1553:14`)

|  Change |     Delta |             % |          Time | Samples | Caller          | Location                                                             |
| ------: | --------: | ------------: | ------------: | ------: | --------------- | -------------------------------------------------------------------- |
| removed | -303.83ms | 100.0% → 0.0% | 303.8ms → 0ms | 192 → 0 | `internalParse` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:7634:25` |

##### `parse` (`../node_modules/webpack/lib/javascript/syntax-parser.js:13234:7`)

|  Change |     Delta |             % |          Time | Samples | Caller  | Location                                                          |
| ------: | --------: | ------------: | ------------: | ------: | ------- | ----------------------------------------------------------------- |
| removed | -300.67ms | 100.0% → 0.0% | 300.7ms → 0ms | 190 → 0 | `parse` | `../node_modules/webpack/lib/javascript/syntax-parser.js:1553:14` |

##### `(anonymous)` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:636:6`)

|  Change |     Delta |            % |          Time | Samples | Caller                      | Location                                                                      |
| ------: | --------: | -----------: | ------------: | ------: | --------------------------- | ----------------------------------------------------------------------------- |
| removed | -177.23ms | 60.9% → 0.0% | 177.2ms → 0ms | 112 → 0 | `processTicksAndRejections` | `node:internal/process/task_queues:72:35`                                     |
| removed |  -52.22ms | 17.9% → 0.0% |  52.2ms → 0ms |  33 → 0 | `(anonymous)`               | `../node_modules/webpack/lib/optimize/FlagDependencyExportsPlugin.js:553:9`   |
| removed |  -25.32ms |  8.7% → 0.0% |  25.3ms → 0ms |  16 → 0 | `cb`                        | `../node_modules/webpack/lib/externals/ExternalModuleFactoryPlugin.js:377:18` |
| removed |  -17.41ms |  6.0% → 0.0% |  17.4ms → 0ms |  11 → 0 | `applyCreateData`           | `../node_modules/webpack/lib/module/NormalModuleFactory.js:1070:31`           |
| removed |   -9.49ms |  3.3% → 0.0% |   9.5ms → 0ms |   6 → 0 | `(anonymous)`               | `../node_modules/webpack/lib/optimize/SideEffectsFlagPlugin.js:387:8`         |

##### `walkExpression` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:7231:16`)

|  Change |     Delta |            % |          Time | Samples | Caller                     | Location                                                             |
| ------: | --------: | -----------: | ------------: | ------: | -------------------------- | -------------------------------------------------------------------- |
| removed | -185.15ms | 52.9% → 0.0% | 185.1ms → 0ms | 117 → 0 | `walkExpressionStatement`  | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3327:25` |
| removed | -147.17ms | 42.1% → 0.0% | 147.2ms → 0ms |  93 → 0 | `walkExpressions`          | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4391:17` |
| removed |  -72.79ms | 20.8% → 0.0% |  72.8ms → 0ms |  46 → 0 | `walkTerminatingStatement` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3444:26` |
| removed |  -64.88ms | 18.6% → 0.0% |  64.9ms → 0ms |  41 → 0 | `walkLeftRightExpression`  | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4961:25` |
| removed |  -58.55ms | 16.7% → 0.0% |  58.6ms → 0ms |  37 → 0 | `walkVariableDeclaration`  | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4197:25` |

##### `walkNestedStatement` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:3301:21`)

|  Change |     Delta |            % |          Time | Samples | Caller                 | Location                                                             |
| ------: | --------: | -----------: | ------------: | ------: | ---------------------- | -------------------------------------------------------------------- |
| removed | -243.70ms | 93.3% → 0.0% | 243.7ms → 0ms | 154 → 0 | `walkIfStatement`      | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3356:17` |
| removed |  -39.56ms | 15.2% → 0.0% |  39.6ms → 0ms |  25 → 0 | `walkLabeledStatement` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3401:22` |
| removed |  -15.82ms |  6.1% → 0.0% |  15.8ms → 0ms |  10 → 0 | `walkDoWhileStatement` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3526:22` |
| removed |  -12.66ms |  4.8% → 0.0% |  12.7ms → 0ms |   8 → 0 | `walkWhileStatement`   | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3514:20` |
| removed |   -9.49ms |  3.6% → 0.0% |   9.5ms → 0ms |   6 → 0 | `walkForInStatement`   | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3575:20` |

##### `walkCallExpression` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:5295:20`)

|  Change |     Delta |             % |          Time | Samples | Caller           | Location                                                             |
| ------: | --------: | ------------: | ------------: | ------: | ---------------- | -------------------------------------------------------------------- |
| removed | -188.31ms | 100.0% → 0.0% | 188.3ms → 0ms | 119 → 0 | `walkExpression` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4404:16` |

##### `walkExpressionStatement` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:3327:25`)

|  Change |     Delta |             % |          Time | Samples | Caller          | Location                                                             |
| ------: | --------: | ------------: | ------------: | ------: | --------------- | -------------------------------------------------------------------- |
| removed | -186.73ms | 100.0% → 0.0% | 186.7ms → 0ms | 118 → 0 | `walkStatement` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3216:15` |

##### `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)

| Change |    Delta |           % |           Time | Samples | Caller         | Location                                  |
| -----: | -------: | ----------: | -------------: | ------: | -------------- | ----------------------------------------- |
| -80.3% | -26.68ms | 3.0% → 0.7% | 33.2ms → 6.6ms |  21 → 8 | `runNextTicks` | `node:internal/process/task_queues:63:22` |

##### `processResource` (`../node_modules/webpack/lib/module/NormalModule.js:1572:22`)

|  Change |    Delta |           % |           Time | Samples | Caller            | Location                                                              |
| ------: | -------: | ----------: | -------------: | ------: | ----------------- | --------------------------------------------------------------------- |
| +279.6% | +26.55ms | 0.8% → 3.3% | 9.5ms → 36.0ms |  6 → 44 | `runMicrotasks`   | `<unknown>`                                                           |
|  -27.5% |  -2.18ms | 0.6% → 0.5% |  7.9ms → 5.7ms |   5 → 7 | `processResource` | `../node_modules/webpack/lib/loaders/LoaderRunner.js:538:25 → 617:25` |

##### `iterateNormalLoaders` (`../node_modules/webpack/lib/loaders/LoaderRunner.js:551:30`)

|  Change |     Delta |             % |          Time |     Samples | Caller        | Location                                                              |
| ------: | --------: | ------------: | ------------: | ----------: | ------------- | --------------------------------------------------------------------- |
|  -13.4% | -167.87ms | 95.0% → 94.2% | 1.25s → 1.08s | 791 → 1,323 | `(anonymous)` | `../node_modules/webpack/lib/loaders/LoaderRunner.js:548:55 → 627:55` |
|     new |  +88.48ms |   0.0% → 7.7% |  0ms → 88.5ms |     0 → 108 | `(anonymous)` | `../node_modules/webpack/lib/loaders/LoaderRunner.js:601:50`          |
| removed |  -77.54ms |   5.9% → 0.0% |  77.5ms → 0ms |      49 → 0 | `(anonymous)` | `../node_modules/webpack/lib/loaders/LoaderRunner.js:523:50`          |
|  -74.1% |   -2.35ms |   0.2% → 0.1% | 3.2ms → 0.8ms |       2 → 1 | `(anonymous)` | `../node_modules/webpack/lib/loaders/LoaderRunner.js:596:5 → 676:5`   |

##### `(anonymous)` (`../node_modules/webpack/lib/loaders/LoaderRunner.js:627:55`)

| Change |     Delta |      % |          Time |     Samples | Caller            | Location                                                               |
| -----: | --------: | -----: | ------------: | ----------: | ----------------- | ---------------------------------------------------------------------- |
| -13.3% | -167.05ms | 100.0% | 1.25s → 1.08s | 791 → 1,324 | `processResource` | `../node_modules/webpack/lib/module/NormalModule.js:1531:22 → 1572:22` |

##### `walkExpressions` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:4391:17`)

|  Change |    Delta |            % |         Time | Samples | Caller                   | Location                                                                                |
| ------: | -------: | -----------: | -----------: | ------: | ------------------------ | --------------------------------------------------------------------------------------- |
| removed | -90.20ms | 61.3% → 0.0% | 90.2ms → 0ms |  57 → 0 | `walkCallExpression`     | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5295:20`                    |
| removed | -55.39ms | 37.6% → 0.0% | 55.4ms → 0ms |  35 → 0 | `walkSequenceExpression` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4659:24`                    |
| removed | -20.57ms | 14.0% → 0.0% | 20.6ms → 0ms |  13 → 0 | `(anonymous)`            | `../node_modules/webpack/lib/dependencies/esm/ESMImportDependencyParserPlugin.js:604:5` |
| removed |  -6.33ms |  4.3% → 0.0% |  6.3ms → 0ms |   4 → 0 | `walkArrayExpression`    | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4536:21`                    |
| removed |  -1.58ms |  1.1% → 0.0% |  1.6ms → 0ms |   1 → 0 | `walkNewExpression`      | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5116:19`                    |

##### `(anonymous)` (`node:internal/modules/cjs/loader:1437:36`)

| Change |     Delta |      % |              Time |   Samples | Caller    | Location                               |
| -----: | --------: | -----: | ----------------: | --------: | --------- | -------------------------------------- |
| -19.7% | -165.94ms | 100.0% | 843.4ms → 677.5ms | 533 → 827 | `require` | `node:internal/modules/helpers:134:19` |

##### `require` (`node:internal/modules/helpers:134:19`)

| Change |    Delta |             % |              Time |   Samples | Caller                        | Location                                                              |
| -----: | -------: | ------------: | ----------------: | --------: | ----------------------------- | --------------------------------------------------------------------- |
| -42.0% | -55.15ms | 15.6% → 11.2% |  131.3ms → 76.2ms |   83 → 93 | `postProcessHtml`             | `../node_modules/html-webpack-plugin/index.js:817:18`                 |
| -41.3% | -53.57ms | 15.4% → 11.2% |  129.8ms → 76.2ms |   82 → 93 | `(anonymous)`                 | `../node_modules/html-minifier-terser/src/htmlminifier.js:1:1`        |
| -19.5% | -52.68ms | 32.1% → 32.2% | 270.6ms → 217.9ms | 171 → 266 | `(anonymous)`                 | `../node_modules/@babel/preset-env/lib/index.js:1:1`                  |
| -18.1% | -50.00ms | 32.8% → 33.5% | 276.9ms → 226.9ms | 175 → 277 | `Object.defineProperty.value` | `../node_modules/@babel/core/lib/errors/rewrite-stack-trace.js:54:41` |
| -23.1% | -47.61ms | 24.4% → 23.3% | 205.7ms → 158.1ms | 130 → 193 | `(anonymous)`                 | `../node_modules/@babel/preset-env/lib/available-plugins.js:1:1`      |

##### `traceSync` (`node:diagnostics_channel:320:12`)

| Change |     Delta |      % |              Time |   Samples | Caller           | Location                                  |
| -----: | --------: | -----: | ----------------: | --------: | ---------------- | ----------------------------------------- |
| -19.7% | -165.94ms | 100.0% | 843.4ms → 677.5ms | 533 → 827 | `wrapModuleLoad` | `node:internal/modules/cjs/loader:228:24` |

##### `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`)

| Change |     Delta |      % |              Time |   Samples | Caller        | Location                                   |
| -----: | --------: | -----: | ----------------: | --------: | ------------- | ------------------------------------------ |
| -19.7% | -165.94ms | 100.0% | 843.4ms → 677.5ms | 533 → 827 | `(anonymous)` | `node:internal/modules/cjs/loader:1437:36` |

##### `(anonymous)` (`node:internal/modules/cjs/loader:1152:24`)

| Change |     Delta |      % |              Time |   Samples | Caller      | Location                          |
| -----: | --------: | -----: | ----------------: | --------: | ----------- | --------------------------------- |
| -19.6% | -165.17ms | 100.0% | 841.9ms → 676.7ms | 532 → 826 | `traceSync` | `node:diagnostics_channel:320:12` |

##### `(anonymous)` (`node:internal/modules/cjs/loader:1785:37`)

| Change |     Delta |      % |              Time |   Samples | Caller        | Location                                   |
| -----: | --------: | -----: | ----------------: | --------: | ------------- | ------------------------------------------ |
| -20.1% | -165.14ms | 100.0% | 819.7ms → 654.6ms | 518 → 799 | `(anonymous)` | `node:internal/modules/cjs/loader:1414:33` |

##### `(anonymous)` (`node:internal/modules/cjs/loader:1414:33`)

| Change |     Delta |      % |              Time |   Samples | Caller        | Location                                   |
| -----: | --------: | -----: | ----------------: | --------: | ------------- | ------------------------------------------ |
| -20.0% | -164.26ms | 100.0% | 821.3ms → 657.0ms | 519 → 802 | `(anonymous)` | `node:internal/modules/cjs/loader:1152:24` |

##### `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`)

| Change |     Delta |      % |              Time |   Samples | Caller        | Location                                   |
| -----: | --------: | -----: | ----------------: | --------: | ------------- | ------------------------------------------ |
| -19.9% | -159.97ms | 100.0% | 803.9ms → 643.9ms | 508 → 786 | `(anonymous)` | `node:internal/modules/cjs/loader:1785:37` |

##### `wrapSafe` (`node:internal/modules/cjs/loader:1578:18`)

| Change |    Delta |      % |              Time |   Samples | Caller        | Location                                   |
| -----: | -------: | -----: | ----------------: | --------: | ------------- | ------------------------------------------ |
| -21.7% | -76.75ms | 100.0% | 354.5ms → 277.7ms | 224 → 339 | `(anonymous)` | `node:internal/modules/cjs/loader:1638:37` |

##### `resume_` (`node:internal/streams/readable:1254:17`)

| Change |    Delta |      % |              Time |   Samples | Caller                      | Location                                  |
| -----: | -------: | -----: | ----------------: | --------: | --------------------------- | ----------------------------------------- |
| -16.7% | -50.69ms | 100.0% | 303.8ms → 253.1ms | 192 → 309 | `processTicksAndRejections` | `node:internal/process/task_queues:72:35` |

##### `flow` (`node:internal/streams/readable:1280:14`)

| Change |    Delta |      % |              Time |   Samples | Caller    | Location                                 |
| -----: | -------: | -----: | ----------------: | --------: | --------- | ---------------------------------------- |
| -16.4% | -49.16ms | 100.0% | 300.7ms → 251.5ms | 190 → 307 | `resume_` | `node:internal/streams/readable:1254:17` |

##### `Readable.read` (`node:internal/streams/readable:647:35`)

| Change |    Delta |              % |              Time |   Samples | Caller                      | Location                                  |
| -----: | -------: | -------------: | ----------------: | --------: | --------------------------- | ----------------------------------------- |
| -16.2% | -45.03ms | 100.0% → 99.3% | 278.5ms → 233.5ms | 176 → 285 | `flow`                      | `node:internal/streams/readable:1280:14`  |
|    new |  +0.82ms |    0.0% → 0.3% |       0ms → 0.8ms |     0 → 1 | `processTicksAndRejections` | `node:internal/process/task_queues:72:35` |
|    new |  +0.82ms |    0.0% → 0.3% |       0ms → 0.8ms |     0 → 1 | `resume_`                   | `node:internal/streams/readable:1254:17`  |

##### `(anonymous)` (`node:fs:187:10`)

| Change |   Delta |           % |          Time | Samples | Caller        | Location                    |
| -----: | ------: | ----------: | ------------: | ------: | ------------- | --------------------------- |
| -48.2% | -0.76ms | 1.2% → 0.9% | 1.6ms → 0.8ms |       1 | `(anonymous)` | `node:internal/util:558:18` |

##### `(anonymous)` (`node:internal/modules/cjs/loader:665:28`)

|  Change |    Delta |              % |             Time |  Samples | Caller               | Location                                   |
| ------: | -------: | -------------: | ---------------: | -------: | -------------------- | ------------------------------------------ |
|  -24.8% | -28.68ms | 98.6% → 100.0% | 115.5ms → 86.8ms | 73 → 106 | `(anonymous)`        | `node:internal/modules/cjs/loader:1282:35` |
| removed |  -1.58ms |    1.4% → 0.0% |      1.6ms → 0ms |    1 → 0 | `defaultResolveImpl` | `node:internal/modules/cjs/loader:1007:30` |

##### `(anonymous)` (`node:internal/fs/streams:423:48`)

| Change |    Delta |      % |            Time | Samples | Caller    | Location         |
| -----: | -------: | -----: | --------------: | ------: | --------- | ---------------- |
| -45.7% | -29.65ms | 100.0% | 64.9ms → 35.2ms | 41 → 43 | `wrapper` | `node:fs:812:19` |

##### `onwrite` (`node:internal/streams/writable:615:17`)

| Change |    Delta |             % |            Time | Samples | Caller        | Location                          |
| -----: | -------: | ------------: | --------------: | ------: | ------------- | --------------------------------- |
| -43.9% | -25.02ms | 65.5% → 54.2% | 57.0ms → 32.0ms | 36 → 39 | `(anonymous)` | `node:internal/fs/streams:482:52` |
| -10.1% |  -3.03ms | 34.5% → 45.8% | 30.1ms → 27.0ms | 19 → 33 | `(anonymous)` | `node:internal/fs/streams:510:48` |

##### `runNextTicks` (`node:internal/process/task_queues:63:22`)

| Change |    Delta |      % |           Time | Samples | Caller             | Location                      |
| -----: | -------: | -----: | -------------: | ------: | ------------------ | ----------------------------- |
| -80.3% | -26.68ms | 100.0% | 33.2ms → 6.6ms |  21 → 8 | `processImmediate` | `node:internal/timers:437:28` |

##### `runMicrotasks` (`<unknown>`)

| Change |     Delta |      % |              Time |   Samples | Caller                      | Location                                  |
| -----: | --------: | -----: | ----------------: | --------: | --------------------------- | ----------------------------------------- |
| -27.3% | -121.83ms | 100.0% | 446.3ms → 324.4ms | 282 → 396 | `processTicksAndRejections` | `node:internal/process/task_queues:72:35` |

##### `_next0` (`<unknown>`)

| Change |     Delta |              % |             Time |  Samples | Caller        | Location    |
| -----: | --------: | -------------: | ---------------: | -------: | ------------- | ----------- |
| -62.7% | -131.06ms | 100.0% → 44.8% | 208.9ms → 77.8ms | 132 → 95 | `(anonymous)` | `<unknown>` |
|    new | +103.22ms |   0.0% → 59.4% |    0ms → 103.2ms |  0 → 126 | `_resume`     | `<unknown>` |

##### `compileFunctionForCJSLoader` (`<unknown>`)

| Change |    Delta |      % |            Time | Samples | Caller     | Location                                   |
| -----: | -------: | -----: | --------------: | ------: | ---------- | ------------------------------------------ |
| -33.6% | -28.16ms | 100.0% | 83.9ms → 55.7ms | 53 → 68 | `wrapSafe` | `node:internal/modules/cjs/loader:1578:18` |

##### `get SubtleCrypto` (`<unknown>`)

|  Change |    Delta |             % |         Time | Samples | Caller                      | Location                                              |
| ------: | -------: | ------------: | -----------: | ------: | --------------------------- | ----------------------------------------------------- |
| removed | -22.15ms | 100.0% → 0.0% | 22.2ms → 0ms |  14 → 0 | `evaluateCompilationResult` | `../node_modules/html-webpack-plugin/index.js:618:28` |

##### `stat` (`<unknown>`)

| Change |    Delta |      % |           Time | Samples | Caller | Location          |
| -----: | -------: | -----: | -------------: | ------: | ------ | ----------------- |
| -67.6% | -17.13ms | 100.0% | 25.3ms → 8.2ms | 16 → 10 | `stat` | `node:fs:1654:14` |

##### `internalModuleStat` (`<unknown>`)

| Change |    Delta |      % |            Time | Samples | Caller | Location                                  |
| -----: | -------: | -----: | --------------: | ------: | ------ | ----------------------------------------- |
| -28.8% | -14.59ms | 100.0% | 50.6ms → 36.0ms | 32 → 44 | `stat` | `node:internal/modules/cjs/loader:249:14` |

##### `_next20` (`<unknown>`)

|  Change |    Delta |             % |         Time | Samples | Caller        | Location    |
| ------: | -------: | ------------: | -----------: | ------: | ------------- | ----------- |
| removed | -14.24ms | 100.0% → 0.0% | 14.2ms → 0ms |   9 → 0 | `(anonymous)` | `<unknown>` |

##### `hrtime` (`<unknown>`)

| Change |    Delta |      % |           Time | Samples | Caller   | Location                                 |
| -----: | -------: | -----: | -------------: | ------: | -------- | ---------------------------------------- |
| -58.6% | -13.91ms | 100.0% | 23.7ms → 9.8ms | 15 → 12 | `hrtime` | `node:internal/process/per_thread:81:16` |

##### `runInContext` (`<unknown>`)

| Change |    Delta |      % |            Time | Samples | Caller         | Location         |
| -----: | -------: | -----: | --------------: | ------: | -------------- | ---------------- |
| -42.5% | -12.10ms | 100.0% | 28.5ms → 16.4ms | 18 → 20 | `runInContext` | `node:vm:140:15` |

##### `_next42` (`<unknown>`)

|  Change |    Delta |             % |         Time | Samples | Caller    | Location    |
| ------: | -------: | ------------: | -----------: | ------: | --------- | ----------- |
| removed | -11.08ms | 100.0% → 0.0% | 11.1ms → 0ms |   7 → 0 | `_next20` | `<unknown>` |

##### `readlink` (`<unknown>`)

| Change |    Delta |      % |           Time | Samples | Caller     | Location          |
| -----: | -------: | -----: | -------------: | ------: | ---------- | ----------------- |
| -62.3% | -10.85ms | 100.0% | 17.4ms → 6.6ms |  11 → 8 | `readlink` | `node:fs:1767:18` |

##### `lstat` (`<unknown>`)

| Change |   Delta |      % |           Time | Samples | Caller         | Location          |
| -----: | ------: | -----: | -------------: | ------: | -------------- | ----------------- |
| -52.5% | -9.98ms | 100.0% | 19.0ms → 9.0ms | 12 → 11 | `realpathSync` | `node:fs:2710:22` |

##### `_next1` (`<unknown>`)

| Change |    Delta |              % |            Time | Samples | Caller        | Location    |
| -----: | -------: | -------------: | --------------: | ------: | ------------- | ----------- |
| -37.0% | -13.46ms | 100.0% → 84.8% | 36.4ms → 22.9ms | 23 → 28 | `(anonymous)` | `<unknown>` |
|    new |  +4.10ms |   0.0% → 15.2% |     0ms → 4.1ms |   0 → 5 | `_resume`     | `<unknown>` |

##### `readFileUtf8` (`<unknown>`)

| Change |   Delta |      % |            Time | Samples | Caller         | Location         |
| -----: | ------: | -----: | --------------: | ------: | -------------- | ---------------- |
| -14.8% | -7.27ms | 100.0% | 49.1ms → 41.8ms | 31 → 51 | `readFileSync` | `node:fs:434:22` |

##### `_next3` (`<unknown>`)

| Change |   Delta |              % |            Time | Samples | Caller        | Location    |
| -----: | ------: | -------------: | --------------: | ------: | ------------- | ----------- |
| -13.7% | -7.81ms | 100.0% → 98.4% | 57.0ms → 49.2ms | 36 → 60 | `(anonymous)` | `<unknown>` |
|    new | +0.82ms |    0.0% → 1.6% |     0ms → 0.8ms |   0 → 1 | `_resume`     | `<unknown>` |

##### `writeBuffer` (`<unknown>`)

| Change |   Delta |      % |           Time | Samples | Caller  | Location         |
| -----: | ------: | -----: | -------------: | ------: | ------- | ---------------- |
| -54.7% | -6.92ms | 100.0% | 12.7ms → 5.7ms |   8 → 7 | `write` | `node:fs:811:15` |

##### `writeBuffers` (`<unknown>`)

| Change |   Delta |      % |            Time | Samples | Caller   | Location         |
| -----: | ------: | -----: | --------------: | ------: | -------- | ---------------- |
| -18.3% | -5.49ms | 100.0% | 30.1ms → 24.6ms | 19 → 30 | `writev` | `node:fs:940:16` |

##### `close` (`<unknown>`)

|  Change |   Delta |             % |        Time | Samples | Caller  | Location                              |
| ------: | ------: | ------------: | ----------: | ------: | ------- | ------------------------------------- |
| removed | -4.75ms | 100.0% → 0.0% | 4.7ms → 0ms |   3 → 0 | `close` | `node:internal/fs/read/context:112:8` |

##### `read` (`<unknown>`)

| Change |   Delta |      % |          Time | Samples | Caller | Location                             |
| -----: | ------: | -----: | ------------: | ------: | ------ | ------------------------------------ |
| -58.6% | -4.64ms | 100.0% | 7.9ms → 3.3ms |   5 → 4 | `read` | `node:internal/fs/read/context:85:7` |

##### `(anonymous)` (`<unknown>`)

|  Change |     Delta |            % |          Time | Samples | Caller               | Location                                                             |
| ------: | --------: | -----------: | ------------: | ------: | -------------------- | -------------------------------------------------------------------- |
|     new | +336.71ms | 0.0% → 22.1% | 0ms → 336.7ms | 0 → 411 | `args.<computed>`    | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:709:18`        |
| removed | -289.59ms | 17.5% → 0.0% | 289.6ms → 0ms | 183 → 0 | `(anonymous)`        | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:636:6`         |
| removed | -223.13ms | 13.5% → 0.0% | 223.1ms → 0ms | 141 → 0 | `evaluateExpression` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:6194:20` |
|     new | +194.98ms | 0.0% → 12.8% | 0ms → 195.0ms | 0 → 238 | `_evaluateNode`      | `../node_modules/webpack/lib/javascript/JavascriptParser.js:8552:15` |
|     new | +155.66ms | 0.0% → 10.2% | 0ms → 155.7ms | 0 → 190 | `_callNode`          | `../node_modules/webpack/lib/javascript/JavascriptParser.js:6491:11` |

#### Callees

Callees with the largest change in contribution to each function's total time. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `(anonymous)` (`../node_modules/webpack/lib/loaders/LoaderRunner.js:1002:56`)

| Change |     Delta |             % |          Time |   Samples | Callee        | Location                                                    |
| -----: | --------: | ------------: | ------------: | --------: | ------------- | ----------------------------------------------------------- |
|    new | +879.04ms | 0.0% → 100.0% | 0ms → 879.0ms | 0 → 1,073 | `(anonymous)` | `../node_modules/webpack/lib/module/NormalModule.js:1652:4` |

##### `_parseAndWalk` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:8729:15`)

| Change |     Delta |            % |          Time | Samples | Callee                   | Location                                                              |
| -----: | --------: | -----------: | ------------: | ------: | ------------------------ | --------------------------------------------------------------------- |
|    new | +593.13ms | 0.0% → 69.2% | 0ms → 593.1ms | 0 → 724 | `_walkStatementsNode`    | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4933:21`  |
|    new | +197.44ms | 0.0% → 23.0% | 0ms → 197.4ms | 0 → 241 | `_parseTree`             | `../node_modules/webpack/lib/javascript/JavascriptParser.js:10153:19` |
|    new |  +28.67ms |  0.0% → 3.3% |  0ms → 28.7ms |  0 → 35 | `_preWalkScope`          | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3802:15`  |
|    new |   +9.83ms |  0.0% → 1.1% |   0ms → 9.8ms |  0 → 12 | `CALL_DELEGATE`          | `../node_modules/tapable/lib/Hook.js:148:23`                          |
|    new |   +8.19ms |  0.0% → 1.0% |   0ms → 8.2ms |  0 → 10 | `_blockPreWalkScopeNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4410:24`  |

##### `(anonymous)` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47`)

| Change |     Delta |            % |          Time | Samples | Callee        | Location                                                            |
| -----: | --------: | -----------: | ------------: | ------: | ------------- | ------------------------------------------------------------------- |
|    new | +164.67ms | 0.0% → 24.0% | 0ms → 164.7ms | 0 → 201 | `begin`       | `../node_modules/chrome-trace-event/dist/trace-event.js:114:10`     |
|    new | +140.09ms | 0.0% → 20.4% | 0ms → 140.1ms | 0 → 171 | `end`         | `../node_modules/chrome-trace-event/dist/trace-event.js:117:8`      |
|    new |  +64.72ms |  0.0% → 9.4% |  0ms → 64.7ms |  0 → 79 | `(anonymous)` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:2648:5` |
|    new |  +57.35ms |  0.0% → 8.3% |  0ms → 57.3ms |  0 → 70 | `(anonymous)` | `../node_modules/webpack/lib/javascript/ConstPlugin.js:429:7`       |
|    new |  +48.34ms |  0.0% → 7.0% |  0ms → 48.3ms |  0 → 59 | `(anonymous)` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:2587:5` |

##### `_walkStatementNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:4959:20`)

| Change |     Delta |            % |          Time | Samples | Callee                     | Location                                                             |
| -----: | --------: | -----------: | ------------: | ------: | -------------------------- | -------------------------------------------------------------------- |
|    new | +566.91ms | 0.0% → 95.6% | 0ms → 566.9ms | 0 → 692 | `_walkStatementOfTypeNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4980:26` |
|    new | +148.28ms | 0.0% → 25.0% | 0ms → 148.3ms | 0 → 181 | `(anonymous)`              | `<unknown>`                                                          |
|    new |   +5.73ms |  0.0% → 1.0% |   0ms → 5.7ms |   0 → 7 | `CALL_DELEGATE`            | `../node_modules/tapable/lib/Hook.js:148:23`                         |
|    new |   +0.82ms |  0.0% → 0.1% |   0ms → 0.8ms |   0 → 1 | `_walkFunctionNode`        | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5924:19` |

##### `_walkStatementsNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:4933:21`)

| Change |     Delta |             % |          Time | Samples | Callee               | Location                                                             |
| -----: | --------: | ------------: | ------------: | ------: | -------------------- | -------------------------------------------------------------------- |
|    new | +593.13ms | 0.0% → 100.0% | 0ms → 593.1ms | 0 → 724 | `_walkStatementNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4959:20` |
|    new |   +4.92ms |   0.0% → 0.8% |   0ms → 4.9ms |   0 → 6 | `fieldCount`         | `../node_modules/webpack/lib/javascript/syntax-parser.js:18090:12`   |

##### `_walkStatementOfTypeNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:4980:26`)

| Change |     Delta |            % |          Time | Samples | Callee                         | Location                                                             |
| -----: | --------: | -----------: | ------------: | ------: | ------------------------------ | -------------------------------------------------------------------- |
|    new | +511.20ms | 0.0% → 90.2% | 0ms → 511.2ms | 0 → 624 | `_walkBlockStatementNode`      | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5053:25` |
|    new | +485.81ms | 0.0% → 85.7% | 0ms → 485.8ms | 0 → 593 | `_walkFunctionNode`            | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5924:19` |
|    new | +279.36ms | 0.0% → 49.3% | 0ms → 279.4ms | 0 → 341 | `_walkIfStatementNode`         | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5249:22` |
|    new | +176.96ms | 0.0% → 31.2% | 0ms → 177.0ms | 0 → 216 | `_walkExpressionNode`          | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5313:21` |
|    new | +134.36ms | 0.0% → 23.7% | 0ms → 134.4ms | 0 → 164 | `_walkVariableDeclarationNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5654:30` |

##### `_walkFunctionNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:5924:19`)

| Change |     Delta |            % |          Time | Samples | Callee                | Location                                                             |
| -----: | --------: | -----------: | ------------: | ------: | --------------------- | -------------------------------------------------------------------- |
|    new | +509.57ms | 0.0% → 96.6% | 0ms → 509.6ms | 0 → 622 | `_walkStatementNode`  | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4959:20` |
|    new |  +15.57ms |  0.0% → 3.0% |  0ms → 15.6ms |  0 → 19 | `_preWalkScope`       | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3802:15` |
|    new |   +8.19ms |  0.0% → 1.6% |   0ms → 8.2ms |  0 → 10 | `_walkExpressionNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5313:21` |
|    new |   +2.46ms |  0.0% → 0.5% |   0ms → 2.5ms |   0 → 3 | `_enterNameNode`      | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5972:16` |
|    new |   +0.82ms |  0.0% → 0.2% |   0ms → 0.8ms |   0 → 1 | `_detectModeNode`     | `../node_modules/webpack/lib/javascript/JavascriptParser.js:8174:17` |

##### `_walkBlockStatementNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:5053:25`)

| Change |     Delta |            % |          Time | Samples | Callee                   | Location                                                             |
| -----: | --------: | -----------: | ------------: | ------: | ------------------------ | -------------------------------------------------------------------- |
|    new | +496.46ms | 0.0% → 97.1% | 0ms → 496.5ms | 0 → 606 | `_walkStatementsNode`    | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4933:21` |
|    new |  +23.76ms |  0.0% → 4.6% |  0ms → 23.8ms |  0 → 29 | `_blockPreWalkScopeNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4410:24` |
|    new |   +0.82ms |  0.0% → 0.2% |   0ms → 0.8ms |   0 → 1 | `_enterBlockScope`       | `../node_modules/webpack/lib/javascript/JavascriptParser.js:8047:18` |

##### `fn` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:1681:10`)

| Change |     Delta |            % |          Time | Samples | Callee        | Location                                                              |
| -----: | --------: | -----------: | ------------: | ------: | ------------- | --------------------------------------------------------------------- |
|    new | +465.33ms | 0.0% → 98.3% | 0ms → 465.3ms | 0 → 568 | `callPathTap` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1615:21`  |
|    new |   +0.82ms |  0.0% → 0.2% |   0ms → 0.8ms |   0 → 1 | `(anonymous)` | `../node_modules/webpack/lib/optimize/SideEffectsFlagPlugin.js:818:8` |

##### `callPathTap` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:1615:21`)

| Change |     Delta |            % |          Time | Samples | Callee         | Location                                                             |
| -----: | --------: | -----------: | ------------: | ------: | -------------- | -------------------------------------------------------------------- |
|    new | +462.87ms | 0.0% → 99.5% | 0ms → 462.9ms | 0 → 565 | `_withNodeIds` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4003:14` |

##### `(anonymous)` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:1621:3`)

| Change |     Delta |            % |          Time | Samples | Callee        | Location                                                      |
| -----: | --------: | -----------: | ------------: | ------: | ------------- | ------------------------------------------------------------- |
|    new | +461.23ms | 0.0% → 99.6% | 0ms → 461.2ms | 0 → 563 | `(anonymous)` | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47` |

##### `_withNodeIds` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:4003:14`)

| Change |     Delta |             % |          Time | Samples | Callee        | Location                                                            |
| -----: | --------: | ------------: | ------------: | ------: | ------------- | ------------------------------------------------------------------- |
|    new | +462.87ms | 0.0% → 100.0% | 0ms → 462.9ms | 0 → 565 | `(anonymous)` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1621:3` |

##### `_walkExpressionNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:5313:21`)

| Change |     Delta |            % |          Time | Samples | Callee                           | Location                                                             |
| -----: | --------: | -----------: | ------------: | ------: | -------------------------------- | -------------------------------------------------------------------- |
|    new | +171.22ms | 0.0% → 50.2% | 0ms → 171.2ms | 0 → 209 | `_walkCallExpressionNode`        | `../node_modules/webpack/lib/javascript/JavascriptParser.js:6230:25` |
|    new | +129.44ms | 0.0% → 38.0% | 0ms → 129.4ms | 0 → 158 | `_walkFunctionNode`              | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5924:19` |
|    new | +109.78ms | 0.0% → 32.2% | 0ms → 109.8ms | 0 → 134 | `_walkLogicalExpressionNode`     | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5472:28` |
|    new |  +86.02ms | 0.0% → 25.2% |  0ms → 86.0ms | 0 → 105 | `_walkAssignmentExpressionNode`  | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5697:31` |
|    new |  +51.61ms | 0.0% → 15.1% |  0ms → 51.6ms |  0 → 63 | `_walkConditionalExpressionNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5882:32` |

##### `args.<computed>` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:709:18`)

| Change |     Delta |            % |          Time | Samples | Callee            | Location                                                       |
| -----: | --------: | -----------: | ------------: | ------: | ----------------- | -------------------------------------------------------------- |
|    new | +336.71ms | 0.0% → 99.8% | 0ms → 336.7ms | 0 → 411 | `(anonymous)`     | `<unknown>`                                                    |
|    new |  +10.65ms |  0.0% → 3.2% |  0ms → 10.7ms |  0 → 13 | `args.<computed>` | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:709:18`  |
|    new |   +1.64ms |  0.0% → 0.5% |   0ms → 1.6ms |   0 → 2 | `end`             | `../node_modules/chrome-trace-event/dist/trace-event.js:117:8` |

##### `_startQueued` (`../node_modules/webpack/lib/util/AsyncQueue.js:385:14`)

| Change |     Delta |            % |          Time | Samples | Callee             | Location                                                |
| -----: | --------: | -----------: | ------------: | ------: | ------------------ | ------------------------------------------------------- |
|    new | +300.66ms | 0.0% → 99.7% | 0ms → 300.7ms | 0 → 367 | `_startProcessing` | `../node_modules/webpack/lib/util/AsyncQueue.js:399:18` |

##### `_walkIfStatementNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:5249:22`)

| Change |     Delta |            % |          Time | Samples | Callee                     | Location                                                             |
| -----: | --------: | -----------: | ------------: | ------: | -------------------------- | -------------------------------------------------------------------- |
|    new | +220.38ms | 0.0% → 78.9% | 0ms → 220.4ms | 0 → 269 | `_walkNestedStatementNode` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5221:26` |
|    new |  +55.71ms | 0.0% → 19.9% |  0ms → 55.7ms |  0 → 68 | `_callNode`                | `../node_modules/webpack/lib/javascript/JavascriptParser.js:6491:11` |
|    new |  +44.24ms | 0.0% → 15.8% |  0ms → 44.2ms |  0 → 54 | `_walkExpressionNode`      | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5313:21` |
|    new |   +0.82ms |  0.0% → 0.3% |   0ms → 0.8ms |   0 → 1 | `field`                    | `../node_modules/webpack/lib/javascript/syntax-parser.js:18160:7`    |

##### `parseProgram` (`../node_modules/webpack/lib/javascript/syntax-parser.js:19799:22`)

| Change |     Delta |            % |          Time | Samples | Callee        | Location                                                           |
| -----: | --------: | -----------: | ------------: | ------: | ------------- | ------------------------------------------------------------------ |
|    new | +268.71ms | 0.0% → 99.7% | 0ms → 268.7ms | 0 → 328 | `parseAsGoal` | `../node_modules/webpack/lib/javascript/syntax-parser.js:19862:22` |

##### `parseAsGoal` (`../node_modules/webpack/lib/javascript/syntax-parser.js:19862:22`)

| Change |     Delta |             % |          Time | Samples | Callee          | Location                                                           |
| -----: | --------: | ------------: | ------------: | ------: | --------------- | ------------------------------------------------------------------ |
|    new | +268.71ms | 0.0% → 100.0% | 0ms → 268.7ms | 0 → 328 | `parseIntoTree` | `../node_modules/webpack/lib/javascript/syntax-parser.js:19962:23` |

##### `parseIntoTree` (`../node_modules/webpack/lib/javascript/syntax-parser.js:19962:23`)

| Change |     Delta |            % |          Time | Samples | Callee             | Location                                                           |
| -----: | --------: | -----------: | ------------: | ------: | ------------------ | ------------------------------------------------------------------ |
|    new | +260.52ms | 0.0% → 97.0% | 0ms → 260.5ms | 0 → 318 | `parse`            | `../node_modules/webpack/lib/javascript/syntax-parser.js:11022:7`  |
|    new |   +7.37ms |  0.0% → 2.7% |   0ms → 7.4ms |   0 → 9 | `WebpackParser`    | `../node_modules/webpack/lib/javascript/syntax-parser.js:4571:13`  |
|    new |   +0.82ms |  0.0% → 0.3% |   0ms → 0.8ms |   0 → 1 | `_optionsWithTree` | `../node_modules/webpack/lib/javascript/syntax-parser.js:19925:26` |

##### `parse` (`../node_modules/webpack/lib/javascript/syntax-parser.js:11022:7`)

| Change |     Delta |            % |          Time | Samples | Callee          | Location                                                           |
| -----: | --------: | -----------: | ------------: | ------: | --------------- | ------------------------------------------------------------------ |
|    new | +258.88ms | 0.0% → 99.4% | 0ms → 258.9ms | 0 → 316 | `parseTopLevel` | `../node_modules/webpack/lib/javascript/syntax-parser.js:11077:15` |
|    new |   +0.82ms |  0.0% → 0.3% |   0ms → 0.8ms |   0 → 1 | `nextToken`     | `../node_modules/webpack/lib/javascript/syntax-parser.js:8638:11`  |
|    new |   +0.82ms |  0.0% → 0.3% |   0ms → 0.8ms |   0 → 1 | `startNode`     | `../node_modules/webpack/lib/javascript/syntax-parser.js:10652:11` |

##### `utf8Write` (`node:internal/buffer:1061:39`)

| Change |   Delta |             % |            Time | Samples | Callee        | Location    |
| -----: | ------: | ------------: | --------------: | ------: | ------------- | ----------- |
|  -1.6% | -0.26ms | 24.4% → 15.4% | 15.8ms → 15.6ms | 10 → 19 | `(anonymous)` | `<unknown>` |

##### `write` (`node:buffer:635:12`)

| Change |    Delta |             % |            Time |  Samples | Callee      | Location                       |
| -----: | -------: | ------------: | --------------: | -------: | ----------- | ------------------------------ |
| +54.0% | +35.07ms | 83.7% → 96.8% | 64.9ms → 99.9ms | 41 → 122 | `utf8Write` | `node:internal/buffer:1061:39` |

##### `getNearestParentPackageJSON` (`node:internal/modules/package_json_reader:133:37`)

| Change |    Delta |             % |            Time | Samples | Callee                        | Location                                          |
| -----: | -------: | ------------: | --------------: | ------: | ----------------------------- | ------------------------------------------------- |
| +38.1% | +14.45ms | 88.9% → 95.5% | 38.0ms → 52.4ms | 24 → 64 | `getNearestParentPackageJSON` | `<unknown>`                                       |
| -48.2% |  -1.53ms |   7.4% → 3.0% |   3.2ms → 1.6ms |       2 | `deserializePackageJSON`      | `node:internal/modules/package_json_reader:42:32` |

##### `trySelf` (`node:internal/modules/cjs/loader:594:17`)

| Change |   Delta |              % |            Time | Samples | Callee                        | Location                                           |
| -----: | ------: | -------------: | --------------: | ------: | ----------------------------- | -------------------------------------------------- |
| +29.4% | +9.31ms | 100.0% → 98.0% | 31.6ms → 41.0ms | 20 → 50 | `getNearestParentPackageJSON` | `node:internal/modules/package_json_reader:133:37` |

##### `resolveExports` (`node:internal/modules/cjs/loader:636:24`)

| Change |   Delta |             % |           Time | Samples | Callee                  | Location                                   |
| -----: | ------: | ------------: | -------------: | ------: | ----------------------- | ------------------------------------------ |
| +45.0% | +3.56ms | 71.4% → 60.9% | 7.9ms → 11.5ms |  5 → 14 | `_readPackage`          | `node:internal/modules/cjs/loader:466:20`  |
|    new | +1.64ms |   0.0% → 8.7% |    0ms → 1.6ms |   0 → 2 | `packageExportsResolve` | `node:internal/modules/esm/resolve:586:31` |
| -48.2% | -1.53ms |  28.6% → 8.7% |  3.2ms → 1.6ms |       2 | `finalizeEsmResolution` | `node:internal/modules/cjs/loader:1379:31` |
|    new | +0.82ms |   0.0% → 4.3% |    0ms → 0.8ms |   0 → 1 | `pathToFileURL`         | `node:internal/url:1630:23`                |
|    new | +0.82ms |   0.0% → 4.3% |    0ms → 0.8ms |   0 → 1 | `resolve`               | `node:path:1210:10`                        |

##### `nextTick` (`node:internal/process/task_queues:113:18`)

|  Change |   Delta |             % |          Time | Samples | Callee        | Location                          |
| ------: | ------: | ------------: | ------------: | ------: | ------------- | --------------------------------- |
| removed | -3.16ms |  25.0% → 0.0% |   3.2ms → 0ms |   2 → 0 | `wrappedFn`   | `node:internal/errors:535:21`     |
|     new | +2.46ms |  0.0% → 13.6% |   0ms → 2.5ms |   0 → 3 | `isEmpty`     | `node:internal/fixed_queue:68:10` |
|     new | +1.64ms |   0.0% → 9.1% |   0ms → 1.6ms |   0 → 2 | `isEmpty`     | `node:internal/fixed_queue:96:10` |
|  +55.3% | +0.88ms | 12.5% → 13.6% | 1.6ms → 2.5ms |   1 → 3 | `push`        | `node:internal/fixed_queue:100:7` |
|     new | +0.82ms |   0.0% → 4.5% |   0ms → 0.8ms |   0 → 1 | `(anonymous)` | `node:internal/validators:460:42` |

##### `resume` (`node:internal/streams/readable:1247:16`)

|  Change |   Delta |             % |           Time | Samples | Callee     | Location                                   |
| ------: | ------: | ------------: | -------------: | ------: | ---------- | ------------------------------------------ |
| +107.1% | +6.78ms | 57.1% → 84.2% | 6.3ms → 13.1ms |  4 → 16 | `nextTick` | `node:internal/process/task_queues:113:18` |

##### `(anonymous)` (`node:internal/http2/core:1:1`)

| Change |   Delta |             % |        Time | Samples | Callee           | Location                               |
| -----: | ------: | ------------: | ----------: | ------: | ---------------- | -------------------------------------- |
|    new | +3.28ms | 0.0% → 100.0% | 0ms → 3.3ms |   0 → 4 | `requireBuiltin` | `node:internal/bootstrap/realm:421:24` |

##### `Worker` (`node:internal/worker:133:14`)

| Change |   Delta |            % |        Time | Samples | Callee           | Location    |
| -----: | ------: | -----------: | ----------: | ------: | ---------------- | ----------- |
|    new | +2.46ms | 0.0% → 75.0% | 0ms → 2.5ms |   0 → 3 | `MessageChannel` | `<unknown>` |

##### `Worker.<computed>.onexit` (`node:internal/worker:228:28`)

| Change |   Delta |            % |        Time | Samples | Callee        | Location                      |
| -----: | ------: | -----------: | ----------: | ------: | ------------- | ----------------------------- |
|    new | +2.46ms | 0.0% → 75.0% | 0ms → 2.5ms |   0 → 3 | `(anonymous)` | `node:internal/worker:300:12` |

##### `getOptions` (`node:internal/fs/utils:320:20`)

| Change |   Delta |            % |        Time | Samples | Callee           | Location                        |
| -----: | ------: | -----------: | ----------: | ------: | ---------------- | ------------------------------- |
|    new | +1.64ms | 0.0% → 50.0% | 0ms → 1.6ms |   0 → 2 | `isEncoding`     | `node:buffer:572:40`            |
|    new | +0.82ms | 0.0% → 25.0% | 0ms → 0.8ms |   0 → 1 | `assertEncoding` | `node:internal/fs/utils:154:24` |

##### `pipeOnDrainFunctionResult` (`node:internal/streams/readable:1070:44`)

| Change |   Delta |              % |            Time | Samples | Callee            | Location                                 |
| -----: | ------: | -------------: | --------------: | ------: | ----------------- | ---------------------------------------- |
|    new | +0.82ms |    0.0% → 4.8% |     0ms → 0.8ms |   0 → 1 | `resume`          | `node:internal/streams/readable:1247:16` |
|  +3.5% | +0.50ms | 100.0% → 85.7% | 14.2ms → 14.7ms |  9 → 18 | `Readable.resume` | `node:internal/streams/readable:1227:37` |

##### `_readPackage` (`node:internal/modules/cjs/loader:466:20`)

| Change |   Delta |              % |           Time | Samples | Callee | Location                                           |
| -----: | ------: | -------------: | -------------: | ------: | ------ | -------------------------------------------------- |
| +20.8% | +1.97ms | 100.0% → 93.3% | 9.5ms → 11.5ms |  6 → 14 | `read` | `node:internal/modules/package_json_reader:107:14` |

##### `(anonymous)` (`node:internal/worker:300:12`)

| Change |   Delta |            % |        Time | Samples | Callee        | Location                      |
| -----: | ------: | -----------: | ----------: | ------: | ------------- | ----------------------------- |
|    new | +1.64ms | 0.0% → 66.7% | 0ms → 1.6ms |   0 → 2 | `(anonymous)` | `node:internal/worker:359:13` |
|    new | +0.82ms | 0.0% → 33.3% | 0ms → 0.8ms |   0 → 1 | `emit`        | `node:events:465:44`          |

##### `(anonymous)` (`node:perf_hooks:1:1`)

| Change |   Delta |             % |        Time | Samples | Callee           | Location                               |
| -----: | ------: | ------------: | ----------: | ------: | ---------------- | -------------------------------------- |
|    new | +2.46ms | 0.0% → 100.0% | 0ms → 2.5ms |   0 → 3 | `requireBuiltin` | `node:internal/bootstrap/realm:421:24` |

##### `(anonymous)` (`node:tls:1:1`)

| Change |   Delta |             % |        Time | Samples | Callee           | Location                               |
| -----: | ------: | ------------: | ----------: | ------: | ---------------- | -------------------------------------- |
|    new | +2.46ms | 0.0% → 100.0% | 0ms → 2.5ms |   0 → 3 | `requireBuiltin` | `node:internal/bootstrap/realm:421:24` |

##### `_resume` (`<unknown>`)

| Change |     Delta |            % |          Time | Samples | Callee   | Location    |
| -----: | --------: | -----------: | ------------: | ------: | -------- | ----------- |
|    new | +103.22ms | 0.0% → 90.6% | 0ms → 103.2ms | 0 → 126 | `_next0` | `<unknown>` |
|    new |   +4.10ms |  0.0% → 3.6% |   0ms → 4.1ms |   0 → 5 | `_next1` | `<unknown>` |
|    new |   +2.46ms |  0.0% → 2.2% |   0ms → 2.5ms |   0 → 3 | `_next4` | `<unknown>` |
|    new |   +1.64ms |  0.0% → 1.4% |   0ms → 1.6ms |   0 → 2 | `_next2` | `<unknown>` |
|    new |   +0.82ms |  0.0% → 0.7% |   0ms → 0.8ms |   0 → 1 | `_next3` | `<unknown>` |

##### `get File` (`<unknown>`)

| Change |    Delta |             % |         Time | Samples | Callee           | Location                               |
| -----: | -------: | ------------: | -----------: | ------: | ---------------- | -------------------------------------- |
|    new | +17.20ms | 0.0% → 100.0% | 0ms → 17.2ms |  0 → 21 | `requireBuiltin` | `node:internal/bootstrap/realm:421:24` |

##### `_next19` (`<unknown>`)

| Change |    Delta |            % |         Time | Samples | Callee        | Location                                                      |
| -----: | -------: | -----------: | -----------: | ------: | ------------- | ------------------------------------------------------------- |
|    new | +10.65ms | 0.0% → 65.0% | 0ms → 10.7ms |  0 → 13 | `_next41`     | `<unknown>`                                                   |
|    new |  +5.73ms | 0.0% → 35.0% |  0ms → 5.7ms |   0 → 7 | `(anonymous)` | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47` |

##### `_next41` (`<unknown>`)

| Change |    Delta |             % |         Time | Samples | Callee        | Location                                                      |
| -----: | -------: | ------------: | -----------: | ------: | ------------- | ------------------------------------------------------------- |
|    new | +10.65ms | 0.0% → 100.0% | 0ms → 10.7ms |  0 → 13 | `(anonymous)` | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47` |

##### `_next4` (`<unknown>`)

|  Change |   Delta |            % |        Time | Samples | Callee        | Location                                                            |
| ------: | ------: | -----------: | ----------: | ------: | ------------- | ------------------------------------------------------------------- |
|     new | +3.28ms | 0.0% → 28.6% | 0ms → 3.3ms |   0 → 4 | `(anonymous)` | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47`       |
|     new | +2.46ms | 0.0% → 21.4% | 0ms → 2.5ms |   0 → 3 | `id`          | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:695:52`       |
| removed | -1.58ms | 20.0% → 0.0% | 1.6ms → 0ms |   1 → 0 | `(anonymous)` | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:647:47`       |
| removed | -1.58ms | 20.0% → 0.0% | 1.6ms → 0ms |   1 → 0 | `(anonymous)` | `../node_modules/webpack/lib/rules/ObjectMatcherRulePlugin.js:58:4` |
|     new | +0.82ms |  0.0% → 7.1% | 0ms → 0.8ms |   0 → 1 | `id`          | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:675:56`       |

##### `_next5` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Callee | Location                                                      |
| -----: | ------: | ------------: | ----------: | ------: | ------ | ------------------------------------------------------------- |
|    new | +3.28ms | 0.0% → 100.0% | 0ms → 3.3ms |   0 → 4 | `id`   | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:695:52` |

##### `js-to-wasm` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Callee             | Location                      |
| -----: | ------: | ------------: | ----------: | ------: | ------------------ | ----------------------------- |
|    new | +3.28ms | 0.0% → 100.0% | 0ms → 3.3ms |   0 → 4 | `wasm-function[1]` | `wasm://wasm/8d00ebfa:1:1462` |

##### `MessageChannel` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Callee   | Location                         |
| -----: | ------: | ------------: | ----------: | ------: | -------- | -------------------------------- |
|    new | +2.46ms | 0.0% → 100.0% | 0ms → 2.5ms |   0 → 3 | `oninit` | `node:internal/worker/io:149:16` |

##### `_next21` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Callee        | Location                                                      |
| -----: | ------: | ------------: | ----------: | ------: | ------------- | ------------------------------------------------------------- |
|    new | +1.64ms | 0.0% → 100.0% | 0ms → 1.6ms |   0 → 2 | `(anonymous)` | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47` |

##### `_next7` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Callee | Location                                                      |
| -----: | ------: | ------------: | ----------: | ------: | ------ | ------------------------------------------------------------- |
|    new | +0.82ms | 0.0% → 100.0% | 0ms → 0.8ms |   0 → 1 | `id`   | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:695:52` |

##### `_next2` (`<unknown>`)

|  Change |    Delta |             % |            Time | Samples | Callee        | Location                                                          |
| ------: | -------: | ------------: | --------------: | ------: | ------------- | ----------------------------------------------------------------- |
|     new | +10.65ms |  0.0% → 21.7% |    0ms → 10.7ms |  0 → 13 | `(anonymous)` | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47`     |
|  -31.0% | -10.29ms | 67.7% → 46.7% | 33.2ms → 22.9ms | 21 → 28 | `(anonymous)` | `../node_modules/webpack/lib/Compilation.js:3661:47 → 3869:47`    |
| removed |  -3.16ms |   6.5% → 0.0% |     3.2ms → 0ms |   2 → 0 | `(anonymous)` | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:647:47`     |
| +158.9% |  +2.51ms |   3.2% → 8.3% |   1.6ms → 4.1ms |   1 → 5 | `(anonymous)` | `../node_modules/enhanced-resolve/lib/JoinRequestPlugin.js:28:35` |
|     new |  +1.64ms |   0.0% → 3.3% |     0ms → 1.6ms |   0 → 2 | `(anonymous)` | `../node_modules/enhanced-resolve/lib/UseFilePlugin.js:30:31`     |

##### `(anonymous)` (`../node_modules/webpack/lib/loaders/LoaderRunner.js:911:56`)

|  Change |     Delta |             % |          Time | Samples | Callee        | Location                                                    |
| ------: | --------: | ------------: | ------------: | ------: | ------------- | ----------------------------------------------------------- |
| removed | -965.30ms | 100.0% → 0.0% | 965.3ms → 0ms | 610 → 0 | `(anonymous)` | `../node_modules/webpack/lib/module/NormalModule.js:1606:4` |

##### `(anonymous)` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:647:47`)

|  Change |     Delta |            % |          Time | Samples | Callee        | Location                                                             |
| ------: | --------: | -----------: | ------------: | ------: | ------------- | -------------------------------------------------------------------- |
| removed | -175.65ms | 26.6% → 0.0% | 175.7ms → 0ms | 111 → 0 | `end`         | `../node_modules/chrome-trace-event/dist/trace-event.js:117:8`       |
| removed | -169.32ms | 25.7% → 0.0% | 169.3ms → 0ms | 107 → 0 | `begin`       | `../node_modules/chrome-trace-event/dist/trace-event.js:114:10`      |
| removed |  -88.62ms | 13.4% → 0.0% |  88.6ms → 0ms |  56 → 0 | `(anonymous)` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1780:63` |
| removed |  -69.63ms | 10.6% → 0.0% |  69.6ms → 0ms |  44 → 0 | `(anonymous)` | `../node_modules/webpack/lib/javascript/ConstPlugin.js:305:7`        |
| removed |  -63.30ms |  9.6% → 0.0% |  63.3ms → 0ms |  40 → 0 | `(anonymous)` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1730:64` |

##### `walkStatements` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:3062:16`)

|  Change |     Delta |            % |          Time | Samples | Callee          | Location                                                             |
| ------: | --------: | -----------: | ------------: | ------: | --------------- | -------------------------------------------------------------------- |
| removed | -609.25ms | 99.7% → 0.0% | 609.2ms → 0ms | 385 → 0 | `walkStatement` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3216:15` |

##### `walkStatement` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:3216:15`)

|  Change |     Delta |            % |          Time | Samples | Callee                    | Location                                                             |
| ------: | --------: | -----------: | ------------: | ------: | ------------------------- | -------------------------------------------------------------------- |
| removed | -531.70ms | 87.3% → 0.0% | 531.7ms → 0ms | 336 → 0 | `walkBlockStatement`      | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3312:20` |
| removed | -522.21ms | 85.7% → 0.0% | 522.2ms → 0ms | 330 → 0 | `walkFunctionDeclaration` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3662:25` |
| removed | -313.33ms | 51.4% → 0.0% | 313.3ms → 0ms | 198 → 0 | `walkIfStatement`         | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3356:17` |
| removed | -186.73ms | 30.6% → 0.0% | 186.7ms → 0ms | 118 → 0 | `walkExpressionStatement` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3327:25` |
| removed | -123.43ms | 20.3% → 0.0% | 123.4ms → 0ms |  78 → 0 | `walkVariableDeclaration` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4197:25` |

##### `walkBlockStatement` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:3312:20`)

|  Change |     Delta |            % |          Time | Samples | Callee               | Location                                                             |
| ------: | --------: | -----------: | ------------: | ------: | -------------------- | -------------------------------------------------------------------- |
| removed | -515.88ms | 97.0% → 0.0% | 515.9ms → 0ms | 326 → 0 | `walkStatements`     | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3062:16` |
| removed |  -25.32ms |  4.8% → 0.0% |  25.3ms → 0ms |  16 → 0 | `_blockPreWalkScope` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3001:20` |
| removed |   -1.58ms |  0.3% → 0.0% |   1.6ms → 0ms |   1 → 0 | `walkStatement`      | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3216:15` |

##### `walkFunctionDeclaration` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:3662:25`)

|  Change |     Delta |            % |          Time | Samples | Callee                | Location                                                             |
| ------: | --------: | -----------: | ------------: | ------: | --------------------- | -------------------------------------------------------------------- |
| removed | -495.31ms | 94.8% → 0.0% | 495.3ms → 0ms | 313 → 0 | `walkStatement`       | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3216:15` |
| removed |  -23.74ms |  4.5% → 0.0% |  23.7ms → 0ms |  15 → 0 | `_preWalkScope`       | `../node_modules/webpack/lib/javascript/JavascriptParser.js:2764:15` |
| removed |   -1.58ms |  0.3% → 0.0% |   1.6ms → 0ms |   1 → 0 | `_enterFunctionScope` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5996:21` |

##### `walkIfStatement` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:3356:17`)

|  Change |     Delta |            % |          Time | Samples | Callee                | Location                                                             |
| ------: | --------: | -----------: | ------------: | ------: | --------------------- | -------------------------------------------------------------------- |
| removed | -243.70ms | 77.8% → 0.0% | 243.7ms → 0ms | 154 → 0 | `walkNestedStatement` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3301:21` |
| removed |  -58.55ms | 18.7% → 0.0% |  58.6ms → 0ms |  37 → 0 | `(anonymous)`         | `<unknown>`                                                          |
| removed |  -47.47ms | 15.2% → 0.0% |  47.5ms → 0ms |  30 → 0 | `walkExpression`      | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4404:16` |
| removed |   -3.16ms |  1.0% → 0.0% |   3.2ms → 0ms |   2 → 0 | `CALL_DELEGATE`       | `../node_modules/tapable/lib/Hook.js:14:23`                          |

##### `_parse` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:7598:15`)

|  Change |     Delta |             % |          Time | Samples | Callee          | Location                                                             |
| ------: | --------: | ------------: | ------------: | ------: | --------------- | -------------------------------------------------------------------- |
| removed | -303.83ms | 100.0% → 0.0% | 303.8ms → 0ms | 192 → 0 | `internalParse` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:7634:25` |

##### `internalParse` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:7634:25`)

|  Change |     Delta |             % |          Time | Samples | Callee  | Location                                                          |
| ------: | --------: | ------------: | ------------: | ------: | ------- | ----------------------------------------------------------------- |
| removed | -303.83ms | 100.0% → 0.0% | 303.8ms → 0ms | 192 → 0 | `parse` | `../node_modules/webpack/lib/javascript/syntax-parser.js:1553:14` |

##### `parse` (`../node_modules/webpack/lib/javascript/syntax-parser.js:1553:14`)

|  Change |     Delta |            % |          Time | Samples | Callee          | Location                                                          |
| ------: | --------: | -----------: | ------------: | ------: | --------------- | ----------------------------------------------------------------- |
| removed | -300.67ms | 99.0% → 0.0% | 300.7ms → 0ms | 190 → 0 | `parse`         | `../node_modules/webpack/lib/javascript/syntax-parser.js:13234:7` |
| removed |   -3.16ms |  1.0% → 0.0% |   3.2ms → 0ms |   2 → 0 | `WebpackParser` | `../node_modules/webpack/lib/javascript/syntax-parser.js:9785:13` |

##### `parse` (`../node_modules/webpack/lib/javascript/syntax-parser.js:13234:7`)

|  Change |     Delta |            % |          Time | Samples | Callee          | Location                                                           |
| ------: | --------: | -----------: | ------------: | ------: | --------------- | ------------------------------------------------------------------ |
| removed | -297.50ms | 98.9% → 0.0% | 297.5ms → 0ms | 188 → 0 | `parseTopLevel` | `../node_modules/webpack/lib/javascript/syntax-parser.js:13261:15` |
| removed |   -1.58ms |  0.5% → 0.0% |   1.6ms → 0ms |   1 → 0 | `nextToken`     | `../node_modules/webpack/lib/javascript/syntax-parser.js:10968:11` |

##### `(anonymous)` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:636:6`)

|  Change |     Delta |            % |          Time | Samples | Callee        | Location                                                       |
| ------: | --------: | -----------: | ------------: | ------: | ------------- | -------------------------------------------------------------- |
| removed | -289.59ms | 99.5% → 0.0% | 289.6ms → 0ms | 183 → 0 | `(anonymous)` | `<unknown>`                                                    |
| removed |   -3.16ms |  1.1% → 0.0% |   3.2ms → 0ms |   2 → 0 | `(anonymous)` | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:636:6`   |
| removed |   -1.58ms |  0.5% → 0.0% |   1.6ms → 0ms |   1 → 0 | `end`         | `../node_modules/chrome-trace-event/dist/trace-event.js:117:8` |

##### `walkExpression` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:7231:16`)

|  Change |     Delta |             % |          Time | Samples | Callee                      | Location                                                             |
| ------: | --------: | ------------: | ------------: | ------: | --------------------------- | -------------------------------------------------------------------- |
| removed | -188.31ms |  53.8% → 0.0% | 188.3ms → 0ms | 119 → 0 | `walkCallExpression`        | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5295:20` |
| removed | -112.35ms |  32.1% → 0.0% | 112.4ms → 0ms |  71 → 0 | `walkLogicalExpression`     | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4980:23` |
| removed |  -88.62ms |  25.3% → 0.0% |  88.6ms → 0ms |  56 → 0 | `walkAssignmentExpression`  | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4993:26` |
|     new |  +72.91ms | 0.0% → 100.0% |  0ms → 72.9ms |  0 → 89 | `_walkExpressionNode`       | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5313:21` |
| removed |  -66.46ms |  19.0% → 0.0% |  66.5ms → 0ms |  42 → 0 | `walkConditionalExpression` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5081:27` |

##### `walkNestedStatement` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:3301:21`)

|  Change |     Delta |             % |          Time | Samples | Callee          | Location                                                             |
| ------: | --------: | ------------: | ------------: | ------: | --------------- | -------------------------------------------------------------------- |
| removed | -261.11ms | 100.0% → 0.0% | 261.1ms → 0ms | 165 → 0 | `walkStatement` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:3216:15` |

##### `walkCallExpression` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:5295:20`)

|  Change |    Delta |            % |         Time | Samples | Callee               | Location                                                             |
| ------: | -------: | -----------: | -----------: | ------: | -------------------- | -------------------------------------------------------------------- |
| removed | -90.20ms | 47.9% → 0.0% | 90.2ms → 0ms |  57 → 0 | `walkExpressions`    | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4391:17` |
| removed | -56.97ms | 30.3% → 0.0% | 57.0ms → 0ms |  36 → 0 | `evaluateExpression` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:6194:20` |
| removed | -28.48ms | 15.1% → 0.0% | 28.5ms → 0ms |  18 → 0 | `walkExpression`     | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4404:16` |
| removed | -25.32ms | 13.4% → 0.0% | 25.3ms → 0ms |  16 → 0 | `callHooksForInfo`   | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5690:18` |
| removed | -14.24ms |  7.6% → 0.0% | 14.2ms → 0ms |   9 → 0 | `_walkIIFE`          | `../node_modules/webpack/lib/javascript/JavascriptParser.js:5199:11` |

##### `walkExpressionStatement` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:3327:25`)

|  Change |     Delta |            % |          Time | Samples | Callee           | Location                                                             |
| ------: | --------: | -----------: | ------------: | ------: | ---------------- | -------------------------------------------------------------------- |
| removed | -185.15ms | 99.2% → 0.0% | 185.1ms → 0ms | 117 → 0 | `walkExpression` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4404:16` |

##### `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)

|  Change |     Delta |             % |              Time |   Samples | Callee            | Location                                                      |
| ------: | --------: | ------------: | ----------------: | --------: | ----------------- | ------------------------------------------------------------- |
|     new | +206.45ms |  0.0% → 22.5% |     0ms → 206.4ms |   0 → 252 | `args.<computed>` | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:709:18` |
| removed | -177.23ms |  16.2% → 0.0% |     177.2ms → 0ms |   112 → 0 | `(anonymous)`     | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:636:6`  |
|  -27.3% | -121.83ms | 40.8% → 35.4% | 446.3ms → 324.4ms | 282 → 396 | `runMicrotasks`   | `<unknown>`                                                   |
|  -16.7% |  -50.69ms | 27.8% → 27.6% | 303.8ms → 253.1ms | 192 → 309 | `resume_`         | `node:internal/streams/readable:1254:17`                      |
|  -28.8% |  -21.89ms |   6.9% → 5.9% |   76.0ms → 54.1ms |   48 → 66 | `(anonymous)`     | `../node_modules/webpack/lib/Compiler.js:1610:23 → 1684:23`   |

##### `processResource` (`../node_modules/webpack/lib/module/NormalModule.js:1572:22`)

| Change |     Delta |             % |          Time |     Samples | Callee         | Location                                                               |
| -----: | --------: | ------------: | ------------: | ----------: | -------------- | ---------------------------------------------------------------------- |
| -13.3% | -167.05ms | 99.4% → 99.5% | 1.25s → 1.08s | 791 → 1,324 | `(anonymous)`  | `../node_modules/webpack/lib/loaders/LoaderRunner.js:548:55 → 627:55`  |
| -27.5% |   -2.18ms |   0.6% → 0.5% | 7.9ms → 5.7ms |       5 → 7 | `readResource` | `../node_modules/webpack/lib/module/NormalModule.js:1533:27 → 1574:27` |

##### `iterateNormalLoaders` (`../node_modules/webpack/lib/loaders/LoaderRunner.js:551:30`)

|  Change |     Delta |             % |              Time |   Samples | Callee           | Location                                                              |
| ------: | --------: | ------------: | ----------------: | --------: | ---------------- | --------------------------------------------------------------------- |
| removed | -965.30ms |  73.2% → 0.0% |     965.3ms → 0ms |   610 → 0 | `(anonymous)`    | `../node_modules/webpack/lib/loaders/LoaderRunner.js:911:56`          |
|     new | +879.04ms |  0.0% → 76.4% |     0ms → 879.0ms | 0 → 1,073 | `(anonymous)`    | `../node_modules/webpack/lib/loaders/LoaderRunner.js:1002:56`         |
|  -20.1% |  -73.84ms | 27.9% → 25.5% | 367.1ms → 293.3ms | 232 → 358 | `runSyncOrAsync` | `../node_modules/webpack/lib/loaders/LoaderRunner.js:377:24 → 430:24` |

##### `(anonymous)` (`../node_modules/webpack/lib/loaders/LoaderRunner.js:627:55`)

| Change |     Delta |              % |          Time |     Samples | Callee                 | Location                                                              |
| -----: | --------: | -------------: | ------------: | ----------: | ---------------------- | --------------------------------------------------------------------- |
| -13.4% | -167.87ms | 100.0% → 99.9% | 1.25s → 1.08s | 791 → 1,323 | `iterateNormalLoaders` | `../node_modules/webpack/lib/loaders/LoaderRunner.js:497:30 → 551:30` |

##### `walkExpressions` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:4391:17`)

|  Change |     Delta |             % |          Time | Samples | Callee           | Location                                                             |
| ------: | --------: | ------------: | ------------: | ------: | ---------------- | -------------------------------------------------------------------- |
| removed | -147.17ms | 100.0% → 0.0% | 147.2ms → 0ms |  93 → 0 | `walkExpression` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:4404:16` |

##### `(anonymous)` (`node:internal/modules/cjs/loader:1437:36`)

| Change |     Delta |           % |              Time |   Samples | Callee             | Location                                  |
| -----: | --------: | ----------: | ----------------: | --------: | ------------------ | ----------------------------------------- |
| -19.7% | -165.94ms |      100.0% | 843.4ms → 677.5ms | 533 → 827 | `wrapModuleLoad`   | `node:internal/modules/cjs/loader:228:24` |
|    new |   +0.82ms | 0.0% → 0.1% |       0ms → 0.8ms |     0 → 1 | `(anonymous)`      | `node:internal/validators:162:40`         |
|    new |   +0.82ms | 0.0% → 0.1% |       0ms → 0.8ms |     0 → 1 | `internalEndTimer` | `node:internal/util/debuglog:415:28`      |

##### `require` (`node:internal/modules/helpers:134:19`)

|  Change |     Delta |           % |              Time |   Samples | Callee        | Location                                   |
| ------: | --------: | ----------: | ----------------: | --------: | ------------- | ------------------------------------------ |
|  -19.7% | -165.94ms |      100.0% | 843.4ms → 677.5ms | 533 → 827 | `(anonymous)` | `node:internal/modules/cjs/loader:1437:36` |
| removed |   -1.58ms | 0.2% → 0.0% |       1.6ms → 0ms |     1 → 0 | `wrappedFn`   | `node:internal/errors:535:21`              |

##### `traceSync` (`node:diagnostics_channel:320:12`)

|  Change |     Delta |             % |              Time |   Samples | Callee                       | Location                                   |
| ------: | --------: | ------------: | ----------------: | --------: | ---------------------------- | ------------------------------------------ |
|  -19.6% | -165.17ms | 99.8% → 99.9% | 841.9ms → 676.7ms | 532 → 826 | `(anonymous)`                | `node:internal/modules/cjs/loader:1152:24` |
| removed |   -1.58ms |   0.2% → 0.0% |       1.6ms → 0ms |     1 → 0 | `get hasSubscribers`         | `node:diagnostics_channel:288:21`          |
|     new |   +0.82ms |   0.0% → 0.1% |       0ms → 0.8ms |     0 → 1 | `canBeRequiredWithoutScheme` | `node:internal/bootstrap/realm:298:36`     |
|     new |   +0.82ms |   0.0% → 0.1% |       0ms → 0.8ms |     0 → 1 | `noop`                       | `node:internal/util/debuglog:57:14`        |

##### `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`)

|  Change |     Delta |           % |              Time |   Samples | Callee                       | Location                             |
| ------: | --------: | ----------: | ----------------: | --------: | ---------------------------- | ------------------------------------ |
|  -19.7% | -165.94ms |      100.0% | 843.4ms → 677.5ms | 533 → 827 | `traceSync`                  | `node:diagnostics_channel:320:12`    |
| removed |   -1.58ms | 0.2% → 0.0% |       1.6ms → 0ms |     1 → 0 | `ensureTimerFlagsAreUpdated` | `node:internal/util/debuglog:384:38` |

##### `(anonymous)` (`node:internal/modules/cjs/loader:1152:24`)

| Change |     Delta |             % |              Time |   Samples | Callee                   | Location                                   |
| -----: | --------: | ------------: | ----------------: | --------: | ------------------------ | ------------------------------------------ |
| -20.0% | -164.26ms | 97.6% → 97.1% | 821.3ms → 657.0ms | 519 → 802 | `(anonymous)`            | `node:internal/modules/cjs/loader:1414:33` |
| -13.2% |  -21.32ms | 19.2% → 20.7% | 161.4ms → 140.1ms | 102 → 171 | `resolveForCJSWithHooks` | `node:internal/modules/cjs/loader:1002:32` |
|    new |   +2.46ms |   0.0% → 0.4% |       0ms → 2.5ms |     0 → 3 | `loadBuiltinWithHooks`   | `node:internal/modules/cjs/loader:1124:30` |
|    new |   +1.64ms |   0.0% → 0.2% |       0ms → 1.6ms |     0 → 2 | `updateChildren`         | `node:internal/modules/cjs/loader:284:24`  |
| -48.2% |   -1.53ms |   0.4% → 0.2% |     3.2ms → 1.6ms |         2 | `Module`                 | `node:internal/modules/cjs/loader:317:16`  |

##### `(anonymous)` (`node:internal/modules/cjs/loader:1785:37`)

| Change |     Delta |             % |              Time |   Samples | Callee                        | Location                                           |
| -----: | --------: | ------------: | ----------------: | --------: | ----------------------------- | -------------------------------------------------- |
| -19.9% | -159.97ms | 98.1% → 98.4% | 803.9ms → 643.9ms | 508 → 786 | `(anonymous)`                 | `node:internal/modules/cjs/loader:1638:37`         |
| -15.9% |  -10.05ms |   7.7% → 8.1% |   63.3ms → 53.3ms |   40 → 65 | `loadSource`                  | `node:internal/modules/cjs/loader:1704:20`         |
| +25.7% |   +2.85ms |   1.4% → 2.1% |   11.1ms → 13.9ms |    7 → 17 | `getNearestParentPackageJSON` | `node:internal/modules/package_json_reader:133:37` |

##### `(anonymous)` (`node:internal/modules/cjs/loader:1414:33`)

| Change |     Delta |             % |              Time |   Samples | Callee                           | Location                                   |
| -----: | --------: | ------------: | ----------------: | --------: | -------------------------------- | ------------------------------------------ |
| -20.1% | -165.14ms | 99.8% → 99.6% | 819.7ms → 654.6ms | 518 → 799 | `(anonymous)`                    | `node:internal/modules/cjs/loader:1785:37` |
| -74.1% |   -7.04ms |   1.2% → 0.4% |     9.5ms → 2.5ms |     6 → 3 | `(anonymous)`                    | `node:internal/modules/cjs/loader:1828:39` |
| -61.2% |   -3.87ms |   0.8% → 0.4% |     6.3ms → 2.5ms |     4 → 3 | `(anonymous)`                    | `node:internal/modules/cjs/loader:838:37`  |
| -22.3% |   -0.71ms |          0.4% |     3.2ms → 2.5ms |     2 → 3 | `findLongestRegisteredExtension` | `node:internal/modules/cjs/loader:557:40`  |

##### `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`)

| Change |    Delta |             % |              Time |   Samples | Callee        | Location                                                         |
| -----: | -------: | ------------: | ----------------: | --------: | ------------- | ---------------------------------------------------------------- |
| -21.7% | -76.75ms | 44.1% → 43.1% | 354.5ms → 277.7ms | 224 → 339 | `wrapSafe`    | `node:internal/modules/cjs/loader:1578:18`                       |
| -41.3% | -53.57ms | 16.1% → 11.8% |  129.8ms → 76.2ms |   82 → 93 | `(anonymous)` | `../node_modules/html-minifier-terser/src/htmlminifier.js:1:1`   |
| -19.2% | -51.86ms | 33.7% → 34.0% | 270.6ms → 218.7ms | 171 → 267 | `(anonymous)` | `../node_modules/@babel/preset-env/lib/index.js:1:1`             |
| -23.1% | -47.61ms | 25.6% → 24.6% | 205.7ms → 158.1ms | 130 → 193 | `(anonymous)` | `../node_modules/@babel/preset-env/lib/available-plugins.js:1:1` |
| +51.7% | +46.61ms | 11.2% → 21.2% |  90.2ms → 136.8ms |  57 → 167 | `(anonymous)` | `../node_modules/@babel/core/lib/index.js:1:1`                   |

##### `wrapSafe` (`node:internal/modules/cjs/loader:1578:18`)

| Change |    Delta |             % |            Time | Samples | Callee                        | Location                                           |
| -----: | -------: | ------------: | --------------: | ------: | ----------------------------- | -------------------------------------------------- |
| -33.6% | -28.16ms | 23.7% → 20.1% | 83.9ms → 55.7ms | 53 → 68 | `compileFunctionForCJSLoader` | `<unknown>`                                        |
| -74.1% |  -2.35ms |   0.9% → 0.3% |   3.2ms → 0.8ms |   2 → 1 | `maybeCacheSourceMap`         | `node:internal/source_map/source_map_cache:153:29` |

##### `resume_` (`node:internal/streams/readable:1254:17`)

|  Change |    Delta |             % |              Time |   Samples | Callee          | Location                                 |
| ------: | -------: | ------------: | ----------------: | --------: | --------------- | ---------------------------------------- |
|  -16.4% | -49.16ms | 99.0% → 99.4% | 300.7ms → 251.5ms | 190 → 307 | `flow`          | `node:internal/streams/readable:1280:14` |
| removed |  -1.58ms |   0.5% → 0.0% |       1.6ms → 0ms |     1 → 0 | `emit`          | `node:events:465:44`                     |
|     new |  +0.82ms |   0.0% → 0.3% |       0ms → 0.8ms |     0 → 1 | `Readable.read` | `node:internal/streams/readable:647:35`  |

##### `flow` (`node:internal/streams/readable:1280:14`)

| Change |    Delta |             % |              Time |   Samples | Callee          | Location                                 |
| -----: | -------: | ------------: | ----------------: | --------: | --------------- | ---------------------------------------- |
| -16.2% | -45.03ms | 92.6% → 92.8% | 278.5ms → 233.5ms | 176 → 285 | `Readable.read` | `node:internal/streams/readable:647:35`  |
| -74.1% |  -4.69ms |   2.1% → 0.7% |     6.3ms → 1.6ms |     4 → 2 | `ondata`        | `node:internal/streams/readable:1007:18` |
| -48.2% |  -0.76ms |   0.5% → 0.3% |     1.6ms → 0.8ms |         1 | `fromList`      | `node:internal/streams/readable:1582:18` |

##### `Readable.read` (`node:internal/streams/readable:647:35`)

|  Change |    Delta |             % |              Time |   Samples | Callee     | Location                                 |
| ------: | -------: | ------------: | ----------------: | --------: | ---------- | ---------------------------------------- |
|  -11.6% | -20.70ms | 64.2% → 67.2% | 178.8ms → 158.1ms | 113 → 193 | `emit`     | `node:events:465:44`                     |
|  -10.6% |  -7.37ms | 25.0% → 26.5% |   69.6ms → 62.3ms |   44 → 76 | `fromList` | `node:internal/streams/readable:1582:18` |
| removed |  -1.58ms |   0.6% → 0.0% |       1.6ms → 0ms |     1 → 0 | `ondata`   | `node:internal/streams/readable:1007:18` |

##### `(anonymous)` (`node:fs:187:10`)

|  Change |    Delta |             % |             Time |  Samples | Callee        | Location                                                              |
| ------: | -------: | ------------: | ---------------: | -------: | ------------- | --------------------------------------------------------------------- |
|  -26.5% | -31.08ms | 89.2% → 93.8% | 117.1ms → 86.0ms | 74 → 105 | `(anonymous)` | `../node_modules/enhanced-resolve/lib/CachedInputFileSystem.js:487:5` |
|  -82.7% |  -7.86ms |   7.2% → 1.8% |    9.5ms → 1.6ms |    6 → 2 | `(anonymous)` | `../node_modules/graceful-fs/graceful-fs.js:214:23`                   |
| removed |  -4.75ms |   3.6% → 0.0% |      4.7ms → 0ms |    3 → 0 | `(anonymous)` | `../node_modules/webpack/lib/fs/fs.js:635:14`                         |
|     new |  +4.10ms |   0.0% → 4.5% |      0ms → 4.1ms |    0 → 5 | `(anonymous)` | `../node_modules/graceful-fs/graceful-fs.js:54:45`                    |

##### `wrapper` (`node:fs:812:19`)

| Change |    Delta |             % |            Time | Samples | Callee        | Location                          |
| -----: | -------: | ------------: | --------------: | ------: | ------------- | --------------------------------- |
| -45.7% | -29.65ms | 95.3% → 97.7% | 64.9ms → 35.2ms | 41 → 43 | `(anonymous)` | `node:internal/fs/streams:423:48` |

##### `(anonymous)` (`node:internal/modules/cjs/loader:665:28`)

| Change |    Delta |             % |            Time | Samples | Callee           | Location                                  |
| -----: | -------: | ------------: | --------------: | ------: | ---------------- | ----------------------------------------- |
| -57.4% | -15.43ms | 23.0% → 13.2% | 26.9ms → 11.5ms | 17 → 14 | `tryExtensions`  | `node:internal/modules/cjs/loader:542:23` |
| -22.3% |  -8.49ms | 32.4% → 34.0% | 38.0ms → 29.5ms | 24 → 36 | `stat`           | `node:internal/modules/cjs/loader:249:14` |
| +70.1% |  +7.77ms |  9.5% → 21.7% | 11.1ms → 18.8ms |  7 → 23 | `resolveExports` | `node:internal/modules/cjs/loader:636:24` |
| -40.8% |  -4.52ms |   9.5% → 7.5% |  11.1ms → 6.6ms |   7 → 8 | `toRealPath`     | `node:internal/modules/helpers:60:20`     |
|    new |  +2.46ms |   0.0% → 2.8% |     0ms → 2.5ms |   0 → 3 | `resolve`        | `node:path:1210:10`                       |

##### `(anonymous)` (`node:internal/fs/streams:423:48`)

| Change |    Delta |             % |            Time | Samples | Callee        | Location                          |
| -----: | -------: | ------------: | --------------: | ------: | ------------- | --------------------------------- |
| -41.2% | -24.14ms | 90.2% → 97.7% | 58.6ms → 34.4ms | 37 → 42 | `(anonymous)` | `node:internal/fs/streams:482:52` |

##### `(anonymous)` (`node:fs:196:10`)

| Change |    Delta |             % |            Time | Samples | Callee     | Location                                          |
| -----: | -------: | ------------: | --------------: | ------: | ---------- | ------------------------------------------------- |
| -52.8% | -28.41ms | 97.1% → 96.9% | 53.8ms → 25.4ms | 34 → 31 | `callback` | `../node_modules/graceful-fs/polyfills.js:301:25` |

##### `onwrite` (`node:internal/streams/writable:615:17`)

| Change |    Delta |             % |            Time | Samples | Callee        | Location                                |
| -----: | -------: | ------------: | --------------: | ------: | ------------- | --------------------------------------- |
| -41.0% | -23.38ms | 65.5% → 56.9% | 57.0ms → 33.6ms | 36 → 41 | `clearBuffer` | `node:internal/streams/writable:744:21` |
| +11.5% |  +2.37ms | 23.6% → 38.9% | 20.6ms → 22.9ms | 13 → 28 | `afterWrite`  | `node:internal/streams/writable:699:20` |
|    new |  +0.82ms |   0.0% → 1.4% |     0ms → 0.8ms |   0 → 1 | `emit`        | `node:events:465:44`                    |
| -48.2% |  -0.76ms |   1.8% → 1.4% |   1.6ms → 0.8ms |       1 | `set`         | `node:internal/streams/writable:262:8`  |

##### `runNextTicks` (`node:internal/process/task_queues:63:22`)

| Change |    Delta |      % |           Time | Samples | Callee                      | Location                                  |
| -----: | -------: | -----: | -------------: | ------: | --------------------------- | ----------------------------------------- |
| -80.3% | -26.68ms | 100.0% | 33.2ms → 6.6ms |  21 → 8 | `processTicksAndRejections` | `node:internal/process/task_queues:72:35` |

##### `runMicrotasks` (`<unknown>`)

|  Change |    Delta |             % |             Time | Samples | Callee            | Location                                                               |
| ------: | -------: | ------------: | ---------------: | ------: | ----------------- | ---------------------------------------------------------------------- |
|  -57.0% | -74.82ms | 29.4% → 17.4% | 131.3ms → 56.5ms | 83 → 69 | `optimize`        | `../node_modules/terser-webpack-plugin/dist/index.js:335:17`           |
|  -40.8% | -54.28ms | 29.8% → 24.2% | 132.9ms → 78.6ms | 84 → 96 | `(anonymous)`     | `../node_modules/html-webpack-plugin/index.js:1454:13`                 |
| +279.6% | +26.55ms |  2.1% → 11.1% |   9.5ms → 36.0ms |  6 → 44 | `processResource` | `../node_modules/webpack/lib/module/NormalModule.js:1531:22 → 1572:22` |
|  -32.1% | -16.23ms | 11.3% → 10.6% |  50.6ms → 34.4ms | 32 → 42 | `(anonymous)`     | `../node_modules/html-webpack-plugin/index.js:1383:62`                 |
|  -17.2% | -13.58ms | 17.7% → 20.2% |  79.1ms → 65.5ms | 50 → 80 | `(anonymous)`     | `<unknown>`                                                            |

##### `_next0` (`<unknown>`)

|  Change |    Delta |             % |             Time |  Samples | Callee        | Location                                                               |
| ------: | -------: | ------------: | ---------------: | -------: | ------------- | ---------------------------------------------------------------------- |
|  -31.9% | -46.46ms | 69.7% → 57.1% | 145.6ms → 99.1ms | 92 → 121 | `(anonymous)` | `../node_modules/enhanced-resolve/lib/NextPlugin.js:28:28`             |
|  +60.0% | +20.89ms | 16.7% → 32.1% |  34.8ms → 55.7ms |  22 → 68 | `id`          | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:621:52 → 695:52` |
|  -54.7% |  -6.92ms |   6.1% → 3.3% |   12.7ms → 5.7ms |    8 → 7 | `(anonymous)` | `../node_modules/enhanced-resolve/lib/TryNextPlugin.js:30:31`          |
|     new |  +3.28ms |   0.0% → 1.9% |      0ms → 3.3ms |    0 → 4 | `(anonymous)` | `../node_modules/enhanced-resolve/lib/MainFieldPlugin.js:110:33`       |
| removed |  -3.16ms |   1.5% → 0.0% |      3.2ms → 0ms |    2 → 0 | `(anonymous)` | `../node_modules/enhanced-resolve/lib/DirectoryExistsPlugin.js:30:5`   |

##### `get SubtleCrypto` (`<unknown>`)

|  Change |    Delta |             % |         Time | Samples | Callee           | Location                               |
| ------: | -------: | ------------: | -----------: | ------: | ---------------- | -------------------------------------- |
| removed | -22.15ms | 100.0% → 0.0% | 22.2ms → 0ms |  14 → 0 | `requireBuiltin` | `node:internal/bootstrap/realm:421:24` |

##### `_next20` (`<unknown>`)

|  Change |    Delta |            % |         Time | Samples | Callee        | Location                                                      |
| ------: | -------: | -----------: | -----------: | ------: | ------------- | ------------------------------------------------------------- |
| removed | -11.08ms | 77.8% → 0.0% | 11.1ms → 0ms |   7 → 0 | `_next42`     | `<unknown>`                                                   |
| removed |  -3.16ms | 22.2% → 0.0% |  3.2ms → 0ms |   2 → 0 | `(anonymous)` | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:647:47` |

##### `runInContext` (`<unknown>`)

| Change |    Delta |      % |            Time | Samples | Callee        | Location           |
| -----: | -------: | -----: | --------------: | ------: | ------------- | ------------------ |
| -42.5% | -12.10ms | 100.0% | 28.5ms → 16.4ms | 18 → 20 | `(anonymous)` | `./index.html:1:1` |

##### `_next42` (`<unknown>`)

|  Change |    Delta |             % |         Time | Samples | Callee        | Location                                                      |
| ------: | -------: | ------------: | -----------: | ------: | ------------- | ------------------------------------------------------------- |
| removed | -11.08ms | 100.0% → 0.0% | 11.1ms → 0ms |   7 → 0 | `(anonymous)` | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:647:47` |

##### `_next1` (`<unknown>`)

|  Change |   Delta |             % |           Time | Samples | Callee        | Location                                                             |
| ------: | ------: | ------------: | -------------: | ------: | ------------- | -------------------------------------------------------------------- |
|  -74.1% | -7.04ms |  26.1% → 9.1% |  9.5ms → 2.5ms |   6 → 3 | `(anonymous)` | `../node_modules/enhanced-resolve/lib/AppendPlugin.js:30:30`         |
|  -41.8% | -5.29ms | 34.8% → 27.3% | 12.7ms → 7.4ms |   8 → 9 | `(anonymous)` | `../node_modules/webpack/lib/Compilation.js:3661:47 → 3869:47`       |
| removed | -3.16ms |   8.7% → 0.0% |    3.2ms → 0ms |   2 → 0 | `(anonymous)` | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:647:47`        |
|  +34.6% | +2.74ms | 21.7% → 39.4% | 7.9ms → 10.7ms |  5 → 13 | `(anonymous)` | `../node_modules/enhanced-resolve/lib/ExtensionAliasPlugin.js:34:38` |
|  +81.2% | +2.57ms |  8.7% → 21.2% |  3.2ms → 5.7ms |   2 → 7 | `(anonymous)` | `../node_modules/enhanced-resolve/lib/RootsPlugin.js:33:29`          |

##### `_next3` (`<unknown>`)

| Change |    Delta |             % |            Time | Samples | Callee        | Location                                                               |
| -----: | -------: | ------------: | --------------: | ------: | ------------- | ---------------------------------------------------------------------- |
| -22.3% | -11.32ms | 88.9% → 78.7% | 50.6ms → 39.3ms | 32 → 48 | `id`          | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:621:52 → 695:52` |
|    new |  +4.92ms |   0.0% → 9.8% |     0ms → 4.9ms |   0 → 6 | `(anonymous)` | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47`          |
| -48.2% |  -0.76ms |   2.8% → 1.6% |   1.6ms → 0.8ms |       1 | `id`          | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:601:56 → 675:56` |
|  +3.5% |  +0.17ms |   8.3% → 9.8% |   4.7ms → 4.9ms |   3 → 6 | `(anonymous)` | `../node_modules/enhanced-resolve/lib/ExtensionAliasPlugin.js:34:38`   |

##### `(anonymous)` (`<unknown>`)

|  Change |     Delta |            % |             Time |  Samples | Callee        | Location                                                             |
| ------: | --------: | -----------: | ---------------: | -------: | ------------- | -------------------------------------------------------------------- |
| removed | -634.56ms | 38.4% → 0.0% |    634.6ms → 0ms |  401 → 0 | `(anonymous)` | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:647:47`        |
|     new | +472.70ms | 0.0% → 31.1% |    0ms → 472.7ms |  0 → 577 | `fn`          | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1681:10` |
|     new | +187.61ms | 0.0% → 12.3% |    0ms → 187.6ms |  0 → 229 | `(anonymous)` | `../node_modules/webpack/lib/javascript/JavascriptParser.js:1527:4`  |
|  -62.7% | -131.06ms | 12.6% → 5.1% | 208.9ms → 77.8ms | 132 → 95 | `_next0`      | `<unknown>`                                                          |
|     new | +122.07ms |  0.0% → 8.0% |    0ms → 122.1ms |  0 → 149 | `(anonymous)` | `../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47`        |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in time spent in their leaf frame.

| Change |    Delta |           % |            Time | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| -----: | -------: | ----------: | --------------: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +81.2% | +35.98ms | 0.7% → 1.4% | 44.3ms → 80.3ms | 28 → 98 | `utf8Write` (`node:internal/buffer:1061:39`) ← `write` (`node:buffer:635:12`) ← `fromStringFast` (447:24) ← `fromString` (480:20) ← `from` (298:28) ← `_write` (`node:internal/streams/writable:453:16`) ← `Writable.write` (504:36) ← `ondata` (`node:internal/streams/readable:1007:18`) ← `emit` (`node:events:465:44`) ← `Readable.read` (`node:internal/streams/readable:647:35`) ← `flow` (1280:14) ← `resume_` (1254:17) ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|    new | +12.29ms | 0.0% → 0.2% |    0ms → 12.3ms |  0 → 15 | `wrapSafe` (`node:internal/modules/cjs/loader:1578:18`) ← `(anonymous)` (1638:37) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `parser` (`../node_modules/webpack/lib/html/syntax.js:33:16`) ← `get parser` (63:12) ← `(anonymous)` (`../node_modules/webpack/lib/html/HtmlParser.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/webpack/lib/html/HtmlModulesPlugin.js:49:34`) ← `get` (`../node_modules/webpack/lib/util/lazyModule.js:31:14`) ← `(anonymous)` (`../node_modules/webpack/lib/util/preloadModuleType.js:28:31`) ← `(anonymous)` (27:28) ← `id` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:675:56`) ← `(anonymous)` ← `CALL_ASYNC_DELEGATE` (`../node_modules/tapable/lib/Hook.js:156:29`) ← `_prepareModuleType` (`../node_modules/webpack/lib/module/NormalModuleFactory.js:1958:20`) ← `(anonymous)` (1094:44) ← `(anonymous)` (501:40) ← `(anonymous)` (1194:7) ← `resolveRequestArray` (1813:21) ← `(anonymous)` (973:43) ← `(anonymous)` (501:40) ← `(anonymous)` (1246:8) ← `(anonymous)` (1450:4) ← `finishResolved` (`../node_modules/enhanced-resolve/lib/Resolver.js:1057:26`) ← `(anonymous)` (1146:60) ← `(anonymous)` (1281:50) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/DescriptionFilePlugin.js:90:9`) ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/DescriptionFilePlugin.js:90:9`) ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/ResultPlugin.js:30:59`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/ResultPlugin.js:25:4`) ← `(anonymous)` ← `doResolve` (`../node_modules/enhanced-resolve/lib/Resolver.js:1198:11`) ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/NextPlugin.js:28:28`) ← `_next0` ← `_resume` ← `(anonymous)` ← `finish` (`../node_modules/enhanced-resolve/lib/SymlinkPlugin.js:81:20`) ← `walk` (154:18) ← `(anonymous)` (194:30) ← `runCallbacks` (`../node_modules/enhanced-resolve/lib/CachedInputFileSystem.js:48:22`) ← `(anonymous)` (487:5) ← `(anonymous)` (`node:fs:187:10`)                                                    |
|    new | +11.47ms | 0.0% → 0.2% |    0ms → 11.5ms |  0 → 14 | `analyzeScope` (`../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:1161:22`) ← `_analyseModule` (`../node_modules/webpack/lib/optimize/ConcatenatedModule.js:3286:16`) ← `codeGeneration` (1922:16) ← `_codeGenerationModule` (`../node_modules/webpack/lib/Compilation.js:4773:23`) ← `(anonymous)` (4680:5) ← `dispatch` (`../node_modules/webpack/lib/util/async.js:109:19`) ← `eachLimit` (98:19) ← `runIteration` (`../node_modules/webpack/lib/Compilation.js:4670:24`) ← `_runCodeGenerationJobs` (4617:24) ← `codeGeneration` (4434:16) ← `(anonymous)` (4202:5) ← `(anonymous)` ← `args.<computed>` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:709:18`) ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|    new | +11.47ms | 0.0% → 0.2% |    0ms → 11.5ms |  0 → 14 | `findIdentifiers` (`../node_modules/webpack/lib/optimize/ConcatenatedModule.js:153:25`) ← `codeGeneration` (1922:16) ← `_codeGenerationModule` (`../node_modules/webpack/lib/Compilation.js:4773:23`) ← `(anonymous)` (4680:5) ← `dispatch` (`../node_modules/webpack/lib/util/async.js:109:19`) ← `eachLimit` (98:19) ← `runIteration` (`../node_modules/webpack/lib/Compilation.js:4670:24`) ← `_runCodeGenerationJobs` (4617:24) ← `codeGeneration` (4434:16) ← `(anonymous)` (4202:5) ← `(anonymous)` ← `args.<computed>` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:709:18`) ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|    new |  +9.83ms | 0.0% → 0.2% |     0ms → 9.8ms |  0 → 12 | `_pushString` (`../node_modules/chrome-trace-event/dist/trace-event.js:92:16`) ← `(anonymous)` (127:16) ← `end` (117:8) ← `(anonymous)` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47`) ← `(anonymous)` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:1621:3`) ← `_withNodeIds` (4003:14) ← `callPathTap` (1615:21) ← `fn` (1681:10) ← `(anonymous)` ← `_walkStatementNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:4959:20`) ← `_walkStatementsNode` (4933:21) ← `_walkBlockStatementNode` (5053:25) ← `_walkStatementOfTypeNode` (4980:26) ← `_walkStatementNode` (4959:20) ← `_walkFunctionNode` (5924:19) ← `_walkStatementOfTypeNode` (4980:26) ← `_walkStatementNode` (4959:20) ← `_walkStatementsNode` (4933:21) ← `_parseAndWalk` (8729:15) ← `parse` (8692:7) ← `(anonymous)` (`../node_modules/webpack/lib/module/NormalModule.js:1992:38`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/webpack/lib/module/NormalModule.js:1854:67`) ← `finishResult` (1501:24) ← `(anonymous)` (1482:5) ← `(anonymous)` ← `processResult` (`../node_modules/webpack/lib/module/NormalModule.js:1466:25`) ← `(anonymous)` (1652:4) ← `(anonymous)` (`../node_modules/webpack/lib/loaders/LoaderRunner.js:1002:56`) ← `iterateNormalLoaders` (551:30) ← `(anonymous)` (627:55) ← `processResource` (`../node_modules/webpack/lib/module/NormalModule.js:1572:22`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|    new |  +9.01ms | 0.0% → 0.2% |     0ms → 9.0ms |  0 → 11 | `(anonymous)` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47`) ← `(anonymous)` ← `CALL_DELEGATE` (`../node_modules/tapable/lib/Hook.js:148:23`) ← `newCompilation` (`../node_modules/webpack/lib/Compiler.js:1621:16`) ← `(anonymous)` (1665:46) ← `(anonymous)` ← `CALL_ASYNC_DELEGATE` (`../node_modules/tapable/lib/Hook.js:156:29`) ← `compile` (`../node_modules/webpack/lib/Compiler.js:1663:9`) ← `(anonymous)` (752:23) ← `(anonymous)` ← `CALL_ASYNC_DELEGATE` (`../node_modules/tapable/lib/Hook.js:156:29`) ← `readRecords` (`../node_modules/webpack/lib/Compiler.js:1435:13`) ← `(anonymous)` (749:36) ← `(anonymous)` ← `CALL_ASYNC_DELEGATE` (`../node_modules/tapable/lib/Hook.js:156:29`) ← `(anonymous)` (`../node_modules/webpack/lib/Compiler.js:746:41`) ← `(anonymous)` ← `CALL_ASYNC_DELEGATE` (`../node_modules/tapable/lib/Hook.js:156:29`) ← `run` (`../node_modules/webpack/lib/Compiler.js:745:15`) ← `run` (633:5) ← `webpack` (`../node_modules/webpack/lib/webpack.js:281:17`) ← `f` (`../node_modules/webpack/lib/index.js:150:12`) ← `createCompiler` (`../node_modules/webpack-cli/lib/webpack-cli.js:1906:25`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|    new |  +9.01ms | 0.0% → 0.2% |     0ms → 9.0ms |  0 → 11 | `(anonymous)` (`../node_modules/webpack/lib/devtool/SourceMapDevToolPlugin.js:753:9`) ← `each` (`../node_modules/webpack/lib/util/async.js:45:14`) ← `(anonymous)` (`../node_modules/webpack/lib/devtool/SourceMapDevToolPlugin.js:683:7`) ← `done` (`../node_modules/webpack/lib/util/async.js:53:15`) ← `(anonymous)` (18:9) ← `(anonymous)` (`../node_modules/webpack/lib/devtool/SourceMapDevToolPlugin.js:537:9`) ← `(anonymous)` (`../node_modules/webpack/lib/cache/Cache.js:101:59`) ← `(anonymous)` ← `get` (`../node_modules/webpack/lib/cache/Cache.js:98:5`) ← `get` (`../node_modules/webpack/lib/cache/CacheFacade.js:141:5`) ← `(anonymous)` (`../node_modules/webpack/lib/devtool/SourceMapDevToolPlugin.js:499:7`) ← `each` (`../node_modules/webpack/lib/util/async.js:45:14`) ← `(anonymous)` (`../node_modules/webpack/lib/devtool/SourceMapDevToolPlugin.js:457:5`) ← `fn` (`../node_modules/webpack/lib/Compilation.js:874:12`) ← `id` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:695:52`) ← `id` (695:52) ← `_next3` ← `(anonymous)` ← `runMicrotasks` ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|    new |  +8.19ms | 0.0% → 0.1% |     0ms → 8.2ms |  0 → 10 | `asBool` (`../node_modules/webpack/lib/javascript/BasicEvaluatedExpression.js:600:8`) ← `handleStrictEqualityComparison` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:1037:40`) ← `(anonymous)` (2648:5) ← `(anonymous)` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47`) ← `(anonymous)` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:1527:4`) ← `(anonymous)` ← `_evaluateNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:8552:15`) ← `evaluateExpression` (8408:20) ← `(anonymous)` (`../node_modules/webpack/lib/javascript/ConstPlugin.js:429:7`) ← `(anonymous)` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47`) ← `(anonymous)` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:1621:3`) ← `_withNodeIds` (4003:14) ← `callPathTap` (1615:21) ← `fn` (1681:10) ← `(anonymous)` ← `_callNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:6491:11`) ← `_walkLogicalExpressionNode` (5472:28) ← `_walkExpressionNode` (5313:21) ← `_walkIfStatementNode` (5249:22) ← `_walkStatementOfTypeNode` (4980:26) ← `_walkStatementNode` (4959:20) ← `_walkStatementsNode` (4933:21) ← `_walkBlockStatementNode` (5053:25) ← `_walkStatementOfTypeNode` (4980:26) ← `_walkStatementNode` (4959:20) ← `_walkFunctionNode` (5924:19) ← `_walkStatementOfTypeNode` (4980:26) ← `_walkStatementNode` (4959:20) ← `_walkStatementsNode` (4933:21) ← `_walkBlockStatementNode` (5053:25) ← `_walkStatementOfTypeNode` (4980:26) ← `_walkStatementNode` (4959:20) ← `_walkFunctionNode` (5924:19) ← `_walkStatementOfTypeNode` (4980:26) ← `_walkStatementNode` (4959:20) ← `_walkStatementsNode` (4933:21) ← `_parseAndWalk` (8729:15) ← `parse` (8692:7) ← `(anonymous)` (`../node_modules/webpack/lib/module/NormalModule.js:1992:38`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/webpack/lib/module/NormalModule.js:1854:67`) ← `finishResult` (1501:24) ← `(anonymous)` (1482:5) ← `(anonymous)` ← `processResult` (`../node_modules/webpack/lib/module/NormalModule.js:1466:25`) ← `(anonymous)` (1652:4) ← `(anonymous)` (`../node_modules/webpack/lib/loaders/LoaderRunner.js:1002:56`) ← `iterateNormalLoaders` (551:30) ← `(anonymous)` (627:55) ← `processResource` (`../node_modules/webpack/lib/module/NormalModule.js:1572:22`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|    new |  +8.19ms | 0.0% → 0.1% |     0ms → 8.2ms |  0 → 10 | `codeGeneration` (`../node_modules/webpack/lib/optimize/ConcatenatedModule.js:1922:16`) ← `_codeGenerationModule` (`../node_modules/webpack/lib/Compilation.js:4773:23`) ← `(anonymous)` (4680:5) ← `dispatch` (`../node_modules/webpack/lib/util/async.js:109:19`) ← `eachLimit` (98:19) ← `runIteration` (`../node_modules/webpack/lib/Compilation.js:4670:24`) ← `_runCodeGenerationJobs` (4617:24) ← `codeGeneration` (4434:16) ← `(anonymous)` (4202:5) ← `(anonymous)` ← `args.<computed>` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:709:18`) ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|    new |  +7.37ms | 0.0% → 0.1% |     0ms → 7.4ms |   0 → 9 | `sortEvents` (`../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:788:20`) ← `foldNameEvents` (922:24) ← `analyzeScope` (1161:22) ← `_analyseModule` (`../node_modules/webpack/lib/optimize/ConcatenatedModule.js:3286:16`) ← `codeGeneration` (1922:16) ← `_codeGenerationModule` (`../node_modules/webpack/lib/Compilation.js:4773:23`) ← `(anonymous)` (4680:5) ← `dispatch` (`../node_modules/webpack/lib/util/async.js:109:19`) ← `eachLimit` (98:19) ← `runIteration` (`../node_modules/webpack/lib/Compilation.js:4670:24`) ← `_runCodeGenerationJobs` (4617:24) ← `codeGeneration` (4434:16) ← `(anonymous)` (4202:5) ← `(anonymous)` ← `args.<computed>` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:709:18`) ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|    new |  +6.55ms | 0.0% → 0.1% |     0ms → 6.6ms |   0 → 8 | `(anonymous)` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47`) ← `(anonymous)` ← `CALL_DELEGATE` (`../node_modules/tapable/lib/Hook.js:148:23`) ← `createParser` (`../node_modules/webpack/lib/module/NormalModuleFactory.js:2028:14`) ← `getParser` (2003:11) ← `applyCreateData` (1125:31) ← `(anonymous)` (1161:37) ← `_prepareModuleType` (1958:20) ← `(anonymous)` (1094:44) ← `(anonymous)` (501:40) ← `(anonymous)` (1194:7) ← `resolveRequestArray` (1813:21) ← `(anonymous)` (973:43) ← `(anonymous)` (501:40) ← `(anonymous)` (1278:38) ← `(anonymous)` ← `CALL_ASYNC_DELEGATE` (`../node_modules/tapable/lib/Hook.js:156:29`) ← `(anonymous)` (`../node_modules/webpack/lib/module/NormalModuleFactory.js:863:4`) ← `id` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:695:52`) ← `(anonymous)` ← `CALL_ASYNC_DELEGATE` (`../node_modules/tapable/lib/Hook.js:156:29`) ← `(anonymous)` (`../node_modules/webpack/lib/module/NormalModuleFactory.js:786:4`) ← `id` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:695:52`) ← `_next0` ← `(anonymous)` ← `args.<computed>` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:709:18`) ← `next` (`../node_modules/webpack/lib/externals/ExternalModuleFactoryPlugin.js:438:20`) ← `handleExternals` (423:29) ← `(anonymous)` (238:4) ← `id` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:695:52`) ← `(anonymous)` ← `CALL_ASYNC_DELEGATE` (`../node_modules/tapable/lib/Hook.js:156:29`) ← `(anonymous)` (`../node_modules/webpack/lib/module/NormalModuleFactory.js:1368:51`) ← `(anonymous)` ← `CALL_ASYNC_DELEGATE` (`../node_modules/tapable/lib/Hook.js:156:29`) ← `create` (`../node_modules/webpack/lib/module/NormalModuleFactory.js:1325:8`) ← `_factorizeModule` (`../node_modules/webpack/lib/Compilation.js:2434:18`) ← `_startProcessing2` (`../node_modules/webpack/lib/util/AsyncQueue.js:422:19`) ← `_startProcessing` (399:18) ← `_startQueued` (385:14) ← `_ensureProcessing` (360:19) ← `processImmediate` (`node:internal/timers:437:28`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|    new |  +6.55ms | 0.0% → 0.1% |     0ms → 6.6ms |   0 → 8 | `(anonymous)` (`../node_modules/webpack/lib/html/syntax-parser.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `parser` (`../node_modules/webpack/lib/html/syntax.js:33:16`) ← `get parser` (63:12) ← `(anonymous)` (`../node_modules/webpack/lib/html/HtmlParser.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/webpack/lib/html/HtmlModulesPlugin.js:49:34`) ← `get` (`../node_modules/webpack/lib/util/lazyModule.js:31:14`) ← `(anonymous)` (`../node_modules/webpack/lib/util/preloadModuleType.js:28:31`) ← `(anonymous)` (27:28) ← `id` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:675:56`) ← `(anonymous)` ← `CALL_ASYNC_DELEGATE` (`../node_modules/tapable/lib/Hook.js:156:29`) ← `_prepareModuleType` (`../node_modules/webpack/lib/module/NormalModuleFactory.js:1958:20`) ← `(anonymous)` (1094:44) ← `(anonymous)` (501:40) ← `(anonymous)` (1194:7) ← `resolveRequestArray` (1813:21) ← `(anonymous)` (973:43) ← `(anonymous)` (501:40) ← `(anonymous)` (1246:8) ← `(anonymous)` (1450:4) ← `finishResolved` (`../node_modules/enhanced-resolve/lib/Resolver.js:1057:26`) ← `(anonymous)` (1146:60) ← `(anonymous)` (1281:50) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/DescriptionFilePlugin.js:90:9`) ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/DescriptionFilePlugin.js:90:9`) ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/ResultPlugin.js:30:59`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/ResultPlugin.js:25:4`) ← `(anonymous)` ← `doResolve` (`../node_modules/enhanced-resolve/lib/Resolver.js:1198:11`) ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/NextPlugin.js:28:28`) ← `_next0` ← `_resume` ← `(anonymous)` ← `finish` (`../node_modules/enhanced-resolve/lib/SymlinkPlugin.js:81:20`) ← `walk` (154:18) ← `(anonymous)` (194:30) ← `runCallbacks` (`../node_modules/enhanced-resolve/lib/CachedInputFileSystem.js:48:22`) ← `(anonymous)` (487:5) ← `(anonymous)` (`node:fs:187:10`) |
|    new |  +6.55ms | 0.0% → 0.1% |     0ms → 6.6ms |   0 → 8 | `wrapSafe` (`node:internal/modules/cjs/loader:1578:18`) ← `(anonymous)` (1638:37) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/@babel/types/lib/index.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `_t` (`../node_modules/@babel/core/lib/transformation/file/file.js:28:12`) ← `(anonymous)` (1:1) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/@babel/core/lib/index.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/babel-loader/lib/index.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `loadLoader` (`../node_modules/webpack/lib/loaders/loadLoader.js:72:20`) ← `iteratePitchingLoaders` (`../node_modules/webpack/lib/loaders/LoaderRunner.js:648:32`) ← `runLoaders` (947:48) ← `_doBuild` (`../node_modules/webpack/lib/module/NormalModule.js:1451:10`) ← `build` (1811:7) ← `(anonymous)` (`../node_modules/webpack/lib/Compilation.js:1940:4`) ← `needBuild` (`../node_modules/webpack/lib/module/NormalModule.js:2201:11`) ← `_buildModule` (`../node_modules/webpack/lib/Compilation.js:1926:14`) ← `_startProcessing2` (`../node_modules/webpack/lib/util/AsyncQueue.js:422:19`) ← `_startProcessing` (399:18) ← `_startQueued` (385:14) ← `_ensureProcessing` (360:19) ← `processImmediate` (`node:internal/timers:437:28`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|    new |  +6.55ms | 0.0% → 0.1% |     0ms → 6.6ms |   0 → 8 | `wrapSafe` (`node:internal/modules/cjs/loader:1578:18`) ← `(anonymous)` (1638:37) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/webpack/lib/html/HtmlParser.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/webpack/lib/html/HtmlModulesPlugin.js:49:34`) ← `get` (`../node_modules/webpack/lib/util/lazyModule.js:31:14`) ← `(anonymous)` (`../node_modules/webpack/lib/util/preloadModuleType.js:28:31`) ← `(anonymous)` (27:28) ← `id` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:675:56`) ← `(anonymous)` ← `CALL_ASYNC_DELEGATE` (`../node_modules/tapable/lib/Hook.js:156:29`) ← `_prepareModuleType` (`../node_modules/webpack/lib/module/NormalModuleFactory.js:1958:20`) ← `(anonymous)` (1094:44) ← `(anonymous)` (501:40) ← `(anonymous)` (1194:7) ← `resolveRequestArray` (1813:21) ← `(anonymous)` (973:43) ← `(anonymous)` (501:40) ← `(anonymous)` (1246:8) ← `(anonymous)` (1450:4) ← `finishResolved` (`../node_modules/enhanced-resolve/lib/Resolver.js:1057:26`) ← `(anonymous)` (1146:60) ← `(anonymous)` (1281:50) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/DescriptionFilePlugin.js:90:9`) ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/DescriptionFilePlugin.js:90:9`) ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/ResultPlugin.js:30:59`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/ResultPlugin.js:25:4`) ← `(anonymous)` ← `doResolve` (`../node_modules/enhanced-resolve/lib/Resolver.js:1198:11`) ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/NextPlugin.js:28:28`) ← `_next0` ← `_resume` ← `(anonymous)` ← `finish` (`../node_modules/enhanced-resolve/lib/SymlinkPlugin.js:81:20`) ← `walk` (154:18) ← `(anonymous)` (194:30) ← `runCallbacks` (`../node_modules/enhanced-resolve/lib/CachedInputFileSystem.js:48:22`) ← `(anonymous)` (487:5) ← `(anonymous)` (`node:fs:187:10`)                                                                                                                                           |
|    new |  +5.73ms | 0.0% → 0.1% |     0ms → 5.7ms |   0 → 7 | `(anonymous)` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47`) ← `(anonymous)` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:1621:3`) ← `_withNodeIds` (4003:14) ← `callPathTap` (1615:21) ← `fn` (1681:10) ← `(anonymous)` ← `_walkStatementNode` (`../node_modules/webpack/lib/javascript/JavascriptParser.js:4959:20`) ← `_walkStatementsNode` (4933:21) ← `_walkBlockStatementNode` (5053:25) ← `_walkStatementOfTypeNode` (4980:26) ← `_walkStatementNode` (4959:20) ← `_walkFunctionNode` (5924:19) ← `_walkStatementOfTypeNode` (4980:26) ← `_walkStatementNode` (4959:20) ← `_walkStatementsNode` (4933:21) ← `_parseAndWalk` (8729:15) ← `parse` (8692:7) ← `(anonymous)` (`../node_modules/webpack/lib/module/NormalModule.js:1992:38`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/webpack/lib/module/NormalModule.js:1854:67`) ← `finishResult` (1501:24) ← `(anonymous)` (1482:5) ← `(anonymous)` ← `processResult` (`../node_modules/webpack/lib/module/NormalModule.js:1466:25`) ← `(anonymous)` (1652:4) ← `(anonymous)` (`../node_modules/webpack/lib/loaders/LoaderRunner.js:1002:56`) ← `iterateNormalLoaders` (551:30) ← `(anonymous)` (627:55) ← `processResource` (`../node_modules/webpack/lib/module/NormalModule.js:1572:22`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|    new |  +5.73ms | 0.0% → 0.1% |     0ms → 5.7ms |   0 → 7 | `Writable.write` (`node:internal/streams/writable:504:36`) ← `ondata` (`node:internal/streams/readable:1007:18`) ← `emit` (`node:events:465:44`) ← `Readable.read` (`node:internal/streams/readable:647:35`) ← `flow` (1280:14) ← `resume_` (1254:17) ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|    new |  +5.73ms | 0.0% → 0.1% |     0ms → 5.7ms |   0 → 7 | `_analyseModule` (`../node_modules/webpack/lib/optimize/ConcatenatedModule.js:3286:16`) ← `codeGeneration` (1922:16) ← `_codeGenerationModule` (`../node_modules/webpack/lib/Compilation.js:4773:23`) ← `(anonymous)` (4680:5) ← `dispatch` (`../node_modules/webpack/lib/util/async.js:109:19`) ← `eachLimit` (98:19) ← `runIteration` (`../node_modules/webpack/lib/Compilation.js:4670:24`) ← `_runCodeGenerationJobs` (4617:24) ← `codeGeneration` (4434:16) ← `(anonymous)` (4202:5) ← `(anonymous)` ← `args.<computed>` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:709:18`) ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|    new |  +5.73ms | 0.0% → 0.1% |     0ms → 5.7ms |   0 → 7 | `foldNameEvents` (`../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:922:24`) ← `analyzeScope` (1161:22) ← `_analyseModule` (`../node_modules/webpack/lib/optimize/ConcatenatedModule.js:3286:16`) ← `codeGeneration` (1922:16) ← `_codeGenerationModule` (`../node_modules/webpack/lib/Compilation.js:4773:23`) ← `(anonymous)` (4680:5) ← `dispatch` (`../node_modules/webpack/lib/util/async.js:109:19`) ← `eachLimit` (98:19) ← `runIteration` (`../node_modules/webpack/lib/Compilation.js:4670:24`) ← `_runCodeGenerationJobs` (4617:24) ← `codeGeneration` (4434:16) ← `(anonymous)` (4202:5) ← `(anonymous)` ← `args.<computed>` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:709:18`) ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|    new |  +5.73ms | 0.0% → 0.1% |     0ms → 5.7ms |   0 → 7 | `onMapping` (`../node_modules/webpack-sources/lib/helpers/streamChunksOfSourceMap.js:347:20`) ← `readMappings` (`../node_modules/webpack-sources/lib/helpers/readMappings.js:37:22`) ← `streamChunksOfSourceMapFinal` (`../node_modules/webpack-sources/lib/helpers/streamChunksOfSourceMap.js:309:38`) ← `module.exports` (472:18) ← `streamChunksOfCombinedSourceMap` (`../node_modules/webpack-sources/lib/helpers/streamChunksOfCombinedSourceMap.js:29:41`) ← `streamChunks` (`../node_modules/webpack-sources/lib/SourceMapSource.js:336:14`) ← `module.exports` (`../node_modules/webpack-sources/lib/helpers/streamChunks.js:38:18`) ← `streamChunks` (`../node_modules/webpack-sources/lib/ConcatSource.js:200:14`) ← `module.exports.getSourceAndMap` (`../node_modules/webpack-sources/lib/helpers/getFromStreamChunks.js:157:34`) ← `sourceAndMap` (`../node_modules/webpack-sources/lib/ConcatSource.js:189:14`) ← `extractSourceAndMap` (`../node_modules/webpack/lib/devtool/SourceMapDevToolPlugin.js:249:29`) ← `getTaskForFile` (295:24) ← `(anonymous)` (537:9) ← `(anonymous)` (`../node_modules/webpack/lib/cache/Cache.js:101:59`) ← `(anonymous)` ← `get` (`../node_modules/webpack/lib/cache/Cache.js:98:5`) ← `get` (`../node_modules/webpack/lib/cache/CacheFacade.js:141:5`) ← `(anonymous)` (`../node_modules/webpack/lib/devtool/SourceMapDevToolPlugin.js:499:7`) ← `each` (`../node_modules/webpack/lib/util/async.js:45:14`) ← `(anonymous)` (`../node_modules/webpack/lib/devtool/SourceMapDevToolPlugin.js:457:5`) ← `fn` (`../node_modules/webpack/lib/Compilation.js:874:12`) ← `id` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:695:52`) ← `id` (695:52) ← `_next3` ← `(anonymous)` ← `runMicrotasks` ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|    new |  +4.92ms | 0.0% → 0.1% |     0ms → 4.9ms |   0 → 6 | `(anonymous)` (`../node_modules/webpack/lib/optimize/InnerGraphPlugin.js:588:54`) ← `(anonymous)` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:720:47`) ← `_next2` ← `(anonymous)` ← `args.<computed>` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:709:18`) ← `(anonymous)` (`../node_modules/webpack/lib/optimize/FlagDependencyExportsPlugin.js:576:9`) ← `done` (`../node_modules/webpack/lib/util/async.js:53:15`) ← `each` (45:14) ← `(anonymous)` (`../node_modules/webpack/lib/optimize/FlagDependencyExportsPlugin.js:176:7`) ← `done` (`../node_modules/webpack/lib/util/async.js:53:15`) ← `each` (45:14) ← `(anonymous)` (`../node_modules/webpack/lib/optimize/FlagDependencyExportsPlugin.js:90:5`) ← `id` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:695:52`) ← `(anonymous)` ← `CALL_ASYNC_DELEGATE` (`../node_modules/tapable/lib/Hook.js:156:29`) ← `finish` (`../node_modules/webpack/lib/Compilation.js:3651:8`) ← `(anonymous)` (`../node_modules/webpack/lib/Compiler.js:1684:23`) ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |

### Improvements

Call stacks with the largest decrease in time spent in their leaf frame.

|  Change |    Delta |            % |            Time | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ------: | -------: | -----------: | --------------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| removed | -30.07ms |  0.5% → 0.0% |    30.1ms → 0ms |  19 → 0 | `wrapSafe` (`node:internal/modules/cjs/loader:1578:18`) ← `(anonymous)` (1638:37) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/webpack/lib/html/HtmlParser.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/webpack/lib/html/HtmlModulesPlugin.js:49:34`) ← `get` (`../node_modules/webpack/lib/util/lazyModule.js:31:14`) ← `(anonymous)` (`../node_modules/webpack/lib/util/preloadModuleType.js:28:31`) ← `(anonymous)` (27:28) ← `id` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:601:56`) ← `(anonymous)` ← `CALL_ASYNC_DELEGATE` (`../node_modules/tapable/lib/Hook.js:19:29`) ← `_prepareModuleType` (`../node_modules/webpack/lib/module/NormalModuleFactory.js:1894:20`) ← `(anonymous)` (1039:44) ← `(anonymous)` (436:40) ← `(anonymous)` (1139:7) ← `resolveRequestArray` (1755:21) ← `(anonymous)` (904:43) ← `(anonymous)` (436:40) ← `(anonymous)` (1191:8) ← `(anonymous)` (1395:4) ← `finishResolved` (`../node_modules/enhanced-resolve/lib/Resolver.js:1057:26`) ← `(anonymous)` (1146:60) ← `(anonymous)` (1281:50) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/DescriptionFilePlugin.js:90:9`) ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/DescriptionFilePlugin.js:90:9`) ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/ResultPlugin.js:30:59`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/ResultPlugin.js:25:4`) ← `(anonymous)` ← `doResolve` (`../node_modules/enhanced-resolve/lib/Resolver.js:1198:11`) ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/NextPlugin.js:28:28`) ← `_next0` ← `(anonymous)` ← `finish` (`../node_modules/enhanced-resolve/lib/SymlinkPlugin.js:81:20`) ← `walk` (154:18) ← `(anonymous)` (194:30) ← `runCallbacks` (`../node_modules/enhanced-resolve/lib/CachedInputFileSystem.js:48:22`) ← `(anonymous)` (487:5) ← `(anonymous)` (`node:fs:187:10`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  -66.5% | -17.89ms |  0.4% → 0.2% |  26.9ms → 9.0ms | 17 → 11 | `FastBuffer` (`node:internal/buffer:960:14`) ← `createUnsafeBuffer` (1094:28) ← `createPool` (`node:buffer:155:20`) ← `fromStringFast` (447:24) ← `fromString` (480:20) ← `from` (298:28) ← `_write` (`node:internal/streams/writable:453:16`) ← `Writable.write` (504:36) ← `ondata` (`node:internal/streams/readable:1007:18`) ← `emit` (`node:events:465:44`) ← `Readable.read` (`node:internal/streams/readable:647:35`) ← `flow` (1280:14) ← `resume_` (1254:17) ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  -70.4% | -15.60ms |  0.3% → 0.1% |  22.2ms → 6.6ms |  14 → 8 | `fromStringFast` (`node:buffer:447:24`) ← `fromString` (480:20) ← `from` (298:28) ← `_write` (`node:internal/streams/writable:453:16`) ← `Writable.write` (504:36) ← `ondata` (`node:internal/streams/readable:1007:18`) ← `emit` (`node:events:465:44`) ← `Readable.read` (`node:internal/streams/readable:647:35`) ← `flow` (1280:14) ← `resume_` (1254:17) ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  -54.0% | -15.38ms |  0.4% → 0.2% | 28.5ms → 13.1ms | 18 → 16 | `Readable.read` (`node:internal/streams/readable:647:35`) ← `flow` (1280:14) ← `resume_` (1254:17) ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| removed | -11.08ms |  0.2% → 0.0% |    11.1ms → 0ms |   7 → 0 | `_resolve` (`../node_modules/webpack/lib/javascript/ScopeAnalyzer.js:1044:10`) ← `analyzeScope` (1109:22) ← `_analyseModule` (`../node_modules/webpack/lib/optimize/ConcatenatedModule.js:3091:16`) ← `codeGeneration` (1773:16) ← `_codeGenerationModule` (`../node_modules/webpack/lib/Compilation.js:4525:23`) ← `(anonymous)` (4425:5) ← `dispatch` (`../node_modules/webpack/lib/util/async.js:103:19`) ← `eachLimit` (90:19) ← `runIteration` (`../node_modules/webpack/lib/Compilation.js:4417:24`) ← `_runCodeGenerationJobs` (4398:24) ← `codeGeneration` (4215:16) ← `(anonymous)` (3984:5) ← `(anonymous)` ← `(anonymous)` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:636:6`) ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  -71.2% | -10.15ms |  0.2% → 0.1% |  14.2ms → 4.1ms |   9 → 5 | `RegExp: (\\)?"@__(F\|R\|D\|M\|S\|A\|U\|I\|B\|L)-1190cdecf054ccb5e6d1fa8eeb24fd3d-(\d+)__@"` ← `serialize` (`../node_modules/terser-webpack-plugin/dist/serialize-javascript.js:82:36`) ← `(anonymous)` (`../node_modules/terser-webpack-plugin/dist/index.js:462:27`) ← `next` (`../node_modules/terser-webpack-plugin/dist/utils.js:65:18`) ← `(anonymous)` (60:22) ← `throttleAll` (59:21) ← `optimize` (`../node_modules/terser-webpack-plugin/dist/index.js:335:17`) ← `runMicrotasks` ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| removed |  -9.49ms |  0.1% → 0.0% |     9.5ms → 0ms |   6 → 0 | `(anonymous)` (`../node_modules/webpack/lib/html/syntax-parser.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/webpack/lib/html/HtmlParser.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/webpack/lib/html/HtmlModulesPlugin.js:49:34`) ← `get` (`../node_modules/webpack/lib/util/lazyModule.js:31:14`) ← `(anonymous)` (`../node_modules/webpack/lib/util/preloadModuleType.js:28:31`) ← `(anonymous)` (27:28) ← `id` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:601:56`) ← `(anonymous)` ← `CALL_ASYNC_DELEGATE` (`../node_modules/tapable/lib/Hook.js:19:29`) ← `_prepareModuleType` (`../node_modules/webpack/lib/module/NormalModuleFactory.js:1894:20`) ← `(anonymous)` (1039:44) ← `(anonymous)` (436:40) ← `(anonymous)` (1139:7) ← `resolveRequestArray` (1755:21) ← `(anonymous)` (904:43) ← `(anonymous)` (436:40) ← `(anonymous)` (1191:8) ← `(anonymous)` (1395:4) ← `finishResolved` (`../node_modules/enhanced-resolve/lib/Resolver.js:1057:26`) ← `(anonymous)` (1146:60) ← `(anonymous)` (1281:50) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/DescriptionFilePlugin.js:90:9`) ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/DescriptionFilePlugin.js:90:9`) ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/ResultPlugin.js:30:59`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/ResultPlugin.js:25:4`) ← `(anonymous)` ← `doResolve` (`../node_modules/enhanced-resolve/lib/Resolver.js:1198:11`) ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/NextPlugin.js:28:28`) ← `_next0` ← `(anonymous)` ← `finish` (`../node_modules/enhanced-resolve/lib/SymlinkPlugin.js:81:20`) ← `walk` (154:18) ← `(anonymous)` (194:30) ← `runCallbacks` (`../node_modules/enhanced-resolve/lib/CachedInputFileSystem.js:48:22`) ← `(anonymous)` (487:5) ← `(anonymous)` (`node:fs:187:10`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| removed |  -9.49ms |  0.1% → 0.0% |     9.5ms → 0ms |   6 → 0 | `compileFunctionForCJSLoader` ← `wrapSafe` (`node:internal/modules/cjs/loader:1578:18`) ← `(anonymous)` (1638:37) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/css-loader/node_modules/semver/index.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/css-loader/dist/index.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/css-loader/dist/cjs.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `loadLoader` (`../node_modules/webpack/lib/loaders/loadLoader.js:70:20`) ← `iteratePitchingLoaders` (`../node_modules/webpack/lib/loaders/LoaderRunner.js:568:32`) ← `runLoaders` (857:48) ← `_doBuild` (`../node_modules/webpack/lib/module/NormalModule.js:1405:10`) ← `build` (1765:7) ← `(anonymous)` (`../node_modules/webpack/lib/Compilation.js:1850:4`) ← `needBuild` (`../node_modules/webpack/lib/module/NormalModule.js:2156:11`) ← `_buildModule` (`../node_modules/webpack/lib/Compilation.js:1836:14`) ← `_startProcessing2` (`../node_modules/webpack/lib/util/AsyncQueue.js:398:19`) ← `_startProcessing` (375:18) ← `_ensureProcessing` (345:19) ← `processImmediate` (`node:internal/timers:437:28`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  -58.6% |  -9.27ms |  0.2% → 0.1% |  15.8ms → 6.6ms |  10 → 8 | `(anonymous)` (`../node_modules/@babel/traverse/lib/path/index.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/@babel/traverse/lib/context.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/@babel/traverse/lib/traverse-node.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/@babel/traverse/lib/path/context.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/@babel/traverse/lib/index.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/@babel/helper-remap-async-to-generator/lib/index.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/@babel/plugin-transform-async-generator-functions/lib/index.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/@babel/preset-env/lib/available-plugins.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/@babel/preset-env/lib/filter-items.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `(anonymous)` (`../node_modules/@babel/preset-env/lib/index.js:1:1`) ← `(anonymous)` (`node:internal/modules/cjs/loader:1638:37`) ← `(anonymous)` (1785:37) ← `(anonymous)` (1414:33) ← `(anonymous)` (1152:24) ← `traceSync` (`node:diagnostics_channel:320:12`) ← `wrapModuleLoad` (`node:internal/modules/cjs/loader:228:24`) ← `(anonymous)` (1437:36) ← `require` (`node:internal/modules/helpers:134:19`) ← `Object.defineProperty.value` (`../node_modules/@babel/core/lib/errors/rewrite-stack-trace.js:54:41`) ← `loadCjsDefault` (`../node_modules/@babel/core/lib/config/files/module-types.js:49:24`) ← `loadCodeDefault` (91:26) ← `requireModule` (`../node_modules/@babel/core/lib/config/files/plugins.js:204:24`) ← `loadPreset` (64:21) ← `createDescriptor` (`../node_modules/@babel/core/lib/config/config-descriptors.js:110:27`) ← `step` (`../node_modules/gensync/index.js:258:17`) ← `evaluateAsync` (257:23) ← `(anonymous)` (43:23) ← `async` (33:22) ← `(anonymous)` (206:52) ← `createDescriptors` (`../node_modules/@babel/core/lib/config/config-descriptors.js:101:28`) ← `createPresetDescriptors` (95:34) ← `(anonymous)` (56:93) ← `(anonymous)` (`../node_modules/@babel/core/lib/gensync-utils/async.js:20:43`) ← `step` (`../node_modules/gensync/index.js:258:17`) ← `evaluateAsync` (257:23) ← `errback` (96:22) ← `errback` (`../node_modules/@babel/core/lib/gensync-utils/async.js:63:21`) ← `async` (`../node_modules/gensync/index.js:184:20`) ← `(anonymous)` (206:52) ← `cachedFunction` (`../node_modules/@babel/core/lib/config/caching.js:42:34`) ← `mergeChainOpts` (`../node_modules/@babel/core/lib/config/config-chain.js:343:25`) ← `chainWalker` (256:31) ← `buildRootChain` (53:25) ← `loadPrivatePartialConfig` (`../node_modules/@babel/core/lib/config/partial.js:47:35`) ← `loadPartialConfig` (105:28) ← `step` (`../node_modules/gensync/index.js:258:17`) ← `evaluateAsync` (257:23) ← `(anonymous)` (92:26) ← `async` (91:20) ← `Object.defineProperty.value` (`../node_modules/@babel/core/lib/errors/rewrite-stack-trace.js:45:41`) ← `loadPartialConfigAsync` (`../node_modules/@babel/core/lib/config/index.js:33:32`) ← `loader` (`../node_modules/babel-loader/lib/index.js:109:22`) ← `webpackLoader` (91:34) ← `LOADER_EXECUTION` (`../node_modules/webpack/lib/loaders/LoaderRunner.js:479:44`) ← `runSyncOrAsync` (430:24) ← `iterateNormalLoaders` (551:30) ← `(anonymous)` (627:55) ← `processResource` (`../node_modules/webpack/lib/module/NormalModule.js:1572:22`) |
|  -58.6% |  -9.27ms |  0.2% → 0.1% |  15.8ms → 6.6ms |  10 → 8 | `readlink` ← `readlink` (`node:fs:1767:18`) ← `provide` (`../node_modules/enhanced-resolve/lib/CachedInputFileSystem.js:431:9`) ← `read` (`../node_modules/enhanced-resolve/lib/SymlinkPlugin.js:193:18`) ← `(anonymous)` (51:31) ← `(anonymous)` ← `doResolve` (`../node_modules/enhanced-resolve/lib/Resolver.js:1198:11`) ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/FileExistsPlugin.js:32:19`) ← `runCallbacks` (`../node_modules/enhanced-resolve/lib/CachedInputFileSystem.js:48:22`) ← `(anonymous)` (487:5) ← `callback` (`../node_modules/graceful-fs/polyfills.js:301:25`) ← `(anonymous)` (`node:fs:196:10`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  -91.4% |  -8.68ms | 0.1% → <0.1% |   9.5ms → 0.8ms |   6 → 1 | `base64VLQ_encode` (`../node_modules/source-map-js/lib/base64-vlq.js:92:43`) ← `SourceMapGenerator_serializeMappings` (`../node_modules/source-map-js/lib/source-map-generator.js:331:48`) ← `SourceMapGenerator_toJSON` (416:37) ← `normalizeSourceMapForRuntime` (`../node_modules/css-loader/dist/utils.js:728:38`) ← `getModuleCode` (779:23) ← `loader` (`../node_modules/css-loader/dist/index.js:19:22`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  -91.4% |  -8.68ms | 0.1% → <0.1% |   9.5ms → 0.8ms |   6 → 1 | `write` (`node:buffer:635:12`) ← `fromStringFast` (447:24) ← `fromString` (480:20) ← `from` (298:28) ← `_write` (`node:internal/streams/writable:453:16`) ← `Writable.write` (504:36) ← `ondata` (`node:internal/streams/readable:1007:18`) ← `emit` (`node:events:465:44`) ← `Readable.read` (`node:internal/streams/readable:647:35`) ← `flow` (1280:14) ← `resume_` (1254:17) ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| removed |  -7.91ms |  0.1% → 0.0% |     7.9ms → 0ms |   5 → 0 | `addNames` (`../node_modules/ajv/dist/compile/codegen/index.js:637:18`) ← `get names` (234:14) ← `(anonymous)` (181:34) ← `get names` (180:14) ← `get names` (234:14) ← `(anonymous)` (181:34) ← `get names` (180:14) ← `get names` (234:14) ← `(anonymous)` (181:34) ← `get names` (180:14) ← `get names` (234:14) ← `(anonymous)` (181:34) ← `get names` (180:14) ← `get names` (234:14) ← `(anonymous)` (181:34) ← `get names` (180:14) ← `get names` (234:14) ← `(anonymous)` (181:34) ← `get names` (180:14) ← `get names` (234:14) ← `(anonymous)` (181:34) ← `get names` (180:14) ← `get names` (234:14) ← `(anonymous)` (181:34) ← `get names` (180:14) ← `get names` (234:14) ← `(anonymous)` (181:34) ← `get names` (180:14) ← `(anonymous)` (181:34) ← `get names` (180:14) ← `optimize` (594:13) ← `compileSchema` (`../node_modules/ajv/dist/compile/index.js:33:23`) ← `_compileSchemaEnv` (`../node_modules/ajv/dist/core.js:469:22`) ← `compile` (158:12) ← `compileSchema` (`../node_modules/schema-utils/dist/validate.js:433:23`) ← `validate` (526:18) ← `getOptions` (`../node_modules/webpack/lib/module/NormalModule.js:1169:16`) ← `loader` (`../node_modules/css-loader/dist/index.js:19:22`) ← `LOADER_EXECUTION` (`../node_modules/webpack/lib/loaders/LoaderRunner.js:426:44`) ← `runSyncOrAsync` (377:24) ← `iterateNormalLoaders` (497:30) ← `(anonymous)` (548:55) ← `processResource` (`../node_modules/webpack/lib/module/NormalModule.js:1531:22`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| removed |  -7.91ms |  0.1% → 0.0% |     7.9ms → 0ms |   5 → 0 | `codeGeneration` (`../node_modules/webpack/lib/optimize/ConcatenatedModule.js:1773:16`) ← `_codeGenerationModule` (`../node_modules/webpack/lib/Compilation.js:4525:23`) ← `(anonymous)` (4425:5) ← `dispatch` (`../node_modules/webpack/lib/util/async.js:103:19`) ← `eachLimit` (90:19) ← `runIteration` (`../node_modules/webpack/lib/Compilation.js:4417:24`) ← `_runCodeGenerationJobs` (4398:24) ← `codeGeneration` (4215:16) ← `(anonymous)` (3984:5) ← `(anonymous)` ← `(anonymous)` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:636:6`) ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| removed |  -7.91ms |  0.1% → 0.0% |     7.9ms → 0ms |   5 → 0 | `curPosition` (`../node_modules/@babel/parser/lib/index.js:5324:14`) ← `finishToken` (5938:14) ← `getTokenFromCode` (6179:19) ← `getTokenFromCode` (4783:19) ← `nextToken` (5791:12) ← `next` (5702:7) ← `parseIdentifierName` (12211:22) ← `parseIdentifier` (12196:18) ← `parseExprAtom` (11294:16) ← `parseExprAtom` (4769:16) ← `parseExprSubscripts` (11095:22) ← `parseUpdate` (11076:14) ← `parseMaybeUnary` (11027:18) ← `parseMaybeUnaryOrPrivate` (10915:27) ← `parseExprOps` (10918:15) ← `parseMaybeConditional` (10895:24) ← `parseMaybeAssign` (10822:19) ← `(anonymous)` (10817:28) ← `allowInAnd` (12432:13) ← `parseMaybeAssignAllowIn` (10816:26) ← `parseVar` (13395:11) ← `parseVarStatement` (13245:20) ← `parseStatementContent` (12786:24) ← `parseStatementLike` (12779:21) ← `parseStatementListItem` (12763:25) ← `parseBlockOrModuleBlockBody` (13328:30) ← `parseBlockBody` (13323:17) ← `parseBlock` (13305:13) ← `parseFunctionBody` (12106:20) ← `parseFunctionBodyAndFinish` (12102:29) ← `(anonymous)` (13461:45) ← `withSmartMixTopicForbiddingContext` (12405:37) ← `parseFunction` (13437:16) ← `parseFunctionStatement` (13140:25) ← `parseStatementContent` (12786:24) ← `parseStatementLike` (12779:21) ← `parseStatementListItem` (12763:25) ← `parseExportDeclaration` (13946:25) ← `maybeParseExportDeclaration` (13901:30) ← `parseExport` (13797:14) ← `parseStatementContent` (12786:24) ← `parseStatementLike` (12779:21) ← `parseModuleItem` (12760:18) ← `parseBlockOrModuleBlockBody` (13328:30) ← `parseBlockBody` (13323:17) ← `parseProgram` (12636:15) ← `parseTopLevel` (12628:16) ← `parse` (14499:8) ← `parse` (14511:15) ← `parser` (`../node_modules/@babel/core/lib/parser/index.js:22:17`) ← `normalizeFile` (`../node_modules/@babel/core/lib/transformation/normalize-file.js:52:24`) ← `run` (`../node_modules/@babel/core/lib/transformation/index.js:21:14`) ← `transform` (`../node_modules/@babel/core/lib/transform.js:19:55`) ← `step` (`../node_modules/gensync/index.js:258:17`) ← `(anonymous)` (269:30) ← `async.call.result.err.err` (219:9)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| removed |  -7.91ms |  0.1% → 0.0% |     7.9ms → 0ms |   5 → 0 | `findIdentifiers` (`../node_modules/webpack/lib/optimize/ConcatenatedModule.js:152:25`) ← `codeGeneration` (1773:16) ← `_codeGenerationModule` (`../node_modules/webpack/lib/Compilation.js:4525:23`) ← `(anonymous)` (4425:5) ← `dispatch` (`../node_modules/webpack/lib/util/async.js:103:19`) ← `eachLimit` (90:19) ← `runIteration` (`../node_modules/webpack/lib/Compilation.js:4417:24`) ← `_runCodeGenerationJobs` (4398:24) ← `codeGeneration` (4215:16) ← `(anonymous)` (3984:5) ← `(anonymous)` ← `(anonymous)` (`../node_modules/webpack/lib/debug/ProfilingPlugin.js:636:6`) ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| removed |  -7.91ms |  0.1% → 0.0% |     7.9ms → 0ms |   5 → 0 | `stat` ← `stat` (`node:fs:1654:14`) ← `(anonymous)` (`../node_modules/graceful-fs/polyfills.js:296:21`) ← `provide` (`../node_modules/enhanced-resolve/lib/CachedInputFileSystem.js:431:9`) ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/FileExistsPlugin.js:29:34`) ← `(anonymous)` ← `doResolve` (`../node_modules/enhanced-resolve/lib/Resolver.js:1198:11`) ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/NextPlugin.js:28:28`) ← `_next0` ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/AliasFieldPlugin.js:44:34`) ← `(anonymous)` ← `doResolve` (`../node_modules/enhanced-resolve/lib/Resolver.js:1198:11`) ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/AppendPlugin.js:30:30`) ← `_next1` ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/Resolver.js:1264:53`) ← `(anonymous)` ← `(anonymous)` (`../node_modules/enhanced-resolve/lib/FileExistsPlugin.js:32:19`) ← `runCallbacks` (`../node_modules/enhanced-resolve/lib/CachedInputFileSystem.js:48:22`) ← `(anonymous)` (487:5) ← `callback` (`../node_modules/graceful-fs/polyfills.js:301:25`) ← `(anonymous)` (`node:fs:196:10`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  -54.0% |  -7.69ms |  0.2% → 0.1% |  14.2ms → 6.6ms |   9 → 8 | `serialize` (`../node_modules/terser-webpack-plugin/dist/serialize-javascript.js:82:36`) ← `(anonymous)` (`../node_modules/terser-webpack-plugin/dist/index.js:462:27`) ← `next` (`../node_modules/terser-webpack-plugin/dist/utils.js:65:18`) ← `(anonymous)` (60:22) ← `throttleAll` (59:21) ← `optimize` (`../node_modules/terser-webpack-plugin/dist/index.js:335:17`) ← `runMicrotasks` ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  -10.6% |  -7.37ms |         1.1% | 69.6ms → 62.3ms | 44 → 76 | `fromList` (`node:internal/streams/readable:1582:18`) ← `Readable.read` (647:35) ← `flow` (1280:14) ← `resume_` (1254:17) ← `processTicksAndRejections` (`node:internal/process/task_queues:72:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  -63.0% |  -6.98ms |  0.2% → 0.1% |  11.1ms → 4.1ms |   7 → 5 | `writev` (`node:fs:940:16`) ← `writevAll` (`node:internal/fs/streams:451:19`) ← `WriteStream._writev` (497:41) ← `doWrite` (`node:internal/streams/writable:587:17`) ← `clearBuffer` (744:21) ← `onwrite` (615:17) ← `(anonymous)` (`node:internal/fs/streams:482:52`) ← `(anonymous)` (423:48) ← `wrapper` (`node:fs:812:19`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
