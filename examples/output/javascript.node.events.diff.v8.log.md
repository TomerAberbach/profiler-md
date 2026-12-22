# Trace diff

Recorded 188,443 → 188,104 events (-339, -0.2%) over 12.95s → 9.76s (-3.198s, -24.7%).

| Category    | Change |     Delta |             % |              Time |             Count |
| ----------- | -----: | --------: | ------------: | ----------------: | ----------------: |
| Compilation | -10.8% | -678.28ms | 48.3% → 57.2% |     6.26s → 5.58s |     9,285 → 9,278 |
| Parsing     | -27.6% | -117.84ms |   3.3% → 3.2% | 426.4ms → 308.6ms |   36,289 → 36,551 |
| Other       |      — |       0ms |          0.0% |               0ms | 137,940 → 137,316 |
| Script      |      — |       0ms |          0.0% |               0ms |     4,929 → 4,959 |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

#### Improvements

Thread spans with the largest decrease in time, excluding child spans. Categories account for at least 1.0% of self time on the base or the current side.

| Change |     Delta |             % |              Time |           Count |            Mean |             Max | Span                  |
| -----: | --------: | ------------: | ----------------: | --------------: | --------------: | --------------: | --------------------- |
|  -9.9% | -603.41ms | 47.1% → 56.3% |     6.10s → 5.49s |   1,504 → 1,495 |   4.1ms → 3.7ms | 90.5ms → 40.9ms | `turbofan`            |
| -48.0% |  -42.93ms |   0.7% → 0.5% |   89.4ms → 46.5ms |   4,574 → 4,604 | 19.6µs → 10.1µs |  12.3ms → 7.8ms | `interpreter`         |
| -24.9% |  -39.47ms |          1.2% | 158.3ms → 118.8ms | 17,228 → 17,380 |   9.2µs → 6.8µs | 21.4ms → 12.7ms | `preparse-resolution` |
| -30.5% |  -33.87ms |   0.9% → 0.8% |  110.9ms → 77.0ms | 10,854 → 10,911 |  10.2µs → 7.1µs | 87.9ms → 56.1ms | `parse`               |
| -41.5% |  -31.90ms |   0.6% → 0.5% |   76.9ms → 45.0ms |   2,465 → 2,477 | 31.2µs → 18.1µs |   5.0ms → 2.2ms | `baseline`            |
| -39.4% |  -30.32ms |   0.6% → 0.5% |   77.0ms → 46.6ms |   4,289 → 4,318 | 17.9µs → 10.8µs |   9.9ms → 0.6ms | `parse-function`      |
| -18.4% |  -12.92ms |   0.5% → 0.6% |   70.4ms → 57.4ms |   3,842 → 3,866 | 18.3µs → 14.9µs |   8.6ms → 8.3ms | `full-parse`          |
| -12.4% |   -1.22ms |          0.1% |     9.8ms → 8.6ms |              74 |           0.1ms |   7.2ms → 6.7ms | `parse-eval`          |
| -44.9% |  -35.00µs |         <0.1% |    0.1ms → 43.0µs |               2 | 39.0µs → 21.5µs |  0.1ms → 25.0µs | `parse-script`        |
|  -7.9% |  -34.00µs |         <0.1% |             0.4ms |              74 |   5.9µs → 5.4µs |           0.1ms | `interpreter-eval`    |

##### Compilation

| Change |     Delta |             % |            Time |         Count |            Mean |             Max | Span               |
| -----: | --------: | ------------: | --------------: | ------------: | --------------: | --------------: | ------------------ |
|  -9.9% | -603.41ms | 47.1% → 56.3% |   6.10s → 5.49s | 1,504 → 1,495 |   4.1ms → 3.7ms | 90.5ms → 40.9ms | `turbofan`         |
| -48.0% |  -42.93ms |   0.7% → 0.5% | 89.4ms → 46.5ms | 4,574 → 4,604 | 19.6µs → 10.1µs |  12.3ms → 7.8ms | `interpreter`      |
| -41.5% |  -31.90ms |   0.6% → 0.5% | 76.9ms → 45.0ms | 2,465 → 2,477 | 31.2µs → 18.1µs |   5.0ms → 2.2ms | `baseline`         |
|  -7.9% |  -34.00µs |         <0.1% |           0.4ms |            74 |   5.9µs → 5.4µs |           0.1ms | `interpreter-eval` |

##### Parsing

| Change |    Delta |           % |              Time |           Count |            Mean |             Max | Span                  |
| -----: | -------: | ----------: | ----------------: | --------------: | --------------: | --------------: | --------------------- |
| -24.9% | -39.47ms |        1.2% | 158.3ms → 118.8ms | 17,228 → 17,380 |   9.2µs → 6.8µs | 21.4ms → 12.7ms | `preparse-resolution` |
| -30.5% | -33.87ms | 0.9% → 0.8% |  110.9ms → 77.0ms | 10,854 → 10,911 |  10.2µs → 7.1µs | 87.9ms → 56.1ms | `parse`               |
| -39.4% | -30.32ms | 0.6% → 0.5% |   77.0ms → 46.6ms |   4,289 → 4,318 | 17.9µs → 10.8µs |   9.9ms → 0.6ms | `parse-function`      |
| -18.4% | -12.92ms | 0.5% → 0.6% |   70.4ms → 57.4ms |   3,842 → 3,866 | 18.3µs → 14.9µs |   8.6ms → 8.3ms | `full-parse`          |
| -12.4% |  -1.22ms |        0.1% |     9.8ms → 8.6ms |              74 |           0.1ms |   7.2ms → 6.7ms | `parse-eval`          |
| -44.9% | -35.00µs |       <0.1% |    0.1ms → 43.0µs |               2 | 39.0µs → 21.5µs |  0.1ms → 25.0µs | `parse-script`        |

#### Parents

Parent spans with the largest change in contribution to each span's self time.

##### `preparse-resolution`

| Change |    Delta |             % |            Time |         Count |            Mean |             Max | Parent                |
| -----: | -------: | ------------: | --------------: | ------------: | --------------: | --------------: | --------------------- |
| -26.7% | -24.64ms | 58.4% → 57.1% | 92.4ms → 67.8ms | 6,198 → 6,220 | 14.9µs → 10.9µs | 21.4ms → 12.7ms | `parse`               |
| -21.9% | -12.37ms | 35.7% → 37.2% | 56.5ms → 44.1ms | 6,130 → 6,204 |   9.2µs → 7.1µs |   2.7ms → 1.5ms | `preparse-resolution` |
| -26.3% |  -2.46ms |   5.9% → 5.8% |   9.3ms → 6.9ms | 4,900 → 4,956 |   1.9µs → 1.4µs |   0.9ms → 0.2ms | `full-parse`          |

##### `parse`

|  Change |    Delta |             % |            Time |         Count |            Mean |             Max | Parent                |
| ------: | -------: | ------------: | --------------: | ------------: | --------------: | --------------: | --------------------- |
|  -35.6% | -32.25ms | 81.6% → 75.6% | 90.5ms → 58.3ms |     957 → 960 |           0.1ms | 87.9ms → 56.1ms | `full-parse`          |
|  -41.9% |  -4.02ms |   8.6% → 7.2% |   9.6ms → 5.6ms | 3,384 → 3,403 |   2.8µs → 1.6µs |   2.5ms → 0.1ms | `preparse-resolution` |
| +113.0% |  +2.65ms |   2.1% → 6.5% |   2.3ms → 5.0ms |     538 → 539 |   4.4µs → 9.3µs |   0.1ms → 3.0ms | `parse-function`      |
|   -2.9% |  -0.25ms |  7.6% → 10.6% |   8.4ms → 8.2ms | 5,974 → 6,007 |           1.4µs |           1.8ms | `parse`               |
|  -25.0% |  -7.00µs |         <0.1% | 28.0µs → 21.0µs |             1 | 28.0µs → 21.0µs | 28.0µs → 21.0µs | `parse-script`        |

##### `full-parse`

| Change |    Delta |             % |            Time |         Count |            Mean |             Max | Parent           |
| -----: | -------: | ------------: | --------------: | ------------: | --------------: | --------------: | ---------------- |
| -24.9% |  -2.15ms | 12.3% → 11.3% |   8.6ms → 6.5ms |            74 |           0.1ms |   1.1ms → 0.4ms | `parse-eval`     |
|  -4.1% |  -2.14ms | 74.8% → 87.9% | 52.6ms → 50.5ms | 3,730 → 3,759 | 14.1µs → 13.4µs |   2.7ms → 8.3ms | `parse-function` |
| -21.8% | -17.00µs |          0.1% |           0.1ms |       19 → 17 |   4.1µs → 3.6µs | 15.0µs → 13.0µs | `parse`          |

### Total time

#### Improvements

Thread spans with the largest decrease in time, including child spans. Categories account for at least 1.0% of self time on the base or the current side.

| Change |     Delta |             % |              Time |           Count |            Mean |               Max | Span                  |
| -----: | --------: | ------------: | ----------------: | --------------: | --------------: | ----------------: | --------------------- |
|  -9.9% | -603.41ms | 47.1% → 56.3% |     6.10s → 5.49s |   1,504 → 1,495 |   4.1ms → 3.7ms |   90.5ms → 40.9ms | `turbofan`            |
| -26.4% |  -88.88ms |   2.6% → 2.5% | 337.1ms → 248.2ms |   3,842 → 3,866 |           0.1ms | 253.7ms → 181.0ms | `full-parse`          |
| -28.0% |  -78.85ms |   2.2% → 2.1% | 281.5ms → 202.7ms |              74 |   3.8ms → 2.7ms | 260.9ms → 187.7ms | `parse-eval`          |
| -27.3% |  -70.83ms |   2.0% → 1.9% | 259.5ms → 188.7ms | 10,854 → 10,911 | 23.9µs → 17.3µs | 253.7ms → 180.9ms | `parse`               |
| -25.8% |  -43.49ms |          1.3% | 168.4ms → 124.9ms | 17,228 → 17,380 |   9.8µs → 7.2µs |   54.7ms → 39.2ms | `preparse-resolution` |
| -48.0% |  -42.93ms |   0.7% → 0.5% |   89.4ms → 46.5ms |   4,574 → 4,604 | 19.6µs → 10.1µs |    12.3ms → 7.8ms | `interpreter`         |
| -41.5% |  -31.90ms |   0.6% → 0.5% |   76.9ms → 45.0ms |   2,465 → 2,477 | 31.2µs → 18.1µs |     5.0ms → 2.2ms | `baseline`            |
| -22.1% |  -29.93ms |   1.0% → 1.1% | 135.2ms → 105.2ms |   4,289 → 4,318 | 31.5µs → 24.4µs |     9.9ms → 9.4ms | `parse-function`      |
| -39.1% |  -43.00µs |         <0.1% |             0.1ms |               2 |  0.1ms → 33.5µs |    0.1ms → 49.0µs | `parse-script`        |
|  -7.9% |  -34.00µs |         <0.1% |             0.4ms |              74 |   5.9µs → 5.4µs |             0.1ms | `interpreter-eval`    |

##### Compilation

| Change |     Delta |             % |            Time |         Count |            Mean |             Max | Span               |
| -----: | --------: | ------------: | --------------: | ------------: | --------------: | --------------: | ------------------ |
|  -9.9% | -603.41ms | 47.1% → 56.3% |   6.10s → 5.49s | 1,504 → 1,495 |   4.1ms → 3.7ms | 90.5ms → 40.9ms | `turbofan`         |
| -48.0% |  -42.93ms |   0.7% → 0.5% | 89.4ms → 46.5ms | 4,574 → 4,604 | 19.6µs → 10.1µs |  12.3ms → 7.8ms | `interpreter`      |
| -41.5% |  -31.90ms |   0.6% → 0.5% | 76.9ms → 45.0ms | 2,465 → 2,477 | 31.2µs → 18.1µs |   5.0ms → 2.2ms | `baseline`         |
|  -7.9% |  -34.00µs |         <0.1% |           0.4ms |            74 |   5.9µs → 5.4µs |           0.1ms | `interpreter-eval` |

##### Parsing

| Change |    Delta |           % |              Time |           Count |            Mean |               Max | Span                  |
| -----: | -------: | ----------: | ----------------: | --------------: | --------------: | ----------------: | --------------------- |
| -26.4% | -88.88ms | 2.6% → 2.5% | 337.1ms → 248.2ms |   3,842 → 3,866 |           0.1ms | 253.7ms → 181.0ms | `full-parse`          |
| -28.0% | -78.85ms | 2.2% → 2.1% | 281.5ms → 202.7ms |              74 |   3.8ms → 2.7ms | 260.9ms → 187.7ms | `parse-eval`          |
| -27.3% | -70.83ms | 2.0% → 1.9% | 259.5ms → 188.7ms | 10,854 → 10,911 | 23.9µs → 17.3µs | 253.7ms → 180.9ms | `parse`               |
| -25.8% | -43.49ms |        1.3% | 168.4ms → 124.9ms | 17,228 → 17,380 |   9.8µs → 7.2µs |   54.7ms → 39.2ms | `preparse-resolution` |
| -22.1% | -29.93ms | 1.0% → 1.1% | 135.2ms → 105.2ms |   4,289 → 4,318 | 31.5µs → 24.4µs |     9.9ms → 9.4ms | `parse-function`      |
| -39.1% | -43.00µs |       <0.1% |             0.1ms |               2 |  0.1ms → 33.5µs |    0.1ms → 49.0µs | `parse-script`        |

#### Functions

Functions with the largest change in contribution to each span's total time.

##### `turbofan`

| Change |     Delta |           % |              Time |  Count |            Mean |             Max | Function                    | Location                                                          |
| -----: | --------: | ----------: | ----------------: | -----: | --------------: | --------------: | --------------------------- | ----------------------------------------------------------------- |
| -38.6% | -104.25ms | 4.4% → 3.0% | 270.0ms → 165.8ms |  7 → 8 | 38.6ms → 20.7ms | 66.1ms → 37.2ms | `scan`                      | `./node_modules/typescript/lib/typescript.js:12765:16 → 12895:16` |
| -96.0% |  -86.88ms | 1.5% → 0.1% |    90.5ms → 3.6ms |      1 |  90.5ms → 3.6ms |  90.5ms → 3.6ms | `getEffectiveModifierFlags` | `./node_modules/typescript/lib/typescript.js:19592:35 → 20575:35` |
| -30.3% |  -40.33ms | 2.2% → 1.7% |  133.3ms → 92.9ms |  8 → 7 | 16.7ms → 13.3ms | 23.5ms → 29.6ms | `isRelatedTo`               | `./node_modules/typescript/lib/typescript.js:66493:25 → 67753:25` |
| -63.5% |  -39.92ms | 1.0% → 0.4% |   62.9ms → 23.0ms |  4 → 3 |  15.7ms → 7.7ms | 48.3ms → 10.6ms | `createNodeArray`           | `./node_modules/typescript/lib/typescript.js:23794:27 → 24844:27` |
| -48.3% |  -38.56ms | 1.3% → 0.8% |   79.9ms → 41.3ms | 10 → 8 |   8.0ms → 5.2ms |  17.1ms → 7.1ms | `bindChildren`              | `./node_modules/typescript/lib/typescript.js:45235:24 → 46428:24` |

##### `full-parse`

| Change |    Delta |             % |              Time | Count |              Mean |               Max | Function                           | Location                                                          |
| -----: | -------: | ------------: | ----------------: | ----: | ----------------: | ----------------: | ---------------------------------- | ----------------------------------------------------------------- |
| -28.7% | -72.77ms | 75.3% → 72.9% | 253.7ms → 181.0ms |     1 | 253.7ms → 181.0ms | 253.7ms → 181.0ms | `(anonymous)`                      | `./node_modules/typescript/lib/typescript.js:1:1`                 |
| -79.4% |  -2.12ms |   0.8% → 0.2% |     2.7ms → 0.6ms |     1 |     2.7ms → 0.6ms |     2.7ms → 0.6ms | `(anonymous)`                      | `node:internal/streams/writable:1:1`                              |
| -92.7% |  -0.54ms |  0.2% → <0.1% |    0.6ms → 43.0µs |     1 |    0.6ms → 43.0µs |    0.6ms → 43.0µs | `checkTypeArguments`               | `./node_modules/typescript/lib/typescript.js:76761:30 → 78056:30` |
| -97.2% |  -0.53ms |  0.2% → <0.1% |    0.5ms → 15.0µs |     1 |    0.5ms → 15.0µs |    0.5ms → 15.0µs | `parseExpectedJSDoc`               | `./node_modules/typescript/lib/typescript.js:32136:30 → 33191:30` |
| -91.0% |  -0.48ms |  0.2% → <0.1% |    0.5ms → 48.0µs |     1 |    0.5ms → 48.0µs |    0.5ms → 48.0µs | `parseJsonConfigFileContentWorker` | `./node_modules/typescript/lib/typescript.js:41170:42 → 42261:42` |

##### `parse-eval`

|  Change |    Delta |             % |              Time | Count |              Mean |               Max | Function      | Location                                          |
| ------: | -------: | ------------: | ----------------: | ----: | ----------------: | ----------------: | ------------- | ------------------------------------------------- |
|  -28.1% | -73.23ms | 92.7% → 92.6% | 260.9ms → 187.7ms |     1 | 260.9ms → 187.7ms | 260.9ms → 187.7ms | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:1:1` |
|  -78.5% |  -2.18ms |   1.0% → 0.3% |     2.8ms → 0.6ms |     1 |     2.8ms → 0.6ms |     2.8ms → 0.6ms | `(anonymous)` | `node:internal/streams/writable:1:1`              |
|  -84.3% |  -0.75ms |   0.3% → 0.1% |     0.9ms → 0.1ms |     1 |     0.9ms → 0.1ms |     0.9ms → 0.1ms | `(anonymous)` | `node:internal/perf/usertiming:1:1`               |
|  -68.4% |  -0.50ms |   0.3% → 0.1% |     0.7ms → 0.2ms |     1 |     0.7ms → 0.2ms |     0.7ms → 0.2ms | `(anonymous)` | `node:internal/streams/pipeline:1:1`              |
| +195.0% |  +0.39ms |   0.1% → 0.3% |     0.2ms → 0.6ms |     1 |     0.2ms → 0.6ms |     0.2ms → 0.6ms | `(anonymous)` | `node:internal/histogram:1:1`                     |

##### `parse`

|    Change |    Delta |             % |              Time | Count |              Mean |               Max | Function      | Location                                                          |
| --------: | -------: | ------------: | ----------------: | ----: | ----------------: | ----------------: | ------------- | ----------------------------------------------------------------- |
|    -28.7% | -72.76ms | 97.8% → 95.9% | 253.7ms → 180.9ms |     1 | 253.7ms → 180.9ms | 253.7ms → 180.9ms | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:16:15`               |
| +42228.6% |  +2.96ms |  <0.1% → 1.6% |     7.0µs → 3.0ms |     3 |     2.3µs → 1.0ms |     4.0µs → 3.0ms | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:49508:55 → 50747:55` |
|   -100.0% |  -2.45ms |  0.9% → <0.1% |     2.5ms → 1.0µs |     2 |     1.2ms → 0.5µs |     2.5ms → 1.0µs | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:51974:63 → 53215:63` |
|   removed |  -1.73ms |   0.7% → 0.0% |       1.7ms → 0ms | 1 → 0 |       1.7ms → 0ms |       1.7ms → 0ms | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:38168:2`             |
|    -99.8% |  -1.14ms |  0.4% → <0.1% |     1.1ms → 2.0µs |     1 |     1.1ms → 2.0µs |     1.1ms → 2.0µs | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:163299:7 → 165355:7` |

##### `preparse-resolution`

| Change |    Delta |             % |            Time | Count |            Mean |             Max | Function                              | Location                                                            |
| -----: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | ------------------------------------- | ------------------------------------------------------------------- |
| -28.3% | -15.50ms | 32.5% → 31.4% | 54.7ms → 39.2ms |     1 | 54.7ms → 39.2ms | 54.7ms → 39.2ms | `createTypeChecker`                   | `./node_modules/typescript/lib/typescript.js:48842:27 → 50070:27`   |
| -80.6% |  -4.73ms |   3.5% → 0.9% |   5.9ms → 1.1ms |     1 |   5.9ms → 1.1ms |   5.9ms → 1.1ms | `createScanner`                       | `./node_modules/typescript/lib/typescript.js:12112:23 → 12239:23`   |
| -71.9% |  -3.30ms |   2.7% → 1.0% |   4.6ms → 1.3ms |     1 |   4.6ms → 1.3ms |   4.6ms → 1.3ms | `getCompletionData`                   | `./node_modules/typescript/lib/typescript.js:161982:27 → 164037:27` |
| -94.2% |  -3.25ms |   2.0% → 0.2% |   3.4ms → 0.2ms |     1 |   3.4ms → 0.2ms |   3.4ms → 0.2ms | `createRuntimeTypeSerializer`         | `./node_modules/typescript/lib/typescript.js:97906:37 → 99254:37`   |
| -98.9% |  -3.13ms |  1.9% → <0.1% |  3.2ms → 34.0µs |     1 |  3.2ms → 34.0µs |  3.2ms → 34.0µs | `createModuleSpecifierResolutionHost` | `./node_modules/typescript/lib/typescript.js:134936:45 → 136982:45` |

##### `interpreter`

|  Change |   Delta |             % |           Time | Count |           Mean |            Max | Function                                      | Location                                                          |
| ------: | ------: | ------------: | -------------: | ----: | -------------: | -------------: | --------------------------------------------- | ----------------------------------------------------------------- |
|  -36.8% | -4.52ms | 13.7% → 16.7% | 12.3ms → 7.8ms |     1 | 12.3ms → 7.8ms | 12.3ms → 7.8ms | `(anonymous)`                                 | `./node_modules/typescript/lib/typescript.js:16:15`               |
|  -99.3% | -3.40ms |   3.8% → 0.1% | 3.4ms → 24.0µs |     1 | 3.4ms → 24.0µs | 3.4ms → 24.0µs | `checkTryStatement`                           | `./node_modules/typescript/lib/typescript.js:85102:29 → 86397:29` |
|  -98.4% | -2.21ms |   2.5% → 0.1% | 2.2ms → 36.0µs |     1 | 2.2ms → 36.0µs | 2.2ms → 36.0µs | `getUnionSignatures`                          | `./node_modules/typescript/lib/typescript.js:59464:30 → 60719:30` |
| -100.0% | -2.14ms |  2.4% → <0.1% |  2.1ms → 1.0µs |     1 |  2.1ms → 1.0µs |  2.1ms → 1.0µs | `isJsxSelfClosingElement`                     | `./node_modules/typescript/lib/typescript.js:29396:33 → 30446:33` |
|  -99.7% | -1.52ms |  1.7% → <0.1% |  1.5ms → 4.0µs |     1 |  1.5ms → 4.0µs |  1.5ms → 4.0µs | `getMatchingUnionConstituentForObjectLiteral` | `./node_modules/typescript/lib/typescript.js:70876:55 → 72159:55` |

##### `baseline`

|    Change |   Delta |            % |           Time | Count |           Mean |            Max | Function                           | Location                                                            |
| --------: | ------: | -----------: | -------------: | ----: | -------------: | -------------: | ---------------------------------- | ------------------------------------------------------------------- |
|    -99.8% | -4.94ms | 6.4% → <0.1% |  5.0ms → 9.0µs |     1 |  5.0ms → 9.0µs |  5.0ms → 9.0µs | `(anonymous)`                      | `./node_modules/typescript/lib/typescript.js:121493:10 → 123071:10` |
|    -98.1% | -4.12ms |  5.5% → 0.2% |  4.2ms → 0.1ms |     1 |  4.2ms → 0.1ms |  4.2ms → 0.1ms | `createObjectLiteralType`          | `./node_modules/typescript/lib/typescript.js:74978:37 → 76261:37`   |
|    -99.0% | -3.32ms |  4.4% → 0.1% | 3.4ms → 32.0µs |     1 | 3.4ms → 32.0µs | 3.4ms → 32.0µs | `isBindableStaticAccessExpression` | `./node_modules/typescript/lib/typescript.js:17533:42 → 18516:42`   |
| +37283.3% | +2.24ms | <0.1% → 5.0% |  6.0µs → 2.2ms |     1 |  6.0µs → 2.2ms |  6.0µs → 2.2ms | `isExpressionOfOptionalChainRoot`  | `./node_modules/typescript/lib/typescript.js:14404:41 → 15379:41`   |
|    -99.6% | -1.90ms | 2.5% → <0.1% |  1.9ms → 7.0µs |     1 |  1.9ms → 7.0µs |  1.9ms → 7.0µs | `writeDelimiter`                   | `./node_modules/typescript/lib/typescript.js:119535:26 → 121113:26` |

##### `parse-function`

|    Change |   Delta |            % |           Time | Count |           Mean |            Max | Function                                | Location                                                          |
| --------: | ------: | -----------: | -------------: | ----: | -------------: | -------------: | --------------------------------------- | ----------------------------------------------------------------- |
|    -99.6% | -3.11ms | 2.3% → <0.1% | 3.1ms → 11.0µs |     1 | 3.1ms → 11.0µs | 3.1ms → 11.0µs | `nextTokenIsFunctionKeywordOnSameLine`  | `./node_modules/typescript/lib/typescript.js:35772:48 → 36827:48` |
| +27236.4% | +3.00ms | <0.1% → 2.9% | 11.0µs → 3.0ms |     1 | 11.0µs → 3.0ms | 11.0µs → 3.0ms | `(anonymous)`                           | `./node_modules/typescript/lib/typescript.js:49508:55 → 50747:55` |
|    -99.3% | -2.09ms | 1.6% → <0.1% | 2.1ms → 15.0µs |     1 | 2.1ms → 15.0µs | 2.1ms → 15.0µs | `reportErrorsFromWidening`              | `./node_modules/typescript/lib/typescript.js:69463:36 → 70723:36` |
|    -86.1% | -0.86ms |  0.7% → 0.1% |  1.0ms → 0.1ms |     1 |  1.0ms → 0.1ms |  1.0ms → 0.1ms | `signatureToSignatureDeclarationHelper` | `./node_modules/typescript/lib/typescript.js:54158:51 → 55405:51` |
|    -91.8% | -0.83ms |  0.7% → 0.1% |  0.9ms → 0.1ms |     1 |  0.9ms → 0.1ms |  0.9ms → 0.1ms | `parseExpectedJSDoc`                    | `./node_modules/typescript/lib/typescript.js:32136:30 → 33191:30` |

##### `parse-script`

| Change |    Delta |             % |            Time | Count |            Mean |             Max | Function      | Location                 |
| -----: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | ------------- | ------------------------ |
| -44.9% | -40.00µs | 80.9% → 73.1% |  0.1ms → 49.0µs |     1 |  0.1ms → 49.0µs |  0.1ms → 49.0µs | `(anonymous)` | `./tsc-workload.mjs:1:1` |
| -14.3% |  -3.00µs | 19.1% → 26.9% | 21.0µs → 18.0µs |     1 | 21.0µs → 18.0µs | 21.0µs → 18.0µs | `(anonymous)` | `./tsc-run.mjs:1:1`      |

##### `interpreter-eval`

|  Change |    Delta |             % |            Time | Count |            Mean |             Max | Function      | Location                                          |
| ------: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | ------------- | ------------------------------------------------- |
|  +47.4% | +37.00µs | 18.0% → 28.8% |           0.1ms |     1 |           0.1ms |           0.1ms | `(anonymous)` | `node:internal/main/run_main_module:1:1`          |
|  -75.9% | -22.00µs |   6.7% → 1.8% |  29.0µs → 7.0µs |     1 |  29.0µs → 7.0µs |  29.0µs → 7.0µs | `(anonymous)` | `node:internal/modules/esm/loader:1:1`            |
| +242.9% | +17.00µs |   1.6% → 6.0% |  7.0µs → 24.0µs |     1 |  7.0µs → 24.0µs |  7.0µs → 24.0µs | `(anonymous)` | `node:internal/modules/esm/resolve:1:1`           |
|  -54.2% | -13.00µs |   5.5% → 2.8% | 24.0µs → 11.0µs |     1 | 24.0µs → 11.0µs | 24.0µs → 11.0µs | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:1:1` |
| +400.0% | +12.00µs |   0.7% → 3.8% |  3.0µs → 15.0µs |     1 |  3.0µs → 15.0µs |  3.0µs → 15.0µs | `(anonymous)` | `node:internal/perf/performance:1:1`              |

#### Parents

Parent spans with the largest change in contribution to each span's total time.

##### `full-parse`

| Change |    Delta |             % |              Time |         Count |            Mean |               Max | Parent           |
| -----: | -------: | ------------: | ----------------: | ------------: | --------------: | ----------------: | ---------------- |
| -28.6% | -77.63ms | 80.6% → 78.2% | 271.7ms → 194.1ms |            74 |   3.7ms → 2.6ms | 253.7ms → 181.0ms | `parse-eval`     |
|  -4.0% |  -2.21ms | 16.5% → 21.5% |   55.7ms → 53.5ms | 3,730 → 3,759 | 14.9µs → 14.2µs |     2.9ms → 8.8ms | `parse-function` |
| -22.0% | -18.00µs |         <0.1% |             0.1ms |       19 → 17 |   4.3µs → 3.8µs |   15.0µs → 13.0µs | `parse`          |

##### `parse`

|  Change |    Delta |             % |              Time |         Count |            Mean |               Max | Parent                |
| ------: | -------: | ------------: | ----------------: | ------------: | --------------: | ----------------: | --------------------- |
|  -28.6% | -73.31ms | 98.9% → 97.1% | 256.6ms → 183.2ms |     957 → 960 |   0.3ms → 0.2ms | 253.7ms → 180.9ms | `full-parse`          |
|  -38.5% |  -3.92ms |   3.9% → 3.3% |    10.2ms → 6.3ms | 3,384 → 3,403 |   3.0µs → 1.8µs |     2.5ms → 0.2ms | `preparse-resolution` |
| +102.9% |  +2.60ms |   1.0% → 2.7% |     2.5ms → 5.1ms |     538 → 539 |   4.7µs → 9.5µs |     0.1ms → 3.0ms | `parse-function`      |
|  -10.8% |  -1.67ms |   6.0% → 7.3% |   15.5ms → 13.8ms | 5,974 → 6,007 |   2.6µs → 2.3µs |     4.0ms → 4.3ms | `parse`               |
|  -25.0% |  -8.00µs |         <0.1% |   32.0µs → 24.0µs |             1 | 32.0µs → 24.0µs |   32.0µs → 24.0µs | `parse-script`        |

##### `preparse-resolution`

| Change |    Delta |             % |              Time |         Count |            Mean |             Max | Parent                |
| -----: | -------: | ------------: | ----------------: | ------------: | --------------: | --------------: | --------------------- |
| -25.8% | -40.84ms |         94.0% | 158.2ms → 117.4ms | 6,198 → 6,220 | 25.5µs → 18.9µs | 54.7ms → 39.2ms | `parse`               |
| -25.5% | -16.02ms | 37.3% → 37.5% |   62.8ms → 46.8ms | 6,130 → 6,204 |  10.2µs → 7.5µs |   2.8ms → 2.6ms | `preparse-resolution` |
| -26.0% |  -2.65ms |          6.0% |    10.2ms → 7.5ms | 4,900 → 4,956 |   2.1µs → 1.5µs |   0.9ms → 0.2ms | `full-parse`          |

#### Children

Child spans with the largest change in contribution to each span's total time.

##### `full-parse`

| Change |    Delta |             % |              Time |         Count |          Mean |               Max | Child                 |
| -----: | -------: | ------------: | ----------------: | ------------: | ------------: | ----------------: | --------------------- |
| -28.6% | -73.31ms | 76.1% → 73.8% | 256.6ms → 183.2ms |     957 → 960 | 0.3ms → 0.2ms | 253.7ms → 180.9ms | `parse`               |
| -26.0% |  -2.65ms |          3.0% |    10.2ms → 7.5ms | 4,900 → 4,956 | 2.1µs → 1.5µs |     0.9ms → 0.2ms | `preparse-resolution` |

##### `parse-eval`

| Change |    Delta |             % |              Time | Count |          Mean |               Max | Child        |
| -----: | -------: | ------------: | ----------------: | ----: | ------------: | ----------------: | ------------ |
| -28.6% | -77.63ms | 96.5% → 95.8% | 271.7ms → 194.1ms |    74 | 3.7ms → 2.6ms | 253.7ms → 181.0ms | `full-parse` |

##### `parse`

| Change |    Delta |             % |              Time |         Count |            Mean |             Max | Child                 |
| -----: | -------: | ------------: | ----------------: | ------------: | --------------: | --------------: | --------------------- |
| -25.8% | -40.84ms | 61.0% → 62.2% | 158.2ms → 117.4ms | 6,198 → 6,220 | 25.5µs → 18.9µs | 54.7ms → 39.2ms | `preparse-resolution` |
| -10.8% |  -1.67ms |   6.0% → 7.3% |   15.5ms → 13.8ms | 5,974 → 6,007 |   2.6µs → 2.3µs |   4.0ms → 4.3ms | `parse`               |
| -22.0% | -18.00µs |         <0.1% |             0.1ms |       19 → 17 |   4.3µs → 3.8µs | 15.0µs → 13.0µs | `full-parse`          |

##### `preparse-resolution`

| Change |    Delta |             % |            Time |         Count |           Mean |           Max | Child                 |
| -----: | -------: | ------------: | --------------: | ------------: | -------------: | ------------: | --------------------- |
| -25.5% | -16.02ms | 37.3% → 37.5% | 62.8ms → 46.8ms | 6,130 → 6,204 | 10.2µs → 7.5µs | 2.8ms → 2.6ms | `preparse-resolution` |
| -38.5% |  -3.92ms |   6.0% → 5.0% |  10.2ms → 6.3ms | 3,384 → 3,403 |  3.0µs → 1.8µs | 2.5ms → 0.2ms | `parse`               |

##### `parse-function`

|  Change |   Delta |             % |            Time |         Count |            Mean |           Max | Child        |
| ------: | ------: | ------------: | --------------: | ------------: | --------------: | ------------: | ------------ |
| +102.9% | +2.60ms |   1.9% → 4.9% |   2.5ms → 5.1ms |     538 → 539 |   4.7µs → 9.5µs | 0.1ms → 3.0ms | `parse`      |
|   -4.0% | -2.21ms | 41.2% → 50.8% | 55.7ms → 53.5ms | 3,730 → 3,759 | 14.9µs → 14.2µs | 2.9ms → 8.8ms | `full-parse` |

##### `parse-script`

| Change |   Delta |             % |            Time | Count |            Mean |             Max | Child   |
| -----: | ------: | ------------: | --------------: | ----: | --------------: | --------------: | ------- |
| -25.0% | -8.00µs | 29.1% → 35.8% | 32.0µs → 24.0µs |     1 | 32.0µs → 24.0µs | 32.0µs → 24.0µs | `parse` |

### Count

#### Regressions

Thread spans with the largest increase in occurrences recorded. Categories account for at least 1.0% of self time on the base or the current side.

| Change | Delta |             % |           Count | Span                  |
| -----: | ----: | ------------: | --------------: | --------------------- |
|  +0.9% |  +152 | 38.4% → 38.5% | 17,228 → 17,380 | `preparse-resolution` |
|  +0.5% |   +57 | 24.2% → 24.1% | 10,854 → 10,911 | `parse`               |
|  +0.7% |   +30 |         10.2% |   4,574 → 4,604 | `interpreter`         |
|  +0.7% |   +29 |          9.6% |   4,289 → 4,318 | `parse-function`      |
|  +0.6% |   +24 |          8.6% |   3,842 → 3,866 | `full-parse`          |
|  +0.5% |   +12 |          5.5% |   2,465 → 2,477 | `baseline`            |

##### Compilation

| Change | Delta |     % |         Count | Span          |
| -----: | ----: | ----: | ------------: | ------------- |
|  +0.7% |   +30 | 10.2% | 4,574 → 4,604 | `interpreter` |
|  +0.5% |   +12 |  5.5% | 2,465 → 2,477 | `baseline`    |

##### Parsing

| Change | Delta |             % |           Count | Span                  |
| -----: | ----: | ------------: | --------------: | --------------------- |
|  +0.9% |  +152 | 38.4% → 38.5% | 17,228 → 17,380 | `preparse-resolution` |
|  +0.5% |   +57 | 24.2% → 24.1% | 10,854 → 10,911 | `parse`               |
|  +0.7% |   +29 |          9.6% |   4,289 → 4,318 | `parse-function`      |
|  +0.6% |   +24 |          8.6% |   3,842 → 3,866 | `full-parse`          |

#### Improvements

Thread spans with the largest decrease in occurrences recorded. Categories account for at least 1.0% of self time on the base or the current side.

##### Compilation

| Change | Delta |    % |         Count | Span       |
| -----: | ----: | ---: | ------------: | ---------- |
|  -0.6% |    -9 | 3.3% | 1,504 → 1,495 | `turbofan` |

## Most frequent instants

### Count

#### Regressions

Instants with the largest increase in occurrences recorded. Categories account for at least 1.0% of instants on the base or the current side.

| Change | Delta |             % |           Count | Instant                    |
| -----: | ----: | ------------: | --------------: | -------------------------- |
| +13.8% |  +452 |   2.3% → 2.6% |   3,277 → 3,729 | `StoreIC megamorphic`      |
|  +0.8% |  +117 | 10.3% → 10.5% | 14,829 → 14,946 | `StoreIC monomorphic`      |
|  +0.5% |   +59 |   9.1% → 9.2% | 13,031 → 13,090 | `LoadIC monomorphic`       |
|  +0.4% |   +36 |   6.8% → 6.9% |   9,783 → 9,819 | `Transition`               |
|  +0.5% |   +34 |   4.5% → 4.6% |   6,472 → 6,506 | `LoadIC polymorphic`       |
|  +9.6% |   +31 |          0.2% |       323 → 354 | `KeyedLoadIC megamorphic`  |
|  +0.6% |   +30 |   3.4% → 3.5% |   4,929 → 4,959 | `first-execution`          |
|  +0.6% |   +12 |          1.5% |   2,160 → 2,172 | `KeyedStoreIC monomorphic` |
|  +4.7% |    +6 |          0.1% |       127 → 133 | `LoadGlobalIC monomorphic` |
|  +0.4% |    +3 |          0.6% |       794 → 797 | `KeyedLoadIC monomorphic`  |
|  +1.8% |    +1 |         <0.1% |         57 → 58 | `NormalizeCached`          |
|  +1.9% |    +1 |         <0.1% |         52 → 53 | `KeyedStoreIC megamorphic` |

##### Other

| Change | Delta |             % |           Count | Instant                    |
| -----: | ----: | ------------: | --------------: | -------------------------- |
| +13.8% |  +452 |   2.3% → 2.6% |   3,277 → 3,729 | `StoreIC megamorphic`      |
|  +0.8% |  +117 | 10.3% → 10.5% | 14,829 → 14,946 | `StoreIC monomorphic`      |
|  +0.5% |   +59 |   9.1% → 9.2% | 13,031 → 13,090 | `LoadIC monomorphic`       |
|  +0.4% |   +36 |   6.8% → 6.9% |   9,783 → 9,819 | `Transition`               |
|  +0.5% |   +34 |   4.5% → 4.6% |   6,472 → 6,506 | `LoadIC polymorphic`       |
|  +9.6% |   +31 |          0.2% |       323 → 354 | `KeyedLoadIC megamorphic`  |
|  +0.6% |   +12 |          1.5% |   2,160 → 2,172 | `KeyedStoreIC monomorphic` |
|  +4.7% |    +6 |          0.1% |       127 → 133 | `LoadGlobalIC monomorphic` |
|  +0.4% |    +3 |          0.6% |       794 → 797 | `KeyedLoadIC monomorphic`  |
|  +1.8% |    +1 |         <0.1% |         57 → 58 | `NormalizeCached`          |
|  +1.9% |    +1 |         <0.1% |         52 → 53 | `KeyedStoreIC megamorphic` |

##### Script

| Change | Delta |           % |         Count | Instant           |
| -----: | ----: | ----------: | ------------: | ----------------- |
|  +0.6% |   +30 | 3.4% → 3.5% | 4,929 → 4,959 | `first-execution` |

#### Improvements

Instants with the largest decrease in occurrences recorded. Categories account for at least 1.0% of instants on the base or the current side.

| Change |  Delta |             % |           Count | Instant                             |
| -----: | -----: | ------------: | --------------: | ----------------------------------- |
|  -1.6% | -1,371 | 59.0% → 58.3% | 84,641 → 83,270 | `LoadIC megamorphic`                |
| -20.1% |    -33 |          0.1% |       164 → 131 | `deopt-lazy`                        |
|  -6.1% |     -6 |          0.1% |         98 → 92 | `dependency-change`                 |
|  -0.3% |     -3 |          0.6% |       875 → 872 | `StoreIC polymorphic`               |
|  -0.2% |     -1 |          0.3% |       406 → 405 | `deopt-eager`                       |
|  -0.2% |     -1 |          0.4% |       567 → 566 | `ReplaceDescriptors`                |
|  -0.3% |     -1 |          0.2% |       320 → 319 | `StoreInArrayLiteralIC monomorphic` |

##### Other

| Change |  Delta |             % |           Count | Instant                             |
| -----: | -----: | ------------: | --------------: | ----------------------------------- |
|  -1.6% | -1,371 | 59.0% → 58.3% | 84,641 → 83,270 | `LoadIC megamorphic`                |
|  -0.3% |     -3 |          0.6% |       875 → 872 | `StoreIC polymorphic`               |
|  -0.2% |     -1 |          0.4% |       567 → 566 | `ReplaceDescriptors`                |
|  -0.3% |     -1 |          0.2% |       320 → 319 | `StoreInArrayLiteralIC monomorphic` |

#### Attribute values

Attribute values with the largest change in contribution to each instant's count.

##### `StoreIC megamorphic`

| Change | Delta |             % |         Count | Attribute        | Value                 |
| -----: | ----: | ------------: | ------------: | ---------------- | --------------------- |
| +14.2% |  +452 | 97.4% → 97.7% | 3,192 → 3,644 | `previous state` | `megamorphic`         |
| +23.3% |   +40 |   5.2% → 5.7% |     172 → 212 | `key`            | `constructSignatures` |
| +22.2% |   +39 |   5.4% → 5.8% |     176 → 215 | `key`            | `indexInfos`          |
| +21.6% |   +38 |   5.4% → 5.7% |     176 → 214 | `key`            | `members`             |
| +29.4% |   +37 |   3.8% → 4.4% |     126 → 163 | `key`            | `id`                  |
| +20.0% |   +35 |   5.3% → 5.6% |     175 → 210 | `key`            | `callSignatures`      |

##### `StoreIC monomorphic`

|  Change | Delta |             % |           Count | Attribute        | Value                       |
| ------: | ----: | ------------: | --------------: | ---------------- | --------------------------- |
|   +0.9% |  +130 | 98.9% → 99.0% | 14,665 → 14,795 | `previous state` | `uninitialized`             |
|  -26.7% |   -12 |   0.3% → 0.2% |         45 → 33 | `previous state` | `monomorphic`               |
|   -0.9% |    -1 |          0.8% |       116 → 115 | `previous state` | `recompute handler`         |
|     new |    +3 |  0.0% → <0.1% |           0 → 3 | `key`            | `isNonNarrowedBindableName` |
|   -2.1% |    -2 |          0.6% |         96 → 94 | `key`            | `get`                       |
| removed |    -2 |  <0.1% → 0.0% |           2 → 0 | `key`            | `isParameterDeclaration`    |
|   +3.1% |    +2 |          0.4% |         64 → 66 | `key`            | `flags`                     |
|  -13.3% |    -2 |          0.1% |         15 → 13 | `key`            | `nameType`                  |

##### `LoadIC monomorphic`

| Change | Delta |           % |           Count | Attribute        | Value               |
| -----: | ----: | ----------: | --------------: | ---------------- | ------------------- |
|  +0.5% |   +59 |       98.1% | 12,781 → 12,840 | `previous state` | `uninitialized`     |
|  +1.1% |    +2 |        1.4% |       180 → 182 | `previous state` | `recompute handler` |
|  -2.9% |    -2 |        0.5% |         69 → 67 | `previous state` | `monomorphic`       |
| +27.0% |   +10 | 0.3% → 0.4% |         37 → 47 | `key`            | `charCodeAt`        |
|  +2.0% |    +5 | 1.9% → 2.0% |       254 → 259 | `key`            | `push`              |
| +71.4% |    +5 |        0.1% |          7 → 12 | `key`            | `assertEqual`       |
|  +0.7% |    +4 |        4.7% |       615 → 619 | `key`            | `length`            |
|  +0.5% |    +4 |        6.2% |       811 → 815 | `key`            | `kind`              |

##### `Transition`

| Change | Delta |            % |   Count | Attribute | Value                                |
| -----: | ----: | -----------: | ------: | --------- | ------------------------------------ |
|    new |    +4 | 0.0% → <0.1% |   0 → 4 | `key`     | `allowConfigDirTemplateSubstitution` |
|    new |    +3 | 0.0% → <0.1% |   0 → 3 | `key`     | `isNonNarrowedBindableName`          |
|  +3.1% |    +2 |         0.7% | 65 → 67 | `key`     | `category`                           |
|  +2.9% |    +2 |         0.7% | 69 → 71 | `key`     | `description`                        |
| +16.7% |    +2 |         0.1% | 12 → 14 | `key`     | `affectsModuleResolution`            |

##### `LoadIC polymorphic`

| Change | Delta |             % |         Count | Attribute        | Value                                |
| -----: | ----: | ------------: | ------------: | ---------------- | ------------------------------------ |
|  +0.6% |   +18 | 44.0% → 44.1% | 2,850 → 2,868 | `previous state` | `monomorphic`                        |
|  +0.4% |   +16 | 55.8% → 55.7% | 3,611 → 3,627 | `previous state` | `polymorphic`                        |
| +21.3% |   +10 |   0.7% → 0.9% |       47 → 57 | `key`            | `charCodeAt`                         |
|  +0.6% |    +8 |         22.0% | 1,422 → 1,430 | `key`            | `kind`                               |
|  +5.7% |    +5 |   1.3% → 1.4% |       87 → 92 | `key`            | `id`                                 |
|    new |    +4 |   0.0% → 0.1% |         0 → 4 | `key`            | `allowConfigDirTemplateSubstitution` |
|  +3.4% |    +3 |          1.4% |       89 → 92 | `key`            | `name`                               |

##### `KeyedLoadIC megamorphic`

|  Change | Delta |             % |     Count | Attribute        | Value                      |
| ------: | ----: | ------------: | --------: | ---------------- | -------------------------- |
| +183.3% |   +55 |  9.3% → 24.0% |   30 → 85 | `key`            | `resolvedExports`          |
|  -56.9% |   -33 |  18.0% → 7.1% |   58 → 25 | `key`            | `simplifiedForReading`     |
|  -38.9% |   -21 |  16.7% → 9.3% |   54 → 33 | `key`            | `simplifiedForWriting`     |
|  +20.8% |   +11 | 16.4% → 18.1% |   53 → 64 | `key`            | `resolvedMembers`          |
| +100.0% |    +5 |   1.5% → 2.8% |    5 → 10 | `key`            | `iterationTypesOfIterator` |
|  +10.4% |   +29 | 86.1% → 86.7% | 278 → 307 | `previous state` | `megamorphic`              |
|   +5.3% |    +2 | 11.8% → 11.3% |   38 → 40 | `previous state` | `monomorphic`              |

##### `KeyedStoreIC monomorphic`

| Change | Delta |     % |         Count | Attribute        | Value           |
| -----: | ----: | ----: | ------------: | ---------------- | --------------- |
|  +0.6% |   +12 | 99.8% | 2,156 → 2,168 | `previous state` | `uninitialized` |
|  +0.7% |    +1 |  6.5% |     140 → 141 | `key`            | `2`             |
|  +0.5% |    +1 |  8.7% |     188 → 189 | `key`            | `0`             |
|  +0.6% |    +1 |  7.5% |     162 → 163 | `key`            | `1`             |
|  +1.3% |    +1 |  3.6% |       77 → 78 | `key`            | `4`             |
|  +1.8% |    +1 |  2.6% |       56 → 57 | `key`            | `8`             |

##### `LoadGlobalIC monomorphic`

| Change | Delta |             % |     Count | Attribute        | Value           |
| -----: | ----: | ------------: | --------: | ---------------- | --------------- |
|  +4.7% |    +6 |        100.0% | 127 → 133 | `previous state` | `uninitialized` |
| +60.0% |    +3 |   3.9% → 6.0% |     5 → 8 | `key`            | `String`        |
| +13.3% |    +2 | 11.8% → 12.8% |   15 → 17 | `key`            | `Set`           |
| +50.0% |    +1 |   1.6% → 2.3% |     2 → 3 | `key`            | `Number`        |
| -16.7% |    -1 |   4.7% → 3.8% |     6 → 5 | `key`            | `Object`        |
|    new |    +1 |   0.0% → 0.8% |     0 → 1 | `key`            | `WeakSet`       |

##### `KeyedLoadIC monomorphic`

| Change | Delta |           % |     Count | Attribute        | Value                |
| -----: | ----: | ----------: | --------: | ---------------- | -------------------- |
|  +0.4% |    +3 |       95.2% | 756 → 759 | `previous state` | `uninitialized`      |
| +20.0% |    +1 | 0.6% → 0.8% |     5 → 6 | `key`            | `include`            |
|    new |    +1 | 0.0% → 0.1% |     0 → 1 | `key`            | `generateCpuProfile` |
|    new |    +1 | 0.0% → 0.1% |     0 → 1 | `key`            | `outDir`             |

##### `NormalizeCached`

| Change | Delta |             % |   Count | Attribute | Value                   |
| -----: | ----: | ------------: | ------: | --------- | ----------------------- |
|  +6.3% |    +1 | 28.1% → 29.3% | 16 → 17 | `reason`  | `TooManyFastProperties` |

##### `KeyedStoreIC megamorphic`

| Change | Delta |             % |   Count | Attribute        | Value              |
| -----: | ----: | ------------: | ------: | ---------------- | ------------------ |
|  +3.8% |    +1 | 50.0% → 50.9% | 26 → 27 | `previous state` | `uninitialized`    |
| +20.0% |    +1 |  9.6% → 11.3% |   5 → 6 | `key`            | `-2147483648`      |
|  +3.8% |    +1 | 50.0% → 50.9% | 26 → 27 | `slow reason`    | `non-smi-like key` |

##### `LoadIC megamorphic`

| Change |  Delta |             % |           Count | Attribute        | Value                     |
| -----: | -----: | ------------: | --------------: | ---------------- | ------------------------- |
|  -1.7% | -1,375 | 98.4% → 98.3% | 83,253 → 81,878 | `previous state` | `megamorphic`             |
|  +0.3% |     +4 |   1.6% → 1.7% |   1,388 → 1,392 | `previous state` | `polymorphic`             |
| -12.3% |   -409 |   3.9% → 3.5% |   3,319 → 2,910 | `key`            | `aliasSymbol`             |
| -15.3% |   -313 |   2.4% → 2.1% |   2,043 → 1,730 | `key`            | `immediateBaseConstraint` |
|  -2.8% |   -282 | 11.9% → 11.7% |  10,052 → 9,770 | `key`            | `flags`                   |
| -25.2% |   -264 |   1.2% → 0.9% |     1,049 → 785 | `key`            | `resolvedApparentType`    |
| -67.5% |   -257 |   0.5% → 0.1% |       381 → 124 | `key`            | `thisParameter`           |

##### `dependency-change`

| Change | Delta |             % |   Count | Attribute | Value               |
| -----: | ----: | ------------: | ------: | --------- | ------------------- |
| -57.1% |    -4 |   7.1% → 3.3% |   7 → 3 | `reason`  | `weak objects`      |
|  -2.2% |    -2 | 92.9% → 96.7% | 91 → 89 | `reason`  | `code dependencies` |

##### `StoreIC polymorphic`

| Change | Delta |             % |     Count | Attribute        | Value              |
| -----: | ----: | ------------: | --------: | ---------------- | ------------------ |
|  -2.1% |    -5 | 27.3% → 26.8% | 239 → 234 | `previous state` | `polymorphic`      |
|  +0.3% |    +2 | 71.7% → 72.1% | 627 → 629 | `previous state` | `monomorphic`      |
|  +5.4% |    +2 |   4.2% → 4.5% |   37 → 39 | `key`            | `flags`            |
| -22.2% |    -2 |   1.0% → 0.8% |     9 → 7 | `key`            | `transformFlags`   |
| -12.5% |    -1 |   0.9% → 0.8% |     8 → 7 | `key`            | `pos`              |
| -12.5% |    -1 |   0.9% → 0.8% |     8 → 7 | `key`            | `end`              |
| -50.0% |    -1 |   0.2% → 0.1% |     2 → 1 | `key`            | `hasTrailingComma` |

##### `deopt-eager`

| Change | Delta |             % |     Count | Attribute | Value                                             |
| -----: | ----: | ------------: | --------: | --------- | ------------------------------------------------- |
|  -0.9% |    -2 | 56.7% → 56.3% | 230 → 228 | `reason`  | `wrong map`                                       |
|  +2.3% |    +2 | 21.4% → 22.0% |   87 → 89 | `reason`  | `Insufficient type feedback for call`             |
|  +3.8% |    +1 |   6.4% → 6.7% |   26 → 27 | `reason`  | `Insufficient type feedback for binary operation` |
| -50.0% |    -1 |   0.5% → 0.2% |     2 → 1 | `reason`  | `wrong name`                                      |
| -33.3% |    -1 |   0.7% → 0.5% |     3 → 2 | `reason`  | `wrong feedback cell`                             |

##### `ReplaceDescriptors`

|  Change | Delta |             % |     Count | Attribute | Value                 |
| ------: | ----: | ------------: | --------: | --------- | --------------------- |
|   -1.4% |    -2 | 24.9% → 24.6% | 141 → 139 | `reason`  | `CopyAddDescriptor`   |
|   +1.0% |    +1 | 18.2% → 18.4% | 103 → 104 | `reason`  | `MapCreate`           |
| removed |    -1 |   0.2% → 0.0% |     1 → 0 | `key`     | `originalKeywordKind` |
| removed |    -1 |   0.2% → 0.0% |     1 → 0 | `key`     | `isInJSDocNamespace`  |

##### `StoreInArrayLiteralIC monomorphic`

| Change | Delta |             % |     Count | Attribute        | Value           |
| -----: | ----: | ------------: | --------: | ---------------- | --------------- |
|  -0.3% |    -1 | 98.8% → 98.7% | 316 → 315 | `previous state` | `uninitialized` |
|  -0.3% |    -1 |         94.7% | 303 → 302 | `key`            | `0`             |

#### Functions

Functions with the largest change in contribution to each instant's count.

##### `StoreIC megamorphic`

|  Change | Delta |             % |     Count | Function                     | Location                                                          |
| ------: | ----: | ------------: | --------: | ---------------------------- | ----------------------------------------------------------------- |
|  +14.9% |  +123 | 25.1% → 25.4% | 824 → 947 | `setStructuredTypeMembers`   | `./node_modules/typescript/lib/typescript.js:52502:36 → 53743:36` |
| +512.5% |   +41 |   0.2% → 1.3% |    8 → 49 | `resolveMappedTypeMembers`   | `./node_modules/typescript/lib/typescript.js:59922:36 → 61177:36` |
|  +52.8% |   +28 |   1.6% → 2.2% |   53 → 81 | `resolveObjectTypeMembers`   | `./node_modules/typescript/lib/typescript.js:59210:36 → 60465:36` |
|  +34.8% |   +24 |   2.1% → 2.5% |   69 → 93 | `getNodeLinks`               | `./node_modules/typescript/lib/typescript.js:50258:24 → 51499:24` |
|  +12.6% |   +17 |          4.1% | 135 → 152 | `getImmediateBaseConstraint` | `./node_modules/typescript/lib/typescript.js:60333:40 → 61588:40` |

##### `StoreIC monomorphic`

|  Change | Delta |             % |         Count | Function                        | Location                                                          |
| ------: | ----: | ------------: | ------------: | ------------------------------- | ----------------------------------------------------------------- |
|   +1.2% |  +100 | 54.6% → 54.8% | 8,091 → 8,191 | `(anonymous)`                   | `./node_modules/typescript/lib/typescript.js:16:15`               |
|     new |   +11 |   0.0% → 0.1% |        0 → 11 | `(anonymous)`                   | `./node_modules/typescript/lib/typescript.js:6267:47`             |
|   +2.7% |    +6 |          1.5% |     221 → 227 | `createTypeChecker`             | `./node_modules/typescript/lib/typescript.js:48842:27 → 50070:27` |
| +100.0% |    +5 |  <0.1% → 0.1% |        5 → 10 | `tryParseComponents`            | `./node_modules/typescript/lib/typescript.js:5054:28 → 5067:28`   |
|  -55.6% |    -5 |  0.1% → <0.1% |         9 → 4 | `generateObjectLiteralElements` | `./node_modules/typescript/lib/typescript.js:65747:42 → 67007:42` |

##### `LoadIC monomorphic`

|   Change | Delta |            % |  Count | Function                                    | Location                                                          |
| -------: | ----: | -----------: | -----: | ------------------------------------------- | ----------------------------------------------------------------- |
| +1200.0% |   +12 | <0.1% → 0.1% | 1 → 13 | `inferReverseMappedType`                    | `./node_modules/typescript/lib/typescript.js:69702:34 → 70970:34` |
|      new |    +8 |  0.0% → 0.1% |  0 → 8 | `handleOptionConfigDirTemplateSubstitution` | `./node_modules/typescript/lib/typescript.js:42435:51`            |
|  removed |    -7 |  0.1% → 0.0% |  7 → 0 | `createDeprecation`                         | `./node_modules/typescript/lib/typescript.js:178078:27`           |
|   +62.5% |    +5 |         0.1% | 8 → 13 | `_Version`                                  | `./node_modules/typescript/lib/typescript.js:4989:14 → 5002:14`   |
|  removed |    -5 | <0.1% → 0.0% |  5 → 0 | `toString`                                  | `./node_modules/typescript/lib/typescript.js:5043:11`             |

##### `Transition`

|  Change | Delta |             % |         Count | Function            | Location                                                          |
| ------: | ----: | ------------: | ------------: | ------------------- | ----------------------------------------------------------------- |
|   +2.5% |   +31 | 12.8% → 13.1% | 1,257 → 1,288 | `(anonymous)`       | `./node_modules/typescript/lib/typescript.js:16:15`               |
|     new |   +10 |   0.0% → 0.1% |        0 → 10 | `(anonymous)`       | `./node_modules/typescript/lib/typescript.js:6267:47`             |
|  +14.0% |    +6 |   0.4% → 0.5% |       43 → 49 | `createTypeChecker` | `./node_modules/typescript/lib/typescript.js:48842:27 → 50070:27` |
|  -11.1% |    -5 |   0.5% → 0.4% |       45 → 40 | `(anonymous)`       | `./node_modules/typescript/lib/typescript.js:6361:41 → 6388:41`   |
| removed |    -5 |   0.1% → 0.0% |         5 → 0 | `(anonymous)`       | `./node_modules/typescript/lib/typescript.js:178144:27`           |

##### `LoadIC polymorphic`

| Change | Delta |            % |  Count | Function                                    | Location                                                          |
| -----: | ----: | -----------: | -----: | ------------------------------------------- | ----------------------------------------------------------------- |
|    new |    +9 |  0.0% → 0.1% |  0 → 9 | `(anonymous)`                               | `./node_modules/typescript/lib/typescript.js:41267:3`             |
|    new |    +6 |  0.0% → 0.1% |  0 → 6 | `inferReverseMappedType`                    | `./node_modules/typescript/lib/typescript.js:70970:34`            |
| -40.0% |    -4 |  0.2% → 0.1% | 10 → 6 | `inferTypeForHomomorphicMappedType`         | `./node_modules/typescript/lib/typescript.js:69655:45 → 70915:45` |
|    new |    +3 | 0.0% → <0.1% |  0 → 3 | `handleOptionConfigDirTemplateSubstitution` | `./node_modules/typescript/lib/typescript.js:42435:51`            |
|    new |    +3 | 0.0% → <0.1% |  0 → 3 | `typeFromExpression`                        | `./node_modules/typescript/lib/typescript.js:134615:30`           |

##### `KeyedLoadIC megamorphic`

| Change | Delta |             % |    Count | Function                                    | Location                                                          |
| -----: | ----: | ------------: | -------: | ------------------------------------------- | ----------------------------------------------------------------- |
| +79.5% |   +66 | 25.7% → 42.1% | 83 → 149 | `getResolvedMembersOrExportsOfSymbol`       | `./node_modules/typescript/lib/typescript.js:59124:47 → 60379:47` |
| -46.8% |   -36 | 23.8% → 11.6% |  77 → 41 | `getSimplifiedIndexedAccessType`            | `./node_modules/typescript/lib/typescript.js:63803:42 → 65058:42` |
| -51.4% |   -18 |  10.8% → 4.8% |  35 → 17 | `getSimplifiedType`                         | `./node_modules/typescript/lib/typescript.js:63788:29 → 65043:29` |
| +39.1% |    +9 |   7.1% → 9.0% |  23 → 32 | `getCachedIterationTypes`                   | `./node_modules/typescript/lib/typescript.js:84512:35 → 85807:35` |
|    new |    +9 |   0.0% → 2.5% |    0 → 9 | `handleOptionConfigDirTemplateSubstitution` | `./node_modules/typescript/lib/typescript.js:42435:51`            |

##### `first-execution`

|  Change | Delta |            % | Count | Function                    | Location                                                |
| ------: | ----: | -----------: | ----: | --------------------------- | ------------------------------------------------------- |
| removed |    -1 | <0.1% → 0.0% | 1 → 0 | `(anonymous)`               | `./node_modules/typescript/lib/typescript.js:38168:2`   |
| removed |    -1 | <0.1% → 0.0% | 1 → 0 | `(anonymous)`               | `./node_modules/typescript/lib/typescript.js:38871:27`  |
| removed |    -1 | <0.1% → 0.0% | 1 → 0 | `addObjectAllocatorPatcher` | `./node_modules/typescript/lib/typescript.js:20439:35`  |
| removed |    -1 | <0.1% → 0.0% | 1 → 0 | `(anonymous)`               | `./node_modules/typescript/lib/typescript.js:178144:27` |
| removed |    -1 | <0.1% → 0.0% | 1 → 0 | `deprecate`                 | `./node_modules/typescript/lib/typescript.js:178093:19` |

##### `KeyedStoreIC monomorphic`

| Change | Delta |           % |     Count | Function      | Location                                                        |
| -----: | ----: | ----------: | --------: | ------------- | --------------------------------------------------------------- |
|    new |   +11 | 0.0% → 0.5% |    0 → 11 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:6267:47`           |
|  +0.8% |    +1 | 5.7% → 5.8% | 124 → 125 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:6986:39 → 7014:39` |

##### `LoadGlobalIC monomorphic`

|  Change | Delta |           % | Count | Function                      | Location                                                |
| ------: | ----: | ----------: | ----: | ----------------------------- | ------------------------------------------------------- |
|  +12.5% |    +1 | 6.3% → 6.8% | 8 → 9 | `(anonymous)`                 | `./node_modules/typescript/lib/typescript.js:16:15`     |
| removed |    -1 | 0.8% → 0.0% | 1 → 0 | `(anonymous)`                 | `./node_modules/typescript/lib/typescript.js:178144:27` |
|     new |    +1 | 0.0% → 0.8% | 0 → 1 | `reScanSlashToken`            | `./node_modules/typescript/lib/typescript.js:13421:28`  |
|     new |    +1 | 0.0% → 0.8% | 0 → 1 | `scanRegularExpressionWorker` | `./node_modules/typescript/lib/typescript.js:13489:41`  |
|     new |    +1 | 0.0% → 0.8% | 0 → 1 | `scanDisjunction`             | `./node_modules/typescript/lib/typescript.js:13498:31`  |

##### `KeyedLoadIC monomorphic`

|  Change | Delta |           % | Count | Function                                    | Location                                                          |
| ------: | ----: | ----------: | ----: | ------------------------------------------- | ----------------------------------------------------------------- |
|     new |    +2 | 0.0% → 0.3% | 0 → 2 | `handleOptionConfigDirTemplateSubstitution` | `./node_modules/typescript/lib/typescript.js:42435:51`            |
| removed |    -1 | 0.1% → 0.0% | 1 → 0 | `(anonymous)`                               | `./node_modules/typescript/lib/typescript.js:38871:27`            |
|  +50.0% |    +1 | 0.3% → 0.4% | 2 → 3 | `setPropertyInResultIfNotUndefined`         | `./node_modules/typescript/lib/typescript.js:41385:49 → 42575:49` |
|     new |    +1 | 0.0% → 0.1% | 0 → 1 | `(anonymous)`                               | `./node_modules/typescript/lib/typescript.js:39940:27`            |

##### `NormalizeCached`

| Change | Delta |           % | Count | Function      | Location                                              |
| -----: | ----: | ----------: | ----: | ------------- | ----------------------------------------------------- |
|    new |    +1 | 0.0% → 1.7% | 0 → 1 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:6495:36` |

##### `KeyedStoreIC megamorphic`

| Change | Delta |           % | Count | Function      | Location                                              |
| -----: | ----: | ----------: | ----: | ------------- | ----------------------------------------------------- |
|    new |    +1 | 0.0% → 1.9% | 0 → 1 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:6388:41` |

##### `LoadIC megamorphic`

| Change | Delta |           % |         Count | Function                      | Location                                                          |
| -----: | ----: | ----------: | ------------: | ----------------------------- | ----------------------------------------------------------------- |
| +12.0% |  +399 | 3.9% → 4.5% | 3,335 → 3,734 | `instantiateTypeWorker`       | `./node_modules/typescript/lib/typescript.js:65023:33 → 66283:33` |
|  -5.5% |  -301 | 6.5% → 6.2% | 5,460 → 5,159 | `getObjectTypeInstantiation`  | `./node_modules/typescript/lib/typescript.js:64785:38 → 66040:38` |
| -31.4% |  -246 | 0.9% → 0.6% |     784 → 538 | `instantiateAnonymousType`    | `./node_modules/typescript/lib/typescript.js:64955:36 → 66215:36` |
| -36.3% |  -227 | 0.7% → 0.5% |     626 → 399 | `getApparentTypeOfMappedType` | `./node_modules/typescript/lib/typescript.js:60468:39 → 61723:39` |
| +97.5% |  +195 | 0.2% → 0.5% |     200 → 395 | `resolveAnonymousTypeMembers` | `./node_modules/typescript/lib/typescript.js:59723:39 → 60978:39` |

##### `deopt-lazy`

|  Change | Delta |             % |   Count | Function                                       | Location                                                          |
| ------: | ----: | ------------: | ------: | ---------------------------------------------- | ----------------------------------------------------------------- |
|  -47.5% |   -19 | 24.4% → 16.0% | 40 → 21 | `bindChildren`                                 | `./node_modules/typescript/lib/typescript.js:45235:24 → 46428:24` |
|  -37.0% |   -10 | 16.5% → 13.0% | 27 → 17 | `isRelatedTo`                                  | `./node_modules/typescript/lib/typescript.js:66493:25 → 67753:25` |
|  +71.4% |    +5 |   4.3% → 9.2% |  7 → 12 | `structuredTypeRelatedToWorker`                | `./node_modules/typescript/lib/typescript.js:67277:43 → 68537:43` |
| removed |    -2 |   1.2% → 0.0% |   2 → 0 | `tryParseParenthesizedArrowFunctionExpression` | `./node_modules/typescript/lib/typescript.js:34309:56`            |
| removed |    -2 |   1.2% → 0.0% |   2 → 0 | `parseAssignmentExpressionOrHigher`            | `./node_modules/typescript/lib/typescript.js:34212:45`            |

##### `dependency-change`

|  Change | Delta |           % | Count | Function                   | Location                                                            |
| ------: | ----: | ----------: | ----: | -------------------------- | ------------------------------------------------------------------- |
| +100.0% |    +1 | 1.0% → 2.2% | 1 → 2 | `IdentifierObject`         | `./node_modules/typescript/lib/typescript.js:146504:14 → 148548:14` |
| removed |    -1 | 1.0% → 0.0% | 1 → 0 | `createBaseCallExpression` | `./node_modules/typescript/lib/typescript.js:24913:36`              |
| removed |    -1 | 1.0% → 0.0% | 1 → 0 | `parseBindingIdentifier`   | `./node_modules/typescript/lib/typescript.js:32313:34`              |
| removed |    -1 | 1.0% → 0.0% | 1 → 0 | `parsePrimaryExpression`   | `./node_modules/typescript/lib/typescript.js:35282:34`              |
| removed |    -1 | 1.0% → 0.0% | 1 → 0 | `createTypeReferenceNode`  | `./node_modules/typescript/lib/typescript.js:24493:35`              |

##### `StoreIC polymorphic`

| Change | Delta |           % | Count | Function                          | Location                                                          |
| -----: | ----: | ----------: | ----: | --------------------------------- | ----------------------------------------------------------------- |
| -50.0% |    -4 | 0.9% → 0.5% | 8 → 4 | `createNodeArray`                 | `./node_modules/typescript/lib/typescript.js:23794:27 → 24844:27` |
| -50.0% |    -1 | 0.2% → 0.1% | 2 → 1 | `aggregateChildrenFlags`          | `./node_modules/typescript/lib/typescript.js:27454:32 → 28504:32` |
|    new |    +1 | 0.0% → 0.1% | 0 → 1 | `expressionOrTypeToTypeNode`      | `./node_modules/typescript/lib/typescript.js:54326:40`            |
|    new |    +1 | 0.0% → 0.1% | 0 → 1 | `serializeReturnTypeForSignature` | `./node_modules/typescript/lib/typescript.js:56298:45`            |

##### `deopt-eager`

|  Change | Delta |           % | Count | Function                            | Location                                                          |
| ------: | ----: | ----------: | ----: | ----------------------------------- | ----------------------------------------------------------------- |
|  +50.0% |    +2 | 1.0% → 1.5% | 4 → 6 | `checkContextualIdentifier`         | `./node_modules/typescript/lib/typescript.js:46464:37 → 47657:37` |
|  -40.0% |    -2 | 1.2% → 0.7% | 5 → 3 | `getParameterCount`                 | `./node_modules/typescript/lib/typescript.js:78905:29 → 80200:29` |
| +100.0% |    +1 | 0.2% → 0.5% | 1 → 2 | `getIdentifierToken`                | `./node_modules/typescript/lib/typescript.js:12706:30 → 12836:30` |
|  -25.0% |    -1 | 1.0% → 0.7% | 4 → 3 | `propagatePropertyNameFlagsOfChild` | `./node_modules/typescript/lib/typescript.js:27442:43 → 28492:43` |
| removed |    -1 | 0.2% → 0.0% | 1 → 0 | `parseCallExpressionRest`           | `./node_modules/typescript/lib/typescript.js:35207:35`            |

##### `ReplaceDescriptors`

|  Change | Delta |             % |   Count | Function      | Location                                                |
| ------: | ----: | ------------: | ------: | ------------- | ------------------------------------------------------- |
| removed |    -2 |   0.4% → 0.0% |   2 → 0 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:178144:27` |
|   +1.7% |    +1 | 10.6% → 10.8% | 60 → 61 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:16:15`     |

##### `StoreInArrayLiteralIC monomorphic`

|  Change | Delta |           % | Count | Function                       | Location                                                |
| ------: | ----: | ----------: | ----: | ------------------------------ | ------------------------------------------------------- |
| removed |    -1 | 0.3% → 0.0% | 1 → 0 | `formatDeprecationMessage`     | `./node_modules/typescript/lib/typescript.js:178041:34` |
| removed |    -1 | 0.3% → 0.0% | 1 → 0 | `inferReverseMappedType`       | `./node_modules/typescript/lib/typescript.js:69702:34`  |
|     new |    +1 | 0.0% → 0.3% | 0 → 1 | `inferReverseMappedTypeWorker` | `./node_modules/typescript/lib/typescript.js:70963:40`  |
