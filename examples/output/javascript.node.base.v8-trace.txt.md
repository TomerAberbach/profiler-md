# Trace

Recorded 4,033 events over 8.81s.

| Category                 |     % |    Time | Count |
| ------------------------ | ----: | ------: | ----: |
| Compilation              | 58.8% |   5.18s | 3,908 |
| Garbage collection pause |  9.1% | 797.5ms |   125 |

## Threads

Threads with the most time in spans.

|    % |    Time | Count | Thread      |
| ---: | ------: | ----: | ----------- |
| 9.1% | 797.5ms |   125 | `Isolate 1` |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Total time

Thread spans with the most time.

|     % |    Time | Count |  Mean |    Max | Span                  |
| ----: | ------: | ----: | ----: | -----: | --------------------- |
| 58.8% |   5.18s | 1,587 | 3.3ms | 45.1ms | `turbofan`            |
|  8.9% | 781.1ms |   121 | 6.5ms | 35.3ms | `Scavenge`            |
|  0.1% |  12.6ms |     2 | 6.3ms |  7.8ms | `Mark-Compact`        |
| <0.1% |   3.8ms |     2 | 1.9ms |  3.0ms | `Incremental marking` |
| <0.1% |   2.6ms |     2 | 1.3ms |  1.6ms | `turbofan OSR`        |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % |  Time | Count |  Mean |    Max | Span           |
| ----: | ----: | ----: | ----: | -----: | -------------- |
| 58.8% | 5.18s | 1,587 | 3.3ms | 45.1ms | `turbofan`     |
| <0.1% | 2.6ms |     2 | 1.3ms |  1.6ms | `turbofan OSR` |

##### Garbage collection pause

|     % |    Time | Count |  Mean |    Max | Span                  |
| ----: | ------: | ----: | ----: | -----: | --------------------- |
|  8.9% | 781.1ms |   121 | 6.5ms | 35.3ms | `Scavenge`            |
|  0.1% |  12.6ms |     2 | 6.3ms |  7.8ms | `Mark-Compact`        |
| <0.1% |   3.8ms |     2 | 1.9ms |  3.0ms | `Incremental marking` |

#### Attribute values

Attribute values with the largest contribution to each span's total time.

##### `Scavenge`

|      % |    Time | Count |  Mean |    Max | Attribute | Value                |
| -----: | ------: | ----: | ----: | -----: | --------- | -------------------- |
| 100.0% | 781.1ms |   121 | 6.5ms | 35.3ms | `cause`   | `allocation failure` |
|   0.6% |   5.0ms |     1 | 5.0ms |  5.0ms | `mode`    | `interleaved`        |

##### `Mark-Compact`

|      % |   Time | Count |  Mean |   Max | Attribute          | Value                                          |
| -----: | -----: | ----: | ----: | ----: | ------------------ | ---------------------------------------------- |
| 100.0% | 12.6ms |     2 | 6.3ms | 7.8ms | `collector reason` | `GC in old space requested`                    |
| 100.0% | 12.6ms |     2 | 6.3ms | 7.8ms | `cause`            | `finalize incremental marking via stack guard` |

#### Attribute amounts

Attribute amounts with the largest contribution to each span's total time.

##### `turbofan`

|      % |  Time | Count | Attribute  |   Total |  Mean |    Max |
| -----: | ----: | ----: | ---------- | ------: | ----: | -----: |
| 100.0% | 5.18s | 1,587 | `prepare`  |   9.5ms | 6.0µs |  0.7ms |
| 100.0% | 5.18s | 1,587 | `execute`  |   5.06s | 3.2ms | 45.0ms |
| 100.0% | 5.18s | 1,587 | `finalize` | 106.2ms | 0.1ms |  8.5ms |

##### `Scavenge`

|      % |    Time | Count | Attribute   |    Total |     Mean |      Max |
| -----: | ------: | ----: | ----------- | -------: | -------: | -------: |
| 100.0% | 781.1ms |   121 | `reclaimed` | 1.32 GiB | 11.2 MiB | 15.2 MiB |

##### `Mark-Compact`

|      % |   Time | Count | Attribute   |    Total |    Mean |     Max |
| -----: | -----: | ----: | ----------- | -------: | ------: | ------: |
| 100.0% | 12.6ms |     2 | `reclaimed` | 10.2 MiB | 5.1 MiB | 8.2 MiB |

##### `turbofan OSR`

|      % |  Time | Count | Attribute  |  Total |   Mean |    Max |
| -----: | ----: | ----: | ---------- | -----: | -----: | -----: |
| 100.0% | 2.6ms |     2 | `prepare`  | 11.0µs |  5.5µs |  7.0µs |
| 100.0% | 2.6ms |     2 | `execute`  |  2.5ms |  1.3ms |  1.6ms |
| 100.0% | 2.6ms |     2 | `finalize` | 48.0µs | 24.0µs | 24.0µs |

#### Functions

Functions with the largest contribution to each span's total time.

##### `turbofan`

|    % |    Time | Count |   Mean |    Max | Function                        | Location                                         |
| ---: | ------: | ----: | -----: | -----: | ------------------------------- | ------------------------------------------------ |
| 3.5% | 183.7ms |     7 | 26.2ms | 45.1ms | `scan`                          | `/zod/node_modules/typescript/lib/typescript.js` |
| 2.9% | 151.4ms |     7 | 21.6ms | 29.9ms | `inferFromTypes`                | `/zod/node_modules/typescript/lib/typescript.js` |
| 2.8% | 147.4ms |    71 |  2.1ms | 18.1ms | `(anonymous)`                   | `/zod/node_modules/typescript/lib/typescript.js` |
| 2.8% | 145.6ms |     4 | 36.4ms | 42.8ms | `structuredTypeRelatedToWorker` | `/zod/node_modules/typescript/lib/typescript.js` |
| 2.2% | 114.7ms |     6 | 19.1ms | 22.4ms | `resolveNameHelper`             | `/zod/node_modules/typescript/lib/typescript.js` |

##### `turbofan OSR`

|      % |  Time | Count |  Mean |   Max | Function            | Location                                         |
| -----: | ----: | ----: | ----: | ----: | ------------------- | ------------------------------------------------ |
| 100.0% | 2.6ms |     2 | 1.3ms | 1.6ms | `computeLineStarts` | `/zod/node_modules/typescript/lib/typescript.js` |

#### Threads

Threads with the largest contribution to each span's total time.

##### `Scavenge`

|      % |    Time | Count |  Mean |    Max | Thread      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 781.1ms |   121 | 6.5ms | 35.3ms | `Isolate 1` |

##### `Mark-Compact`

|      % |   Time | Count |  Mean |   Max | Thread      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 12.6ms |     2 | 6.3ms | 7.8ms | `Isolate 1` |

##### `Incremental marking`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 3.8ms |     2 | 1.9ms | 3.0ms | `Isolate 1` |

#### Longest instances

Instances of each span with the most time.

##### `turbofan`

|    % |   Time | Attributes                                       |
| ---: | -----: | ------------------------------------------------ |
| 0.9% | 45.1ms | `prepare=6.0µs, execute=45.0ms, finalize=0.1ms`  |
| 0.8% | 42.8ms | `prepare=7.0µs, execute=41.9ms, finalize=0.9ms`  |
| 0.8% | 39.5ms | `prepare=3.0µs, execute=39.0ms, finalize=0.5ms`  |
| 0.7% | 37.9ms | `prepare=5.0µs, execute=37.7ms, finalize=0.2ms`  |
| 0.7% | 34.4ms | `prepare=0.7ms, execute=33.7ms, finalize=20.0µs` |

##### `Scavenge`

|    % |   Time |   Start | Thread      | Attributes                                     |
| ---: | -----: | ------: | ----------- | ---------------------------------------------- |
| 4.5% | 35.3ms |   8.62s | `Isolate 1` | `cause=allocation failure, reclaimed=14.4 MiB` |
| 2.3% | 17.8ms |   3.41s | `Isolate 1` | `cause=allocation failure, reclaimed=2.4 MiB`  |
| 2.3% | 17.7ms |   4.17s | `Isolate 1` | `cause=allocation failure, reclaimed=5.7 MiB`  |
| 2.2% | 17.3ms |   6.86s | `Isolate 1` | `cause=allocation failure, reclaimed=14.5 MiB` |
| 2.0% | 15.5ms | 739.5ms | `Isolate 1` | `cause=allocation failure, reclaimed=1.7 MiB`  |

##### `Mark-Compact`

|     % |  Time | Start | Thread      | Attributes                                                                                                          |
| ----: | ----: | ----: | ----------- | ------------------------------------------------------------------------------------------------------------------- |
| 62.1% | 7.8ms | 6.12s | `Isolate 1` | `collector reason=GC in old space requested, cause=finalize incremental marking via stack guard, reclaimed=8.2 MiB` |
| 37.9% | 4.8ms | 1.59s | `Isolate 1` | `collector reason=GC in old space requested, cause=finalize incremental marking via stack guard, reclaimed=2 MiB`   |

##### `Incremental marking`

|     % |  Time | Thread      |
| ----: | ----: | ----------- |
| 78.9% | 3.0ms | `Isolate 1` |
| 21.1% | 0.8ms | `Isolate 1` |

##### `turbofan OSR`

|     % |  Time | Attributes                                      |
| ----: | ----: | ----------------------------------------------- |
| 62.2% | 1.6ms | `prepare=7.0µs, execute=1.6ms, finalize=24.0µs` |
| 37.8% | 1.0ms | `prepare=4.0µs, execute=1.0ms, finalize=24.0µs` |

### Count

Thread spans with the most occurrences recorded.

|     % | Count | Span                  |
| ----: | ----: | --------------------- |
| 92.6% | 1,587 | `turbofan`            |
|  7.1% |   121 | `Scavenge`            |
|  0.1% |     2 | `Mark-Compact`        |
|  0.1% |     2 | `Incremental marking` |
|  0.1% |     2 | `turbofan OSR`        |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % | Count | Span           |
| ----: | ----: | -------------- |
| 92.6% | 1,587 | `turbofan`     |
|  0.1% |     2 | `turbofan OSR` |

##### Garbage collection pause

|    % | Count | Span                  |
| ---: | ----: | --------------------- |
| 7.1% |   121 | `Scavenge`            |
| 0.1% |     2 | `Mark-Compact`        |
| 0.1% |     2 | `Incremental marking` |

## Most frequent instants

### Count

Instants with the most occurrences recorded.

#### Categories

Categories accounting for at least 1.0% of instants.

##### Compilation

|     % | Count | Instant                                   |
| ----: | ----: | ----------------------------------------- |
| 68.9% | 1,598 | `marking for optimization`                |
| 19.1% |   444 | `deopt-eager`                             |
|  6.3% |   147 | `deopt-lazy`                              |
|  4.4% |   102 | `dependency-change`                       |
|  0.9% |    20 | `OSR entry`                               |
|  0.1% |     2 | `OSR setting osr urgency`                 |
|  0.1% |     2 | `OSR compilation started`                 |
|  0.1% |     2 | `OSR unavailable (failed or in progress)` |
|  0.1% |     2 | `OSR compilation finished`                |

#### Attribute values

Attribute values with the largest contribution to each instant's count.

##### `marking for optimization`

|      % | Count | Attribute | Value            |
| -----: | ----: | --------- | ---------------- |
| 100.0% | 1,598 | `tier`    | `turbofan`       |
| 100.0% | 1,598 | `reason`  | `hot and stable` |

##### `deopt-eager`

|      % | Count | Attribute | Value                                                 |
| -----: | ----: | --------- | ----------------------------------------------------- |
| 100.0% |   444 | `tier`    | `turbofan`                                            |
|  57.2% |   254 | `reason`  | `wrong map`                                           |
|  21.8% |    97 | `reason`  | `Insufficient type feedback for call`                 |
|   8.6% |    38 | `reason`  | `Insufficient type feedback for generic named access` |
|   6.5% |    29 | `reason`  | `Insufficient type feedback for binary operation`     |
|   2.0% |     9 | `reason`  | `wrong call target`                                   |

##### `deopt-lazy`

|      % | Count | Attribute | Value      |
| -----: | ----: | --------- | ---------- |
| 100.0% |   147 | `tier`    | `turbofan` |

##### `dependency-change`

|      % | Count | Attribute | Value               |
| -----: | ----: | --------- | ------------------- |
| 100.0% |   102 | `tier`    | `turbofan`          |
|  97.1% |    99 | `reason`  | `code dependencies` |
|   2.9% |     3 | `reason`  | `weak objects`      |

#### Functions

Functions with the largest contribution to each instant's count.

##### `marking for optimization`

|    % | Count | Function                | Location                                         |
| ---: | ----: | ----------------------- | ------------------------------------------------ |
| 4.4% |    71 | `(anonymous)`           | `/zod/node_modules/typescript/lib/typescript.js` |
| 0.8% |    12 | `bindWorker`            | `/zod/node_modules/typescript/lib/typescript.js` |
| 0.6% |     9 | `bindChildren`          | `/zod/node_modules/typescript/lib/typescript.js` |
| 0.5% |     8 | `isSimpleTypeRelatedTo` | `/zod/node_modules/typescript/lib/typescript.js` |
| 0.4% |     7 | `scan`                  | `/zod/node_modules/typescript/lib/typescript.js` |

##### `deopt-eager`

|    % | Count | Function                | Location                                         |
| ---: | ----: | ----------------------- | ------------------------------------------------ |
| 2.5% |    11 | `bindWorker`            | `/zod/node_modules/typescript/lib/typescript.js` |
| 1.8% |     8 | `bindChildren`          | `/zod/node_modules/typescript/lib/typescript.js` |
| 1.6% |     7 | `isSimpleTypeRelatedTo` | `/zod/node_modules/typescript/lib/typescript.js` |
| 1.4% |     6 | `scan`                  | `/zod/node_modules/typescript/lib/typescript.js` |
| 1.4% |     6 | `inferFromTypes`        | `/zod/node_modules/typescript/lib/typescript.js` |

##### `deopt-lazy`

|     % | Count | Function                        | Location                                         |
| ----: | ----: | ------------------------------- | ------------------------------------------------ |
| 24.5% |    36 | `bindChildren`                  | `/zod/node_modules/typescript/lib/typescript.js` |
| 10.2% |    15 | `inferFromTypes`                | `/zod/node_modules/typescript/lib/typescript.js` |
|  7.5% |    11 | `structuredTypeRelatedToWorker` | `/zod/node_modules/typescript/lib/typescript.js` |
|  6.8% |    10 | `isRelatedTo`                   | `/zod/node_modules/typescript/lib/typescript.js` |
|  5.4% |     8 | `instantiateTypeWorker`         | `/zod/node_modules/typescript/lib/typescript.js` |

##### `dependency-change`

|    % | Count | Function                  | Location    |
| ---: | ----: | ------------------------- | ----------- |
| 3.9% |     4 | `createBaseNode`          | `<unknown>` |
| 2.9% |     3 | `TokenOrIdentifierObject` | `<unknown>` |
| 2.9% |     3 | `SymbolObject`            | `<unknown>` |
| 2.9% |     3 | `createSymbol`            | `<unknown>` |
| 2.0% |     2 | `parseIdentifierName`     | `<unknown>` |

##### `OSR entry`

|      % | Count | Function            | Location    |
| -----: | ----: | ------------------- | ----------- |
| 100.0% |    20 | `computeLineStarts` | `<unknown>` |

##### `OSR setting osr urgency`

|      % | Count | Function            | Location    |
| -----: | ----: | ------------------- | ----------- |
| 100.0% |     2 | `computeLineStarts` | `<unknown>` |

##### `OSR compilation started`

|      % | Count | Function            | Location    |
| -----: | ----: | ------------------- | ----------- |
| 100.0% |     2 | `computeLineStarts` | `<unknown>` |

##### `OSR unavailable (failed or in progress)`

|      % | Count | Function            | Location    |
| -----: | ----: | ------------------- | ----------- |
| 100.0% |     2 | `computeLineStarts` | `<unknown>` |

##### `OSR compilation finished`

|      % | Count | Function            | Location    |
| -----: | ----: | ------------------- | ----------- |
| 100.0% |     2 | `computeLineStarts` | `<unknown>` |

## Gauges

Gauges with the most readings. Means are weighted by how long each level lasted.

| Gauge                            | Readings |                 Min |    Mean |              Max |    First |    Last | Trend                  |
| -------------------------------- | -------: | ------------------: | ------: | ---------------: | -------: | ------: | ---------------------- |
| `Heap used before collection`    |      123 | 18.8 MiB at 507.0ms | 140 MiB | 279 MiB at 8.80s | 18.8 MiB | 279 MiB | `·▁▁▂▂▂▂▃▃▄▅▅▅▆▆▆▇▇██` |
| `Heap used after collection`     |      123 | 18.5 MiB at 511.0ms | 131 MiB | 264 MiB at 8.81s | 18.5 MiB | 264 MiB | `·▁▁▂▂▂▂▃▃▄▅▅▅▆▆▆▇▇██` |
| `Heap capacity after collection` |      123 | 20.6 MiB at 511.0ms | 162 MiB | 303 MiB at 8.81s | 20.6 MiB | 303 MiB | `·▁▂▂▂▃▃▃▃▄▅▅▆▆▆▇▇▇██` |
