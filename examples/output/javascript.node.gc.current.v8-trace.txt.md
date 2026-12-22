# Trace

Recorded 5,643 events over 12.60s.

| Category                 |     % |  Time | Count |
| ------------------------ | ----: | ----: | ----: |
| Compilation              | 50.7% | 6.39s | 3,193 |
| Garbage collection       | 13.0% | 1.64s |   130 |
| Garbage collection pause |  9.2% | 1.16s | 2,320 |

## Threads

Threads with the most time in spans.

|    % |  Time | Count | Thread      |
| ---: | ----: | ----: | ----------- |
| 9.2% | 1.16s | 2,320 | `Isolate 1` |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

Thread spans with the most time, excluding child spans.

|     % |    Time | Count |    Mean |     Max | Span                                    |
| ----: | ------: | ----: | ------: | ------: | --------------------------------------- |
| 50.7% |   6.39s | 1,590 |   4.0ms |  76.8ms | `turbofan`                              |
|  9.1% |   1.14s |   122 |   9.3ms | 119.4ms | `background.scavenge.parallel`          |
|  5.2% | 659.7ms |   122 |   5.4ms |  34.1ms | `scavenge.parallel`                     |
|  4.0% | 498.9ms |     2 | 249.5ms | 413.7ms | `background.mark`                       |
|  2.6% | 330.9ms |   122 |   2.7ms |  16.6ms | `scavenge`                              |
|  0.3% |  41.8ms |   122 |   0.3ms |   5.5ms | `Scavenge`                              |
|  0.3% |  35.4ms |     2 |  17.7ms |  35.1ms | `clear.weak_references`                 |
|  0.3% |  35.0ms |     2 |  17.5ms |  34.1ms | `Incremental marking`                   |
|  0.1% |  15.7ms |   122 |   0.1ms |   0.6ms | `scavenge.roots`                        |
|  0.1% |   8.4ms |     2 |   4.2ms |   7.3ms | `mark.full_closure_parallel`            |
|  0.1% |   7.6ms |   122 |   0.1ms |   0.7ms | `scavenge.free_remembered_set`          |
| <0.1% |   5.1ms |     2 |   2.6ms |   5.1ms | `finish.sweep_array_buffers`            |
| <0.1% |   3.4ms |     2 |   1.7ms |   3.4ms | `sweep.old`                             |
| <0.1% |   3.2ms |     2 |   1.6ms |   2.1ms | `evacuate.copy`                         |
| <0.1% |   3.2ms |   122 |  25.9µs |   2.8ms | `scavenge.update_refs`                  |
| <0.1% |   3.1ms |     2 |   1.6ms |   2.8ms | `evacuate.rebalance`                    |
| <0.1% |   2.9ms |     2 |   1.5ms |   2.5ms | `incremental.sweep_array_buffers`       |
| <0.1% |   2.7ms |     2 |   1.4ms |   1.7ms | `turbofan OSR`                          |
| <0.1% |   2.1ms |     2 |   1.1ms |   1.9ms | `background.evacuate.copy`              |
| <0.1% |   1.6ms |     2 |   0.8ms |   1.2ms | `evacuate.update_pointers.to_new_roots` |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % |  Time | Count |  Mean |    Max | Span           |
| ----: | ----: | ----: | ----: | -----: | -------------- |
| 50.7% | 6.39s | 1,590 | 4.0ms | 76.8ms | `turbofan`     |
| <0.1% | 2.7ms |     2 | 1.4ms |  1.7ms | `turbofan OSR` |

##### Garbage collection

|     % |    Time | Count |    Mean |     Max | Span                           |
| ----: | ------: | ----: | ------: | ------: | ------------------------------ |
|  9.1% |   1.14s |   122 |   9.3ms | 119.4ms | `background.scavenge.parallel` |
|  4.0% | 498.9ms |     2 | 249.5ms | 413.7ms | `background.mark`              |
| <0.1% |   2.1ms |     2 |   1.1ms |   1.9ms | `background.evacuate.copy`     |
| <0.1% |   0.3ms |     2 |   0.2ms |   0.3ms | `background.sweep`             |

##### Garbage collection pause

|     % |    Time | Count |   Mean |    Max | Span                                    |
| ----: | ------: | ----: | -----: | -----: | --------------------------------------- |
|  5.2% | 659.7ms |   122 |  5.4ms | 34.1ms | `scavenge.parallel`                     |
|  2.6% | 330.9ms |   122 |  2.7ms | 16.6ms | `scavenge`                              |
|  0.3% |  41.8ms |   122 |  0.3ms |  5.5ms | `Scavenge`                              |
|  0.3% |  35.4ms |     2 | 17.7ms | 35.1ms | `clear.weak_references`                 |
|  0.3% |  35.0ms |     2 | 17.5ms | 34.1ms | `Incremental marking`                   |
|  0.1% |  15.7ms |   122 |  0.1ms |  0.6ms | `scavenge.roots`                        |
|  0.1% |   8.4ms |     2 |  4.2ms |  7.3ms | `mark.full_closure_parallel`            |
|  0.1% |   7.6ms |   122 |  0.1ms |  0.7ms | `scavenge.free_remembered_set`          |
| <0.1% |   5.1ms |     2 |  2.6ms |  5.1ms | `finish.sweep_array_buffers`            |
| <0.1% |   3.4ms |     2 |  1.7ms |  3.4ms | `sweep.old`                             |
| <0.1% |   3.2ms |     2 |  1.6ms |  2.1ms | `evacuate.copy`                         |
| <0.1% |   3.2ms |   122 | 25.9µs |  2.8ms | `scavenge.update_refs`                  |
| <0.1% |   3.1ms |     2 |  1.6ms |  2.8ms | `evacuate.rebalance`                    |
| <0.1% |   2.9ms |     2 |  1.5ms |  2.5ms | `incremental.sweep_array_buffers`       |
| <0.1% |   1.6ms |     2 |  0.8ms |  1.2ms | `evacuate.update_pointers.to_new_roots` |
| <0.1% |   1.0ms |     2 |  0.5ms |  0.8ms | `evacuate.update_pointers.slots.main`   |
| <0.1% |   1.0ms |     2 |  0.5ms |  0.7ms | `mark.roots`                            |
| <0.1% |   0.7ms |     2 |  0.4ms |  0.7ms | `incremental.embedder_tracing`          |
| <0.1% |   0.7ms |   122 |  5.4µs |  0.5ms | `scavenge.sweep_array_buffers`          |
| <0.1% |   0.6ms |     2 |  0.3ms |  0.4ms | `finish`                                |

#### Parents

Parent spans with the largest contribution to each span's self time.

##### `scavenge.parallel`

|      % |    Time | Count |  Mean |    Max | Parent     |
| -----: | ------: | ----: | ----: | -----: | ---------- |
| 100.0% | 659.7ms |   122 | 5.4ms | 34.1ms | `scavenge` |

##### `scavenge`

|      % |    Time | Count |  Mean |    Max | Parent     |
| -----: | ------: | ----: | ----: | -----: | ---------- |
| 100.0% | 330.9ms |   122 | 2.7ms | 16.6ms | `Scavenge` |

##### `clear.weak_references`

|      % |   Time | Count |   Mean |    Max | Parent  |
| -----: | -----: | ----: | -----: | -----: | ------- |
| 100.0% | 35.4ms |     2 | 17.7ms | 35.1ms | `clear` |

##### `scavenge.roots`

|      % |   Time | Count |  Mean |   Max | Parent     |
| -----: | -----: | ----: | ----: | ----: | ---------- |
| 100.0% | 15.7ms |   122 | 0.1ms | 0.6ms | `scavenge` |

##### `mark.full_closure_parallel`

|      % |  Time | Count |  Mean |   Max | Parent |
| -----: | ----: | ----: | ----: | ----: | ------ |
| 100.0% | 8.4ms |     2 | 4.2ms | 7.3ms | `mark` |

##### `scavenge.free_remembered_set`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 7.6ms |   122 | 0.1ms | 0.7ms | `scavenge` |

##### `finish.sweep_array_buffers`

|      % |  Time | Count |  Mean |   Max | Parent   |
| -----: | ----: | ----: | ----: | ----: | -------- |
| 100.0% | 5.1ms |     2 | 2.6ms | 5.1ms | `finish` |

##### `sweep.old`

|      % |  Time | Count |  Mean |   Max | Parent  |
| -----: | ----: | ----: | ----: | ----: | ------- |
| 100.0% | 3.4ms |     2 | 1.7ms | 3.4ms | `sweep` |

##### `evacuate.copy`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 3.2ms |     2 | 1.6ms | 2.1ms | `evacuate` |

##### `scavenge.update_refs`

|      % |  Time | Count |   Mean |   Max | Parent     |
| -----: | ----: | ----: | -----: | ----: | ---------- |
| 100.0% | 3.2ms |   122 | 25.9µs | 2.8ms | `scavenge` |

##### `evacuate.rebalance`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 3.1ms |     2 | 1.6ms | 2.8ms | `evacuate` |

##### `incremental.sweep_array_buffers`

|      % |  Time | Count |  Mean |   Max | Parent                |
| -----: | ----: | ----: | ----: | ----: | --------------------- |
| 100.0% | 2.9ms |     2 | 1.5ms | 2.5ms | `Incremental marking` |

##### `evacuate.update_pointers.to_new_roots`

|      % |  Time | Count |  Mean |   Max | Parent                     |
| -----: | ----: | ----: | ----: | ----: | -------------------------- |
| 100.0% | 1.6ms |     2 | 0.8ms | 1.2ms | `evacuate.update_pointers` |

##### `evacuate.update_pointers.slots.main`

|      % |  Time | Count |  Mean |   Max | Parent                     |
| -----: | ----: | ----: | ----: | ----: | -------------------------- |
| 100.0% | 1.0ms |     2 | 0.5ms | 0.8ms | `evacuate.update_pointers` |

##### `mark.roots`

|      % |  Time | Count |  Mean |   Max | Parent |
| -----: | ----: | ----: | ----: | ----: | ------ |
| 100.0% | 1.0ms |     2 | 0.5ms | 0.7ms | `mark` |

##### `incremental.embedder_tracing`

|      % |  Time | Count |  Mean |   Max | Parent                |
| -----: | ----: | ----: | ----: | ----: | --------------------- |
| 100.0% | 0.7ms |     2 | 0.4ms | 0.7ms | `Incremental marking` |

##### `scavenge.sweep_array_buffers`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 0.7ms |   122 | 5.4µs | 0.5ms | `scavenge` |

##### `finish`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 0.6ms |     2 | 0.3ms | 0.4ms | `Mark-Compact` |

### Total time

Thread spans with the most time, including child spans.

|     % |    Time | Count |    Mean |     Max | Span                           |
| ----: | ------: | ----: | ------: | ------: | ------------------------------ |
| 50.7% |   6.39s | 1,590 |   4.0ms |  76.8ms | `turbofan`                     |
|  9.1% |   1.14s |   122 |   9.3ms | 119.4ms | `background.scavenge.parallel` |
|  8.4% |   1.06s |   122 |   8.7ms |  38.9ms | `Scavenge`                     |
|  8.1% |   1.02s |   122 |   8.3ms |  38.7ms | `scavenge`                     |
|  5.2% | 659.7ms |   122 |   5.4ms |  34.1ms | `scavenge.parallel`            |
|  4.0% | 498.9ms |     2 | 249.5ms | 413.7ms | `background.mark`              |
|  0.4% |  47.8ms |     2 |  23.9ms |  37.7ms | `Mark-Compact`                 |
|  0.3% |  38.6ms |     2 |  19.3ms |  37.3ms | `Incremental marking`          |
|  0.3% |  35.4ms |     2 |  17.7ms |  35.1ms | `clear.weak_references`        |
|  0.2% |  19.0ms |     2 |   9.5ms |  18.0ms | `clear`                        |
|  0.1% |  15.7ms |   122 |   0.1ms |   0.6ms | `scavenge.roots`               |
|  0.1% |   9.4ms |     2 |   4.7ms |   8.0ms | `mark`                         |
|  0.1% |   9.3ms |     2 |   4.7ms |   7.2ms | `evacuate`                     |
|  0.1% |   8.4ms |     2 |   4.2ms |   7.3ms | `mark.full_closure_parallel`   |
|  0.1% |   7.6ms |   122 |   0.1ms |   0.7ms | `scavenge.free_remembered_set` |
| <0.1% |   5.7ms |     2 |   2.9ms |   5.5ms | `finish`                       |
| <0.1% |   5.1ms |     2 |   2.6ms |   5.1ms | `finish.sweep_array_buffers`   |
| <0.1% |   3.9ms |     2 |   2.0ms |   3.8ms | `sweep`                        |
| <0.1% |   3.4ms |     2 |   1.7ms |   3.4ms | `sweep.old`                    |
| <0.1% |   3.2ms |     2 |   1.6ms |   2.1ms | `evacuate.copy`                |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % |  Time | Count |  Mean |    Max | Span           |
| ----: | ----: | ----: | ----: | -----: | -------------- |
| 50.7% | 6.39s | 1,590 | 4.0ms | 76.8ms | `turbofan`     |
| <0.1% | 2.7ms |     2 | 1.4ms |  1.7ms | `turbofan OSR` |

##### Garbage collection

|     % |    Time | Count |    Mean |     Max | Span                           |
| ----: | ------: | ----: | ------: | ------: | ------------------------------ |
|  9.1% |   1.14s |   122 |   9.3ms | 119.4ms | `background.scavenge.parallel` |
|  4.0% | 498.9ms |     2 | 249.5ms | 413.7ms | `background.mark`              |
| <0.1% |   2.1ms |     2 |   1.1ms |   1.9ms | `background.evacuate.copy`     |
| <0.1% |   0.3ms |     2 |   0.2ms |   0.3ms | `background.sweep`             |

##### Garbage collection pause

|     % |    Time | Count |   Mean |    Max | Span                              |
| ----: | ------: | ----: | -----: | -----: | --------------------------------- |
|  8.4% |   1.06s |   122 |  8.7ms | 38.9ms | `Scavenge`                        |
|  8.1% |   1.02s |   122 |  8.3ms | 38.7ms | `scavenge`                        |
|  5.2% | 659.7ms |   122 |  5.4ms | 34.1ms | `scavenge.parallel`               |
|  0.4% |  47.8ms |     2 | 23.9ms | 37.7ms | `Mark-Compact`                    |
|  0.3% |  38.6ms |     2 | 19.3ms | 37.3ms | `Incremental marking`             |
|  0.3% |  35.4ms |     2 | 17.7ms | 35.1ms | `clear.weak_references`           |
|  0.2% |  19.0ms |     2 |  9.5ms | 18.0ms | `clear`                           |
|  0.1% |  15.7ms |   122 |  0.1ms |  0.6ms | `scavenge.roots`                  |
|  0.1% |   9.4ms |     2 |  4.7ms |  8.0ms | `mark`                            |
|  0.1% |   9.3ms |     2 |  4.7ms |  7.2ms | `evacuate`                        |
|  0.1% |   8.4ms |     2 |  4.2ms |  7.3ms | `mark.full_closure_parallel`      |
|  0.1% |   7.6ms |   122 |  0.1ms |  0.7ms | `scavenge.free_remembered_set`    |
| <0.1% |   5.7ms |     2 |  2.9ms |  5.5ms | `finish`                          |
| <0.1% |   5.1ms |     2 |  2.6ms |  5.1ms | `finish.sweep_array_buffers`      |
| <0.1% |   3.9ms |     2 |  2.0ms |  3.8ms | `sweep`                           |
| <0.1% |   3.4ms |     2 |  1.7ms |  3.4ms | `sweep.old`                       |
| <0.1% |   3.2ms |     2 |  1.6ms |  2.1ms | `evacuate.copy`                   |
| <0.1% |   3.2ms |   122 | 25.9µs |  2.8ms | `scavenge.update_refs`            |
| <0.1% |   3.1ms |     2 |  1.6ms |  2.8ms | `evacuate.rebalance`              |
| <0.1% |   2.9ms |     2 |  1.5ms |  2.5ms | `incremental.sweep_array_buffers` |

#### Attribute values

Attribute values with the largest contribution to each span's total time.

##### `Scavenge`

|    % |   Time | Count |   Mean |    Max | Attribute | Value         |
| ---: | -----: | ----: | -----: | -----: | --------- | ------------- |
| 4.7% | 49.7ms |     2 | 24.9ms | 34.0ms | `mode`    | `interleaved` |

#### Attribute amounts

Attribute amounts with the largest contribution to each span's total time.

##### `turbofan`

|      % |  Time | Count | Attribute  |   Total |  Mean |    Max |
| -----: | ----: | ----: | ---------- | ------: | ----: | -----: |
| 100.0% | 6.39s | 1,590 | `prepare`  |  12.9ms | 8.1µs |  0.4ms |
| 100.0% | 6.39s | 1,590 | `execute`  |   6.24s | 3.9ms | 76.0ms |
| 100.0% | 6.39s | 1,590 | `finalize` | 132.9ms | 0.1ms |  5.5ms |

##### `Scavenge`

|      % |  Time | Count | Attribute   |    Total |     Mean |      Max |
| -----: | ----: | ----: | ----------- | -------: | -------: | -------: |
| 100.0% | 1.06s |   122 | `reclaimed` | 1.33 GiB | 11.2 MiB | 15.3 MiB |

##### `Mark-Compact`

|      % |   Time | Count | Attribute   |    Total |     Mean |      Max |
| -----: | -----: | ----: | ----------- | -------: | -------: | -------: |
| 100.0% | 47.8ms |     2 | `reclaimed` | 10.6 MiB | 5.32 MiB | 8.62 MiB |

##### `turbofan OSR`

|      % |  Time | Count | Attribute  |  Total |   Mean |    Max |
| -----: | ----: | ----: | ---------- | -----: | -----: | -----: |
| 100.0% | 2.7ms |     2 | `prepare`  | 20.0µs | 10.0µs | 17.0µs |
| 100.0% | 2.7ms |     2 | `execute`  |  2.6ms |  1.3ms |  1.7ms |
| 100.0% | 2.7ms |     2 | `finalize` |  0.1ms | 35.5µs |  0.1ms |

#### Functions

Functions with the largest contribution to each span's total time.

##### `turbofan`

|    % |    Time | Count |   Mean |    Max | Function                        | Location                                         |
| ---: | ------: | ----: | -----: | -----: | ------------------------------- | ------------------------------------------------ |
| 3.6% | 226.8ms |     4 | 56.7ms | 76.8ms | `structuredTypeRelatedToWorker` | `/zod/node_modules/typescript/lib/typescript.js` |
| 3.4% | 217.9ms |     8 | 27.2ms | 38.7ms | `scan`                          | `/zod/node_modules/typescript/lib/typescript.js` |
| 2.8% | 178.2ms |     6 | 29.7ms | 43.7ms | `resolveNameHelper`             | `/zod/node_modules/typescript/lib/typescript.js` |
| 2.7% | 171.1ms |    70 |  2.4ms | 21.6ms | `(anonymous)`                   | `/zod/node_modules/typescript/lib/typescript.js` |
| 2.4% | 155.8ms |     7 | 22.3ms | 27.8ms | `inferFromTypes`                | `/zod/node_modules/typescript/lib/typescript.js` |

##### `turbofan OSR`

|      % |  Time | Count |  Mean |   Max | Function            | Location                                         |
| -----: | ----: | ----: | ----: | ----: | ------------------- | ------------------------------------------------ |
| 100.0% | 2.7ms |     2 | 1.4ms | 1.7ms | `computeLineStarts` | `/zod/node_modules/typescript/lib/typescript.js` |

#### Threads

Threads with the largest contribution to each span's total time.

##### `Scavenge`

|      % |  Time | Count |  Mean |    Max | Thread      |
| -----: | ----: | ----: | ----: | -----: | ----------- |
| 100.0% | 1.06s |   122 | 8.7ms | 38.9ms | `Isolate 1` |

##### `scavenge`

|      % |  Time | Count |  Mean |    Max | Thread      |
| -----: | ----: | ----: | ----: | -----: | ----------- |
| 100.0% | 1.02s |   122 | 8.3ms | 38.7ms | `Isolate 1` |

##### `scavenge.parallel`

|      % |    Time | Count |  Mean |    Max | Thread      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 659.7ms |   122 | 5.4ms | 34.1ms | `Isolate 1` |

##### `Mark-Compact`

|      % |   Time | Count |   Mean |    Max | Thread      |
| -----: | -----: | ----: | -----: | -----: | ----------- |
| 100.0% | 47.8ms |     2 | 23.9ms | 37.7ms | `Isolate 1` |

##### `Incremental marking`

|      % |   Time | Count |   Mean |    Max | Thread      |
| -----: | -----: | ----: | -----: | -----: | ----------- |
| 100.0% | 38.6ms |     2 | 19.3ms | 37.3ms | `Isolate 1` |

##### `clear.weak_references`

|      % |   Time | Count |   Mean |    Max | Thread      |
| -----: | -----: | ----: | -----: | -----: | ----------- |
| 100.0% | 35.4ms |     2 | 17.7ms | 35.1ms | `Isolate 1` |

##### `clear`

|      % |   Time | Count |  Mean |    Max | Thread      |
| -----: | -----: | ----: | ----: | -----: | ----------- |
| 100.0% | 19.0ms |     2 | 9.5ms | 18.0ms | `Isolate 1` |

##### `scavenge.roots`

|      % |   Time | Count |  Mean |   Max | Thread      |
| -----: | -----: | ----: | ----: | ----: | ----------- |
| 100.0% | 15.7ms |   122 | 0.1ms | 0.6ms | `Isolate 1` |

##### `mark`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 9.4ms |     2 | 4.7ms | 8.0ms | `Isolate 1` |

##### `evacuate`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 9.3ms |     2 | 4.7ms | 7.2ms | `Isolate 1` |

##### `mark.full_closure_parallel`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 8.4ms |     2 | 4.2ms | 7.3ms | `Isolate 1` |

##### `scavenge.free_remembered_set`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 7.6ms |   122 | 0.1ms | 0.7ms | `Isolate 1` |

##### `finish`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 5.7ms |     2 | 2.9ms | 5.5ms | `Isolate 1` |

##### `finish.sweep_array_buffers`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 5.1ms |     2 | 2.6ms | 5.1ms | `Isolate 1` |

##### `sweep`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 3.9ms |     2 | 2.0ms | 3.8ms | `Isolate 1` |

##### `sweep.old`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 3.4ms |     2 | 1.7ms | 3.4ms | `Isolate 1` |

##### `evacuate.copy`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 3.2ms |     2 | 1.6ms | 2.1ms | `Isolate 1` |

##### `scavenge.update_refs`

|      % |  Time | Count |   Mean |   Max | Thread      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 3.2ms |   122 | 25.9µs | 2.8ms | `Isolate 1` |

##### `evacuate.rebalance`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 3.1ms |     2 | 1.6ms | 2.8ms | `Isolate 1` |

##### `incremental.sweep_array_buffers`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 2.9ms |     2 | 1.5ms | 2.5ms | `Isolate 1` |

#### Parents

Parent spans with the largest contribution to each span's total time.

##### `scavenge`

|      % |  Time | Count |  Mean |    Max | Parent     |
| -----: | ----: | ----: | ----: | -----: | ---------- |
| 100.0% | 1.02s |   122 | 8.3ms | 38.7ms | `Scavenge` |

##### `scavenge.parallel`

|      % |    Time | Count |  Mean |    Max | Parent     |
| -----: | ------: | ----: | ----: | -----: | ---------- |
| 100.0% | 659.7ms |   122 | 5.4ms | 34.1ms | `scavenge` |

##### `clear.weak_references`

|      % |   Time | Count |   Mean |    Max | Parent  |
| -----: | -----: | ----: | -----: | -----: | ------- |
| 100.0% | 35.4ms |     2 | 17.7ms | 35.1ms | `clear` |

##### `clear`

|      % |   Time | Count |  Mean |    Max | Parent         |
| -----: | -----: | ----: | ----: | -----: | -------------- |
| 100.0% | 19.0ms |     2 | 9.5ms | 18.0ms | `Mark-Compact` |

##### `scavenge.roots`

|      % |   Time | Count |  Mean |   Max | Parent     |
| -----: | -----: | ----: | ----: | ----: | ---------- |
| 100.0% | 15.7ms |   122 | 0.1ms | 0.6ms | `scavenge` |

##### `mark`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 9.4ms |     2 | 4.7ms | 8.0ms | `Mark-Compact` |

##### `evacuate`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 9.3ms |     2 | 4.7ms | 7.2ms | `Mark-Compact` |

##### `mark.full_closure_parallel`

|      % |  Time | Count |  Mean |   Max | Parent |
| -----: | ----: | ----: | ----: | ----: | ------ |
| 100.0% | 8.4ms |     2 | 4.2ms | 7.3ms | `mark` |

##### `scavenge.free_remembered_set`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 7.6ms |   122 | 0.1ms | 0.7ms | `scavenge` |

##### `finish`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 5.7ms |     2 | 2.9ms | 5.5ms | `Mark-Compact` |

##### `finish.sweep_array_buffers`

|      % |  Time | Count |  Mean |   Max | Parent   |
| -----: | ----: | ----: | ----: | ----: | -------- |
| 100.0% | 5.1ms |     2 | 2.6ms | 5.1ms | `finish` |

##### `sweep`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 3.9ms |     2 | 2.0ms | 3.8ms | `Mark-Compact` |

##### `sweep.old`

|      % |  Time | Count |  Mean |   Max | Parent  |
| -----: | ----: | ----: | ----: | ----: | ------- |
| 100.0% | 3.4ms |     2 | 1.7ms | 3.4ms | `sweep` |

##### `evacuate.copy`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 3.2ms |     2 | 1.6ms | 2.1ms | `evacuate` |

##### `scavenge.update_refs`

|      % |  Time | Count |   Mean |   Max | Parent     |
| -----: | ----: | ----: | -----: | ----: | ---------- |
| 100.0% | 3.2ms |   122 | 25.9µs | 2.8ms | `scavenge` |

##### `evacuate.rebalance`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 3.1ms |     2 | 1.6ms | 2.8ms | `evacuate` |

##### `incremental.sweep_array_buffers`

|      % |  Time | Count |  Mean |   Max | Parent                |
| -----: | ----: | ----: | ----: | ----: | --------------------- |
| 100.0% | 2.9ms |     2 | 1.5ms | 2.5ms | `Incremental marking` |

#### Children

Child spans with the largest contribution to each span's total time.

##### `Scavenge`

|     % |  Time | Count |  Mean |    Max | Child                    |
| ----: | ----: | ----: | ----: | -----: | ------------------------ |
| 96.1% | 1.02s |   122 | 8.3ms | 38.7ms | `scavenge`               |
| <0.1% | 0.1ms |   122 | 0.4µs | 10.0µs | `heap.epilogue`          |
|  0.0% |   0ms |   122 |   0ms |    0ms | `time_to_safepoint`      |
|  0.0% |   0ms |   122 |   0ms |    0ms | `heap.prologue`          |
|  0.0% |   0ms |   122 |   0ms |    0ms | `heap.external.prologue` |

##### `scavenge`

|     % |    Time | Count |   Mean |    Max | Child                          |
| ----: | ------: | ----: | -----: | -----: | ------------------------------ |
| 64.8% | 659.7ms |   122 |  5.4ms | 34.1ms | `scavenge.parallel`            |
|  1.5% |  15.7ms |   122 |  0.1ms |  0.6ms | `scavenge.roots`               |
|  0.7% |   7.6ms |   122 |  0.1ms |  0.7ms | `scavenge.free_remembered_set` |
|  0.3% |   3.2ms |   122 | 25.9µs |  2.8ms | `scavenge.update_refs`         |
|  0.1% |   0.7ms |   122 |  5.4µs |  0.5ms | `scavenge.sweep_array_buffers` |

##### `Mark-Compact`

|     % |   Time | Count |  Mean |    Max | Child      |
| ----: | -----: | ----: | ----: | -----: | ---------- |
| 39.7% | 19.0ms |     2 | 9.5ms | 18.0ms | `clear`    |
| 19.7% |  9.4ms |     2 | 4.7ms |  8.0ms | `mark`     |
| 19.5% |  9.3ms |     2 | 4.7ms |  7.2ms | `evacuate` |
| 11.9% |  5.7ms |     2 | 2.9ms |  5.5ms | `finish`   |
|  8.2% |  3.9ms |     2 | 2.0ms |  3.8ms | `sweep`    |

##### `Incremental marking`

|    % |  Time | Count |  Mean |   Max | Child                             |
| ---: | ----: | ----: | ----: | ----: | --------------------------------- |
| 7.5% | 2.9ms |     2 | 1.5ms | 2.5ms | `incremental.sweep_array_buffers` |
| 1.8% | 0.7ms |     2 | 0.4ms | 0.7ms | `incremental.embedder_tracing`    |
| 0.0% |   0ms |     2 |   0ms |   0ms | `incremental.finalize`            |
| 0.0% |   0ms |     2 |   0ms |   0ms | `incremental.layout_change`       |
| 0.0% |   0ms |     2 |   0ms |   0ms | `incremental.sweeping`            |

##### `clear`

|      % |   Time | Count |   Mean |    Max | Child                         |
| -----: | -----: | ----: | -----: | -----: | ----------------------------- |
| 186.3% | 35.4ms |     2 | 17.7ms | 35.1ms | `clear.weak_references`       |
|   2.1% |  0.4ms |     2 |  0.2ms |  0.4ms | `clear.join_job`              |
|   1.6% |  0.3ms |     2 |  0.2ms |  0.2ms | `clear.maps`                  |
|   0.5% |  0.1ms |     2 |  0.1ms |  0.1ms | `clear.weak_lists`            |
|   0.0% |    0ms |     2 |    0ms |    0ms | `clear.external_string_table` |

##### `mark`

|     % |  Time | Count |  Mean |   Max | Child                        |
| ----: | ----: | ----: | ----: | ----: | ---------------------------- |
| 89.4% | 8.4ms |     2 | 4.2ms | 7.3ms | `mark.full_closure_parallel` |
| 10.6% | 1.0ms |     2 | 0.5ms | 0.7ms | `mark.roots`                 |
|  2.1% | 0.2ms |     2 | 0.1ms | 0.1ms | `mark.ephemeron.marking`     |
|  1.1% | 0.1ms |     2 | 0.1ms | 0.1ms | `mark.embedder_prologue`     |
|  0.0% |   0ms |     2 |   0ms |   0ms | `mark.finish_incremental`    |

##### `evacuate`

|     % |  Time | Count |  Mean |   Max | Child                      |
| ----: | ----: | ----: | ----: | ----: | -------------------------- |
| 34.4% | 3.2ms |     2 | 1.6ms | 2.1ms | `evacuate.copy`            |
| 33.3% | 3.1ms |     2 | 1.6ms | 2.8ms | `evacuate.rebalance`       |
| 29.0% | 2.7ms |     2 | 1.4ms | 2.1ms | `evacuate.update_pointers` |
|  3.2% | 0.3ms |     2 | 0.2ms | 0.2ms | `evacuate.prologue`        |
|  0.0% |   0ms |     2 |   0ms |   0ms | `evacuate.candidates`      |

##### `finish`

|     % |  Time | Count |  Mean |   Max | Child                        |
| ----: | ----: | ----: | ----: | ----: | ---------------------------- |
| 89.5% | 5.1ms |     2 | 2.6ms | 5.1ms | `finish.sweep_array_buffers` |

##### `sweep`

|     % |  Time | Count |  Mean |   Max | Child          |
| ----: | ----: | ----: | ----: | ----: | -------------- |
| 87.2% | 3.4ms |     2 | 1.7ms | 3.4ms | `sweep.old`    |
|  0.0% |   0ms |     2 |   0ms |   0ms | `sweep.code`   |
|  0.0% |   0ms |     2 |   0ms |   0ms | `sweep.map`    |
|  0.0% |   0ms |     2 |   0ms |   0ms | `sweep.new`    |
|  0.0% |   0ms |     2 |   0ms |   0ms | `sweep.new_lo` |

#### Longest instances

Instances of each span with the most time.

##### `turbofan`

|    % |   Time | Attributes                                       |
| ---: | -----: | ------------------------------------------------ |
| 1.2% | 76.8ms | `prepare=8.0µs, execute=76.0ms, finalize=0.7ms`  |
| 0.9% | 56.2ms | `prepare=16.0µs, execute=55.9ms, finalize=0.2ms` |
| 0.8% | 54.2ms | `prepare=7.0µs, execute=53.9ms, finalize=0.3ms`  |
| 0.7% | 46.0ms | `prepare=3.0µs, execute=45.8ms, finalize=0.2ms`  |
| 0.7% | 43.7ms | `prepare=5.0µs, execute=43.3ms, finalize=0.5ms`  |

##### `background.scavenge.parallel`

|     % |    Time |
| ----: | ------: |
| 10.5% | 119.4ms |
|  3.9% |  44.6ms |
|  3.4% |  39.2ms |
|  3.1% |  35.9ms |
|  2.9% |  33.5ms |

##### `Scavenge`

|    % |   Time | Start | Thread      | Attributes                             |
| ---: | -----: | ----: | ----------- | -------------------------------------- |
| 3.7% | 38.9ms | 5.84s | `Isolate 1` | `reclaimed=6.04 MiB`                   |
| 3.2% | 34.0ms | 9.47s | `Isolate 1` | `mode=interleaved, reclaimed=13.1 MiB` |
| 2.2% | 23.3ms | 9.29s | `Isolate 1` | `reclaimed=13.9 MiB`                   |
| 2.2% | 23.2ms | 8.68s | `Isolate 1` | `reclaimed=12.2 MiB`                   |
| 2.2% | 23.1ms | 4.83s | `Isolate 1` | `reclaimed=7.5 MiB`                    |

##### `scavenge`

|    % |   Time | Thread      |
| ---: | -----: | ----------- |
| 3.8% | 38.7ms | `Isolate 1` |
| 3.3% | 33.9ms | `Isolate 1` |
| 2.3% | 23.1ms | `Isolate 1` |
| 2.3% | 23.0ms | `Isolate 1` |
| 2.2% | 21.9ms | `Isolate 1` |

##### `scavenge.parallel`

|    % |   Time | Thread      |
| ---: | -----: | ----------- |
| 5.2% | 34.1ms | `Isolate 1` |
| 4.5% | 29.6ms | `Isolate 1` |
| 2.7% | 17.8ms | `Isolate 1` |
| 2.5% | 16.7ms | `Isolate 1` |
| 2.2% | 14.3ms | `Isolate 1` |

##### `background.mark`

|     % |    Time |
| ----: | ------: |
| 82.9% | 413.7ms |
| 17.1% |  85.2ms |

##### `Mark-Compact`

|     % |   Time | Start | Thread      | Attributes           |
| ----: | -----: | ----: | ----------- | -------------------- |
| 78.9% | 37.7ms | 9.66s | `Isolate 1` | `reclaimed=8.62 MiB` |
| 21.1% | 10.1ms | 1.89s | `Isolate 1` | `reclaimed=2.03 MiB` |

##### `Incremental marking`

|     % |   Time | Thread      |
| ----: | -----: | ----------- |
| 96.6% | 37.3ms | `Isolate 1` |
|  3.4% |  1.3ms | `Isolate 1` |

##### `clear.weak_references`

|     % |   Time | Thread      |
| ----: | -----: | ----------- |
| 99.2% | 35.1ms | `Isolate 1` |
|  0.8% |  0.3ms | `Isolate 1` |

##### `clear`

|     % |   Time | Thread      |
| ----: | -----: | ----------- |
| 94.7% | 18.0ms | `Isolate 1` |
|  5.3% |  1.0ms | `Isolate 1` |

##### `scavenge.roots`

|    % |  Time | Thread      |
| ---: | ----: | ----------- |
| 3.5% | 0.6ms | `Isolate 1` |
| 2.6% | 0.4ms | `Isolate 1` |
| 2.0% | 0.3ms | `Isolate 1` |
| 2.0% | 0.3ms | `Isolate 1` |
| 1.9% | 0.3ms | `Isolate 1` |

##### `mark`

|     % |  Time | Thread      |
| ----: | ----: | ----------- |
| 85.1% | 8.0ms | `Isolate 1` |
| 14.9% | 1.4ms | `Isolate 1` |

##### `evacuate`

|     % |  Time | Thread      |
| ----: | ----: | ----------- |
| 77.4% | 7.2ms | `Isolate 1` |
| 22.6% | 2.1ms | `Isolate 1` |

##### `mark.full_closure_parallel`

|     % |  Time | Thread      |
| ----: | ----: | ----------- |
| 86.9% | 7.3ms | `Isolate 1` |
| 13.1% | 1.1ms | `Isolate 1` |

##### `scavenge.free_remembered_set`

|    % |  Time | Thread      |
| ---: | ----: | ----------- |
| 9.6% | 0.7ms | `Isolate 1` |
| 8.3% | 0.6ms | `Isolate 1` |
| 6.2% | 0.5ms | `Isolate 1` |
| 4.7% | 0.4ms | `Isolate 1` |
| 4.6% | 0.4ms | `Isolate 1` |

##### `finish`

|     % |  Time | Thread      |
| ----: | ----: | ----------- |
| 96.5% | 5.5ms | `Isolate 1` |
|  3.5% | 0.2ms | `Isolate 1` |

##### `finish.sweep_array_buffers`

|      % |  Time | Thread      |
| -----: | ----: | ----------- |
| 100.0% | 5.1ms | `Isolate 1` |
|   0.0% |   0ms | `Isolate 1` |

##### `sweep`

|     % |  Time | Thread      |
| ----: | ----: | ----------- |
| 97.4% | 3.8ms | `Isolate 1` |
|  2.6% | 0.1ms | `Isolate 1` |

##### `sweep.old`

|      % |  Time | Thread      |
| -----: | ----: | ----------- |
| 100.0% | 3.4ms | `Isolate 1` |
|   0.0% |   0ms | `Isolate 1` |

##### `evacuate.copy`

|     % |  Time | Thread      |
| ----: | ----: | ----------- |
| 65.6% | 2.1ms | `Isolate 1` |
| 34.4% | 1.1ms | `Isolate 1` |

##### `scavenge.update_refs`

|     % |  Time | Thread      |
| ----: | ----: | ----------- |
| 87.0% | 2.8ms | `Isolate 1` |
| 13.0% | 0.4ms | `Isolate 1` |
|  0.0% |   0ms | `Isolate 1` |
|  0.0% |   0ms | `Isolate 1` |
|  0.0% |   0ms | `Isolate 1` |

##### `evacuate.rebalance`

|     % |  Time | Thread      |
| ----: | ----: | ----------- |
| 90.3% | 2.8ms | `Isolate 1` |
|  9.7% | 0.3ms | `Isolate 1` |

##### `incremental.sweep_array_buffers`

|     % |  Time | Thread      |
| ----: | ----: | ----------- |
| 86.2% | 2.5ms | `Isolate 1` |
| 13.8% | 0.4ms | `Isolate 1` |

##### `turbofan OSR`

|     % |  Time | Attributes                                      |
| ----: | ----: | ----------------------------------------------- |
| 64.1% | 1.7ms | `prepare=17.0µs, execute=1.7ms, finalize=0.1ms` |
| 35.9% | 1.0ms | `prepare=3.0µs, execute=1.0ms, finalize=20.0µs` |

##### `background.evacuate.copy`

|     % |  Time |
| ----: | ----: |
| 90.5% | 1.9ms |
|  9.5% | 0.2ms |

##### `background.sweep`

|      % |  Time |
| -----: | ----: |
| 100.0% | 0.3ms |
|   0.0% |   0ms |

### Count

Thread spans with the most occurrences recorded.

|     % | Count | Span                                    |
| ----: | ----: | --------------------------------------- |
| 39.3% | 1,590 | `turbofan`                              |
|  3.1% |   124 | `time_to_safepoint`                     |
|  3.1% |   124 | `heap.prologue`                         |
|  3.1% |   124 | `heap.epilogue`                         |
|  3.1% |   124 | `heap.epilogue.reduce_new_space`        |
|  3.1% |   124 | `heap.external.prologue`                |
|  3.1% |   124 | `heap.external.epilogue`                |
|  3.1% |   124 | `complete.sweep_array_buffers`          |
|  3.0% |   122 | `Scavenge`                              |
|  3.0% |   122 | `heap.external_weak_global_handles`     |
|  3.0% |   122 | `scavenge`                              |
|  3.0% |   122 | `scavenge.free_remembered_set`          |
|  3.0% |   122 | `scavenge.roots`                        |
|  3.0% |   122 | `scavenge.weak`                         |
|  3.0% |   122 | `scavenge.weak_global_handles.identify` |
|  3.0% |   122 | `scavenge.weak_global_handles.process`  |
|  3.0% |   122 | `scavenge.parallel`                     |
|  3.0% |   122 | `scavenge.update_refs`                  |
|  3.0% |   122 | `scavenge.sweep_array_buffers`          |
|  3.0% |   122 | `background.scavenge.parallel`          |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % | Count | Span           |
| ----: | ----: | -------------- |
| 39.3% | 1,590 | `turbofan`     |
| <0.1% |     2 | `turbofan OSR` |

##### Garbage collection

|     % | Count | Span                                  |
| ----: | ----: | ------------------------------------- |
|  3.0% |   122 | `background.scavenge.parallel`        |
| <0.1% |     2 | `background.mark`                     |
| <0.1% |     2 | `background.sweep`                    |
| <0.1% |     2 | `background.evacuate.copy`            |
| <0.1% |     2 | `background.evacuate.update_pointers` |

##### Garbage collection pause

|     % | Count | Span                                    |
| ----: | ----: | --------------------------------------- |
|  3.1% |   124 | `time_to_safepoint`                     |
|  3.1% |   124 | `heap.prologue`                         |
|  3.1% |   124 | `heap.epilogue`                         |
|  3.1% |   124 | `heap.epilogue.reduce_new_space`        |
|  3.1% |   124 | `heap.external.prologue`                |
|  3.1% |   124 | `heap.external.epilogue`                |
|  3.1% |   124 | `complete.sweep_array_buffers`          |
|  3.0% |   122 | `Scavenge`                              |
|  3.0% |   122 | `heap.external_weak_global_handles`     |
|  3.0% |   122 | `scavenge`                              |
|  3.0% |   122 | `scavenge.free_remembered_set`          |
|  3.0% |   122 | `scavenge.roots`                        |
|  3.0% |   122 | `scavenge.weak`                         |
|  3.0% |   122 | `scavenge.weak_global_handles.identify` |
|  3.0% |   122 | `scavenge.weak_global_handles.process`  |
|  3.0% |   122 | `scavenge.parallel`                     |
|  3.0% |   122 | `scavenge.update_refs`                  |
|  3.0% |   122 | `scavenge.sweep_array_buffers`          |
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
| 100.0% | 1,601 | `marking for optimization` |

#### Attribute values

Attribute values with the largest contribution to each instant's count.

##### `marking for optimization`

|      % | Count | Attribute | Value            |
| -----: | ----: | --------- | ---------------- |
| 100.0% | 1,601 | `tier`    | `turbofan`       |
| 100.0% | 1,601 | `reason`  | `hot and stable` |

#### Functions

Functions with the largest contribution to each instant's count.

##### `marking for optimization`

|    % | Count | Function                | Location                                         |
| ---: | ----: | ----------------------- | ------------------------------------------------ |
| 4.4% |    71 | `(anonymous)`           | `/zod/node_modules/typescript/lib/typescript.js` |
| 0.7% |    12 | `bindWorker`            | `/zod/node_modules/typescript/lib/typescript.js` |
| 0.6% |     9 | `bindChildren`          | `/zod/node_modules/typescript/lib/typescript.js` |
| 0.5% |     8 | `scan`                  | `/zod/node_modules/typescript/lib/typescript.js` |
| 0.5% |     8 | `isSimpleTypeRelatedTo` | `/zod/node_modules/typescript/lib/typescript.js` |

## Gauges

Gauges with the most readings. Means are weighted by how long each level lasted.

| Gauge                         | Readings |                 Min |    Mean |               Max |    First |    Last | Trend                  |
| ----------------------------- | -------: | ------------------: | ------: | ----------------: | -------: | ------: | ---------------------- |
| `Heap used before collection` |      124 | 17.4 MiB at 379.0ms | 143 MiB | 275 MiB at 12.56s | 17.4 MiB | 275 MiB | `▁▁▂▂▂▃▃▄▄▅▅▅▆▆▆▆▇▇▇█` |
| `Heap used after collection`  |      124 | 17.1 MiB at 381.0ms | 134 MiB | 261 MiB at 12.60s | 17.1 MiB | 261 MiB | `▁▁▂▂▂▃▃▃▄▄▅▅▆▆▆▆▇▇▇█` |
