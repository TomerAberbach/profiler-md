# Trace

Recorded 5,627 events over 11.84s.

| Category                 |     % |    Time | Count |
| ------------------------ | ----: | ------: | ----: |
| Compilation              | 57.9% |   6.86s | 3,196 |
| Garbage collection       | 11.3% |   1.34s |   129 |
| Garbage collection pause |  8.1% | 959.2ms | 2,302 |

## Threads

Threads with the most time in spans.

|    % |    Time | Count | Thread      |
| ---: | ------: | ----: | ----------- |
| 8.1% | 959.2ms | 2,302 | `Isolate 1` |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

Thread spans with the most time, excluding child spans.

|     % |    Time | Count |    Mean |     Max | Span                              |
| ----: | ------: | ----: | ------: | ------: | --------------------------------- |
| 57.9% |   6.85s | 1,595 |   4.3ms | 111.5ms | `turbofan`                        |
|  7.8% | 921.8ms |   121 |   7.6ms |  42.3ms | `background.scavenge.parallel`    |
|  3.6% | 427.9ms |   121 |   3.5ms |  20.9ms | `scavenge`                        |
|  3.5% | 417.9ms |     2 | 209.0ms | 357.8ms | `background.mark`                 |
|  3.4% | 397.5ms |   121 |   3.3ms |  20.4ms | `scavenge.parallel`               |
|  0.4% |  49.0ms |   121 |   0.4ms |   6.8ms | `Scavenge`                        |
|  0.2% |  24.8ms |   121 |   0.2ms |   7.5ms | `scavenge.roots`                  |
|  0.1% |   9.7ms |     2 |   4.9ms |   7.8ms | `evacuate.copy`                   |
|  0.1% |   6.9ms |     2 |   3.5ms |   6.5ms | `incremental.sweep_array_buffers` |
|  0.1% |   6.6ms |   121 |   0.1ms |   3.7ms | `scavenge.sweep_array_buffers`    |
| <0.1% |   5.6ms |     2 |   2.8ms |   5.1ms | `finish`                          |
| <0.1% |   5.2ms |   121 |  42.7µs |   0.5ms | `scavenge.free_remembered_set`    |
| <0.1% |   5.0ms |     2 |   2.5ms |   5.0ms | `sweep.start_jobs`                |
| <0.1% |   4.7ms |     2 |   2.4ms |   4.7ms | `Incremental marking`             |
| <0.1% |   4.2ms |     2 |   2.1ms |   2.4ms | `turbofan OSR`                    |
| <0.1% |   3.6ms |     2 |   1.8ms |   3.6ms | `sweep`                           |
| <0.1% |   3.1ms |     2 |   1.6ms |   2.8ms | `clear.weak_references`           |
| <0.1% |   2.7ms |     2 |   1.4ms |   1.6ms | `evacuate.rebalance`              |
| <0.1% |   1.7ms |     2 |   0.9ms |   1.7ms | `background.evacuate.copy`        |
| <0.1% |   1.2ms |     2 |   0.6ms |   1.1ms | `mark.full_closure_parallel`      |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % |  Time | Count |  Mean |     Max | Span           |
| ----: | ----: | ----: | ----: | ------: | -------------- |
| 57.9% | 6.85s | 1,595 | 4.3ms | 111.5ms | `turbofan`     |
| <0.1% | 4.2ms |     2 | 2.1ms |   2.4ms | `turbofan OSR` |

##### Garbage collection

|     % |    Time | Count |    Mean |     Max | Span                                  |
| ----: | ------: | ----: | ------: | ------: | ------------------------------------- |
|  7.8% | 921.8ms |   121 |   7.6ms |  42.3ms | `background.scavenge.parallel`        |
|  3.5% | 417.9ms |     2 | 209.0ms | 357.8ms | `background.mark`                     |
| <0.1% |   1.7ms |     2 |   0.9ms |   1.7ms | `background.evacuate.copy`            |
| <0.1% |   0.1ms |     2 |   0.1ms |   0.1ms | `background.evacuate.update_pointers` |

##### Garbage collection pause

|     % |    Time | Count |   Mean |    Max | Span                                    |
| ----: | ------: | ----: | -----: | -----: | --------------------------------------- |
|  3.6% | 427.9ms |   121 |  3.5ms | 20.9ms | `scavenge`                              |
|  3.4% | 397.5ms |   121 |  3.3ms | 20.4ms | `scavenge.parallel`                     |
|  0.4% |  49.0ms |   121 |  0.4ms |  6.8ms | `Scavenge`                              |
|  0.2% |  24.8ms |   121 |  0.2ms |  7.5ms | `scavenge.roots`                        |
|  0.1% |   9.7ms |     2 |  4.9ms |  7.8ms | `evacuate.copy`                         |
|  0.1% |   6.9ms |     2 |  3.5ms |  6.5ms | `incremental.sweep_array_buffers`       |
|  0.1% |   6.6ms |   121 |  0.1ms |  3.7ms | `scavenge.sweep_array_buffers`          |
| <0.1% |   5.6ms |     2 |  2.8ms |  5.1ms | `finish`                                |
| <0.1% |   5.2ms |   121 | 42.7µs |  0.5ms | `scavenge.free_remembered_set`          |
| <0.1% |   5.0ms |     2 |  2.5ms |  5.0ms | `sweep.start_jobs`                      |
| <0.1% |   4.7ms |     2 |  2.4ms |  4.7ms | `Incremental marking`                   |
| <0.1% |   3.6ms |     2 |  1.8ms |  3.6ms | `sweep`                                 |
| <0.1% |   3.1ms |     2 |  1.6ms |  2.8ms | `clear.weak_references`                 |
| <0.1% |   2.7ms |     2 |  1.4ms |  1.6ms | `evacuate.rebalance`                    |
| <0.1% |   1.2ms |     2 |  0.6ms |  1.1ms | `mark.full_closure_parallel`            |
| <0.1% |   1.2ms |     2 |  0.6ms |  0.6ms | `clear.join_job`                        |
| <0.1% |   1.2ms |     2 |  0.6ms |  0.9ms | `evacuate.update_pointers.slots.main`   |
| <0.1% |   0.9ms |     2 |  0.5ms |  0.5ms | `evacuate.update_pointers.to_new_roots` |
| <0.1% |   0.5ms |     2 |  0.3ms |  0.5ms | `clear.maps`                            |
| <0.1% |   0.5ms |     2 |  0.3ms |  0.3ms | `mark.roots`                            |

#### Parents

Parent spans with the largest contribution to each span's self time.

##### `scavenge`

|      % |    Time | Count |  Mean |    Max | Parent     |
| -----: | ------: | ----: | ----: | -----: | ---------- |
| 100.0% | 427.9ms |   121 | 3.5ms | 20.9ms | `Scavenge` |

##### `scavenge.parallel`

|      % |    Time | Count |  Mean |    Max | Parent     |
| -----: | ------: | ----: | ----: | -----: | ---------- |
| 100.0% | 397.5ms |   121 | 3.3ms | 20.4ms | `scavenge` |

##### `scavenge.roots`

|      % |   Time | Count |  Mean |   Max | Parent     |
| -----: | -----: | ----: | ----: | ----: | ---------- |
| 100.0% | 24.8ms |   121 | 0.2ms | 7.5ms | `scavenge` |

##### `evacuate.copy`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 9.7ms |     2 | 4.9ms | 7.8ms | `evacuate` |

##### `incremental.sweep_array_buffers`

|      % |  Time | Count |  Mean |   Max | Parent                |
| -----: | ----: | ----: | ----: | ----: | --------------------- |
| 100.0% | 6.9ms |     2 | 3.5ms | 6.5ms | `Incremental marking` |

##### `scavenge.sweep_array_buffers`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 6.6ms |   121 | 0.1ms | 3.7ms | `scavenge` |

##### `finish`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 5.6ms |     2 | 2.8ms | 5.1ms | `Mark-Compact` |

##### `scavenge.free_remembered_set`

|      % |  Time | Count |   Mean |   Max | Parent     |
| -----: | ----: | ----: | -----: | ----: | ---------- |
| 100.0% | 5.2ms |   121 | 42.7µs | 0.5ms | `scavenge` |

##### `sweep.start_jobs`

|      % |  Time | Count |  Mean |   Max | Parent  |
| -----: | ----: | ----: | ----: | ----: | ------- |
| 100.0% | 5.0ms |     2 | 2.5ms | 5.0ms | `sweep` |

##### `sweep`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 3.6ms |     2 | 1.8ms | 3.6ms | `Mark-Compact` |

##### `clear.weak_references`

|      % |  Time | Count |  Mean |   Max | Parent  |
| -----: | ----: | ----: | ----: | ----: | ------- |
| 100.0% | 3.1ms |     2 | 1.6ms | 2.8ms | `clear` |

##### `evacuate.rebalance`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 2.7ms |     2 | 1.4ms | 1.6ms | `evacuate` |

##### `mark.full_closure_parallel`

|      % |  Time | Count |  Mean |   Max | Parent |
| -----: | ----: | ----: | ----: | ----: | ------ |
| 100.0% | 1.2ms |     2 | 0.6ms | 1.1ms | `mark` |

##### `clear.join_job`

|      % |  Time | Count |  Mean |   Max | Parent  |
| -----: | ----: | ----: | ----: | ----: | ------- |
| 100.0% | 1.2ms |     2 | 0.6ms | 0.6ms | `clear` |

##### `evacuate.update_pointers.slots.main`

|      % |  Time | Count |  Mean |   Max | Parent                     |
| -----: | ----: | ----: | ----: | ----: | -------------------------- |
| 100.0% | 1.2ms |     2 | 0.6ms | 0.9ms | `evacuate.update_pointers` |

##### `evacuate.update_pointers.to_new_roots`

|      % |  Time | Count |  Mean |   Max | Parent                     |
| -----: | ----: | ----: | ----: | ----: | -------------------------- |
| 100.0% | 0.9ms |     2 | 0.5ms | 0.5ms | `evacuate.update_pointers` |

##### `clear.maps`

|      % |  Time | Count |  Mean |   Max | Parent  |
| -----: | ----: | ----: | ----: | ----: | ------- |
| 100.0% | 0.5ms |     2 | 0.3ms | 0.5ms | `clear` |

##### `mark.roots`

|      % |  Time | Count |  Mean |   Max | Parent |
| -----: | ----: | ----: | ----: | ----: | ------ |
| 100.0% | 0.5ms |     2 | 0.3ms | 0.3ms | `mark` |

### Total time

Thread spans with the most time, including child spans.

|     % |    Time | Count |    Mean |     Max | Span                              |
| ----: | ------: | ----: | ------: | ------: | --------------------------------- |
| 57.9% |   6.85s | 1,595 |   4.3ms | 111.5ms | `turbofan`                        |
|  7.8% | 921.8ms |   121 |   7.6ms |  42.3ms | `background.scavenge.parallel`    |
|  7.7% | 910.9ms |   121 |   7.5ms |  26.6ms | `Scavenge`                        |
|  7.3% | 861.8ms |   121 |   7.1ms |  26.4ms | `scavenge`                        |
|  3.5% | 417.9ms |     2 | 209.0ms | 357.8ms | `background.mark`                 |
|  3.4% | 397.5ms |   121 |   3.3ms |  20.4ms | `scavenge.parallel`               |
|  0.2% |  27.2ms |     2 |  13.6ms |  16.5ms | `Mark-Compact`                    |
|  0.2% |  24.8ms |   121 |   0.2ms |   7.5ms | `scavenge.roots`                  |
|  0.1% |  14.6ms |     2 |   7.3ms |  10.4ms | `evacuate`                        |
|  0.1% |   9.7ms |     2 |   4.9ms |   7.8ms | `evacuate.copy`                   |
|  0.1% |   6.9ms |     2 |   3.5ms |   6.5ms | `incremental.sweep_array_buffers` |
|  0.1% |   6.6ms |   121 |   0.1ms |   3.7ms | `scavenge.sweep_array_buffers`    |
|  0.1% |   6.5ms |     2 |   3.3ms |   5.1ms | `Incremental marking`             |
| <0.1% |   5.6ms |     2 |   2.8ms |   5.1ms | `finish`                          |
| <0.1% |   5.2ms |   121 |  42.7µs |   0.5ms | `scavenge.free_remembered_set`    |
| <0.1% |   5.0ms |     2 |   2.5ms |   5.0ms | `sweep.start_jobs`                |
| <0.1% |   4.2ms |     2 |   2.1ms |   2.4ms | `turbofan OSR`                    |
| <0.1% |   4.1ms |     2 |   2.1ms |   4.0ms | `sweep`                           |
| <0.1% |   4.0ms |     2 |   2.0ms |   3.0ms | `clear`                           |
| <0.1% |   3.1ms |     2 |   1.6ms |   2.8ms | `clear.weak_references`           |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % |  Time | Count |  Mean |     Max | Span           |
| ----: | ----: | ----: | ----: | ------: | -------------- |
| 57.9% | 6.85s | 1,595 | 4.3ms | 111.5ms | `turbofan`     |
| <0.1% | 4.2ms |     2 | 2.1ms |   2.4ms | `turbofan OSR` |

##### Garbage collection

|     % |    Time | Count |    Mean |     Max | Span                                  |
| ----: | ------: | ----: | ------: | ------: | ------------------------------------- |
|  7.8% | 921.8ms |   121 |   7.6ms |  42.3ms | `background.scavenge.parallel`        |
|  3.5% | 417.9ms |     2 | 209.0ms | 357.8ms | `background.mark`                     |
| <0.1% |   1.7ms |     2 |   0.9ms |   1.7ms | `background.evacuate.copy`            |
| <0.1% |   0.1ms |     2 |   0.1ms |   0.1ms | `background.evacuate.update_pointers` |

##### Garbage collection pause

|     % |    Time | Count |   Mean |    Max | Span                              |
| ----: | ------: | ----: | -----: | -----: | --------------------------------- |
|  7.7% | 910.9ms |   121 |  7.5ms | 26.6ms | `Scavenge`                        |
|  7.3% | 861.8ms |   121 |  7.1ms | 26.4ms | `scavenge`                        |
|  3.4% | 397.5ms |   121 |  3.3ms | 20.4ms | `scavenge.parallel`               |
|  0.2% |  27.2ms |     2 | 13.6ms | 16.5ms | `Mark-Compact`                    |
|  0.2% |  24.8ms |   121 |  0.2ms |  7.5ms | `scavenge.roots`                  |
|  0.1% |  14.6ms |     2 |  7.3ms | 10.4ms | `evacuate`                        |
|  0.1% |   9.7ms |     2 |  4.9ms |  7.8ms | `evacuate.copy`                   |
|  0.1% |   6.9ms |     2 |  3.5ms |  6.5ms | `incremental.sweep_array_buffers` |
|  0.1% |   6.6ms |   121 |  0.1ms |  3.7ms | `scavenge.sweep_array_buffers`    |
|  0.1% |   6.5ms |     2 |  3.3ms |  5.1ms | `Incremental marking`             |
| <0.1% |   5.6ms |     2 |  2.8ms |  5.1ms | `finish`                          |
| <0.1% |   5.2ms |   121 | 42.7µs |  0.5ms | `scavenge.free_remembered_set`    |
| <0.1% |   5.0ms |     2 |  2.5ms |  5.0ms | `sweep.start_jobs`                |
| <0.1% |   4.1ms |     2 |  2.1ms |  4.0ms | `sweep`                           |
| <0.1% |   4.0ms |     2 |  2.0ms |  3.0ms | `clear`                           |
| <0.1% |   3.1ms |     2 |  1.6ms |  2.8ms | `clear.weak_references`           |
| <0.1% |   2.7ms |     2 |  1.4ms |  1.6ms | `evacuate.rebalance`              |
| <0.1% |   2.1ms |     2 |  1.1ms |  1.8ms | `mark`                            |
| <0.1% |   2.1ms |     2 |  1.1ms |  1.4ms | `evacuate.update_pointers`        |
| <0.1% |   1.2ms |     2 |  0.6ms |  1.1ms | `mark.full_closure_parallel`      |

#### Attribute amounts

Attribute amounts with the largest contribution to each span's total time.

##### `turbofan`

|      % |  Time | Count | Attribute  |   Total |  Mean |     Max |
| -----: | ----: | ----: | ---------- | ------: | ----: | ------: |
| 100.0% | 6.85s | 1,595 | `prepare`  |  13.1ms | 8.2µs |   0.9ms |
| 100.0% | 6.85s | 1,595 | `execute`  |   6.66s | 4.2ms | 111.3ms |
| 100.0% | 6.85s | 1,595 | `finalize` | 185.8ms | 0.1ms |  23.4ms |

##### `Scavenge`

|      % |    Time | Count | Attribute   |    Total |     Mean |      Max |
| -----: | ------: | ----: | ----------- | -------: | -------: | -------: |
| 100.0% | 910.9ms |   121 | `reclaimed` | 1.32 GiB | 11.2 MiB | 15.2 MiB |

##### `Mark-Compact`

|      % |   Time | Count | Attribute   |    Total |     Mean |      Max |
| -----: | -----: | ----: | ----------- | -------: | -------: | -------: |
| 100.0% | 27.2ms |     2 | `reclaimed` | 12.1 MiB | 6.04 MiB | 10.1 MiB |

##### `turbofan OSR`

|      % |  Time | Count | Attribute  |  Total |  Mean |   Max |
| -----: | ----: | ----: | ---------- | -----: | ----: | ----: |
| 100.0% | 4.2ms |     2 | `prepare`  | 15.0µs | 7.5µs | 9.0µs |
| 100.0% | 4.2ms |     2 | `execute`  |  4.1ms | 2.0ms | 2.3ms |
| 100.0% | 4.2ms |     2 | `finalize` |  0.1ms | 0.1ms | 0.1ms |

#### Functions

Functions with the largest contribution to each span's total time.

##### `turbofan`

|    % |    Time | Count |   Mean |     Max | Function                        | Location                                         |
| ---: | ------: | ----: | -----: | ------: | ------------------------------- | ------------------------------------------------ |
| 4.0% | 276.9ms |     4 | 69.2ms | 111.5ms | `structuredTypeRelatedToWorker` | `/zod/node_modules/typescript/lib/typescript.js` |
| 3.4% | 230.5ms |     9 | 25.6ms |  36.5ms | `scan`                          | `/zod/node_modules/typescript/lib/typescript.js` |
| 2.5% | 171.0ms |     7 | 24.4ms |  27.2ms | `inferFromTypes`                | `/zod/node_modules/typescript/lib/typescript.js` |
| 2.2% | 149.7ms |    73 |  2.1ms |  15.5ms | `(anonymous)`                   | `/zod/node_modules/typescript/lib/typescript.js` |
| 2.1% | 144.6ms |     6 | 24.1ms |  40.3ms | `resolveNameHelper`             | `/zod/node_modules/typescript/lib/typescript.js` |

##### `turbofan OSR`

|      % |  Time | Count |  Mean |   Max | Function            | Location                                         |
| -----: | ----: | ----: | ----: | ----: | ------------------- | ------------------------------------------------ |
| 100.0% | 4.2ms |     2 | 2.1ms | 2.4ms | `computeLineStarts` | `/zod/node_modules/typescript/lib/typescript.js` |

#### Threads

Threads with the largest contribution to each span's total time.

##### `Scavenge`

|      % |    Time | Count |  Mean |    Max | Thread      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 910.9ms |   121 | 7.5ms | 26.6ms | `Isolate 1` |

##### `scavenge`

|      % |    Time | Count |  Mean |    Max | Thread      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 861.8ms |   121 | 7.1ms | 26.4ms | `Isolate 1` |

##### `scavenge.parallel`

|      % |    Time | Count |  Mean |    Max | Thread      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 397.5ms |   121 | 3.3ms | 20.4ms | `Isolate 1` |

##### `Mark-Compact`

|      % |   Time | Count |   Mean |    Max | Thread      |
| -----: | -----: | ----: | -----: | -----: | ----------- |
| 100.0% | 27.2ms |     2 | 13.6ms | 16.5ms | `Isolate 1` |

##### `scavenge.roots`

|      % |   Time | Count |  Mean |   Max | Thread      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 24.8ms |   121 | 0.2ms | 7.5ms | `Isolate 1` |

##### `evacuate`

|      % |   Time | Count |  Mean |    Max | Thread      |
| -----: | -----: | ----: | ----: | -----: | ----------- |
| 100.0% | 14.6ms |     2 | 7.3ms | 10.4ms | `Isolate 1` |

##### `evacuate.copy`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 9.7ms |     2 | 4.9ms | 7.8ms | `Isolate 1` |

##### `incremental.sweep_array_buffers`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 6.9ms |     2 | 3.5ms | 6.5ms | `Isolate 1` |

##### `scavenge.sweep_array_buffers`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 6.6ms |   121 | 0.1ms | 3.7ms | `Isolate 1` |

##### `Incremental marking`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 6.5ms |     2 | 3.3ms | 5.1ms | `Isolate 1` |

##### `finish`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 5.6ms |     2 | 2.8ms | 5.1ms | `Isolate 1` |

##### `scavenge.free_remembered_set`

|      % |  Time | Count |   Mean |   Max | Thread      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 5.2ms |   121 | 42.7µs | 0.5ms | `Isolate 1` |

##### `sweep.start_jobs`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 5.0ms |     2 | 2.5ms | 5.0ms | `Isolate 1` |

##### `sweep`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 4.1ms |     2 | 2.1ms | 4.0ms | `Isolate 1` |

##### `clear`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 4.0ms |     2 | 2.0ms | 3.0ms | `Isolate 1` |

##### `clear.weak_references`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 3.1ms |     2 | 1.6ms | 2.8ms | `Isolate 1` |

##### `evacuate.rebalance`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 2.7ms |     2 | 1.4ms | 1.6ms | `Isolate 1` |

##### `mark`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 2.1ms |     2 | 1.1ms | 1.8ms | `Isolate 1` |

##### `evacuate.update_pointers`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 2.1ms |     2 | 1.1ms | 1.4ms | `Isolate 1` |

##### `mark.full_closure_parallel`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 1.2ms |     2 | 0.6ms | 1.1ms | `Isolate 1` |

#### Parents

Parent spans with the largest contribution to each span's total time.

##### `scavenge`

|      % |    Time | Count |  Mean |    Max | Parent     |
| -----: | ------: | ----: | ----: | -----: | ---------- |
| 100.0% | 861.8ms |   121 | 7.1ms | 26.4ms | `Scavenge` |

##### `scavenge.parallel`

|      % |    Time | Count |  Mean |    Max | Parent     |
| -----: | ------: | ----: | ----: | -----: | ---------- |
| 100.0% | 397.5ms |   121 | 3.3ms | 20.4ms | `scavenge` |

##### `scavenge.roots`

|      % |   Time | Count |  Mean |   Max | Parent     |
| -----: | -----: | ----: | ----: | ----: | ---------- |
| 100.0% | 24.8ms |   121 | 0.2ms | 7.5ms | `scavenge` |

##### `evacuate`

|      % |   Time | Count |  Mean |    Max | Parent         |
| -----: | -----: | ----: | ----: | -----: | -------------- |
| 100.0% | 14.6ms |     2 | 7.3ms | 10.4ms | `Mark-Compact` |

##### `evacuate.copy`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 9.7ms |     2 | 4.9ms | 7.8ms | `evacuate` |

##### `incremental.sweep_array_buffers`

|      % |  Time | Count |  Mean |   Max | Parent                |
| -----: | ----: | ----: | ----: | ----: | --------------------- |
| 100.0% | 6.9ms |     2 | 3.5ms | 6.5ms | `Incremental marking` |

##### `scavenge.sweep_array_buffers`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 6.6ms |   121 | 0.1ms | 3.7ms | `scavenge` |

##### `finish`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 5.6ms |     2 | 2.8ms | 5.1ms | `Mark-Compact` |

##### `scavenge.free_remembered_set`

|      % |  Time | Count |   Mean |   Max | Parent     |
| -----: | ----: | ----: | -----: | ----: | ---------- |
| 100.0% | 5.2ms |   121 | 42.7µs | 0.5ms | `scavenge` |

##### `sweep.start_jobs`

|      % |  Time | Count |  Mean |   Max | Parent  |
| -----: | ----: | ----: | ----: | ----: | ------- |
| 100.0% | 5.0ms |     2 | 2.5ms | 5.0ms | `sweep` |

##### `sweep`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 4.1ms |     2 | 2.1ms | 4.0ms | `Mark-Compact` |

##### `clear`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 4.0ms |     2 | 2.0ms | 3.0ms | `Mark-Compact` |

##### `clear.weak_references`

|      % |  Time | Count |  Mean |   Max | Parent  |
| -----: | ----: | ----: | ----: | ----: | ------- |
| 100.0% | 3.1ms |     2 | 1.6ms | 2.8ms | `clear` |

##### `evacuate.rebalance`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 2.7ms |     2 | 1.4ms | 1.6ms | `evacuate` |

##### `mark`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 2.1ms |     2 | 1.1ms | 1.8ms | `Mark-Compact` |

##### `evacuate.update_pointers`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 2.1ms |     2 | 1.1ms | 1.4ms | `evacuate` |

##### `mark.full_closure_parallel`

|      % |  Time | Count |  Mean |   Max | Parent |
| -----: | ----: | ----: | ----: | ----: | ------ |
| 100.0% | 1.2ms |     2 | 0.6ms | 1.1ms | `mark` |

#### Children

Child spans with the largest contribution to each span's total time.

##### `Scavenge`

|     % |    Time | Count |  Mean |    Max | Child                    |
| ----: | ------: | ----: | ----: | -----: | ------------------------ |
| 94.6% | 861.8ms |   121 | 7.1ms | 26.4ms | `scavenge`               |
| <0.1% |   0.1ms |   121 | 0.4µs | 10.0µs | `heap.epilogue`          |
|  0.0% |     0ms |   121 |   0ms |    0ms | `time_to_safepoint`      |
|  0.0% |     0ms |   121 |   0ms |    0ms | `heap.prologue`          |
|  0.0% |     0ms |   121 |   0ms |    0ms | `heap.external.prologue` |

##### `scavenge`

|     % |    Time | Count |   Mean |    Max | Child                          |
| ----: | ------: | ----: | -----: | -----: | ------------------------------ |
| 46.1% | 397.5ms |   121 |  3.3ms | 20.4ms | `scavenge.parallel`            |
|  2.9% |  24.8ms |   121 |  0.2ms |  7.5ms | `scavenge.roots`               |
|  0.8% |   6.6ms |   121 |  0.1ms |  3.7ms | `scavenge.sweep_array_buffers` |
|  0.6% |   5.2ms |   121 | 42.7µs |  0.5ms | `scavenge.free_remembered_set` |
|  0.0% |     0ms |   121 |    0ms |    0ms | `scavenge.weak`                |

##### `Mark-Compact`

|     % |   Time | Count |  Mean |    Max | Child      |
| ----: | -----: | ----: | ----: | -----: | ---------- |
| 53.7% | 14.6ms |     2 | 7.3ms | 10.4ms | `evacuate` |
| 20.6% |  5.6ms |     2 | 2.8ms |  5.1ms | `finish`   |
| 15.1% |  4.1ms |     2 | 2.1ms |  4.0ms | `sweep`    |
| 14.7% |  4.0ms |     2 | 2.0ms |  3.0ms | `clear`    |
|  7.7% |  2.1ms |     2 | 1.1ms |  1.8ms | `mark`     |

##### `evacuate`

|     % |  Time | Count |  Mean |   Max | Child                      |
| ----: | ----: | ----: | ----: | ----: | -------------------------- |
| 66.4% | 9.7ms |     2 | 4.9ms | 7.8ms | `evacuate.copy`            |
| 18.5% | 2.7ms |     2 | 1.4ms | 1.6ms | `evacuate.rebalance`       |
| 14.4% | 2.1ms |     2 | 1.1ms | 1.4ms | `evacuate.update_pointers` |
|  1.4% | 0.2ms |     2 | 0.1ms | 0.1ms | `evacuate.prologue`        |
|  0.0% |   0ms |     2 |   0ms |   0ms | `evacuate.candidates`      |

##### `Incremental marking`

|      % |  Time | Count |  Mean |   Max | Child                             |
| -----: | ----: | ----: | ----: | ----: | --------------------------------- |
| 106.2% | 6.9ms |     2 | 3.5ms | 6.5ms | `incremental.sweep_array_buffers` |
|   3.1% | 0.2ms |     2 | 0.1ms | 0.2ms | `incremental.embedder_tracing`    |
|   0.0% |   0ms |     2 |   0ms |   0ms | `incremental.finalize`            |
|   0.0% |   0ms |     2 |   0ms |   0ms | `incremental.layout_change`       |
|   0.0% |   0ms |     2 |   0ms |   0ms | `incremental.sweeping`            |

##### `finish`

|    % | Time | Count | Mean | Max | Child                        |
| ---: | ---: | ----: | ---: | --: | ---------------------------- |
| 0.0% |  0ms |     2 |  0ms | 0ms | `finish.sweep_array_buffers` |

##### `sweep`

|      % |  Time | Count |  Mean |   Max | Child              |
| -----: | ----: | ----: | ----: | ----: | ------------------ |
| 122.0% | 5.0ms |     2 | 2.5ms | 5.0ms | `sweep.start_jobs` |
|   9.8% | 0.4ms |     2 | 0.2ms | 0.4ms | `sweep.old`        |
|   0.0% |   0ms |     2 |   0ms |   0ms | `sweep.code`       |
|   0.0% |   0ms |     2 |   0ms |   0ms | `sweep.map`        |
|   0.0% |   0ms |     2 |   0ms |   0ms | `sweep.new`        |

##### `clear`

|     % |  Time | Count |  Mean |   Max | Child                         |
| ----: | ----: | ----: | ----: | ----: | ----------------------------- |
| 77.5% | 3.1ms |     2 | 1.6ms | 2.8ms | `clear.weak_references`       |
| 30.0% | 1.2ms |     2 | 0.6ms | 0.6ms | `clear.join_job`              |
| 12.5% | 0.5ms |     2 | 0.3ms | 0.5ms | `clear.maps`                  |
|  2.5% | 0.1ms |     2 | 0.1ms | 0.1ms | `clear.weak_lists`            |
|  0.0% |   0ms |     2 |   0ms |   0ms | `clear.external_string_table` |

##### `mark`

|     % |  Time | Count |  Mean |   Max | Child                        |
| ----: | ----: | ----: | ----: | ----: | ---------------------------- |
| 57.1% | 1.2ms |     2 | 0.6ms | 1.1ms | `mark.full_closure_parallel` |
| 23.8% | 0.5ms |     2 | 0.3ms | 0.3ms | `mark.roots`                 |
|  4.8% | 0.1ms |     2 | 0.1ms | 0.1ms | `mark.full_closure`          |
|  4.8% | 0.1ms |     2 | 0.1ms | 0.1ms | `mark.ephemeron.marking`     |
|  0.0% |   0ms |     2 |   0ms |   0ms | `mark.finish_incremental`    |

##### `evacuate.update_pointers`

|     % |  Time | Count |  Mean |   Max | Child                                   |
| ----: | ----: | ----: | ----: | ----: | --------------------------------------- |
| 57.1% | 1.2ms |     2 | 0.6ms | 0.9ms | `evacuate.update_pointers.slots.main`   |
| 42.9% | 0.9ms |     2 | 0.5ms | 0.5ms | `evacuate.update_pointers.to_new_roots` |
|  0.0% |   0ms |     2 |   0ms |   0ms | `evacuate.update_pointers.weak`         |

#### Longest instances

Instances of each span with the most time.

##### `turbofan`

|    % |    Time | Attributes                                       |
| ---: | ------: | ------------------------------------------------ |
| 1.6% | 111.5ms | `prepare=3.0µs, execute=111.3ms, finalize=0.2ms` |
| 1.3% |  89.8ms | `prepare=8.0µs, execute=89.8ms, finalize=44.0µs` |
| 1.1% |  73.0ms | `prepare=16.0µs, execute=72.9ms, finalize=0.1ms` |
| 0.9% |  63.8ms | `prepare=9.0µs, execute=63.4ms, finalize=0.4ms`  |
| 0.9% |  58.8ms | `prepare=4.0µs, execute=55.1ms, finalize=3.7ms`  |

##### `background.scavenge.parallel`

|    % |   Time |
| ---: | -----: |
| 4.6% | 42.3ms |
| 4.4% | 40.8ms |
| 4.4% | 40.6ms |
| 4.0% | 36.7ms |
| 3.7% | 34.5ms |

##### `Scavenge`

|    % |   Time | Start | Thread      | Attributes           |
| ---: | -----: | ----: | ----------- | -------------------- |
| 2.9% | 26.6ms | 2.86s | `Isolate 1` | `reclaimed=5.4 MiB`  |
| 2.7% | 24.2ms | 4.42s | `Isolate 1` | `reclaimed=6.02 MiB` |
| 2.6% | 23.8ms | 7.76s | `Isolate 1` | `reclaimed=12.9 MiB` |
| 2.4% | 22.1ms | 1.61s | `Isolate 1` | `reclaimed=7 MiB`    |
| 2.4% | 21.6ms | 3.37s | `Isolate 1` | `reclaimed=6.4 MiB`  |

##### `scavenge`

|    % |   Time | Thread      |
| ---: | -----: | ----------- |
| 3.1% | 26.4ms | `Isolate 1` |
| 2.8% | 23.8ms | `Isolate 1` |
| 2.6% | 22.0ms | `Isolate 1` |
| 2.5% | 21.5ms | `Isolate 1` |
| 2.4% | 20.6ms | `Isolate 1` |

##### `background.mark`

|     % |    Time |
| ----: | ------: |
| 85.6% | 357.8ms |
| 14.4% |  60.1ms |

##### `scavenge.parallel`

|    % |   Time | Thread      |
| ---: | -----: | ----------- |
| 5.1% | 20.4ms | `Isolate 1` |
| 4.9% | 19.6ms | `Isolate 1` |
| 4.5% | 17.7ms | `Isolate 1` |
| 3.1% | 12.4ms | `Isolate 1` |
| 2.9% | 11.7ms | `Isolate 1` |

##### `Mark-Compact`

|     % |   Time | Start | Thread      | Attributes           |
| ----: | -----: | ----: | ----------- | -------------------- |
| 60.7% | 16.5ms | 8.70s | `Isolate 1` | `reclaimed=10.1 MiB` |
| 39.3% | 10.7ms | 1.93s | `Isolate 1` | `reclaimed=1.97 MiB` |

##### `scavenge.roots`

|     % |  Time | Thread      |
| ----: | ----: | ----------- |
| 30.1% | 7.5ms | `Isolate 1` |
| 12.8% | 3.2ms | `Isolate 1` |
|  1.7% | 0.4ms | `Isolate 1` |
|  1.6% | 0.4ms | `Isolate 1` |
|  1.6% | 0.4ms | `Isolate 1` |

##### `evacuate`

|     % |   Time | Thread      |
| ----: | -----: | ----------- |
| 71.2% | 10.4ms | `Isolate 1` |
| 28.8% |  4.2ms | `Isolate 1` |

##### `evacuate.copy`

|     % |  Time | Thread      |
| ----: | ----: | ----------- |
| 80.4% | 7.8ms | `Isolate 1` |
| 19.6% | 1.9ms | `Isolate 1` |

##### `incremental.sweep_array_buffers`

|     % |  Time | Thread      |
| ----: | ----: | ----------- |
| 94.2% | 6.5ms | `Isolate 1` |
|  5.8% | 0.4ms | `Isolate 1` |

##### `scavenge.sweep_array_buffers`

|     % |   Time | Thread      |
| ----: | -----: | ----------- |
| 55.5% |  3.7ms | `Isolate 1` |
| 41.6% |  2.7ms | `Isolate 1` |
|  0.5% | 30.0µs | `Isolate 1` |
|  0.3% | 20.0µs | `Isolate 1` |
|  0.3% | 20.0µs | `Isolate 1` |

##### `Incremental marking`

|     % |  Time | Thread      |
| ----: | ----: | ----------- |
| 78.5% | 5.1ms | `Isolate 1` |
| 21.5% | 1.4ms | `Isolate 1` |

##### `finish`

|     % |  Time | Thread      |
| ----: | ----: | ----------- |
| 91.1% | 5.1ms | `Isolate 1` |
|  8.9% | 0.5ms | `Isolate 1` |

##### `scavenge.free_remembered_set`

|    % |  Time | Thread      |
| ---: | ----: | ----------- |
| 9.3% | 0.5ms | `Isolate 1` |
| 2.9% | 0.2ms | `Isolate 1` |
| 2.7% | 0.1ms | `Isolate 1` |
| 2.7% | 0.1ms | `Isolate 1` |
| 2.7% | 0.1ms | `Isolate 1` |

##### `sweep.start_jobs`

|      % |  Time | Thread      |
| -----: | ----: | ----------- |
| 100.0% | 5.0ms | `Isolate 1` |
|   0.0% |   0ms | `Isolate 1` |

##### `turbofan OSR`

|     % |  Time | Attributes                                     |
| ----: | ----: | ---------------------------------------------- |
| 56.1% | 2.4ms | `prepare=6.0µs, execute=2.3ms, finalize=0.1ms` |
| 43.9% | 1.8ms | `prepare=9.0µs, execute=1.8ms, finalize=0.1ms` |

##### `sweep`

|     % |  Time | Thread      |
| ----: | ----: | ----------- |
| 97.6% | 4.0ms | `Isolate 1` |
|  2.4% | 0.1ms | `Isolate 1` |

##### `clear`

|     % |  Time | Thread      |
| ----: | ----: | ----------- |
| 75.0% | 3.0ms | `Isolate 1` |
| 25.0% | 1.0ms | `Isolate 1` |

##### `clear.weak_references`

|     % |  Time | Thread      |
| ----: | ----: | ----------- |
| 90.3% | 2.8ms | `Isolate 1` |
|  9.7% | 0.3ms | `Isolate 1` |

##### `evacuate.rebalance`

|     % |  Time | Thread      |
| ----: | ----: | ----------- |
| 59.3% | 1.6ms | `Isolate 1` |
| 40.7% | 1.1ms | `Isolate 1` |

##### `mark`

|     % |  Time | Thread      |
| ----: | ----: | ----------- |
| 85.7% | 1.8ms | `Isolate 1` |
| 14.3% | 0.3ms | `Isolate 1` |

##### `evacuate.update_pointers`

|     % |  Time | Thread      |
| ----: | ----: | ----------- |
| 66.7% | 1.4ms | `Isolate 1` |
| 33.3% | 0.7ms | `Isolate 1` |

##### `background.evacuate.copy`

|      % |  Time |
| -----: | ----: |
| 100.0% | 1.7ms |
|   0.0% |   0ms |

##### `mark.full_closure_parallel`

|     % |  Time | Thread      |
| ----: | ----: | ----------- |
| 91.7% | 1.1ms | `Isolate 1` |
|  8.3% | 0.1ms | `Isolate 1` |

##### `background.evacuate.update_pointers`

|      % |  Time |
| -----: | ----: |
| 100.0% | 0.1ms |
|   0.0% |   0ms |

### Count

Thread spans with the most occurrences recorded.

|     % | Count | Span                                    |
| ----: | ----: | --------------------------------------- |
| 39.6% | 1,595 | `turbofan`                              |
|  3.1% |   123 | `time_to_safepoint`                     |
|  3.1% |   123 | `heap.prologue`                         |
|  3.1% |   123 | `heap.epilogue`                         |
|  3.1% |   123 | `heap.epilogue.reduce_new_space`        |
|  3.1% |   123 | `heap.external.prologue`                |
|  3.1% |   123 | `heap.external.epilogue`                |
|  3.1% |   123 | `complete.sweep_array_buffers`          |
|  3.0% |   121 | `Scavenge`                              |
|  3.0% |   121 | `heap.external_weak_global_handles`     |
|  3.0% |   121 | `scavenge`                              |
|  3.0% |   121 | `scavenge.free_remembered_set`          |
|  3.0% |   121 | `scavenge.roots`                        |
|  3.0% |   121 | `scavenge.weak`                         |
|  3.0% |   121 | `scavenge.weak_global_handles.identify` |
|  3.0% |   121 | `scavenge.weak_global_handles.process`  |
|  3.0% |   121 | `scavenge.parallel`                     |
|  3.0% |   121 | `scavenge.update_refs`                  |
|  3.0% |   121 | `scavenge.sweep_array_buffers`          |
|  3.0% |   121 | `background.scavenge.parallel`          |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % | Count | Span           |
| ----: | ----: | -------------- |
| 39.6% | 1,595 | `turbofan`     |
| <0.1% |     2 | `turbofan OSR` |

##### Garbage collection

|     % | Count | Span                                  |
| ----: | ----: | ------------------------------------- |
|  3.0% |   121 | `background.scavenge.parallel`        |
| <0.1% |     2 | `background.mark`                     |
| <0.1% |     2 | `background.sweep`                    |
| <0.1% |     2 | `background.evacuate.copy`            |
| <0.1% |     2 | `background.evacuate.update_pointers` |

##### Garbage collection pause

|     % | Count | Span                                    |
| ----: | ----: | --------------------------------------- |
|  3.1% |   123 | `time_to_safepoint`                     |
|  3.1% |   123 | `heap.prologue`                         |
|  3.1% |   123 | `heap.epilogue`                         |
|  3.1% |   123 | `heap.epilogue.reduce_new_space`        |
|  3.1% |   123 | `heap.external.prologue`                |
|  3.1% |   123 | `heap.external.epilogue`                |
|  3.1% |   123 | `complete.sweep_array_buffers`          |
|  3.0% |   121 | `Scavenge`                              |
|  3.0% |   121 | `heap.external_weak_global_handles`     |
|  3.0% |   121 | `scavenge`                              |
|  3.0% |   121 | `scavenge.free_remembered_set`          |
|  3.0% |   121 | `scavenge.roots`                        |
|  3.0% |   121 | `scavenge.weak`                         |
|  3.0% |   121 | `scavenge.weak_global_handles.identify` |
|  3.0% |   121 | `scavenge.weak_global_handles.process`  |
|  3.0% |   121 | `scavenge.parallel`                     |
|  3.0% |   121 | `scavenge.update_refs`                  |
|  3.0% |   121 | `scavenge.sweep_array_buffers`          |
| <0.1% |     2 | `Mark-Compact`                          |
| <0.1% |     2 | `heap.embedder_tracing_epilogue`        |

## Most frequent instants

### Count

Instants with the most occurrences recorded.

#### Categories

Categories accounting for at least 1.0% of instants.

##### Compilation

|      % | Count | Instant                    |
| -----: | ----: | -------------------------- |
| 100.0% | 1,599 | `marking for optimization` |

#### Attribute values

Attribute values with the largest contribution to each instant's count.

##### `marking for optimization`

|      % | Count | Attribute | Value            |
| -----: | ----: | --------- | ---------------- |
| 100.0% | 1,599 | `tier`    | `turbofan`       |
| 100.0% | 1,599 | `reason`  | `hot and stable` |

#### Functions

Functions with the largest contribution to each instant's count.

##### `marking for optimization`

|    % | Count | Function                | Location                                         |
| ---: | ----: | ----------------------- | ------------------------------------------------ |
| 4.6% |    73 | `(anonymous)`           | `/zod/node_modules/typescript/lib/typescript.js` |
| 0.8% |    12 | `bindWorker`            | `/zod/node_modules/typescript/lib/typescript.js` |
| 0.6% |    10 | `bindChildren`          | `/zod/node_modules/typescript/lib/typescript.js` |
| 0.6% |     9 | `scan`                  | `/zod/node_modules/typescript/lib/typescript.js` |
| 0.5% |     8 | `isSimpleTypeRelatedTo` | `/zod/node_modules/typescript/lib/typescript.js` |

## Gauges

Gauges with the most readings. Means are weighted by how long each level lasted.

| Gauge                         | Readings |                 Min |    Mean |               Max |    First |    Last | Trend                  |
| ----------------------------- | -------: | ------------------: | ------: | ----------------: | -------: | ------: | ---------------------- |
| `Heap used before collection` |      123 | 17.2 MiB at 332.5ms | 151 MiB | 274 MiB at 11.83s | 17.2 MiB | 274 MiB | `▁▁▂▂▃▃▄▄▅▅▅▆▆▆▆▆▇▇██` |
| `Heap used after collection`  |      123 | 16.9 MiB at 334.0ms | 142 MiB | 259 MiB at 11.84s | 16.9 MiB | 259 MiB | `▁▁▂▂▃▃▄▄▅▅▅▆▆▆▆▆▇▇██` |
