# Trace

Recorded 188,443 events over 12.95s.

Paths starting with `./` or `../` are relative to `/zod/`.

| Category    |     % |    Time |   Count |
| ----------- | ----: | ------: | ------: |
| Compilation | 48.3% |   6.26s |   9,285 |
| Parsing     |  3.3% | 426.4ms |  36,289 |
| Other       |     — |       — | 137,940 |
| Script      |     — |       — |   4,929 |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

Thread spans with the most time, excluding child spans.

|     % |    Time |  Count |   Mean |    Max | Span                  |
| ----: | ------: | -----: | -----: | -----: | --------------------- |
| 47.1% |   6.10s |  1,504 |  4.1ms | 90.5ms | `turbofan`            |
|  1.2% | 158.3ms | 17,228 |  9.2µs | 21.4ms | `preparse-resolution` |
|  0.9% | 110.9ms | 10,854 | 10.2µs | 87.9ms | `parse`               |
|  0.7% |  89.4ms |  4,574 | 19.6µs | 12.3ms | `interpreter`         |
|  0.6% |  77.0ms |  4,289 | 17.9µs |  9.9ms | `parse-function`      |
|  0.6% |  76.9ms |  2,465 | 31.2µs |  5.0ms | `baseline`            |
|  0.5% |  70.4ms |  3,842 | 18.3µs |  8.6ms | `full-parse`          |
|  0.1% |   9.8ms |     74 |  0.1ms |  7.2ms | `parse-eval`          |
| <0.1% |   0.4ms |     74 |  5.9µs |  0.1ms | `interpreter-eval`    |
| <0.1% |   0.1ms |      2 | 39.0µs |  0.1ms | `parse-script`        |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % |   Time | Count |   Mean |    Max | Span               |
| ----: | -----: | ----: | -----: | -----: | ------------------ |
| 47.1% |  6.10s | 1,504 |  4.1ms | 90.5ms | `turbofan`         |
|  0.7% | 89.4ms | 4,574 | 19.6µs | 12.3ms | `interpreter`      |
|  0.6% | 76.9ms | 2,465 | 31.2µs |  5.0ms | `baseline`         |
| <0.1% |  0.4ms |    74 |  5.9µs |  0.1ms | `interpreter-eval` |

##### Parsing

|     % |    Time |  Count |   Mean |    Max | Span                  |
| ----: | ------: | -----: | -----: | -----: | --------------------- |
|  1.2% | 158.3ms | 17,228 |  9.2µs | 21.4ms | `preparse-resolution` |
|  0.9% | 110.9ms | 10,854 | 10.2µs | 87.9ms | `parse`               |
|  0.6% |  77.0ms |  4,289 | 17.9µs |  9.9ms | `parse-function`      |
|  0.5% |  70.4ms |  3,842 | 18.3µs |  8.6ms | `full-parse`          |
|  0.1% |   9.8ms |     74 |  0.1ms |  7.2ms | `parse-eval`          |
| <0.1% |   0.1ms |      2 | 39.0µs |  0.1ms | `parse-script`        |

#### Parents

Parent spans with the largest contribution to each span's self time.

##### `preparse-resolution`

|     % |   Time | Count |   Mean |    Max | Parent                |
| ----: | -----: | ----: | -----: | -----: | --------------------- |
| 58.4% | 92.4ms | 6,198 | 14.9µs | 21.4ms | `parse`               |
| 35.7% | 56.5ms | 6,130 |  9.2µs |  2.7ms | `preparse-resolution` |
|  5.9% |  9.3ms | 4,900 |  1.9µs |  0.9ms | `full-parse`          |

##### `parse`

|     % |   Time | Count |   Mean |    Max | Parent                |
| ----: | -----: | ----: | -----: | -----: | --------------------- |
| 81.6% | 90.5ms |   957 |  0.1ms | 87.9ms | `full-parse`          |
|  8.6% |  9.6ms | 3,384 |  2.8µs |  2.5ms | `preparse-resolution` |
|  7.6% |  8.4ms | 5,974 |  1.4µs |  1.8ms | `parse`               |
|  2.1% |  2.3ms |   538 |  4.4µs |  0.1ms | `parse-function`      |
| <0.1% | 28.0µs |     1 | 28.0µs | 28.0µs | `parse-script`        |

##### `full-parse`

|     % |   Time | Count |   Mean |    Max | Parent           |
| ----: | -----: | ----: | -----: | -----: | ---------------- |
| 74.8% | 52.6ms | 3,730 | 14.1µs |  2.7ms | `parse-function` |
| 12.3% |  8.6ms |    74 |  0.1ms |  1.1ms | `parse-eval`     |
|  0.1% |  0.1ms |    19 |  4.1µs | 15.0µs | `parse`          |

### Total time

Thread spans with the most time, including child spans.

|     % |    Time |  Count |   Mean |     Max | Span                  |
| ----: | ------: | -----: | -----: | ------: | --------------------- |
| 47.1% |   6.10s |  1,504 |  4.1ms |  90.5ms | `turbofan`            |
|  2.6% | 337.1ms |  3,842 |  0.1ms | 253.7ms | `full-parse`          |
|  2.2% | 281.5ms |     74 |  3.8ms | 260.9ms | `parse-eval`          |
|  2.0% | 259.5ms | 10,854 | 23.9µs | 253.7ms | `parse`               |
|  1.3% | 168.4ms | 17,228 |  9.8µs |  54.7ms | `preparse-resolution` |
|  1.0% | 135.2ms |  4,289 | 31.5µs |   9.9ms | `parse-function`      |
|  0.7% |  89.4ms |  4,574 | 19.6µs |  12.3ms | `interpreter`         |
|  0.6% |  76.9ms |  2,465 | 31.2µs |   5.0ms | `baseline`            |
| <0.1% |   0.4ms |     74 |  5.9µs |   0.1ms | `interpreter-eval`    |
| <0.1% |   0.1ms |      2 |  0.1ms |   0.1ms | `parse-script`        |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % |   Time | Count |   Mean |    Max | Span               |
| ----: | -----: | ----: | -----: | -----: | ------------------ |
| 47.1% |  6.10s | 1,504 |  4.1ms | 90.5ms | `turbofan`         |
|  0.7% | 89.4ms | 4,574 | 19.6µs | 12.3ms | `interpreter`      |
|  0.6% | 76.9ms | 2,465 | 31.2µs |  5.0ms | `baseline`         |
| <0.1% |  0.4ms |    74 |  5.9µs |  0.1ms | `interpreter-eval` |

##### Parsing

|     % |    Time |  Count |   Mean |     Max | Span                  |
| ----: | ------: | -----: | -----: | ------: | --------------------- |
|  2.6% | 337.1ms |  3,842 |  0.1ms | 253.7ms | `full-parse`          |
|  2.2% | 281.5ms |     74 |  3.8ms | 260.9ms | `parse-eval`          |
|  2.0% | 259.5ms | 10,854 | 23.9µs | 253.7ms | `parse`               |
|  1.3% | 168.4ms | 17,228 |  9.8µs |  54.7ms | `preparse-resolution` |
|  1.0% | 135.2ms |  4,289 | 31.5µs |   9.9ms | `parse-function`      |
| <0.1% |   0.1ms |      2 |  0.1ms |   0.1ms | `parse-script`        |

#### Functions

Functions with the largest contribution to each span's total time.

##### `turbofan`

|    % |    Time | Count |   Mean |    Max | Function                        | Location                                               |
| ---: | ------: | ----: | -----: | -----: | ------------------------------- | ------------------------------------------------------ |
| 4.4% | 270.0ms |     7 | 38.6ms | 66.1ms | `scan`                          | `./node_modules/typescript/lib/typescript.js:12765:16` |
| 2.7% | 167.1ms |     6 | 27.8ms | 42.4ms | `resolveNameHelper`             | `./node_modules/typescript/lib/typescript.js:22185:29` |
| 2.6% | 155.7ms |     3 | 51.9ms | 80.2ms | `structuredTypeRelatedToWorker` | `./node_modules/typescript/lib/typescript.js:67277:43` |
| 2.2% | 133.3ms |     8 | 16.7ms | 23.5ms | `isRelatedTo`                   | `./node_modules/typescript/lib/typescript.js:66493:25` |
| 2.2% | 132.5ms |     6 | 22.1ms | 30.9ms | `inferFromTypes`                | `./node_modules/typescript/lib/typescript.js:69901:28` |

##### `full-parse`

|     % |    Time | Count |    Mean |     Max | Function            | Location                                                |
| ----: | ------: | ----: | ------: | ------: | ------------------- | ------------------------------------------------------- |
| 75.3% | 253.7ms |     1 | 253.7ms | 253.7ms | `(anonymous)`       | `./node_modules/typescript/lib/typescript.js:1:1`       |
|  2.7% |   9.1ms |     1 |   9.1ms |   9.1ms | `createTypeChecker` | `./node_modules/typescript/lib/typescript.js:48842:27`  |
|  0.9% |   2.9ms |     1 |   2.9ms |   2.9ms | `createNodeFactory` | `./node_modules/typescript/lib/typescript.js:23135:27`  |
|  0.8% |   2.7ms |     1 |   2.7ms |   2.7ms | `(anonymous)`       | `node:internal/streams/writable:1:1`                    |
|  0.5% |   1.5ms |     1 |   1.5ms |   1.5ms | `createPrinter`     | `./node_modules/typescript/lib/typescript.js:116514:23` |

##### `parse-eval`

|     % |    Time | Count |    Mean |     Max | Function      | Location                                          |
| ----: | ------: | ----: | ------: | ------: | ------------- | ------------------------------------------------- |
| 92.7% | 260.9ms |     1 | 260.9ms | 260.9ms | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:1:1` |
|  1.0% |   2.8ms |     1 |   2.8ms |   2.8ms | `(anonymous)` | `node:internal/streams/writable:1:1`              |
|  0.5% |   1.3ms |     1 |   1.3ms |   1.3ms | `(anonymous)` | `node:net:1:1`                                    |
|  0.4% |   1.0ms |     1 |   1.0ms |   1.0ms | `(anonymous)` | `node:internal/streams/readable:1:1`              |
|  0.3% |   0.9ms |     1 |   0.9ms |   0.9ms | `(anonymous)` | `node:internal/perf/usertiming:1:1`               |

##### `parse`

|     % |    Time | Count |    Mean |     Max | Function      | Location                                               |
| ----: | ------: | ----: | ------: | ------: | ------------- | ------------------------------------------------------ |
| 97.8% | 253.7ms |     1 | 253.7ms | 253.7ms | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:16:15`    |
|  1.5% |   4.0ms |     1 |   4.0ms |   4.0ms | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:31371:2`  |
|  0.9% |   2.5ms |     2 |   1.2ms |   2.5ms | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:51974:63` |
|  0.7% |   1.7ms |     1 |   1.7ms |   1.7ms | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:38168:2`  |
|  0.5% |   1.2ms |     1 |   1.2ms |   1.2ms | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:3950:2`   |

##### `preparse-resolution`

|     % |   Time | Count |   Mean |    Max | Function            | Location                                                |
| ----: | -----: | ----: | -----: | -----: | ------------------- | ------------------------------------------------------- |
| 32.5% | 54.7ms |     1 | 54.7ms | 54.7ms | `createTypeChecker` | `./node_modules/typescript/lib/typescript.js:48842:27`  |
|  4.4% |  7.4ms |     1 |  7.4ms |  7.4ms | `createNodeFactory` | `./node_modules/typescript/lib/typescript.js:23135:27`  |
|  3.5% |  5.9ms |     1 |  5.9ms |  5.9ms | `createScanner`     | `./node_modules/typescript/lib/typescript.js:12112:23`  |
|  3.4% |  5.7ms |     1 |  5.7ms |  5.7ms | `createPrinter`     | `./node_modules/typescript/lib/typescript.js:116514:23` |
|  2.7% |  4.6ms |     1 |  4.6ms |  4.6ms | `getCompletionData` | `./node_modules/typescript/lib/typescript.js:161982:27` |

##### `parse-function`

|    % |  Time | Count |  Mean |   Max | Function                               | Location                                                |
| ---: | ----: | ----: | ----: | ----: | -------------------------------------- | ------------------------------------------------------- |
| 7.3% | 9.9ms |     1 | 9.9ms | 9.9ms | `createTypeChecker`                    | `./node_modules/typescript/lib/typescript.js:48842:27`  |
| 2.3% | 3.1ms |     1 | 3.1ms | 3.1ms | `nextTokenIsFunctionKeywordOnSameLine` | `./node_modules/typescript/lib/typescript.js:35772:48`  |
| 2.2% | 3.0ms |     1 | 3.0ms | 3.0ms | `createNodeFactory`                    | `./node_modules/typescript/lib/typescript.js:23135:27`  |
| 1.6% | 2.1ms |     1 | 2.1ms | 2.1ms | `reportErrorsFromWidening`             | `./node_modules/typescript/lib/typescript.js:69463:36`  |
| 1.3% | 1.7ms |     1 | 1.7ms | 1.7ms | `createPrinter`                        | `./node_modules/typescript/lib/typescript.js:116514:23` |

##### `interpreter`

|     % |   Time | Count |   Mean |    Max | Function                  | Location                                               |
| ----: | -----: | ----: | -----: | -----: | ------------------------- | ------------------------------------------------------ |
| 13.7% | 12.3ms |     1 | 12.3ms | 12.3ms | `(anonymous)`             | `./node_modules/typescript/lib/typescript.js:16:15`    |
|  3.8% |  3.4ms |     1 |  3.4ms |  3.4ms | `checkTryStatement`       | `./node_modules/typescript/lib/typescript.js:85102:29` |
|  2.5% |  2.2ms |     1 |  2.2ms |  2.2ms | `getUnionSignatures`      | `./node_modules/typescript/lib/typescript.js:59464:30` |
|  2.4% |  2.1ms |     1 |  2.1ms |  2.1ms | `isJsxSelfClosingElement` | `./node_modules/typescript/lib/typescript.js:29396:33` |
|  1.8% |  1.6ms |     1 |  1.6ms |  1.6ms | `createNodeFactory`       | `./node_modules/typescript/lib/typescript.js:23135:27` |

##### `baseline`

|    % |  Time | Count |  Mean |   Max | Function                           | Location                                                |
| ---: | ----: | ----: | ----: | ----: | ---------------------------------- | ------------------------------------------------------- |
| 6.4% | 5.0ms |     1 | 5.0ms | 5.0ms | `(anonymous)`                      | `./node_modules/typescript/lib/typescript.js:121493:10` |
| 5.5% | 4.2ms |     1 | 4.2ms | 4.2ms | `createObjectLiteralType`          | `./node_modules/typescript/lib/typescript.js:74978:37`  |
| 4.4% | 3.4ms |     1 | 3.4ms | 3.4ms | `isBindableStaticAccessExpression` | `./node_modules/typescript/lib/typescript.js:17533:42`  |
| 2.5% | 1.9ms |     1 | 1.9ms | 1.9ms | `writeDelimiter`                   | `./node_modules/typescript/lib/typescript.js:119535:26` |
| 1.8% | 1.4ms |     1 | 1.4ms | 1.4ms | `bindIterativeStatement`           | `./node_modules/typescript/lib/typescript.js:45578:34`  |

##### `interpreter-eval`

|     % |   Time | Count |   Mean |    Max | Function      | Location                                          |
| ----: | -----: | ----: | -----: | -----: | ------------- | ------------------------------------------------- |
| 18.0% |  0.1ms |     1 |  0.1ms |  0.1ms | `(anonymous)` | `node:internal/main/run_main_module:1:1`          |
|  6.7% | 29.0µs |     1 | 29.0µs | 29.0µs | `(anonymous)` | `node:internal/modules/esm/loader:1:1`            |
|  5.5% | 24.0µs |     1 | 24.0µs | 24.0µs | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:1:1` |
|  3.0% | 13.0µs |     1 | 13.0µs | 13.0µs | `(anonymous)` | `node:internal/streams/writable:1:1`              |
|  2.8% | 12.0µs |     1 | 12.0µs | 12.0µs | `(anonymous)` | `node:internal/streams/pipeline:1:1`              |

##### `parse-script`

|     % |   Time | Count |   Mean |    Max | Function      | Location                 |
| ----: | -----: | ----: | -----: | -----: | ------------- | ------------------------ |
| 80.9% |  0.1ms |     1 |  0.1ms |  0.1ms | `(anonymous)` | `./tsc-workload.mjs:1:1` |
| 19.1% | 21.0µs |     1 | 21.0µs | 21.0µs | `(anonymous)` | `./tsc-run.mjs:1:1`      |

#### Parents

Parent spans with the largest contribution to each span's total time.

##### `full-parse`

|     % |    Time | Count |   Mean |     Max | Parent           |
| ----: | ------: | ----: | -----: | ------: | ---------------- |
| 80.6% | 271.7ms |    74 |  3.7ms | 253.7ms | `parse-eval`     |
| 16.5% |  55.7ms | 3,730 | 14.9µs |   2.9ms | `parse-function` |
| <0.1% |   0.1ms |    19 |  4.3µs |  15.0µs | `parse`          |

##### `parse`

|     % |    Time | Count |   Mean |     Max | Parent                |
| ----: | ------: | ----: | -----: | ------: | --------------------- |
| 98.9% | 256.6ms |   957 |  0.3ms | 253.7ms | `full-parse`          |
|  6.0% |  15.5ms | 5,974 |  2.6µs |   4.0ms | `parse`               |
|  3.9% |  10.2ms | 3,384 |  3.0µs |   2.5ms | `preparse-resolution` |
|  1.0% |   2.5ms |   538 |  4.7µs |   0.1ms | `parse-function`      |
| <0.1% |  32.0µs |     1 | 32.0µs |  32.0µs | `parse-script`        |

##### `preparse-resolution`

|     % |    Time | Count |   Mean |    Max | Parent                |
| ----: | ------: | ----: | -----: | -----: | --------------------- |
| 94.0% | 158.2ms | 6,198 | 25.5µs | 54.7ms | `parse`               |
| 37.3% |  62.8ms | 6,130 | 10.2µs |  2.8ms | `preparse-resolution` |
|  6.0% |  10.2ms | 4,900 |  2.1µs |  0.9ms | `full-parse`          |

#### Children

Child spans with the largest contribution to each span's total time.

##### `full-parse`

|     % |    Time | Count |  Mean |     Max | Child                 |
| ----: | ------: | ----: | ----: | ------: | --------------------- |
| 76.1% | 256.6ms |   957 | 0.3ms | 253.7ms | `parse`               |
|  3.0% |  10.2ms | 4,900 | 2.1µs |   0.9ms | `preparse-resolution` |

##### `parse-eval`

|     % |    Time | Count |  Mean |     Max | Child        |
| ----: | ------: | ----: | ----: | ------: | ------------ |
| 96.5% | 271.7ms |    74 | 3.7ms | 253.7ms | `full-parse` |

##### `parse`

|     % |    Time | Count |   Mean |    Max | Child                 |
| ----: | ------: | ----: | -----: | -----: | --------------------- |
| 61.0% | 158.2ms | 6,198 | 25.5µs | 54.7ms | `preparse-resolution` |
|  6.0% |  15.5ms | 5,974 |  2.6µs |  4.0ms | `parse`               |
| <0.1% |   0.1ms |    19 |  4.3µs | 15.0µs | `full-parse`          |

##### `preparse-resolution`

|     % |   Time | Count |   Mean |   Max | Child                 |
| ----: | -----: | ----: | -----: | ----: | --------------------- |
| 37.3% | 62.8ms | 6,130 | 10.2µs | 2.8ms | `preparse-resolution` |
|  6.0% | 10.2ms | 3,384 |  3.0µs | 2.5ms | `parse`               |

##### `parse-function`

|     % |   Time | Count |   Mean |   Max | Child        |
| ----: | -----: | ----: | -----: | ----: | ------------ |
| 41.2% | 55.7ms | 3,730 | 14.9µs | 2.9ms | `full-parse` |
|  1.9% |  2.5ms |   538 |  4.7µs | 0.1ms | `parse`      |

##### `parse-script`

|     % |   Time | Count |   Mean |    Max | Child   |
| ----: | -----: | ----: | -----: | -----: | ------- |
| 29.1% | 32.0µs |     1 | 32.0µs | 32.0µs | `parse` |

#### Longest instances

Instances of each span with the most time.

##### `turbofan`

|    % |   Time |
| ---: | -----: |
| 1.5% | 90.5ms |
| 1.3% | 80.2ms |
| 1.1% | 66.1ms |
| 1.0% | 63.8ms |
| 0.8% | 48.3ms |

##### `full-parse`

|     % |    Time |   Start |
| ----: | ------: | ------: |
| 75.3% | 253.7ms |   1.05s |
|  2.7% |   9.1ms |   5.36s |
|  0.9% |   2.9ms |   1.66s |
|  0.8% |   2.7ms | 236.3ms |
|  0.5% |   1.5ms |   7.82s |

##### `parse-eval`

|     % |    Time |   Start |
| ----: | ------: | ------: |
| 92.7% | 260.9ms |   1.05s |
|  1.0% |   2.8ms | 236.3ms |
|  0.5% |   1.3ms | 274.6ms |
|  0.4% |   1.0ms | 229.3ms |
|  0.3% |   0.9ms |   1.40s |

##### `parse`

|     % |    Time | Start |
| ----: | ------: | ----: |
| 97.8% | 253.7ms | 1.05s |
|  1.5% |   4.0ms | 1.11s |
|  0.9% |   2.5ms | 1.13s |
|  0.7% |   1.7ms | 1.12s |
|  0.5% |   1.2ms | 1.08s |

##### `preparse-resolution`

|     % |   Time | Start |
| ----: | -----: | ----: |
| 32.5% | 54.7ms | 1.13s |
|  4.4% |  7.4ms | 1.10s |
|  3.5% |  5.9ms | 1.09s |
|  3.4% |  5.7ms | 1.21s |
|  2.7% |  4.6ms | 1.26s |

##### `parse-function`

|    % |  Time | Start |
| ---: | ----: | ----: |
| 7.3% | 9.9ms | 5.36s |
| 2.3% | 3.1ms | 2.64s |
| 2.2% | 3.0ms | 1.66s |
| 1.6% | 2.1ms | 6.21s |
| 1.3% | 1.7ms | 7.82s |

##### `interpreter`

|     % |   Time |
| ----: | -----: |
| 13.7% | 12.3ms |
|  3.8% |  3.4ms |
|  2.5% |  2.2ms |
|  2.4% |  2.1ms |
|  1.8% |  1.6ms |

##### `baseline`

|    % |  Time |
| ---: | ----: |
| 6.4% | 5.0ms |
| 5.5% | 4.2ms |
| 4.4% | 3.4ms |
| 2.5% | 1.9ms |
| 1.8% | 1.4ms |

##### `interpreter-eval`

|     % |   Time |
| ----: | -----: |
| 18.0% |  0.1ms |
|  6.7% | 29.0µs |
|  5.5% | 24.0µs |
|  3.0% | 13.0µs |
|  2.8% | 12.0µs |

##### `parse-script`

|     % |   Time |   Start |
| ----: | -----: | ------: |
| 80.9% |  0.1ms | 291.2ms |
| 19.1% | 21.0µs | 185.3ms |

### Count

Thread spans with the most occurrences recorded.

|     % |  Count | Span                  |
| ----: | -----: | --------------------- |
| 38.4% | 17,228 | `preparse-resolution` |
| 24.2% | 10,854 | `parse`               |
| 10.2% |  4,574 | `interpreter`         |
|  9.6% |  4,289 | `parse-function`      |
|  8.6% |  3,842 | `full-parse`          |
|  5.5% |  2,465 | `baseline`            |
|  3.3% |  1,504 | `turbofan`            |
|  0.2% |     74 | `interpreter-eval`    |
|  0.2% |     74 | `parse-eval`          |
| <0.1% |      2 | `parse-script`        |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % | Count | Span               |
| ----: | ----: | ------------------ |
| 10.2% | 4,574 | `interpreter`      |
|  5.5% | 2,465 | `baseline`         |
|  3.3% | 1,504 | `turbofan`         |
|  0.2% |    74 | `interpreter-eval` |

##### Parsing

|     % |  Count | Span                  |
| ----: | -----: | --------------------- |
| 38.4% | 17,228 | `preparse-resolution` |
| 24.2% | 10,854 | `parse`               |
|  9.6% |  4,289 | `parse-function`      |
|  8.6% |  3,842 | `full-parse`          |
|  0.2% |     74 | `parse-eval`          |
| <0.1% |      2 | `parse-script`        |

## Most frequent instants

### Count

Instants with the most occurrences recorded.

|     % |  Count | Instant                             |
| ----: | -----: | ----------------------------------- |
| 59.0% | 84,641 | `LoadIC megamorphic`                |
| 10.3% | 14,829 | `StoreIC monomorphic`               |
|  9.1% | 13,031 | `LoadIC monomorphic`                |
|  6.8% |  9,783 | `Transition`                        |
|  4.5% |  6,472 | `LoadIC polymorphic`                |
|  3.4% |  4,929 | `first-execution`                   |
|  2.3% |  3,277 | `StoreIC megamorphic`               |
|  1.5% |  2,160 | `KeyedStoreIC monomorphic`          |
|  0.6% |    875 | `StoreIC polymorphic`               |
|  0.6% |    794 | `KeyedLoadIC monomorphic`           |
|  0.4% |    567 | `ReplaceDescriptors`                |
|  0.3% |    406 | `deopt-eager`                       |
|  0.2% |    323 | `KeyedLoadIC megamorphic`           |
|  0.2% |    320 | `StoreInArrayLiteralIC monomorphic` |
|  0.2% |    270 | `InitialMap`                        |
|  0.1% |    164 | `deopt-lazy`                        |
|  0.1% |    148 | `Normalize`                         |
|  0.1% |    127 | `LoadGlobalIC monomorphic`          |
|  0.1% |     98 | `dependency-change`                 |
|  0.1% |     87 | `SlowToFast`                        |

#### Categories

Categories accounting for at least 1.0% of instants.

##### Other

|     % |  Count | Instant                             |
| ----: | -----: | ----------------------------------- |
| 59.0% | 84,641 | `LoadIC megamorphic`                |
| 10.3% | 14,829 | `StoreIC monomorphic`               |
|  9.1% | 13,031 | `LoadIC monomorphic`                |
|  6.8% |  9,783 | `Transition`                        |
|  4.5% |  6,472 | `LoadIC polymorphic`                |
|  2.3% |  3,277 | `StoreIC megamorphic`               |
|  1.5% |  2,160 | `KeyedStoreIC monomorphic`          |
|  0.6% |    875 | `StoreIC polymorphic`               |
|  0.6% |    794 | `KeyedLoadIC monomorphic`           |
|  0.4% |    567 | `ReplaceDescriptors`                |
|  0.2% |    323 | `KeyedLoadIC megamorphic`           |
|  0.2% |    320 | `StoreInArrayLiteralIC monomorphic` |
|  0.2% |    270 | `InitialMap`                        |
|  0.1% |    148 | `Normalize`                         |
|  0.1% |    127 | `LoadGlobalIC monomorphic`          |
|  0.1% |     87 | `SlowToFast`                        |
|  0.1% |     81 | `KeyedLoadIC polymorphic`           |
| <0.1% |     57 | `NormalizeCached`                   |
| <0.1% |     52 | `KeyedStoreIC megamorphic`          |
| <0.1% |     28 | `Deprecate`                         |

##### Script

|    % | Count | Instant           |
| ---: | ----: | ----------------- |
| 3.4% | 4,929 | `first-execution` |

#### Attribute values

Attribute values with the largest contribution to each instant's count.

##### `LoadIC megamorphic`

|     % |  Count | Attribute        | Value         |
| ----: | -----: | ---------------- | ------------- |
| 98.4% | 83,253 | `previous state` | `megamorphic` |
|  1.6% |  1,388 | `previous state` | `polymorphic` |
| 11.9% | 10,052 | `key`            | `flags`       |
|  6.6% |  5,560 | `key`            | `id`          |
|  5.8% |  4,947 | `key`            | `objectFlags` |
|  4.6% |  3,924 | `key`            | `symbol`      |
|  3.9% |  3,319 | `key`            | `aliasSymbol` |

##### `StoreIC monomorphic`

|     % |  Count | Attribute        | Value                         |
| ----: | -----: | ---------------- | ----------------------------- |
| 98.9% | 14,665 | `previous state` | `uninitialized`               |
|  0.8% |    116 | `previous state` | `recompute handler`           |
|  0.3% |     45 | `previous state` | `monomorphic`                 |
| <0.1% |      3 | `previous state` | `polymorphic`                 |
|  1.0% |    153 | `key`            | `description`                 |
|  1.0% |    141 | `key`            | `category`                    |
|  0.8% |    123 | `key`            | `transformFlags`              |
|  0.6% |     96 | `key`            | `get`                         |
|  0.6% |     95 | `key`            | `type`                        |
|  0.4% |     53 | `slow reason`    | `LookupForWrite said 'false'` |
| <0.1% |      3 | `slow reason`    | `accessor on slow map`        |

##### `LoadIC monomorphic`

|     % |  Count | Attribute        | Value               |
| ----: | -----: | ---------------- | ------------------- |
| 98.1% | 12,781 | `previous state` | `uninitialized`     |
|  1.4% |    180 | `previous state` | `recompute handler` |
|  0.5% |     69 | `previous state` | `monomorphic`       |
| <0.1% |      1 | `previous state` | `polymorphic`       |
|  6.2% |    811 | `key`            | `kind`              |
|  5.6% |    726 | `key`            | `flags`             |
|  4.7% |    615 | `key`            | `length`            |
|  2.5% |    325 | `key`            | `parent`            |
|  2.4% |    312 | `key`            | `code`              |

##### `Transition`

|    % | Count | Attribute | Value                      |
| ---: | ----: | --------- | -------------------------- |
| 1.2% |   115 | `key`     | `immediateBaseConstraint`  |
| 1.0% |    99 | `key`     | `restrictiveInstantiation` |
| 0.9% |    88 | `key`     | `type`                     |
| 0.7% |    69 | `key`     | `description`              |
| 0.7% |    69 | `key`     | `resolvedBaseConstraint`   |

##### `LoadIC polymorphic`

|     % | Count | Attribute        | Value               |
| ----: | ----: | ---------------- | ------------------- |
| 55.8% | 3,611 | `previous state` | `polymorphic`       |
| 44.0% | 2,850 | `previous state` | `monomorphic`       |
|  0.2% |    11 | `previous state` | `recompute handler` |
| 22.0% | 1,422 | `key`            | `kind`              |
| 19.1% | 1,236 | `key`            | `flags`             |
|  4.5% |   293 | `key`            | `parent`            |
|  4.0% |   260 | `key`            | `types`             |
|  3.8% |   247 | `key`            | `length`            |

##### `StoreIC megamorphic`

|     % | Count | Attribute        | Value                         |
| ----: | ----: | ---------------- | ----------------------------- |
| 97.4% | 3,192 | `previous state` | `megamorphic`                 |
|  2.6% |    85 | `previous state` | `polymorphic`                 |
|  6.3% |   206 | `key`            | `end`                         |
|  6.3% |   206 | `key`            | `pos`                         |
|  6.0% |   198 | `key`            | `restrictiveInstantiation`    |
|  5.7% |   187 | `key`            | `flags`                       |
|  5.6% |   182 | `key`            | `properties`                  |
| <0.1% |     1 | `slow reason`    | `LookupForWrite said 'false'` |

##### `KeyedStoreIC monomorphic`

|     % | Count | Attribute        | Value                         |
| ----: | ----: | ---------------- | ----------------------------- |
| 99.8% | 2,156 | `previous state` | `uninitialized`               |
|  0.2% |     4 | `previous state` | `monomorphic`                 |
|  8.7% |   188 | `key`            | `0`                           |
|  7.5% |   162 | `key`            | `1`                           |
|  6.5% |   140 | `key`            | `2`                           |
|  3.6% |    77 | `key`            | `4`                           |
|  2.9% |    62 | `key`            | `3`                           |
|  1.5% |    32 | `modifier`       | `.STORE+COW`                  |
|  0.1% |     2 | `slow reason`    | `LookupForWrite said 'false'` |

##### `StoreIC polymorphic`

|     % | Count | Attribute        | Value               |
| ----: | ----: | ---------------- | ------------------- |
| 71.7% |   627 | `previous state` | `monomorphic`       |
| 27.3% |   239 | `previous state` | `polymorphic`       |
|  1.0% |     9 | `previous state` | `recompute handler` |
|  4.2% |    37 | `key`            | `flags`             |
|  2.2% |    19 | `key`            | `objectFlags`       |
|  1.7% |    15 | `key`            | `type`              |
|  1.1% |    10 | `key`            | `declaredType`      |
|  1.0% |     9 | `key`            | `flowNode`          |

##### `KeyedLoadIC monomorphic`

|     % | Count | Attribute        | Value              |
| ----: | ----: | ---------------- | ------------------ |
| 95.2% |   756 | `previous state` | `uninitialized`    |
|  4.8% |    38 | `previous state` | `monomorphic`      |
| 53.9% |   428 | `key`            | `0`                |
| 13.5% |   107 | `key`            | `1`                |
|  3.3% |    26 | `key`            | `Symbol(#context)` |
|  3.0% |    24 | `key`            | `2`                |
|  2.5% |    20 | `key`            | `Symbol(kState)`   |
|  6.7% |    53 | `modifier`       | `.HOLES`           |
|  1.4% |    11 | `modifier`       | `.OOB`             |
|  0.4% |     3 | `modifier`       | `.OOB+HOLES`       |

##### `ReplaceDescriptors`

|     % | Count | Attribute | Value                          |
| ----: | ----: | --------- | ------------------------------ |
| 47.3% |   268 | `reason`  | `TransitionToPrototype`        |
| 24.9% |   141 | `reason`  | `CopyAddDescriptor`            |
| 18.2% |   103 | `reason`  | `MapCreate`                    |
|  6.7% |    38 | `reason`  | `ForceSetPrototype`            |
|  1.4% |     8 | `reason`  | `SlowCopyForPreventExtensions` |
|  2.6% |    15 | `key`     | `Symbol()`                     |
|  0.5% |     3 | `key`     | `Symbol(Symbol.toStringTag)`   |
|  0.4% |     2 | `key`     | `Symbol(Symbol.asyncIterator)` |
|  0.4% |     2 | `key`     | `compose`                      |
|  0.4% |     2 | `key`     | `destroy`                      |

##### `deopt-eager`

|     % | Count | Attribute | Value                                                 |
| ----: | ----: | --------- | ----------------------------------------------------- |
| 56.7% |   230 | `reason`  | `wrong map`                                           |
| 21.4% |    87 | `reason`  | `Insufficient type feedback for call`                 |
|  9.1% |    37 | `reason`  | `Insufficient type feedback for generic named access` |
|  6.4% |    26 | `reason`  | `Insufficient type feedback for binary operation`     |
|  2.2% |     9 | `reason`  | `wrong call target`                                   |

##### `KeyedLoadIC megamorphic`

|     % | Count | Attribute        | Value                  |
| ----: | ----: | ---------------- | ---------------------- |
| 86.1% |   278 | `previous state` | `megamorphic`          |
| 11.8% |    38 | `previous state` | `monomorphic`          |
|  1.9% |     6 | `previous state` | `polymorphic`          |
|  0.3% |     1 | `previous state` | `uninitialized`        |
| 18.0% |    58 | `key`            | `simplifiedForReading` |
| 16.7% |    54 | `key`            | `simplifiedForWriting` |
| 16.4% |    53 | `key`            | `resolvedMembers`      |
| 11.1% |    36 | `key`            | `noImplicitAny`        |
|  9.3% |    30 | `key`            | `resolvedExports`      |
|  0.6% |     2 | `slow reason`    | `same map added twice` |

##### `StoreInArrayLiteralIC monomorphic`

|     % | Count | Attribute        | Value           |
| ----: | ----: | ---------------- | --------------- |
| 98.8% |   316 | `previous state` | `uninitialized` |
|  1.3% |     4 | `previous state` | `monomorphic`   |
| 94.7% |   303 | `key`            | `0`             |
|  1.3% |     4 | `key`            | `1`             |
|  1.3% |     4 | `key`            | `2`             |
|  0.6% |     2 | `key`            | `21`            |
|  0.6% |     2 | `key`            | `3`             |
|  4.7% |    15 | `modifier`       | `.STORE+COW`    |

##### `InitialMap`

|     % | Count | Attribute     | Value                          |
| ----: | ----: | ------------- | ------------------------------ |
| 32.6% |    88 | `reason`      | `init class constructor`       |
| 32.6% |    88 | `reason`      | `init class prototype`         |
|  1.5% |     4 | `constructor` | `SafeIterator`                 |
|  1.1% |     3 | `constructor` | `Performance`                  |
|  0.7% |     2 | `constructor` | `BinaryExpressionStateMachine` |
|  0.7% |     2 | `constructor` | `IdentifierObject`             |
|  0.7% |     2 | `constructor` | `LoadCache`                    |

##### `Normalize`

|     % | Count | Attribute | Value                                  |
| ----: | ----: | --------- | -------------------------------------- |
| 77.0% |   114 | `reason`  | `NormalizeAndCopyAsPrototype`          |
| 10.8% |    16 | `reason`  | `NormalizeAsPrototype`                 |
|  4.7% |     7 | `reason`  | `Normalize_AttributesMismatchProtoMap` |
|  2.7% |     4 | `reason`  | `AccessorsOverwritingNonLast`          |
|  2.0% |     3 | `reason`  | `TransitionToDifferentAccessor`        |

##### `LoadGlobalIC monomorphic`

|      % | Count | Attribute        | Value           |
| -----: | ----: | ---------------- | --------------- |
| 100.0% |   127 | `previous state` | `uninitialized` |
|  46.5% |    59 | `key`            | `Map`           |
|  12.6% |    16 | `key`            | `Math`          |
|  11.8% |    15 | `key`            | `Set`           |
|   7.9% |    10 | `key`            | `Array`         |
|   4.7% |     6 | `key`            | `Object`        |

##### `dependency-change`

|     % | Count | Attribute | Value               |
| ----: | ----: | --------- | ------------------- |
| 92.9% |    91 | `reason`  | `code dependencies` |
|  7.1% |     7 | `reason`  | `weak objects`      |

##### `SlowToFast`

|     % | Count | Attribute | Value                 |
| ----: | ----: | --------- | --------------------- |
| 94.3% |    82 | `reason`  | `OptimizeAsPrototype` |
|  4.6% |     4 | `reason`  | `FastLiteral`         |
|  1.1% |     1 | `reason`  | `APISetAccessor`      |

##### `KeyedLoadIC polymorphic`

|     % | Count | Attribute        | Value                  |
| ----: | ----: | ---------------- | ---------------------- |
| 76.5% |    62 | `previous state` | `monomorphic`          |
| 23.5% |    19 | `previous state` | `polymorphic`          |
| 58.0% |    47 | `key`            | `0`                    |
|  9.9% |     8 | `key`            | `1`                    |
|  7.4% |     6 | `key`            | `sha1`                 |
|  6.2% |     5 | `key`            | `simplifiedForReading` |
|  3.7% |     3 | `key`            | `types`                |
|  4.9% |     4 | `modifier`       | `.HOLES`               |
|  1.2% |     1 | `modifier`       | `.OOB`                 |

##### `NormalizeCached`

|     % | Count | Attribute | Value                                  |
| ----: | ----: | --------- | -------------------------------------- |
| 31.6% |    18 | `reason`  | `Normalize_AttributesMismatchProtoMap` |
| 28.1% |    16 | `reason`  | `TooManyFastProperties`                |
| 15.8% |     9 | `reason`  | `TransitionToDifferentAccessor`        |
| 12.3% |     7 | `reason`  | `AccessorsOverwritingNonLast`          |
|  8.8% |     5 | `reason`  | `Normalize_RootModification1`          |

##### `KeyedStoreIC megamorphic`

|     % | Count | Attribute        | Value                         |
| ----: | ----: | ---------------- | ----------------------------- |
| 50.0% |    26 | `previous state` | `uninitialized`               |
| 46.2% |    24 | `previous state` | `monomorphic`                 |
|  3.8% |     2 | `previous state` | `polymorphic`                 |
| 50.0% |    26 | `slow reason`    | `non-smi-like key`            |
|  1.9% |     1 | `slow reason`    | `LookupForWrite said 'false'` |
|  1.9% |     1 | `slow reason`    | `same map added twice`        |
| 13.5% |     7 | `key`            | `-1`                          |
|  9.6% |     5 | `key`            | `-2147483648`                 |
|  7.7% |     4 | `key`            | `simplifiedForWriting`        |
|  3.8% |     2 | `key`            | `-2147450880`                 |
|  3.8% |     2 | `key`            | `assertNotNode`               |

#### Functions

Functions with the largest contribution to each instant's count.

##### `LoadIC megamorphic`

|    % | Count | Function                     | Location                                               |
| ---: | ----: | ---------------------------- | ------------------------------------------------------ |
| 6.5% | 5,460 | `getObjectTypeInstantiation` | `./node_modules/typescript/lib/typescript.js:64785:38` |
| 3.9% | 3,335 | `instantiateTypeWorker`      | `./node_modules/typescript/lib/typescript.js:65023:33` |
| 2.0% | 1,710 | `getRelationKey`             | `./node_modules/typescript/lib/typescript.js:68729:26` |
| 1.9% | 1,594 | `instantiateSymbol`          | `./node_modules/typescript/lib/typescript.js:64758:29` |
| 1.9% | 1,594 | `isWeakType`                 | `./node_modules/typescript/lib/typescript.js:68592:22` |

##### `StoreIC monomorphic`

|     % | Count | Function            | Location                                               |
| ----: | ----: | ------------------- | ------------------------------------------------------ |
| 54.6% | 8,091 | `(anonymous)`       | `./node_modules/typescript/lib/typescript.js:16:15`    |
|  2.8% |   418 | `createNodeFactory` | `./node_modules/typescript/lib/typescript.js:23135:27` |
|  2.7% |   394 | `(anonymous)`       | `./node_modules/typescript/lib/typescript.js:5742:35`  |
|  1.5% |   221 | `createTypeChecker` | `./node_modules/typescript/lib/typescript.js:48842:27` |
|  0.8% |   124 | `(anonymous)`       | `./node_modules/typescript/lib/typescript.js:6986:39`  |

##### `LoadIC monomorphic`

|    % | Count | Function      | Location                                            |
| ---: | ----: | ------------- | --------------------------------------------------- |
| 6.7% |   871 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:16:15` |
| 0.8% |   103 | `(anonymous)` | `node:net:1:1`                                      |
| 0.7% |    87 | `(anonymous)` | `node:internal/fs/promises:1:1`                     |
| 0.5% |    62 | `(anonymous)` | `node:crypto:1:1`                                   |
| 0.4% |    56 | `(anonymous)` | `node:internal/readline/interface:1:1`              |

##### `Transition`

|     % | Count | Function                               | Location                                               |
| ----: | ----: | -------------------------------------- | ------------------------------------------------------ |
| 14.0% | 1,369 | `__export`                             | `./node_modules/typescript/lib/typescript.js:22:16`    |
| 12.8% | 1,257 | `(anonymous)`                          | `./node_modules/typescript/lib/typescript.js:16:15`    |
|  7.2% |   703 | `convertObjectLiteralExpressionToJson` | `./node_modules/typescript/lib/typescript.js:40755:48` |
|  4.0% |   394 | `(anonymous)`                          | `./node_modules/typescript/lib/typescript.js:5742:35`  |
|  1.5% |   150 | `(anonymous)`                          | `node:internal/crypto/util:1:1`                        |

##### `LoadIC polymorphic`

|    % | Count | Function                        | Location                                               |
| ---: | ----: | ------------------------------- | ------------------------------------------------------ |
| 1.4% |    89 | `structuredTypeRelatedToWorker` | `./node_modules/typescript/lib/typescript.js:67277:43` |
| 0.8% |    55 | `instantiateTypeWorker`         | `./node_modules/typescript/lib/typescript.js:65023:33` |
| 0.8% |    53 | `inferFromTypes`                | `./node_modules/typescript/lib/typescript.js:69901:28` |
| 0.8% |    52 | `getObjectTypeInstantiation`    | `./node_modules/typescript/lib/typescript.js:64785:38` |
| 0.5% |    31 | `isRelatedTo`                   | `./node_modules/typescript/lib/typescript.js:66493:25` |

##### `first-execution`

|     % | Count | Function                | Location                                  |
| ----: | ----: | ----------------------- | ----------------------------------------- |
| <0.1% |     2 | `debug`                 | `node:internal/util/debuglog:92:15`       |
| <0.1% |     2 | `init`                  | `node:internal/util/debuglog:88:16`       |
| <0.1% |     2 | `logger`                | `node:internal/util/debuglog:120:18`      |
| <0.1% |     1 | `#cachedDefaultResolve` | `node:internal/modules/esm/loader:739:24` |
| <0.1% |     1 | `#createModuleJob`      | `node:internal/modules/esm/loader:632:19` |

##### `StoreIC megamorphic`

|     % | Count | Function                      | Location                                               |
| ----: | ----: | ----------------------------- | ------------------------------------------------------ |
| 25.1% |   824 | `setStructuredTypeMembers`    | `./node_modules/typescript/lib/typescript.js:52502:36` |
| 11.8% |   386 | `finishNode`                  | `./node_modules/typescript/lib/typescript.js:32237:22` |
|  5.5% |   181 | `getRestrictiveInstantiation` | `./node_modules/typescript/lib/typescript.js:65124:39` |
|  4.1% |   135 | `getImmediateBaseConstraint`  | `./node_modules/typescript/lib/typescript.js:60333:40` |
|  2.4% |    78 | `getPermissiveInstantiation`  | `./node_modules/typescript/lib/typescript.js:65121:38` |

##### `KeyedStoreIC monomorphic`

|     % | Count | Function      | Location                                               |
| ----: | ----: | ------------- | ------------------------------------------------------ |
| 18.2% |   394 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:5742:35`  |
|  5.7% |   124 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:6986:39`  |
|  3.5% |    76 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:48701:34` |
|  3.2% |    69 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:6617:34`  |
|  3.2% |    69 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:7340:35`  |

##### `StoreIC polymorphic`

|     % | Count | Function                      | Location                                                |
| ----: | ----: | ----------------------------- | ------------------------------------------------------- |
| 47.8% |   418 | `createNodeFactory`           | `./node_modules/typescript/lib/typescript.js:23135:27`  |
|  1.8% |    16 | `TokenOrIdentifierObject`     | `./node_modules/typescript/lib/typescript.js:146346:14` |
|  1.7% |    15 | `setStructuredTypeMembers`    | `./node_modules/typescript/lib/typescript.js:52502:36`  |
|  1.5% |    13 | `addCipherPrototypeFunctions` | `node:internal/crypto/cipher:237:37`                    |
|  1.4% |    12 | `bindContainer`               | `./node_modules/typescript/lib/typescript.js:45136:25`  |

##### `KeyedLoadIC monomorphic`

|    % | Count | Function                         | Location                                                |
| ---: | ----: | -------------------------------- | ------------------------------------------------------- |
| 1.4% |    11 | `inferFromObjectTypes`           | `./node_modules/typescript/lib/typescript.js:70332:34`  |
| 1.3% |    10 | `getUnionType`                   | `./node_modules/typescript/lib/typescript.js:62840:24`  |
| 1.3% |    10 | `processImportedModules`         | `./node_modules/typescript/lib/typescript.js:124378:34` |
| 1.1% |     9 | `(anonymous)`                    | `node:internal/crypto/hashnames:1:1`                    |
| 1.1% |     9 | `removeConstrainedTypeVariables` | `./node_modules/typescript/lib/typescript.js:62785:42`  |

##### `ReplaceDescriptors`

|     % | Count | Function      | Location                                            |
| ----: | ----: | ------------- | --------------------------------------------------- |
| 10.6% |    60 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:16:15` |
|  6.2% |    35 | `(anonymous)` | `node:stream:1:1`                                   |
|  3.9% |    22 | `(anonymous)` | `node:internal/streams/readable:1:1`                |
|  3.2% |    18 | `(anonymous)` | `node:internal/streams/duplex:1:1`                  |
|  2.1% |    12 | `_link`       | `node:internal/modules/esm/module_job:161:14`       |

##### `deopt-eager`

|    % | Count | Function               | Location                                               |
| ---: | ----: | ---------------------- | ------------------------------------------------------ |
| 2.0% |     8 | `some`                 | `./node_modules/typescript/lib/typescript.js:2781:14`  |
| 1.7% |     7 | `bindWorker`           | `./node_modules/typescript/lib/typescript.js:46663:22` |
| 1.7% |     7 | `isTypeRelatedTo`      | `./node_modules/typescript/lib/typescript.js:66101:27` |
| 1.2% |     5 | `bindChildren`         | `./node_modules/typescript/lib/typescript.js:45235:24` |
| 1.2% |     5 | `getEffectiveRestType` | `./node_modules/typescript/lib/typescript.js:78957:32` |

##### `KeyedLoadIC megamorphic`

|     % | Count | Function                              | Location                                               |
| ----: | ----: | ------------------------------------- | ------------------------------------------------------ |
| 25.7% |    83 | `getResolvedMembersOrExportsOfSymbol` | `./node_modules/typescript/lib/typescript.js:59124:47` |
| 23.8% |    77 | `getSimplifiedIndexedAccessType`      | `./node_modules/typescript/lib/typescript.js:63803:42` |
| 12.7% |    41 | `getStrictOptionValue`                | `./node_modules/typescript/lib/typescript.js:20934:30` |
| 10.8% |    35 | `getSimplifiedType`                   | `./node_modules/typescript/lib/typescript.js:63788:29` |
|  7.1% |    23 | `getCachedIterationTypes`             | `./node_modules/typescript/lib/typescript.js:84512:35` |

##### `StoreInArrayLiteralIC monomorphic`

|     % | Count | Function                          | Location                                               |
| ----: | ----: | --------------------------------- | ------------------------------------------------------ |
| 52.5% |   168 | `(anonymous)`                     | `./node_modules/typescript/lib/typescript.js:16:15`    |
|  2.8% |     9 | `createTypeChecker`               | `./node_modules/typescript/lib/typescript.js:48842:27` |
|  1.6% |     5 | `(anonymous)`                     | `node:internal/crypto/keys:1:1`                        |
|  1.6% |     5 | `getSpreadType`                   | `./node_modules/typescript/lib/typescript.js:64292:25` |
|  0.9% |     3 | `checkBinaryLikeExpressionWorker` | `./node_modules/typescript/lib/typescript.js:80609:43` |

##### `InitialMap`

|     % | Count | Function      | Location                                            |
| ----: | ----: | ------------- | --------------------------------------------------- |
| 34.4% |    93 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:16:15` |
|  3.7% |    10 | `(anonymous)` | `node:internal/crypto/keys:103:32`                  |
|  2.2% |     6 | `(anonymous)` | `node:internal/modules/esm/module_job:1:1`          |
|  1.9% |     5 | `(anonymous)` | `node:internal/crypto/keys:1:1`                     |
|  1.5% |     4 | `(anonymous)` | `node:internal/abort_controller:1:1`                |

##### `deopt-lazy`

|     % | Count | Function                 | Location                                               |
| ----: | ----: | ------------------------ | ------------------------------------------------------ |
| 24.4% |    40 | `bindChildren`           | `./node_modules/typescript/lib/typescript.js:45235:24` |
| 16.5% |    27 | `isRelatedTo`            | `./node_modules/typescript/lib/typescript.js:66493:25` |
| 10.4% |    17 | `forEachChild`           | `./node_modules/typescript/lib/typescript.js:31237:22` |
|  7.9% |    13 | `inferFromTypes`         | `./node_modules/typescript/lib/typescript.js:69901:28` |
|  4.9% |     8 | `recursiveTypeRelatedTo` | `./node_modules/typescript/lib/typescript.js:67063:36` |

##### `Normalize`

|    % | Count | Function      | Location                                            |
| ---: | ----: | ------------- | --------------------------------------------------- |
| 2.7% |     4 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:16:15` |
| 2.7% |     4 | `(anonymous)` | `node:internal/crypto/cipher:1:1`                   |
| 2.0% |     3 | `(anonymous)` | `node:internal/crypto/diffiehellman:1:1`            |
| 1.4% |     2 | `(anonymous)` | `./tsc-workload.mjs:1:1`                            |
| 1.4% |     2 | `(anonymous)` | `node:internal/crypto/hash:1:1`                     |

##### `LoadGlobalIC monomorphic`

|    % | Count | Function                | Location                                               |
| ---: | ----: | ----------------------- | ------------------------------------------------------ |
| 6.3% |     8 | `(anonymous)`           | `./node_modules/typescript/lib/typescript.js:16:15`    |
| 1.6% |     2 | `createTupleTargetType` | `./node_modules/typescript/lib/typescript.js:62486:33` |
| 1.6% |     2 | `createTypeChecker`     | `./node_modules/typescript/lib/typescript.js:48842:27` |
| 1.6% |     2 | `getIntersectionType`   | `./node_modules/typescript/lib/typescript.js:63112:31` |
| 1.6% |     2 | `getNodeSystem`         | `./node_modules/typescript/lib/typescript.js:8460:25`  |

##### `dependency-change`

|    % | Count | Function                  | Location                                                |
| ---: | ----: | ------------------------- | ------------------------------------------------------- |
| 3.1% |     3 | `TokenOrIdentifierObject` | `./node_modules/typescript/lib/typescript.js:146346:14` |
| 2.0% |     2 | `SymbolObject`            | `./node_modules/typescript/lib/typescript.js:146406:14` |
| 2.0% |     2 | `TokenObject`             | `./node_modules/typescript/lib/typescript.js:146499:14` |
| 2.0% |     2 | `createBaseDeclaration`   | `./node_modules/typescript/lib/typescript.js:23826:33`  |
| 2.0% |     2 | `createBaseIdentifier`    | `./node_modules/typescript/lib/typescript.js:23922:32`  |

##### `SlowToFast`

|    % | Count | Function                  | Location                                                |
| ---: | ----: | ------------------------- | ------------------------------------------------------- |
| 5.7% |     5 | `Socket`                  | `node:net:363:16`                                       |
| 4.6% |     4 | `TokenOrIdentifierObject` | `./node_modules/typescript/lib/typescript.js:146346:14` |
| 3.4% |     3 | `(anonymous)`             | `node:internal/streams/duplex:1:1`                      |
| 3.4% |     3 | `(anonymous)`             | `node:internal/streams/readable:1:1`                    |
| 2.3% |     2 | `(anonymous)`             | `node:internal/abort_controller:1:1`                    |

##### `KeyedLoadIC polymorphic`

|    % | Count | Function                         | Location                                               |
| ---: | ----: | -------------------------------- | ------------------------------------------------------ |
| 7.4% |     6 | `(anonymous)`                    | `node:internal/crypto/hashnames:1:1`                   |
| 6.2% |     5 | `getSimplifiedIndexedAccessType` | `./node_modules/typescript/lib/typescript.js:63803:42` |
| 4.9% |     4 | `filter`                         | `./node_modules/typescript/lib/typescript.js:2533:16`  |
| 3.7% |     3 | `getUnionType`                   | `./node_modules/typescript/lib/typescript.js:62840:24` |
| 3.7% |     3 | `map`                            | `./node_modules/typescript/lib/typescript.js:2567:13`  |

##### `NormalizeCached`

|     % | Count | Function                               | Location                                               |
| ----: | ----: | -------------------------------------- | ------------------------------------------------------ |
| 21.1% |    12 | `(anonymous)`                          | `node:stream:1:1`                                      |
| 14.0% |     8 | `convertObjectLiteralExpressionToJson` | `./node_modules/typescript/lib/typescript.js:40755:48` |
|  7.0% |     4 | `createNodeFactory`                    | `./node_modules/typescript/lib/typescript.js:23135:27` |
|  5.3% |     3 | `__export`                             | `./node_modules/typescript/lib/typescript.js:22:16`    |
|  1.8% |     1 | `(anonymous)`                          | `./node_modules/typescript/lib/typescript.js:7129:39`  |

##### `KeyedStoreIC megamorphic`

|     % | Count | Function                              | Location                                               |
| ----: | ----: | ------------------------------------- | ------------------------------------------------------ |
| 34.6% |    18 | `(anonymous)`                         | `./node_modules/typescript/lib/typescript.js:7129:39`  |
|  7.7% |     4 | `getSimplifiedIndexedAccessType`      | `./node_modules/typescript/lib/typescript.js:63803:42` |
|  3.8% |     2 | `(anonymous)`                         | `./node_modules/typescript/lib/typescript.js:6467:36`  |
|  3.8% |     2 | `getResolvedMembersOrExportsOfSymbol` | `./node_modules/typescript/lib/typescript.js:59124:47` |
|  3.8% |     2 | `shouldAssertFunction`                | `./node_modules/typescript/lib/typescript.js:4008:32`  |
