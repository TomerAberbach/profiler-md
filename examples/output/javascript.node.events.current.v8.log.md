# Trace

Recorded 188,104 events over 9.76s.

Paths starting with `./` or `../` are relative to `/zod/`.

| Category    |     % |    Time |   Count |
| ----------- | ----: | ------: | ------: |
| Compilation | 57.2% |   5.58s |   9,278 |
| Parsing     |  3.2% | 308.6ms |  36,551 |
| Other       |     — |       — | 137,316 |
| Script      |     — |       — |   4,959 |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

Thread spans with the most time, excluding child spans.

|     % |    Time |  Count |   Mean |    Max | Span                  |
| ----: | ------: | -----: | -----: | -----: | --------------------- |
| 56.3% |   5.49s |  1,495 |  3.7ms | 40.9ms | `turbofan`            |
|  1.2% | 118.8ms | 17,380 |  6.8µs | 12.7ms | `preparse-resolution` |
|  0.8% |  77.0ms | 10,911 |  7.1µs | 56.1ms | `parse`               |
|  0.6% |  57.4ms |  3,866 | 14.9µs |  8.3ms | `full-parse`          |
|  0.5% |  46.6ms |  4,318 | 10.8µs |  0.6ms | `parse-function`      |
|  0.5% |  46.5ms |  4,604 | 10.1µs |  7.8ms | `interpreter`         |
|  0.5% |  45.0ms |  2,477 | 18.1µs |  2.2ms | `baseline`            |
|  0.1% |   8.6ms |     74 |  0.1ms |  6.7ms | `parse-eval`          |
| <0.1% |   0.4ms |     74 |  5.4µs |  0.1ms | `interpreter-eval`    |
| <0.1% |  43.0µs |      2 | 21.5µs | 25.0µs | `parse-script`        |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % |   Time | Count |   Mean |    Max | Span               |
| ----: | -----: | ----: | -----: | -----: | ------------------ |
| 56.3% |  5.49s | 1,495 |  3.7ms | 40.9ms | `turbofan`         |
|  0.5% | 46.5ms | 4,604 | 10.1µs |  7.8ms | `interpreter`      |
|  0.5% | 45.0ms | 2,477 | 18.1µs |  2.2ms | `baseline`         |
| <0.1% |  0.4ms |    74 |  5.4µs |  0.1ms | `interpreter-eval` |

##### Parsing

|     % |    Time |  Count |   Mean |    Max | Span                  |
| ----: | ------: | -----: | -----: | -----: | --------------------- |
|  1.2% | 118.8ms | 17,380 |  6.8µs | 12.7ms | `preparse-resolution` |
|  0.8% |  77.0ms | 10,911 |  7.1µs | 56.1ms | `parse`               |
|  0.6% |  57.4ms |  3,866 | 14.9µs |  8.3ms | `full-parse`          |
|  0.5% |  46.6ms |  4,318 | 10.8µs |  0.6ms | `parse-function`      |
|  0.1% |   8.6ms |     74 |  0.1ms |  6.7ms | `parse-eval`          |
| <0.1% |  43.0µs |      2 | 21.5µs | 25.0µs | `parse-script`        |

#### Parents

Parent spans with the largest contribution to each span's self time.

##### `preparse-resolution`

|     % |   Time | Count |   Mean |    Max | Parent                |
| ----: | -----: | ----: | -----: | -----: | --------------------- |
| 57.1% | 67.8ms | 6,220 | 10.9µs | 12.7ms | `parse`               |
| 37.2% | 44.1ms | 6,204 |  7.1µs |  1.5ms | `preparse-resolution` |
|  5.8% |  6.9ms | 4,956 |  1.4µs |  0.2ms | `full-parse`          |

##### `parse`

|     % |   Time | Count |   Mean |    Max | Parent                |
| ----: | -----: | ----: | -----: | -----: | --------------------- |
| 75.6% | 58.3ms |   960 |  0.1ms | 56.1ms | `full-parse`          |
| 10.6% |  8.2ms | 6,007 |  1.4µs |  1.8ms | `parse`               |
|  7.2% |  5.6ms | 3,403 |  1.6µs |  0.1ms | `preparse-resolution` |
|  6.5% |  5.0ms |   539 |  9.3µs |  3.0ms | `parse-function`      |
| <0.1% | 21.0µs |     1 | 21.0µs | 21.0µs | `parse-script`        |

##### `full-parse`

|     % |   Time | Count |   Mean |    Max | Parent           |
| ----: | -----: | ----: | -----: | -----: | ---------------- |
| 87.9% | 50.5ms | 3,759 | 13.4µs |  8.3ms | `parse-function` |
| 11.3% |  6.5ms |    74 |  0.1ms |  0.4ms | `parse-eval`     |
|  0.1% |  0.1ms |    17 |  3.6µs | 13.0µs | `parse`          |

### Total time

Thread spans with the most time, including child spans.

|     % |    Time |  Count |   Mean |     Max | Span                  |
| ----: | ------: | -----: | -----: | ------: | --------------------- |
| 56.3% |   5.49s |  1,495 |  3.7ms |  40.9ms | `turbofan`            |
|  2.5% | 248.2ms |  3,866 |  0.1ms | 181.0ms | `full-parse`          |
|  2.1% | 202.7ms |     74 |  2.7ms | 187.7ms | `parse-eval`          |
|  1.9% | 188.7ms | 10,911 | 17.3µs | 180.9ms | `parse`               |
|  1.3% | 124.9ms | 17,380 |  7.2µs |  39.2ms | `preparse-resolution` |
|  1.1% | 105.2ms |  4,318 | 24.4µs |   9.4ms | `parse-function`      |
|  0.5% |  46.5ms |  4,604 | 10.1µs |   7.8ms | `interpreter`         |
|  0.5% |  45.0ms |  2,477 | 18.1µs |   2.2ms | `baseline`            |
| <0.1% |   0.4ms |     74 |  5.4µs |   0.1ms | `interpreter-eval`    |
| <0.1% |   0.1ms |      2 | 33.5µs |  49.0µs | `parse-script`        |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % |   Time | Count |   Mean |    Max | Span               |
| ----: | -----: | ----: | -----: | -----: | ------------------ |
| 56.3% |  5.49s | 1,495 |  3.7ms | 40.9ms | `turbofan`         |
|  0.5% | 46.5ms | 4,604 | 10.1µs |  7.8ms | `interpreter`      |
|  0.5% | 45.0ms | 2,477 | 18.1µs |  2.2ms | `baseline`         |
| <0.1% |  0.4ms |    74 |  5.4µs |  0.1ms | `interpreter-eval` |

##### Parsing

|     % |    Time |  Count |   Mean |     Max | Span                  |
| ----: | ------: | -----: | -----: | ------: | --------------------- |
|  2.5% | 248.2ms |  3,866 |  0.1ms | 181.0ms | `full-parse`          |
|  2.1% | 202.7ms |     74 |  2.7ms | 187.7ms | `parse-eval`          |
|  1.9% | 188.7ms | 10,911 | 17.3µs | 180.9ms | `parse`               |
|  1.3% | 124.9ms | 17,380 |  7.2µs |  39.2ms | `preparse-resolution` |
|  1.1% | 105.2ms |  4,318 | 24.4µs |   9.4ms | `parse-function`      |
| <0.1% |   0.1ms |      2 | 33.5µs |  49.0µs | `parse-script`        |

#### Functions

Functions with the largest contribution to each span's total time.

##### `turbofan`

|    % |    Time | Count |   Mean |    Max | Function                        | Location                                               |
| ---: | ------: | ----: | -----: | -----: | ------------------------------- | ------------------------------------------------------ |
| 3.0% | 165.8ms |     8 | 20.7ms | 37.2ms | `scan`                          | `./node_modules/typescript/lib/typescript.js:12895:16` |
| 2.8% | 151.2ms |     6 | 25.2ms | 35.8ms | `inferFromTypes`                | `./node_modules/typescript/lib/typescript.js:71184:28` |
| 2.5% | 136.1ms |     4 | 34.0ms | 40.9ms | `structuredTypeRelatedToWorker` | `./node_modules/typescript/lib/typescript.js:68537:43` |
| 2.4% | 131.3ms |     6 | 21.9ms | 31.3ms | `resolveNameHelper`             | `./node_modules/typescript/lib/typescript.js:23186:29` |
| 1.7% |  92.9ms |     7 | 13.3ms | 29.6ms | `isRelatedTo`                   | `./node_modules/typescript/lib/typescript.js:67753:25` |

##### `full-parse`

|     % |    Time | Count |    Mean |     Max | Function            | Location                                                |
| ----: | ------: | ----: | ------: | ------: | ------------------- | ------------------------------------------------------- |
| 72.9% | 181.0ms |     1 | 181.0ms | 181.0ms | `(anonymous)`       | `./node_modules/typescript/lib/typescript.js:1:1`       |
|  3.5% |   8.8ms |     1 |   8.8ms |   8.8ms | `createTypeChecker` | `./node_modules/typescript/lib/typescript.js:50070:27`  |
|  1.2% |   3.0ms |     1 |   3.0ms |   3.0ms | `createNodeFactory` | `./node_modules/typescript/lib/typescript.js:24185:27`  |
|  0.6% |   1.5ms |     1 |   1.5ms |   1.5ms | `createPrinter`     | `./node_modules/typescript/lib/typescript.js:118092:23` |
|  0.4% |   1.1ms |     1 |   1.1ms |   1.1ms | `(anonymous)`       | `node:net:1:1`                                          |

##### `parse-eval`

|     % |    Time | Count |    Mean |     Max | Function      | Location                                          |
| ----: | ------: | ----: | ------: | ------: | ------------- | ------------------------------------------------- |
| 92.6% | 187.7ms |     1 | 187.7ms | 187.7ms | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:1:1` |
|  0.6% |   1.1ms |     1 |   1.1ms |   1.1ms | `(anonymous)` | `node:net:1:1`                                    |
|  0.4% |   0.8ms |     1 |   0.8ms |   0.8ms | `(anonymous)` | `node:internal/streams/readable:1:1`              |
|  0.4% |   0.8ms |     1 |   0.8ms |   0.8ms | `(anonymous)` | `node:internal/fs/promises:1:1`                   |
|  0.3% |   0.6ms |     1 |   0.6ms |   0.6ms | `(anonymous)` | `node:internal/streams/writable:1:1`              |

##### `parse`

|     % |    Time | Count |    Mean |     Max | Function      | Location                                               |
| ----: | ------: | ----: | ------: | ------: | ------------- | ------------------------------------------------------ |
| 95.9% | 180.9ms |     1 | 180.9ms | 180.9ms | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:16:15`    |
|  2.3% |   4.3ms |     1 |   4.3ms |   4.3ms | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:32423:2`  |
|  1.6% |   3.0ms |     3 |   1.0ms |   3.0ms | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:50747:55` |
|  0.9% |   1.7ms |     1 |   1.7ms |   1.7ms | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:167908:2` |
|  0.5% |   1.0ms |     1 |   1.0ms |   1.0ms | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:3963:2`   |

##### `preparse-resolution`

|     % |   Time | Count |   Mean |    Max | Function            | Location                                                |
| ----: | -----: | ----: | -----: | -----: | ------------------- | ------------------------------------------------------- |
| 31.4% | 39.2ms |     1 | 39.2ms | 39.2ms | `createTypeChecker` | `./node_modules/typescript/lib/typescript.js:50070:27`  |
|  3.8% |  4.8ms |     1 |  4.8ms |  4.8ms | `createNodeFactory` | `./node_modules/typescript/lib/typescript.js:24185:27`  |
|  2.6% |  3.3ms |     1 |  3.3ms |  3.3ms | `createProgram`     | `./node_modules/typescript/lib/typescript.js:123840:23` |
|  2.2% |  2.7ms |     1 |  2.7ms |  2.7ms | `createPrinter`     | `./node_modules/typescript/lib/typescript.js:118092:23` |
|  2.1% |  2.6ms |     2 |  1.3ms |  2.6ms | `createNodeBuilder` | `./node_modules/typescript/lib/typescript.js:54286:29`  |

##### `parse-function`

|    % |  Time | Count |  Mean |   Max | Function            | Location                                                |
| ---: | ----: | ----: | ----: | ----: | ------------------- | ------------------------------------------------------- |
| 8.9% | 9.4ms |     1 | 9.4ms | 9.4ms | `createTypeChecker` | `./node_modules/typescript/lib/typescript.js:50070:27`  |
| 2.9% | 3.1ms |     1 | 3.1ms | 3.1ms | `createNodeFactory` | `./node_modules/typescript/lib/typescript.js:24185:27`  |
| 2.9% | 3.0ms |     1 | 3.0ms | 3.0ms | `(anonymous)`       | `./node_modules/typescript/lib/typescript.js:50747:55`  |
| 1.6% | 1.7ms |     1 | 1.7ms | 1.7ms | `createPrinter`     | `./node_modules/typescript/lib/typescript.js:118092:23` |
| 0.9% | 1.0ms |     1 | 1.0ms | 1.0ms | `createProgram`     | `./node_modules/typescript/lib/typescript.js:123840:23` |

##### `interpreter`

|     % |  Time | Count |  Mean |   Max | Function                       | Location                                               |
| ----: | ----: | ----: | ----: | ----: | ------------------------------ | ------------------------------------------------------ |
| 16.7% | 7.8ms |     1 | 7.8ms | 7.8ms | `(anonymous)`                  | `./node_modules/typescript/lib/typescript.js:16:15`    |
|  2.2% | 1.0ms |     1 | 1.0ms | 1.0ms | `mappedTypeRelatedTo`          | `./node_modules/typescript/lib/typescript.js:69074:33` |
|  1.4% | 0.6ms |     1 | 0.6ms | 0.6ms | `createTypeChecker`            | `./node_modules/typescript/lib/typescript.js:50070:27` |
|  1.0% | 0.5ms |     1 | 0.5ms | 0.5ms | `createSingleLineStringWriter` | `./node_modules/typescript/lib/typescript.js:16252:38` |
|  0.6% | 0.3ms |     1 | 0.3ms | 0.3ms | `(anonymous)`                  | `./node_modules/typescript/lib/typescript.js:53481:29` |

##### `baseline`

|    % |  Time | Count |  Mean |   Max | Function                          | Location                                               |
| ---: | ----: | ----: | ----: | ----: | --------------------------------- | ------------------------------------------------------ |
| 5.0% | 2.2ms |     1 | 2.2ms | 2.2ms | `isExpressionOfOptionalChainRoot` | `./node_modules/typescript/lib/typescript.js:15379:41` |
| 2.4% | 1.1ms |     1 | 1.1ms | 1.1ms | `getIntersectionType`             | `./node_modules/typescript/lib/typescript.js:64367:31` |
| 1.6% | 0.7ms |     1 | 0.7ms | 0.7ms | `resolveAnonymousTypeMembers`     | `./node_modules/typescript/lib/typescript.js:60978:39` |
| 1.2% | 0.5ms |     1 | 0.5ms | 0.5ms | `isAliasSymbolDeclaration2`       | `./node_modules/typescript/lib/typescript.js:52086:37` |
| 1.2% | 0.5ms |     1 | 0.5ms | 0.5ms | `isMatchingReference`             | `./node_modules/typescript/lib/typescript.js:71968:31` |

##### `interpreter-eval`

|     % |   Time | Count |   Mean |    Max | Function      | Location                                          |
| ----: | -----: | ----: | -----: | -----: | ------------- | ------------------------------------------------- |
| 28.8% |  0.1ms |     1 |  0.1ms |  0.1ms | `(anonymous)` | `node:internal/main/run_main_module:1:1`          |
|  6.0% | 24.0µs |     1 | 24.0µs | 24.0µs | `(anonymous)` | `node:internal/modules/esm/resolve:1:1`           |
|  3.8% | 15.0µs |     1 | 15.0µs | 15.0µs | `(anonymous)` | `node:internal/perf/performance:1:1`              |
|  2.8% | 11.0µs |     1 | 11.0µs | 11.0µs | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:1:1` |
|  2.0% |  8.0µs |     1 |  8.0µs |  8.0µs | `(anonymous)` | `node:net:1:1`                                    |

##### `parse-script`

|     % |   Time | Count |   Mean |    Max | Function      | Location                 |
| ----: | -----: | ----: | -----: | -----: | ------------- | ------------------------ |
| 73.1% | 49.0µs |     1 | 49.0µs | 49.0µs | `(anonymous)` | `./tsc-workload.mjs:1:1` |
| 26.9% | 18.0µs |     1 | 18.0µs | 18.0µs | `(anonymous)` | `./tsc-run.mjs:1:1`      |

#### Parents

Parent spans with the largest contribution to each span's total time.

##### `full-parse`

|     % |    Time | Count |   Mean |     Max | Parent           |
| ----: | ------: | ----: | -----: | ------: | ---------------- |
| 78.2% | 194.1ms |    74 |  2.6ms | 181.0ms | `parse-eval`     |
| 21.5% |  53.5ms | 3,759 | 14.2µs |   8.8ms | `parse-function` |
| <0.1% |   0.1ms |    17 |  3.8µs |  13.0µs | `parse`          |

##### `parse`

|     % |    Time | Count |   Mean |     Max | Parent                |
| ----: | ------: | ----: | -----: | ------: | --------------------- |
| 97.1% | 183.2ms |   960 |  0.2ms | 180.9ms | `full-parse`          |
|  7.3% |  13.8ms | 6,007 |  2.3µs |   4.3ms | `parse`               |
|  3.3% |   6.3ms | 3,403 |  1.8µs |   0.2ms | `preparse-resolution` |
|  2.7% |   5.1ms |   539 |  9.5µs |   3.0ms | `parse-function`      |
| <0.1% |  24.0µs |     1 | 24.0µs |  24.0µs | `parse-script`        |

##### `preparse-resolution`

|     % |    Time | Count |   Mean |    Max | Parent                |
| ----: | ------: | ----: | -----: | -----: | --------------------- |
| 94.0% | 117.4ms | 6,220 | 18.9µs | 39.2ms | `parse`               |
| 37.5% |  46.8ms | 6,204 |  7.5µs |  2.6ms | `preparse-resolution` |
|  6.0% |   7.5ms | 4,956 |  1.5µs |  0.2ms | `full-parse`          |

#### Children

Child spans with the largest contribution to each span's total time.

##### `full-parse`

|     % |    Time | Count |  Mean |     Max | Child                 |
| ----: | ------: | ----: | ----: | ------: | --------------------- |
| 73.8% | 183.2ms |   960 | 0.2ms | 180.9ms | `parse`               |
|  3.0% |   7.5ms | 4,956 | 1.5µs |   0.2ms | `preparse-resolution` |

##### `parse-eval`

|     % |    Time | Count |  Mean |     Max | Child        |
| ----: | ------: | ----: | ----: | ------: | ------------ |
| 95.8% | 194.1ms |    74 | 2.6ms | 181.0ms | `full-parse` |

##### `parse`

|     % |    Time | Count |   Mean |    Max | Child                 |
| ----: | ------: | ----: | -----: | -----: | --------------------- |
| 62.2% | 117.4ms | 6,220 | 18.9µs | 39.2ms | `preparse-resolution` |
|  7.3% |  13.8ms | 6,007 |  2.3µs |  4.3ms | `parse`               |
| <0.1% |   0.1ms |    17 |  3.8µs | 13.0µs | `full-parse`          |

##### `preparse-resolution`

|     % |   Time | Count |  Mean |   Max | Child                 |
| ----: | -----: | ----: | ----: | ----: | --------------------- |
| 37.5% | 46.8ms | 6,204 | 7.5µs | 2.6ms | `preparse-resolution` |
|  5.0% |  6.3ms | 3,403 | 1.8µs | 0.2ms | `parse`               |

##### `parse-function`

|     % |   Time | Count |   Mean |   Max | Child        |
| ----: | -----: | ----: | -----: | ----: | ------------ |
| 50.8% | 53.5ms | 3,759 | 14.2µs | 8.8ms | `full-parse` |
|  4.9% |  5.1ms |   539 |  9.5µs | 3.0ms | `parse`      |

##### `parse-script`

|     % |   Time | Count |   Mean |    Max | Child   |
| ----: | -----: | ----: | -----: | -----: | ------- |
| 35.8% | 24.0µs |     1 | 24.0µs | 24.0µs | `parse` |

#### Longest instances

Instances of each span with the most time.

##### `turbofan`

|    % |   Time |
| ---: | -----: |
| 0.7% | 40.9ms |
| 0.7% | 37.2ms |
| 0.7% | 37.0ms |
| 0.7% | 36.1ms |
| 0.7% | 35.8ms |

##### `full-parse`

|     % |    Time |   Start |
| ----: | ------: | ------: |
| 72.9% | 181.0ms | 650.6ms |
|  3.5% |   8.8ms |   3.87s |
|  1.2% |   3.0ms |   1.05s |
|  0.6% |   1.5ms |   5.65s |
|  0.4% |   1.1ms | 179.7ms |

##### `parse-eval`

|     % |    Time |   Start |
| ----: | ------: | ------: |
| 92.6% | 187.7ms | 650.6ms |
|  0.6% |   1.1ms | 179.6ms |
|  0.4% |   0.8ms | 148.0ms |
|  0.4% |   0.8ms | 163.0ms |
|  0.3% |   0.6ms | 154.0ms |

##### `parse`

|     % |    Time |   Start |
| ----: | ------: | ------: |
| 95.9% | 180.9ms | 650.6ms |
|  2.3% |   4.3ms | 690.7ms |
|  1.6% |   3.0ms |   4.72s |
|  0.9% |   1.7ms | 799.5ms |
|  0.5% |   1.0ms | 662.1ms |

##### `preparse-resolution`

|     % |   Time |   Start |
| ----: | -----: | ------: |
| 31.4% | 39.2ms | 702.9ms |
|  3.8% |  4.8ms | 682.1ms |
|  2.6% |  3.3ms | 762.4ms |
|  2.2% |  2.7ms | 758.0ms |
|  2.1% |  2.6ms | 706.3ms |

##### `parse-function`

|    % |  Time | Start |
| ---: | ----: | ----: |
| 8.9% | 9.4ms | 3.87s |
| 2.9% | 3.1ms | 1.05s |
| 2.9% | 3.0ms | 4.72s |
| 1.6% | 1.7ms | 5.65s |
| 0.9% | 1.0ms | 1.44s |

##### `interpreter`

|     % |  Time |
| ----: | ----: |
| 16.7% | 7.8ms |
|  2.2% | 1.0ms |
|  1.4% | 0.6ms |
|  1.0% | 0.5ms |
|  0.6% | 0.3ms |

##### `baseline`

|    % |  Time |
| ---: | ----: |
| 5.0% | 2.2ms |
| 2.4% | 1.1ms |
| 1.6% | 0.7ms |
| 1.2% | 0.5ms |
| 1.2% | 0.5ms |

##### `interpreter-eval`

|     % |   Time |
| ----: | -----: |
| 28.8% |  0.1ms |
|  6.0% | 24.0µs |
|  3.8% | 15.0µs |
|  2.8% | 11.0µs |
|  2.0% |  8.0µs |

##### `parse-script`

|     % |   Time |   Start |
| ----: | -----: | ------: |
| 73.1% | 49.0µs | 190.3ms |
| 26.9% | 18.0µs | 127.6ms |

### Count

Thread spans with the most occurrences recorded.

|     % |  Count | Span                  |
| ----: | -----: | --------------------- |
| 38.5% | 17,380 | `preparse-resolution` |
| 24.1% | 10,911 | `parse`               |
| 10.2% |  4,604 | `interpreter`         |
|  9.6% |  4,318 | `parse-function`      |
|  8.6% |  3,866 | `full-parse`          |
|  5.5% |  2,477 | `baseline`            |
|  3.3% |  1,495 | `turbofan`            |
|  0.2% |     74 | `interpreter-eval`    |
|  0.2% |     74 | `parse-eval`          |
| <0.1% |      2 | `parse-script`        |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % | Count | Span               |
| ----: | ----: | ------------------ |
| 10.2% | 4,604 | `interpreter`      |
|  5.5% | 2,477 | `baseline`         |
|  3.3% | 1,495 | `turbofan`         |
|  0.2% |    74 | `interpreter-eval` |

##### Parsing

|     % |  Count | Span                  |
| ----: | -----: | --------------------- |
| 38.5% | 17,380 | `preparse-resolution` |
| 24.1% | 10,911 | `parse`               |
|  9.6% |  4,318 | `parse-function`      |
|  8.6% |  3,866 | `full-parse`          |
|  0.2% |     74 | `parse-eval`          |
| <0.1% |      2 | `parse-script`        |

## Most frequent instants

### Count

Instants with the most occurrences recorded.

|     % |  Count | Instant                             |
| ----: | -----: | ----------------------------------- |
| 58.3% | 83,270 | `LoadIC megamorphic`                |
| 10.5% | 14,946 | `StoreIC monomorphic`               |
|  9.2% | 13,090 | `LoadIC monomorphic`                |
|  6.9% |  9,819 | `Transition`                        |
|  4.6% |  6,506 | `LoadIC polymorphic`                |
|  3.5% |  4,959 | `first-execution`                   |
|  2.6% |  3,729 | `StoreIC megamorphic`               |
|  1.5% |  2,172 | `KeyedStoreIC monomorphic`          |
|  0.6% |    872 | `StoreIC polymorphic`               |
|  0.6% |    797 | `KeyedLoadIC monomorphic`           |
|  0.4% |    566 | `ReplaceDescriptors`                |
|  0.3% |    405 | `deopt-eager`                       |
|  0.2% |    354 | `KeyedLoadIC megamorphic`           |
|  0.2% |    319 | `StoreInArrayLiteralIC monomorphic` |
|  0.2% |    270 | `InitialMap`                        |
|  0.1% |    148 | `Normalize`                         |
|  0.1% |    133 | `LoadGlobalIC monomorphic`          |
|  0.1% |    131 | `deopt-lazy`                        |
|  0.1% |     92 | `dependency-change`                 |
|  0.1% |     87 | `SlowToFast`                        |

#### Categories

Categories accounting for at least 1.0% of instants.

##### Other

|     % |  Count | Instant                             |
| ----: | -----: | ----------------------------------- |
| 58.3% | 83,270 | `LoadIC megamorphic`                |
| 10.5% | 14,946 | `StoreIC monomorphic`               |
|  9.2% | 13,090 | `LoadIC monomorphic`                |
|  6.9% |  9,819 | `Transition`                        |
|  4.6% |  6,506 | `LoadIC polymorphic`                |
|  2.6% |  3,729 | `StoreIC megamorphic`               |
|  1.5% |  2,172 | `KeyedStoreIC monomorphic`          |
|  0.6% |    872 | `StoreIC polymorphic`               |
|  0.6% |    797 | `KeyedLoadIC monomorphic`           |
|  0.4% |    566 | `ReplaceDescriptors`                |
|  0.2% |    354 | `KeyedLoadIC megamorphic`           |
|  0.2% |    319 | `StoreInArrayLiteralIC monomorphic` |
|  0.2% |    270 | `InitialMap`                        |
|  0.1% |    148 | `Normalize`                         |
|  0.1% |    133 | `LoadGlobalIC monomorphic`          |
|  0.1% |     87 | `SlowToFast`                        |
|  0.1% |     81 | `KeyedLoadIC polymorphic`           |
| <0.1% |     58 | `NormalizeCached`                   |
| <0.1% |     53 | `KeyedStoreIC megamorphic`          |
| <0.1% |     28 | `Deprecate`                         |

##### Script

|    % | Count | Instant           |
| ---: | ----: | ----------------- |
| 3.5% | 4,959 | `first-execution` |

#### Attribute values

Attribute values with the largest contribution to each instant's count.

##### `LoadIC megamorphic`

|     % |  Count | Attribute        | Value         |
| ----: | -----: | ---------------- | ------------- |
| 98.3% | 81,878 | `previous state` | `megamorphic` |
|  1.7% |  1,392 | `previous state` | `polymorphic` |
| 11.7% |  9,770 | `key`            | `flags`       |
|  6.8% |  5,650 | `key`            | `id`          |
|  6.0% |  5,007 | `key`            | `objectFlags` |
|  4.4% |  3,694 | `key`            | `symbol`      |
|  3.6% |  3,004 | `key`            | `kind`        |

##### `StoreIC monomorphic`

|     % |  Count | Attribute        | Value                         |
| ----: | -----: | ---------------- | ----------------------------- |
| 99.0% | 14,795 | `previous state` | `uninitialized`               |
|  0.8% |    115 | `previous state` | `recompute handler`           |
|  0.2% |     33 | `previous state` | `monomorphic`                 |
| <0.1% |      3 | `previous state` | `polymorphic`                 |
|  1.0% |    154 | `key`            | `description`                 |
|  1.0% |    142 | `key`            | `category`                    |
|  0.8% |    123 | `key`            | `transformFlags`              |
|  0.6% |     95 | `key`            | `type`                        |
|  0.6% |     94 | `key`            | `get`                         |
|  0.4% |     53 | `slow reason`    | `LookupForWrite said 'false'` |
| <0.1% |      3 | `slow reason`    | `accessor on slow map`        |

##### `LoadIC monomorphic`

|     % |  Count | Attribute        | Value               |
| ----: | -----: | ---------------- | ------------------- |
| 98.1% | 12,840 | `previous state` | `uninitialized`     |
|  1.4% |    182 | `previous state` | `recompute handler` |
|  0.5% |     67 | `previous state` | `monomorphic`       |
| <0.1% |      1 | `previous state` | `polymorphic`       |
|  6.2% |    815 | `key`            | `kind`              |
|  5.6% |    728 | `key`            | `flags`             |
|  4.7% |    619 | `key`            | `length`            |
|  2.5% |    326 | `key`            | `parent`            |
|  2.4% |    312 | `key`            | `code`              |

##### `Transition`

|    % | Count | Attribute | Value                      |
| ---: | ----: | --------- | -------------------------- |
| 1.2% |   115 | `key`     | `immediateBaseConstraint`  |
| 1.0% |    99 | `key`     | `restrictiveInstantiation` |
| 0.9% |    88 | `key`     | `type`                     |
| 0.7% |    71 | `key`     | `description`              |
| 0.7% |    69 | `key`     | `resolvedBaseConstraint`   |

##### `LoadIC polymorphic`

|     % | Count | Attribute        | Value               |
| ----: | ----: | ---------------- | ------------------- |
| 55.7% | 3,627 | `previous state` | `polymorphic`       |
| 44.1% | 2,868 | `previous state` | `monomorphic`       |
|  0.2% |    11 | `previous state` | `recompute handler` |
| 22.0% | 1,430 | `key`            | `kind`              |
| 19.0% | 1,237 | `key`            | `flags`             |
|  4.5% |   295 | `key`            | `parent`            |
|  4.0% |   260 | `key`            | `types`             |
|  3.8% |   246 | `key`            | `length`            |

##### `StoreIC megamorphic`

|     % | Count | Attribute        | Value                         |
| ----: | ----: | ---------------- | ----------------------------- |
| 97.7% | 3,644 | `previous state` | `megamorphic`                 |
|  2.3% |    85 | `previous state` | `polymorphic`                 |
|  5.8% |   216 | `key`            | `properties`                  |
|  5.8% |   215 | `key`            | `indexInfos`                  |
|  5.7% |   214 | `key`            | `members`                     |
|  5.7% |   213 | `key`            | `restrictiveInstantiation`    |
|  5.7% |   212 | `key`            | `constructSignatures`         |
| <0.1% |     1 | `slow reason`    | `LookupForWrite said 'false'` |

##### `KeyedStoreIC monomorphic`

|     % | Count | Attribute        | Value                         |
| ----: | ----: | ---------------- | ----------------------------- |
| 99.8% | 2,168 | `previous state` | `uninitialized`               |
|  0.2% |     4 | `previous state` | `monomorphic`                 |
|  8.7% |   189 | `key`            | `0`                           |
|  7.5% |   163 | `key`            | `1`                           |
|  6.5% |   141 | `key`            | `2`                           |
|  3.6% |    78 | `key`            | `4`                           |
|  2.9% |    62 | `key`            | `3`                           |
|  1.5% |    32 | `modifier`       | `.STORE+COW`                  |
|  0.1% |     2 | `slow reason`    | `LookupForWrite said 'false'` |

##### `StoreIC polymorphic`

|     % | Count | Attribute        | Value               |
| ----: | ----: | ---------------- | ------------------- |
| 72.1% |   629 | `previous state` | `monomorphic`       |
| 26.8% |   234 | `previous state` | `polymorphic`       |
|  1.0% |     9 | `previous state` | `recompute handler` |
|  4.5% |    39 | `key`            | `flags`             |
|  2.2% |    19 | `key`            | `objectFlags`       |
|  1.7% |    15 | `key`            | `type`              |
|  1.1% |    10 | `key`            | `declaredType`      |
|  1.0% |     9 | `key`            | `flowNode`          |

##### `KeyedLoadIC monomorphic`

|     % | Count | Attribute        | Value              |
| ----: | ----: | ---------------- | ------------------ |
| 95.2% |   759 | `previous state` | `uninitialized`    |
|  4.8% |    38 | `previous state` | `monomorphic`      |
| 53.7% |   428 | `key`            | `0`                |
| 13.4% |   107 | `key`            | `1`                |
|  3.3% |    26 | `key`            | `Symbol(#context)` |
|  3.0% |    24 | `key`            | `2`                |
|  2.5% |    20 | `key`            | `Symbol(kState)`   |
|  6.6% |    53 | `modifier`       | `.HOLES`           |
|  1.4% |    11 | `modifier`       | `.OOB`             |
|  0.4% |     3 | `modifier`       | `.OOB+HOLES`       |

##### `ReplaceDescriptors`

|     % | Count | Attribute | Value                          |
| ----: | ----: | --------- | ------------------------------ |
| 47.3% |   268 | `reason`  | `TransitionToPrototype`        |
| 24.6% |   139 | `reason`  | `CopyAddDescriptor`            |
| 18.4% |   104 | `reason`  | `MapCreate`                    |
|  6.7% |    38 | `reason`  | `ForceSetPrototype`            |
|  1.4% |     8 | `reason`  | `SlowCopyForPreventExtensions` |
|  2.7% |    15 | `key`     | `Symbol()`                     |
|  0.5% |     3 | `key`     | `Symbol(Symbol.toStringTag)`   |
|  0.4% |     2 | `key`     | `Symbol(Symbol.asyncIterator)` |
|  0.4% |     2 | `key`     | `compose`                      |
|  0.4% |     2 | `key`     | `destroy`                      |

##### `deopt-eager`

|     % | Count | Attribute | Value                                                 |
| ----: | ----: | --------- | ----------------------------------------------------- |
| 56.3% |   228 | `reason`  | `wrong map`                                           |
| 22.0% |    89 | `reason`  | `Insufficient type feedback for call`                 |
|  9.1% |    37 | `reason`  | `Insufficient type feedback for generic named access` |
|  6.7% |    27 | `reason`  | `Insufficient type feedback for binary operation`     |
|  2.2% |     9 | `reason`  | `wrong call target`                                   |

##### `KeyedLoadIC megamorphic`

|     % | Count | Attribute        | Value                  |
| ----: | ----: | ---------------- | ---------------------- |
| 86.7% |   307 | `previous state` | `megamorphic`          |
| 11.3% |    40 | `previous state` | `monomorphic`          |
|  1.7% |     6 | `previous state` | `polymorphic`          |
|  0.3% |     1 | `previous state` | `uninitialized`        |
| 24.0% |    85 | `key`            | `resolvedExports`      |
| 18.1% |    64 | `key`            | `resolvedMembers`      |
|  9.6% |    34 | `key`            | `noImplicitAny`        |
|  9.3% |    33 | `key`            | `simplifiedForWriting` |
|  7.1% |    25 | `key`            | `simplifiedForReading` |
|  0.6% |     2 | `slow reason`    | `same map added twice` |

##### `StoreInArrayLiteralIC monomorphic`

|     % | Count | Attribute        | Value           |
| ----: | ----: | ---------------- | --------------- |
| 98.7% |   315 | `previous state` | `uninitialized` |
|  1.3% |     4 | `previous state` | `monomorphic`   |
| 94.7% |   302 | `key`            | `0`             |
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
| 100.0% |   133 | `previous state` | `uninitialized` |
|  44.4% |    59 | `key`            | `Map`           |
|  12.8% |    17 | `key`            | `Set`           |
|  12.0% |    16 | `key`            | `Math`          |
|   7.5% |    10 | `key`            | `Array`         |
|   6.0% |     8 | `key`            | `String`        |

##### `dependency-change`

|     % | Count | Attribute | Value               |
| ----: | ----: | --------- | ------------------- |
| 96.7% |    89 | `reason`  | `code dependencies` |
|  3.3% |     3 | `reason`  | `weak objects`      |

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
| 31.0% |    18 | `reason`  | `Normalize_AttributesMismatchProtoMap` |
| 29.3% |    17 | `reason`  | `TooManyFastProperties`                |
| 15.5% |     9 | `reason`  | `TransitionToDifferentAccessor`        |
| 12.1% |     7 | `reason`  | `AccessorsOverwritingNonLast`          |
|  8.6% |     5 | `reason`  | `Normalize_RootModification1`          |

##### `KeyedStoreIC megamorphic`

|     % | Count | Attribute        | Value                         |
| ----: | ----: | ---------------- | ----------------------------- |
| 50.9% |    27 | `previous state` | `uninitialized`               |
| 45.3% |    24 | `previous state` | `monomorphic`                 |
|  3.8% |     2 | `previous state` | `polymorphic`                 |
| 50.9% |    27 | `slow reason`    | `non-smi-like key`            |
|  1.9% |     1 | `slow reason`    | `LookupForWrite said 'false'` |
|  1.9% |     1 | `slow reason`    | `same map added twice`        |
| 13.2% |     7 | `key`            | `-1`                          |
| 11.3% |     6 | `key`            | `-2147483648`                 |
|  7.5% |     4 | `key`            | `simplifiedForWriting`        |
|  3.8% |     2 | `key`            | `-2147450880`                 |
|  3.8% |     2 | `key`            | `assertNotNode`               |

#### Functions

Functions with the largest contribution to each instant's count.

##### `LoadIC megamorphic`

|    % | Count | Function                     | Location                                               |
| ---: | ----: | ---------------------------- | ------------------------------------------------------ |
| 6.2% | 5,159 | `getObjectTypeInstantiation` | `./node_modules/typescript/lib/typescript.js:66040:38` |
| 4.5% | 3,734 | `instantiateTypeWorker`      | `./node_modules/typescript/lib/typescript.js:66283:33` |
| 2.0% | 1,676 | `getRelationKey`             | `./node_modules/typescript/lib/typescript.js:69989:26` |
| 1.9% | 1,612 | `instantiateSymbol`          | `./node_modules/typescript/lib/typescript.js:66013:29` |
| 1.9% | 1,588 | `isWeakType`                 | `./node_modules/typescript/lib/typescript.js:69852:22` |

##### `StoreIC monomorphic`

|     % | Count | Function            | Location                                               |
| ----: | ----: | ------------------- | ------------------------------------------------------ |
| 54.8% | 8,191 | `(anonymous)`       | `./node_modules/typescript/lib/typescript.js:16:15`    |
|  2.8% |   418 | `createNodeFactory` | `./node_modules/typescript/lib/typescript.js:24185:27` |
|  2.6% |   394 | `(anonymous)`       | `./node_modules/typescript/lib/typescript.js:5755:35`  |
|  1.5% |   227 | `createTypeChecker` | `./node_modules/typescript/lib/typescript.js:50070:27` |
|  0.8% |   125 | `(anonymous)`       | `./node_modules/typescript/lib/typescript.js:7014:39`  |

##### `LoadIC monomorphic`

|    % | Count | Function      | Location                                            |
| ---: | ----: | ------------- | --------------------------------------------------- |
| 6.7% |   873 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:16:15` |
| 0.8% |   103 | `(anonymous)` | `node:net:1:1`                                      |
| 0.7% |    87 | `(anonymous)` | `node:internal/fs/promises:1:1`                     |
| 0.5% |    62 | `(anonymous)` | `node:crypto:1:1`                                   |
| 0.4% |    56 | `(anonymous)` | `node:internal/readline/interface:1:1`              |

##### `Transition`

|     % | Count | Function                               | Location                                               |
| ----: | ----: | -------------------------------------- | ------------------------------------------------------ |
| 13.9% | 1,369 | `__export`                             | `./node_modules/typescript/lib/typescript.js:22:16`    |
| 13.1% | 1,288 | `(anonymous)`                          | `./node_modules/typescript/lib/typescript.js:16:15`    |
|  7.2% |   703 | `convertObjectLiteralExpressionToJson` | `./node_modules/typescript/lib/typescript.js:41844:48` |
|  4.0% |   394 | `(anonymous)`                          | `./node_modules/typescript/lib/typescript.js:5755:35`  |
|  1.5% |   150 | `(anonymous)`                          | `node:internal/crypto/util:1:1`                        |

##### `LoadIC polymorphic`

|    % | Count | Function                        | Location                                               |
| ---: | ----: | ------------------------------- | ------------------------------------------------------ |
| 1.4% |    89 | `structuredTypeRelatedToWorker` | `./node_modules/typescript/lib/typescript.js:68537:43` |
| 0.8% |    55 | `instantiateTypeWorker`         | `./node_modules/typescript/lib/typescript.js:66283:33` |
| 0.8% |    53 | `inferFromTypes`                | `./node_modules/typescript/lib/typescript.js:71184:28` |
| 0.8% |    52 | `getObjectTypeInstantiation`    | `./node_modules/typescript/lib/typescript.js:66040:38` |
| 0.5% |    31 | `isRelatedTo`                   | `./node_modules/typescript/lib/typescript.js:67753:25` |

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
| 25.4% |   947 | `setStructuredTypeMembers`    | `./node_modules/typescript/lib/typescript.js:53743:36` |
| 10.4% |   387 | `finishNode`                  | `./node_modules/typescript/lib/typescript.js:33292:22` |
|  5.3% |   196 | `getRestrictiveInstantiation` | `./node_modules/typescript/lib/typescript.js:66384:39` |
|  4.1% |   152 | `getImmediateBaseConstraint`  | `./node_modules/typescript/lib/typescript.js:61588:40` |
|  2.5% |    93 | `getNodeLinks`                | `./node_modules/typescript/lib/typescript.js:51499:24` |

##### `KeyedStoreIC monomorphic`

|     % | Count | Function      | Location                                               |
| ----: | ----: | ------------- | ------------------------------------------------------ |
| 18.1% |   394 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:5755:35`  |
|  5.8% |   125 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:7014:39`  |
|  3.5% |    76 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:49929:34` |
|  3.2% |    69 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:6645:34`  |
|  3.2% |    69 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:7369:35`  |

##### `StoreIC polymorphic`

|     % | Count | Function                      | Location                                                |
| ----: | ----: | ----------------------------- | ------------------------------------------------------- |
| 47.9% |   418 | `createNodeFactory`           | `./node_modules/typescript/lib/typescript.js:24185:27`  |
|  1.8% |    16 | `TokenOrIdentifierObject`     | `./node_modules/typescript/lib/typescript.js:148389:14` |
|  1.7% |    15 | `setStructuredTypeMembers`    | `./node_modules/typescript/lib/typescript.js:53743:36`  |
|  1.5% |    13 | `addCipherPrototypeFunctions` | `node:internal/crypto/cipher:237:37`                    |
|  1.4% |    12 | `bindContainer`               | `./node_modules/typescript/lib/typescript.js:46329:25`  |

##### `KeyedLoadIC monomorphic`

|    % | Count | Function                         | Location                                                |
| ---: | ----: | -------------------------------- | ------------------------------------------------------- |
| 1.4% |    11 | `inferFromObjectTypes`           | `./node_modules/typescript/lib/typescript.js:71615:34`  |
| 1.3% |    10 | `getUnionType`                   | `./node_modules/typescript/lib/typescript.js:64095:24`  |
| 1.3% |    10 | `processImportedModules`         | `./node_modules/typescript/lib/typescript.js:125960:34` |
| 1.1% |     9 | `(anonymous)`                    | `node:internal/crypto/hashnames:1:1`                    |
| 1.1% |     9 | `removeConstrainedTypeVariables` | `./node_modules/typescript/lib/typescript.js:64040:42`  |

##### `ReplaceDescriptors`

|     % | Count | Function      | Location                                            |
| ----: | ----: | ------------- | --------------------------------------------------- |
| 10.8% |    61 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:16:15` |
|  6.2% |    35 | `(anonymous)` | `node:stream:1:1`                                   |
|  3.9% |    22 | `(anonymous)` | `node:internal/streams/readable:1:1`                |
|  3.2% |    18 | `(anonymous)` | `node:internal/streams/duplex:1:1`                  |
|  2.1% |    12 | `_link`       | `node:internal/modules/esm/module_job:161:14`       |

##### `deopt-eager`

|    % | Count | Function                    | Location                                               |
| ---: | ----: | --------------------------- | ------------------------------------------------------ |
| 2.0% |     8 | `bindWorker`                | `./node_modules/typescript/lib/typescript.js:47856:22` |
| 2.0% |     8 | `some`                      | `./node_modules/typescript/lib/typescript.js:2794:14`  |
| 1.7% |     7 | `isTypeRelatedTo`           | `./node_modules/typescript/lib/typescript.js:67361:27` |
| 1.5% |     6 | `checkContextualIdentifier` | `./node_modules/typescript/lib/typescript.js:47657:37` |
| 1.2% |     5 | `getEffectiveRestType`      | `./node_modules/typescript/lib/typescript.js:80252:32` |

##### `KeyedLoadIC megamorphic`

|     % | Count | Function                              | Location                                               |
| ----: | ----: | ------------------------------------- | ------------------------------------------------------ |
| 42.1% |   149 | `getResolvedMembersOrExportsOfSymbol` | `./node_modules/typescript/lib/typescript.js:60379:47` |
| 11.6% |    41 | `getSimplifiedIndexedAccessType`      | `./node_modules/typescript/lib/typescript.js:65058:42` |
| 11.3% |    40 | `getStrictOptionValue`                | `./node_modules/typescript/lib/typescript.js:21917:30` |
|  9.0% |    32 | `getCachedIterationTypes`             | `./node_modules/typescript/lib/typescript.js:85807:35` |
|  5.4% |    19 | `(anonymous)`                         | `node:internal/crypto/hashnames:1:1`                   |

##### `StoreInArrayLiteralIC monomorphic`

|     % | Count | Function                          | Location                                               |
| ----: | ----: | --------------------------------- | ------------------------------------------------------ |
| 52.7% |   168 | `(anonymous)`                     | `./node_modules/typescript/lib/typescript.js:16:15`    |
|  2.8% |     9 | `createTypeChecker`               | `./node_modules/typescript/lib/typescript.js:50070:27` |
|  1.6% |     5 | `(anonymous)`                     | `node:internal/crypto/keys:1:1`                        |
|  1.6% |     5 | `getSpreadType`                   | `./node_modules/typescript/lib/typescript.js:65547:25` |
|  0.9% |     3 | `checkBinaryLikeExpressionWorker` | `./node_modules/typescript/lib/typescript.js:81904:43` |

##### `InitialMap`

|     % | Count | Function      | Location                                            |
| ----: | ----: | ------------- | --------------------------------------------------- |
| 34.4% |    93 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:16:15` |
|  3.7% |    10 | `(anonymous)` | `node:internal/crypto/keys:103:32`                  |
|  2.2% |     6 | `(anonymous)` | `node:internal/modules/esm/module_job:1:1`          |
|  1.9% |     5 | `(anonymous)` | `node:internal/crypto/keys:1:1`                     |
|  1.5% |     4 | `(anonymous)` | `node:internal/abort_controller:1:1`                |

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
| 6.8% |     9 | `(anonymous)`           | `./node_modules/typescript/lib/typescript.js:16:15`    |
| 1.5% |     2 | `createTupleTargetType` | `./node_modules/typescript/lib/typescript.js:63741:33` |
| 1.5% |     2 | `createTypeChecker`     | `./node_modules/typescript/lib/typescript.js:50070:27` |
| 1.5% |     2 | `getIntersectionType`   | `./node_modules/typescript/lib/typescript.js:64367:31` |
| 1.5% |     2 | `getNodeSystem`         | `./node_modules/typescript/lib/typescript.js:8489:25`  |

##### `deopt-lazy`

|     % | Count | Function                        | Location                                               |
| ----: | ----: | ------------------------------- | ------------------------------------------------------ |
| 16.0% |    21 | `bindChildren`                  | `./node_modules/typescript/lib/typescript.js:46428:24` |
| 13.0% |    17 | `forEachChild`                  | `./node_modules/typescript/lib/typescript.js:32289:22` |
| 13.0% |    17 | `isRelatedTo`                   | `./node_modules/typescript/lib/typescript.js:67753:25` |
|  9.9% |    13 | `inferFromTypes`                | `./node_modules/typescript/lib/typescript.js:71184:28` |
|  9.2% |    12 | `structuredTypeRelatedToWorker` | `./node_modules/typescript/lib/typescript.js:68537:43` |

##### `dependency-change`

|    % | Count | Function                  | Location                                                |
| ---: | ----: | ------------------------- | ------------------------------------------------------- |
| 3.3% |     3 | `TokenOrIdentifierObject` | `./node_modules/typescript/lib/typescript.js:148389:14` |
| 2.2% |     2 | `IdentifierObject`        | `./node_modules/typescript/lib/typescript.js:148548:14` |
| 2.2% |     2 | `SymbolObject`            | `./node_modules/typescript/lib/typescript.js:148449:14` |
| 2.2% |     2 | `TokenObject`             | `./node_modules/typescript/lib/typescript.js:148543:14` |
| 2.2% |     2 | `createBaseDeclaration`   | `./node_modules/typescript/lib/typescript.js:24876:33`  |

##### `SlowToFast`

|    % | Count | Function                  | Location                                                |
| ---: | ----: | ------------------------- | ------------------------------------------------------- |
| 5.7% |     5 | `Socket`                  | `node:net:363:16`                                       |
| 4.6% |     4 | `TokenOrIdentifierObject` | `./node_modules/typescript/lib/typescript.js:148389:14` |
| 3.4% |     3 | `(anonymous)`             | `node:internal/streams/duplex:1:1`                      |
| 3.4% |     3 | `(anonymous)`             | `node:internal/streams/readable:1:1`                    |
| 2.3% |     2 | `(anonymous)`             | `node:internal/abort_controller:1:1`                    |

##### `KeyedLoadIC polymorphic`

|    % | Count | Function                         | Location                                               |
| ---: | ----: | -------------------------------- | ------------------------------------------------------ |
| 7.4% |     6 | `(anonymous)`                    | `node:internal/crypto/hashnames:1:1`                   |
| 6.2% |     5 | `getSimplifiedIndexedAccessType` | `./node_modules/typescript/lib/typescript.js:65058:42` |
| 4.9% |     4 | `filter`                         | `./node_modules/typescript/lib/typescript.js:2546:16`  |
| 3.7% |     3 | `getUnionType`                   | `./node_modules/typescript/lib/typescript.js:64095:24` |
| 3.7% |     3 | `map`                            | `./node_modules/typescript/lib/typescript.js:2580:13`  |

##### `NormalizeCached`

|     % | Count | Function                               | Location                                               |
| ----: | ----: | -------------------------------------- | ------------------------------------------------------ |
| 20.7% |    12 | `(anonymous)`                          | `node:stream:1:1`                                      |
| 13.8% |     8 | `convertObjectLiteralExpressionToJson` | `./node_modules/typescript/lib/typescript.js:41844:48` |
|  6.9% |     4 | `createNodeFactory`                    | `./node_modules/typescript/lib/typescript.js:24185:27` |
|  5.2% |     3 | `__export`                             | `./node_modules/typescript/lib/typescript.js:22:16`    |
|  1.7% |     1 | `(anonymous)`                          | `./node_modules/typescript/lib/typescript.js:6495:36`  |

##### `KeyedStoreIC megamorphic`

|     % | Count | Function                              | Location                                               |
| ----: | ----: | ------------------------------------- | ------------------------------------------------------ |
| 34.0% |    18 | `(anonymous)`                         | `./node_modules/typescript/lib/typescript.js:7158:39`  |
|  7.5% |     4 | `getSimplifiedIndexedAccessType`      | `./node_modules/typescript/lib/typescript.js:65058:42` |
|  3.8% |     2 | `(anonymous)`                         | `./node_modules/typescript/lib/typescript.js:6495:36`  |
|  3.8% |     2 | `getResolvedMembersOrExportsOfSymbol` | `./node_modules/typescript/lib/typescript.js:60379:47` |
|  3.8% |     2 | `shouldAssertFunction`                | `./node_modules/typescript/lib/typescript.js:4021:32`  |
