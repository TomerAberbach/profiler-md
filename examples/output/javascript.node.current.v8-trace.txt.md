# Trace

Recorded 4,102 events over 17.17s.

| Category                 |     % |  Time | Count |
| ------------------------ | ----: | ----: | ----: |
| Compilation              | 44.5% | 7.64s | 3,977 |
| Garbage collection pause |  8.4% | 1.44s |   125 |

## Threads

Threads with the most time in spans.

|    % |  Time | Count | Thread      |
| ---: | ----: | ----: | ----------- |
| 8.4% | 1.44s |   125 | `Isolate 1` |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Total time

Thread spans with the most time.

|     % |   Time | Count |   Mean |    Max | Span                  |
| ----: | -----: | ----: | -----: | -----: | --------------------- |
| 44.5% |  7.64s | 1,580 |  4.8ms | 87.3ms | `turbofan`            |
|  7.8% |  1.34s |   121 | 11.0ms | 79.2ms | `Scavenge`            |
|  0.4% | 76.3ms |     2 | 38.2ms | 75.6ms | `Incremental marking` |
|  0.2% | 31.3ms |     2 | 15.6ms | 24.4ms | `Mark-Compact`        |
| <0.1% |  5.8ms |     2 |  2.9ms |  5.0ms | `turbofan OSR`        |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % |  Time | Count |  Mean |    Max | Span           |
| ----: | ----: | ----: | ----: | -----: | -------------- |
| 44.5% | 7.64s | 1,580 | 4.8ms | 87.3ms | `turbofan`     |
| <0.1% | 5.8ms |     2 | 2.9ms |  5.0ms | `turbofan OSR` |

##### Garbage collection pause

|    % |   Time | Count |   Mean |    Max | Span                  |
| ---: | -----: | ----: | -----: | -----: | --------------------- |
| 7.8% |  1.34s |   121 | 11.0ms | 79.2ms | `Scavenge`            |
| 0.4% | 76.3ms |     2 | 38.2ms | 75.6ms | `Incremental marking` |
| 0.2% | 31.3ms |     2 | 15.6ms | 24.4ms | `Mark-Compact`        |

#### Attribute values

Attribute values with the largest contribution to each span's total time.

##### `Scavenge`

|      % |   Time | Count |   Mean |    Max | Attribute | Value                |
| -----: | -----: | ----: | -----: | -----: | --------- | -------------------- |
| 100.0% |  1.34s |   121 | 11.0ms | 79.2ms | `cause`   | `allocation failure` |
|   1.4% | 19.3ms |     2 |  9.7ms | 14.1ms | `mode`    | `interleaved`        |

##### `Mark-Compact`

|      % |   Time | Count |   Mean |    Max | Attribute          | Value                                          |
| -----: | -----: | ----: | -----: | -----: | ------------------ | ---------------------------------------------- |
| 100.0% | 31.3ms |     2 | 15.6ms | 24.4ms | `cause`            | `finalize incremental marking via stack guard` |
| 100.0% | 31.3ms |     2 | 15.6ms | 24.4ms | `collector reason` | `GC in old space requested`                    |

#### Attribute amounts

Attribute amounts with the largest contribution to each span's total time.

##### `turbofan`

|      % |  Time | Count | Attribute  |   Total |  Mean |    Max |
| -----: | ----: | ----: | ---------- | ------: | ----: | -----: |
| 100.0% | 7.64s | 1,580 | `execute`  |   7.50s | 4.7ms | 87.1ms |
| 100.0% | 7.64s | 1,580 | `finalize` | 124.3ms | 0.1ms | 10.2ms |
| 100.0% | 7.64s | 1,580 | `prepare`  |  13.5ms | 8.6µs |  3.0ms |

##### `Scavenge`

|      % |  Time | Count | Attribute   |    Total |     Mean |      Max |
| -----: | ----: | ----: | ----------- | -------: | -------: | -------: |
| 100.0% | 1.34s |   121 | `reclaimed` | 1.33 GiB | 11.2 MiB | 15.4 MiB |

##### `Mark-Compact`

|      % |   Time | Count | Attribute   |  Total |    Mean |     Max |
| -----: | -----: | ----: | ----------- | -----: | ------: | ------: |
| 100.0% | 31.3ms |     2 | `reclaimed` | 11 MiB | 5.5 MiB | 8.8 MiB |

##### `turbofan OSR`

|      % |  Time | Count | Attribute  |  Total |   Mean |    Max |
| -----: | ----: | ----: | ---------- | -----: | -----: | -----: |
| 100.0% | 5.8ms |     2 | `execute`  |  2.7ms |  1.3ms |  1.8ms |
| 100.0% | 5.8ms |     2 | `finalize` | 48.0µs | 24.0µs | 29.0µs |
| 100.0% | 5.8ms |     2 | `prepare`  |  3.1ms |  1.5ms |  3.1ms |

#### Functions

Functions with the largest contribution to each span's total time.

##### `turbofan`

|    % |    Time | Count |   Mean |    Max | Function                        | Location                                         |
| ---: | ------: | ----: | -----: | -----: | ------------------------------- | ------------------------------------------------ |
| 3.5% | 267.5ms |     6 | 44.6ms | 87.3ms | `isRelatedTo`                   | `/zod/node_modules/typescript/lib/typescript.js` |
| 2.7% | 207.4ms |     7 | 29.6ms | 63.6ms | `inferFromTypes`                | `/zod/node_modules/typescript/lib/typescript.js` |
| 2.6% | 195.4ms |     6 | 32.6ms | 61.5ms | `resolveNameHelper`             | `/zod/node_modules/typescript/lib/typescript.js` |
| 2.4% | 182.9ms |    11 | 16.6ms | 76.9ms | `bindWorker`                    | `/zod/node_modules/typescript/lib/typescript.js` |
| 2.2% | 171.1ms |     4 | 42.8ms | 52.9ms | `structuredTypeRelatedToWorker` | `/zod/node_modules/typescript/lib/typescript.js` |

##### `turbofan OSR`

|      % |  Time | Count |  Mean |   Max | Function            | Location                                         |
| -----: | ----: | ----: | ----: | ----: | ------------------- | ------------------------------------------------ |
| 100.0% | 5.8ms |     2 | 2.9ms | 5.0ms | `computeLineStarts` | `/zod/node_modules/typescript/lib/typescript.js` |

#### Threads

Threads with the largest contribution to each span's total time.

##### `Scavenge`

|      % |  Time | Count |   Mean |    Max | Thread      |
| -----: | ----: | ----: | -----: | -----: | ----------- |
| 100.0% | 1.34s |   121 | 11.0ms | 79.2ms | `Isolate 1` |

##### `Incremental marking`

|      % |   Time | Count |   Mean |    Max | Thread      |
| -----: | -----: | ----: | -----: | -----: | ----------- |
| 100.0% | 76.3ms |     2 | 38.2ms | 75.6ms | `Isolate 1` |

##### `Mark-Compact`

|      % |   Time | Count |   Mean |    Max | Thread      |
| -----: | -----: | ----: | -----: | -----: | ----------- |
| 100.0% | 31.3ms |     2 | 15.6ms | 24.4ms | `Isolate 1` |

#### Longest instances

Instances of each span with the most time.

##### `turbofan`

|    % |   Time | Attributes                                       |
| ---: | -----: | ------------------------------------------------ |
| 1.1% | 87.3ms | `prepare=13.0µs, execute=87.1ms, finalize=0.1ms` |
| 1.1% | 84.2ms | `prepare=5.0µs, execute=84.1ms, finalize=0.1ms`  |
| 1.0% | 76.9ms | `prepare=11.0µs, execute=76.8ms, finalize=0.1ms` |
| 0.8% | 63.6ms | `prepare=4.0µs, execute=63.5ms, finalize=0.1ms`  |
| 0.8% | 63.2ms | `prepare=12.0µs, execute=63.1ms, finalize=0.1ms` |

##### `Scavenge`

|    % |   Time |  Start | Thread      | Attributes                                     |
| ---: | -----: | -----: | ----------- | ---------------------------------------------- |
| 5.9% | 79.2ms |  2.25s | `Isolate 1` | `cause=allocation failure, reclaimed=3.4 MiB`  |
| 4.2% | 56.2ms | 13.05s | `Isolate 1` | `cause=allocation failure, reclaimed=10.3 MiB` |
| 3.1% | 41.8ms |  9.38s | `Isolate 1` | `cause=allocation failure, reclaimed=4.5 MiB`  |
| 3.0% | 40.4ms |  8.61s | `Isolate 1` | `cause=allocation failure, reclaimed=6.9 MiB`  |
| 2.8% | 37.4ms |  8.52s | `Isolate 1` | `cause=allocation failure, reclaimed=7.6 MiB`  |

##### `Incremental marking`

|     % |   Time | Thread      |
| ----: | -----: | ----------- |
| 99.1% | 75.6ms | `Isolate 1` |
|  0.9% |  0.7ms | `Isolate 1` |

##### `Mark-Compact`

|     % |   Time |  Start | Thread      | Attributes                                                                                                          |
| ----: | -----: | -----: | ----------- | ------------------------------------------------------------------------------------------------------------------- |
| 77.9% | 24.4ms | 14.09s | `Isolate 1` | `collector reason=GC in old space requested, cause=finalize incremental marking via stack guard, reclaimed=8.8 MiB` |
| 22.1% |  6.9ms |  3.72s | `Isolate 1` | `collector reason=GC in old space requested, cause=finalize incremental marking via stack guard, reclaimed=2.2 MiB` |

##### `turbofan OSR`

|     % |  Time | Attributes                                      |
| ----: | ----: | ----------------------------------------------- |
| 85.6% | 5.0ms | `prepare=3.1ms, execute=1.8ms, finalize=29.0µs` |
| 14.4% | 0.8ms | `prepare=5.0µs, execute=0.8ms, finalize=19.0µs` |

### Count

Thread spans with the most occurrences recorded.

|     % | Count | Span                  |
| ----: | ----: | --------------------- |
| 92.6% | 1,580 | `turbofan`            |
|  7.1% |   121 | `Scavenge`            |
|  0.1% |     2 | `Incremental marking` |
|  0.1% |     2 | `Mark-Compact`        |
|  0.1% |     2 | `turbofan OSR`        |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % | Count | Span           |
| ----: | ----: | -------------- |
| 92.6% | 1,580 | `turbofan`     |
|  0.1% |     2 | `turbofan OSR` |

##### Garbage collection pause

|    % | Count | Span                  |
| ---: | ----: | --------------------- |
| 7.1% |   121 | `Scavenge`            |
| 0.1% |     2 | `Incremental marking` |
| 0.1% |     2 | `Mark-Compact`        |

## Most frequent instants

### Count

Instants with the most occurrences recorded.

#### Categories

Categories accounting for at least 1.0% of instants.

##### Compilation

|     % | Count | Instant                                   |
| ----: | ----: | ----------------------------------------- |
| 68.9% | 1,651 | `marking for optimization`                |
| 18.3% |   439 | `deopt-eager`                             |
|  6.3% |   152 | `deopt-lazy`                              |
|  4.3% |   104 | `dependency-change`                       |
|  1.7% |    41 | `OSR entry`                               |
|  0.1% |     2 | `OSR compilation finished`                |
|  0.1% |     2 | `OSR compilation started`                 |
|  0.1% |     2 | `OSR setting osr urgency`                 |
|  0.1% |     2 | `OSR unavailable (failed or in progress)` |

#### Attribute values

Attribute values with the largest contribution to each instant's count.

##### `marking for optimization`

|      % | Count | Attribute | Value            |
| -----: | ----: | --------- | ---------------- |
| 100.0% | 1,651 | `reason`  | `hot and stable` |
| 100.0% | 1,651 | `tier`    | `turbofan`       |

##### `deopt-eager`

|      % | Count | Attribute | Value                                                 |
| -----: | ----: | --------- | ----------------------------------------------------- |
| 100.0% |   439 | `tier`    | `turbofan`                                            |
|  57.6% |   253 | `reason`  | `wrong map`                                           |
|  21.6% |    95 | `reason`  | `Insufficient type feedback for call`                 |
|   8.2% |    36 | `reason`  | `Insufficient type feedback for generic named access` |
|   6.6% |    29 | `reason`  | `Insufficient type feedback for binary operation`     |
|   2.3% |    10 | `reason`  | `wrong call target`                                   |

##### `deopt-lazy`

|      % | Count | Attribute | Value      |
| -----: | ----: | --------- | ---------- |
| 100.0% |   152 | `tier`    | `turbofan` |

##### `dependency-change`

|      % | Count | Attribute | Value               |
| -----: | ----: | --------- | ------------------- |
| 100.0% |   104 | `tier`    | `turbofan`          |
|  96.2% |   100 | `reason`  | `code dependencies` |
|   3.8% |     4 | `reason`  | `weak objects`      |

#### Functions

Functions with the largest contribution to each instant's count.

##### `marking for optimization`

|    % | Count | Function                 | Location                                         |
| ---: | ----: | ------------------------ | ------------------------------------------------ |
| 4.3% |    71 | `(anonymous)`            | `/zod/node_modules/typescript/lib/typescript.js` |
| 0.7% |    11 | `bindWorker`             | `/zod/node_modules/typescript/lib/typescript.js` |
| 0.5% |     9 | `addDeclarationToSymbol` | `/zod/node_modules/typescript/lib/typescript.js` |
| 0.5% |     8 | `bindChildren`           | `/zod/node_modules/typescript/lib/typescript.js` |
| 0.5% |     8 | `isSimpleTypeRelatedTo`  | `/zod/node_modules/typescript/lib/typescript.js` |

##### `deopt-eager`

|    % | Count | Function                | Location                                         |
| ---: | ----: | ----------------------- | ------------------------------------------------ |
| 2.3% |    10 | `bindWorker`            | `/zod/node_modules/typescript/lib/typescript.js` |
| 1.6% |     7 | `(anonymous)`           | `/zod/node_modules/typescript/lib/typescript.js` |
| 1.6% |     7 | `bindChildren`          | `/zod/node_modules/typescript/lib/typescript.js` |
| 1.6% |     7 | `isSimpleTypeRelatedTo` | `/zod/node_modules/typescript/lib/typescript.js` |
| 1.4% |     6 | `inferFromTypes`        | `/zod/node_modules/typescript/lib/typescript.js` |

##### `deopt-lazy`

|     % | Count | Function                        | Location                                         |
| ----: | ----: | ------------------------------- | ------------------------------------------------ |
| 27.0% |    41 | `bindChildren`                  | `/zod/node_modules/typescript/lib/typescript.js` |
|  9.9% |    15 | `inferFromTypes`                | `/zod/node_modules/typescript/lib/typescript.js` |
|  8.6% |    13 | `isRelatedTo`                   | `/zod/node_modules/typescript/lib/typescript.js` |
|  7.2% |    11 | `structuredTypeRelatedToWorker` | `/zod/node_modules/typescript/lib/typescript.js` |
|  5.3% |     8 | `instantiateTypeWorker`         | `/zod/node_modules/typescript/lib/typescript.js` |

##### `dependency-change`

|    % | Count | Function                  | Location    |
| ---: | ----: | ------------------------- | ----------- |
| 3.8% |     4 | `createBaseNode`          | `<unknown>` |
| 2.9% |     3 | `SymbolObject`            | `<unknown>` |
| 2.9% |     3 | `TokenOrIdentifierObject` | `<unknown>` |
| 2.9% |     3 | `createSymbol`            | `<unknown>` |
| 1.9% |     2 | `IdentifierObject`        | `<unknown>` |

##### `OSR entry`

|      % | Count | Function            | Location    |
| -----: | ----: | ------------------- | ----------- |
| 100.0% |    41 | `computeLineStarts` | `<unknown>` |

##### `OSR compilation finished`

|      % | Count | Function            | Location    |
| -----: | ----: | ------------------- | ----------- |
| 100.0% |     2 | `computeLineStarts` | `<unknown>` |

##### `OSR compilation started`

|      % | Count | Function            | Location    |
| -----: | ----: | ------------------- | ----------- |
| 100.0% |     2 | `computeLineStarts` | `<unknown>` |

##### `OSR setting osr urgency`

|      % | Count | Function            | Location    |
| -----: | ----: | ------------------- | ----------- |
| 100.0% |     2 | `computeLineStarts` | `<unknown>` |

##### `OSR unavailable (failed or in progress)`

|      % | Count | Function            | Location    |
| -----: | ----: | ------------------- | ----------- |
| 100.0% |     2 | `computeLineStarts` | `<unknown>` |

## Gauges

Gauges with the most readings. Means are weighted by how long each level lasted.

| Gauge                            | Readings |                 Min |    Mean |               Max |    First |    Last | Trend                  |
| -------------------------------- | -------: | ------------------: | ------: | ----------------: | -------: | ------: | ---------------------- |
| `Heap capacity after collection` |      123 | 20.7 MiB at 353.0ms | 144 MiB | 305 MiB at 17.17s | 20.7 MiB | 305 MiB | `▂▂▂▂▂▃▃▃▃▄▄▅▅▅▆▆▆▇▇█` |
| `Heap used after collection`     |      123 | 18.7 MiB at 353.0ms | 114 MiB | 267 MiB at 17.17s | 18.7 MiB | 267 MiB | `▁▁▁▂▂▂▂▃▃▃▄▄▅▅▅▆▆▇▇█` |
| `Heap used before collection`    |      123 |   19 MiB at 351.5ms | 122 MiB | 282 MiB at 17.17s |   19 MiB | 282 MiB | `▁▁▁▂▂▂▃▃▃▃▄▄▅▅▅▆▆▇▇█` |
